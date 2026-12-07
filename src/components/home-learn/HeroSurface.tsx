"use client";

import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react";

/* Graph-paper grid: minor lines every 24px, major lines every 120px. */
const grid = (minor: string, major: string): CSSProperties => ({
  backgroundImage: [
    `linear-gradient(${major} 1px, transparent 1px)`,
    `linear-gradient(90deg, ${major} 1px, transparent 1px)`,
    `linear-gradient(${minor} 1px, transparent 1px)`,
    `linear-gradient(90deg, ${minor} 1px, transparent 1px)`,
  ].join(","),
  backgroundSize: "120px 120px, 120px 120px, 24px 24px, 24px 24px",
  backgroundPosition: "-1px -1px",
});

const SPOT = "radial-gradient(260px circle at var(--mx) var(--my), #000 0%, transparent 75%)";
const FADE = "linear-gradient(105deg, rgba(0,0,0,.25) 0%, rgba(0,0,0,.6) 45%, #000 100%)";

const CURVE_FADE = "linear-gradient(90deg, transparent 0%, rgba(0,0,0,.35) 25%, #000 55%)";

const SYMBOLS = [
  { s: "π", x: "62%", y: "18%", size: 34, d: 0 },
  { s: "Σ", x: "88%", y: "14%", size: 30, d: 1.2 },
  { s: "√x", x: "74%", y: "72%", size: 26, d: 2.1 },
  { s: "∫", x: "93%", y: "58%", size: 40, d: 0.6 },
  { s: "Δ", x: "56%", y: "82%", size: 24, d: 1.7 },
  { s: "θ", x: "81%", y: "38%", size: 26, d: 2.6 },
];

/** Home hero wrapper: graph-paper backdrop, plotted curves and a spotlight that follows the cursor. */
export default function HeroSurface({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const frame = useRef(0);

  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType === "touch") return;
    const el = ref.current;
    if (!el) return;
    const { clientX, clientY } = e;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      const x = clientX - r.left;
      const y = clientY - r.top;
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
      el.style.setProperty("--px", `${(x / r.width - 0.5).toFixed(3)}`);
      el.style.setProperty("--py", `${(y / r.height - 0.5).toFixed(3)}`);
      el.dataset.active = "true";
    });
  };

  const onLeave = () => {
    cancelAnimationFrame(frame.current);
    const el = ref.current;
    if (!el) return;
    delete el.dataset.active;
    el.style.setProperty("--px", "0");
    el.style.setProperty("--py", "0");
  };

  return (
    <header
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="hero-surface group relative isolate overflow-hidden border-b border-line bg-surface-alt"
      style={{ "--mx": "70%", "--my": "40%", "--px": "0", "--py": "0" } as CSSProperties}
    >
      {/* Base graph paper, fading in toward the right */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ ...grid("rgba(43,108,176,.06)", "rgba(43,108,176,.10)"), maskImage: FADE, WebkitMaskImage: FADE }}
      />

      {/* Soft glow under the cursor */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-data-[active]:opacity-100"
        style={{ background: "radial-gradient(420px circle at var(--mx) var(--my), rgba(43,108,176,.12), transparent 70%)" }}
      />

      {/* Brighter grid revealed by the cursor */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-data-[active]:opacity-100"
        style={{ ...grid("rgba(43,108,176,.22)", "rgba(43,108,176,.38)"), maskImage: SPOT, WebkitMaskImage: SPOT }}
      />

      {/* Plotted curves and symbols, drifting slightly against the cursor */}
      <div
        aria-hidden
        className="hero-parallax pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-[58%] md:block"
        style={{ maskImage: CURVE_FADE, WebkitMaskImage: CURVE_FADE }}
      >
        <svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <defs>
            <linearGradient id="hero-stroke" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#2b6cb0" stopOpacity="0" />
              <stop offset=".35" stopColor="#2b6cb0" stopOpacity=".55" />
              <stop offset="1" stopColor="#2b6cb0" stopOpacity=".85" />
            </linearGradient>
          </defs>
          {/* axes */}
          <path d="M40 220 H590 M300 20 V390" stroke="#2b6cb0" strokeOpacity=".22" strokeWidth="1.5" fill="none" />
          {/* sine wave */}
          <path
            className="hero-draw"
            d="M0 220 C 50 140, 100 140, 150 220 S 250 300, 300 220 S 400 140, 450 220 S 550 300, 600 220"
            stroke="url(#hero-stroke)"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />
          {/* parabola */}
          <path
            className="hero-draw hero-draw-late"
            d="M170 30 Q 300 420 430 30"
            stroke="#2a4365"
            strokeOpacity=".35"
            strokeWidth="2"
            strokeDasharray="6 7"
            fill="none"
          />
          {/* sample points */}
          {[
            [150, 220],
            [300, 220],
            [450, 220],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="4.5" fill="#fff" stroke="#2b6cb0" strokeWidth="2" strokeOpacity=".7" />
          ))}
        </svg>
      </div>

      <div aria-hidden className="hero-parallax-deep pointer-events-none absolute inset-0 -z-10 hidden md:block">
        {SYMBOLS.map((m) => (
          <span
            key={m.s}
            className="hero-float absolute select-none font-serif italic text-accent/25"
            style={{ left: m.x, top: m.y, fontSize: m.size, animationDelay: `${m.d}s` }}
          >
            {m.s}
          </span>
        ))}
      </div>

      {children}
    </header>
  );
}
