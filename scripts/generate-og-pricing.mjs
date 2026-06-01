// Builds public/og-pricing.png — a 1200×630 PNG used by og:image / twitter:image
// for the /pricing route. Pricing tiers visible in the share preview so people
// browsing X/LinkedIn/Slack threads see prices, not a generic logo.
//
// Run with: node scripts/generate-og-pricing.mjs

import sharp from "sharp";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outPath = resolve(__dirname, "../public/og-pricing.png");

const W = 1200;
const H = 630;

// Logo placed top-left, scaled smaller than landing OG.
const ANT_SCALE = 1.6;
const ANT_CX_RAW = 60;
const ANT_CY_RAW = 50;
const LOGO_X = 90;
const LOGO_Y = 90;
const ANT_TX = LOGO_X - ANT_CX_RAW * ANT_SCALE;
const ANT_TY = LOGO_Y - ANT_CY_RAW * ANT_SCALE;

const tiers = [
  { name: "Design Partner", price: "$0", note: "8-week pilot" },
  { name: "Team", price: "$390", note: "/mo · ≤25 eng" },
  { name: "Business", price: "$1,490", note: "/mo · 25-100 eng" },
  { name: "Enterprise", price: "$4,500+", note: "/mo · or $2,900 BYOK" },
];

const CARD_W = 240;
const CARD_GAP = 30;
const CARD_H = 260;
const CARDS_TOTAL_W = CARD_W * 4 + CARD_GAP * 3;
const CARDS_START_X = (W - CARDS_TOTAL_W) / 2;
const CARDS_Y = 290;

const cardSvgs = tiers
  .map((tier, i) => {
    const x = CARDS_START_X + i * (CARD_W + CARD_GAP);
    const isTeam = tier.name === "Team";
    const stroke = isTeam ? "#ea6b3c" : "#2a2d35";
    const strokeWidth = isTeam ? "2.5" : "1.5";
    return `
      <rect x="${x}" y="${CARDS_Y}" width="${CARD_W}" height="${CARD_H}" rx="14" ry="14"
            fill="#13151b" stroke="${stroke}" stroke-width="${strokeWidth}" opacity="0.95"/>
      <text x="${x + CARD_W / 2}" y="${CARDS_Y + 55}" text-anchor="middle"
            font-family="Helvetica, Arial, sans-serif" font-size="22" font-weight="600"
            fill="#e6e7ea">${tier.name}</text>
      <text x="${x + CARD_W / 2}" y="${CARDS_Y + 140}" text-anchor="middle"
            font-family="Helvetica, Arial, sans-serif" font-size="54" font-weight="700"
            fill="${isTeam ? "#ea6b3c" : "#f5f6f8"}">${tier.price}</text>
      <text x="${x + CARD_W / 2}" y="${CARDS_Y + 195}" text-anchor="middle"
            font-family="Helvetica, Arial, sans-serif" font-size="16" font-weight="400"
            fill="#8a8d96">${tier.note}</text>
    `;
  })
  .join("\n");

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
    <radialGradient id="halo" cx="50%" cy="35%" r="60%">
      <stop offset="0%" stop-color="#ea6b3c" stop-opacity="0.08"/>
      <stop offset="100%" stop-color="#ea6b3c" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <ellipse cx="${W / 2}" cy="220" rx="600" ry="200" fill="url(#halo)"/>

  <g transform="translate(${ANT_TX}, ${ANT_TY}) scale(${ANT_SCALE})">
    <ellipse cx="60" cy="88" rx="15" ry="13" fill="url(#ant-grad)"/>
    <ellipse cx="60" cy="64" rx="11" ry="10" fill="url(#ant-grad)"/>
    <ellipse cx="60" cy="44" rx="13" ry="12" fill="url(#ant-grad)"/>
    <path d="M52 36 Q40 18 30 10" stroke="#e85d2c" stroke-width="2.5" stroke-linecap="round" fill="none"/>
    <path d="M68 36 Q80 18 90 10" stroke="#e85d2c" stroke-width="2.5" stroke-linecap="round" fill="none"/>
    <circle cx="30" cy="10" r="3.5" fill="#e85d2c"/>
    <circle cx="90" cy="10" r="3.5" fill="#e85d2c"/>
    <circle cx="52" cy="41" r="5" fill="#0d0e12"/>
    <circle cx="68" cy="41" r="5" fill="#0d0e12"/>
    <circle cx="53" cy="40" r="2" fill="#1a9e8c"/>
    <circle cx="69" cy="40" r="2" fill="#1a9e8c"/>
  </g>

  <text x="${LOGO_X + 70}" y="${LOGO_Y + 12}"
        font-family="Helvetica, Arial, sans-serif" font-size="42" font-weight="700"
        fill="#f5f6f8">AntAtlas</text>

  <text x="${W / 2}" y="200" text-anchor="middle"
        font-family="Helvetica, Arial, sans-serif" font-size="20" font-weight="600"
        letter-spacing="6" fill="#ea6b3c">PRICING</text>
  <text x="${W / 2}" y="252" text-anchor="middle"
        font-family="Helvetica, Arial, sans-serif" font-size="40" font-weight="700"
        fill="#f5f6f8">Honest pricing. Named upfront in pilot.</text>

  <text x="${W / 2}" y="595" text-anchor="middle"
        font-family="Helvetica, Arial, sans-serif" font-size="18" font-weight="400"
        fill="#8a8d96">antatlas.ai/pricing · YC alumni 50% off Team for 12 months</text>

  ${cardSvgs}
</svg>
`.trim();

await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(outPath);

console.log(`✓ wrote ${outPath}`);
