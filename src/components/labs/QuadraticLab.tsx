"use client";

import { useState } from "react";
import { InlineMath } from "@/components/ui/Math";
import { Axes, LabLayout, Readouts, Segmented, Slider, fmt, plotPoints, sx, sy, type Frame } from "./LabKit";

type Mode = "standard" | "vertex";

const F: Frame = { xmin: -10, xmax: 10, ymin: -10, ymax: 10, width: 520, height: 440 };

/** Pure maths, exported for checking. */
export function quadraticFacts(a: number, b: number, c: number) {
  const h = -b / (2 * a);
  const k = c - (b * b) / (4 * a);
  const disc = b * b - 4 * a * c;
  const eps = 1e-9;
  const roots =
    disc > eps ? [(-b - Math.sqrt(disc)) / (2 * a), (-b + Math.sqrt(disc)) / (2 * a)].sort((p, q) => p - q)
    : Math.abs(disc) <= eps ? [h]
    : [];
  return { h, k, disc, roots };
}

/** "2x^2 - 3x + 1" style LaTeX with clean signs and no 1x. */
function term(coef: number, body: string, first: boolean): string {
  if (Math.abs(coef) < 1e-9) return "";
  const sign = coef < 0 ? "-" : first ? "" : "+";
  const mag = Math.abs(coef);
  const num = body && Math.abs(mag - 1) < 1e-9 ? "" : fmt(mag).replace("−", "");
  return `${first ? sign : ` ${sign} `}${num}${body}`;
}

function standardTex(a: number, b: number, c: number) {
  const s = term(a, "x^2", true) + term(b, "x", false) + term(c, "", false);
  return `y = ${s || "0"}`;
}

function vertexTex(a: number, h: number, k: number) {
  const inner = Math.abs(h) < 1e-9 ? "x" : `x ${h > 0 ? "-" : "+"} ${fmt(Math.abs(h))}`;
  const lead = Math.abs(a - 1) < 1e-9 ? "" : Math.abs(a + 1) < 1e-9 ? "-" : fmt(a).replace("−", "-");
  const tail = Math.abs(k) < 1e-9 ? "" : ` ${k > 0 ? "+" : "-"} ${fmt(Math.abs(k))}`;
  return `y = ${lead}(${inner})^2${tail}`;
}

const skipZero = (prev: number, v: number) => (v === 0 ? (prev > 0 ? -0.25 : 0.25) : v);

export default function QuadraticLab() {
  const [mode, setMode] = useState<Mode>("vertex");
  const [a, setA] = useState(1);
  const [b, setB] = useState(-4);
  const [c, setC] = useState(3);

  const { h, k, disc, roots } = quadraticFacts(a, b, c);

  // Vertex-form sliders keep h and k fixed while a changes; standard-form sliders keep b and c fixed.
  const setVertex = (na: number, nh: number, nk: number) => {
    setA(na);
    setB(-2 * na * nh);
    setC(na * nh * nh + nk);
  };

  const controls = (
    <>
      <Segmented<Mode>
        label="Form of the equation"
        value={mode}
        onChange={setMode}
        options={[
          { value: "vertex", label: "Vertex form" },
          { value: "standard", label: "Standard form" },
        ]}
      />
      <p className="text-sm text-ink-body">
        <InlineMath math={mode === "vertex" ? "y = a(x - h)^2 + k" : "y = ax^2 + bx + c"} />
      </p>
      <Slider
        id="q-a"
        label="a"
        value={a}
        min={-3}
        max={3}
        step={0.25}
        onChange={(v) => {
          const na = skipZero(a, v);
          if (mode === "vertex") setVertex(na, h, k);
          else setA(na);
        }}
      />
      {mode === "vertex" ? (
        <>
          <Slider id="q-h" label="h" value={+h.toFixed(2)} min={-8} max={8} step={0.5} onChange={(v) => setVertex(a, v, k)} />
          <Slider id="q-k" label="k" value={+k.toFixed(2)} min={-8} max={8} step={0.5} onChange={(v) => setVertex(a, h, v)} />
        </>
      ) : (
        <>
          <Slider id="q-b" label="b" value={+b.toFixed(2)} min={-10} max={10} step={0.5} onChange={setB} />
          <Slider id="q-c" label="c" value={+c.toFixed(2)} min={-10} max={10} step={0.5} onChange={setC} />
        </>
      )}
      <Readouts
        rows={[
          { label: "Standard form", value: <InlineMath math={standardTex(a, b, c)} /> },
          { label: "Vertex form", value: <InlineMath math={vertexTex(a, h, k)} /> },
          { label: a > 0 ? "Vertex (minimum)" : "Vertex (maximum)", value: `(${fmt(h)}, ${fmt(k)})` },
          { label: "Axis of symmetry", value: <InlineMath math={`x = ${fmt(h).replace("−", "-")}`} /> },
          { label: "Discriminant b² − 4ac", value: fmt(disc) },
          {
            label: roots.length === 1 ? "Root (repeated)" : "Roots",
            value: roots.length === 0 ? "No real roots" : roots.map((r) => fmt(r)).join(", "),
          },
          { label: "y-intercept", value: `(0, ${fmt(c)})` },
        ]}
      />
    </>
  );

  const vertexIn = h >= F.xmin && h <= F.xmax && k >= F.ymin && k <= F.ymax;
  const yIntIn = c >= F.ymin && c <= F.ymax;

  const visual = (
    <svg viewBox={`0 0 ${F.width} ${F.height}`} className="w-full h-auto" role="img" aria-label={`Graph of ${standardTex(a, b, c)}`}>
      <Axes f={F} />
      <line x1={sx(F, h)} x2={sx(F, h)} y1={0} y2={F.height} stroke="#805ad5" strokeDasharray="6 5" strokeWidth={1.5} />
      <polyline points={plotPoints(F, (x) => a * x * x + b * x + c)} fill="none" stroke="#2b6cb0" strokeWidth={3} strokeLinejoin="round" />
      {roots
        .filter((r) => r >= F.xmin && r <= F.xmax)
        .map((r) => (
          <circle key={r} cx={sx(F, r)} cy={sy(F, 0)} r={6} fill="#e53e3e" stroke="#fff" strokeWidth={2} />
        ))}
      {yIntIn && <circle cx={sx(F, 0)} cy={sy(F, c)} r={6} fill="#38a169" stroke="#fff" strokeWidth={2} />}
      {vertexIn && <circle cx={sx(F, h)} cy={sy(F, k)} r={7} fill="#805ad5" stroke="#fff" strokeWidth={2} />}
      <g fontSize={12} transform={`translate(10 ${F.height - 58})`}>
        <rect width={150} height={52} rx={6} fill="#ffffff" fillOpacity={0.9} stroke="#e2e8f0" />
        <circle cx={14} cy={14} r={5} fill="#805ad5" />
        <text x={26} y={18} fill="#2d3748">vertex, axis</text>
        <circle cx={14} cy={30} r={5} fill="#e53e3e" />
        <text x={26} y={34} fill="#2d3748">roots</text>
        <circle cx={14} cy={44} r={5} fill="#38a169" />
        <text x={26} y={48} fill="#2d3748">y-intercept</text>
      </g>
    </svg>
  );

  return <LabLayout controls={controls} visual={visual} />;
}
