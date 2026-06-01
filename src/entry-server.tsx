// SSG entry point. Used by scripts/prerender.mjs at build time only —
// never bundled into the client.
//
// We re-use App.tsx's AppRoutes inside StaticRouter so the SSR tree
// is *structurally identical* to the client tree (BrowserRouter ->
// AppRoutes). Identical structure → useId values match → no
// hydration mismatch on Radix components.

import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";

import { AppRoutes } from "./App";
import { head as indexHead } from "./pages/Index";
import { head as pricingHead } from "./pages/Pricing";
import { head as privacyHead } from "./pages/Privacy";
import { head as termsHead } from "./pages/Terms";
import { head as notFoundHead } from "./pages/NotFound";

export interface PageHead {
  title: string;
  description: string;
  path: string;
  /**
   * Optional absolute path (under /) to a route-specific OG/Twitter image.
   * When unset, the prerender pipeline keeps the site-wide /og-image.png
   * baked into the HTML template. Used by /pricing to surface tier prices
   * in social-share previews instead of the generic logo.
   */
  image?: string;
}

const HEADS: Record<string, PageHead> = {
  "/": indexHead,
  "/pricing": pricingHead,
  "/privacy": privacyHead,
  "/terms": termsHead,
  "/404": notFoundHead,
};

export interface RenderResult {
  html: string;
  head: PageHead;
}

export function render(url: string): RenderResult {
  const html = renderToString(
    <StaticRouter location={url}>
      <AppRoutes />
    </StaticRouter>,
  );
  return { html, head: HEADS[url] ?? notFoundHead };
}
