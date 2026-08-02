import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Container } from "../../primitives/Container";
import MonotonyIcon from "../../../assets/monotony1.svg";
import FragmentedIcon from "../../../assets/fragmented1.svg";
import Image1 from "../../../assets/p1.jpg";
import Image2 from "../../../assets/p2.jpg";
import Image3 from "../../../assets/p3.jpg";

gsap.registerPlugin(ScrollTrigger);

const RED = "#EF4B4B";
const BRASS = "#C9A227";
const GRAY = {
  50: "#FAFAFA", 100: "#F5F5F5", 200: "#E5E5E5", 300: "#D4D4D4",
  400: "#A3A3A3", 500: "#737373", 600: "#525252", 700: "#404040",
  800: "#262626", 900: "#171717",
};

const PROBLEM_STORY = [
  { 
    title: "The Monotony Tax", 
    body: "Every launch borrows last year's blueprint — the same lobby, the same rooftop deck, the same finishes. Buyers stop noticing, and stop paying more for what everyone already has.",
    image: MonotonyIcon,
    isSvg: true,
  },
  { 
    title: "Fragmented Intelligence", 
    body: "Design briefs, sales data, and market signals live in disconnected systems. Decisions get made on a partial picture — usually the one that arrived last, not the one that mattered most.",
    image: FragmentedIcon ,
    isSvg: true,
  },
];

const PROBLEMS = [
  { 
    title: "Luxury Commoditization", 
    body: "High-end finishes appear in every development, losing their premium appeal.",
    image: Image1
  },
  { 
    title: "Amenity Replication", 
    body: "Pools, gyms, and co-working lounges are no longer differentiators — they're expected.",
    image: Image2,  
    
  },
  { 
    title: "Pricing Pressure", 
    body: "Without differentiation, developers compete on price alone. Margins erode.",
    image: Image3,
  },
];

const BARS = [
  { label: "Registrations", pct: 65, change: "+25%" },
  { label: "Stamp duty", pct: 85, change: "+33%" },
  { label: "Price / sq ft", pct: 30, change: "+11%" },
  { label: "Units sold", pct: 35, loss: true, change: "−5%" },
];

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

/* ---------- Image Card ---------- */
function ImageCard({ image, title, body, index }) {
  return (
    <div data-fade className="group">
      <MinimalCard>
        <div className="relative overflow-hidden rounded-t-2xl">
          <img
            src={image}
            alt={title}
            className="w-full h-48 object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>
        <div
          className="relative overflow-hidden px-6 py-6 sm:px-8 sm:py-7 rounded-b-2xl"
          style={{ backgroundColor: GRAY[900] }}
        >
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
              {title}
            </h4>
            <p className="mt-2.5 font-body text-sm leading-relaxed sm:text-[15px] text-white/70">
              {body}
            </p>
          </div>
        </div>
      </MinimalCard>
    </div>
  );
}

/* ---------- Problem Card ---------- */
function ProblemCard({ image, title, body }) {
  return (
    <div data-fade className="group">
      <MinimalCard>
        <div className="relative overflow-hidden rounded-t-2xl">
          <img
            src={image}
            alt={title}
            className="w-full h-48 object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>
        <div className="px-6 py-6 sm:px-7">
          <h3 className="font-heading text-[17px] font-semibold transition-colors duration-700 group-hover:text-brass">
            {title}
          </h3>
          <p className="mt-2 font-body text-sm leading-relaxed" style={{ color: GRAY[500] }}>
            {body}
          </p>
        </div>
      </MinimalCard>
    </div>
  );
}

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

  const chartW = 400, chartH = 280;
  const midY = 140;
  const barW = 42, gap = 60;
  const totalW = BARS.length * barW + (BARS.length - 1) * gap;
  const startX = (chartW - totalW) / 2;
  const maxBarH = 120;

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
      <div className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.5) 1px,transparent 1px)", backgroundSize: "48px 48px" }} />

      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full opacity-20 blur-[80px]"
        style={{ background: `radial-gradient(circle, ${RED}, transparent 70%)` }} />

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

        <div className="flex flex-1 justify-center">
          <svg
            ref={svgRef}
            viewBox={`0 0 ${chartW} ${chartH + 40}`}
            className="w-full max-w-lg"
            fill="none"
          >
            <line x1={startX - 16} y1={midY} x2={startX + totalW + 16} y2={midY}
              stroke="rgba(255,255,255,0.12)" strokeWidth="1" />

            {BARS.map((b, i) => {
              const x = startX + i * (barW + gap);
              const isLoss = !!b.loss;
              const h = (b.pct / 100) * maxBarH;

              return (
                <g key={b.label}>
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

                  {isLoss && (
                    <circle cx={x + barW / 2} cy={midY} r="3"
                      fill={RED}
                      style={{ filter: `drop-shadow(0 0 6px ${RED})` }}
                    >
                      <animate attributeName="opacity" values="1;0.4;1" dur="1.2s" repeatCount="indefinite" />
                    </circle>
                  )}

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

  return (
    <section id="problem" ref={root} className="relative bg-craterlight py-24 text-new-moon md:py-40">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {/* LEFT — sticky */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            {/* <p data-fade className="font-body text-xs uppercase tracking-[0.3em]" style={{ color: GRAY[500] }}>The Problem</p> */}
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

          {/* RIGHT — two cards with images */}
          <div className="flex flex-col gap-6 sm:gap-8">
            {PROBLEM_STORY.map((s, i) => (
              <ImageCard
                key={i}
                image={s.image}
                title={s.title}
                body={s.body}
                index={i}
              />
            ))}
          </div>
        </div>

        {/* Three problem cards with images */}
        <div className="mt-20 grid grid-cols-1 gap-5 sm:mt-28 sm:grid-cols-2 lg:grid-cols-3">
          {PROBLEMS.map((p, i) => (
            <ProblemCard
              key={i}
              image={p.image}
              title={p.title}
              body={p.body}
            />
          ))}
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