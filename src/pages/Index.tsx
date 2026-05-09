import { Suspense, lazy, useEffect, useRef, useState } from "react";
import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import DeferredCanvas from "@/components/landing/DeferredCanvas";
import ColonySkeleton from "@/components/landing/colony/ColonySkeleton";

// Hero ships in the main bundle for fastest first paint. Everything below the
// fold is split into its own chunk and fetched in parallel after the main
// entry has parsed.
const ProblemSection = lazy(() => import("@/components/landing/ProblemSection"));
const ProductPillars = lazy(() => import("@/components/landing/ProductPillars"));
const FreshnessShowcase = lazy(() => import("@/components/landing/FreshnessShowcase"));
const HowItWorks = lazy(() => import("@/components/landing/HowItWorks"));
const UseCases = lazy(() => import("@/components/landing/UseCases"));
const SecurityTrust = lazy(() => import("@/components/landing/SecurityTrust"));
const PilotOffer = lazy(() => import("@/components/landing/PilotOffer"));
const FAQ = lazy(() => import("@/components/landing/FAQ"));
const FooterCTA = lazy(() => import("@/components/landing/FooterCTA"));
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
      <DeferredCanvas loader={() => import("@/components/landing/StarsBackground")} />
      <div className="relative z-10">
        <Navbar />
        <main id="main-content">
          <Hero />
          <Suspense fallback={null}><ProblemSection /></Suspense>
          <Suspense fallback={null}><ProductPillars /></Suspense>
          <Suspense fallback={null}><FreshnessShowcase /></Suspense>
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
          <Suspense fallback={null}><HowItWorks /></Suspense>
          <Suspense fallback={null}><UseCases /></Suspense>
          <Suspense fallback={null}><SecurityTrust /></Suspense>
          <Suspense fallback={null}><PilotOffer /></Suspense>
          <Suspense fallback={null}><FAQ /></Suspense>
          <Suspense fallback={null}><FooterCTA /></Suspense>
        </main>
      </div>
    </div>
  );
};

export default Index;
