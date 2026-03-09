import { Clock, AlertTriangle, FileQuestion, Users } from "lucide-react";

const problems = [
  {
    icon: Clock,
    stat: "2–4 weeks",
    label: "Average onboarding time in distributed systems",
    detail:
      "New engineers spend weeks tracing service boundaries and data flows because docs are outdated or non-existent.",
  },
  {
    icon: AlertTriangle,
    stat: "40%",
    label: "Longer incident resolution without system maps",
    detail:
      "Responders waste time asking 'who owns this?' and 'what calls what?' instead of fixing the issue.",
  },
  {
    icon: FileQuestion,
    stat: "~70%",
    label: "Of architecture docs become stale within 3 months",
    detail:
      "Manual documentation drifts from code the moment a PR merges. No one catches it until it hurts.",
  },
  {
    icon: Users,
    stat: "3–5 teams",
    label: "Involved in every cross-cutting feature change",
    detail:
      "Without a shared source of truth, cross-team alignment becomes meetings, Slack threads, and guesswork.",
  },
];

const ProblemSection = () => (
  <section className="section-padding bg-surface-subtle" id="problems">
    <div className="container-wide">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <p className="text-xs font-medium uppercase tracking-widest text-accent mb-3">
          The problem
        </p>
        <h2 className="heading-lg mb-4">
          Your system changes faster than your diagrams.
        </h2>
        <p className="body-md text-muted-foreground">
          Distributed systems are powerful, most teams run them on tribal knowledge and stale Confluence
          pages. APM shows runtime traffic. Wikis show last quarter&apos;s design. Neither gives you a
          current, navigable map of how everything fits together.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {problems.map((p) => (
          <div key={p.label} className="surface-card p-6 hover:shadow-lg transition-shadow duration-300">
            <p.icon className="h-5 w-5 text-accent mb-4" />
            <p className="text-3xl font-bold tracking-tight mb-1" style={{ fontFamily: "'Clash Display', 'Lexend', system-ui, sans-serif" }}>{p.stat}</p>
            <p className="text-sm font-semibold mb-2">{p.label}</p>
            <p className="text-sm text-muted-foreground leading-relaxed">{p.detail}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ProblemSection;
