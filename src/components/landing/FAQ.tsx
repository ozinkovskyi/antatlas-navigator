import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Does it work without runtime traffic?",
    a: "Yes. AntAtlas builds its knowledge graph from source code, specs (OpenAPI, AsyncAPI), IaC configs, and MFE manifests. Telemetry data is optional and additive — it enriches the map but isn't required.",
  },
  {
    q: "How accurate is it?",
    a: "Every generated artifact is linked to its source: a spec file, a config, a code reference. Changes are proposed via PR so your team reviews accuracy before anything is published. No hallucinated documentation.",
  },
  {
    q: "What's required to onboard?",
    a: "Read-only access to your Git repos and any OpenAPI / AsyncAPI specs. Setup typically takes under an hour. No agents, sidecars, or runtime dependencies.",
  },
  {
    q: "Does it replace Backstage or Compass?",
    a: "No — it complements them. AntAtlas focuses on architecture maps, feature flows, and auto-updated documentation. It can push data into Backstage or Compass as a source plugin.",
  },
  {
    q: "Where does the data live?",
    a: "Your code never leaves your infrastructure during analysis. The generated knowledge graph and documentation are stored in your configured destination (Confluence, Git). We don't retain source code.",
  },
  {
    q: "What does pricing look like?",
    a: "Platform subscription based on number of repos, plus AI analysis credits based on sync frequency. The 2-week pilot is completely free. Contact us for a tailored quote.",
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
