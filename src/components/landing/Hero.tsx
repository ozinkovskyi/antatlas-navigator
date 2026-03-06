import { useState } from "react";
import { Button } from "@/components/ui/button";
import AntConstellation from "./AntConstellation";
import ThemeToggle from "./ThemeToggle";
import ScrollIndicator from "./ScrollIndicator";

const SUBTITLE_TEXT = "The map your codebase deserves.";

const Hero = () => {
  const [hovered, setHovered] = useState(false);

  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden">
      <AntConstellation />
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-16 w-[420px] h-[420px] rounded-full bg-accent/[0.07] blur-[120px]" />
        <div className="absolute -right-32 top-24 w-[360px] h-[360px] rounded-full bg-[hsl(175_65%_45%/0.05)] blur-[120px]" />
      </div>
      <div className="container-wide relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Ant logo with hover interaction */}
          <div
            className="flex justify-center mb-8 animate-fade-in-up cursor-pointer"
            style={{ animationDelay: "0s" }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
          >
            <div
              className="relative w-[72px] h-[72px] md:w-[96px] md:h-[96px] animate-ant-float transition-transform duration-500 ease-out"
              style={{
                transform: hovered ? "scale(1.25)" : "scale(1)",
              }}
            >
              <div
                className="absolute inset-0 rounded-full blur-lg transition-all duration-500 ease-out"
                style={{
                  background: hovered
                    ? "radial-gradient(circle, hsl(16 85% 56% / 0.35) 0%, hsl(16 85% 56% / 0.12) 50%, transparent 70%)"
                    : "hsl(16 85% 56% / 0.06)",
                  transform: hovered ? "scale(2.5)" : "scale(1.25)",
                }}
              />
              <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg"
                className="relative w-full h-full transition-all duration-500"
                style={{
                  filter: hovered
                    ? "drop-shadow(0 0 32px hsl(16 85% 56% / 0.7)) drop-shadow(0 0 64px hsl(16 85% 56% / 0.4))"
                    : "drop-shadow(0 0 24px hsl(16 85% 56% / 0.5))",
                }}
              >
                <ellipse cx="60" cy="88" rx="15" ry="13" fill="url(#ant-icon-grad)" />
                <ellipse cx="60" cy="64" rx="11" ry="10" fill="url(#ant-icon-grad)" />
                <ellipse cx="60" cy="44" rx="13" ry="12" fill="url(#ant-icon-grad)" />
                <path d="M49 60 Q34 52 24 46" stroke="hsl(16 85% 56%)" strokeWidth="2.5" strokeLinecap="round">
                  <animateTransform attributeName="transform" type="rotate" values="0 49 60;-4 49 60;0 49 60;4 49 60;0 49 60" dur="3s" repeatCount="indefinite" />
                </path>
                <path d="M49 66 Q31 66 20 60" stroke="hsl(16 85% 56%)" strokeWidth="2.5" strokeLinecap="round">
                  <animateTransform attributeName="transform" type="rotate" values="0 49 66;3 49 66;0 49 66;-3 49 66;0 49 66" dur="2.8s" repeatCount="indefinite" />
                </path>
                <path d="M49 74 Q34 80 26 88" stroke="hsl(16 85% 56%)" strokeWidth="2.5" strokeLinecap="round">
                  <animateTransform attributeName="transform" type="rotate" values="0 49 74;-3 49 74;0 49 74;3 49 74;0 49 74" dur="3.2s" repeatCount="indefinite" />
                </path>
                <path d="M71 60 Q86 52 96 46" stroke="hsl(16 85% 56%)" strokeWidth="2.5" strokeLinecap="round">
                  <animateTransform attributeName="transform" type="rotate" values="0 71 60;4 71 60;0 71 60;-4 71 60;0 71 60" dur="3s" repeatCount="indefinite" />
                </path>
                <path d="M71 66 Q89 66 100 60" stroke="hsl(16 85% 56%)" strokeWidth="2.5" strokeLinecap="round">
                  <animateTransform attributeName="transform" type="rotate" values="0 71 66;-3 71 66;0 71 66;3 71 66;0 71 66" dur="2.8s" repeatCount="indefinite" />
                </path>
                <path d="M71 74 Q86 80 94 88" stroke="hsl(16 85% 56%)" strokeWidth="2.5" strokeLinecap="round">
                  <animateTransform attributeName="transform" type="rotate" values="0 71 74;3 71 74;0 71 74;-3 71 74;0 71 74" dur="3.2s" repeatCount="indefinite" />
                </path>
                <g>
                  <animateTransform attributeName="transform" type="rotate" values="0 52 36;-8 52 36;0 52 36;5 52 36;0 52 36" dur="4s" repeatCount="indefinite" />
                  <path d="M52 36 Q40 18 30 10" stroke="hsl(16 85% 56%)" strokeWidth="2.5" strokeLinecap="round" />
                  <circle cx="30" cy="10" r="3.5" fill="hsl(16 85% 56%)" />
                </g>
                <g>
                  <animateTransform attributeName="transform" type="rotate" values="0 68 36;8 68 36;0 68 36;-5 68 36;0 68 36" dur="4s" repeatCount="indefinite" />
                  <path d="M68 36 Q80 18 90 10" stroke="hsl(16 85% 56%)" strokeWidth="2.5" strokeLinecap="round" />
                  <circle cx="90" cy="10" r="3.5" fill="hsl(16 85% 56%)" />
                </g>
                <circle cx="52" cy="41" r="5" fill="hsl(222 30% 6%)" />
                <circle cx="68" cy="41" r="5" fill="hsl(222 30% 6%)" />
                <circle cx="53" cy="40" r="2" fill="hsl(175 65% 45%)" />
                <circle cx="69" cy="40" r="2" fill="hsl(175 65% 45%)" />
                <path d="M53 54 Q48 60 44 58" stroke="hsl(16 85% 56%)" strokeWidth="2" strokeLinecap="round" />
                <path d="M67 54 Q72 60 76 58" stroke="hsl(16 85% 56%)" strokeWidth="2" strokeLinecap="round" />
                <defs>
                  <linearGradient id="ant-icon-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="hsl(16 85% 60%)" />
                    <stop offset="100%" stopColor="hsl(16 85% 40%)" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>

          <h1
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-none mb-6 animate-fade-in-up shimmer-text"
            style={{ fontFamily: "'Clash Display', 'Lexend', system-ui, sans-serif", animationDelay: "0.05s" }}
          >
            Ant<span className="text-accent">Atlas</span>
          </h1>

          <p
            className="text-sm md:text-base font-semibold uppercase tracking-[0.2em] mb-6 animate-fade-in-up overflow-hidden"
            style={{ fontFamily: "'Clash Display', 'Lexend', system-ui, sans-serif", animationDelay: "0.15s" }}
          >
            {SUBTITLE_TEXT.split("").map((char, i) => (
              <span
                key={i}
                className="inline-block transition-all duration-300"
                style={{
                  color: hovered
                    ? `hsl(${16 + i * 4} 85% 56%)`
                    : "hsl(var(--accent))",
                  transform: hovered
                    ? `translateY(${Math.sin(i * 0.5) * -4}px)`
                    : "translateY(0)",
                  transitionDelay: hovered ? `${i * 20}ms` : "0ms",
                  textShadow: hovered
                    ? "0 0 12px hsl(16 85% 56% / 0.6)"
                    : "none",
                }}
              >
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </p>

          <p
            className="text-base md:text-lg text-muted-foreground max-w-lg mx-auto mb-10 leading-relaxed animate-fade-in-up"
            style={{ animationDelay: "0.25s" }}
          >
            A living, auto-updated map of your architecture and feature flows.
            Synced to Confluence daily — no more stale docs or guesswork.
          </p>

          <div
            className="animate-fade-in-up"
            style={{ animationDelay: "0.35s" }}
          >
            <Button variant="hero-primary" asChild>
              <a href="#pilot">Request Demo</a>
            </Button>
            <p className="text-xs text-muted-foreground/60 mt-3 tracking-wide">
              Free 2-week pilot · No credit card · Read-only access
            </p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-0 right-0 z-50 animate-fade-in" style={{ animationDelay: "0.6s" }}>
        <div className="container-wide flex items-center justify-between">
          <ThemeToggle />
          <ScrollIndicator />
        </div>
      </div>
    </section>
  );
};

export default Hero;
