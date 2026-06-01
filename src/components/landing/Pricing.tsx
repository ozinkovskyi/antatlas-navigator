import { Button } from "@/components/ui/button";
import { track } from "@/lib/track-lazy";
import { ArrowRight, Check, Zap } from "lucide-react";

type Tier = {
  name: string;
  price: string;
  listPrice?: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  href: string;
  highlight?: boolean;
  badge?: string;
  note?: string;
};

const tiers: Tier[] = [
  {
    name: "Design Partner",
    price: "$0",
    period: "for 8 weeks",
    description:
      "First 3-5 pilots. Free, time-bounded. Post-pilot price named upfront in the agreement.",
    features: [
      "Full product access during pilot",
      "Direct founder support",
      "8-week scope, success metric defined upfront",
      "1-page pilot report delivered at end",
    ],
    cta: "Apply for pilot",
    href: "#pilot",
    note: "Limited to 5 active pilots at a time",
  },
  {
    name: "Team",
    price: "$390",
    listPrice: "$500",
    period: "/mo",
    description:
      "YC, Seed, or Series A teams. Up to 25 engineers, 25 repos, 5 Confluence spaces.",
    features: [
      "Freshness detection on every PR",
      "AI drafter (100 drafts + 500 summaries / month)",
      "Owner / Approver / Viewer roles",
      "Multi-space Confluence (up to 5)",
      "Audit log + repo diagnostics",
      "Card billing, 30-day cancel",
    ],
    cta: "Start with free pilot",
    href: "#pilot",
    highlight: true,
    badge: "Most teams start here",
    note: "YC alumni: 50% off first 12 months",
  },
  {
    name: "Business",
    price: "$1,490",
    period: "/mo",
    description:
      "Series B+. 25-100 engineers, 25-100 repos, multi-team review.",
    features: [
      "Everything in Team",
      "Champion-per-service approval gating",
      "Route-file detection (no OpenAPI required)",
      "400 drafts + 2,000 summaries / month",
      "Up to 100 repos, 25 seats",
      "ACH billing, quarterly or annual (15% off annual)",
    ],
    cta: "Start with free pilot",
    href: "#pilot",
  },
  {
    name: "Enterprise",
    price: "$4,500+",
    period: "/mo or $2,900 BYOK",
    description:
      "100+ engineers, compliance, SOC 2 / SSO required.",
    features: [
      "Everything in Business",
      "SSO / SAML + SCIM",
      "Audit export (CSV / JSON)",
      "Custom AI quota or BYOK (Bring Your Own Key)",
      "MSA, DPA, SOC 2 on standard packet",
      "Dedicated AM, SLA, annual PO",
    ],
    cta: "Talk to us",
    href: "#pilot",
  },
];

const notBuiltYet = [
  {
    title: "Route-file detection beyond OpenAPI",
    detail: "Q3 2026. Today's spec drift requires OpenAPI / AsyncAPI files.",
  },
  {
    title: "Architecture map & dependency graph",
    detail: "Post-pilot. Today's product is freshness-only.",
  },
  {
    title: "SSO / SAML / SCIM",
    detail: "Enterprise tier, on request. Clerk-based auth today.",
  },
  {
    title: "Slack & email notifications",
    detail: "Post-pilot. Today: in-app review queue only.",
  },
];

