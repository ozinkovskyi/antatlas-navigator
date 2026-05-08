# SEO + GEO Playbook for AntAtlas

Compact, prioritized guide. Top of list = highest ROI.

---

## ✅ What's already shipped (`index.html`, `public/`)

- `<title>`, `meta description`, canonical, robots, googlebot meta
- Full OG + Twitter tags (image 1200×630, alt, type, dimensions)
- `og-image.png` 1200×630 — generated from `scripts/generate-og-image.mjs`
- `robots.txt` — open to all bots (incl. GPTBot/ClaudeBot/PerplexityBot)
- `sitemap.xml` — 3 URLs with lastmod/priority
- `llms.txt` + `llms-full.txt` — GEO surface for AI crawlers

This is the **baseline**. Without the steps below, search engines won't find the site fast.

---

## 🚨 Day 1 — Free, ~1h work, biggest win

| # | Action | Time |
|---|---|---|
| 1 | **Google Search Console**: add `antatlas.ai`, verify via Cloudflare DNS TXT, submit `https://antatlas.ai/sitemap.xml`, click "Request Indexing" on `/` | 20m |
| 2 | **Bing Webmaster Tools**: "Import from Search Console" (one click) → covers Bing, ChatGPT search, DuckDuckGo, Yahoo | 5m |
| 3 | **LinkedIn personal/company profile**: add `antatlas.ai` to website field — first crawled backlink | 2m |
| 4 | **Twitter/X bio**: add `antatlas.ai` link | 2m |
| 5 | **GitHub org/profile**: add link in README/bio | 5m |
| 6 | **One LinkedIn post + one tweet** with the link → Bingbot crawls these in minutes | 10m |

→ Google starts indexing within **24-72h**. Without step 1, this can take weeks.

---

## 📅 Week 1

### 7. ProductHunt teaser page
- DR-50+ backlink, free, 5 minutes
- "Coming soon" status if not launched

### 8. Show HN post (optional but powerful)
- Tuesday/Wednesday 8-10am EST
- "Show HN: AntAtlas — context layer for engineering systems"
- Single post = thousands of uniques + 5-50 quality backlinks

### 9. Manual AI submission
- Tweet `@perplexity_ai` with site link (their CMs accelerate indexing)
- Brave Search auto-picks via sitemap
- Anthropic Claude / ChatGPT: nothing direct — work via Bing index

---

## 📈 Month 1 — Content engine

### 10. Launch `/blog` with 4-6 posts
SEO-optimized titles targeting ICP queries:
- "Why documentation goes stale: 3 patterns in distributed teams"
- "Detecting docs drift after API changes: a practical guide"
- "AntAtlas vs Mintlify vs Confluence: when each fits"
- "The cost of stale docs: 2026 analysis"
- Pilot case study: "[Customer] cut onboarding 3 weeks → 5 days"
- "OpenAPI to Confluence: keeping docs in sync"

Each post = new sitemap URL = new ranking opportunity.

### 11. Comparison pages (critical for AI citations)
- `antatlas.ai/vs/mintlify`
- `antatlas.ai/vs/confluence`
- `antatlas.ai/vs/docusaurus`

ChatGPT/Perplexity cite these when users ask "X vs Y".

### 12. Cross-post to dev.to / Hashnode with canonical → backlink + traffic

### 13. Reddit (organic, no spam)
- r/devops r/programming r/Confluence r/engineeringmanagers
- Useful comments in doc-drift discussions with link when relevant

---

## 🚀 Month 1-3 — Authority

### 14. Listicle directories (DR-70+ backlinks)
- Capterra, G2, Slant, Product Hunt — list under "Documentation Tools"

### 15. Guest posts (2-3 critical for Google authority signal)
- LeadDev, Software Engineering Daily, InfoQ, Pragmatic Engineer

### 16. SEMrush/Ahrefs ($99/mo) — find low-competition keywords
- Track competitor backlinks (Mintlify, Backstage, Compass) → outreach to same sites

---

## 🤖 GEO-specific (AI search inclusion)

### 17. FAQ-structured posts
- "What is documentation drift?" / "How does AntAtlas compare to manual review?" / "Can AntAtlas integrate with X?"
- ChatGPT/Claude/Perplexity prefer Q&A structure for citations

### 18. Stack Overflow answers
- Reply on doc-staleness questions with helpful content + link
- DR-92, AI systems cite SO heavily

### 19. arXiv paper (if applicable)
- Technical doc drift detection algorithm → arXiv → permanent citation in AI training data
- Anthropic + OpenAI explicitly use arXiv

### 20. Wikipedia listing (long-term)
- Once product matures, add to "Documentation tools" listing
- Massive signal for ALL AI training datasets

---

## 📊 Metrics to track (3-month targets)

| Metric | Where | Target |
|---|---|---|
| Indexed pages | Search Console | 20+ |
| Branded query impressions/mo | Search Console | 500+ |
| Referring domains | Ahrefs / free Google search `link:antatlas.ai` | 30+ |
| Domain Rating (DR) | Ahrefs | 15+ |
| Bing coverage | Bing Webmaster | 100% |
| AI citations | Weekly: search "AntAtlas" in Perplexity/ChatGPT | 1+ |

---

## ⏱ Realistic timeline

| Query type | When findable |
|---|---|
| `site:antatlas.ai` | 3-7 days after Search Console submit |
| `antatlas` (brand) | 1-2 weeks |
| `antatlas docs drift` | 2-4 weeks |
| Generic (`documentation drift detection`) | **3-6 months** + content + backlinks |
| Perplexity/ChatGPT/Claude citations | 2-8 weeks after Google indexing + their refresh cycle |

---

## 💸 If budget is available

| Spend | What | When |
|---|---|---|
| $500-800 | ProductHunt featured launch | Month 1 |
| $1000-3000 | Sponsored newsletter post (Pragmatic Engineer / SLW) | Month 1-2 |
| $2000-5000/mo | Content agency (1 SEO post/week) | Ongoing |
| $1500-3000/mo | Linkbuilding agency (HARO, guest posts) | Month 2-6 |

---

## 🛠 Tools

| Tool | Use | Free/Paid |
|---|---|---|
| Google Search Console | Index status, queries, fixes | Free |
| Bing Webmaster | Bing/ChatGPT indexing | Free |
| Ahrefs / SEMrush | Keyword research, backlinks | Paid ($99-449/mo) |
| https://www.opengraph.xyz/ | OG/Twitter preview | Free |
| FB Sharing Debugger | Force re-scrape FB cache | Free |
| LinkedIn Post Inspector | Force re-scrape LinkedIn | Free |
| `npm run generate:og` | Regenerate og-image.png | Free (in repo) |

---

## ⚡ TL;DR — what to do TODAY

1. Google Search Console — submit sitemap (20 min)
2. Bing Webmaster Tools — import from GSC (5 min)
3. LinkedIn + Twitter post with link (10 min)
4. ProductHunt teaser (5 min)
5. (Optional) Schedule Show HN for Tuesday 8am EST

After today, focus on **content engine + comparison pages** for the next month.
