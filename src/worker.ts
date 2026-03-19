import { Resend } from "resend";

export interface Env {
    RESEND_API_KEY: string;
    RESEND_FROM: string;
    RESEND_TO: string;
    VITE_MIXPANEL_TOKEN?: string;
}

type PilotBody = {
    firstName?: string;
    lastName?: string;
    email?: string;
    companyName?: string;
    jobTitle?: string;
    companySize?: string;
    repoCount?: string;
    _subject?: string;
};

const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
};

function jsonResponse(body: unknown, status = 200, headers?: Record<string, string>) {
    return new Response(JSON.stringify(body), {
        status,
        headers: {
            "Content-Type": "application/json",
            ...corsHeaders,
            ...headers,
        },
    });
}

function escapeHtml(s: string): string {
    return s
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function buildEmailHtml(data: PilotBody): string {
    const rows = [
        ["First name", data.firstName],
        ["Last name", data.lastName],
        ["Email", data.email],
        ["Company", data.companyName],
        ["Job title", data.jobTitle],
        ["Company size", data.companySize],
        ["Repos / services", data.repoCount],
    ].filter(([, v]) => v);

    const tr = rows
        .map(
            ([k, v]) =>
                `<tr><td style="padding:6px 12px 6px 0;color:#666;">${k}</td><td style="padding:6px 0;">${escapeHtml(String(v))}</td></tr>`
        )
        .join("");

    return `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="font-family: system-ui, sans-serif; line-height: 1.5;">
  <h2 style="margin-top:0;">AntAtlas — 2-week pilot request</h2>
  <table style="border-collapse: collapse;">${tr}</table>
</body>
</html>`;
}

function toBase64Utf8(input: string): string {
    return btoa(unescape(encodeURIComponent(input)));
}

async function trackMixpanelEvent(
    token: string,
    event: string,
    props: Record<string, unknown>
): Promise<void> {
    try {
        const payload = [
            {
                event,
                properties: {
                    token,
                    time: Math.floor(Date.now() / 1000),
                    ...props,
                },
            },
        ];

        const body = new URLSearchParams({
            data: toBase64Utf8(JSON.stringify(payload)),
        });

        const res = await fetch("https://api.mixpanel.com/track?ip=1", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body,
        });

        if (!res.ok) {
            console.error("Mixpanel track failed", res.status, await res.text());
        }
    } catch (err) {
        console.error("Mixpanel exception", err);
    }
}

export default {
    async fetch(request: Request, env: Env): Promise<Response> {
        try {
            const url = new URL(request.url);

            if (url.pathname === "/api/pilot" && request.method === "OPTIONS") {
                return new Response(null, { status: 204, headers: corsHeaders });
            }

            if (url.pathname !== "/api/pilot") {
                return new Response("Not Found", { status: 404 });
            }

            if (request.method !== "POST") {
                return jsonResponse({ error: "Method not allowed" }, 405, {
                    Allow: "POST, OPTIONS",
                });
            }

            const { RESEND_API_KEY, RESEND_FROM, RESEND_TO, VITE_MIXPANEL_TOKEN } = env;

            console.log("env check<<<<<<<", {
                hasKey: !!RESEND_API_KEY,
                hasFrom: !!RESEND_FROM,
                hasTo: !!RESEND_TO,
            });

            if (!RESEND_API_KEY || !RESEND_FROM || !RESEND_TO) {
                return jsonResponse(
                    { error: "Server configuration error: missing Resend env vars" },
                    500
                );
            }

            let data: PilotBody;
            try {
                const body = await request.json();
                data = typeof body === "object" && body !== null ? (body as PilotBody) : {};
            } catch (err) {
                console.error("Invalid JSON", err);
                return jsonResponse({ error: "Invalid JSON body" }, 400);
            }

            const email = typeof data.email === "string" ? data.email.trim() : "";
            const firstName = typeof data.firstName === "string" ? data.firstName.trim() : "";
            const lastName = typeof data.lastName === "string" ? data.lastName.trim() : "";
            const companyName =
                typeof data.companyName === "string" ? data.companyName.trim() : "";
            const jobTitle = typeof data.jobTitle === "string" ? data.jobTitle.trim() : "";

            if (!email) {
                return jsonResponse({ error: "Email is required" }, 400);
            }

            console.log("about to send email", {
                to: RESEND_TO,
                from: RESEND_FROM,
                replyTo: email,
            });

            const resend = new Resend(RESEND_API_KEY);
            const idempotencyKey = `pilot-form/${email}`.slice(0, 256);

            let sendResult;
            try {
                sendResult = await resend.emails.send(
                    {
                        from: RESEND_FROM,
                        to: [RESEND_TO],
                        replyTo: email,
                        subject: data._subject ?? "AntAtlas — 2-week pilot request",
                        html: buildEmailHtml({
                            ...data,
                            firstName: firstName || undefined,
                            lastName: lastName || undefined,
                            email,
                            companyName: companyName || undefined,
                            jobTitle: jobTitle || undefined,
                        }),
                    },
                    { idempotencyKey }
                );
            } catch (err) {
                console.error("Resend threw", err);
                return jsonResponse({ error: "Resend request crashed" }, 500);
            }

            console.log("resend result", sendResult);

            if (sendResult?.error) {
                console.error("Resend API error", sendResult.error);
                return jsonResponse(
                    { error: sendResult.error.message ?? "Failed to send email" },
                    500
                );
            }

            if (typeof VITE_MIXPANEL_TOKEN === "string" && VITE_MIXPANEL_TOKEN.trim()) {
                void trackMixpanelEvent(VITE_MIXPANEL_TOKEN.trim(), "Pilot Form Submitted (server)", {
                    distinct_id: email,
                    firstName: firstName || undefined,
                    lastName: lastName || undefined,
                    companyName: companyName || undefined,
                    jobTitle: jobTitle || undefined,
                    companySize: typeof data.companySize === "string" ? data.companySize : undefined,
                    repoCount: typeof data.repoCount === "string" ? data.repoCount : undefined,
                    source: "api/pilot",
                });
            }

            return jsonResponse({ ok: true }, 200);
        } catch (err) {
            console.error("Unhandled /api/pilot error", err);
            return jsonResponse({ error: "Internal server error" }, 500);
        }
    },
};