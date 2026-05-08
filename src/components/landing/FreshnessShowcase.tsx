import mockTable from "@/assets/mock_demo_1.png";
import mockDetail from "@/assets/mock_demo_2.png";

const FreshnessShowcase = () => (
  <section className="hidden md:block section-padding" id="freshness-preview">
    <div className="container-wide">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <p className="text-xs font-medium uppercase tracking-widest text-accent mb-3">
          Demo screens
        </p>
        <h2 className="heading-lg mb-4">
          See which docs drifted, and the commits that did it.
        </h2>
        <p className="body-md text-muted-foreground">
          A board of every stale page, ranked by impact, with the exact commits behind each drift.
        </p>
      </div>

      <div className="space-y-16 md:space-y-20">
        <figure className="relative max-w-6xl mx-auto animate-fade-in-up">
          <div className="relative rounded-xl overflow-hidden border border-border/60 bg-surface-elevated neon-glow-accent">
            <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-border/60 bg-surface-subtle">
              <span className="h-2.5 w-2.5 rounded-full bg-destructive/60" />
              <span className="h-2.5 w-2.5 rounded-full bg-warning/60" />
              <span className="h-2.5 w-2.5 rounded-full bg-success/60" />
            </div>
            <img
              src={mockTable}
              alt="AntAtlas freshness board: pages ranked by drift days, with priority, team owner, and impact columns"
              width={2932}
              height={1840}
              loading="lazy"
              decoding="async"
              className="w-full h-auto block"
            />
          </div>
        </figure>

        <figure className="relative max-w-6xl mx-auto animate-fade-in-up">
          <div className="text-center max-w-xl mx-auto mb-6">
            <h3 className="heading-md mb-2">The drift detail</h3>
            <p className="text-sm text-muted-foreground">
              Open any stale page to see the commits, files, and authors behind the drift.
            </p>
          </div>
          <div className="relative rounded-xl overflow-hidden border border-border/60 bg-surface-elevated neon-glow-accent">
            <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-border/60 bg-surface-subtle">
              <span className="h-2.5 w-2.5 rounded-full bg-destructive/60" />
              <span className="h-2.5 w-2.5 rounded-full bg-warning/60" />
              <span className="h-2.5 w-2.5 rounded-full bg-success/60" />
            </div>
            <img
              src={mockDetail}
              alt="AntAtlas drift detail panel: a stale Confluence page with the commits, files, and authors that pushed it out of sync"
              width={2940}
              height={1836}
              loading="lazy"
              decoding="async"
              className="w-full h-auto block"
            />
          </div>
        </figure>
      </div>

      <p className="mt-10 text-center text-xs text-muted-foreground">
        Demo data. Same engine you&apos;d run on your repos and Confluence.
      </p>
    </div>
  </section>
);

export default FreshnessShowcase;
