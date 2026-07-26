import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Container } from "../../primitives/Container";

gsap.registerPlugin(ScrollTrigger);

const RED = "#EF4B4B";
const BRASS = "#C9A227";
const GRAY = {
  50: "#FAFAFA", 100: "#F5F5F5", 200: "#E5E5E5", 300: "#D4D4D4",
  400: "#A3A3A3", 500: "#737373", 600: "#525252", 700: "#404040",
  800: "#262626", 900: "#171717",
};

const PROBLEM_STORY = [
  { title: "The Monotony Tax", body: "Every launch borrows last year's blueprint — the same lobby, the same rooftop deck, the same finishes. Buyers stop noticing, and stop paying more for what everyone already has." },
  { title: "Fragmented Intelligence", body: "Design briefs, sales data, and market signals live in disconnected systems. Decisions get made on a partial picture — usually the one that arrived last, not the one that mattered most." },
];

const PROBLEMS = [
  { title: "Luxury Commoditization", body: "High-end finishes appear in every development, losing their premium appeal." },
  { title: "Amenity Replication", body: "Pools, gyms, and co-working lounges are no longer differentiators — they're expected." },
  { title: "Pricing Pressure", body: "Without differentiation, developers compete on price alone. Margins erode." },
];

const BARS = [
  { label: "Registrations", pct: 65, change: "+25%" },
  { label: "Stamp duty", pct: 85, change: "+33%" },
  { label: "Price / sq ft", pct: 30, change: "+11%" },
  { label: "Units sold", pct: 35, loss: true, change: "−5%" },
];

/* ---------- draw-on-scroll ---------- */
function useDrawIn(ref) {
  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      ref.current.querySelectorAll("[data-draw]").forEach((p, i) => {
        if (p.getTotalLength) {
          const len = p.getTotalLength();
          gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
          gsap.to(p, { strokeDashoffset: 0, duration: 0.9, delay: i * 0.06, ease: "power2.out",
            scrollTrigger: { trigger: ref.current, start: "top 82%" } });
        }
      });
    }, ref);
    return () => ctx.revert();
  }, [ref]);
}

/* ---------- Monotony sketch ---------- */
function MonotonySketch({ className = "" }) {
  const ref = useRef(null);
  useDrawIn(ref);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      ref.current.querySelectorAll("[data-pulse]").forEach((el, i) => {
        gsap.to(el, {
          opacity: parseFloat(el.getAttribute("data-pulse-max") || 0.5),
          duration: 2 + i * 0.6,
          repeat: -1, yoyo: true, ease: "sine.inOut",
          delay: 1 + i * 0.4,
        });
      });
      const scanLine = ref.current.querySelector("[data-scan]");
      if (scanLine) {
        gsap.fromTo(scanLine, { attr: { x1: 16, x2: 16 } },
          { attr: { x1: 260, x2: 260 }, duration: 2.8, repeat: -1, ease: "power1.inOut", delay: 1.5 });
      }
    }, ref);
    return () => ctx.revert();
  }, []);

  const S = GRAY[800], D = GRAY[400], L = GRAY[300];
  return (
    <svg ref={ref} viewBox="0 0 280 160" fill="none" className={className} aria-hidden="true">
      <path d="M 0 138 h 280" stroke={L} strokeWidth="0.7" data-draw />
      {Array.from({length:14}).map((_,i) => <path key={i} d={`M ${i*22} 138 l 8 8`} stroke={L} strokeWidth="0.5" data-draw />)}
      <g>
        <path d="M 16 138 V 42 h 56 V 138" stroke={S} strokeWidth="1.3" strokeLinejoin="round" data-draw />
        <path d="M 16 42 L 44 22 L 72 42" stroke={S} strokeWidth="1.3" strokeLinejoin="round" data-draw />
        <path d="M 16 68 h 56 M 16 94 h 56 M 16 118 h 56" stroke={D} strokeWidth="0.6" data-draw />
        <path d="M 26 48 v 14 h 10 v -14 Z M 50 48 v 14 h 10 v -14 Z" stroke={D} strokeWidth="0.7" data-draw />
        <path d="M 26 74 v 14 h 10 v -14 Z M 50 74 v 14 h 10 v -14 Z" stroke={D} strokeWidth="0.7" data-draw />
        <path d="M 26 100 v 12 h 10 v -12 Z M 50 100 v 12 h 10 v -12 Z" stroke={D} strokeWidth="0.7" data-draw />
        <path d="M 38 122 v 16 h 12 v -16" stroke={D} strokeWidth="0.7" data-draw />
        <path d="M 16 150 h 56 M 16 147 v 6 M 72 147 v 6" stroke={D} strokeWidth="0.5" data-draw />
      </g>
      <g data-pulse data-pulse-max="0.55" style={{opacity:0.35}}>
        <path d="M 100 138 V 42 h 56 V 138 M 100 42 L 128 22 L 156 42" stroke={S} strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M 100 68 h 56 M 100 94 h 56 M 100 118 h 56" stroke={D} strokeWidth="0.6" />
        <path d="M 110 48 v 14 h 10 v -14 Z M 134 48 v 14 h 10 v -14 Z" stroke={D} strokeWidth="0.7" />
        <path d="M 110 74 v 14 h 10 v -14 Z M 134 74 v 14 h 10 v -14 Z" stroke={D} strokeWidth="0.7" />
        <path d="M 122 122 v 16 h 12 v -16" stroke={D} strokeWidth="0.7" />
      </g>
      <g data-pulse data-pulse-max="0.28" style={{opacity:0.14}}>
        <path d="M 184 138 V 42 h 56 V 138 M 184 42 L 212 22 L 240 42" stroke={S} strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M 184 68 h 56 M 184 94 h 56 M 184 118 h 56" stroke={D} strokeWidth="0.6" />
        <path d="M 194 48 v 14 h 10 v -14 Z M 218 48 v 14 h 10 v -14 Z" stroke={D} strokeWidth="0.7" />
        <path d="M 206 122 v 16 h 12 v -16" stroke={D} strokeWidth="0.7" />
      </g>
      <line data-scan x1="16" y1="20" x2="16" y2="140" stroke={GRAY[400]} strokeWidth="0.8" opacity="0.35" />
      <path d="M 82 86 h 10 M 82 92 h 10" stroke={GRAY[500]} strokeWidth="1.2" strokeLinecap="round" data-draw />
      <path d="M 166 86 h 10 M 166 92 h 10" stroke={GRAY[500]} strokeWidth="1.2" strokeLinecap="round" data-draw />
    </svg>
  );
}

