# AntAtlas — Keyword Research

Compact strategy doc. Numbers are rough estimates without paid tools (Ahrefs/SEMrush) — validate before content investment.

---

## Methodology

Keywords organized by **funnel stage** (problem-aware → solution-aware → product-aware → branded) and **search intent** (info / commercial / transactional).

For each cluster:
- Volume tier: HIGH (1k+/mo) · MID (100-1k) · LOW (<100)
- Difficulty: H/M/L
- Priority: 🟢 ship / 🟡 later / 🔴 skip

---

## Cluster 1 — Problem-aware (top of funnel) 🟢

User: "I have a documentation problem but don't know there's a solution category."

| Keyword | Volume | Difficulty | Intent | Priority |
|---|---|---|---|---|
| documentation drift | LOW | L | info | 🟢 first blog post |
| stale documentation | LOW | L | info | 🟢 |
| outdated documentation | MID | M | info | 🟢 |
| keep documentation up to date | MID | M | info | 🟢 |
| how to maintain technical documentation | MID | M | info | 🟢 |
| documentation that doesn't match code | LOW | L | info | 🟢 |
| confluence pages out of date | LOW | L | info | 🟢 hyper-targeted |

**Strategy:** Long-form blog posts answering each. Bulky educational content ranks long-term + becomes citation source for AI.

**Sample titles:**
- "Why documentation goes stale (and how to actually fix it)"
- "3 signs your engineering docs are out of sync with code"
- "Confluence pages going outdated? Here's the root cause"

---

## Cluster 2 — Solution-aware (mid funnel) 🟢

User: "I know I need to keep docs synced with code, but how?"

| Keyword | Volume | Difficulty | Intent | Priority |
|---|---|---|---|---|
| documentation as code | HIGH | H | info | 🟡 saturated |
| doc-code sync | LOW | L | info | 🟢 |
| automated documentation tools | MID | H | commercial | 🟡 high competition |
| API documentation automation | MID | M | commercial | 🟢 |
| documentation drift detection | LOW | L | commercial | 🟢 own this |
| documentation freshness | LOW | L | commercial | 🟢 own this — your product term |
| code-aware documentation | LOW | L | commercial | 🟢 |
| living documentation tool | LOW | M | commercial | 🟢 |

**Strategy:** Comparison + "how to" content with product CTA. Target the LOW-volume LOW-difficulty terms first — easy wins, high conversion.

**Sample titles:**
- "Documentation drift detection: a practical guide"
- "Automating API documentation updates without losing review control"
- "What is documentation freshness and how to measure it"

---

## Cluster 3 — Product-aware (bottom funnel) 🟢

User: "I'm comparing tools."

| Keyword | Volume | Difficulty | Intent | Priority |
|---|---|---|---|---|
| mintlify alternative | LOW-MID | M | commercial | 🟢 |
| swimm alternative | LOW | M | commercial | 🟢 |
| readme.com alternative | LOW | M | commercial | 🟢 |
| confluence alternative engineering | LOW | M | commercial | 🟢 |
| best documentation tool for engineering | MID | H | commercial | 🟡 |
| backstage documentation | LOW | M | commercial | 🟢 niche |
| compass atlassian documentation | LOW | L | commercial | 🟢 |

**Strategy:** Dedicated landing pages at `antatlas.ai/vs/<competitor>`. ChatGPT/Perplexity heavily cite these for "X vs Y" queries.

**Pages to ship:**
- `/vs/mintlify`
- `/vs/swimm`
- `/vs/confluence`
- `/vs/readme`
- `/vs/backstage`

Each page: comparison table + "When to choose AntAtlas" + "When to choose [competitor]" + CTA.

---

## Cluster 4 — Audience-specific 🟡

User searches by their role.

| Keyword | Volume | Difficulty | Intent | Priority |
|---|---|---|---|---|
| platform engineering documentation | LOW | M | info | 🟡 |
| devex tools | MID | H | commercial | 🔴 too broad |
| engineering manager onboarding tools | LOW | M | commercial | 🟡 |
| reduce engineering onboarding time | LOW | M | info | 🟡 |
| internal developer experience | MID | H | info | 🔴 saturated |
| staff engineer tools | LOW | L | info | 🟡 niche |

**Strategy:** Defer to month 3+. These are persona content, value lower than direct problem/solution keywords.

---

## Cluster 5 — Long-tail questions 🟢

These rank fast, get featured snippets, become AI citations.

