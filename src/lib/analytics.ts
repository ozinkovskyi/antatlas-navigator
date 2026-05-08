// Mixpanel SDK is dynamically imported so it is split out of the main entry
// chunk. All public functions are fire-and-forget; events queued before the
// SDK finishes loading are flushed once init resolves.

type Mixpanel = typeof import("mixpanel-browser").default;

const token = import.meta.env.VITE_MIXPANEL_TOKEN as string | undefined;
const apiHost = (import.meta.env.VITE_MIXPANEL_API_HOST as string | undefined)?.trim() || "https://api-eu.mixpanel.com";
const autocapture = String(import.meta.env.VITE_MIXPANEL_AUTOCAPTURE ?? "").toLowerCase() === "true";
const debug = String(import.meta.env.VITE_MIXPANEL_DEBUG ?? "").toLowerCase() === "true";

let mpPromise: Promise<Mixpanel | null> | null = null;

function loadMixpanel(): Promise<Mixpanel | null> {
  if (typeof token !== "string" || !token.trim()) return Promise.resolve(null);
  if (!mpPromise) {
    mpPromise = import("mixpanel-browser").then((mod) => {
      const mixpanel = mod.default;
      mixpanel.init(token, {
        ignore_dnt: false,
        track_pageview: false, // we track page views manually on route change
        api_host: apiHost,
        debug,
        // Autocapture is intentionally opt-in via env to avoid noisy or sensitive data collection by default.
        ...(autocapture ? { autocapture: true } : {}),
      });
      if (debug) {
        console.log("[mixpanel] initialized", { apiHost, autocapture });
      }
      return mixpanel;
    });
  }
  return mpPromise;
}

type Campaign = {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  referrer?: string;
  referrer_host?: string;
  landing_path?: string;
};

function safeUrlHost(url: string): string | undefined {
  try {
    return new URL(url).host || undefined;
  } catch {
    return undefined;
  }
}

function getCampaignProps(): Campaign {
  try {
    const params = new URLSearchParams(window.location.search);
    const ref = document.referrer || undefined;
    const utm = {
      utm_source: params.get("utm_source") || undefined,
      utm_medium: params.get("utm_medium") || undefined,
      utm_campaign: params.get("utm_campaign") || undefined,
      utm_content: params.get("utm_content") || undefined,
      utm_term: params.get("utm_term") || undefined,
    };
    const compact: Campaign = Object.fromEntries(
      Object.entries(utm).filter(([, v]) => typeof v === "string" && v.trim().length > 0)
    ) as Campaign;
    if (ref) compact.referrer = ref;
    const host = ref ? safeUrlHost(ref) : undefined;
    if (host) compact.referrer_host = host;
    compact.landing_path = window.location.pathname || "/";
    return compact;
  } catch {
    return { landing_path: "/" };
  }
}

function currentPath(): string {
  try {
    return `${window.location.pathname || "/"}${window.location.search || ""}${window.location.hash || ""}`;
  } catch {
    return "/";
  }
}

export function initAnalytics(): void {
  void loadMixpanel().then((mixpanel) => {
    if (!mixpanel) return;

    // Entry event: one per session on initial load.
    // Geo (country/region/city) is auto-enriched by Mixpanel server-side from the request IP.
    mixpanel.track("Site Opened", {
      path: currentPath(),
      title: document.title,
      url: window.location.href,
    });

    const campaign = getCampaignProps();
    // Keep "first touch" attribution stable.
    mixpanel.register_once(
      {
        initial_referrer: campaign.referrer,
        initial_referrer_host: campaign.referrer_host,
        initial_landing_path: campaign.landing_path,
        initial_utm_source: campaign.utm_source,
        initial_utm_medium: campaign.utm_medium,
        initial_utm_campaign: campaign.utm_campaign,
        initial_utm_content: campaign.utm_content,
        initial_utm_term: campaign.utm_term,
      },
      "first_touch"
    );
    // Track "current touch" attribution (updates on each load).
    mixpanel.register(
      Object.fromEntries(
        Object.entries({
          referrer: campaign.referrer,
          referrer_host: campaign.referrer_host,
          utm_source: campaign.utm_source,
          utm_medium: campaign.utm_medium,
          utm_campaign: campaign.utm_campaign,
          utm_content: campaign.utm_content,
          utm_term: campaign.utm_term,
        }).filter(([, v]) => typeof v === "string" && v.trim().length > 0)
      )
    );
  });
}

export function track(event: string, properties?: Record<string, unknown>): void {
  void loadMixpanel().then((mixpanel) => {
    if (!mixpanel) return;
    if (debug) {
      console.log("[mixpanel] track", event, properties ?? {});
    }
    mixpanel.track(event, properties);
  });
}

export function trackPageView(path: string, title?: string): void {
  void loadMixpanel().then((mixpanel) => {
    if (!mixpanel) return;
    if (debug) {
      console.log("[mixpanel] pageview", { path, title: title ?? document.title });
    }
    mixpanel.track("Page View", {
      path,
      title: title ?? document.title,
      url: window.location.href,
    });
  });
}

export function identify(userId: string, traits?: Record<string, unknown>): void {
  void loadMixpanel().then((mixpanel) => {
    if (!mixpanel) return;
    mixpanel.identify(userId);
    if (traits && Object.keys(traits).length > 0) {
      mixpanel.people.set(traits);
    }
  });
}

export function reset(): void {
  void loadMixpanel().then((mixpanel) => {
    if (!mixpanel) return;
    mixpanel.reset();
  });
}