/* ---------- Fragmented sketch ---------- */
function FragmentedSketch({ className = "" }) {
  const ref = useRef(null);
  useDrawIn(ref);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      ref.current.querySelectorAll("[data-blink]").forEach((dot, i) => {
        gsap.to(dot, {
          opacity: 0.15, duration: 0.8 + i * 0.3,
          repeat: -1, yoyo: true, ease: "sine.inOut",
          delay: i * 0.5,
        });
      });
      ref.current.querySelectorAll("[data-flow]").forEach((line, i) => {
        gsap.to(line, {
          strokeDashoffset: -14, duration: 1.5,
          repeat: -1, ease: "none", delay: i * 0.3,
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  const D = GRAY[400], L = GRAY[300];
  const nodes = [
    { x: 28, y: 16 }, { x: 176, y: 10 },
    { x: 16, y: 96 }, { x: 188, y: 100 },
  ];
  return (
    <svg ref={ref} viewBox="0 0 280 160" fill="none" className={className} aria-hidden="true">
      <circle cx="140" cy="76" r="18" stroke={L} strokeWidth="1.2" strokeDasharray="3 4" data-draw />
      <path d="M 134 76 h 12 M 140 70 v 12" stroke={L} strokeWidth="1" strokeLinecap="round" data-draw />
      {nodes.map((n, i) => (
        <g key={i}>
          <path d={`M ${n.x} ${n.y} h 60 v 42 h -60 Z`} stroke={D} strokeWidth="1" strokeLinejoin="round" data-draw />
          <path d={`M ${n.x+48} ${n.y} v 10 h 12`} stroke={D} strokeWidth="0.7" data-draw />
          <path d={`M ${n.x+8} ${n.y+16} h 32`} stroke={L} strokeWidth="0.7" data-draw />
          <path d={`M ${n.x+8} ${n.y+24} h 22`} stroke={L} strokeWidth="0.7" data-draw />
          <path d={`M ${n.x+8} ${n.y+32} h 28`} stroke={L} strokeWidth="0.7" data-draw />
          <circle cx={n.x+52} cy={n.y+6} r="2.5" fill={i === 3 ? RED : GRAY[400]} data-blink style={{opacity:0.7}} />
        </g>
      ))}
      <path d="M 88 37 L 124 64" stroke={D} strokeWidth="0.8" strokeDasharray="3 4" data-flow data-draw />
      <path d="M 176 31 L 158 62" stroke={D} strokeWidth="0.8" strokeDasharray="3 4" data-flow data-draw />
      <path d="M 76 114 L 124 88" stroke={D} strokeWidth="0.8" strokeDasharray="3 4" data-flow data-draw />
      <path d="M 188 112 L 170 98" stroke={D} strokeWidth="0.8" strokeDasharray="3 4" data-draw />
      <path d="M 162 90 L 158 88" stroke={D} strokeWidth="0.8" strokeDasharray="3 4" data-draw />
      <path d="M 162 84 l 6 8 M 168 84 l -6 8" stroke={RED} strokeWidth="1.5" strokeLinecap="round" data-draw />
      <path d="M 118 44 q 4 -6 8 0 q 4 6 8 0" stroke={GRAY[300]} strokeWidth="0.7" data-draw />
    </svg>
  );
}

/* ---------- Minimal Card ---------- */
function MinimalCard({ children, className = "" }) {
  return (
    <div
      className={`relative rounded-2xl bg-white border border-neutral-200/80 transition-all duration-500 ease-out hover:-translate-y-1 hover:border-neutral-300 hover:shadow-lg group ${className}`}
      style={{
        boxShadow: "0 1px 3px rgba(0,0,0,0.04), 0 4px 12px rgba(0,0,0,0.03)",
      }}
    >
      {children}
    </div>
  );
}

/* ---------- Card icons ---------- */
function IconLayers() {
  return (<svg viewBox="0 0 48 48" fill="none" className="h-11 w-11 transition-transform duration-700 group-hover:scale-110 group-hover:rotate-[-2deg]">
    <path d="M24 12 L38 20 L24 28 L10 20 Z" stroke={GRAY[400]} strokeWidth="1.2" strokeLinejoin="round" />
    <path d="M10 26 L24 34 L38 26" stroke={GRAY[400]} strokeWidth="1.2" strokeLinejoin="round" />
    <path d="M10 32 L24 40 L38 32" stroke={BRASS} strokeWidth="1.2" strokeLinejoin="round" />
  </svg>);
}
function IconMirror() {
  return (<svg viewBox="0 0 48 48" fill="none" className="h-11 w-11 transition-transform duration-700 group-hover:scale-110 group-hover:rotate-[2deg]">
    <rect x="10" y="14" width="11" height="14" rx="2" stroke={GRAY[400]} strokeWidth="1.2" />
    <rect x="27" y="14" width="11" height="14" rx="2" stroke={GRAY[400]} strokeWidth="1.2" />
    <path d="M24 10 v 28" stroke={BRASS} strokeWidth="0.8" strokeDasharray="2 2.5" />
  </svg>);
}
function IconCompress() {
  return (<svg viewBox="0 0 48 48" fill="none" className="h-11 w-11 transition-transform duration-700 group-hover:scale-110">
    <path d="M12 12 L20 20 M36 12 L28 20 M12 36 L20 28 M36 36 L28 28" stroke={GRAY[400]} strokeWidth="1.2" strokeLinecap="round" />
    <circle cx="24" cy="24" r="5" stroke={BRASS} strokeWidth="1.2" />
  </svg>);
}
const ICONS = [IconLayers, IconMirror, IconCompress];

/* ---------- Pencil circle ---------- */
function PencilCircle({ children }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    const path = ref.current.querySelector("path");
    if (!path) return;
    const len = path.getTotalLength();
    gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
    gsap.to(path, { strokeDashoffset: 0, duration: 1.6, ease: "power2.out",
      scrollTrigger: { trigger: ref.current, start: "top 85%" } });
  }, []);

  return (
    <span ref={ref} className="relative inline-block px-2">
      {children}
      <svg viewBox="0 0 240 80" fill="none"
        className="pointer-events-none absolute -inset-x-4 -inset-y-3 h-[calc(100%+24px)] w-[calc(100%+32px)]"
        preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M 14 42 Q 22 6, 120 4 Q 218 2, 228 36 Q 236 60, 140 74 Q 44 86, 12 54 Q 6 46, 14 42"
          stroke={RED} strokeWidth="1.8" strokeLinecap="round" fill="none" opacity="0.75" />
      </svg>
    </span>
  );
}

/* ---------- LIVE PROOF — SVG diverging bar chart ---------- */
function LiveStrip() {
  const panel = useRef(null);
  const svgRef = useRef(null);
  const scan = useRef(null);

  /* Chart geometry */
  const chartW = 400, chartH = 280;
  const midY = 140;          // center axis
  const barW = 42, gap = 60;
  const totalW = BARS.length * barW + (BARS.length - 1) * gap;
  const startX = (chartW - totalW) / 2;
  const maxBarH = 120;       // max height a bar can reach from center

  useEffect(() => {
    if (!svgRef.current) return;
    const ctx = gsap.context(() => {
      svgRef.current.querySelectorAll("[data-bar]").forEach((rect, i) => {
        const targetH = parseFloat(rect.getAttribute("data-target-h"));
        const isLoss = rect.getAttribute("data-loss") === "true";
        if (isLoss) {
          gsap.fromTo(rect,
            { attr: { height: 0, y: midY } },
            { attr: { height: targetH, y: midY }, duration: 1.2, ease: "power3.out", delay: 0.2 + i * 0.14,
              scrollTrigger: { trigger: panel.current, start: "top 78%" } }
          );
        } else {
          gsap.fromTo(rect,
            { attr: { height: 0, y: midY } },
            { attr: { height: targetH, y: midY - targetH }, duration: 1.2, ease: "power3.out", delay: 0.2 + i * 0.14,
              scrollTrigger: { trigger: panel.current, start: "top 78%" } }
          );
        }
      });

      svgRef.current.querySelectorAll("[data-label]").forEach((el, i) => {
        gsap.fromTo(el,
          { opacity: 0 },
          { opacity: 1, duration: 0.6, delay: 0.7 + i * 0.1,
            scrollTrigger: { trigger: panel.current, start: "top 78%" } }
        );
      });

      if (scan.current) {
        gsap.fromTo(scan.current, { yPercent: -20, opacity: 0 },
          { yPercent: 120, opacity: 0.3, duration: 6, repeat: -1, ease: "power1.inOut" });
      }
    }, panel);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={panel} className="relative overflow-hidden rounded-3xl bg-new-moon p-8 text-full-moon md:p-12 lg:p-14">
      {/* Grid background */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.5) 1px,transparent 1px)", backgroundSize: "48px 48px" }} />

      {/* RED gradient glow */}
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full opacity-20 blur-[80px]"
        style={{ background: `radial-gradient(circle, ${RED}, transparent 70%)` }} />

      {/* scan-line */}
      <div ref={scan} className="pointer-events-none absolute inset-x-0 h-32 opacity-0"
        style={{ background: "linear-gradient(180deg, transparent, rgba(255,255,255,0.04), transparent)" }} />

      <div className="relative flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-16">
        <div className="max-w-sm shrink-0">
          <div className="flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-white/60"
              style={{ boxShadow: "0 0 6px 2px rgba(255,255,255,0.3)", animation: "twinkle 1.4s ease-in-out infinite" }} />
            <span className="font-body text-[10px] uppercase tracking-widest text-white/50">Live · Pune market</span>
          </div>
          <h3 className="mt-5 font-heading text-2xl font-bold leading-tight md:text-3xl lg:text-4xl">
            The market is telling on itself.
          </h3>
          <p className="mt-4 font-body text-sm leading-relaxed text-white/50 md:text-base">
            Prices climb while sales fall — <span className="font-medium text-white/80">supply is outrunning demand.</span>
          </p>
        </div>

        {/* SVG diverging bar chart */}
        <div className="flex flex-1 justify-center">
          <svg
            ref={svgRef}
            viewBox={`0 0 ${chartW} ${chartH + 40}`}
            className="w-full max-w-lg"
            fill="none"
          >
            {/* Center axis line */}
            <line x1={startX - 16} y1={midY} x2={startX + totalW + 16} y2={midY}
              stroke="rgba(255,255,255,0.12)" strokeWidth="1" />

            {BARS.map((b, i) => {
              const x = startX + i * (barW + gap);
              const isLoss = !!b.loss;
              const h = (b.pct / 100) * maxBarH;

              return (
                <g key={b.label}>
                  {/* Bar */}
                  <rect
                    data-bar
                    data-target-h={h}
                    data-loss={isLoss ? "true" : "false"}
                    x={x}
                    y={midY}
                    width={barW}
                    height={0}
                    rx={4}
                    fill={isLoss ? RED : "rgba(255,255,255,0.85)"}
                  />

                  {/* Glow behind bar */}
                  <rect
                    data-bar
                    data-target-h={h}
                    data-loss={isLoss ? "true" : "false"}
                    x={x - 4}
                    y={midY}
                    width={barW + 8}
                    height={0}
                    rx={6}
                    fill={isLoss ? RED : "rgba(255,255,255,0.5)"}
                    opacity="0.15"
                    style={{ filter: "blur(8px)" }}
                  />

                  {/* Red dot on axis for loss bar */}
                  {isLoss && (
                    <circle cx={x + barW / 2} cy={midY} r="3"
                      fill={RED}
                      style={{ filter: `drop-shadow(0 0 6px ${RED})` }}
                    >
                      <animate attributeName="opacity" values="1;0.4;1" dur="1.2s" repeatCount="indefinite" />
                    </circle>
                  )}

                  {/* Label */}
                  <text
                    data-label
                    x={x + barW / 2}
                    y={chartH + 20}
                    textAnchor="middle"
                    fill={isLoss ? "rgba(239,75,75,0.7)" : "rgba(255,255,255,0.35)"}
                    fontSize="10"
                    fontFamily="inherit"
                    letterSpacing="0.1em"
                    opacity="0"
                    style={{ textTransform: "uppercase" }}
                  >
                    {b.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </div>
  );
}

/* ---------- SECTION ---------- */
export function Problem() {
  const root = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray("[data-fade]").forEach(el => {
        gsap.from(el, { 
          y: 36, 
          opacity: 0, 
          duration: 0.9, 
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 84%" } 
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const sketches = [MonotonySketch, FragmentedSketch];

  return (
    <section id="problem" ref={root} className="relative bg-craterlight py-24 text-new-moon md:py-40">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {/* LEFT — sticky */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p data-fade className="font-body text-xs uppercase tracking-[0.3em]" style={{ color: GRAY[500] }}>The Problem</p>
            <h2 data-fade className="mt-6 font-heading text-4xl font-bold leading-[1.0] tracking-tight md:text-6xl">
              Luxury has<br />become a<br />
              <span className="relative inline-block">
                commodity.
              </span>
            </h2>
            <p data-fade className="mt-8 max-w-md font-body text-lg leading-relaxed" style={{ color: GRAY[500] }}>
              Traditional development is failing. Differentiation is disappearing — and pricing power is sliding to the buyer.
            </p>
          </div>

          {/* RIGHT — two cards with grid-line dark content area */}
          <div className="flex flex-col gap-6 sm:gap-8">
            {PROBLEM_STORY.map((s, i) => {
              const Sketch = sketches[i];
              return (
                <div key={i} data-fade className="group">
                  <MinimalCard>
                    <div className="flex items-center justify-center px-6 py-8 sm:py-10">
                      <Sketch className="h-auto w-full max-w-[200px]" />
                    </div>
                    {/* Dark content area with subtle grid lines like graph section */}
                    <div
                      className="relative overflow-hidden px-6 py-6 sm:px-8 sm:py-7 rounded-b-2xl"
                      style={{ backgroundColor: GRAY[900] }}
                    >
                      {/* Grid-line background matching graph section */}
                      <div
                        className="pointer-events-none absolute inset-0 opacity-[0.06]"
                        style={{
                          backgroundImage:
                            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
                          backgroundSize: "48px 48px",
                        }}
                      />
                      <div className="relative">
                        <h4 className="font-heading text-lg font-semibold sm:text-xl text-white transition-colors duration-700 group-hover:text-brass">
                          {s.title}
                        </h4>
                        <p className="mt-2.5 font-body text-sm leading-relaxed sm:text-[15px] text-white/70">
                          {s.body}
                        </p>
                      </div>
                    </div>
                  </MinimalCard>
                </div>
              );
            })}
          </div>
        </div>

        {/* Three problem cards — minimal */}
        <div className="mt-20 grid grid-cols-1 gap-5 sm:mt-28 sm:grid-cols-2 lg:grid-cols-3">
          {PROBLEMS.map((p, i) => {
            const Icon = ICONS[i];
            return (
              <div key={i} data-fade className="group">
                <MinimalCard>
                  <div className="flex items-center justify-center py-10">
                    <div className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105">
                      <Icon />
                    </div>
                  </div>
                  <div className="px-6 py-6 sm:px-7">
                    <h3 className="font-heading text-[17px] font-semibold transition-colors duration-700 group-hover:text-brass">
                      {p.title}
                    </h3>
                    <p className="mt-2 font-body text-sm leading-relaxed" style={{ color: GRAY[500] }}>
                      {p.body}
                    </p>
                  </div>
                </MinimalCard>
              </div>
            );
          })}
        </div>

        <div data-fade className="mt-16 sm:mt-20"><LiveStrip /></div>

        <p data-fade className="mt-24 text-center font-heading text-3xl font-bold leading-tight sm:mt-28 md:text-5xl">
          This is not a pricing problem.<br />
          <PencilCircle>It is a meaning problem.</PencilCircle>
        </p>
      </Container>
    </section>
  );
}