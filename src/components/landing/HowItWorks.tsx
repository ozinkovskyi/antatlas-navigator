const steps = [
  {
    num: "01",
    title: "Connect your repos & specs",
    desc: "Point AntAtlas at your Git repos, OpenAPI / AsyncAPI specs, IaC configs, and MFE manifests. Read-only access.",
  },
  {
    num: "02",
    title: "Build the knowledge graph",
    desc: "AntAtlas parses your codebase and builds a graph of entities: services, APIs, events, data stores, frontends, and their relationships.",
  },
  {
    num: "03",
    title: "Generate diagrams & docs",
    desc: "C4 diagrams, sequence diagrams, and structured documentation are generated automatically — searchable and navigable like a map.",
  },
  {
    num: "04",
    title: "Daily refresh via PR",
    desc: "Scheduled syncs detect changes and propose updates via a PR. Reviewable, traceable, linked to source commits and specs.",
  },
  {
    num: "05",
    title: "Publish to Confluence",
    desc: "Approved changes are synced to your Confluence workspace. Your team always has the current truth, where they already look.",
  },
];

const HowItWorks = () => (
  <section className="section-padding bg-surface-subtle" id="how-it-works">
    <div className="container-narrow">
      <div className="text-center mb-16">
        <p className="text-xs font-medium uppercase tracking-widest text-accent mb-3">
          How it works
        </p>
        <h2 className="heading-lg mb-4">From repos to living docs in 5 steps</h2>
        <p className="body-md text-muted-foreground max-w-xl mx-auto">
          No agents on your servers. No runtime dependencies. Works even without traffic data.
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
