import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import AntColonyHero from "@/components/landing/colony/AntColonyHero";
import StarsBackground from "@/components/landing/StarsBackground";
import ProblemSection from "@/components/landing/ProblemSection";
import ProductPillars from "@/components/landing/ProductPillars";
import HowItWorks from "@/components/landing/HowItWorks";
import UseCases from "@/components/landing/UseCases";
import SecurityTrust from "@/components/landing/SecurityTrust";
import PilotOffer from "@/components/landing/PilotOffer";
import FAQ from "@/components/landing/FAQ";
import FooterCTA from "@/components/landing/FooterCTA";

const Index = () => {
  if (typeof document !== 'undefined') {
    const saved = localStorage.getItem("theme");
    const isDark = saved ? saved === "dark" : true;
    document.documentElement.classList.toggle("dark", isDark);
  }

  return (
  <div className="min-h-screen bg-background relative">
    <StarsBackground />
    <div className="relative z-10">
    <Navbar />
    <Hero />
    <ProblemSection />
    <ProductPillars />
    <section className="py-12 md:py-20" id="sample-map">
      <div className="container-wide">
        <div className="text-center mb-8 md:mb-10">
          <p className="text-xs font-medium uppercase tracking-widest text-accent mb-3">
            Sample system map
          </p>
          <h2 className="heading-lg mb-4">
            What AntAtlas looks like on a demo system
          </h2>
          <p className="body-md text-muted-foreground max-w-xl mx-auto">
            This interactive map represents how AntAtlas maps a sample e-commerce architecture from demo
            repos. In a 2-week pilot, we build a similar living map for your own system.
          </p>
        </div>
        <div className="relative max-w-5xl mx-auto animate-fade-in-up">
          <AntColonyHero />
        </div>
      </div>
    </section>
    <HowItWorks />
    <UseCases />
    <SecurityTrust />
    <PilotOffer />
    <FAQ />
    <FooterCTA />
    </div>
  </div>
  );
};

export default Index;
