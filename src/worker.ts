import { Resend } from "resend";

export interface Env {
    RESEND_API_KEY: string;
    RESEND_FROM: string;
    RESEND_TO: string;
    // Optional: when set, we also track a server-side Mixpanel event for successful submissions.
    MIXPANEL_TOKEN?: string;
}

// Cloudflare Pages Function context (no @cloudflare/workers-types required)
type PilotContext = { request: Request; env: Env; [k: string]: unknown };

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

function jsonResponse(body: object, status: number, headers?: Record<string, string>) {
    return new Response(JSON.stringify(body), {
        status,
        headers: { "Content-Type": "application/json", ...corsHeaders, ...headers },
    });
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
    const tr = rows.map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;color:#666;">${k}</td><td style="padding:6px 0;">${escapeHtml(String(v))}</td></tr>`).join("");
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

function escapeHtml(s: string): string {
    return s
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function toBase64Utf8(input: string): string {
    // btoa expects latin1; encode as UTF-8 first.
    return btoa(unescape(encodeURIComponent(input)));
}

async function trackMixpanelEvent(token: string, event: string, props: Record<string, unknown>): Promise<void> {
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
        await fetch("https://api.mixpanel.com/track?ip=1", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body,
        });
    } catch {
        // best-effort; never break the form endpoint
    }
}

export const onRequestPost = async (context: PilotContext) => {
    const { RESEND_API_KEY, RESEND_FROM, RESEND_TO, MIXPANEL_TOKEN } = context.env;
    if (!RESEND_API_KEY || !RESEND_FROM || !RESEND_TO) {
        return jsonResponse(
            { error: "Server configuration error: missing Resend env vars" },
            500
        );
    }

    let data: PilotBody;
    try {
        const body = await context.request.json();
        data = typeof body === "object" && body !== null ? body : {};
    } catch {
        return jsonResponse({ error: "Invalid JSON body" }, 400);
    }

    const email = typeof data.email === "string" ? data.email.trim() : "";
    const firstName = typeof data.firstName === "string" ? data.firstName.trim() : "";
    const lastName = typeof data.lastName === "string" ? data.lastName.trim() : "";
    const companyName = typeof data.companyName === "string" ? data.companyName.trim() : "";
    const jobTitle = typeof data.jobTitle === "string" ? data.jobTitle.trim() : "";

    if (!email) {
        return jsonResponse({ error: "Email is required" }, 400);
    }

    const resend = new Resend(RESEND_API_KEY);
    const idempotencyKey = `pilot-form/${email}`.slice(0, 256);

    const { data: sendData, error } = await resend.emails.send(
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
        {
            idempotencyKey,
        }
    );

    if (error) {
        return jsonResponse(
            { error: error.message ?? "Failed to send email" },
            500
        );
    }

    // `sendData` contains the provider response id; this endpoint only needs success/failure.
    void sendData;

    if (typeof MIXPANEL_TOKEN === "string" && MIXPANEL_TOKEN.trim() && email) {
        void trackMixpanelEvent(MIXPANEL_TOKEN.trim(), "Pilot Form Submitted (server)", {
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
};

export const onRequestOptions = () => {
    return new Response(null, { status: 204, headers: corsHeaders });
};
