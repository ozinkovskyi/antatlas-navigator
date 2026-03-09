import { Map, Route, RefreshCcw, Layers, GitPullRequest, Search } from "lucide-react";

const pillars = [
  {
    icon: Map,
    title: "Living System Map",
    subtitle: "A zoomable view of your services, data stores, and dependencies.",
    bullets: [
      "Services, microfrontends, APIs, events, and data stores — all connected in one graph.",
      "Switch layers to see architecture, team ownership, domains, and contracts.",
      "Hover to highlight paths. Click to see owners, contracts, and runbooks.",
    ],
    mockLabel: "Architecture layer → API layer → Ownership layer",
    accent: false,
  },
  {
    icon: Route,
    title: "Feature Trails",
    subtitle: "End-to-end flows across frontends, services, and events.",
    bullets: [
      "Trace a feature from the UI through gateways, services, and event streams.",
      "Generate sequence diagrams and dependency views from the same underlying graph.",
      "Know which teams, services, and contracts are in scope before you ship a change.",
    ],
    mockLabel: "Checkout flow: MFE → API Gateway → Order Service → Payment → Events",
    accent: true,
  },
  {
    icon: RefreshCcw,
    title: "Auto-Updated Docs & PR Workflow",
    subtitle: "Docs that update when your code does — with your approval.",
    bullets: [
      "Scheduled analysis detects changes in repos and specs that affect the architecture graph.",
      "Drift detection shows what changed, where, and which diagrams/docs are impacted.",
      "Updates are proposed via PR — reviewable, traceable, and linked back to source files.",
    ],
    mockLabel: "3 changes detected → PR #412 opened → Confluence synced",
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
        <h2 className="heading-lg mb-4">One code-driven graph. Three views.</h2>
        <p className="body-md text-muted-foreground">
          AntAtlas reads your repos and specs to build a single architecture graph. On top of it, you get a
          living system map, feature trails, and auto-updated documentation where your teams already look.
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
          Confluence as the primary destination, plus GitHub / GitLab, Backstage, Compass, and more. AntAtlas
          reads from your repos and machine-readable contracts and configuration, then pushes maps and
          metadata into the tools your teams already use.
        </p>
      </div>
    </div>
  </section>
);

export default ProductPillars;
