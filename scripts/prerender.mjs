#!/usr/bin/env node
// SSG prerender step. Runs after `vite build` (client) + `vite build --ssr`
// (server bundle in dist/server). For each known route we call render(url)
// from the SSR bundle, splice the resulting body HTML into the client's
// index.html template, swap in per-page <title>/<meta>/canonical/OG/
// Twitter tags, and write dist/<route>/index.html.
//
// Why a hand-rolled script instead of vite-react-ssg? Vite 8 / Rolldown
// hasn't been blessed by the library yet (peers cap at Vite 7). This
// script uses only public Vite + react-dom/server APIs, so Vite 9/10
// won't break it. ~100 LOC, zero new deps.

import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import Beasties from "beasties";

const PROJECT_ROOT = path.resolve(process.cwd());
const DIST = path.join(PROJECT_ROOT, "dist");
const SERVER_BUNDLE = path.join(DIST, "server", "entry-server.js");
const TEMPLATE = path.join(DIST, "index.html");
const SITE_ORIGIN = "https://antatlas.ai";

// Routes to prerender. The `out` field is what we write under dist/.
// `/` → dist/index.html; `/privacy` → dist/privacy/index.html so
// Cloudflare's static-asset resolution serves it for /privacy.
const ROUTES = [
  { url: "/",        out: "index.html" },
  { url: "/pricing", out: "pricing/index.html" },
  { url: "/privacy", out: "privacy/index.html" },
  { url: "/terms",   out: "terms/index.html" },
  { url: "/404",     out: "404.html" },
];

function fail(msg) {
  console.error(`prerender: ${msg}`);
  process.exit(1);
}

if (!fs.existsSync(TEMPLATE)) {
  fail(`missing ${TEMPLATE}. Did 'vite build' run first?`);
}
if (!fs.existsSync(SERVER_BUNDLE)) {
  fail(`missing ${SERVER_BUNDLE}. Did 'vite build --ssr' run first?`);
}

const template = fs.readFileSync(TEMPLATE, "utf-8");
if (!template.includes('<div id="root"></div>')) {
  fail("template lost the empty <div id=\"root\"></div> sentinel; cannot splice.");
}

const { render } = await import(pathToFileURL(SERVER_BUNDLE).href);
if (typeof render !== "function") {
  fail("server bundle did not export render(url): { html, head }");
}

// HTML-attribute-safe escape. The `head` strings are author-controlled
// (not user input), but we escape anyway so an apostrophe in a title
// doesn't end an attribute and break parsing.
function attr(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;");
}

