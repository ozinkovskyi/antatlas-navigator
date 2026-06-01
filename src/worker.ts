import {Resend} from "resend";

export interface Env {
    RESEND_API_KEY: string;
    RESEND_FROM: string;
    RESEND_TO: string;
    // Auto-bound by Cloudflare Workers Assets (per wrangler.jsonc `assets`
    // config). In production, assets-first routing means the platform serves
    // static files before the Worker runs, so this binding is rarely needed.
    // In `vite dev` via @cloudflare/vite-plugin, every request hits this
    // Worker first — we MUST forward non-API paths to `env.ASSETS.fetch`
    // to let the prerendered HTML at `dist/<route>/index.html` resolve.
    ASSETS: { fetch: (request: Request) => Promise<Response> };
}

type PilotBody = {
    firstName?: unknown;
    lastName?: unknown;
    email?: unknown;
    companyName?: unknown;
    jobTitle?: unknown;
    companySize?: unknown;
    repoCount?: unknown;
    _subject?: unknown;
};

type NormalizedPilotSubmission = {
    firstName?: string;
    lastName?: string;
    email: string;
    companyName?: string;
    jobTitle?: string;
    companySize?: string;
    repoCount?: string;
};

type JsonHeaders = Record<string, string>;

const ROUTE_PATH = "/api/pilot";
const DEFAULT_SUBJECT = "AntAtlas — 4-week pilot request";

const corsHeaders: JsonHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
};

function buildJsonHeaders(extra?: JsonHeaders): HeadersInit {
    return {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
        ...corsHeaders,
        ...extra,
    };
}

function jsonResponse(body: unknown, status = 200, headers?: JsonHeaders): Response {
    return new Response(JSON.stringify(body), {
        status,
        headers: buildJsonHeaders(headers),
    });
}

function getRequestId(request: Request): string {
    return request.headers.get("cf-ray") ?? crypto.randomUUID();
}

function logInfo(message: string, meta?: Record<string, unknown>): void {
    if (meta) {
        console.log(JSON.stringify({level: "info", message, ...meta}));
        return;
    }

    console.log(JSON.stringify({level: "info", message}));
}

function logError(message: string, error?: unknown, meta?: Record<string, unknown>): void {
    const detail =
        error instanceof Error
            ? {name: error.name, message: error.message, stack: error.stack}
            : {error: String(error)};

    console.error(JSON.stringify({level: "error", message, ...detail, ...meta}));
}

