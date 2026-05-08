const steps = [
  {
    num: "01",
    title: "Connect your repos & specs",
    desc: "Give AntAtlas read-only access to the Git repos and OpenAPI / AsyncAPI specs, IaC configs, and MFE manifests that describe your system.",
  },
  {
    num: "02",
    title: "Build the architecture graph",
    desc: "AntAtlas parses those sources to identify services, APIs, events, data stores, frontends, and the relationships between them.",
  },
  {
    num: "03",
    title: "Generate maps and docs",
    desc: "System maps, feature trails, C4 diagrams, sequence diagrams, and structured documentation are generated from the same underlying graph.",
  },
  {
    num: "04",
    title: "Detect drift & propose updates",
    desc: "When code, specs, or contracts change, AntAtlas opens a proposal: an in-app diff for Confluence pages, a pull request for repo-side docs. You review every change before it ships.",
  },
  {
    num: "05",
    title: "Publish on approval",
    desc: "Once you approve, AntAtlas updates Confluence or merges the PR. Every change is audit-logged and linked back to the source commit.",
  },
];

const HowItWorks = () => (
  <section className="section-padding bg-surface-subtle" id="how-it-works">
    <div className="container-narrow">
      <div className="text-center mb-16">
        <p className="text-xs font-medium uppercase tracking-widest text-accent mb-3">
          How it works
        </p>
        <h2 className="heading-lg mb-4">From repos to a living architecture map in 5 steps</h2>
        <p className="body-md text-muted-foreground max-w-xl mx-auto">
          No agents on your servers. No runtime dependencies. Works even without runtime traffic data.
        </p>
      </div>

      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-accent/50 via-accent/20 to-transparent hidden md:block" style={{ boxShadow: '0 0 8px hsl(16 85% 56% / 0.3)' }} />

        <div className="space-y-8">
          {steps.map((s) => (
            <div key={s.num} className="flex items-start gap-6">
              <div className="relative z-10 shrink-0 w-12 h-12 rounded-full bg-card border border-accent/30 flex items-center justify-center text-sm font-bold text-accent neon-glow-accent" style={{ fontFamily: "'Clash Display', 'Lexend', system-ui, sans-serif" }}>
                {s.num}
              </div>
              <div className="pt-2">
                <h3 className="text-lg font-semibold mb-1">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-lg">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default HowItWorks;
