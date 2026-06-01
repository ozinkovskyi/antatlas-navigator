import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Does it work without runtime traffic?",
    a: "Yes. AntAtlas builds its knowledge graph from source code, specs (OpenAPI, AsyncAPI), IaC configs, and MFE manifests. Telemetry data is optional and additive: it enriches the map but isn't required.",
  },
  {
    q: "How accurate is it?",
    a: "Every generated artifact is linked to its source: a spec file, a config, a code reference. Changes are proposed for review (an in-app diff for Confluence pages, a pull request for repo docs) so your team checks accuracy before anything is published. No hallucinated documentation.",
  },
  {
    q: "What's required to onboard?",
    a: "Read-only access to your Git repos and any OpenAPI / AsyncAPI specs. Setup typically takes under an hour. No agents, sidecars, or runtime dependencies.",
  },
  {
    q: "Does it replace Backstage or Compass?",
    a: "Different problem. Service catalogs like Backstage and Compass help engineers discover what exists. AntAtlas keeps your docs honest about what already exists, spotting when Confluence pages and READMEs disagree with current code, then proposing updates you approve. We sit alongside a catalog, not instead of it. Pilot integrations are scoped per team. Tell us about your stack when you apply.",
  },
  {
    q: "Where does the data live?",
    a: "We read your code and docs during analysis, but we don't retain either. The knowledge graph we generate is written to your configured destinations: Confluence and your Git host. Nothing stays on our side after the run.",
  },
  {
    q: "Which stacks do you support today?",
    a: "AntAtlas works with any stack where architecture is described in code and specs. We are not tied to specific languages or frameworks. If you have Git repos and machine-readable contracts, configuration, or manifests that describe services and dependencies, we can build a map. The free pilot focuses on documentation freshness and change visibility; broader architecture mapping is part of paid plans. Mention any unusual parts of your setup in your pilot request so we can advise on coverage.",
  },
  {
    q: "How early is AntAtlas?",
    a: "We are pre-GA and running hands-on pilots with a small number of teams. Expect a real product with some rough edges, direct access to the founder, and a say in what we build next.",
  },
  {
    q: "What does pricing look like?",
    a: "Pricing scales with the number of connected repos, plus analysis runs based on sync frequency. The 4-week pilot is completely free while we're in early access. Contact us for a tailored quote.",
  },
];

const FAQ = () => (
  <section className="section-padding" id="faq">
    <div className="container-narrow">
      <div className="text-center mb-16">
        <p className="text-xs font-medium uppercase tracking-widest text-accent mb-3">
          FAQ
        </p>
        <h2 className="heading-lg mb-4">Common questions</h2>
      </div>

      <Accordion type="single" collapsible className="w-full">
        {faqs.map((f, i) => (
          <AccordionItem key={i} value={`faq-${i}`}>
            <AccordionTrigger className="text-left text-base font-semibold">
              {f.q}
            </AccordionTrigger>
            <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
              {f.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);

export default FAQ;
