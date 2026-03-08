import { useEffect, useRef, useCallback, useState, useMemo } from "react";
import { ZoomIn, ZoomOut, Layers, Route, RotateCcw, X } from "lucide-react";
import type { Camera, Ant, PheromoneSegment, TooltipState, LayerType, ColonyNode, ColonyConnection } from "./types";
import { NODES, CONNECTIONS, FEATURE_TRAILS } from "./data";

// ─── Constants ───────────────────────────────────────────────────────────────

const MIN_ZOOM = 0.5;
const MAX_ZOOM = 3;
const MAX_ANTS = 30;
const MAX_PHEROMONES = 400;
const MOBILE_BREAKPOINT = 640;

// ─── Palette (HSL matching design tokens) ────────────────────────────────────

const PAL_DARK = {
  bg:          "hsl(222,30%,6%)",
  surface:     "hsl(222,25%,10%)",
  surfaceLt:   "hsl(222,22%,13%)",
  border:      "hsl(220,20%,18%)",
  borderLt:    "hsl(220,18%,24%)",
  text:        "hsl(210,30%,88%)",
  textDim:     "hsl(215,15%,55%)",
  textMuted:   "hsl(215,12%,40%)",
  accent:      "hsl(16,85%,56%)",
  accentGlow:  "hsla(16,85%,56%,0.35)",
  accentSoft:  "hsla(16,85%,56%,0.12)",
  teal:        "hsl(175,65%,48%)",
  tealGlow:    "hsla(175,65%,48%,0.30)",
  tealSoft:    "hsla(175,65%,48%,0.10)",
  blue:        "hsl(220,80%,62%)",
  blueGlow:    "hsla(220,80%,62%,0.30)",
  blueSoft:    "hsla(220,80%,62%,0.10)",
  tunnelBase:  "hsla(220,20%,20%,0.40)",
  tunnelHover: "hsla(16,85%,56%,0.20)",
  nodeBody:    "hsl(222,25%,12%)",
  nodeBodyHov: "hsl(222,22%,16%)",
  bandAlt:     "hsla(220,20%,10%,0.3)",
  bandSep:     "hsla(220,18%,22%,0.3)",
  bgGrad0:     "hsl(222,28%,8%)",
  bgGrad1:     "hsl(222,30%,6%)",
  bgGrad2:     "hsl(222,32%,4%)",
  vignetteColor: "hsl(222,30%,6%)",
};

const PAL_LIGHT = {
  bg:          "hsl(225,14%,95%)",
  surface:     "hsl(0,0%,100%)",
  surfaceLt:   "hsl(220,14%,96%)",
  border:      "hsl(220,13%,82%)",
  borderLt:    "hsl(220,12%,72%)",
  text:        "hsl(222,25%,15%)",
  textDim:     "hsl(220,10%,35%)",
  textMuted:   "hsl(220,8%,50%)",
  accent:      "hsl(16,80%,46%)",
  accentGlow:  "hsla(16,80%,46%,0.30)",
  accentSoft:  "hsla(16,80%,46%,0.10)",
  teal:        "hsl(175,55%,32%)",
  tealGlow:    "hsla(175,55%,32%,0.25)",
  tealSoft:    "hsla(175,55%,32%,0.08)",
  blue:        "hsl(220,65%,45%)",
  blueGlow:    "hsla(220,65%,45%,0.25)",
  blueSoft:    "hsla(220,65%,45%,0.08)",
  tunnelBase:  "hsla(220,14%,78%,0.60)",
  tunnelHover: "hsla(16,80%,46%,0.18)",
  nodeBody:    "hsl(0,0%,100%)",
  nodeBodyHov: "hsl(220,18%,96%)",
  bandAlt:     "hsla(225,14%,90%,0.6)",
  bandSep:     "hsla(220,12%,76%,0.5)",
  bgGrad0:     "hsl(225,14%,94%)",
  bgGrad1:     "hsl(225,14%,95%)",
  bgGrad2:     "hsl(225,14%,96%)",
  vignetteColor: "hsl(225,14%,95%)",
};

type Palette = typeof PAL_DARK;

function getKindColors(PAL: Palette) {
  return {
    service:        { fill: PAL.nodeBody, border: PAL.borderLt,  glow: PAL.accentSoft },
    microfrontend:  { fill: PAL.nodeBody, border: PAL.tealGlow.replace("0.30","0.35").replace("0.20","0.35"), glow: PAL.tealSoft },
    database:       { fill: PAL.nodeBody, border: PAL.blueGlow.replace("0.30","0.35").replace("0.20","0.35"), glow: PAL.blueSoft },
    "event-bus":    { fill: PAL.nodeBody, border: PAL.accentGlow.replace("0.35","0.35").replace("0.25","0.35"), glow: PAL.accentSoft },
  };
}

