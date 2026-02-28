import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Check } from "lucide-react";
import { useState } from "react";

const deliverables = [
  "Top-level architecture map of your system",
  "3 feature trails mapped end-to-end",
  "Auto-generated C4 + sequence diagrams",
  "Confluence sync configured",
  "Drift detection active on connected repos",
];

const PilotOffer = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="section-padding" id="pilot">
      <div className="container-wide">
        <div className="surface-card overflow-hidden">
          <div className="grid lg:grid-cols-2">
            {/* Left */}
            <div className="p-8 md:p-12 lg:p-16">
              <p className="text-xs font-medium uppercase tracking-widest text-accent mb-3">
                Pilot program
              </p>
              <h2 className="heading-lg mb-4">
                2-week pilot.
                <br />
                Real results. Zero risk.
              </h2>
              <p className="body-md text-muted-foreground mb-8">
                We'll map your top-level architecture and 3 feature flows — so you can see AntAtlas working on
                your actual system before committing.
              </p>

              <div className="space-y-3 mb-8">
                {deliverables.map((d) => (
                  <div key={d} className="flex items-start gap-3">
                    <Check className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                    <span className="text-sm">{d}</span>
                  </div>
                ))}
              </div>

              <p className="text-xs text-muted-foreground">
                <strong>Success criteria:</strong> Your team finds and corrects at least 3 documentation gaps within the pilot.
              </p>
            </div>

            {/* Right — form */}
            <div className="bg-secondary/50 p-8 md:p-12 lg:p-16 flex items-center">
              {submitted ? (
                <div className="text-center w-full">
                  <div className="w-12 h-12 rounded-full bg-accent/10 text-accent flex items-center justify-center mx-auto mb-4">
                    <Check className="h-6 w-6" />
                  </div>
                  <h3 className="heading-md mb-2">Application received</h3>
                  <p className="text-sm text-muted-foreground">
                    We'll review your application and reach out within 2 business days.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="w-full space-y-4">
                  <h3 className="heading-md mb-2">Apply for the pilot</h3>
                  <p className="text-sm text-muted-foreground mb-6">
                    Or{" "}
                    <a href="#" className="text-accent underline underline-offset-2 font-medium">
                      book a 20-min call
                    </a>{" "}
                    to learn more first.
                  </p>
                  <Input placeholder="Work email" type="email" required />
                  <Input placeholder="Company name" required />
                  <Input placeholder="Number of apps / services" />
                  <Input placeholder="Primary stack (e.g. Node, Java, React)" />
                  <Button variant="accent" className="w-full" size="lg" type="submit">
                    Apply for Pilot
                  </Button>
                  <p className="text-xs text-muted-foreground text-center">
                    No credit card required. Read-only repo access.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Pricing teaser */}
        <div className="mt-12 text-center max-w-xl mx-auto">
          <p className="text-sm font-semibold mb-1">Pricing model</p>
          <p className="text-sm text-muted-foreground">
            Platform subscription + AI-powered analysis runs. Pricing scales with the number of repos and sync
            frequency. The pilot is free.
          </p>
        </div>
      </div>
    </section>
  );
};

export default PilotOffer;