| Question | Where to answer |
|---|---|
| "What is documentation drift?" | Blog FAQ post |
| "How to detect stale documentation?" | Blog post |
| "Can AI keep documentation up to date?" | Blog post |
| "How does AntAtlas compare to Mintlify?" | `/vs/mintlify` |
| "Does AntAtlas integrate with Confluence?" | FAQ section + dedicated page |
| "What is doc-code matching?" | Glossary page |
| "How long does AntAtlas onboarding take?" | FAQ |

**Strategy:** Q&A-structured posts. ChatGPT/Claude/Perplexity literally cite Q&A blocks verbatim when users ask matching questions.

---

## Cluster 6 — Branded 🟢

| Keyword | Volume | Action |
|---|---|---|
| antatlas | low (will grow) | Already cover via homepage |
| antatlas.ai | low | Same |
| antatlas docs | TBD | Reserve `/docs` route once docs land |
| antatlas pricing | TBD | Reserve `/pricing` route |
| antatlas vs [competitor] | TBD | The /vs/ pages above already cover |

**Strategy:** Make sure everyone is reachable. When PR/community grows brand, these become top traffic sources.

---

## What NOT to chase 🔴

| Keyword | Why skip |
|---|---|
| documentation | Too generic. Wikipedia + Atlassian own SERP. |
| docs | Same. |
| api docs | High volume but Postman + Stoplight + ReadMe own it. |
| internal documentation | Notion + Confluence dominate. |
| developer experience | DR-90 sites (Backstage, GitHub blog) own all positions. |

Don't waste content energy on these for the first 12 months. They're "vanity keywords" — high volume, zero achievable ranking for a fresh domain.

---

## Tools to actually validate this

| Tool | Use | Cost |
|---|---|---|
| **Google Search Console** | Real impressions/clicks for terms you already rank for | Free |
| **Google Trends** | Term momentum (up/down) | Free |
| **People Also Ask** | Long-tail extraction (Google search the seed keyword) | Free |
| **Answer the Public** | Question-format keywords | Free tier |
| **Ubersuggest** | Volume + difficulty estimates | Free 3/day, $29/mo |
| **Ahrefs Keywords Explorer** | Most accurate volume/difficulty/SERP analysis | $99/mo |
| **SEMrush Keyword Magic** | Same | $129/mo |

**Pragmatic stack for first 6 months:**
- Google Search Console (free, mandatory)
- Google Trends (free)
- People Also Ask (free, manual)
- Ubersuggest (free tier sufficient for 100 queries)

Skip Ahrefs until you have 5+ posts ranking — then it pays back.

---

## Action plan — first 4 blog posts

Order matters: easy → hard, problem-aware → product-aware.

### Post 1: "Why documentation goes stale" (problem-aware)
Target: `documentation drift` + `stale documentation`. 1500 words. Anecdotal opening, 3 root-cause patterns, brief mention of automated solutions, soft CTA at end.

### Post 2: "Detecting documentation drift after API changes" (solution-aware)
Target: `documentation drift detection` + `API documentation automation`. 2000 words. Technical guide. Code examples (OpenAPI diff). Mention AntAtlas in the "how we do it" section.

### Post 3: "AntAtlas vs Mintlify: when to choose each" (product-aware)
Target: `mintlify alternative`. Dedicated comparison page at `/vs/mintlify`. Table + "decide tree" + screenshots. Honest about Mintlify's strengths.

### Post 4: "What is doc-code matching?" (glossary / FAQ-structured)
Target: long-tail + AI citations. ~800 words. Q&A structure. Define term, explain mechanism, link to product.

After 4 posts, audit Search Console for which terms are getting impressions — double down on winners, kill non-performers.

---

## Tracking — weekly review

Every Monday in GSC → Performance:

| Metric | What to look for |
|---|---|
| Total impressions | Up week over week |
| Top queries | New queries appearing? |
| Avg position | Move from 30+ → 20 → 10 → top 3 over 3-6 months |
| CTR | Below 2% on top-3 = bad title/description, fix |
| Pages | Which posts driving impressions? Double down. |

---

## TL;DR

1. **First month:** Ship 4 blog posts (cluster 1 + 2). 
2. **Month 2:** Ship `/vs/<competitor>` pages (cluster 3).
3. **Month 3:** Build out long-tail Q&A (cluster 5) for AI citations.
4. **Validate volumes** in GSC after 30 days, adjust priorities based on real impressions.
5. **Skip vanity keywords** (`documentation`, `docs`, etc.) for 12+ months.

Don't write content based on this list alone — validate each keyword in Ubersuggest/GSC before investing 4-8 hours per post.
