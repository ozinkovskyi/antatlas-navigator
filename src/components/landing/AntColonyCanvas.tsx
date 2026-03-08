import { useEffect, useRef, useCallback, useState } from "react";

// ─── Types ───────────────────────────────────────────────────────────────────

interface Node {
  x: number;
  y: number;
  radius: number;
  label: string;
  layer: "surface" | "mid" | "deep";
  pulsePhase: number;
  connections: number[];
}

interface Ant {
  fromNode: number;
  toNode: number;
  progress: number;
  speed: number;
  size: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
}

// ─── Colours (theme-aware) ───────────────────────────────────────────────────

function getColors(dark: boolean) {
  return dark ? {
    accent: "hsl(16,85%,56%)",
    accentDim: "hsl(16,85%,56%,0.25)",
    teal: "hsl(175,65%,45%)",
    tealDim: "hsl(175,65%,45%,0.2)",
    blue: "hsl(220,80%,60%)",
    blueDim: "hsl(220,80%,60%,0.15)",
    node: "hsl(220,25%,18%)",
    nodeHov: "hsl(222,25%,14%)",
    nodeBorder: "hsl(220,20%,28%)",
    tunnel: "hsl(220,20%,16%,0.6)",
    tunnelStroke: "hsl(220,15%,30%,0.4)",
    text: "hsl(210,30%,85%)",
    textDim: "hsl(215,15%,55%)",
    bg: "hsl(222,30%,6%)",
    antBody: "hsl(16,85%,56%)",
    antGlow: "hsl(16,85%,56%,0.5)",
    layerBg: [
      "hsl(222,25%,9%)",
      "hsl(222,28%,7%)",
      "hsl(222,30%,5.5%)",
      "hsl(222,32%,4.5%)",
    ],
    separator: "hsl(220,20%,14%,0.5)",
  } : {
    accent: "hsl(16,85%,50%)",
    accentDim: "hsl(16,85%,50%,0.18)",
    teal: "hsl(175,65%,38%)",
    tealDim: "hsl(175,65%,38%,0.12)",
    blue: "hsl(220,70%,50%)",
    blueDim: "hsl(220,70%,50%,0.10)",
    node: "hsl(0,0%,100%)",
    nodeHov: "hsl(220,20%,97%)",
    nodeBorder: "hsl(220,14%,78%)",
    tunnel: "hsl(220,16%,82%,0.5)",
    tunnelStroke: "hsl(220,14%,72%,0.4)",
    text: "hsl(222,25%,12%)",
    textDim: "hsl(220,12%,40%)",
    bg: "hsl(220,20%,97%)",
    antBody: "hsl(16,85%,50%)",
    antGlow: "hsl(16,85%,50%,0.35)",
    layerBg: [
      "hsl(220,18%,96%)",
      "hsl(218,22%,93%)",
      "hsl(220,20%,95%)",
      "hsl(218,22%,93%)",
    ],
    separator: "hsl(220,14%,80%,0.5)",
  };
}

// ─── Layout ──────────────────────────────────────────────────────────────────

