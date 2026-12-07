// Building blocks shared by every lab: controls column, labelled sliders, readouts and an SVG plot frame.
// Colour is allowed inside the plot (CLAUDE.md neutral rule: colour is reserved for visuals).
import type { ReactNode } from "react";

/** Visual first on phones, controls left and visual right from `lg`. */
export function LabLayout({ controls, visual }: { controls: ReactNode; visual: ReactNode }) {
  return (
    <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)] items-start">
      <div className="order-2 lg:order-1 space-y-5 rounded-lg border border-line bg-surface p-4">{controls}</div>
      <div className="order-1 lg:order-2 min-w-0 rounded-lg border border-line bg-surface p-2 sm:p-3">{visual}</div>
    </div>
  );
}

export function Slider({
  id,
  label,
  value,
  min,
  max,
  step,
  onChange,
  format = (v) => fmt(v),
}: {
  id: string;
  label: ReactNode;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  format?: (v: number) => string;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3 mb-1">
        <label htmlFor={id} className="text-sm font-medium text-ink">
          {label}
        </label>
        <output htmlFor={id} className="text-sm tabular-nums text-ink-body">
          {format(value)}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-[var(--color-accent)]"
      />
    </div>
  );
}

/** Two-option switch rendered as buttons with aria-pressed. */
export function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="inline-flex rounded-md border border-line p-0.5 bg-surface-alt">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={value === o.value}
          onClick={() => onChange(o.value)}
          className={`px-3 py-1 text-sm rounded ${
            value === o.value ? "bg-surface text-ink font-medium shadow-sm" : "text-ink-muted hover:text-ink"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Readouts({ rows }: { rows: { label: string; value: ReactNode }[] }) {
  return (
    <dl className="divide-y divide-line border-t border-line text-sm">
      {rows.map((r) => (
        <div key={r.label} className="flex items-baseline justify-between gap-3 py-2">
          <dt className="text-ink-muted">{r.label}</dt>
          <dd className="text-right text-ink tabular-nums">{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Round to at most `dp` decimals and drop trailing zeros; uses a true minus sign. */
export function fmt(v: number, dp = 2): string {
  const r = Math.round(v * 10 ** dp) / 10 ** dp;
  const s = (Object.is(r, -0) ? 0 : r).toString();
  return s.replace("-", "−");
}

export type Frame = {
  xmin: number;
  xmax: number;
  ymin: number;
  ymax: number;
  width: number;
  height: number;
};

export const sx = (f: Frame, x: number) => ((x - f.xmin) / (f.xmax - f.xmin)) * f.width;
export const sy = (f: Frame, y: number) => f.height - ((y - f.ymin) / (f.ymax - f.ymin)) * f.height;

/** Polyline points for y = fn(x) across the frame; breaks are not handled (use for continuous functions). */
export function plotPoints(f: Frame, fn: (x: number) => number, samples = 240, from = f.xmin, to = f.xmax): string {
  const pts: string[] = [];
  for (let i = 0; i <= samples; i++) {
    const x = from + ((to - from) * i) / samples;
    const y = Math.max(f.ymin - 50, Math.min(f.ymax + 50, fn(x)));
    pts.push(`${sx(f, x).toFixed(1)},${sy(f, y).toFixed(1)}`);
  }
  return pts.join(" ");
}

/** Grid, axes and tick labels. `xStep`/`yStep` set grid spacing, `labelEvery` thins the labels. */
export function Axes({
  f,
  xStep = 1,
  yStep = 1,
  labelEvery = 2,
  xLabels,
  xName = "x",
  yName = "y",
}: {
  f: Frame;
  xStep?: number;
  yStep?: number;
  labelEvery?: number;
  /** Custom x labels at given values (e.g. multiples of 90°) */
  xLabels?: { x: number; label: string }[];
  xName?: string;
  yName?: string;
}) {
  const xs: number[] = [];
  for (let x = Math.ceil(f.xmin / xStep) * xStep; x <= f.xmax + 1e-9; x += xStep) xs.push(+x.toFixed(6));
  const ys: number[] = [];
  for (let y = Math.ceil(f.ymin / yStep) * yStep; y <= f.ymax + 1e-9; y += yStep) ys.push(+y.toFixed(6));
  const x0 = Math.min(Math.max(sx(f, 0), 0), f.width);
  const y0 = Math.min(Math.max(sy(f, 0), 0), f.height);
  const lab = (v: number, step: number) => Math.round(v / step) % labelEvery === 0;

  return (
    <g fontSize={11} fill="#718096">
      {xs.map((x) => (
        <line key={`gx${x}`} x1={sx(f, x)} x2={sx(f, x)} y1={0} y2={f.height} stroke="#edf2f7" />
      ))}
      {ys.map((y) => (
        <line key={`gy${y}`} y1={sy(f, y)} y2={sy(f, y)} x1={0} x2={f.width} stroke="#edf2f7" />
      ))}
      <line x1={0} x2={f.width} y1={y0} y2={y0} stroke="#a0aec0" />
      <line y1={0} y2={f.height} x1={x0} x2={x0} stroke="#a0aec0" />
      {(xLabels ?? xs.filter((x) => x !== 0 && x > f.xmin && x < f.xmax && lab(x, xStep)).map((x) => ({ x, label: fmt(x) }))).map((t) => (
        <text key={`tx${t.x}`} x={sx(f, t.x)} y={Math.min(y0 + 14, f.height - 3)} textAnchor="middle">
          {t.label}
        </text>
      ))}
      {ys
        .filter((y) => y !== 0 && y > f.ymin && y < f.ymax && lab(y, yStep))
        .map((y) => (
          <text key={`ty${y}`} x={Math.max(x0 - 5, 12)} y={sy(f, y) + 4} textAnchor="end">
            {fmt(y)}
          </text>
        ))}
      <text x={f.width - 4} y={y0 - 6} textAnchor="end" fontStyle="italic" fill="#4a5568">
        {xName}
      </text>
      <text x={x0 + 6} y={12} fontStyle="italic" fill="#4a5568">
        {yName}
      </text>
    </g>
  );
}
