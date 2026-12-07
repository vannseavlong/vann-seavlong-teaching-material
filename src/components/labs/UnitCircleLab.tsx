"use client";

import { useEffect, useState } from "react";
import { InlineMath } from "@/components/ui/Math";
import { Axes, LabLayout, Readouts, Segmented, Slider, fmt, plotPoints, sx, sy, type Frame } from "./LabKit";

type Unit = "deg" | "rad";

const SIN = "#e53e3e";
const COS = "#2b6cb0";
const POINT = "#805ad5";

const GRAPH: Frame = { xmin: -15, xmax: 375, ymin: -1.5, ymax: 1.5, width: 520, height: 260 };

const rad = (deg: number) => (deg * Math.PI) / 180;
const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

/** 150 -> "\frac{5\pi}{6}", 180 -> "\pi", 0 -> "0" */
export function radiansTex(deg: number): string {
  if (deg === 0) return "0";
  const g = gcd(deg, 180);
  const n = deg / g;
  const d = 180 / g;
  const top = n === 1 ? "\\pi" : `${n}\\pi`;
  return d === 1 ? top : `\\frac{${top}}{${d}}`;
}

const SURDS: [number, string][] = [
  [0, "0"],
  [0.5, "\\frac{1}{2}"],
  [Math.SQRT2 / 2, "\\frac{\\sqrt{2}}{2}"],
  [Math.sqrt(3) / 2, "\\frac{\\sqrt{3}}{2}"],
  [1, "1"],
  [Math.sqrt(3) / 3, "\\frac{\\sqrt{3}}{3}"],
  [Math.sqrt(3), "\\sqrt{3}"],
];

/** Exact value as LaTeX for multiples of 30° and 45°; null otherwise. */
export function exactTex(deg: number, v: number): string | null {
  if (deg % 30 !== 0 && deg % 45 !== 0) return null;
  const hit = SURDS.find(([x]) => Math.abs(Math.abs(v) - x) < 1e-9);
  if (!hit) return null;
  return v < -1e-9 ? `-${hit[1]}` : hit[1];
}

export function trigAt(deg: number) {
  const s = Math.sin(rad(deg));
  const c = Math.cos(rad(deg));
  const tanUndefined = Math.abs(c) < 1e-9;
  return { s: Math.abs(s) < 1e-12 ? 0 : s, c: Math.abs(c) < 1e-12 ? 0 : c, t: tanUndefined ? null : s / c };
}

function quadrant(deg: number): string {
  const d = deg % 360;
  if (d % 90 === 0) return "On an axis";
  if (d < 90) return "1 (all positive)";
  if (d < 180) return "2 (sin positive)";
  if (d < 270) return "3 (tan positive)";
  return "4 (cos positive)";
}

function value(deg: number, v: number | null) {
  if (v === null) return "undefined";
  const exact = exactTex(deg, v);
  return (
    <span>
      {exact && (
        <>
          <InlineMath math={exact} />
          {exact !== "0" && exact !== "1" && exact !== "-1" && <span className="text-ink-faint"> ≈ </span>}
        </>
      )}
      {(!exact || !["0", "1", "-1"].includes(exact)) && fmt(v, 3)}
    </span>
  );
}

function useReducedMotion() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduce(m.matches);
    update();
    m.addEventListener("change", update);
    return () => m.removeEventListener("change", update);
  }, []);
  return reduce;
}