function buildNodes(w: number, h: number): Node[] {
  const cx = w / 2;
  // Normalise positions relative to canvas size
  const s = Math.min(w / 1000, h / 560);

  const raw: Omit<Node, "pulsePhase" | "connections">[] = [
    // Surface layer (top)
    { x: cx - 280 * s, y: 60 * s,  radius: 22 * s, label: "Web App",        layer: "surface" },
    { x: cx,           y: 45 * s,  radius: 26 * s, label: "API Gateway",    layer: "surface" },
    { x: cx + 280 * s, y: 60 * s,  radius: 22 * s, label: "Mobile App",     layer: "surface" },

    // Mid layer
    { x: cx - 340 * s, y: 190 * s, radius: 20 * s, label: "Auth",           layer: "mid" },
    { x: cx - 140 * s, y: 200 * s, radius: 24 * s, label: "Order Service",  layer: "mid" },
    { x: cx + 100 * s, y: 180 * s, radius: 20 * s, label: "Inventory",      layer: "mid" },
    { x: cx + 320 * s, y: 200 * s, radius: 20 * s, label: "Notification",   layer: "mid" },

    // Deep layer
    { x: cx - 260 * s, y: 340 * s, radius: 22 * s, label: "Payment",        layer: "deep" },
    { x: cx - 40 * s,  y: 360 * s, radius: 26 * s, label: "Event Bus",      layer: "deep" },
    { x: cx + 200 * s, y: 330 * s, radius: 20 * s, label: "Analytics",      layer: "deep" },
    { x: cx + 380 * s, y: 370 * s, radius: 18 * s, label: "Logging",        layer: "deep" },

    // Deepest
    { x: cx - 120 * s, y: 480 * s, radius: 24 * s, label: "PostgreSQL",     layer: "deep" },
    { x: cx + 140 * s, y: 490 * s, radius: 22 * s, label: "Redis Cache",    layer: "deep" },
  ];

  return raw.map((n, i) => ({
    ...n,
    pulsePhase: Math.random() * Math.PI * 2,
    connections: [],
  }));
}

const EDGES: [number, number][] = [
  // Surface → Mid
  [0, 3], [0, 4], [1, 4], [1, 5], [1, 6], [2, 5], [2, 6],
  // Mid → Deep
  [3, 7], [4, 7], [4, 8], [5, 8], [5, 9], [6, 9], [6, 10],
  // Deep → Deepest
  [7, 11], [8, 11], [8, 12], [9, 12], [10, 12],
  // Cross connections
  [3, 4], [5, 6], [8, 9],
];

// ─── Component ───────────────────────────────────────────────────────────────

const AntColonyCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const nodesRef = useRef<Node[]>([]);
  const antsRef = useRef<Ant[]>([]);
  const particlesRef = useRef<Particle[]>([]);
  const hoveredRef = useRef<number>(-1);
  const timeRef = useRef(0);
  const dprRef = useRef(1);
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains("dark"));

  useEffect(() => {
    const check = () => setIsDark(document.documentElement.classList.contains("dark"));
    const observer = new MutationObserver(check);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const COLORS = getColors(isDark);

  const resize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    dprRef.current = dpr;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    nodesRef.current = buildNodes(rect.width, rect.height);
  }, []);

  // Spawn ants
  const spawnAnt = useCallback(() => {
    const edgeIdx = Math.floor(Math.random() * EDGES.length);
    const [from, to] = EDGES[edgeIdx];
    antsRef.current.push({
      fromNode: from,
      toNode: to,
      progress: 0,
      speed: 0.003 + Math.random() * 0.004,
      size: 2 + Math.random() * 2,
    });
  }, []);

  // Draw
  const draw = useCallback((ctx: CanvasRenderingContext2D, w: number, h: number, t: number) => {
    const dpr = dprRef.current;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const cw = w / dpr;
    const ch = h / dpr;

    // Clear
    ctx.clearRect(0, 0, cw, ch);

    const nodes = nodesRef.current;
    const ants = antsRef.current;
    const hovered = hoveredRef.current;

    // ── Soil texture layers (horizontal bands) ──
    const layers = [
      { y: 0, h: ch * 0.22, color: COLORS.layerBg[0] },
      { y: ch * 0.22, h: ch * 0.28, color: COLORS.layerBg[1] },
      { y: ch * 0.50, h: ch * 0.30, color: COLORS.layerBg[2] },
      { y: ch * 0.80, h: ch * 0.20, color: COLORS.layerBg[3] },
    ];
    for (const l of layers) {
      ctx.fillStyle = l.color;
      ctx.fillRect(0, l.y, cw, l.h);
    }

    // Subtle horizontal separator lines
    ctx.strokeStyle = COLORS.separator;
    ctx.lineWidth = 1;
    ctx.setLineDash([8, 12]);
    for (const yFrac of [0.22, 0.50, 0.80]) {
      ctx.beginPath();
      ctx.moveTo(40, ch * yFrac);
      ctx.lineTo(cw - 40, ch * yFrac);
      ctx.stroke();
    }
    ctx.setLineDash([]);

    // Layer labels
    ctx.font = `600 ${10}px "Space Grotesk", sans-serif`;
    ctx.textAlign = "left";
    const layerLabels = [
      { label: "PRESENTATION", y: ch * 0.04, color: COLORS.textDim },
      { label: "SERVICES", y: ch * 0.24, color: COLORS.textDim },
      { label: "INFRASTRUCTURE", y: ch * 0.52, color: COLORS.textDim },
      { label: "DATA", y: ch * 0.82, color: COLORS.textDim },
    ];
    for (const ll of layerLabels) {
      ctx.fillStyle = ll.color;
      ctx.globalAlpha = 0.5;
      ctx.fillText(ll.label, 16, ll.y + 14);
      ctx.globalAlpha = 1;
    }

    // ── Tunnels (edges) ──
    for (const [fi, ti] of EDGES) {
      const fn = nodes[fi];
      const tn = nodes[ti];
      if (!fn || !tn) continue;

      const isHighlighted = hovered === fi || hovered === ti;
      const midX = (fn.x + tn.x) / 2;
      const midY = (fn.y + tn.y) / 2 + (tn.y - fn.y) * 0.15;

      ctx.beginPath();
      ctx.moveTo(fn.x, fn.y);
      ctx.quadraticCurveTo(midX + (tn.x - fn.x) * 0.1, midY, tn.x, tn.y);

      // Tunnel fill (thick translucent stroke)
      ctx.strokeStyle = isHighlighted ? "hsl(16,85%,56%,0.15)" : COLORS.tunnel;
      ctx.lineWidth = isHighlighted ? 10 : 6;
      ctx.stroke();

      // Tunnel border
      ctx.strokeStyle = isHighlighted ? "hsl(16,85%,56%,0.35)" : COLORS.tunnelStroke;
      ctx.lineWidth = isHighlighted ? 1.5 : 0.8;
      ctx.stroke();
    }

    // ── Ants ──
    for (let i = ants.length - 1; i >= 0; i--) {
      const ant = ants[i];
      ant.progress += ant.speed;
      if (ant.progress >= 1) {
        // Spawn particle burst at destination
        const dest = nodes[ant.toNode];
        if (dest) {
          for (let p = 0; p < 3; p++) {
            particlesRef.current.push({
              x: dest.x,
              y: dest.y,
              vx: (Math.random() - 0.5) * 1.5,
              vy: (Math.random() - 0.5) * 1.5,
              life: 1,
              maxLife: 1,
              size: 1 + Math.random(),
            });
          }
        }
        ants.splice(i, 1);
        continue;
      }

      const fn = nodes[ant.fromNode];
      const tn = nodes[ant.toNode];
      if (!fn || !tn) continue;

      const prog = ant.progress;
      const midX = (fn.x + tn.x) / 2;
      const midY = (fn.y + tn.y) / 2 + (tn.y - fn.y) * 0.15;

      // Quadratic bezier interpolation
      const invP = 1 - prog;
      const ax = invP * invP * fn.x + 2 * invP * prog * (midX + (tn.x - fn.x) * 0.1) + prog * prog * tn.x;
      const ay = invP * invP * fn.y + 2 * invP * prog * midY + prog * prog * tn.y;

      // Glow
      ctx.beginPath();
      ctx.arc(ax, ay, ant.size * 4, 0, Math.PI * 2);
      ctx.fillStyle = COLORS.antGlow;
      ctx.fill();

      // Body
      ctx.beginPath();
      ctx.arc(ax, ay, ant.size, 0, Math.PI * 2);
      ctx.fillStyle = COLORS.antBody;
      ctx.fill();
    }

    // ── Particles ──
    const parts = particlesRef.current;
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life -= 0.02;
      if (p.life <= 0) { parts.splice(i, 1); continue; }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
      ctx.fillStyle = `hsl(16,85%,56%,${p.life * 0.6})`;
      ctx.fill();
    }

    // ── Nodes ──
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      const isHov = hovered === i;
      const pulse = Math.sin(t * 2 + n.pulsePhase) * 0.15 + 0.85;

      const layerColor = n.layer === "surface"
        ? { glow: COLORS.teal, glowDim: COLORS.tealDim, border: "hsl(175,65%,45%,0.5)" }
        : n.layer === "mid"
          ? { glow: COLORS.accent, glowDim: COLORS.accentDim, border: "hsl(16,85%,56%,0.4)" }
          : { glow: COLORS.blue, glowDim: COLORS.blueDim, border: "hsl(220,80%,60%,0.4)" };

      // Outer glow
      const glowR = n.radius * (isHov ? 3.5 : 2.5) * pulse;
      const grad = ctx.createRadialGradient(n.x, n.y, n.radius * 0.5, n.x, n.y, glowR);
      grad.addColorStop(0, isHov ? layerColor.glow.replace(")", ",0.25)").replace("hsl", "hsla") : layerColor.glowDim);
      grad.addColorStop(1, "transparent");
      ctx.beginPath();
      ctx.arc(n.x, n.y, glowR, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      // Node body
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
      ctx.fillStyle = isHov ? COLORS.nodeHov : COLORS.node;
      ctx.fill();
      ctx.strokeStyle = isHov ? layerColor.glow : layerColor.border;
      ctx.lineWidth = isHov ? 2 : 1;
      ctx.stroke();

      // Label
      const fontSize = Math.max(8, n.radius * 0.48);
      ctx.font = `500 ${fontSize}px "Space Grotesk", sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = isHov ? COLORS.text : COLORS.textDim;
      ctx.fillText(n.label, n.x, n.y);
    }
  }, [COLORS]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    resize();
    window.addEventListener("resize", resize);

    // Mouse tracking
    const handleMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      let closest = -1;
      let closestDist = Infinity;
      for (let i = 0; i < nodesRef.current.length; i++) {
        const n = nodesRef.current[i];
        const d = Math.hypot(n.x - mx, n.y - my);
        if (d < n.radius * 2.5 && d < closestDist) {
          closest = i;
          closestDist = d;
        }
      }
      hoveredRef.current = closest;
      canvas.style.cursor = closest >= 0 ? "pointer" : "default";
    };

    const handleLeave = () => {
      hoveredRef.current = -1;
      canvas.style.cursor = "default";
    };

    canvas.addEventListener("mousemove", handleMove);
    canvas.addEventListener("mouseleave", handleLeave);

    // Ant spawn interval
    const spawnInterval = setInterval(() => {
      if (antsRef.current.length < 15) spawnAnt();
    }, 600);

    // Initial ants
    for (let i = 0; i < 8; i++) spawnAnt();

    // Animation loop
    const loop = () => {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      timeRef.current += 0.016;
      draw(ctx, canvas.width, canvas.height, timeRef.current);
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animRef.current);
      clearInterval(spawnInterval);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousemove", handleMove);
      canvas.removeEventListener("mouseleave", handleLeave);
    };
  }, [resize, draw, spawnAnt, isDark]);

  return (
    <div className="relative w-full rounded-xl overflow-hidden border border-border neon-glow-accent-strong">
      <canvas
        ref={canvasRef}
        className="w-full"
        style={{ height: "min(560px, 55vw)", display: "block" }}
      />
      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent pointer-events-none" />
      {/* Corner legend */}
      <div className="absolute bottom-4 right-4 flex items-center gap-4 text-[10px] pointer-events-none opacity-60">
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-teal" /> Presentation
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-accent" /> Services
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full" style={{ background: COLORS.blue }} /> Data
        </span>
      </div>
      {/* Ambient glow */}
      <div className="absolute -inset-4 -z-10 bg-accent/8 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute -inset-8 -z-20 bg-accent/4 blur-[80px] rounded-full pointer-events-none" />
    </div>
  );
};

export default AntColonyCanvas;
