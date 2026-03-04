import { Button } from "@/components/ui/button";
import AntColonyHero from "./colony/AntColonyHero";

const Hero = () => (
  <section className="pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden">
    <div className="container-wide">
      {/* OpenClaw-style centered hero */}
      <div className="max-w-3xl mx-auto text-center mb-14 md:mb-20">
        {/* Brand name — large, dominant */}
        <h1
          className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-none mb-4 animate-fade-in-up"
          style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif", animationDelay: "0.05s" }}
        >
          Ant<span className="text-accent">Atlas</span>
        </h1>

        {/* Accent tagline */}
        <p
          className="text-sm md:text-base font-semibold uppercase tracking-[0.25em] text-accent mb-8 animate-fade-in-up"
          style={{ animationDelay: "0.15s" }}
        >
          Google Maps for your software systems.
        </p>

        {/* Description */}
        <p
          className="body-lg text-muted-foreground max-w-xl mx-auto mb-10 animate-fade-in-up"
          style={{ animationDelay: "0.25s" }}
        >
          A living, auto-updated map of your architecture and feature flows.
          Synced to Confluence daily. No more stale docs or guesswork.
        </p>

        {/* CTA */}
        <div
          className="animate-fade-in-up"
          style={{ animationDelay: "0.35s" }}
        >
          <Button variant="hero-primary" asChild>
            <a href="#pilot">Request Demo</a>
          </Button>
          <p className="text-xs text-text-tertiary mt-4">
            Free 2-week pilot · No credit card · Read-only access
          </p>
        </div>
      </div>

      {/* Interactive map */}
      <div
        className="relative max-w-5xl mx-auto animate-fade-in-up"
        style={{ animationDelay: "0.5s" }}
      >
        <AntColonyHero />
      </div>
    </div>
  </section>
);

export default Hero;
