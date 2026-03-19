import { describe, expect, it, vi, beforeEach } from "vitest";
import type { Env } from "../../functions/api/pilot";

const resendEmailsSend = vi.fn();
const resendCtor = vi.fn(function () {
  return {
    emails: {
      send: resendEmailsSend,
    },
  };
});

vi.mock("resend", () => {
  return { Resend: resendCtor };
});

const pilotModulePromise = import("../../functions/api/pilot");

type PilotContext = {
  request: Request;
  env: Env;
};

describe("Cloudflare Pages Function: /api/pilot", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    resendEmailsSend.mockReset();
    resendCtor.mockClear();
  });

  it("returns 400 when email is missing", async () => {
    const { onRequestPost } = await pilotModulePromise;

    const req = new Request("http://localhost/api/pilot", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ firstName: "Ada" }),
    });

    const res = await onRequestPost({
      request: req,
      env: {
        RESEND_API_KEY: "test_key",
        RESEND_FROM: "AntAtlas <noreply@example.com>",
        RESEND_TO: "pilot@example.com",
      },
    } as PilotContext);

    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ error: "Email is required" });
    expect(resendCtor).not.toHaveBeenCalled();
    expect(resendEmailsSend).not.toHaveBeenCalled();
    expect(res.headers.get("Access-Control-Allow-Origin")).toBe("*");
  });

  it("returns 500 when Resend env vars are missing", async () => {
    const { onRequestPost } = await pilotModulePromise;

    const req = new Request("http://localhost/api/pilot", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "pilot@example.com" }),
    });

    const res = await onRequestPost({
      request: req,
      env: {} as unknown as Env,
    } as PilotContext);

    expect(res.status).toBe(500);
    expect(await res.json()).toEqual({
      error: "Server configuration error: missing Resend env vars",
    });
    expect(resendCtor).not.toHaveBeenCalled();
    expect(resendEmailsSend).not.toHaveBeenCalled();
  });

  it("calls Resend with expected payload", async () => {
    const RESEND_API_KEY = "re_test";
    const RESEND_FROM = "AntAtlas <noreply@example.com>";
    const RESEND_TO = "you@company.com";
    const replyTo = "pilot@example.com";

    resendEmailsSend.mockResolvedValue({ data: { id: "email_123" }, error: null });
    const { onRequestPost } = await pilotModulePromise;

    const req = new Request("http://localhost/api/pilot", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: replyTo,
        firstName: "Ada",
        lastName: "Lovelace",
        companyName: "Analytical Engine Ltd",
        jobTitle: "CTO",
        companySize: "11-50",
        repoCount: "12",
        _subject: "AntAtlas — 2-week pilot request",
      }),
    });

    const res = await onRequestPost({
      request: req,
      env: {
        RESEND_API_KEY,
        RESEND_FROM,
        RESEND_TO,
      },
    } as PilotContext);

    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });

    expect(resendCtor).toHaveBeenCalledTimes(1);
    expect(resendCtor).toHaveBeenCalledWith(RESEND_API_KEY);

    expect(resendEmailsSend).toHaveBeenCalledTimes(1);
    const [sendArgs, sendOpts] = resendEmailsSend.mock.calls[0] as [
      {
        from: string;
        to: string[];
        replyTo: string;
        subject: string;
        html: string;
      },
      { idempotencyKey: string },
    ];

    expect(sendArgs.from).toBe(RESEND_FROM);
    expect(sendArgs.to).toEqual([RESEND_TO]);
    expect(sendArgs.replyTo).toBe(replyTo);
    expect(sendArgs.subject).toBe("AntAtlas — 2-week pilot request");
    expect(sendArgs.html).toContain(replyTo);
    expect(sendOpts.idempotencyKey).toMatch(/^pilot-form\//);
  });
});