function escapeHtml(value: string): string {
    return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function toOptionalTrimmedString(value: unknown, maxLength = 500): string | undefined {
    if (typeof value !== "string") {
        return undefined;
    }

    const trimmed = value.trim();
    if (!trimmed) {
        return undefined;
    }

    return trimmed.slice(0, maxLength);
}

function isValidEmail(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function normalizePilotBody(input: PilotBody): NormalizedPilotSubmission {
    const email = toOptionalTrimmedString(input.email, 320);

    if (!email || !isValidEmail(email)) {
        throw new ValidationError("A valid email is required", "email");
    }

    return {
        email: email.toLowerCase(),
        firstName: toOptionalTrimmedString(input.firstName, 100),
        lastName: toOptionalTrimmedString(input.lastName, 100),
        companyName: toOptionalTrimmedString(input.companyName, 200),
        jobTitle: toOptionalTrimmedString(input.jobTitle, 200),
        companySize: toOptionalTrimmedString(input.companySize, 100),
        repoCount: toOptionalTrimmedString(input.repoCount, 100),
    };
}

function buildEmailHtml(data: NormalizedPilotSubmission): string {
    const rows: Array<[string, string | undefined]> = [
        ["First name", data.firstName],
        ["Last name", data.lastName],
        ["Email", data.email],
        ["Company", data.companyName],
        ["Job title", data.jobTitle],
        ["Company size", data.companySize],
        ["Repos / services", data.repoCount],
    ].filter(([, value]) => Boolean(value)) as Array<[string, string]>;

    const tr = rows
        .map(
            ([label, value]) =>
                `<tr>
                    <td style="padding:6px 12px 6px 0;color:#666;vertical-align:top;">${escapeHtml(label)}</td>
                    <td style="padding:6px 0;">${escapeHtml(value)}</td>
                </tr>`
        )
        .join("");

    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escapeHtml(DEFAULT_SUBJECT)}</title>
</head>
<body style="font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;line-height:1.5;color:#111;margin:0;padding:24px;background:#f7f7f8;">
    <div style="max-width:680px;margin:0 auto;background:#fff;border:1px solid #e5e7eb;border-radius:12px;padding:24px;">
        <h2 style="margin:0 0 16px 0;font-size:22px;">AntAtlas — 4-week pilot request</h2>
        <table style="border-collapse:collapse;width:100%;">${tr}</table>
    </div>
</body>
</html>`;
}

class ValidationError extends Error {
    public readonly field?: string;

    constructor(message: string, field?: string) {
        super(message);
        this.name = "ValidationError";
        this.field = field;
    }
}

async function parseJsonBody<T>(request: Request): Promise<T> {
    const contentType = request.headers.get("content-type") ?? "";

    if (!contentType.toLowerCase().includes("application/json")) {
        throw new ValidationError("Content-Type must be application/json", "content-type");
    }

    let parsed: unknown;

    try {
        parsed = await request.json();
    } catch (error) {
        throw new ValidationError("Invalid JSON body");
    }

    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
        throw new ValidationError("Request body must be a JSON object");
    }

    return parsed as T;
}

function assertEnv(env: Env): asserts env is Env {
    const missing: string[] = [];

    if (!env.RESEND_API_KEY?.trim()) {
        missing.push("RESEND_API_KEY");
    }

    if (!env.RESEND_FROM?.trim()) {
        missing.push("RESEND_FROM");
    }

    if (!env.RESEND_TO?.trim()) {
        missing.push("RESEND_TO");
    }

    if (missing.length > 0) {
        throw new Error(`Missing required environment variables: ${missing.join(", ")}`);
    }
}

function buildEmailSubject(rawSubject: unknown): string {
    const subject = toOptionalTrimmedString(rawSubject, 140);
    return subject ?? DEFAULT_SUBJECT;
}

export default {
    async fetch(request: Request, env: Env): Promise<Response> {
        const requestId = getRequestId(request);
        const url = new URL(request.url);

        try {
            if (url.pathname !== ROUTE_PATH) {
                // Non-API request — let the assets binding resolve it (serves
                // dist/<route>/index.html for known routes; falls back to
                // dist/404.html per wrangler.jsonc `not_found_handling`).
                return env.ASSETS.fetch(request);
            }

            if (request.method === "OPTIONS") {
                return new Response(null, {
                    status: 204,
                    headers: buildJsonHeaders(),
                });
            }

            if (request.method !== "POST") {
                return jsonResponse(
                    {error: "Method not allowed"},
                    405,
                    {Allow: "POST, OPTIONS"}
                );
            }

            assertEnv(env);

            const rawBody = await parseJsonBody<PilotBody>(request);
            const submission = normalizePilotBody(rawBody);
            const subject = buildEmailSubject(rawBody._subject);

            logInfo("Pilot form received", {
                requestId,
                hasFirstName: Boolean(submission.firstName),
                hasLastName: Boolean(submission.lastName),
                hasCompanyName: Boolean(submission.companyName),
                hasJobTitle: Boolean(submission.jobTitle),
                hasCompanySize: Boolean(submission.companySize),
                hasRepoCount: Boolean(submission.repoCount),
            });

            const resend = new Resend(env.RESEND_API_KEY.trim());

            const resendResult = await resend.emails.send({
                from: env.RESEND_FROM.trim(),
                to: [env.RESEND_TO.trim()],
                replyTo: submission.email,
                subject,
                html: buildEmailHtml(submission),
            });

            if (resendResult.error) {
                logError("Resend API error", undefined, {
                    requestId,
                    resendError: resendResult.error,
                });

                return jsonResponse(
                    {error: resendResult.error.message ?? "Failed to send email"},
                    502
                );
            }

            logInfo("Pilot email sent", {
                requestId,
                resendEmailId: resendResult.data?.id,
            });

            return jsonResponse({
                ok: true,
                requestId,
            });
        } catch (error) {
            if (error instanceof ValidationError) {
                logError("Validation failed", error, {
                    requestId,
                    field: error.field,
                });

                return jsonResponse(
                    {
                        error: error.message,
                        field: error.field,
                        requestId,
                    },
                    400
                );
            }

            logError("Unhandled /api/pilot error", error, {requestId});

            return jsonResponse(
                {
                    error: "Internal server error",
                    requestId,
                },
                500
            );
        }
    },
};