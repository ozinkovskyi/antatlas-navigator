import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Does it replace Backstage, Compass, or Cortex?",
    a: "Different problem. Service catalogs tell you which services exist. AntAtlas tells you which docs about those services are lying. Teams run both — we sit alongside a catalog, not instead of it.",
  },
  {
    q: "Where does our data live?",
    a: "Read-only access to GitHub and Confluence during analysis. We don't retain code or doc bodies at rest beyond a few KB of match evidence per page. Approved drafts write back to your Confluence under your account with audit attribution. Nothing ships off-platform.",
  },
  {
    q: "What does pricing look like?",
    a: "$0 for the 4-week pilot. After pilot: $390/mo Team (≤25 engineers), $1,490/mo Business (25-100 engineers), or $4,500+ Enterprise (SSO/SCIM, dedicated AM, BYOK option at $2,900/mo). Full breakdown at antatlas.ai/pricing.",
  },
  {
    q: "Does AntAtlas help our AI tools too?",
    a: "Indirectly today. Fresh, accurate Confluence pages are better context for the agents your team already uses (Cursor, Copilot, Claude) — fewer bad suggestions and retries when the doc they're grounded on isn't stale. Direct integration via an MCP server ships late 2026.",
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
