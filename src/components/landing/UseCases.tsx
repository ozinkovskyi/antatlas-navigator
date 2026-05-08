import { UserPlus, Siren, GitCompare, Handshake, ArrowRightLeft } from "lucide-react";

const cases = [
  {
    icon: UserPlus,
    title: "Onboarding",
    desc: "New engineers explore a live system map and feature trails instead of hunting through outdated Confluence pages. Onboarding time drops from weeks to days.",
  },
  {
    icon: Siren,
    title: "Incident response",
    desc: "See the blast radius instantly: affected services, downstream dependencies, and owning teams in one place.",
  },
  {
    icon: GitCompare,
    title: "Change impact analysis",
    desc: "Before merging, trace downstream consumers and contracts a change can break. Fewer surprises in production.",
  },
  {
    icon: Handshake,
    title: "Cross-team alignment",
    desc: "Feature Trails show exactly which teams and services are in scope for a cross-cutting change — no more 'who owns this?' meetings.",
  },
  {
    icon: ArrowRightLeft,
    title: "Migration & refactoring",
    desc: "Visualize everything connected to the service you're replacing before you touch a line of code. Plan migrations with confidence, not hope.",
  },
];

const UseCases = () => (
  <section className="section-padding" id="use-cases">
    <div className="container-wide">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <p className="text-xs font-medium uppercase tracking-widest text-accent mb-3">
          Use cases
        </p>
        <h2 className="heading-lg mb-4">Built for every phase of the engineering lifecycle</h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {cases.map((c) => (
          <div key={c.title} className="surface-card p-6 hover:shadow-lg transition-shadow duration-300 group">
            <c.icon className="h-5 w-5 text-accent mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="font-semibold mb-2">{c.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{c.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default UseCases;
