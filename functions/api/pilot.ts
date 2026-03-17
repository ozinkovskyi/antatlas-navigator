export interface Env {
  RESEND_API_KEY: string;
  RESEND_FROM: string;
  RESEND_TO: string;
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

export const onRequestPost = async (context: PilotContext) => {
  const { RESEND_API_KEY, RESEND_FROM, RESEND_TO } = context.env;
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

  const payload = {
    from: RESEND_FROM,
    to: [RESEND_TO],
    reply_to: email,
    subject: data._subject ?? "AntAtlas — 2-week pilot request",
    html: buildEmailHtml({
      ...data,
      firstName: firstName || undefined,
      lastName: lastName || undefined,
      email,
      companyName: companyName || undefined,
      jobTitle: jobTitle || undefined,
    }),
  };

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const resBody = await res.json().catch(() => ({}));

  if (!res.ok) {
    return jsonResponse(
      { error: (resBody as { message?: string }).message ?? "Failed to send email" },
      res.status >= 400 && res.status < 600 ? res.status : 500
    );
  }

  return jsonResponse({ ok: true }, 200);
};

export const onRequestOptions = () => {
  return new Response(null, { status: 204, headers: corsHeaders });
};
