// Builds public/og-image.png — a 1200×630 PNG used by og:image / twitter:image.
//
// Renders the AntAtlas wordmark + ant logo, both centered horizontally and
// stacked vertically as a single group. Wordmark mirrors the landing page's
// hero h1 styling (font-bold, tracking-tight, leading-none, "Ant" in white +
// "Atlas" in accent orange).
//
// Run with: node scripts/generate-og-image.mjs

import sharp from "sharp";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outPath = resolve(__dirname, "../public/og-image.png");

const W = 1200;
const H = 630;
const CX = W / 2;

// Layout: wordmark on top, ant below, vertically centered as a group.
const WORDMARK_Y = 270;     // baseline
const ANT_SCALE = 3.2;
const ANT_CX_RAW = 60;
const ANT_CY_RAW = 50;
const ANT_CX = CX;
const ANT_CY = 460;
const ANT_TX = ANT_CX - ANT_CX_RAW * ANT_SCALE;
const ANT_TY = ANT_CY - ANT_CY_RAW * ANT_SCALE;

// Hero h1 styling parity (Tailwind text-8xl ≈ 96px, tracking-tight ≈ -0.025em,
// font-bold = 700, leading-none = line-height 1). font-family falls back through
// the same stack as index.css; "Clash Display" is unlikely to be installed on
// the headless renderer, so system-ui will take over — visually similar weight.
const FONT_STACK = `'Clash Display', Lexend, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif`;
const WORDMARK_SIZE = 140;
const WORDMARK_TRACKING = -3.5;

const svg = `
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0d0e12"/>
      <stop offset="100%" stop-color="#1a1d24"/>
    </linearGradient>
    <linearGradient id="ant-grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ea6b3c"/>
      <stop offset="100%" stop-color="#b84a1f"/>
    </linearGradient>
    <radialGradient id="halo" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#ea6b3c" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#ea6b3c" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <circle cx="${ANT_CX}" cy="${ANT_CY}" r="280" fill="url(#halo)"/>

  <text x="${CX}" y="${WORDMARK_Y}" text-anchor="middle"
        fill="#ffffff" font-size="${WORDMARK_SIZE}" font-weight="700"
        letter-spacing="${WORDMARK_TRACKING}"
        font-family="${FONT_STACK}">Ant<tspan fill="#ea6b3c">Atlas</tspan></text>

  <g transform="translate(${ANT_TX}, ${ANT_TY}) scale(${ANT_SCALE})">
    <ellipse cx="60" cy="88" rx="15" ry="13" fill="url(#ant-grad)"/>
    <ellipse cx="60" cy="64" rx="11" ry="10" fill="url(#ant-grad)"/>
    <ellipse cx="60" cy="44" rx="13" ry="12" fill="url(#ant-grad)"/>
    <path d="M49 60 Q34 52 24 46" stroke="#e85d2c" stroke-width="2.5" stroke-linecap="round" fill="none"/>
    <path d="M49 66 Q31 66 20 60" stroke="#e85d2c" stroke-width="2.5" stroke-linecap="round" fill="none"/>
    <path d="M49 74 Q34 80 26 88" stroke="#e85d2c" stroke-width="2.5" stroke-linecap="round" fill="none"/>
    <path d="M71 60 Q86 52 96 46" stroke="#e85d2c" stroke-width="2.5" stroke-linecap="round" fill="none"/>
    <path d="M71 66 Q89 66 100 60" stroke="#e85d2c" stroke-width="2.5" stroke-linecap="round" fill="none"/>
    <path d="M71 74 Q86 80 94 88" stroke="#e85d2c" stroke-width="2.5" stroke-linecap="round" fill="none"/>
    <path d="M52 36 Q40 18 30 10" stroke="#e85d2c" stroke-width="2.5" stroke-linecap="round" fill="none"/>
    <path d="M68 36 Q80 18 90 10" stroke="#e85d2c" stroke-width="2.5" stroke-linecap="round" fill="none"/>
    <circle cx="30" cy="10" r="3.5" fill="#e85d2c"/>
    <circle cx="90" cy="10" r="3.5" fill="#e85d2c"/>
    <circle cx="52" cy="41" r="5" fill="#0d0e12"/>
    <circle cx="68" cy="41" r="5" fill="#0d0e12"/>
    <circle cx="53" cy="40" r="2" fill="#1a9e8c"/>
    <circle cx="69" cy="40" r="2" fill="#1a9e8c"/>
  </g>
</svg>
`.trim();

await sharp(Buffer.from(svg))
  .png({ compressionLevel: 9 })
  .toFile(outPath);

console.log(`✓ wrote ${outPath}`);
