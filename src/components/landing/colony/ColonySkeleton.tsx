// Lightweight placeholder for AntColonyHero. Matches the outer container
// (border, neon glow, rounded corners, fixed height) so there is no CLS when
// the real component mounts. Pulse uses opacity only — GPU-composited.

const NODES: { x: number; y: number; r: number; color: string; label: string }[] = [
  { x: 18, y: 30, r: 22, color: "hsl(195 75% 55%)", label: "API" },
  { x: 38, y: 22, r: 24, color: "hsl(220 80% 62%)", label: "service" },
  { x: 58, y: 30, r: 22, color: "hsl(85 55% 52%)", label: "service" },
  { x: 78, y: 22, r: 22, color: "hsl(260 65% 60%)", label: "infra" },
  { x: 28, y: 60, r: 22, color: "hsl(38 90% 55%)", label: "external" },
  { x: 48, y: 68, r: 24, color: "hsl(175 65% 48%)", label: "service" },
  { x: 68, y: 60, r: 22, color: "hsl(16 85% 56%)", label: "accent" },
];

const LINKS: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [1, 5],
  [4, 5],
  [5, 6],
  [2, 6],
  [4, 0],
];

const ColonySkeleton = () => {
  return (
    <div
      role="presentation"
      aria-hidden="true"
      className="relative w-full overflow-hidden border border-border neon-glow-accent rounded-xl bg-card/40 animate-pulse"
      style={{ height: "min(600px, 60vw)" }}
    >
      {/* Toolbar strip: mimics layer selector + zoom controls */}
      <div className="absolute inset-x-0 top-0 flex items-center justify-between px-4 py-3 border-b border-border/50 z-10">
        <div className="flex items-center gap-2">
          <div className="h-6 w-20 rounded-md bg-muted/60" />
          <div className="h-6 w-16 rounded-md bg-muted/40" />
          <div className="h-6 w-16 rounded-md bg-muted/40" />
          <div className="h-6 w-20 rounded-md bg-muted/40" />
        </div>
        <div className="flex items-center gap-1.5">
          <div className="h-7 w-7 rounded-md bg-muted/50" />
          <div className="h-7 w-7 rounded-md bg-muted/50" />
          <div className="h-7 w-7 rounded-md bg-muted/50" />
        </div>
      </div>

      {/* Ghost node graph */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid meet"
      >
        {LINKS.map(([a, b], i) => {
          const na = NODES[a];
          const nb = NODES[b];
          return (
            <line
              key={i}
              x1={na.x}
              y1={na.y}
              x2={nb.x}
              y2={nb.y}
              stroke="hsl(var(--border))"
              strokeWidth={0.4}
              strokeDasharray="0.8 1.2"
              opacity={0.6}
            />
          );
        })}
        {NODES.map((n, i) => (
          <g key={i} opacity={0.55}>
            <circle cx={n.x} cy={n.y} r={n.r / 8 + 1.4} fill={n.color} opacity={0.18} />
            <circle cx={n.x} cy={n.y} r={n.r / 12 + 0.7} fill={n.color} opacity={0.85} />
          </g>
        ))}
      </svg>

      {/* Right side-panel hint: mimics the inspector column */}
      <div className="absolute top-12 right-3 bottom-3 w-48 rounded-lg border border-border/40 bg-card/60 hidden md:flex flex-col gap-2 p-3">
        <div className="h-3 w-24 rounded bg-muted/60" />
        <div className="h-2 w-32 rounded bg-muted/40" />
        <div className="mt-2 flex flex-col gap-1.5">
          <div className="h-2 w-full rounded bg-muted/30" />
          <div className="h-2 w-5/6 rounded bg-muted/30" />
          <div className="h-2 w-2/3 rounded bg-muted/30" />
        </div>
        <div className="mt-3 h-px w-full bg-border/40" />
        <div className="mt-1 flex flex-col gap-1.5">
          <div className="h-2 w-3/4 rounded bg-muted/30" />
          <div className="h-2 w-1/2 rounded bg-muted/30" />
        </div>
      </div>

      {/* Center caption */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <p className="text-xs uppercase tracking-widest text-muted-foreground/70">
          Loading sample map…
        </p>
      </div>
    </div>
  );
};

export default ColonySkeleton;
