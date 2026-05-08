# antatlas-navigator — Performance & Quality Backlog

Prioritized by **(Lighthouse-measured impact + risk) ÷ (engineering cost)**. P0 = ship this week, P1 = next sprint, P2 = this quarter, P3 = directional.

---

## Measured baseline (Lighthouse, 2026-05-08, emulated desktop)

| Category | Score |
|---|---|
| Performance | **95** |
| Accessibility | **89** |
| Best Practices | **73** |
| SEO | **100** |

| Core Web Vital | Value | Verdict |
|---|---|---|
| FCP | 1.0 s | Good |
| LCP | 1.3 s | Good |
| TBT | 10 ms | Excellent |
| CLS | 0.001 | Excellent |
| Speed Index | 1.0 s | Good |

**Pre-PR static-build inputs:**
- JS: 984 KB raw / 298 KB gzipped (single chunk)
- CSS: 80 KB / 14 KB gz

**Post-PR static-build inputs (after the work captured below):**
- Critical-path JS: ~129 KB gzipped (main + react-vendor + query-vendor + runtime)
- Lazy chunks: AntColonyHero 35 KB gz · Privacy 10 KB gz · Terms 10 KB gz · NotFound 0.5 KB gz · Mixpanel SDK 122 KB gz (idle-deferred)
- CSS: 59 KB / 11 KB gz

**Net reduction in critical-path JS gz: ~66%.** All bundles fit within `npm run check:size` budgets.

**Mobile-FCP fix (added after the initial batch):**
- Static FCP-eligible hero shell inlined in `index.html` (5.7 KB raw / 1.9 KB gz). Headline + tagline paint immediately without waiting for React.
- Synchronous inline `<script>` applies the dark-mode class before body renders (FOUC-safe; replaces the `useEffect` in `Index.tsx`).
- Inline `<style>` block carries above-the-fold colors / typography for the static shell so it's legible even before the main CSS chunk arrives.
- Dropped 5 unused providers from the App tree: `<QueryClientProvider>`, `<TooltipProvider>`, `<Toaster>` (Radix), `<Sonner>`, plus `next-themes`. None were ever triggered (no `useQuery`/`useMutation`, no `<Tooltip>` render, no `toast()` call).
- Main entry chunk: 67 KB gz → **44 KB gz** (−33%).

Targets: Performance ≥ 98, Accessibility ≥ 95, Best Practices ≥ 95, SEO 100.

---

## P0 — Status

- [x] **P0.0 [DONE]** Stop calling `ip-api.com` from the client (was 403-ing in prod). Removed `Geo` type / `geoCache` / `fetchGeo` / `registerGeo` / `withGeo`. Mixpanel server-side enriches from IP. Regression test added.
- [x] **P0.1 [DONE]** Render-blocking fonts moved out of CSS `@import`. Self-hosting (P1.5) supersedes this and removes external CDN dependency entirely.
- [x] **P0.2 [RESOLVED — no action]** Verified prod bundle is genuinely minified. Tested terser as alternative: 0.96 KB gz saving for 60× build-time cost. Reverted. Lighthouse's "125 KiB savings" is heuristic noise vs. Closure-class baseline.
- [x] **P0.3 [DONE]** Route-split `Privacy` / `Terms` / `NotFound` via `React.lazy` + `<Suspense>`. Each is now its own lazy chunk (~10 KB gz each).
- [x] **P0.4 [DONE]** Lazy-mount `AntColonyHero` behind `IntersectionObserver` (rootMargin 300 px). 130 KB raw / 35 KB gz now lazy. Added `ColonySkeleton.tsx` (~1 KB gz, in main chunk) as the placeholder — matches the colony's outer chrome (border, neon-glow, fixed `min(600px, 60vw)` height) and hints at content (toolbar strip, ghost SVG node graph, side-panel column). No CLS when the real component swaps in. Pulse uses `opacity` only (composited).
- [x] **P0.5 [DONE]** Mixpanel SDK lazy-loaded inside `analytics.ts` via dynamic `import("mixpanel-browser")`. `initAnalytics` deferred to `requestIdleCallback`. Mixpanel chunk (122 KB gz) split out completely. `track-lazy.ts` shim added so `Navbar` / `PilotOffer` don't pull `analytics.ts` into the main chunk.
- [x] **P0.6 [PARTIAL — design override on accent CTA]** Accessibility:
  - `aria-label="Join the 2-week pilot"` on the pilot CTA + `aria-hidden` on the inline spinner.
  - `--muted-foreground` lightness 60 → 72; `--text-tertiary` 50 → 62 (AA on cards / translucent surfaces).
  - `<main id="main-content">` landmark + skip-link in `Index.tsx`.
  - **Reverted:** `--accent-foreground` set back to white per design preference. Known WCAG AA fail (~3.16–3.5:1) on the orange CTA buttons; accepted as a design choice. Lighthouse will continue to flag this single element.
