# Pricing + Positioning Rework — antatlas-navigator backlog

**Branch:** `feat/pricing-positioning-rework`
**Started:** 2026-06-01
**Status:** scoped, not yet implemented. Pick any P0 item to start.

## Why this branch exists

Source: GTM co-founder review on 2026-06-01 (session). Two pricing/positioning decisions to land on the landing page:

1. **New 4-tier ladder** (cost-truthful, 2026-06-01-v2 — Solo killed after unit-economics audit).
   Source of truth: `~/.claude/projects/-Users-vozinkovskyi-dev-antatlas/memory/project_pilot_pricing_2026_05.md`
   Tiers: **$0 Design Partner / $390 Team (list $500) / $1,490 Business / $4,500+ Enterprise** (or $2,900 BYOK).

2. **Tighten positioning to single freshness wedge.** Current landing fights itself — `Hero.tsx:84` says "context layer for engineering systems" (abstract); `Hero.tsx:89` says "spots docs drift" (concrete). `ProductPillars.tsx` promotes three co-equal pillars (freshness / match-trust / system-map) while the system-map ships post-pilot — diluting the wedge and eroding trust.

## Anchoring principle

Every item on this branch must answer **"does this make a Director / VPE more likely to (a) self-qualify into Team or Business tier, or (b) sign a free Design Partner agreement?"** with a clear yes. Mintlify-shape free tier was explicitly rejected — do not add it. Solo $150 was also rejected as loss-making per cost-truthful unit-economics audit. Reasons in pricing memory.

## P0 — must ship before any outbound (founder time-blockers)

