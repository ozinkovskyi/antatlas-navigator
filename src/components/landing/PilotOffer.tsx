import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { track } from "@/lib/track-lazy";
import { Check, Loader2 } from "lucide-react";
import { useState } from "react";

// When empty, form POSTs to /api/pilot (Cloudflare Pages Function). Set for local dev (e.g. Formspree).
const PILOT_FORM_ENDPOINT = (import.meta.env.VITE_PILOT_FORM_ENDPOINT as string | undefined)?.trim() || "/api/pilot";

const PRICING_TIERS = [
  { value: "not-sure", label: "Not sure yet" },
  { value: "design-partner", label: "Design Partner (free pilot)" },
  { value: "team", label: "Team ($390/mo)" },
  { value: "business", label: "Business ($1,490/mo)" },
  { value: "enterprise", label: "Enterprise ($4,500+/mo)" },
];

const deliverables = [
  "Day 2: GitHub + Confluence connected, pages matched to code with audit evidence",
  "Day 7: drift detection live on every PR, with the commits and files behind each flag",
  "Day 14: ≥5 named stale pages, commit-attributed, ready for your team to fix or kill",
];

const PilotOffer = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [pricingTier, setPricingTier] = useState<string>("");
  const [helpRequest, setHelpRequest] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch(PILOT_FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName,
          lastName,
          email,
          pricingTier: pricingTier || undefined,
          helpRequest: helpRequest || undefined,
          _subject: "AntAtlas — 4-week pilot request",
        }),
      });
      if (!res.ok) {
        const text = await res.text().catch(() => "");
        throw new Error(text || `HTTP ${res.status}`);
      }
      track("Pilot Form Submitted", {
        pricingTier: pricingTier || undefined,
        hasHelpRequest: Boolean(helpRequest),
      });
      setSubmitted(true);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong. Please try again.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section-padding" id="pilot">
      <div className="container-wide">
        <div className="surface-card overflow-hidden">
          <div className="grid lg:grid-cols-2">
            {/* Left */}
            <div className="p-8 md:p-12 lg:p-16">
              <p className="text-xs font-medium uppercase tracking-widest text-accent mb-3">
                4-week pilot
              </p>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 border border-accent/30 mb-5">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-60 animate-ping" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                <span className="text-xs font-semibold text-foreground">
                  3 of 5 design-partner slots open
                </span>
              </div>
              <h2 className="heading-lg mb-4">
                See the docs lying about your code.
              </h2>
              <p className="body-md text-muted-foreground mb-8">
                We&apos;ll spend 4 weeks connecting your repos and Confluence (or a similar resource),
                matching documented pages to running services, and surfacing the docs that disagree with
                current code, so you see AntAtlas on your real system, not a slide.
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
                <strong>Success criteria:</strong> by day 14, your team has reviewed ≥5 stale Confluence
                pages tied to specific commits, each with a named owner and team. If we miss that bar,
                your first paid month is on us.
              </p>
            </div>

            {/* Right — form */}
            <div className="bg-secondary/50 p-8 md:p-12 lg:p-16 flex items-center">
              {submitted ? (
                <div className="text-center w-full">
                  <div className="w-12 h-12 rounded-full bg-accent/10 text-accent flex items-center justify-center mx-auto mb-4">
                    <Check className="h-6 w-6" />
                  </div>
                  <h3 className="heading-md mb-2">Thanks. We&apos;ll be in touch.</h3>
                  <p className="text-sm text-muted-foreground">
                    We read every message and reply within 2 business days.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="w-full space-y-4">
                  <h3 className="heading-md mb-2">Contact sales</h3>
                  <p className="text-sm text-muted-foreground mb-6">
                    Tell us about your team and how we can help. We&apos;ll come back within 2 business days.
                  </p>
                  {error && (
                    <p className="text-sm text-destructive bg-destructive/10 p-3 rounded-md">{error}</p>
                  )}
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      placeholder="First name"
                      required
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                    />
                    <Input
                      placeholder="Last name"
                      required
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                    />
                  </div>
                  <Input
                    placeholder="Work email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <Select name="pricingTier" value={pricingTier} onValueChange={setPricingTier}>
                    <SelectTrigger aria-label="Plan you're considering">
                      <SelectValue placeholder="Plan you're considering" />
                    </SelectTrigger>
                    <SelectContent>
                      {PRICING_TIERS.map((opt) => (
                        <SelectItem key={opt.value} value={opt.value}>
                          {opt.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <textarea
                    placeholder="How can we help?"
                    value={helpRequest}
                    onChange={(e) => setHelpRequest(e.target.value)}
                    rows={4}
                    className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm resize-y min-h-[100px]"
                  />

                  <Button
                    variant="accent"
                    className="w-full"
                    size="lg"
                    type="submit"
                    disabled={loading}
                    aria-label="Book a call with sales"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
                        Sending…
                      </>
                    ) : (
                      "Book a call"
                    )}
                  </Button>
                  <p className="text-xs text-muted-foreground text-center">
                    Early access · Read-only repo access.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Pricing teaser */}
        <div className="mt-12 text-center max-w-xl mx-auto">
          <p className="text-sm font-semibold mb-1">Pricing after pilot</p>
          <p className="text-sm text-muted-foreground">
            Pilot is free for 4 weeks. After pilot: <strong className="text-foreground">Team $390/mo</strong> (≤25 engineers) or{" "}
            <strong className="text-foreground">Business $1,490/mo</strong> (25-100 engineers), depending on size.
            Enterprise from $4,500/mo or $2,900 BYOK.{" "}
            <a href="/pricing" className="text-accent hover:underline">See full pricing</a>.
          </p>
        </div>
      </div>
    </section>
  );
};

export default PilotOffer;
