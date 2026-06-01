import { Suspense, lazy, useEffect, useRef, useState } from "react";
import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import StarsBackground from "@/components/landing/StarsBackground";
import ColonySkeleton from "@/components/landing/colony/ColonySkeleton";

// Content sections render eagerly so SSG produces full HTML for crawlers
// + AI agents. Bundle-split lost meaning when we moved to SSG — HTML
// paints first, JS hydrates in parallel.
import ProblemSection from "@/components/landing/ProblemSection";
import ProductPillars from "@/components/landing/ProductPillars";
import FreshnessShowcase from "@/components/landing/FreshnessShowcase";
import HowItWorks from "@/components/landing/HowItWorks";
import UseCases from "@/components/landing/UseCases";
import SecurityTrust from "@/components/landing/SecurityTrust";
import Pricing from "@/components/landing/Pricing";
import PilotOffer from "@/components/landing/PilotOffer";
import FAQ from "@/components/landing/FAQ";
import FooterCTA from "@/components/landing/FooterCTA";

// AntColonyHero is a heavy Canvas demo; keep lazy + viewport-gated. AI
// crawlers don't read canvas content, so missing it from SSG HTML is
// acceptable.
const AntColonyHero = lazy(() => import("@/components/landing/colony/AntColonyHero"));

const Index = () => {
  const colonyRef = useRef<HTMLDivElement>(null);
  const [colonyVisible, setColonyVisible] = useState(false);

  // Theme class is applied by the synchronous inline script in `index.html`
  // before React mounts (FOUC-safe). No useEffect needed here.

  // Defer mounting the heavy Canvas demo until its section is near the viewport.
  useEffect(() => {
    const el = colonyRef.current;
    if (!el || colonyVisible) return;
    if (typeof IntersectionObserver === "undefined") {
      setColonyVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setColonyVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [colonyVisible]);

  return (
    <div className="min-h-dvh bg-background relative">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded focus:bg-background focus:px-3 focus:py-2 focus:text-foreground focus:shadow-lg focus:ring-2 focus:ring-ring"
      >
        Skip to main content
      </a>
      <StarsBackground />
      <div className="relative z-10">
        <Navbar />
        <main id="main-content">
          <Hero />
          <ProblemSection />
          <ProductPillars />
          <FreshnessShowcase />
          <section className="hidden md:block section-padding" id="sample-map">
            <div className="container-wide">
              <div className="text-center max-w-2xl mx-auto mb-16">
                <p className="text-xs font-medium uppercase tracking-widest text-accent mb-3">
                  Sample map
                </p>
                <h2 className="heading-lg mb-4">
                  What AntAtlas looks like on a demo system.
                </h2>
                <p className="body-md text-muted-foreground">
                  Architecture mapping ships after the pilot.
                </p>
              </div>
              <div
                ref={colonyRef}
                className="relative max-w-5xl mx-auto animate-fade-in-up"
              >
                <Suspense fallback={<ColonySkeleton />}>
                  {colonyVisible ? <AntColonyHero /> : <ColonySkeleton />}
                </Suspense>
              </div>
            </div>
          </section>
          <HowItWorks />
          <UseCases />
          <SecurityTrust />
          <Pricing />
          <PilotOffer />
          <FAQ />
          <FooterCTA />
        </main>
      </div>
    </div>
  );
};

// SSG: consumed by entry-server.tsx + scripts/prerender.mjs to inject
// per-page <title>, <meta name="description">, canonical, OG, and
// Twitter tags into the prerendered HTML.
export const head = {
  title: "AntAtlas — The context layer for engineering systems",
  description:
    "AntAtlas spots docs drift after code and API changes. It shows what's affected, explains why, and suggests an update you can approve.",
  path: "/",
};

export default Index;
