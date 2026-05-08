import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";

const mixpanelInit = vi.fn();
const mixpanelTrack = vi.fn();
const mixpanelRegister = vi.fn();
const mixpanelRegisterOnce = vi.fn();

vi.mock("mixpanel-browser", () => ({
  default: {
    init: mixpanelInit,
    track: mixpanelTrack,
    register: mixpanelRegister,
    register_once: mixpanelRegisterOnce,
    identify: vi.fn(),
    reset: vi.fn(),
    people: { set: vi.fn() },
  },
}));

vi.stubEnv("VITE_MIXPANEL_TOKEN", "test_token");

describe("analytics", () => {
  let fetchSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    vi.resetModules();
    mixpanelInit.mockClear();
    mixpanelTrack.mockClear();
    mixpanelRegister.mockClear();
    mixpanelRegisterOnce.mockClear();
    fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response("{}", { status: 200, headers: { "Content-Type": "application/json" } }),
    );
  });

  afterEach(() => {
    fetchSpy.mockRestore();
  });

  const flushAsync = () => new Promise<void>((resolve) => setTimeout(resolve, 0));

  it("initAnalytics does not fetch any third-party origin and does not auto-track", async () => {
    const { initAnalytics } = await import("../lib/analytics");

    initAnalytics();
    await flushAsync();

    expect(fetchSpy).not.toHaveBeenCalled();
    expect(mixpanelInit).toHaveBeenCalledTimes(1);
    // initAnalytics only sets attribution super-properties; it does not fire any events.
    expect(mixpanelTrack).not.toHaveBeenCalled();
  });

  it("track does not include geo properties (Mixpanel server-side enriches)", async () => {
    const { initAnalytics, track } = await import("../lib/analytics");

    initAnalytics();
    await flushAsync();
    mixpanelTrack.mockClear();

    track("Custom Event", { foo: "bar" });
    await flushAsync();

    expect(mixpanelTrack).toHaveBeenCalledTimes(1);
    const [eventName, props] = mixpanelTrack.mock.calls[0] as [string, Record<string, unknown>];
    expect(eventName).toBe("Custom Event");
    expect(props).toEqual({ foo: "bar" });
    expect(props).not.toHaveProperty("country");
    expect(props).not.toHaveProperty("region");
    expect(props).not.toHaveProperty("city");
  });

  it("mixpanel-browser is dynamically imported (lazy-loaded)", async () => {
    // Static-import the analytics module without calling initAnalytics; the
    // mixpanel SDK should not have been initialized yet.
    await import("../lib/analytics");
    await flushAsync();
    expect(mixpanelInit).not.toHaveBeenCalled();
  });
});
