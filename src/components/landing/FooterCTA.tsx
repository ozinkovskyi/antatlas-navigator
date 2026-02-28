import { Button } from "@/components/ui/button";

const FooterCTA = () => (
  <footer className="bg-primary text-primary-foreground">
    <div className="container-wide py-20 md:py-28 text-center">
      <h2 className="heading-lg mb-4 text-primary-foreground">
        Stop guessing. Start mapping.
      </h2>
      <p className="body-md text-primary-foreground/70 max-w-xl mx-auto mb-8">
        Join the pilot and see your architecture clearly — with docs that stay current, automatically.
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <Button variant="accent" size="lg" asChild>
          <a href="#pilot">Apply for Pilot</a>
        </Button>
        <Button
          variant="outline"
          size="lg"
          className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
          asChild
        >
          <a href="#pilot">Book a 20-min call</a>
        </Button>
      </div>
    </div>

    <div className="border-t border-primary-foreground/10">
      <div className="container-wide py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-primary-foreground/50">
        <span>© 2026 AntAtlas. All rights reserved.</span>
        <div className="flex gap-6">
          <a href="#" className="hover:text-primary-foreground/80 transition-colors">Privacy</a>
          <a href="#" className="hover:text-primary-foreground/80 transition-colors">Terms</a>
          <a href="#" className="hover:text-primary-foreground/80 transition-colors">Security</a>
        </div>
      </div>
    </div>
  </footer>
);

export default FooterCTA;
