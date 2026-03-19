import {Resend} from "resend";

export interface Env {
    RESEND_API_KEY: string;
    RESEND_FROM: string;
    RESEND_TO: string;
    VITE_MIXPANEL_TOKEN?: string;
    VITE_MIXPANEL_API_HOST?: string;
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
const DEFAULT_SUBJECT = "AntAtlas — 2-week pilot request";
const DEFAULT_MIXPANEL_HOST = "https://api-eu.mixpanel.com";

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
        <h2 style="margin:0 0 16px 0;font-size:22px;">AntAtlas — 2-week pilot request</h2>
        <table style="border-collapse:collapse;width:100%;">${tr}</table>
    </div>
</body>
</html>`;
}

function toBase64Utf8(input: string): string {
    const bytes = new TextEncoder().encode(input);
    let binary = "";

    for (const byte of bytes) {
        binary += String.fromCharCode(byte);
    }

    return btoa(binary);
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

async function trackMixpanelEvent(
    host: string,
    token: string,
    event: string,
    properties: Record<string, unknown>,
    requestId: string
): Promise<void> {
    try {
        const payload = [
            {
                event,
                properties: {
                    token,
                    time: Math.floor(Date.now() / 1000),
                    ...properties,
                },
            },
        ];

        const body = new URLSearchParams({
            data: toBase64Utf8(JSON.stringify(payload)),
        });

        const response = await fetch(`${host.replace(/\/$/, "")}/track?ip=1`, {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded",
            },
            body,
        });

        if (!response.ok) {
            const text = await response.text();
            logError("Mixpanel track failed", undefined, {
                requestId,
                status: response.status,
                responseText: text.slice(0, 500),
            });
        }
    } catch (error) {
        logError("Mixpanel exception", error, {requestId});
    }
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
                return new Response("Not Found", { status: 404 });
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

            const mixpanelToken = env.VITE_MIXPANEL_TOKEN?.trim();
            if (mixpanelToken) {
                const mixpanelHost = env.VITE_MIXPANEL_API_HOST?.trim() || DEFAULT_MIXPANEL_HOST;

                void trackMixpanelEvent(
                    mixpanelHost,
                    mixpanelToken,
                    "Pilot Form Submitted (server)",
                    {
                        distinct_id: submission.email,
                        firstName: submission.firstName,
                        lastName: submission.lastName,
                        companyName: submission.companyName,
                        jobTitle: submission.jobTitle,
                        companySize: submission.companySize,
                        repoCount: submission.repoCount,
                        source: "api/pilot",
                    },
                    requestId
                );
            }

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