function injectHead(html, head) {
  const canonical = head.path === "/" ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${head.path}`;
  const title = attr(head.title);
  const description = attr(head.description);
  // Route-scoped OG/Twitter image override. When `head.image` is set (e.g.
  // /pricing → /og-pricing.png), rewrite the share-preview asset URLs so
  // posts about that route render with the tier-prices card instead of the
  // generic site-wide logo.
  const imageUrl = head.image ? `${SITE_ORIGIN}${head.image}` : null;

  let next = html
    .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
    .replace(
      /<meta name="description" content="[^"]*"/,
      `<meta name="description" content="${description}"`,
    )
    .replace(
      /<link rel="canonical" href="[^"]*"/,
      `<link rel="canonical" href="${canonical}"`,
    )
    .replace(
      /<meta property="og:url" content="[^"]*"/,
      `<meta property="og:url" content="${canonical}"`,
    )
    .replace(
      /<meta property="og:title" content="[^"]*"/,
      `<meta property="og:title" content="${title}"`,
    )
    .replace(
      /<meta property="og:description" content="[^"]*"/,
      `<meta property="og:description" content="${description}"`,
    )
    .replace(
      /<meta property="twitter:url" content="[^"]*"/,
      `<meta property="twitter:url" content="${canonical}"`,
    )
    .replace(
      /<meta name="twitter:title" content="[^"]*"/,
      `<meta name="twitter:title" content="${title}"`,
    )
    .replace(
      /<meta name="twitter:description" content="[^"]*"/,
      `<meta name="twitter:description" content="${description}"`,
    );

  if (imageUrl) {
    const safeImage = attr(imageUrl);
    const safeAlt = attr(`${head.title}`);
    next = next
      .replace(
        /<meta property="og:image" content="[^"]*"/,
        `<meta property="og:image" content="${safeImage}"`,
      )
      .replace(
        /<meta property="og:image:secure_url" content="[^"]*"/,
        `<meta property="og:image:secure_url" content="${safeImage}"`,
      )
      .replace(
        /<meta property="og:image:alt" content="[^"]*"/,
        `<meta property="og:image:alt" content="${safeAlt}"`,
      )
      .replace(
        /<meta name="twitter:image" content="[^"]*"/,
        `<meta name="twitter:image" content="${safeImage}"`,
      )
      .replace(
        /<meta name="twitter:image:alt" content="[^"]*"/,
        `<meta name="twitter:image:alt" content="${safeAlt}"`,
      );
  }

  return next;
}

// Beasties: scans each generated HTML to find which CSS selectors are
// actually used above-the-fold, inlines those rules into <style> in
// <head>, and converts the original <link rel="stylesheet"> into an
// async preload. Result: FCP no longer waits on the full 88 KB CSS
// download — only the ~10 KB of critical rules block first paint.
const beasties = new Beasties({
  path: DIST,
  publicPath: "/",
  // `false`: keep the original <link rel="stylesheet"> unchanged. Render-
  // blocking (~50 ms LCP cost on the full 88 KB CSS) but JS-free and
  // CSP-proof — no inline onload handler needed. We previously tried
  // "swap" and "media", both of which require an inline onload swap;
  // when CSP `script-src 'unsafe-inline'` failed to cover inline event
  // handlers in some browsers, the swap never fired and nested routes
  // (/pricing, /privacy, /terms) rendered unstyled because they have
  // <1 KB of inline critical CSS to fall back on. Correctness > LCP
  // optimization for a solo-founder pre-revenue landing.
  preload: false,
  // Keep the shared CSS file intact. Beasties mutates the source CSS
  // file on disk between page passes when pruneSource is true: rules
  // inlined into the first page get stripped from source, so later
  // pages (/pricing, /privacy, /terms) end up with a shared CSS file
  // that's missing the classes they actually use. The homepage hides
  // this because its 22 KB of inline critical CSS covers the gap;
  // nested routes have <1 KB inline and render unstyled.
  // Cost of disabling: shared CSS file ships at its full ~80 KB
  // (~12 KB gzipped) instead of being pruned down. Trivial for a
  // 5-page marketing landing. Correctness > pruning savings.
  pruneSource: false,
  // Drop any selector that has no matching DOM node in the prerendered
  // HTML — shrinks the inline payload from ~25 KB → ~10-15 KB on the
  // landing page (most Tailwind classes are unused per-page).
  reduceInlineStyles: true,
  mergeStylesheets: false,
  logLevel: "silent",
});

let count = 0;
let critTotal = 0;
for (const { url, out } of ROUTES) {
  const { html: body, head } = render(url);
  let page = template.replace(
    '<div id="root"></div>',
    `<div id="root">${body}</div>`,
  );
  page = injectHead(page, head);

  // Critical CSS inlining. Beasties needs the path option set to dist/
  // so it can resolve /assets/index-*.css to an actual file on disk.
  const before = page.length;
  page = await beasties.process(page);
  const after = page.length;
  critTotal += after - before;

  const outPath = path.join(DIST, out);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, page);
  const grew = (after - before) / 1024;
  console.log(
    `prerender: ${url.padEnd(10)} → ${path.relative(PROJECT_ROOT, outPath)} (+${grew.toFixed(1)} KB inline CSS)`,
  );
  count += 1;
}

// Clean up the SSR bundle — intermediate artifact, not shipped.
fs.rmSync(path.join(DIST, "server"), { recursive: true, force: true });

console.log(`prerender: wrote ${count} pages`);
