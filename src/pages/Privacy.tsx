import Navbar from "@/components/landing/Navbar";
import StarsBackground from "@/components/landing/StarsBackground";
import FooterCTA from "@/components/landing/FooterCTA";
import { ShieldCheck, Lock, Eye, Server } from "lucide-react";
import { Button } from "@/components/ui/button";

const principles = [
  {
    icon: Eye,
    title: "Minimal data access",
    desc: "We only process data necessary to build your architecture map. No unnecessary scraping, no shadow copies.",
  },
  {
    icon: Lock,
    title: "Encryption everywhere",
    desc: "All data is encrypted in transit (TLS 1.3) and at rest (AES-256). Your source code never leaves your infrastructure.",
  },
  {
    icon: Server,
    title: "No persistent storage of code",
    desc: "We analyse structure and relationships — we don't store your source code. Analysis is ephemeral and discarded after processing.",
  },
  {
    icon: ShieldCheck,
    title: "Compliance-ready",
    desc: "SOC 2 Type II aligned practices. DPAs and custom data handling agreements available for enterprise pilots.",
  },
];

const Privacy = () => {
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
              Privacy & data handling
            </p>
            <h1 className="heading-xl mb-6">
              Your architecture data,{" "}
              <span className="shimmer-text">your rules</span>
            </h1>
            <p className="body-lg text-muted-foreground max-w-2xl mx-auto">
              We take the security and privacy of your systems data seriously. Here's exactly how AntAtlas handles information when you use our product.
            </p>
          </div>
        </section>

        {/* Principles grid */}
        <section className="section-padding pt-0">
          <div className="container-narrow">
            <div className="grid sm:grid-cols-2 gap-6">
              {principles.map((item) => (
                <div
                  key={item.title}
                  className="surface-card p-6 hover:neon-border-teal transition-all duration-300 group"
                >
                  <item.icon className="h-6 w-6 text-teal mb-4 drop-shadow-[0_0_8px_hsl(175_65%_45%/0.5)] group-hover:scale-110 transition-transform duration-300" />
                  <h3 className="font-semibold mb-2 text-foreground">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Details */}
        <section className="section-padding pt-0">
          <div className="container-narrow max-w-3xl">
            <div className="surface-card p-8 md:p-10 space-y-6 body-md text-muted-foreground">
              <h2 className="heading-md text-foreground">How we handle your data</h2>
              <p>
                AntAtlas connects to your engineering tooling and infrastructure to build a living map of your architecture. We only process metadata and structural information — file paths, import graphs, API schemas, and deployment configs.
              </p>
              <p>
                We follow industry best practices for access control, encryption, and observability. All connections use read-only OAuth tokens with the minimum required scopes.
              </p>
              <p>
                For detailed questions about data handling, retention, or regulatory requirements, please contact us and we'll be happy to discuss your specific needs.
              </p>
            </div>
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

export default Privacy;
