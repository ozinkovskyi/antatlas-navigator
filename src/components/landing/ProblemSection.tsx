import { Clock, AlertTriangle, FileQuestion, Users } from "lucide-react";

const problems = [
  {
    icon: Clock,
    label: "Onboarding becomes archaeology",
    detail:
      "New engineers reverse-engineer service boundaries from code because the architecture diagrams are stale, partial, or missing.",
  },
  {
    icon: AlertTriangle,
    label: "“Who owns this?” comes before “how do we fix it?”",
    detail:
      "Incident responders trace ownership and dependencies by hand before they can act, and the runbook rarely matches reality.",
  },
  {
    icon: FileQuestion,
    label: "Confluence pages drift from code the moment a PR merges",
    detail:
      "Manual documentation lags every change. Nobody catches it until it hurts in production, in onboarding, or in the next migration.",
  },
  {
    icon: Users,
    label: "Cross-cutting changes become Slack threads, not maps",
    detail:
      "Without a shared source of truth, alignment between three or more teams turns into meetings, threads, and tribal guesswork.",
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
          Distributed systems are powerful, but most teams run them on tribal knowledge, outdated docs,
          and invisible coverage gaps. APM shows runtime traffic. Confluence shows last quarter&apos;s
          design. Neither tells you which docs disagree with current code, or where the gaps live.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {problems.map((p) => (
          <div key={p.label} className="surface-card p-6 hover:shadow-lg transition-shadow duration-300">
            <p.icon className="h-5 w-5 text-accent mb-4" />
            <p className="text-base font-semibold mb-2 leading-snug">{p.label}</p>
            <p className="text-sm text-muted-foreground leading-relaxed">{p.detail}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ProblemSection;
