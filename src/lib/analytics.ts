import mixpanel from "mixpanel-browser";

const token = import.meta.env.VITE_MIXPANEL_TOKEN as string | undefined;

let initialized = false;

type Geo = { country?: string; region?: string; city?: string };
let geoCache: Geo = {};

async function fetchGeo(): Promise<Geo> {
  try {
    const res = await fetch("https://ip-api.com/json/?fields=country,regionName,city", { signal: AbortSignal.timeout(5000) });
    if (!res.ok) return {};
    const data = (await res.json()) as { country?: string; regionName?: string; city?: string };
    return {
      country: data.country ?? undefined,
      region: data.regionName ?? undefined,
      city: data.city ?? undefined,
    };
  } catch {
    return {};
  }
}

function registerGeo(geo: Geo): void {
  geoCache = geo;
  if (!initialized) return;
  const props: Record<string, string> = {};
  if (geo.country) props.country = geo.country;
  if (geo.region) props.region = geo.region;
  if (geo.city) props.city = geo.city;
  if (Object.keys(props).length > 0) mixpanel.register(props);
}

function withGeo<T extends Record<string, unknown>>(props?: T): T & Partial<Geo> {
  return { ...geoCache, ...props } as T & Partial<Geo>;
}

export function initAnalytics(): void {
  if (typeof token !== "string" || !token.trim()) return;
  mixpanel.init(token, {
    ignore_dnt: false,
    track_pageview: false, // we track page views manually on route change
  });
  initialized = true;
  fetchGeo().then(registerGeo);
}

export function isAnalyticsReady(): boolean {
  return initialized;
}

export function track(event: string, properties?: Record<string, unknown>): void {
  if (!initialized) return;
  mixpanel.track(event, withGeo(properties));
}

export function trackPageView(path: string, title?: string): void {
  if (!initialized) return;
  mixpanel.track("Page View", withGeo({
    path,
    title: title ?? document.title,
    url: window.location.href,
  }));
}

export function identify(userId: string, traits?: Record<string, unknown>): void {
  if (!initialized) return;
  mixpanel.identify(userId);
  if (traits && Object.keys(traits).length > 0) {
    mixpanel.people.set(traits);
  }
}

export function reset(): void {
  if (!initialized) return;
  mixpanel.reset();
}