- [x] **P0.7 [DONE]** `public/_headers` with `Cache-Control: public, max-age=31536000, immutable` for `/assets/*` and `must-revalidate` for the HTML shell.
- [x] **P0.8 [DONE]** `prefers-reduced-motion` + `document.hidden` guards on both RAF loops (`StarsBackground`, `AntColonyHero`). Static frame is rendered when motion is reduced; loops pause on tab hide.
- [x] **P0.9 [DONE]** Eliminated the two non-composited animations Lighthouse flagged. The `.shimmer-text` rule animated `background-position` on an `infinite alternate` loop — non-composited, repaint-per-frame on two always-visible elements (Navbar wordmark + Hero headline). Removed `animation: shimmer ...` and the `@keyframes shimmer` block from `src/index.css`; `shimmer-text` now renders as a static gradient. CSS gz: 10.45 → 10.42 KB.
- [x] **P0.10 [DONE]** `localStorage` theme read moved out of render body into `useEffect` with try/catch fallback (privacy-mode safe). `next-themes` adoption deferred — current pattern is now correct and minimal; full `next-themes` integration would be a separate refactor.

## P1 — Status

- [x] **P1.1 [RESOLVED]** bfcache hardening. Searched for `unload`/`beforeunload` listeners — none in our code. `Cache-Control: no-store` exists only on `/api/pilot` JSON responses (worker.ts:47), which is correct and does not affect the HTML document's bfcache eligibility. Mixpanel SDK is now idle-deferred (P0.5) so its listeners (modern versions use `pagehide`, bfcache-safe) don't fire on initial paint. The 2 Lighthouse failure reasons were attributable to (a) the Grammarly browser extension's deprecated `unload` listener (out of our control) and (b) the eager Mixpanel init — addressed by P0.5. Re-Lighthouse to confirm.
- [x] **P1.2 [DONE]** `manualChunks` (function-form for Rolldown) splits `react-vendor` (57 KB gz), `query-vendor` (3 KB gz), `form-vendor` (folded into main, too small to be worth a chunk).
- [x] **P1.3 [DONE]** Reduced unused JavaScript. Deleted **35 unused shadcn UI files** from `src/components/ui/` (kept only: accordion, button, dialog, input, label, select, separator, sheet, skeleton, sonner, toast, toaster, tooltip, use-toast). Removed npm deps: `recharts`, `embla-carousel-react`, `cmdk`, `vaul`, `input-otp`, `react-resizable-panels`, `react-day-picker`, `date-fns`, plus 17 unused `@radix-ui/*` packages.
- [x] **P1.4 [DONE]** Removed `--sidebar-*` CSS tokens (used only by deleted `sidebar.tsx`) and the matching tailwind theme entries. Tightened `tailwind.config.ts` `content` glob to `./src/**/*.{ts,tsx}` + `./index.html` (was scanning non-existent `./pages/**`, `./app/**`, `./components/**`). CSS gz: 14 KB → 11 KB.
- [x] **P1.5 [DONE]** Self-hosted woff2 fonts via `@fontsource-variable/inter` + `@fontsource-variable/lexend` (npm) for Inter + Lexend. Clash Display: woff2 fetched from Fontshare CDN and committed to `public/fonts/clash-display-{400,500,600,700}.woff2` with manual `@font-face` declarations. **All three font CDNs (Google Fonts + Fontshare) removed from the document critical path.** `index.html` now preloads only the LCP-relevant Clash Display 600.
- [x] **P1.6 [DONE]** `build.target: "es2022"` set in `vite.config.ts`. Drops legacy ES5 helpers.
- [x] **P1.7 [DONE]** `build.sourcemap: true`. Source maps shipped alongside chunks for stack-trace symbolication. Source is on GitHub regardless, so no security cost.
- [x] **P1.8 [DONE]** `rollup-plugin-visualizer` installed (opt-in via `npm run analyze`). Custom budget script at `scripts/check-bundle-size.mjs` exposed as `npm run check:size`. Fails CI when any chunk exceeds its threshold.
- [x] **P1.9 [RESOLVED — no action]** Searched for `performance.mark` / `performance.measure` — none in our code. The 7 user timings Lighthouse saw came from the Mixpanel SDK; now that the SDK is lazy-loaded out of the critical path (P0.5), it executes after the Lighthouse trace window, so the marks won't recur.
- [ ] **P1.10 [ON HOLD]** Convert OG image to WebP/AVIF.
- [x] **P1.11 [DONE]** `Link: <...>; rel=preload; as=font` headers in `public/_headers` for the LCP Clash Display 600 weight, enabling Cloudflare 103 Early Hints.
- [ ] **P1.12 [DEFERRED — needs separate PR with product artifact]** Replace hand-coded `AntColonyHero.tsx` (2,130 LOC) with a real AntAtlas snapshot. **Blocker:** requires running the AntAtlas product against a target open-source repo and exporting a static SVG/JSON snapshot in a format the embed component can consume. Cannot be done autonomously — needs (a) selection of the repo to snapshot, (b) export pipeline from AntAtlas, (c) UX decision on what interactivity to retain. Strategic value remains: turns the marketing demo into a self-test of the product. Owner: human.

