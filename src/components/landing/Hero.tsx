import { Button } from "@/components/ui/button";
import heroMap from "@/assets/hero-map.png";

const Hero = () => (
  <section className="pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
    <div className="container-wide">
      <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary text-muted-foreground text-xs font-medium mb-6 animate-fade-in">
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          Now accepting pilot applications
        </div>

        <h1 className="heading-xl mb-6 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
          Google Maps for your{" "}
          <span className="text-accent">software systems</span>
        </h1>

        <p
          className="body-lg text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-in-up"
          style={{ animationDelay: "0.2s" }}
        >
          A living, auto-updated map of your architecture and feature flows.
          Synced to Confluence daily. No more stale docs or guesswork.
        </p>

        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up"
          style={{ animationDelay: "0.3s" }}
        >
          <Button variant="hero-primary" asChild>
            <a href="#pilot">Apply for Pilot</a>
          </Button>
          <Button variant="hero-secondary" asChild>
            <a href="#pilot">Book a 20-min call →</a>
          </Button>
        </div>

        <p
          className="text-xs text-text-tertiary mt-4 animate-fade-in-up"
          style={{ animationDelay: "0.4s" }}
        >
          Free 2-week pilot · No credit card · Read-only access
        </p>
      </div>

      {/* Hero visual */}
      <div
        className="relative max-w-5xl mx-auto animate-fade-in-up"
        style={{ animationDelay: "0.5s" }}
      >
        <div className="rounded-xl overflow-hidden border border-border shadow-2xl shadow-primary/5">
          <img
            src={heroMap}
            alt="AntAtlas system map showing interconnected services, APIs, and feature trails across architecture layers"
            className="w-full h-auto"
          />
        </div>
        {/* Glow effect */}
        <div className="absolute -inset-4 -z-10 bg-accent/5 blur-3xl rounded-full" />
      </div>
    </div>
  </section>
);

export default Hero;