function getConnStyles(PAL: Palette, isDark: boolean) {
  return {
    api:   { color: PAL.borderLt, dash: [] as number[], width: isDark ? 1 : 1.2 },
    event: { color: isDark ? "hsla(16,85%,56%,0.3)" : "hsla(16,80%,46%,0.35)", dash: [6, 4], width: isDark ? 1 : 1.2 },
    data:  { color: isDark ? "hsla(220,80%,62%,0.25)" : "hsla(220,65%,45%,0.30)", dash: [3, 5], width: isDark ? 1 : 1.2 },
  };
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function lerp(a: number, b: number, t: number) { return a + (b - a) * t; }

function quadBezier(ax: number, ay: number, cx: number, cy: number, bx: number, by: number, t: number) {
  const u = 1 - t;
  return { x: u * u * ax + 2 * u * t * cx + t * t * bx, y: u * u * ay + 2 * u * t * cy + t * t * by };
}

function getControlPoint(n1: ColonyNode, n2: ColonyNode, cw: number, ch: number) {
  const x1 = n1.x * cw, y1 = n1.y * ch;
  const x2 = n2.x * cw, y2 = n2.y * ch;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1, dy = y2 - y1;
  const off = Math.min(Math.abs(dy) * 0.25, 40);
  return { cx: mx + (dy > 0 ? -off * 0.3 : off * 0.3), cy: my + Math.abs(dx) * 0.08 };
}

function distToQuadBezier(px: number, py: number, ax: number, ay: number, cx: number, cy: number, bx: number, by: number) {
  let min = Infinity;
  for (let t = 0; t <= 1; t += 0.04) {
    const p = quadBezier(ax, ay, cx, cy, bx, by, t);
    const d = Math.hypot(p.x - px, p.y - py);
    if (d < min) min = d;
  }
  return min;
}

// ─── Node shapes ─────────────────────────────────────────────────────────────

function drawNodeShape(ctx: CanvasRenderingContext2D, kind: string, x: number, y: number, w: number, h: number) {
  switch (kind) {
    case "microfrontend": {
      // Pill / capsule
      const r = h / 2;
      ctx.beginPath();
      ctx.moveTo(x - w / 2 + r, y - h / 2);
      ctx.lineTo(x + w / 2 - r, y - h / 2);
      ctx.arc(x + w / 2 - r, y, r, -Math.PI / 2, Math.PI / 2);
      ctx.lineTo(x - w / 2 + r, y + h / 2);
      ctx.arc(x - w / 2 + r, y, r, Math.PI / 2, -Math.PI / 2);
      ctx.closePath();
      break;
    }
    case "database": {
      // Cylinder shape (simplified as rounded rect with flat top/bottom arcs)
      const ry = h * 0.18;
      ctx.beginPath();
      ctx.ellipse(x, y - h / 2 + ry, w / 2, ry, 0, Math.PI, 0);
      ctx.lineTo(x + w / 2, y + h / 2 - ry);
      ctx.ellipse(x, y + h / 2 - ry, w / 2, ry, 0, 0, Math.PI);
      ctx.closePath();
      break;
    }
    case "event-bus": {
      // Hexagon
      const r = Math.min(w, h) / 2;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i - Math.PI / 6;
        const px = x + r * Math.cos(angle);
        const py = y + r * Math.sin(angle);
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath();
      break;
    }
    default: {
      // Rounded rectangle (service)
      const rr = 6;
      ctx.beginPath();
      ctx.roundRect(x - w / 2, y - h / 2, w, h, rr);
      break;
    }
  }
}

// ─── Component ───────────────────────────────────────────────────────────────

const AntColonyHero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const timeRef = useRef(0);
  const dprRef = useRef(1);
  const sizeRef = useRef({ w: 0, h: 0 });

  // Camera
  const camRef = useRef<Camera>({ x: 0, y: 0, zoom: 1 });
  const camInitRef = useRef(false);
  const dragRef = useRef<{ dragging: boolean; lastX: number; lastY: number }>({ dragging: false, lastX: 0, lastY: 0 });

  // State
  const antsRef = useRef<Ant[]>([]);
  const pheromoneRef = useRef<PheromoneSegment[]>([]);
  const hoveredNodeRef = useRef<string | null>(null);
  const hoveredConnRef = useRef<string | null>(null);

  const [tooltip, setTooltip] = useState<TooltipState>({ visible: false, x: 0, y: 0, text: "" });
  const [activeLayer, setActiveLayer] = useState<LayerType>("architecture");
  const [activeTrail, setActiveTrail] = useState<string | null>(null);
  const [showLayerMenu, setShowLayerMenu] = useState(false);
  const [showTrailMenu, setShowTrailMenu] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [selectedNode, setSelectedNode] = useState<ColonyNode | null>(null);
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains("dark"));

  // Watch theme changes
  useEffect(() => {
    const check = () => setIsDark(document.documentElement.classList.contains("dark"));
    const observer = new MutationObserver(check);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const PAL = isDark ? PAL_DARK : PAL_LIGHT;
  const KIND_COLORS = useMemo(() => getKindColors(PAL), [PAL]);
  const CONN_STYLES = useMemo(() => getConnStyles(PAL, isDark), [PAL, isDark]);

  const getNodeTrails = useCallback((nodeId: string) => {
    return FEATURE_TRAILS.filter(t => t.path.includes(nodeId));
  }, []);

  // Filtered data
  const visibleNodes = useMemo(() => NODES.filter(n => n.layers.includes(activeLayer)), [activeLayer]);
  const visibleConns = useMemo(() => {
    const nodeIds = new Set(visibleNodes.map(n => n.id));
    return CONNECTIONS.filter(c => c.layers.includes(activeLayer) && nodeIds.has(c.from) && nodeIds.has(c.to));
  }, [activeLayer, visibleNodes]);

  const trailData = useMemo(() => {
    if (!activeTrail) return null;
    return FEATURE_TRAILS.find(t => t.id === activeTrail) ?? null;
  }, [activeTrail]);

  // Trail-related connection ids for highlighting
  const trailConnIds = useMemo(() => {
    if (!trailData) return new Set<string>();
    const ids = new Set<string>();
    for (let i = 0; i < trailData.path.length - 1; i++) {
      const a = trailData.path[i], b = trailData.path[i + 1];
      for (const c of CONNECTIONS) {
        if ((c.from === a && c.to === b) || (c.from === b && c.to === a)) ids.add(c.id);
      }
    }
    return ids;
  }, [trailData]);

  const trailNodeIds = useMemo(() => trailData ? new Set(trailData.path) : new Set<string>(), [trailData]);

  // ── Resize ──
  const centerCamera = useCallback((w: number, h: number) => {
    // Content spans x: 0.04..0.96, y: 0.03..0.92 in normalized coords
    // World coords = normalized * canvas size
    const contentCenterX = 0.5 * w;
    const contentCenterY = 0.48 * h;
    // Fit zoom: content spans ~0.92 of w and ~0.89 of h
    const zoomX = w / (0.96 * w);
    const zoomY = h / (0.92 * h);
    const fitZoom = Math.min(zoomX, zoomY) * 0.88; // slight padding
    camRef.current = { x: contentCenterX, y: contentCenterY, zoom: fitZoom };
  }, []);

  const resize = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const rect = container.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    dprRef.current = dpr;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    canvas.style.width = rect.width + "px";
    canvas.style.height = rect.height + "px";
    sizeRef.current = { w: rect.width, h: rect.height };
    setIsMobile(rect.width < MOBILE_BREAKPOINT);
    if (!camInitRef.current) {
      centerCamera(rect.width, rect.height);
      camInitRef.current = true;
    }
  }, [centerCamera]);

  // ── Spawn ant ──
  const spawnAnt = useCallback(() => {
    if (antsRef.current.length >= (isMobile ? 10 : MAX_ANTS)) return;
    const conns = visibleConns;
    if (conns.length === 0) return;
    const idx = Math.floor(Math.random() * conns.length);
    antsRef.current.push({
      connectionIdx: idx,
      progress: 0,
      speed: 0.002 + Math.random() * 0.003,
      size: 1.5 + Math.random() * 1.5,
      reverse: Math.random() > 0.5,
    });
  }, [visibleConns, isMobile]);

  // ── World ↔ Screen transforms ──
  const worldToScreen = useCallback((wx: number, wy: number) => {
    const cam = camRef.current;
    return {
      x: (wx - cam.x) * cam.zoom + sizeRef.current.w / 2,
      y: (wy - cam.y) * cam.zoom + sizeRef.current.h / 2,
    };
  }, []);

  const screenToWorld = useCallback((sx: number, sy: number) => {
    const cam = camRef.current;
    return {
      x: (sx - sizeRef.current.w / 2) / cam.zoom + cam.x,
      y: (sy - sizeRef.current.h / 2) / cam.zoom + cam.y,
    };
  }, []);

  // ── Draw frame ──
  const draw = useCallback((ctx: CanvasRenderingContext2D, t: number) => {
    const dpr = dprRef.current;
    const { w, h } = sizeRef.current;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const cam = camRef.current;
    const zoom = cam.zoom;
    const nodes = visibleNodes;
    const conns = visibleConns;
    const hovNode = hoveredNodeRef.current;
    const hovConn = hoveredConnRef.current;
    const mobile = w < MOBILE_BREAKPOINT;

    // Virtual canvas size
    const vw = w;
    const vh = h;

    // ── Background gradient ──
    const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
    bgGrad.addColorStop(0, PAL.bgGrad0);
    bgGrad.addColorStop(0.4, PAL.bgGrad1);
    bgGrad.addColorStop(1, PAL.bgGrad2);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // ── Depth layers (subtle horizontal bands) ──
    ctx.save();
    ctx.globalAlpha = 0.25;
    const layerBands = [
      { y: 0.0, h: 0.18, label: "PRESENTATION" },
      { y: 0.18, h: 0.24, label: "SERVICES" },
      { y: 0.42, h: 0.25, label: "INFRASTRUCTURE" },
      { y: 0.67, h: 0.33, label: "DATA" },
    ];
    for (let i = 0; i < layerBands.length; i++) {
      const band = layerBands[i];
      const sy = worldToScreen(0, band.y * vh).y;
      const sh = band.h * vh * zoom;
      if (i % 2 === 1) {
        ctx.fillStyle = PAL.bandAlt;
        ctx.fillRect(0, sy, w, sh);
      }
      // Separator
      if (i > 0) {
        ctx.strokeStyle = PAL.bandSep;
        ctx.lineWidth = 1;
        ctx.setLineDash([6, 10]);
        ctx.beginPath();
        ctx.moveTo(30, sy);
        ctx.lineTo(w - 30, sy);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      // Label
      if (!mobile) {
        ctx.fillStyle = PAL.textMuted;
        ctx.globalAlpha = 0.45;
        ctx.font = `600 ${Math.max(9, 10 * zoom)}px "Space Grotesk", system-ui, sans-serif`;
        ctx.textAlign = "left";
        ctx.fillText(band.label, 14, sy + 18 * zoom);
        ctx.globalAlpha = 0.25;
      }
    }
    ctx.restore();

    // ── Helper: get node screen position ──
    const getNodePos = (nodeId: string) => {
      const n = NODES.find(nd => nd.id === nodeId);
      if (!n) return { x: 0, y: 0 };
      return worldToScreen(n.x * vw, n.y * vh);
    };

    const getNodeSize = (n: ColonyNode) => {
      const base = mobile ? 28 : 38;
      return base * (n.size ?? 1) * zoom;
    };

    // ── Draw connections (tunnels) ──
    for (const conn of conns) {
      const n1 = NODES.find(n => n.id === conn.from);
      const n2 = NODES.find(n => n.id === conn.to);
      if (!n1 || !n2) continue;

      const p1 = getNodePos(conn.from);
      const p2 = getNodePos(conn.to);
      const cp = getControlPoint(
        { ...n1, x: n1.x * vw, y: n1.y * vh } as any,
        { ...n2, x: n2.x * vw, y: n2.y * vh } as any,
        1, 1
      );
      const cpScreen = worldToScreen(cp.cx, cp.cy);

      const isHovered = hovConn === conn.id || hovNode === conn.from || hovNode === conn.to;
      const isTrail = trailConnIds.has(conn.id);
      const style = CONN_STYLES[conn.kind] ?? CONN_STYLES.api;

      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.quadraticCurveTo(cpScreen.x, cpScreen.y, p2.x, p2.y);

      if (isTrail && trailData) {
        ctx.strokeStyle = trailData.color;
        ctx.lineWidth = 3 * zoom;
        ctx.globalAlpha = 0.6 + Math.sin(t * 3) * 0.2;
        ctx.setLineDash([]);
        ctx.stroke();
        // Glow
        ctx.strokeStyle = trailData.color;
        ctx.lineWidth = 8 * zoom;
        ctx.globalAlpha = 0.12 + Math.sin(t * 3) * 0.06;
        ctx.stroke();
        ctx.globalAlpha = 1;
      } else if (isHovered) {
        ctx.strokeStyle = PAL.accentGlow;
        ctx.lineWidth = 4 * zoom;
        ctx.globalAlpha = 0.5;
        ctx.setLineDash([]);
        ctx.stroke();
        ctx.strokeStyle = PAL.accent;
        ctx.lineWidth = 1.5 * zoom;
        ctx.globalAlpha = 0.8;
        ctx.stroke();
        ctx.globalAlpha = 1;
      } else {
        ctx.setLineDash(style.dash.map(d => d * zoom));
        ctx.strokeStyle = style.color;
        ctx.lineWidth = (style.width ?? 1) * zoom;
        ctx.globalAlpha = activeTrail ? 0.15 : (isDark ? 0.5 : 0.65);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
      ctx.setLineDash([]);
    }

    // ── Pheromone trails ──
    const pheromones = pheromoneRef.current;
    for (let i = pheromones.length - 1; i >= 0; i--) {
      const p = pheromones[i];
      p.opacity -= 0.006;
      if (p.opacity <= 0) { pheromones.splice(i, 1); continue; }
      const sp = worldToScreen(p.x, p.y);
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, p.size * zoom, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(16,85%,56%,${p.opacity * 0.35})`;
      ctx.fill();
    }

    // ── Ants ──
    const ants = antsRef.current;
    for (let i = ants.length - 1; i >= 0; i--) {
      const ant = ants[i];
      ant.progress += ant.speed;
      if (ant.progress >= 1) { ants.splice(i, 1); continue; }

      const conn = conns[ant.connectionIdx % conns.length];
      if (!conn) { ants.splice(i, 1); continue; }

      const n1 = NODES.find(n => n.id === conn.from);
      const n2 = NODES.find(n => n.id === conn.to);
      if (!n1 || !n2) continue;

      const w1x = n1.x * vw, w1y = n1.y * vh;
      const w2x = n2.x * vw, w2y = n2.y * vh;
      const cp = getControlPoint({ ...n1, x: w1x, y: w1y } as any, { ...n2, x: w2x, y: w2y } as any, 1, 1);
      const prog = ant.reverse ? 1 - ant.progress : ant.progress;
      const wp = quadBezier(w1x, w1y, cp.cx, cp.cy, w2x, w2y, prog);
      const sp = worldToScreen(wp.x, wp.y);

      // Pheromone deposit
      if (pheromones.length < MAX_PHEROMONES && Math.random() > 0.6) {
        pheromones.push({ x: wp.x, y: wp.y, opacity: 0.8, size: ant.size * 1.5 });
      }

      // Ant glow
      const glowGrad = ctx.createRadialGradient(sp.x, sp.y, 0, sp.x, sp.y, ant.size * 5 * zoom);
      glowGrad.addColorStop(0, "hsla(16,85%,56%,0.3)");
      glowGrad.addColorStop(1, "transparent");
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, ant.size * 5 * zoom, 0, Math.PI * 2);
      ctx.fillStyle = glowGrad;
      ctx.fill();

      // Ant body (abstract: 3 segments)
      const sz = ant.size * zoom;
      ctx.fillStyle = PAL.accent;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, sz, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(sp.x - sz * 1.3, sp.y, sz * 0.7, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(sp.x + sz * 1.3, sp.y, sz * 0.65, 0, Math.PI * 2);
      ctx.fill();
    }

    // ── Nodes ──
    for (const node of nodes) {
      const sp = getNodePos(node.id);
      const sz = getNodeSize(node);
      const isHov = hovNode === node.id;
      const isTrail = trailNodeIds.has(node.id);
      const dimmed = activeTrail && !isTrail && !isHov;
      const colors = KIND_COLORS[node.kind] ?? KIND_COLORS.service;
      const pulse = Math.sin(t * 1.8 + node.x * 10 + node.y * 7) * 0.08 + 0.92;

      const nw = node.kind === "event-bus" ? sz * 1.1 : sz * 1.6;
      const nh = sz * 1.0;

      ctx.save();
      if (dimmed) ctx.globalAlpha = 0.25;

      // Outer glow
      if (isHov || isTrail) {
        const glowR = Math.max(nw, nh) * 1.8 * pulse;
        const glowGrad = ctx.createRadialGradient(sp.x, sp.y, sz * 0.3, sp.x, sp.y, glowR);
        const glowColor = isTrail && trailData ? trailData.color : PAL.accent;
        glowGrad.addColorStop(0, glowColor.replace(")", ",0.20)").replace("hsl", "hsla"));
        glowGrad.addColorStop(1, "transparent");
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, glowR, 0, Math.PI * 2);
        ctx.fillStyle = glowGrad;
        ctx.fill();
      }

      // Shape with shadow for light mode
      drawNodeShape(ctx, node.kind, sp.x, sp.y, nw, nh);
      ctx.save();
      ctx.shadowColor = "rgba(0,0,0,0.08)";
      ctx.shadowBlur = 8 * zoom;
      ctx.shadowOffsetY = 2 * zoom;
      ctx.fillStyle = isHov ? PAL.nodeBodyHov : colors.fill;
      ctx.fill();
      ctx.restore();
      // Re-draw shape path for stroke (shadow was applied to fill only)
      drawNodeShape(ctx, node.kind, sp.x, sp.y, nw, nh);
      ctx.strokeStyle = isTrail && trailData ? trailData.color : (isHov ? PAL.accent : colors.border);
      ctx.lineWidth = isHov || isTrail ? 1.8 : 1;
      ctx.stroke();

      // Label (clipped to node bounds)
      const fontSize = Math.max(7, (mobile ? 7 : 9) * zoom);
      ctx.font = `500 ${fontSize}px "Space Grotesk", system-ui, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = isHov ? PAL.text : PAL.textDim;
      const maxTextW = nw - 8 * zoom;
      let displayLabel = node.label;
      if (ctx.measureText(displayLabel).width > maxTextW) {
        while (displayLabel.length > 1 && ctx.measureText(displayLabel + "…").width > maxTextW) {
          displayLabel = displayLabel.slice(0, -1);
        }
        displayLabel += "…";
      }
      ctx.fillText(displayLabel, sp.x, sp.y);

      // Kind icon indicator (tiny dot)
      const kindDotColor = node.kind === "microfrontend" ? PAL.teal : node.kind === "database" ? PAL.blue : node.kind === "event-bus" ? PAL.accent : PAL.textMuted;
      ctx.beginPath();
      ctx.arc(sp.x + nw / 2 - 4, sp.y - nh / 2 + 4, 2.5 * zoom, 0, Math.PI * 2);
      ctx.fillStyle = kindDotColor;
      ctx.fill();

      ctx.restore();
    }

    // ── Vignette edges ──
    const vignetteT = ctx.createLinearGradient(0, 0, 0, 40);
    vignetteT.addColorStop(0, PAL.vignetteColor);
    vignetteT.addColorStop(1, "transparent");
    ctx.fillStyle = vignetteT;
    ctx.fillRect(0, 0, w, 40);

    const vignetteB = ctx.createLinearGradient(0, h - 50, 0, h);
    vignetteB.addColorStop(0, "transparent");
    vignetteB.addColorStop(1, PAL.vignetteColor);
    ctx.fillStyle = vignetteB;
    ctx.fillRect(0, h - 50, w, 50);
  }, [visibleNodes, visibleConns, worldToScreen, activeTrail, trailConnIds, trailNodeIds, trailData, isMobile, PAL, KIND_COLORS, CONN_STYLES]);

  // ── Hit testing ──
  const hitTest = useCallback((sx: number, sy: number) => {
    const { w, h } = sizeRef.current;
    const vw = w, vh = h;
    const wp = screenToWorld(sx, sy);
    const mobile = w < MOBILE_BREAKPOINT;

    // Nodes
    for (const node of visibleNodes) {
      const nx = node.x * vw, ny = node.y * vh;
      const sz = (mobile ? 28 : 38) * (node.size ?? 1);
      const nw = node.kind === "event-bus" ? sz * 1.1 : sz * 1.6;
      const nh = sz;
      if (Math.abs(wp.x - nx) < nw / 2 + 8 && Math.abs(wp.y - ny) < nh / 2 + 8) {
        return { type: "node" as const, id: node.id, node };
      }
    }

    // Connections
    for (const conn of visibleConns) {
      const n1 = NODES.find(n => n.id === conn.from);
      const n2 = NODES.find(n => n.id === conn.to);
      if (!n1 || !n2) continue;
      const cp = getControlPoint(
        { ...n1, x: n1.x * vw, y: n1.y * vh } as any,
        { ...n2, x: n2.x * vw, y: n2.y * vh } as any, 1, 1
      );
      const d = distToQuadBezier(wp.x, wp.y, n1.x * vw, n1.y * vh, cp.cx, cp.cy, n2.x * vw, n2.y * vh);
      if (d < 14) return { type: "connection" as const, id: conn.id, conn };
    }

    return null;
  }, [visibleNodes, visibleConns, screenToWorld]);

  // ── Event handlers ──
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    resize();
    window.addEventListener("resize", resize);

    // Mouse move
    let mouseDown = false;
    let dragStartX = 0, dragStartY = 0;
    let isDragging = false;

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;

      // Detect drag start
      if (mouseDown && !isDragging) {
        if (Math.abs(e.clientX - dragStartX) > 3 || Math.abs(e.clientY - dragStartY) > 3) {
          isDragging = true;
          dragRef.current = { dragging: true, lastX: e.clientX, lastY: e.clientY };
        }
      }

      // Drag
      if (isDragging) {
        const dx = e.clientX - dragRef.current.lastX;
        const dy = e.clientY - dragRef.current.lastY;
        camRef.current.x -= dx / camRef.current.zoom;
        camRef.current.y -= dy / camRef.current.zoom;
        dragRef.current.lastX = e.clientX;
        dragRef.current.lastY = e.clientY;
        canvas.style.cursor = "grabbing";
        return;
      }

      const hit = hitTest(mx, my);
      if (hit?.type === "node") {
        hoveredNodeRef.current = hit.id;
        hoveredConnRef.current = null;
        canvas.style.cursor = "pointer";
        const trails = getNodeTrails(hit.id);
        const trailNames = trails.length > 0 ? `\n🔗 ${trails.map(t => t.name).join(", ")}` : "";
        setTooltip({
          visible: true,
          x: mx,
          y: my - 16,
          text: hit.node.label,
          subtext: hit.node.description
            ? `${hit.node.kind} · ${hit.node.owner ?? ""}${trailNames}\n${hit.node.description}`
            : `${hit.node.kind} · ${hit.node.owner ?? ""}${trailNames}`,
        });
      } else if (hit?.type === "connection") {
        hoveredConnRef.current = hit.id;
        hoveredNodeRef.current = null;
        canvas.style.cursor = "pointer";
        setTooltip({
          visible: true,
          x: mx,
          y: my - 16,
          text: hit.conn.label,
          subtext: hit.conn.kind,
        });
      } else {
        hoveredNodeRef.current = null;
        hoveredConnRef.current = null;
        canvas.style.cursor = "grab";
        setTooltip(prev => prev.visible ? { ...prev, visible: false } : prev);
      }
    };

    const onClick = (e: MouseEvent) => {
      if (isDragging) return;
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const hit = hitTest(mx, my);
      if (hit?.type === "node") {
        setSelectedNode(hit.node);
      } else {
        setSelectedNode(null);
      }
    };

    const onDown = (e: MouseEvent) => {
      mouseDown = true;
      isDragging = false;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
    };
    const onUp = () => {
      mouseDown = false;
      isDragging = false;
      dragRef.current.dragging = false;
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        const rect = canvas.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;
        const cam = camRef.current;
        const zoomDelta = -e.deltaY * 0.01;
        const newZoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, cam.zoom * (1 + zoomDelta)));
        const wx = (mx - sizeRef.current.w / 2) / cam.zoom + cam.x;
        const wy = (my - sizeRef.current.h / 2) / cam.zoom + cam.y;
        cam.zoom = newZoom;
        cam.x = wx - (mx - sizeRef.current.w / 2) / newZoom;
        cam.y = wy - (my - sizeRef.current.h / 2) / newZoom;
      }
    };

    const onLeave = () => {
      hoveredNodeRef.current = null;
      hoveredConnRef.current = null;
      dragRef.current.dragging = false;
      setTooltip(prev => prev.visible ? { ...prev, visible: false } : prev);
    };

    // Touch events for mobile
    let lastTouchDist = 0;
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        dragRef.current = { dragging: true, lastX: e.touches[0].clientX, lastY: e.touches[0].clientY };
      } else if (e.touches.length === 2) {
        lastTouchDist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
      }
    };
    const onTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      if (e.touches.length === 1 && dragRef.current.dragging) {
        const dx = e.touches[0].clientX - dragRef.current.lastX;
        const dy = e.touches[0].clientY - dragRef.current.lastY;
        camRef.current.x -= dx / camRef.current.zoom;
        camRef.current.y -= dy / camRef.current.zoom;
        dragRef.current.lastX = e.touches[0].clientX;
        dragRef.current.lastY = e.touches[0].clientY;
      } else if (e.touches.length === 2) {
        const dist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        if (lastTouchDist > 0) {
          const scale = dist / lastTouchDist;
          camRef.current.zoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, camRef.current.zoom * scale));
        }
        lastTouchDist = dist;
      }
    };
    const onTouchEnd = () => { dragRef.current.dragging = false; lastTouchDist = 0; };

    canvas.addEventListener("mousemove", onMove);
    canvas.addEventListener("mousedown", onDown);
    canvas.addEventListener("mouseup", onUp);
    canvas.addEventListener("click", onClick);
    canvas.addEventListener("mouseleave", onLeave);
    canvas.addEventListener("wheel", onWheel, { passive: false });
    canvas.addEventListener("touchstart", onTouchStart, { passive: true });
    canvas.addEventListener("touchmove", onTouchMove, { passive: false });
    canvas.addEventListener("touchend", onTouchEnd);

    // Ant spawning
    for (let i = 0; i < 12; i++) spawnAnt();
    const spawnTimer = setInterval(() => spawnAnt(), 500);

    // Animation loop
    const loop = () => {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      timeRef.current += 0.016;
      draw(ctx, timeRef.current);
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animRef.current);
      clearInterval(spawnTimer);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("mousedown", onDown);
      canvas.removeEventListener("mouseup", onUp);
      canvas.removeEventListener("click", onClick);
      canvas.removeEventListener("mouseleave", onLeave);
      canvas.removeEventListener("wheel", onWheel);
      canvas.removeEventListener("touchstart", onTouchStart);
      canvas.removeEventListener("touchmove", onTouchMove);
      canvas.removeEventListener("touchend", onTouchEnd);
    };
  }, [resize, draw, hitTest, spawnAnt, getNodeTrails]);

  // ── Zoom controls ──
  const zoomIn = () => {
    camRef.current.zoom = Math.min(MAX_ZOOM, camRef.current.zoom * 1.3);
  };
  const zoomOut = () => {
    camRef.current.zoom = Math.max(MIN_ZOOM, camRef.current.zoom / 1.3);
  };
  const resetView = () => {
    const { w, h } = sizeRef.current;
    centerCamera(w, h);
  };

  const LAYER_OPTIONS: { key: LayerType; label: string }[] = [
    { key: "architecture", label: "Architecture" },
    { key: "api", label: "API" },
    { key: "events", label: "Events" },
    { key: "ownership", label: "Ownership" },
  ];

  return (
    <div ref={containerRef} className="relative w-full rounded-xl overflow-hidden border border-border neon-glow-accent" style={{ height: "min(600px, 60vw)" }}>
      <canvas ref={canvasRef} className="block w-full h-full" style={{ touchAction: "none" }} />

      {/* Tooltip */}
      {tooltip.visible && (
        <div
          className="absolute pointer-events-none z-30 px-3 py-2 rounded-lg border border-border bg-card/95 backdrop-blur-sm shadow-lg transition-opacity duration-150 max-w-[280px]"
          style={{ left: tooltip.x, top: tooltip.y, transform: "translate(-50%, -100%)" }}
        >
          <p className="text-xs font-semibold text-foreground whitespace-nowrap">{tooltip.text}</p>
          {tooltip.subtext && tooltip.subtext.split("\n").map((line, i) => (
            <p key={i} className={`text-[10px] text-muted-foreground mt-0.5 ${i === 0 ? "whitespace-nowrap" : "whitespace-normal leading-tight opacity-80"}`}>{line}</p>
          ))}
        </div>
      )}

      {/* Node detail panel */}
      {selectedNode && (
        <div className="absolute top-3 left-3 z-40 w-72 max-h-[85%] overflow-y-auto rounded-xl border border-border bg-card/95 backdrop-blur-md shadow-2xl animate-in slide-in-from-left-2 fade-in-0 duration-200">
          <div className="sticky top-0 bg-card/95 backdrop-blur-md px-4 py-3 border-b border-border flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-foreground">{selectedNode.label}</h3>
              <p className="text-[10px] text-muted-foreground mt-0.5">
                {selectedNode.kind} · {selectedNode.owner}
              </p>
            </div>
            <button
              onClick={() => setSelectedNode(null)}
              className="w-6 h-6 rounded-md flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {selectedNode.description && (
            <div className="px-4 py-3 border-b border-border/50">
              <p className="text-[11px] text-muted-foreground leading-relaxed">{selectedNode.description}</p>
            </div>
          )}

          {/* Connections */}
          {(() => {
            const inbound = CONNECTIONS.filter(c => c.to === selectedNode.id);
            const outbound = CONNECTIONS.filter(c => c.from === selectedNode.id);
            return (inbound.length > 0 || outbound.length > 0) ? (
              <div className="px-4 py-3 border-b border-border/50">
                <p className="text-[10px] font-semibold text-foreground uppercase tracking-wider mb-2">Connections</p>
                {outbound.length > 0 && (
                  <div className="mb-2">
                    <p className="text-[10px] text-muted-foreground mb-1">Outbound ({outbound.length})</p>
                    {outbound.map(c => {
                      const target = NODES.find(n => n.id === c.to);
                      return (
                        <div key={c.id} className="flex items-center gap-1.5 py-0.5">
                          <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{
                            background: c.kind === "api" ? PAL.accent : c.kind === "event" ? PAL.teal : PAL.blue
                          }} />
                          <span className="text-[10px] text-foreground/80 truncate">{c.label}</span>
                          <span className="text-[9px] text-muted-foreground ml-auto shrink-0">→ {target?.label}</span>
                        </div>
                      );
                    })}
                  </div>
                )}
                {inbound.length > 0 && (
                  <div>
                    <p className="text-[10px] text-muted-foreground mb-1">Inbound ({inbound.length})</p>
                    {inbound.map(c => {
                      const source = NODES.find(n => n.id === c.from);
                      return (
                        <div key={c.id} className="flex items-center gap-1.5 py-0.5">
                          <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{
                            background: c.kind === "api" ? PAL.accent : c.kind === "event" ? PAL.teal : PAL.blue
                          }} />
                          <span className="text-[10px] text-foreground/80 truncate">{c.label}</span>
                          <span className="text-[9px] text-muted-foreground ml-auto shrink-0">← {source?.label}</span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : null;
          })()}

          {/* Feature Trails */}
          {(() => {
            const trails = getNodeTrails(selectedNode.id);
            return trails.length > 0 ? (
              <div className="px-4 py-3">
                <p className="text-[10px] font-semibold text-foreground uppercase tracking-wider mb-2">Feature Trails</p>
                {trails.map(trail => (
                  <button
                    key={trail.id}
                    onClick={() => { setActiveTrail(trail.id === activeTrail ? null : trail.id); }}
                    className={`w-full text-left flex items-center gap-2 py-1.5 px-2 rounded-md text-[11px] transition-colors mb-1 ${
                      activeTrail === trail.id
                        ? "bg-accent/10 text-accent font-semibold"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                    }`}
                  >
                    <span className="w-2 h-2 rounded-full shrink-0" style={{ background: trail.color }} />
                    <span>{trail.name}</span>
                    <span className="text-[9px] ml-auto opacity-60">{trail.path.length} nodes</span>
                  </button>
                ))}
              </div>
            ) : null;
          })()}
        </div>
      )}

      {/* Map controls */}
      <div className="absolute top-3 right-3 flex flex-col gap-1.5 z-20">
        <button onClick={zoomIn} className="w-8 h-8 rounded-md bg-card/80 backdrop-blur-sm border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-card transition-colors" aria-label="Zoom in">
          <ZoomIn className="w-3.5 h-3.5" />
        </button>
        <button onClick={zoomOut} className="w-8 h-8 rounded-md bg-card/80 backdrop-blur-sm border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-card transition-colors" aria-label="Zoom out">
          <ZoomOut className="w-3.5 h-3.5" />
        </button>
        <button onClick={resetView} className="w-8 h-8 rounded-md bg-card/80 backdrop-blur-sm border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-card transition-colors" aria-label="Reset view">
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Layer toggle */}
      <div className="absolute top-3 left-3 z-20 flex gap-1.5">
        <div className="relative">
          <button
            onClick={() => { setShowLayerMenu(!showLayerMenu); setShowTrailMenu(false); }}
            className="h-8 px-3 rounded-md bg-card/80 backdrop-blur-sm border border-border flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground hover:text-foreground hover:bg-card transition-colors"
          >
            <Layers className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{LAYER_OPTIONS.find(l => l.key === activeLayer)?.label}</span>
          </button>
          {showLayerMenu && (
            <div className="absolute top-full left-0 mt-1 py-1 rounded-lg bg-card/95 backdrop-blur-sm border border-border shadow-xl min-w-[140px]">
              {LAYER_OPTIONS.map(opt => (
                <button
                  key={opt.key}
                  onClick={() => { setActiveLayer(opt.key); setShowLayerMenu(false); }}
                  className={`w-full text-left px-3 py-1.5 text-[11px] transition-colors ${
                    activeLayer === opt.key ? "text-accent font-semibold bg-accent/5" : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="relative">
          <button
            onClick={() => { setShowTrailMenu(!showTrailMenu); setShowLayerMenu(false); }}
            className={`h-8 px-3 rounded-md backdrop-blur-sm border flex items-center gap-1.5 text-[11px] font-medium transition-colors ${
              !activeTrail ? "bg-card/80 border-border text-muted-foreground hover:text-foreground hover:bg-card" : ""
            }`}
            style={trailData?.color ? {
              borderColor: trailData.color.replace(/\)$/, ", 0.35)").replace(/^hsl\(/, "hsla("),
              backgroundColor: trailData.color.replace(/\)$/, ", 0.12)").replace(/^hsl\(/, "hsla("),
            } : undefined}
          >
            <Route className="w-3.5 h-3.5 shrink-0" style={trailData?.color ? { color: trailData.color } : undefined} />
            <span className="hidden sm:inline" style={trailData?.color ? { color: trailData.color } : undefined}>Trails</span>
          </button>
          {showTrailMenu && (
            <div className="absolute top-full left-0 mt-1 py-1 rounded-lg bg-card/95 backdrop-blur-sm border border-border shadow-xl min-w-[160px]">
              <button
                onClick={() => { setActiveTrail(null); setShowTrailMenu(false); }}
                className={`w-full text-left px-3 py-1.5 text-[11px] transition-colors ${
                  !activeTrail ? "text-foreground font-semibold" : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                }`}
              >
                All connections
              </button>
              {FEATURE_TRAILS.map(trail => (
                <button
                  key={trail.id}
                  onClick={() => { setActiveTrail(trail.id); setShowTrailMenu(false); }}
                  className={`w-full text-left px-3 py-1.5 text-[11px] flex items-center gap-2 transition-colors ${
                    activeTrail === trail.id ? "font-semibold" : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                  }`}
                >
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ background: trail.color }} />
                  {trail.name}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Legend */}
      <div className="absolute bottom-3 right-3 z-20 hidden sm:flex items-center gap-3 px-3 py-1.5 rounded-md bg-card/60 backdrop-blur-sm border border-border/50 text-[10px] text-muted-foreground">
        <span className="flex items-center gap-1"><span className="w-3 h-2 rounded-sm border" style={{ borderColor: "hsla(175,65%,48%,0.5)" }} /> MFE</span>
        <span className="flex items-center gap-1"><span className="w-3 h-2 rounded-sm border" style={{ borderColor: PAL.borderLt }} /> Service</span>
        <span className="flex items-center gap-1"><span className="w-3 h-2 rounded-full border" style={{ borderColor: "hsla(220,80%,62%,0.5)" }} /> Database</span>
        <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rotate-45 border" style={{ borderColor: "hsla(16,85%,56%,0.5)" }} /> Event Bus</span>
      </div>

      {/* Ambient glow */}
      <div className="absolute -inset-4 -z-10 bg-accent/6 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute -inset-8 -z-20 bg-accent/3 blur-[80px] rounded-full pointer-events-none" />
    </div>
  );
};

export default AntColonyHero;
