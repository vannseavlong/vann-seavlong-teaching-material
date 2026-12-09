import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { AUTHOR, SITE_NAME } from "@/lib/site";

export const alt = "Techie Club: maths and science lessons, practice and revision papers";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Site palette (globals.css): ink, accent, accent-strong, surface-alt, line.
const INK = "#1a365d";
const MUTED = "#4a5568";
const ACCENT = "#2b6cb0";
const LINE = "#e2e8f0";
const SKY = "#7fb2ea";

/** Same mark as src/components/ui/Logo.tsx. */
function Mark({ size: s }: { size: number }) {
  return (
    <svg viewBox="0 0 64 64" width={s} height={s}>
      <rect width="64" height="64" rx="15" fill={INK} />
      <path d="M46.7 21.4A18 18 0 1 0 46.7 42.6" fill="none" stroke={SKY} strokeWidth="6" strokeLinecap="round" />
      <path d="M23.5 25h17M32 25v17" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

/** Graph paper, plotted curves and sample points: the home hero (HeroSurface.tsx) drawn as one SVG. */
function Backdrop() {
  const minor: string[] = [];
  const major: string[] = [];
  for (let x = 0; x <= 1200; x += 30) (x % 150 === 0 ? major : minor).push(`M${x} 0V630`);
  for (let y = 0; y <= 630; y += 30) (y % 150 === 0 ? major : minor).push(`M0 ${y}H1200`);
  return (
    <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", left: 0, top: 0 }}>
      <defs>
        <linearGradient id="fade" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#f7fafc" stopOpacity="0.92" />
          <stop offset="0.45" stopColor="#f7fafc" stopOpacity="0.55" />
          <stop offset="1" stopColor="#f7fafc" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="wave" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor={ACCENT} stopOpacity="0" />
          <stop offset="0.3" stopColor={ACCENT} stopOpacity="0.5" />
          <stop offset="1" stopColor={ACCENT} stopOpacity="0.9" />
        </linearGradient>
      </defs>
      <path d={minor.join("")} stroke={ACCENT} strokeOpacity="0.07" strokeWidth="1" />
      <path d={major.join("")} stroke={ACCENT} strokeOpacity="0.14" strokeWidth="1.2" />
      <rect width="1200" height="630" fill="url(#fade)" />
      {/* axes */}
      <path d="M560 360H1200M900 60V630" stroke={ACCENT} strokeOpacity="0.3" strokeWidth="2" fill="none" />
      {/* parabola, dashed */}
      <path d="M735 40Q900 700 1065 40" stroke="#2a4365" strokeOpacity="0.4" strokeWidth="3" strokeDasharray="10 11" fill="none" />
      {/* sine wave */}
      <path
        d="M540 360C600 250 660 250 720 360S840 470 900 360S1020 250 1080 360S1200 470 1260 360"
        stroke="url(#wave)"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
      {[720, 900, 1080].map((cx) => (
        <circle key={cx} cx={cx} cy="360" r="8" fill="#fff" stroke={ACCENT} strokeWidth="3.5" />
      ))}
    </svg>
  );
}

const SYMBOLS = [
  { s: "π", x: 640, y: 70, size: 54, f: "KaTeX_Math" },
  { s: "Σ", x: 1100, y: 70, size: 50, f: "KaTeX_Main" },
  { s: "∫", x: 1110, y: 420, size: 66, f: "KaTeX_Main" },
  { s: "θ", x: 640, y: 450, size: 46, f: "KaTeX_Math" },
  { s: "Δ", x: 790, y: 520, size: 40, f: "KaTeX_Main" },
];

/** A dark formula card, the same style as FormulaBox on lesson pages. */
function FormulaCard() {
  const m = { fontFamily: "KaTeX_Math" };
  const r = { fontFamily: "KaTeX_Main" };
  return (
    <div
      style={{
        position: "absolute",
        right: 52,
        top: 160,
        display: "flex",
        flexDirection: "column",
        padding: "26px 34px 30px",
        background: INK,
        borderRadius: 18,
        boxShadow: "0 24px 48px -12px rgba(26,54,93,0.45)",
        transform: "rotate(-2deg)",
      }}
    >
      <div style={{ display: "flex", fontSize: 19, fontWeight: 600, letterSpacing: 1.5, color: SKY }}>
        QUADRATIC FORMULA
      </div>
      <div style={{ display: "flex", alignItems: "center", marginTop: 18, fontSize: 44, color: "#fff" }}>
        <span style={m}>x</span>
        <span style={{ ...r, margin: "0 16px" }}>=</span>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "flex-end", paddingBottom: 6 }}>
            <span style={r}>−</span>
            <span style={m}>b</span>
            <span style={{ ...r, margin: "0 8px" }}>±</span>
            <span style={{ ...r, fontSize: 50 }}>√</span>
            <div style={{ display: "flex", borderTop: "3px solid #fff", paddingTop: 2, marginTop: 6 }}>
              <span style={m}>b</span>
              <span style={{ ...r, fontSize: 26, marginTop: -4 }}>2</span>
              <span style={{ ...r, margin: "0 8px" }}>−</span>
              <span style={r}>4</span>
              <span style={m}>ac</span>
            </div>
          </div>
          <div style={{ display: "flex", width: "100%", height: 3, background: "#fff" }} />
          <div style={{ display: "flex", alignItems: "baseline", paddingTop: 6 }}>
            <span style={r}>2</span>
            <span style={m}>a</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default async function OpengraphImage() {
  const [regular, semibold, bold, katexMath, katexMain] = await Promise.all([
    readFile(join(process.cwd(), "src/app/_og/Inter-Regular.otf")),
    readFile(join(process.cwd(), "src/app/_og/Inter-SemiBold.otf")),
    readFile(join(process.cwd(), "src/app/_og/Inter-Bold.otf")),
    readFile(join(process.cwd(), "node_modules/katex/dist/fonts/KaTeX_Math-Italic.ttf")),
    readFile(join(process.cwd(), "node_modules/katex/dist/fonts/KaTeX_Main-Regular.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "#f7fafc",
          fontFamily: "Inter",
          color: INK,
        }}
      >
        <Backdrop />

        {SYMBOLS.map((m) => (
          <div
            key={m.s}
            style={{
              position: "absolute",
              left: m.x,
              top: m.y,
              display: "flex",
              fontFamily: m.f,
              fontSize: m.size,
              color: ACCENT,
              opacity: 0.3,
            }}
          >
            {m.s}
          </div>
        ))}

        <FormulaCard />

        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: 680,
            height: "100%",
            padding: "60px 0 56px 72px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <Mark size={64} />
            <div style={{ display: "flex", fontSize: 38, fontWeight: 700, letterSpacing: -0.8 }}>{SITE_NAME}</div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 62, fontWeight: 700, lineHeight: 1.08, letterSpacing: -1.6 }}>
              Maths and science lessons, practice and revision papers
            </div>
            <div style={{ display: "flex", marginTop: 22, fontSize: 26, color: MUTED, lineHeight: 1.35 }}>
              Read the lesson, practise, then test yourself.
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {["IB Diploma", "AIA", "IGCSE", "Grade 10"].map((t) => (
              <div
                key={t}
                style={{
                  display: "flex",
                  fontSize: 21,
                  fontWeight: 600,
                  padding: "8px 18px",
                  background: "#fff",
                  border: `1.5px solid ${LINE}`,
                  borderRadius: 999,
                  color: "#2a4365",
                }}
              >
                {t}
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            right: 72,
            bottom: 62,
            display: "flex",
            fontSize: 22,
            color: MUTED,
          }}
        >
          by&nbsp;<span style={{ fontWeight: 600, color: INK }}>{AUTHOR}</span>
        </div>

        {/* Accent rule along the bottom edge */}
        <div style={{ position: "absolute", left: 0, bottom: 0, display: "flex", width: "100%", height: 10, background: ACCENT }} />
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Inter", data: regular, weight: 400, style: "normal" },
        { name: "Inter", data: semibold, weight: 600, style: "normal" },
        { name: "Inter", data: bold, weight: 700, style: "normal" },
        { name: "KaTeX_Math", data: katexMath, weight: 400, style: "normal" },
        { name: "KaTeX_Main", data: katexMain, weight: 400, style: "normal" },
      ],
    },
  );
}