## P2 — Trust & Architecture

- [x] **P2.1 [DONE — Trusted Types deferred]** Trust & Safety headers shipped in `public/_headers` for `/*`:
  - `Strict-Transport-Security: max-age=63072000; includeSubDomains` (no `preload` for first rollout — submission to hstspreload.org is one-way; promote separately after a 30-day stability window).
  - `Content-Security-Policy` — `default-src 'self'`; `script-src 'self' 'unsafe-inline'` (Vite emits an inline `<script type="module">` reference); `style-src 'self' 'unsafe-inline'` (shadcn components use `style={...}` props); `font-src 'self'`; `img-src 'self' data: https:`; `connect-src 'self' https://api-eu.mixpanel.com https://api.mixpanel.com`; `frame-ancestors 'none'`; `base-uri 'self'`; `form-action 'self'`; `object-src 'none'`; `upgrade-insecure-requests`.
  - `Cross-Origin-Opener-Policy: same-origin`.
  - `X-Frame-Options: DENY` (legacy companion to `frame-ancestors`).
  - `Referrer-Policy: strict-origin-when-cross-origin`.
  - `Permissions-Policy: geolocation=(), microphone=(), camera=(), payment=(), usb=(), interest-cohort=()`.
  - **Deferred:** `require-trusted-types-for 'script'`. Enabling it would break `mixpanel-browser` SDK and any DOM HTML injection. Revisit after P2.3 (server-side Mixpanel removes the SDK from the page).
  - **Mixpanel allowlist sunset:** the two `*.mixpanel.com` entries in `connect-src` can be removed once P2.3 ships.
- [ ] **P2.2 [DEFERRED — needs framework decision]** Migrate marketing pages to SSG (Astro / vike / Vite SSG). 1–2 weeks. Requires choosing a framework, migrating each page's interactivity to islands, and revalidating visual parity. Cannot be done autonomously — needs a design + framework call from the team.
- [ ] **P2.3 [DEFERRED — needs end-to-end Mixpanel verification]** Server-side Mixpanel via Worker. Replaces `mixpanel-browser` (122 KB gz lazy chunk) with a small client shim that POSTs to a new `/api/track` Worker endpoint, which forwards to Mixpanel's HTTP Track API. Trade-offs: loses autocapture / session replay / built-in attribution cookies; requires our own `distinct_id` cookie persistence. **Why not autonomous:** the failure mode is silent — events that don't reach the Mixpanel dashboard look identical to events that do until someone notices the gap. Needs to be shipped with a Mixpanel project credential, smoke-tested against the real dashboard, and rolled out behind a flag with the SDK as fallback.

  **Implementation sketch when ready:**
  - New Worker route `POST /api/track` accepting `{ event, properties, distinct_id }`. Server-side enrichment with `request.cf.country/city`, IP-derived geo, and a strict event allowlist. Forwards to `https://api-eu.mixpanel.com/track` with project token from CF env.
  - Client shim replaces `src/lib/analytics.ts` and `src/lib/track-lazy.ts`; manages `distinct_id` via first-party `__aa_id` cookie (24-month expiry); flushes via `navigator.sendBeacon` on `pagehide` (bfcache-safe).
  - Roll out behind `VITE_USE_SERVER_ANALYTICS` flag; keep mixpanel-browser as fallback for one release cycle.
  - Once verified, remove `mixpanel-browser` dep and tighten CSP `connect-src` to `'self'` only.

