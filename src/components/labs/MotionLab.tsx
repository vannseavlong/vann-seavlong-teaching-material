"use client";

import { useEffect, useState, type ReactNode } from "react";
import { InlineMath } from "@/components/ui/Math";
import { Axes, LabLayout, Readouts, Slider, fmt, plotPoints, sx, sy, type Frame } from "./LabKit";

const T = 10; // seconds shown
const S_COL = "#2b6cb0";
const V_COL = "#e53e3e";
const A_COL = "#38a169";
const OBJ = "#805ad5";

/** Pure maths, exported for checking: worksheet notation v_f = v_i + at, s = v_i t + (1/2)at^2. */
export const velocity = (vi: number, a: number, t: number) => vi + a * t;
export const displacement = (vi: number, a: number, t: number) => vi * t + 0.5 * a * t * t;

/** 1, 2, 5, 10, 20, 50 ... step giving about `n` grid lines across `range`. */
function niceStep(range: number, n = 4): number {
  const raw = Math.max(range, 1e-6) / n;
  const p = 10 ** Math.floor(Math.log10(raw));
  const m = raw / p;
  return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p;
}

/** y-range covering `lo..hi` and 0, padded and snapped to the grid step. */
function yFrame(lo: number, hi: number, height: number): Frame & { step: number } {
  const min = Math.min(lo, 0);
  const max = Math.max(hi, 0);
  const step = niceStep(max - min || 1);
  return {
    xmin: -0.6,
    xmax: T + 0.3,
    ymin: Math.floor(min / step) * step - step * 0.5,
    ymax: Math.ceil(max / step) * step + step,
    width: 520,
    height,
    step,
  };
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

function Graph({
  f,
  fn,
  colour,
  name,
  t,
  children,
}: {
  f: Frame & { step: number };
  fn: (t: number) => number;
  colour: string;
  name: string;
  t: number;
  children?: ReactNode;
}) {
  return (
    <svg viewBox={`0 0 ${f.width} ${f.height}`} className="w-full h-auto" role="img" aria-label={`${name} against time graph`}>
      <Axes f={f} xStep={1} yStep={f.step} labelEvery={1} xName="t (s)" yName={name} />
      {children}
      <polyline points={plotPoints(f, fn, 200, 0, T)} fill="none" stroke={colour} strokeWidth={2.5} />
      <line x1={sx(f, t)} x2={sx(f, t)} y1={0} y2={f.height} stroke={OBJ} strokeDasharray="5 4" />
      <circle cx={sx(f, t)} cy={sy(f, fn(t))} r={5.5} fill={colour} stroke="#fff" strokeWidth={2} />
    </svg>
  );
}

export default function MotionLab() {
  const [vi, setVi] = useState(2);
  const [a, setA] = useState(1);
  const [t, setT] = useState(4);
  const [playing, setPlaying] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setT((prev) => {
        const next = Math.round((prev + 0.05) * 100) / 100;
        if (next >= T) {
          setPlaying(false);
          return T;
        }
        return next;
      });
    }, 50);
    return () => window.clearInterval(id);
  }, [playing]);

  const v = velocity(vi, a, t);
  const s = displacement(vi, a, t);

  // Ranges over the whole 10 s so the axes stay still while t moves.
  const samples = Array.from({ length: 101 }, (_, i) => (i * T) / 100);
  const ss = samples.map((x) => displacement(vi, a, x));
  const vs = samples.map((x) => velocity(vi, a, x));
  const sF = yFrame(Math.min(...ss), Math.max(...ss), 170);
  const vF = yFrame(Math.min(...vs), Math.max(...vs), 150);
  const aF = yFrame(Math.min(a, -1), Math.max(a, 1), 110);

  const stop = () => setPlaying(false);

  const controls = (
    <>
      <Slider id="m-vi" label={<InlineMath math="v_i \text{ (m/s)}" />} value={vi} min={-10} max={10} step={1} onChange={(x) => { stop(); setVi(x); }} />
      <Slider id="m-a" label={<InlineMath math="a \text{ (m/s}^2)" />} value={a} min={-4} max={4} step={0.5} onChange={(x) => { stop(); setA(x); }} />
      <Slider id="m-t" label={<InlineMath math="t \text{ (s)}" />} value={t} min={0} max={T} step={0.1} onChange={(x) => { stop(); setT(x); }} format={(x) => fmt(x, 1)} />
      {!reduce && (
        <button
          type="button"
          onClick={() => {
            if (!playing && t >= T) setT(0);
            setPlaying((p) => !p);
          }}
          className="rounded-md border border-line px-3 py-1.5 text-sm text-ink hover:border-accent"
        >
          {playing ? "Pause" : t >= T ? "Replay from t = 0" : "Play"}
        </button>
      )}
      <Readouts
        rows={[
          { label: "Velocity now", value: <InlineMath math={`v_f = v_i + at = ${fmt(v).replace("−", "-")}\\text{ m/s}`} /> },
          { label: "Displacement", value: <InlineMath math={`s = ${fmt(s).replace("−", "-")}\\text{ m}`} /> },
          { label: "Gradient of s-t now", value: `${fmt(v)} m/s` },
          { label: "Area under v-t, 0 to t", value: `${fmt(s)} m` },
        ]}
      />
      <p className="text-xs text-ink-muted">
        <InlineMath math="s = v_i t + \tfrac{1}{2}at^2" />. Negative values mean the object is moving or sitting to the left of the start.
      </p>
    </>
  );

  // Track: fits the whole journey and the start point.
  const lo = Math.min(0, ...ss);
  const hi = Math.max(0, ...ss);
  const pad = (hi - lo || 10) * 0.08;
  const track: Frame = { xmin: lo - pad, xmax: hi + pad, ymin: 0, ymax: 1, width: 520, height: 70 };
  const ox = sx(track, s);
  const arrow = Math.max(-60, Math.min(60, v * 6));

  // Shaded area under v-t from 0 to t (signed).
  const areaPts = [`${sx(vF, 0)},${sy(vF, 0)}`, `${sx(vF, 0)},${sy(vF, vi)}`, `${sx(vF, t)},${sy(vF, v)}`, `${sx(vF, t)},${sy(vF, 0)}`].join(" ");
  // Tangent to s-t at t, gradient v, drawn 1.5 s either side.
  const tan = (x: number) => s + v * (x - t);

  const visual = (
    <div className="space-y-2">
      <svg viewBox={`0 0 ${track.width} ${track.height}`} className="w-full h-auto" role="img" aria-label={`Object at ${fmt(s)} metres`}>
        <line x1={0} x2={track.width} y1={46} y2={46} stroke="#a0aec0" strokeWidth={2} />
        <line x1={sx(track, 0)} x2={sx(track, 0)} y1={36} y2={56} stroke="#4a5568" strokeWidth={2} />
        <text x={sx(track, 0)} y={68} textAnchor="middle" fontSize={11} fill="#4a5568">start</text>
        <circle cx={ox} cy={34} r={11} fill={OBJ} />
        {Math.abs(arrow) > 2 && (
          <g stroke={V_COL} strokeWidth={2.5} fill="none">
            <line x1={ox} x2={ox + arrow} y1={12} y2={12} />
            <polyline points={`${ox + arrow - Math.sign(arrow) * 6},7 ${ox + arrow},12 ${ox + arrow - Math.sign(arrow) * 6},17`} />
          </g>
        )}
        <text x={ox} y={64} textAnchor="middle" fontSize={11} fill="#2d3748">{fmt(s, 1)} m</text>
      </svg>
      <Graph f={sF} fn={(x) => displacement(vi, a, x)} colour={S_COL} name="s (m)" t={t}>
        <line
          x1={sx(sF, Math.max(0, t - 1.5))}
          y1={sy(sF, tan(Math.max(0, t - 1.5)))}
          x2={sx(sF, Math.min(T, t + 1.5))}
          y2={sy(sF, tan(Math.min(T, t + 1.5)))}
          stroke={V_COL}
          strokeWidth={2.5}
          strokeDasharray="7 4"
        />
      </Graph>
      <Graph f={vF} fn={(x) => velocity(vi, a, x)} colour={V_COL} name="v (m/s)" t={t}>
        <polygon points={areaPts} fill={S_COL} fillOpacity={0.18} />
      </Graph>
      <Graph f={aF} fn={() => a} colour={A_COL} name="a (m/s²)" t={t} />
      <p className="px-1 text-xs text-ink-muted">
        Dashed red line on s-t: tangent, its gradient is the velocity. Shaded region on v-t: its signed area is the displacement.
      </p>
    </div>
  );

  return <LabLayout controls={controls} visual={visual} />;
}
