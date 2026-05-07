// Builds public/og-image.png — a 1200×630 PNG used by og:image / twitter:image.
//
// Renders the entire image as a single SVG (background + ant illustration +
// brand text), then converts to PNG via sharp. No external assets needed
// beyond what's already in the brand colour palette.
//
// Run with: node scripts/generate-og-image.mjs
// Re-run when the title/tagline copy changes.

import sharp from "sharp";
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outPath = resolve(__dirname, "../public/og-image.png");

// 1200×630 — the exact OG/Twitter recommended size, declared in index.html
// via og:image:width / og:image:height.
const W = 1200;
const H = 630;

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
      <stop offset="0%" stop-color="#ea6b3c" stop-opacity="0.15"/>
      <stop offset="100%" stop-color="#ea6b3c" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <circle cx="220" cy="315" r="280" fill="url(#halo)"/>

  <g transform="translate(120, 175) scale(2.8)">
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

  <g font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif">
    <text x="540" y="180" fill="#ea6b3c" font-size="48" font-weight="700" letter-spacing="4">ANTATLAS</text>
    <text x="540" y="262" fill="#ffffff" font-size="52" font-weight="700">The context layer for</text>
    <text x="540" y="326" fill="#ffffff" font-size="52" font-weight="700">engineering systems.</text>
    <text x="540" y="390" fill="#9ca3af" font-size="22" font-weight="400">Spots docs drift after code and API changes —</text>
    <text x="540" y="423" fill="#9ca3af" font-size="22" font-weight="400">shows what&apos;s affected, explains why,</text>
    <text x="540" y="456" fill="#9ca3af" font-size="22" font-weight="400">and suggests an update you can approve.</text>
  </g>

  <!-- Call-to-action pill (validator flagged "missing CTA") -->
  <g transform="translate(540, 510)">
    <rect x="0" y="0" width="220" height="56" rx="12" fill="#ea6b3c"/>
    <text x="110" y="36" text-anchor="middle" fill="#ffffff" font-size="22" font-weight="600"
          font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif">
      Start a pilot →
    </text>
  </g>
  <text x="780" y="546" fill="#6b7280" font-size="20" font-weight="400"
        font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif">
    antatlas.ai
  </text>
</svg>
`.trim();

await sharp(Buffer.from(svg))
  .png({ compressionLevel: 9 })
  .toFile(outPath);

console.log(`✓ wrote ${outPath}`);