| # | Title | Files | Effort | Rationale |
|---|---|---|---|---|
| 1 | **Add visible pricing section + `/pricing` route** | new `src/components/landing/Pricing.tsx`, new `src/pages/Pricing.tsx`, `App.tsx` route, `Index.tsx` import, `Navbar.tsx` link | **DONE 2026-06-01** (uncommitted on `feat/pricing-positioning-rework`) | 4-tier ladder ($0/$390/$1,490/$4,500+) on `/pricing` route + homepage section. Decision tree + "what's not built yet" list. YC discount mention. Prerender + SEO head metadata wired. Lint/typecheck/build green |
| 1.2 | **Analytics on pricing CTAs** | `Pricing.tsx`, `pages/Pricing.tsx` | **DONE 2026-06-01** | `track("Pricing CTA Clicked", {tier, cta})` per tier button. `track("Pricing Page Viewed")` on `/pricing` mount. Uses `@/lib/track-lazy` |
| 1.3 | **Schema.org JSON-LD on Pricing** | `Pricing.tsx` | **DONE 2026-06-01** | Product + AggregateOffer + 4 Offer schemas with prices, descriptions, UnitPriceSpecification. Embedded in prerendered HTML for AI/Google rich-results crawlers |
| 1.4 | **llms.txt + llms-full.txt with pricing** | `public/llms.txt`, `public/llms-full.txt` | **DONE 2026-06-01** | Full 4-tier ladder + gated-features honesty list. AI-crawler surface for ChatGPT/Perplexity citations |
| 1.5 | **OG image variant for /pricing** | new `scripts/generate-og-pricing.mjs`, `public/og-pricing.png`, `scripts/prerender.mjs`, `entry-server.tsx` PageHead, `pages/Pricing.tsx`, `package.json` | **DONE 2026-06-01** | 1200×630 PNG with tier prices visible for share previews. Prerender injects og:image / twitter:image overrides when `head.image` set |
| 1.6 | **Mobile responsive safe fixes** | `Pricing.tsx` | **DONE 2026-06-01** | Bumped description `min-h` 3rem→4.5rem to absorb Team's longer text. Changed grid `lg:grid-cols-4` → `lg:grid-cols-2 xl:grid-cols-4` so 4-col only at ≥1280px. Founder still owes visual smoke test in browser |
| 2 | **Collapse Hero to single wedge** | `src/components/landing/Hero.tsx:80-90`, `src/pages/Index.tsx:107-111` head meta | S | Replace accent subtitle "The context layer for engineering systems" with the freshness wedge. Replace subheadline "AntAtlas spots docs drift after code and API changes…" with buyer-language version: *"Catch the Confluence pages that lie about your code, the day they start lying."* Update `head.title` + `head.description` accordingly. |
| 3 | **Demote sample-map section** | `src/pages/Index.tsx:69-91` (entire `<section id="sample-map">`) | S | Currently shows fancy canvas demo with footnote "Architecture mapping ships after the pilot." This is admitting an unbuilt feature above the fold. Either remove or move below `FAQ` as "What's coming next." |
| 4 | **Collapse ProductPillars to lead with freshness** | `src/components/landing/ProductPillars.tsx:3-40` | M | Three pillars dilute the wedge. Lead with freshness (current pillar #1). Demote match-trust to a sub-point inside the freshness pillar. Demote system-map to a single roadmap line below the pillars: *"Architecture mapping & dependency graph — ships post-pilot. Today's product is freshness-only."* |
| 5 | **Strengthen pilot success metric** | `src/components/landing/PilotOffer.tsx:112-114` | S | Current: "team finds and corrects at least 3 stale or missing pages." Too small to renew on. Replace with: *"By day 14, your team has reviewed ≥5 stale pages tied to specific commits, with named owners — either fixed in Confluence (via approval-gated diff) or killed. We deliver a 1-page pilot report you can paste into a CTO update."* |
| 6 | **Rewrite Backstage/Compass FAQ as positioning weapon** | `src/components/landing/FAQ.tsx:22-23` | S | Current is defensive ("different problem"). Replace with: *"Backstage tells you the service exists. AntAtlas tells you its docs are lying. Cortex tracks ownership; we track truth. Buyers run both."* |
| 7 | **Update PilotOffer pricing teaser to match new ladder** | `src/components/landing/PilotOffer.tsx:217-222` | **DONE 2026-06-01** (uncommitted) | Teaser now references Team $390 / Business $1,490 / Enterprise from $4,500 with link to `/pricing` |

## P1 — should ship before scaling outbound

| # | Title | Files | Effort | Rationale |
|---|---|---|---|---|
| 8 | **Add Team vs Business decision tree** | inside new `Pricing.tsx` or new `FAQ.tsx` entry | S | Buyer needs to self-qualify between Team ($390) and Business ($1,490). Decision: "≤25 engineers + ≤25 repos + ≤5 Confluence spaces = Team. Larger org + Champion-per-service needs = Business." |
| 9 | **Add YC alumni discount callout** | inside `Pricing.tsx` | S | 50% off first 12 months on Team tier only. Strong YC-network lead generator. |
| 10 | **Add "what's not built yet" public list** | new `src/components/landing/Roadmap.tsx` OR FAQ section | M | Buyer trust win. List honestly: route-file detection (Q3 2026), SSO/SAML (on request), Slack notifications (post-pilot), architecture map (post-pilot). Per `coverage-gaps-pilot.md` honesty principle. |
| 11 | **`/vs/backstage` competitor page** | new `src/pages/VsBackstage.tsx`, route in `App.tsx`, link from FAQ | M | First /vs page per `docs/keyword-research.md` cluster 3. Highest-leverage competitor — every buyer with Backstage installed needs this answered. ChatGPT/Perplexity cite /vs pages heavily. |
| 12 | **Update `head.description` site-wide** | `src/pages/Index.tsx:108-111`, `index.html` meta if present | S | Current SEO description repeats the abstract hero. Replace with the buyer-language wedge from item #2. |

## P2 — after first 5 design partners signed

| # | Title | Files | Effort | Rationale |
|---|---|---|---|---|
| 13 | **`/vs/mintlify` page** | new `src/pages/VsMintlify.tsx` | M | Per keyword research — "mintlify alternative" is a LOW-difficulty, LOW-volume product-aware keyword we should own. Honest about Mintlify's strengths (public docs hosting). |
| 14 | **`/vs/confluence` page** | new `src/pages/VsConfluence.tsx` | M | Tricky positioning — Confluence is what we INTEGRATE with, not replace. Frame as: "Confluence is your docs home; AntAtlas keeps them honest about your code." |
| 15 | **Founder voice + story section** | new `src/components/landing/FounderNote.tsx` between PilotOffer and FAQ | S | "I'm Vlad. I built this because every team I worked with had stale docs bite an on-call." Personal hook is missing. Match `FAQ.tsx:35` ("pre-GA, hands-on pilots") tone. |
| 16 | **Public-repo freshness audit lead magnet** | new `/audit` route + form + worker handler in `worker.ts` | L | Buyer pastes public repo + docs URL → gets freshness report by email within 24h. Founder runs it manually for now. Turns wedge into viral artifact. Tie to first blog post. |
| 17 | **Blog post — "We ran AntAtlas on [OSS project]"** | new `/blog/<slug>` route + content | M | First distribution artifact. Per `docs/keyword-research.md` action plan post 1 ("Why documentation goes stale") — but rooted in a real run, not theory. Screenshot becomes X/HN/LinkedIn tweet. |

## Explicitly OUT of scope on this branch

Do not creep into these — separate branches or post-revisit:

- **True free hobby tier.** Rejected in pricing memory with structural reasoning. Do not add `Free` column to Pricing.tsx. Design Partner ($0 for 8 weeks, time-bounded) is the free entry — that is sufficient.
- **AntColonyCanvas / colony/ polish.** GTM-neutral until architecture map ships and we sell it. Do not spend time on visuals here.
- **More FAQ entries.** Eight is already too many — items 6, 8, 10 may REPLACE rather than add.
- **A/B testing the hero.** Until ICP is sharp and pricing is on the page, A/B tests the wrong audience.
- **AI usage metering UI / `UsagePage.tsx`.** That lives in `antatlas-app`, not `antatlas-navigator`. Listed in pricing memory under "Where to surface usage in product."
- **`/blog` content engine beyond item #17.** First post lands here; ongoing blog is `docs/seo-geo-playbook.md` month-2 work.

## Acceptance — when this branch is mergeable

P0 items only define the mergeability bar:

- A buyer landing on `antatlas.ai` sees a single-wedge headline (freshness, not "context layer") within 2 seconds.
- A buyer can find pricing without clicking through to a sales call — either on the homepage or at `/pricing`.
- The pricing page shows all 5 tiers ($0 / $150 / $500 / $2K / $5K-15K) with honest gated-feature notes.
- The sample-map "ships after the pilot" disclaimer is no longer above the fold.
- PilotOffer success metric reads "≥5 pages, named owners, 1-page report" — not "3 pages."
- The Backstage/Compass FAQ entry leads with a sharp comparison ("docs are lying"), not a hedge ("different problem").
- All existing Vitest tests still pass; new tests cover Pricing.tsx component render + tier data.

## Sequencing rule (small commits, one purpose each)

Each `git commit` on this branch addresses exactly one of:
- a single component change + its tests (`Hero.tsx`, `ProductPillars.tsx`, `PilotOffer.tsx`, `FAQ.tsx` — one per commit)
- a new component scaffolded (`Pricing.tsx`, `VsBackstage.tsx`, etc. — one per commit)
- a route addition (`App.tsx` + `pages/<Page>.tsx` paired)
- a copy/text-only change (head meta, deliverables list)

No "fixed everything" commits. Reverting any single commit must leave the branch in a buildable, testable state. Follows the same rule as `antatlas-api/docs/backlog/coverage-gaps-pilot.md`.

## How to resume this work

When you return to this task in a new conversation:

1. **Check current branch:** `git -C /Users/vozinkovskyi/dev/antatlas/antatlas-navigator status` — should be on `feat/pricing-positioning-rework`. If not: `git switch feat/pricing-positioning-rework`.
2. **Re-read the pricing memory:** `~/.claude/projects/-Users-vozinkovskyi-dev-antatlas/memory/project_pilot_pricing_2026_05.md` — source of truth for tier numbers and language.
3. **Read this file** + the GTM review from the originating session for full context.
4. **Pick a P0 item** and implement it as a single commit. Run `npm run lint && npm run test && npm run build` before committing.
5. **Update this file's status table** as items ship — change `Effort` column to `DONE — <commit-sha>` per the `coverage-gaps-pilot.md` precedent.
6. Do NOT push or open a PR until ALL P0 items are done — this branch ships as one cohesive positioning change, not as a drip.

## This branch is Phase 0 of the 22-week roadmap

This entire backlog corresponds to **Phase 0 (Pre-flight)** in the roadmap memory `project_roadmap_to_paid_2026_06.md`. The hard deadline for ALL P0 items is **2026-06-21**. After Phase 0, outbound starts (Phase 1) and there is no time to come back to landing-page changes.

P0 items here ARE the Phase 0 work. P1 items here ship in Phase 0 if buffer permits, otherwise slip to Phase 1 first week. P2 items here are deferred to Phase 1+.

If Phase 0 EXIT GATE (Jun 21) is missed by more than 1 week, the whole roadmap re-plans — see roadmap memory "When to rewrite this roadmap" section.

## Cross-references

- **Strategic roadmap (this backlog is Phase 0):** `~/.claude/projects/-Users-vozinkovskyi-dev-antatlas/memory/project_roadmap_to_paid_2026_06.md`
- Pricing source of truth: `~/.claude/projects/-Users-vozinkovskyi-dev-antatlas/memory/project_pilot_pricing_2026_05.md` (includes Rejected scope expansions 2026-06-01)
- ICP source of truth: same memory file + GTM review session 2026-06-01
- SEO/content plan: `docs/seo-geo-playbook.md`, `docs/keyword-research.md`
- Honesty principle precedent: `../antatlas-api/docs/backlog/coverage-gaps-pilot.md`
- Enterprise gate logic: `../antatlas-api/tasks/enterprise-readiness.md`
- Multi-user (what's shipped, what isn't): `../antatlas-api/docs/features/multi-user.md`
