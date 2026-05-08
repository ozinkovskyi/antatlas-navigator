import { ShieldCheck, Eye, ClipboardCheck, Lock } from "lucide-react";

const items = [
  { icon: Eye, title: "Read-only access", desc: "AntAtlas only reads your repos and specs. No write access to your code, no agents on your clusters." },
  { icon: Lock, title: "Least privilege", desc: "Fine-grained permissions per repo and path. You control exactly what AntAtlas can see." },
  { icon: ClipboardCheck, title: "Approval-based updates", desc: "Every change is proposed for review — an in-app diff for Confluence pages, a pull request for repo docs. Nothing is published without your approval." },
  { icon: ShieldCheck, title: "Audit trail", desc: "Full history of what was detected, proposed, and published — all linked back to source files and commits." },
];

const SecurityTrust = () => (
  <section className="section-padding bg-surface-subtle" id="security">
    <div className="container-wide">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <p className="text-xs font-medium uppercase tracking-widest text-accent mb-3">
          Security & trust
        </p>
        <h2 className="heading-lg mb-4">Designed for cautious platform and security teams</h2>
        <p className="body-md text-muted-foreground">
          No hidden changes. No hallucinated docs. Every update is traceable, reviewable, and linked to real
          sources you can inspect.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((item) => (
          <div key={item.title} className="surface-card p-6 text-center hover:neon-border-teal transition-shadow duration-300">
            <item.icon className="h-6 w-6 text-teal mx-auto mb-4 drop-shadow-[0_0_8px_hsl(175_65%_45%/0.5)]" />
            <h3 className="font-semibold mb-2">{item.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default SecurityTrust;
