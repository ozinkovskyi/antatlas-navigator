import { Map, RefreshCcw, ClipboardCheck, Layers, GitPullRequest, Search } from "lucide-react";

const pillars = [
  {
    icon: RefreshCcw,
    title: "Doc freshness, not vibes",
    subtitle: "AntAtlas reads your repos and tools like Confluence, and tells you exactly which pages went stale, where, and why.",
    bullets: [
      "Scheduled analysis spots code, spec, and config changes that affect documented behavior.",
      "Every stale page links back to the commit, file, or contract change that made it stale.",
      "Coverage gaps surface the services and code paths your docs never covered in the first place.",
    ],
    mockLabel: "12 stale pages · 4 coverage gaps · 1 commit changed payment routing",
    accent: true,
  },
  {
    icon: ClipboardCheck,
    title: "Trust the match before you trust the update",
    subtitle: "Every doc↔service link shows the evidence. You confirm or reject. Auto-linked is never auto-published.",
    bullets: [
      "Match review queue with auto-linked, needs review, confirmed, and unmapped states.",
      "Each match shows the signals: path mention, code reference, owner overlap, prior human confirmations.",
      "Updates are proposed for review: an in-app diff for Confluence pages, a pull request for repo docs. You approve before anything is published.",
    ],
    mockLabel: "Confluence: “Payments flow” ↔ packages/api/src/routes/payments.ts · auto-linked · 4 signals",
    accent: false,
  },
  {
    icon: Map,
    title: "A living system map on top of the same graph",
    subtitle: "Once the doc-code graph is built, you also get a zoomable view of services, dependencies, and ownership.",
    bullets: [
      "Services, microfrontends, APIs, events, and data stores connected in one navigable graph.",
      "Switch layers to see architecture, team ownership, and contracts.",
      "Hover to highlight paths. Click to see owners and source files.",
    ],
    mockLabel: "Architecture layer → Ownership layer → Contracts layer",
    accent: false,
  },
];

const ProductPillars = () => (
  <section className="section-padding" id="product">
    <div className="container-wide">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <p className="text-xs font-medium uppercase tracking-widest text-accent mb-3">
          Product
        </p>
        <h2 className="heading-lg mb-4">One graph. Living docs. Trustworthy updates.</h2>
        <p className="body-md text-muted-foreground">
          AntAtlas connects your code, specs, and tools like Confluence into one graph, then keeps your
          docs honest. We surface what went stale, show you the evidence behind every match, and propose
          updates you can approve in-app or via PR. Architecture diagrams and feature trails over the same
          graph come next; the pilot focuses on freshness and change visibility.
        </p>
      </div>

      <div className="space-y-20">
        {pillars.map((p, i) => (
          <div
            key={p.title}
            className={`flex flex-col lg:flex-row items-center gap-10 lg:gap-16 ${
              i % 2 === 1 ? "lg:flex-row-reverse" : ""
            }`}
          >
            {/* Text */}
            <div className="flex-1 max-w-lg">
              <div className="flex items-center gap-3 mb-4">
                <div className={`p-2.5 rounded-lg ${p.accent ? "bg-accent/10 text-accent neon-glow-accent" : "bg-secondary text-foreground neon-glow-blue"}`}>
                  <p.icon className={`h-5 w-5 ${p.accent ? "drop-shadow-[0_0_6px_hsl(16_85%_56%/0.5)]" : "drop-shadow-[0_0_6px_hsl(220_80%_60%/0.4)]"}`} />
                </div>
                <h3 className="heading-md">{p.title}</h3>
              </div>
              <p className="body-md text-muted-foreground mb-5">{p.subtitle}</p>
              <ul className="space-y-3">
                {p.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-sm leading-relaxed">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0 neon-dot" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>

            {/* Mock */}
            <div className="flex-1 w-full">
              <div className="surface-card p-8 md:p-10 min-h-[240px] flex flex-col items-center justify-center text-center neon-border-accent hover:neon-glow-accent transition-shadow duration-500">
                <div className="flex gap-2 mb-4">
                  <Layers className="h-4 w-4 text-muted-foreground" />
                  <GitPullRequest className="h-4 w-4 text-muted-foreground" />
                  <Search className="h-4 w-4 text-muted-foreground" />
                </div>
                <p className="text-sm text-muted-foreground font-mono">{p.mockLabel}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Integrations note */}
      <div className="mt-20 text-center surface-card p-8 max-w-2xl mx-auto">
        <p className="text-sm font-semibold mb-2">Integrations</p>
        <p className="text-sm text-muted-foreground">
          Live today: <strong className="text-foreground">GitHub</strong> (repos and PRs, read-only) and{" "}
          <strong className="text-foreground">Confluence</strong> (approval-gated writes). More integrations
          are scoped per pilot. Tell us about your stack when you apply.
        </p>
      </div>
    </div>
  </section>
);

export default ProductPillars;