export default function UnitCircleLab() {
  const [deg, setDeg] = useState(30);
  const [unit, setUnit] = useState<Unit>("deg");
  const [playing, setPlaying] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => setDeg((d) => (d + 1) % 361), 40);
    return () => window.clearInterval(id);
  }, [playing]);

  const { s, c, t } = trigAt(deg);
  const angleTex = unit === "deg" ? `${deg}^\\circ` : radiansTex(deg);

  const controls = (
    <>
      <Segmented<Unit>
        label="Angle unit"
        value={unit}
        onChange={setUnit}
        options={[
          { value: "deg", label: "Degrees" },
          { value: "rad", label: "Radians" },
        ]}
      />
      <Slider
        id="uc-angle"
        label={<>Angle θ</>}
        value={deg}
        min={0}
        max={360}
        step={5}
        onChange={(v) => {
          setPlaying(false);
          setDeg(v);
        }}
        format={(v) => (unit === "deg" ? `${v}°` : `${fmt(rad(v), 3)} rad`)}
      />
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Special angles">
        {[30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330].map((a) => (
          <button
            key={a}
            type="button"
            aria-pressed={deg === a}
            onClick={() => {
              setPlaying(false);
              setDeg(a);
            }}
            className={`rounded border px-2 py-0.5 text-xs tabular-nums ${
              deg === a ? "border-accent bg-accent-soft text-accent-strong" : "border-line text-ink-muted hover:border-line-strong"
            }`}
          >
            {a}°
          </button>
        ))}
      </div>
      {!reduce && (
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="rounded-md border border-line px-3 py-1.5 text-sm text-ink hover:border-accent"
        >
          {playing ? "Pause" : "Play: sweep the angle"}
        </button>
      )}
      <Readouts
        rows={[
          { label: "θ", value: <InlineMath math={angleTex} /> },
          { label: "Quadrant", value: quadrant(deg) },
          { label: "sin θ", value: value(deg, s) },
          { label: "cos θ", value: value(deg, c) },
          { label: "tan θ", value: value(deg, t) },
        ]}
      />
    </>
  );

  // Unit circle panel
  const R = 110;
  const C = 150;
  const px = C + R * c;
  const py = C - R * s;
  const arcR = 26;
  const large = deg > 180 ? 1 : 0;
  const arcEnd = { x: C + arcR * c, y: C - arcR * s };

  const circle = (
    <svg viewBox="-50 0 400 300" className="w-full h-auto max-w-[420px] mx-auto" role="img" aria-label={`Unit circle at ${deg} degrees`}>
      <line x1={10} x2={290} y1={C} y2={C} stroke="#a0aec0" />
      <line y1={10} y2={290} x1={C} x2={C} stroke="#a0aec0" />
      <circle cx={C} cy={C} r={R} fill="none" stroke="#cbd5e0" strokeWidth={2} />
      <text x={C + R + 4} y={C - 4} fontSize={11} fill="#718096">1</text>
      <text x={C + 4} y={C - R - 4} fontSize={11} fill="#718096">1</text>
      {deg > 0 && deg < 360 && (
        <path d={`M ${C + arcR} ${C} A ${arcR} ${arcR} 0 ${large} 0 ${arcEnd.x} ${arcEnd.y}`} fill="none" stroke={POINT} strokeWidth={2} />
      )}
      <line x1={C} y1={C} x2={px} y2={py} stroke="#4a5568" strokeWidth={2} />
      <line x1={C} y1={C} x2={px} y2={C} stroke={COS} strokeWidth={5} strokeLinecap="round" />
      <line x1={px} y1={C} x2={px} y2={py} stroke={SIN} strokeWidth={5} strokeLinecap="round" />
      <circle cx={px} cy={py} r={7} fill={POINT} stroke="#fff" strokeWidth={2} />
      <text x={C + (R * c) / 2} y={C + (s >= 0 ? 16 : -8)} textAnchor="middle" fontSize={12} fill={COS} fontWeight={600}>
        cos θ
      </text>
      <text x={px + (c >= 0 ? 8 : -8)} y={C - (R * s) / 2 + 4} textAnchor={c >= 0 ? "start" : "end"} fontSize={12} fill={SIN} fontWeight={600}>
        sin θ
      </text>
      <text x={px + (c >= 0 ? 10 : -10)} y={py + (s >= 0 ? -10 : 18)} textAnchor={c >= 0 ? "start" : "end"} fontSize={11} fill="#2d3748">
        ({fmt(c)}, {fmt(s)})
      </text>
    </svg>
  );

  const xLabels =
    unit === "deg"
      ? [90, 180, 270, 360].map((x) => ({ x, label: `${x}°` }))
      : [
          { x: 90, label: "π/2" },
          { x: 180, label: "π" },
          { x: 270, label: "3π/2" },
          { x: 360, label: "2π" },
        ];

  const graph = (
    <svg viewBox={`0 0 ${GRAPH.width} ${GRAPH.height}`} className="w-full h-auto" role="img" aria-label="Graphs of sine and cosine">
      <Axes f={GRAPH} xStep={30} yStep={0.5} xLabels={xLabels} xName="θ" yName="" />
      <polyline points={plotPoints(GRAPH, (x) => Math.cos(rad(x)))} fill="none" stroke={COS} strokeWidth={2.5} strokeOpacity={0.85} />
      <polyline points={plotPoints(GRAPH, (x) => Math.sin(rad(x)))} fill="none" stroke={SIN} strokeWidth={2.5} strokeOpacity={0.85} />
      <line x1={sx(GRAPH, deg)} x2={sx(GRAPH, deg)} y1={0} y2={GRAPH.height} stroke={POINT} strokeDasharray="5 4" />
      <circle cx={sx(GRAPH, deg)} cy={sy(GRAPH, c)} r={6} fill={COS} stroke="#fff" strokeWidth={2} />
      <circle cx={sx(GRAPH, deg)} cy={sy(GRAPH, s)} r={6} fill={SIN} stroke="#fff" strokeWidth={2} />
      <g fontSize={12} fontWeight={600}>
        <text x={GRAPH.width - 8} y={18} textAnchor="end" fill={SIN}>y = sin θ</text>
        <text x={GRAPH.width - 8} y={34} textAnchor="end" fill={COS}>y = cos θ</text>
      </g>
    </svg>
  );

  const visual = (
    <div className="grid gap-4 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] items-center">
      {circle}
      {graph}
    </div>
  );

  return <LabLayout controls={controls} visual={visual} />;
}
