import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { track, identify } from "@/lib/track-lazy";
import { Check, Loader2 } from "lucide-react";
import { useMemo, useRef, useState } from "react";

// When empty, form POSTs to /api/pilot (Cloudflare Pages Function). Set for local dev (e.g. Formspree).
const PILOT_FORM_ENDPOINT = (import.meta.env.VITE_PILOT_FORM_ENDPOINT as string | undefined)?.trim() || "/api/pilot";

const COMPANY_SIZES = [
  { value: "1-10", label: "1–10" },
  { value: "11-50", label: "11–50" },
  { value: "51-200", label: "51–200" },
  { value: "201-1000", label: "201–1,000" },
  { value: "1000+", label: "1,000+" },
];

const deliverables = [
  "Confluence integration configured (or similar resource)",
  "Existing pages matched to repos and services, with evidence",
  "Drift detection active: see when code changes affect documented pages",
  "Coverage gaps surfaced: services without docs, docs without services",
  "First batch of update proposals for your top-stale pages",
];

const PilotOffer = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [companySize, setCompanySize] = useState<string>("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [repoCount, setRepoCount] = useState("");

  const startedTrackedRef = useRef(false);
  const formSessionId = useMemo(() => {
    try {
      return crypto.randomUUID();
    } catch {
      return String(Date.now());
    }
  }, []);

  const trackStartedIfNeeded = () => {
    if (startedTrackedRef.current) return;
    startedTrackedRef.current = true;
    track("Pilot Form Started", {
      formSessionId,
      endpoint: PILOT_FORM_ENDPOINT,
    });
  };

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
          companyName,
          jobTitle,
          companySize: companySize || undefined,
          repoCount: repoCount || undefined,
          _subject: "AntAtlas — 2-week pilot request",
        }),
      });
      if (!res.ok) {
        const text = await res.text().catch(() => "");
        const err = new Error(text || `HTTP ${res.status}`);
        (err as Error & { status?: number; responseText?: string }).status = res.status;
        (err as Error & { status?: number; responseText?: string }).responseText = text || undefined;
        throw err;
      }
      track("Pilot Form Submitted", {
        formSessionId,
        companySize: companySize || undefined,
        companyName,
        jobTitle,
        repoCount: repoCount || undefined,
        endpoint: PILOT_FORM_ENDPOINT,
      });
      identify(email, { firstName, lastName, companyName, jobTitle });
      setSubmitted(true);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong. Please try again.";
      const status = err instanceof Error ? (err as Error & { status?: number }).status : undefined;
      track("Pilot Form Submit Failed", {
        formSessionId,
        endpoint: PILOT_FORM_ENDPOINT,
        status,
        errorType: status ? "http" : "exception",
        message,
      });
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
                2-week pilot
              </p>
              <h2 className="heading-lg mb-4">
                See a living map of your own system before you commit.
              </h2>
              <p className="body-md text-muted-foreground mb-8">
                We&apos;ll spend 2 weeks connecting your repos and Confluence (or a similar resource),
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
                <strong>Success criteria:</strong> Your team finds and corrects at least 3 stale or missing
                documentation pages surfaced by AntAtlas within the pilot.
              </p>
            </div>

            {/* Right — form */}
            <div className="bg-secondary/50 p-8 md:p-12 lg:p-16 flex items-center">
              {submitted ? (
                <div className="text-center w-full">
                  <div className="w-12 h-12 rounded-full bg-accent/10 text-accent flex items-center justify-center mx-auto mb-4">
                    <Check className="h-6 w-6" />
                  </div>
                  <h3 className="heading-md mb-2">Demo request received</h3>
                  <p className="text-sm text-muted-foreground">
                    We'll review your request and reach out within 2 business days.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="w-full space-y-4">
                  <h3 className="heading-md mb-2">Apply for a 2-week pilot</h3>
                  <p className="text-sm text-muted-foreground mb-6">
                    Tell us a bit about your setup. We&apos;ll review your request and get back within 2
                    business days.
                  </p>
                  {error && (
                    <p className="text-sm text-destructive bg-destructive/10 p-3 rounded-md">{error}</p>
                  )}
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      placeholder="First name"
                      required
                      value={firstName}
                      onFocus={trackStartedIfNeeded}
                      onChange={(e) => { trackStartedIfNeeded(); setFirstName(e.target.value); }}
                    />
                    <Input
                      placeholder="Last name"
                      required
                      value={lastName}
                      onFocus={trackStartedIfNeeded}
                      onChange={(e) => { trackStartedIfNeeded(); setLastName(e.target.value); }}
                    />
                  </div>
                  <Input
                    placeholder="Work email"
                    type="email"
                    required
                    value={email}
                    onFocus={trackStartedIfNeeded}
                    onChange={(e) => { trackStartedIfNeeded(); setEmail(e.target.value); }}
                  />
                  <Input
                    placeholder="Company name"
                    required
                    value={companyName}
                    onFocus={trackStartedIfNeeded}
                    onChange={(e) => { trackStartedIfNeeded(); setCompanyName(e.target.value); }}
                  />
                  <Input
                    placeholder="Job title"
                    required
                    value={jobTitle}
                    onFocus={trackStartedIfNeeded}
                    onChange={(e) => { trackStartedIfNeeded(); setJobTitle(e.target.value); }}
                  />
                  <Select name="companySize" value={companySize} onValueChange={(v) => { trackStartedIfNeeded(); setCompanySize(v); }}>
                    <SelectTrigger>
                      <SelectValue placeholder="Company size (people)" />
                    </SelectTrigger>
                    <SelectContent>
                      {COMPANY_SIZES.map((opt) => (
                        <SelectItem key={opt.value} value={opt.value}>
                          {opt.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Input
                    placeholder="Number of repos / services (optional)"
                    value={repoCount}
                    onFocus={trackStartedIfNeeded}
                    onChange={(e) => { trackStartedIfNeeded(); setRepoCount(e.target.value); }}
                  />

                  <Button
                    variant="accent"
                    className="w-full"
                    size="lg"
                    type="submit"
                    disabled={loading}
                    aria-label="Join the 2-week pilot"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
                        Sending…
                      </>
                    ) : (
                      "Join the 2-week pilot"
                    )}
                  </Button>
                  <p className="text-xs text-muted-foreground text-center">
                    Early access · No credit card required · Read-only repo access.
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
            Pricing scales with the number of connected repos and how often we sync. The 2-week pilot is
            free while we&apos;re in early access.
          </p>
        </div>
      </div>
    </section>
  );
};

export default PilotOffer;