const Pricing = () => (
  <section className="section-padding" id="pricing">
    <div className="container-wide">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <p className="text-xs font-medium uppercase tracking-widest text-accent mb-3">
          Pricing
        </p>
        <h2 className="heading-lg mb-4">Honest pricing. Named upfront in pilot.</h2>
        <p className="body-md text-muted-foreground">
          The 2-week pilot is free. After pilot you choose Team or Business based on team size.
          Pricing scales with engineers and repos — not seats. You're not penalized for adding readers.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6 mb-16">
        {tiers.map((tier) => (
          <div
            key={tier.name}
            className={`surface-card p-6 flex flex-col relative ${
              tier.highlight ? "neon-border-accent neon-glow-accent" : ""
            }`}
          >
            {tier.badge && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-accent text-accent-foreground text-[10px] font-semibold uppercase tracking-widest whitespace-nowrap">
                <Zap className="h-3 w-3" />
                {tier.badge}
              </div>
            )}
            <h3
              className="text-lg font-bold mb-1"
              style={{ fontFamily: "'Clash Display', 'Lexend', system-ui, sans-serif" }}
            >
              {tier.name}
            </h3>
            <p className="text-xs text-muted-foreground mb-4 leading-relaxed min-h-[4.5rem]">
              {tier.description}
            </p>
            <div className="mb-5 flex items-baseline flex-wrap gap-x-2">
              <span className="text-3xl font-bold">{tier.price}</span>
              {tier.listPrice && (
                <span className="text-sm text-muted-foreground/60 line-through">
                  {tier.listPrice}
                </span>
              )}
              <span className="text-xs text-muted-foreground">{tier.period}</span>
            </div>
            <ul className="space-y-2 mb-6 flex-1">
              {tier.features.map((f) => (
                <li
                  key={f}
                  className="flex items-start gap-2 text-xs text-muted-foreground leading-relaxed"
                >
                  <Check className="h-3.5 w-3.5 text-accent shrink-0 mt-0.5" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            {tier.note && (
              <p className="text-[10px] text-muted-foreground/70 italic mb-3 text-center">
                {tier.note}
              </p>
            )}
            <Button variant={tier.highlight ? "accent" : "outline"} className="w-full" asChild>
              <a
                href={tier.href}
                onClick={() =>
                  track("Pricing CTA Clicked", { tier: tier.name, cta: tier.cta })
                }
              >
                {tier.cta}
                <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </a>
            </Button>
          </div>
        ))}
      </div>

      {/* Decision tree */}
      <div className="text-center max-w-2xl mx-auto mb-12 surface-card p-6">
        <p className="text-sm font-semibold mb-3">Not sure which tier fits?</p>
        <p className="text-sm text-muted-foreground leading-relaxed">
          <strong className="text-foreground">Team</strong> — ≤25 engineers, ≤25 repos, ≤5 Confluence spaces.{" "}
          <strong className="text-foreground">Business</strong> — multi-team review with Champions, route-file
          detection, up to 100 repos.{" "}
          <strong className="text-foreground">Enterprise</strong> — SOC 2, SSO, or SCIM required.
        </p>
      </div>

      {/* What's not built yet — honest list */}
      <div className="surface-card p-6 md:p-8 max-w-3xl mx-auto bg-surface-subtle/30">
        <p className="text-xs font-medium uppercase tracking-widest text-accent mb-2 text-center">
          What's not built yet
        </p>
        <p className="text-sm text-center text-muted-foreground mb-6">
          We don't promise what we haven't shipped. Here's what's gated today.
        </p>
        <div className="grid sm:grid-cols-2 gap-x-6 gap-y-4">
          {notBuiltYet.map((item) => (
            <div key={item.title}>
              <p className="text-sm font-semibold text-foreground mb-1">{item.title}</p>
              <p className="text-xs text-muted-foreground leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Schema.org Product + AggregateOffer for AI/SERP citations */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: "AntAtlas",
            description:
              "Documentation freshness platform. Watches GitHub + Confluence read-only, flags pages that disagree with code, proposes approval-gated updates.",
            brand: { "@type": "Brand", name: "AntAtlas" },
            url: "https://antatlas.ai/pricing",
            offers: {
              "@type": "AggregateOffer",
              priceCurrency: "USD",
              lowPrice: "0",
              highPrice: "15000",
              offerCount: 4,
              offers: [
                {
                  "@type": "Offer",
                  name: "Design Partner",
                  price: "0",
                  priceCurrency: "USD",
                  availability: "https://schema.org/InStock",
                  description:
                    "Free 8-week pilot. First 3-5 customers. Post-pilot price named upfront.",
                  url: "https://antatlas.ai/pricing",
                },
                {
                  "@type": "Offer",
                  name: "Team",
                  price: "390",
                  priceCurrency: "USD",
                  availability: "https://schema.org/InStock",
                  description:
                    "YC, Seed, or Series A teams. Up to 25 engineers, 25 repos, 5 Confluence spaces. Includes AI drafter (100 drafts + 500 summaries per month).",
                  priceSpecification: {
                    "@type": "UnitPriceSpecification",
                    price: "390",
                    priceCurrency: "USD",
                    referenceQuantity: { "@type": "QuantitativeValue", value: "1", unitCode: "MON" },
                  },
                  url: "https://antatlas.ai/pricing",
                },
                {
                  "@type": "Offer",
                  name: "Business",
                  price: "1490",
                  priceCurrency: "USD",
                  availability: "https://schema.org/InStock",
                  description:
                    "Series B+. 25-100 engineers, 25-100 repos, multi-team review with Champions, route-file detection, 400 drafts + 2,000 summaries per month.",
                  priceSpecification: {
                    "@type": "UnitPriceSpecification",
                    price: "1490",
                    priceCurrency: "USD",
                    referenceQuantity: { "@type": "QuantitativeValue", value: "1", unitCode: "MON" },
                  },
                  url: "https://antatlas.ai/pricing",
                },
                {
                  "@type": "Offer",
                  name: "Enterprise",
                  price: "4500",
                  priceCurrency: "USD",
                  availability: "https://schema.org/InStock",
                  description:
                    "100+ engineers, SOC 2 / SSO / SCIM required. Custom AI quota or BYOK ($2,900/mo). Dedicated AM, SLA, MSA, annual PO.",
                  priceSpecification: {
                    "@type": "UnitPriceSpecification",
                    price: "4500",
                    priceCurrency: "USD",
                    referenceQuantity: { "@type": "QuantitativeValue", value: "1", unitCode: "MON" },
                  },
                  url: "https://antatlas.ai/pricing",
                },
              ],
            },
          }),
        }}
      />
    </div>
  </section>
);

export default Pricing;