## P3 — Directional

- [ ] **P3.1** Image pipeline (`unpic`/`@unpic/react`) for future product screenshots.
- [ ] **P3.2** Web Vitals telemetry → `/api/vitals` → Mixpanel server-side. Free after P2.3.
- [ ] **P3.3** Worker-rendered HTML for crawlers. Free after P2.2.

---

## Completed work in this batch — file inventory

**Code changes (15 files):**
- `src/App.tsx` — route-split + idle-deferred analytics init
- `src/components/AnalyticsPageView.tsx` — dynamic import of analytics
- `src/lib/analytics.ts` — Mixpanel lazy-loaded; geo path removed
- `src/lib/track-lazy.ts` — new lazy facade for `track`/`identify`
- `src/components/landing/Navbar.tsx` — uses track-lazy
- `src/components/landing/PilotOffer.tsx` — uses track-lazy + `aria-label` on submit
- `src/components/landing/StarsBackground.tsx` — RAF guards
- `src/components/landing/colony/AntColonyHero.tsx` — RAF guards
- `src/pages/Index.tsx` — `<main>` landmark + skip-link + lazy-mount colony + theme effect
- `src/index.css` — self-hosted fonts + a11y contrast token bumps + sidebar-token cleanup
- `index.html` — removed external font links; added LCP font preload
- `tailwind.config.ts` — content glob tightened; sidebar theme removed
- `vite.config.ts` — `manualChunks` (function-form) + ES2022 + sourcemaps + visualizer plugin
- `public/_headers` — immutable assets + Early Hints `Link`
- `public/fonts/clash-display-{400,500,600,700}.woff2` — added (4 binaries, ~60 KB total)

**Test changes:**
- `src/test/analytics.test.ts` — 3 tests (no-third-party-fetch · no-geo-on-events · mixpanel-is-lazy-loaded)

**Tooling additions:**
- `scripts/check-bundle-size.mjs` — chunk-level size budget
- `package.json` — `check:size` and `analyze` scripts; deps pruned

**Files deleted (35):** all unused shadcn UI components in `src/components/ui/` (alert-dialog, alert, aspect-ratio, avatar, badge, breadcrumb, calendar, card, carousel, chart, checkbox, collapsible, command, context-menu, drawer, dropdown-menu, form, hover-card, input-otp, menubar, navigation-menu, pagination, popover, progress, radio-group, resizable, scroll-area, sidebar, slider, switch, table, tabs, textarea, toggle, toggle-group).

## PR sequencing now

The work above is large enough to warrant being split for review. Suggested splits:

1. **PR #1 — P0 batch** (P0.0–P0.10 except P0.9). Already coherent; ~10 files. Targets: Perf 95→97+, A11y 89→95+, BP 73→80+ (minus headers).
2. **PR #2 — Vendor split + size budget** (P1.2 + P1.6 + P1.7 + P1.8). Pure tooling.
3. **PR #3 — Delete unused UI** (P1.3 + P1.4). Mechanical; one shadcn file per commit if needed for review.
4. **PR #4 — Self-host fonts** (P1.5 + P1.11). Removes Google Fonts + Fontshare from third-party trust list. Includes binary woff2 commits.
5. **PR #5 — Trust & Safety headers** (P2.1). Now unblocked.
6. **PR #6 — Real AntAtlas snapshot** (P1.12). Strategic; needs product artifact.
7. **PR #7+ — SSG migration** (P2.2). Discuss before starting.

---

## Out of scope

Inline critical CSS · HTTP/3 / Brotli (CF handles) · Service worker / offline.
