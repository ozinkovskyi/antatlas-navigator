import Navbar from "@/components/landing/Navbar";
import StarsBackground from "@/components/landing/StarsBackground";
import FooterCTA from "@/components/landing/FooterCTA";
import { FileText, AlertTriangle, Handshake, Scale } from "lucide-react";
import { Button } from "@/components/ui/button";

const sections = [
  {
    icon: FileText,
    title: "Usage & access",
    content:
      "AntAtlas is designed to give engineering teams a clear, always up-to-date map of their systems. Any use of the product should comply with your organization's internal security and compliance requirements. You remain responsible for appropriate configuration of access controls.",
  },
  {
    icon: Scale,
    title: "Pilot & evaluation terms",
    content:
      "The product is provided as-is during pilots and evaluations. Formal commercial agreements, including SLAs and data processing terms, will take precedence over this general description once executed.",
  },
  {
    icon: Handshake,
    title: "Intellectual property",
    content:
      "Your code and architecture data remain yours. AntAtlas does not claim any ownership over your source code, documentation, or system metadata. Generated maps and documentation are yours to keep.",
  },
  {
    icon: AlertTriangle,
    title: "Limitations of liability",
    content:
      "AntAtlas maps are generated from analysis of your repositories and configurations. While we strive for accuracy, generated documentation should be reviewed by your team. We are not liable for decisions made based on automatically generated content.",
  },
];

const Terms = () => {
  if (typeof document !== "undefined") {
    const saved = localStorage.getItem("theme");
    const isDark = saved ? saved === "dark" : true;
    document.documentElement.classList.toggle("dark", isDark);
  }

  return (
    <div className="min-h-screen bg-background relative">
      <StarsBackground />
      <div className="relative z-10">
        <Navbar />

        {/* Hero */}
        <section className="pt-32 pb-16 md:pt-40 md:pb-24">
          <div className="container-narrow text-center">
            <p className="text-xs font-medium uppercase tracking-widest text-accent mb-4">
              Legal
            </p>
            <h1 className="heading-xl mb-6">
              Terms of{" "}
              <span className="shimmer-text">Service</span>
            </h1>
            <p className="body-lg text-muted-foreground max-w-2xl mx-auto">
              Clear, straightforward terms that outline the conditions under which you may access and use AntAtlas.
            </p>
          </div>
        </section>

        {/* Sections */}
        <section className="section-padding pt-0">
          <div className="container-narrow max-w-3xl space-y-6">
            {sections.map((section, i) => (
              <div
                key={section.title}
                className="surface-card p-6 md:p-8 hover:neon-border-accent transition-all duration-300 group"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center group-hover:neon-glow-accent transition-all duration-300">
                    <section.icon className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">{section.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {section.content}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding pt-0">
          <div className="container-narrow text-center">
            <Button variant="hero-secondary" asChild>
              <a href="/">← Back to homepage</a>
            </Button>
          </div>
        </section>

        <FooterCTA />
      </div>
    </div>
  );
};

export default Terms;
