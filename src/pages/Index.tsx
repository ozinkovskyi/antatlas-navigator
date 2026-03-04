import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import StarsBackground from "@/components/landing/StarsBackground";
import VideoDemo from "@/components/landing/VideoDemo";
import SocialProof from "@/components/landing/SocialProof";
import ProblemSection from "@/components/landing/ProblemSection";
import ProductPillars from "@/components/landing/ProductPillars";
import HowItWorks from "@/components/landing/HowItWorks";
import UseCases from "@/components/landing/UseCases";
import SecurityTrust from "@/components/landing/SecurityTrust";
import PilotOffer from "@/components/landing/PilotOffer";
import FAQ from "@/components/landing/FAQ";
import FooterCTA from "@/components/landing/FooterCTA";

const Index = () => {
  // Force dark mode
  if (typeof document !== 'undefined' && !document.documentElement.classList.contains('dark')) {
    document.documentElement.classList.add('dark');
  }

  return (
  <div className="min-h-screen bg-background relative">
    <StarsBackground />
    <div className="relative z-10">
    <Navbar />
    <Hero />
    <VideoDemo />
    <SocialProof />
    <ProblemSection />
    <ProductPillars />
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
