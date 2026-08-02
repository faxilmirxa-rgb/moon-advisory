import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Container } from "../../primitives/Container";

gsap.registerPlugin(ScrollTrigger);

const TRADITIONAL = ["Product", "Marketing", "Sales"];
const MOON = [
  "Market Intelligence",
  "Product Engineering",
  "Positioning",
  "Impact",
];

const GOLD = "#059669";
const GOLD_RGB = "5,150,105";

/* ═══════════ CINEMATIC BACKGROUND ═══════════ */
function CinematicBackground() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 1440 1000"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="orbGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--color-signal, #22d3ee)" stopOpacity="0.2" />
          <stop offset="100%" stopColor="var(--color-signal, #22d3ee)" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="goldOrb" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={GOLD} stopOpacity="0.12" />
          <stop offset="100%" stopColor={GOLD} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="redGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ef4444" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* ── Large ambient orbs ── */}
      <circle cx="250" cy="350" r="220" fill="url(#redGlow)">
        <animate attributeName="r" values="220;250;220" dur="8s" repeatCount="indefinite" />
      </circle>
      <circle cx="1200" cy="400" r="240" fill="url(#goldOrb)">
        <animate attributeName="r" values="240;270;240" dur="10s" repeatCount="indefinite" />
      </circle>
      <circle cx="720" cy="150" r="180" fill="url(#orbGlow)" opacity="0.5">
        <animate attributeName="r" values="180;200;180" dur="12s" repeatCount="indefinite" />
      </circle>
      <circle cx="1100" cy="700" r="150" fill="url(#goldOrb)" opacity="0.6">
        <animate attributeName="r" values="150;170;150" dur="9s" repeatCount="indefinite" />
      </circle>

      {/* ── Left: Broken pipeline architecture ── */}
      <g opacity="0.12" stroke="white" strokeWidth="0.7">
        <path d="M60 80 L60 220 Q60 260 100 260 L220 260 Q260 260 260 300 L260 400 Q260 440 300 440 L380 440 Q420 440 420 480 L420 580 Q420 620 460 620 L540 620" strokeDasharray="6 4" />
        {/* Secondary parallel pipe */}
        <path d="M90 80 L90 210 Q90 240 120 240 L200 240" strokeDasharray="4 6" opacity="0.4" />
        <path d="M280 320 L280 390 Q280 420 310 420 L360 420" strokeDasharray="4 6" opacity="0.4" />
        {/* Leak drips from joints */}
        <g stroke="#ef4444" opacity="0.6">
          <path d="M140 260 L140 380 Q142 400 148 420" strokeDasharray="2 6">
            <animate attributeName="stroke-dashoffset" values="0;-16" dur="2s" repeatCount="indefinite" />
          </path>
          <path d="M155 262 L168 400" strokeDasharray="2 8">
            <animate attributeName="stroke-dashoffset" values="0;-20" dur="2.5s" repeatCount="indefinite" />
          </path>
          <path d="M165 265 L180 410" strokeDasharray="2 10">
            <animate attributeName="stroke-dashoffset" values="0;-24" dur="3s" repeatCount="indefinite" />
          </path>
          <path d="M320 440 L320 560 Q325 580 330 600" strokeDasharray="2 6">
            <animate attributeName="stroke-dashoffset" values="0;-16" dur="1.8s" repeatCount="indefinite" />
          </path>
          <path d="M335 442 L350 580" strokeDasharray="2 8">
            <animate attributeName="stroke-dashoffset" values="0;-20" dur="3s" repeatCount="indefinite" />
          </path>
          <path d="M460 620 L460 750" strokeDasharray="2 6">
            <animate attributeName="stroke-dashoffset" values="0;-16" dur="2.2s" repeatCount="indefinite" />
          </path>
          <path d="M470 625 L480 740" strokeDasharray="2 8">
            <animate attributeName="stroke-dashoffset" values="0;-20" dur="2.8s" repeatCount="indefinite" />
          </path>
        </g>
        {/* Crack / fracture lines */}
        <g stroke="#ef4444" strokeWidth="0.5" opacity="0.45">
          <path d="M95 255 L112 238 L100 224 L118 212" />
          <path d="M255 295 L272 278 L260 264 L278 252" />
          <path d="M415 475 L432 458 L420 444 L438 432" />
          {/* Extra cracks */}
          <path d="M125 258 L135 248 L128 240" />
          <path d="M340 438 L348 428 L342 420" />
        </g>
        {/* Pressure gauge circles */}
        <circle cx="60" cy="80" r="14" strokeDasharray="4 3" />
        <circle cx="60" cy="80" r="6" strokeDasharray="2 2" />
        <line x1="60" y1="68" x2="60" y2="74" strokeWidth="0.4" />
        <line x1="60" y1="86" x2="60" y2="92" strokeWidth="0.4" />
        <circle cx="260" cy="300" r="12" strokeDasharray="4 3" />
        <circle cx="260" cy="300" r="5" strokeDasharray="2 2" />
        <circle cx="420" cy="480" r="12" strokeDasharray="4 3" />
        <circle cx="420" cy="480" r="5" strokeDasharray="2 2" />
        {/* Valve handles */}
        <rect x="95" y="256" width="16" height="4" rx="1" opacity="0.3" fill="white" stroke="none" />
        <rect x="310" y="436" width="16" height="4" rx="1" opacity="0.3" fill="white" stroke="none" />
      </g>

      {/* ── Right: Unified smooth flow ── */}
      <g opacity="0.1" stroke={GOLD} strokeWidth="0.8">
        {/* Main helix */}
        <path d="M1000 60 C1040 120 1120 120 1120 180 S1040 240 1080 300 S1160 360 1120 420 S1040 480 1080 540 S1160 600 1120 660 S1040 720 1080 780" />
        <path d="M1080 60 C1040 120 960 120 1000 180 S1080 240 1040 300 S960 360 1000 420 S1080 480 1040 540 S960 600 1000 660 S1080 720 1040 780" opacity="0.5" strokeDasharray="4 6" />
        {/* Cross-links */}
        <g strokeWidth="0.5" opacity="0.6">
          <line x1="1040" y1="180" x2="1080" y2="180" />
          <line x1="1080" y1="300" x2="1040" y2="300" />
          <line x1="1040" y1="420" x2="1080" y2="420" />
          <line x1="1080" y1="540" x2="1040" y2="540" />
          <line x1="1040" y1="660" x2="1080" y2="660" />
        </g>
        {/* Orbital rings */}
        <ellipse cx="1060" cy="180" rx="55" ry="18" strokeDasharray="4 5" opacity="0.5">
          <animateTransform attributeName="transform" type="rotate" values="0 1060 180;360 1060 180" dur="20s" repeatCount="indefinite" />
        </ellipse>
        <ellipse cx="1060" cy="420" rx="50" ry="16" strokeDasharray="4 5" opacity="0.45">
          <animateTransform attributeName="transform" type="rotate" values="360 1060 420;0 1060 420" dur="25s" repeatCount="indefinite" />
        </ellipse>
        <ellipse cx="1060" cy="660" rx="52" ry="17" strokeDasharray="4 5" opacity="0.4">
          <animateTransform attributeName="transform" type="rotate" values="0 1060 660;360 1060 660" dur="22s" repeatCount="indefinite" />
        </ellipse>
        {/* Energy nodes */}
        <g fill={GOLD} stroke="none">
          {[180, 300, 420, 540, 660].map((cy, i) => (
            <circle key={cy} cx="1060" cy={cy} r={i % 2 === 0 ? 3.5 : 2.5} opacity="0.5">
              <animate attributeName="opacity" values="0.25;0.7;0.25" dur={`${3 + i * 0.5}s`} repeatCount="indefinite" />
            </circle>
          ))}
        </g>
        {/* Shield / badge shape */}
        <path d="M1300 200 L1340 220 L1340 270 L1300 290 L1260 270 L1260 220 Z" strokeDasharray="5 4" opacity="0.3" />
        <path d="M1300 220 L1320 230 L1320 260 L1300 270 L1280 260 L1280 230 Z" strokeDasharray="3 3" opacity="0.2" />
      </g>

      {/* ── Center: funnel convergence ── */}
      <g opacity="0.06" stroke="white" strokeWidth="0.5">
        <path d="M580 30 L720 220 L720 900" strokeDasharray="8 6" />
        <path d="M860 30 L720 220" strokeDasharray="8 6" />
        <path d="M520 80 L720 260" strokeDasharray="4 8" />
        <path d="M920 80 L720 260" strokeDasharray="4 8" />
        <path d="M500 140 L720 300" strokeDasharray="3 10" />
        <path d="M940 140 L720 300" strokeDasharray="3 10" />
        {[350, 450, 550, 650, 750].map((y) => (
          <line key={y} x1="705" y1={y} x2="735" y2={y} strokeDasharray="2 4" opacity="0.6" />
        ))}
        <circle cx="720" cy="220" r="35" strokeDasharray="4 4" />
        <circle cx="720" cy="220" r="18" strokeDasharray="2 3" />
        <circle cx="720" cy="220" r="4" fill="white" opacity="0.2" stroke="none" />
      </g>

      {/* ── Blueprint corners ── */}
      <g opacity="0.04" stroke="white" strokeWidth="0.5">
        <path d="M30 30 L30 90" /><path d="M30 30 L90 30" />
        <path d="M1410 30 L1410 90" /><path d="M1410 30 L1350 30" />
        <path d="M30 970 L30 910" /><path d="M30 970 L90 970" />
        <path d="M1410 970 L1410 910" /><path d="M1410 970 L1350 970" />
        <line x1="100" y1="50" x2="1340" y2="50" strokeDasharray="1 8" />
        <line x1="50" y1="100" x2="50" y2="900" strokeDasharray="1 8" />
        {/* Extra grid lines */}
        <line x1="100" y1="950" x2="1340" y2="950" strokeDasharray="1 8" />
        <line x1="1390" y1="100" x2="1390" y2="900" strokeDasharray="1 8" />
      </g>

      {/* ── Floating particles ── */}
      <g>
        {[
          { cx: 80, cy: 700, dur: "14s", r: 1.8, color: "white", op: 0.2 },
          { cx: 200, cy: 800, dur: "11s", r: 1.2, color: "white", op: 0.15 },
          { cx: 350, cy: 750, dur: "16s", r: 1.5, color: "#ef4444", op: 0.18 },
          { cx: 450, cy: 680, dur: "19s", r: 1, color: "#ef4444", op: 0.12 },
          { cx: 500, cy: 850, dur: "13s", r: 1.2, color: "white", op: 0.1 },
          { cx: 650, cy: 780, dur: "18s", r: 1.8, color: "white", op: 0.12 },
          { cx: 900, cy: 820, dur: "12s", r: 2, color: GOLD, op: 0.2 },
          { cx: 1050, cy: 900, dur: "15s", r: 1.5, color: GOLD, op: 0.18 },
          { cx: 1200, cy: 780, dur: "10s", r: 2.2, color: GOLD, op: 0.22 },
          { cx: 1350, cy: 850, dur: "14s", r: 1.2, color: GOLD, op: 0.15 },
          { cx: 720, cy: 700, dur: "20s", r: 1.3, color: "white", op: 0.08 },
          { cx: 150, cy: 500, dur: "17s", r: 1, color: "white", op: 0.1 },
          { cx: 1300, cy: 600, dur: "13s", r: 1.5, color: GOLD, op: 0.14 },
        ].map((p, i) => (
          <circle key={i} cx={p.cx} cy={p.cy} r={p.r} fill={p.color} opacity={p.op}>
            <animate attributeName="cy" values={`${p.cy};${p.cy - 550}`} dur={p.dur} repeatCount="indefinite" />
            <animate attributeName="opacity" values={`0;${p.op};0`} dur={p.dur} repeatCount="indefinite" />
          </circle>
        ))}
      </g>

      {/* ── Scanline sweep ── */}
      <rect x="0" y="0" width="1440" height="2" fill="white" opacity="0.025">
        <animate attributeName="y" values="-2;1000" dur="8s" repeatCount="indefinite" />
      </rect>
      {/* Second slower scanline */}
      <rect x="0" y="0" width="1440" height="1" fill={GOLD} opacity="0.015">
        <animate attributeName="y" values="1000;-2" dur="12s" repeatCount="indefinite" />
      </rect>
    </svg>
  );
}

/* ═══════════ LEAK DRIP CANVAS ═══════════ */
function LeakDrops({ active }) {
  const canvasRef = useRef(null);
  const dropsRef = useRef([]);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let raf;

    const resize = () => {
      canvas.width = canvas.offsetWidth * 2;
      canvas.height = canvas.offsetHeight * 2;
      ctx.scale(2, 2);
    };
    resize();

    const W = () => canvas.offsetWidth;
    const H = () => canvas.offsetHeight;

    const spawnDrop = () => ({
      x: 20 + Math.random() * (W() - 40),
      y: -10,
      vy: 0.3 + Math.random() * 0.5,
      r: 1 + Math.random() * 1.5,
      opacity: 0.12 + Math.random() * 0.2,
    });

    for (let i = 0; i < 8; i++) {
      const d = spawnDrop();
      d.y = Math.random() * H();
      dropsRef.current.push(d);
    }

    const draw = () => {
      ctx.clearRect(0, 0, W(), H());
      dropsRef.current.forEach((d) => {
        d.y += d.vy;
        if (d.y > H() + 10) Object.assign(d, spawnDrop());
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(239, 68, 68, ${d.opacity})`;
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(d.x, d.y - d.r);
        ctx.lineTo(d.x, d.y - d.r - 6 * d.vy);
        ctx.strokeStyle = `rgba(239, 68, 68, ${d.opacity * 0.35})`;
        ctx.lineWidth = d.r * 0.5;
        ctx.stroke();
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity: active ? 1 : 0, transition: "opacity 1s" }}
    />
  );
}

/* ═══════════ BORDER-SHINE CARD (cursor-following steel glow on border) ═══════════ */
function BorderShineCard({ children, className = "", style = {}, borderRadius = "1.5rem" }) {
  const outerRef = useRef(null);
  const glowRef = useRef(null);

  const handleMove = useCallback((e) => {
    if (!outerRef.current || !glowRef.current) return;
    const rect = outerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    glowRef.current.style.opacity = "1";
    glowRef.current.style.background = `radial-gradient(
      600px circle at ${x}px ${y}px,
      rgba(255,255,255,0.45) 0%,
      rgba(255,255,255,0.15) 20%,
      rgba(255,255,255,0.04) 40%,
      transparent 60%
    )`;
  }, []);

  const handleLeave = useCallback(() => {
    if (glowRef.current) glowRef.current.style.opacity = "0";
  }, []);

  return (
    <div
      ref={outerRef}
      className={className}
      style={{ ...style, position: "relative" }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      {/* The border-only glow layer */}
      <div
        ref={glowRef}
        className="pointer-events-none absolute -inset-[1px] z-30"
        style={{
          borderRadius,
          opacity: 0,
          transition: "opacity 0.3s ease",
          mask: `linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)`,
          WebkitMask: `linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)`,
          maskComposite: "exclude",
          WebkitMaskComposite: "xor",
          padding: "1.5px",
        }}
      />
      {/* Inner soft glow following cursor */}
      <div
        className="pointer-events-none absolute inset-0 z-20"
        style={{
          borderRadius,
          opacity: 0,
          transition: "opacity 0.4s ease",
        }}
        ref={(el) => {
          // share the move handler for inner glow
          if (!el) return;
          const parent = el.parentElement;
          const orig = parent.__innerGlow;
          if (orig) return;
          parent.__innerGlow = el;
          const obs = new MutationObserver(() => {});
          parent.addEventListener("mousemove", (e) => {
            const rect = parent.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            el.style.opacity = "1";
            el.style.background = `radial-gradient(400px circle at ${x}px ${y}px, rgba(255,255,255,0.025) 0%, transparent 60%)`;
          });
          parent.addEventListener("mouseleave", () => { el.style.opacity = "0"; });
        }}
      />
      {children}
    </div>
  );
}

/* ═══════════ STEP ROW WITH INSTANT HOVER ═══════════ */
function StepRow({ step, index, variant = "dark" }) {
  const isDark = variant === "dark";
  const rowRef = useRef(null);

  return (
    <div
      ref={rowRef}
      className="flex items-center gap-4 rounded-2xl px-5 py-4 cursor-default"
      style={{
        border: isDark
          ? "1px solid rgba(255,255,255,0.06)"
          : "1px solid rgba(0,0,0,0.05)",
        background: isDark
          ? "rgba(0,0,0,0.25)"
          : "rgba(255,255,255,0.55)",
        transition: "all 0.15s ease-out",
        transformOrigin: "center center",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget;
        if (isDark) {
          el.style.transform = "scale(1.025) translateX(4px)";
          el.style.borderColor = "rgba(255,255,255,0.15)";
          el.style.background = "rgba(255,255,255,0.05)";
          el.style.boxShadow = "0 2px 16px -4px rgba(255,255,255,0.06)";
        } else {
          el.style.transform = "scale(1.025) translateX(4px)";
          el.style.borderColor = `rgba(${GOLD_RGB},0.25)`;
          el.style.background = "rgba(255,255,255,0.85)";
          el.style.boxShadow = `0 4px 20px -6px rgba(${GOLD_RGB},0.12)`;
        }
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget;
        el.style.transform = "scale(1) translateX(0)";
        el.style.borderColor = isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.05)";
        el.style.background = isDark ? "rgba(0,0,0,0.25)" : "rgba(255,255,255,0.55)";
        el.style.boxShadow = "none";
      }}
    >
      <span
        className="font-heading"
        style={{
          fontSize: "0.8rem",
          minWidth: "1.2rem",
          color: isDark ? "rgba(255,255,255,0.25)" : GOLD,
          ...(isDark ? {} : { filter: "brightness(0.85)" }),
        }}
      >
        {String(index + 1).padStart(2, "0")}
      </span>
      <span
        className="font-heading text-lg font-bold"
        style={isDark ? {} : { color: "#1a1a1a" }}
      >
        {step}
      </span>
    </div>
  );
}

/* ═══════════ KEYFRAMES ═══════════ */
function InjectKeyframes() {
  useEffect(() => {
    const id = "value-leak-keyframes";
    if (document.getElementById(id)) return;
    const style = document.createElement("style");
    style.id = id;
    style.textContent = `
      @keyframes tooltipSweep {
        0% { background-position: -100% 0; }
        50% { background-position: 200% 0; }
        100% { background-position: -100% 0; }
      }
      @keyframes tooltipPulse {
        0%, 100% { opacity: 0.25; }
        50% { opacity: 0.7; }
      }
      @keyframes tooltipPulseGold {
        0%, 100% { opacity: 0.2; }
        50% { opacity: 0.6; }
      }
      @keyframes dotPing {
        0% { transform: scale(1); opacity: 0.4; }
        75%, 100% { transform: scale(2.4); opacity: 0; }
      }
      @keyframes dotGlow {
        0%, 100% { box-shadow: 0 0 6px 1px currentColor; }
        50% { box-shadow: 0 0 16px 5px currentColor; }
      }
      @keyframes dotGlowGold {
        0%, 100% { box-shadow: 0 0 6px 1px rgba(${GOLD_RGB},0.6); }
        50% { box-shadow: 0 0 18px 6px rgba(${GOLD_RGB},0.8); }
      }
      @keyframes barBlink {
        0%, 100% { opacity: 0.15; transform: scaleY(0.5); }
        50% { opacity: 0.85; transform: scaleY(1); }
      }
    `;
    document.head.appendChild(style);
    return () => { document.getElementById(id)?.remove(); };
  }, []);
  return null;
}

/* ═══════════ STATUS TOOLTIP ═══════════ */
function StatusTooltip({ variant = "leak", text }) {
  const isLeak = variant === "leak";
  const color = isLeak ? "#ef4444" : GOLD;
  const colorRgb = isLeak ? "239,68,68" : GOLD_RGB;
  const textColor = isLeak ? "rgba(239,68,68,0.85)" : "#1a1a1a";
  const pulseAnim = isLeak ? "tooltipPulse" : "tooltipPulseGold";
  const dotAnim = isLeak ? "dotGlow" : "dotGlowGold";

  return (
    <div data-status className="relative mt-6">
      <div
        className="relative rounded-2xl px-5 py-4 overflow-hidden"
        style={{
          background: `rgba(${colorRgb},${isLeak ? "0.05" : "0.07"})`,
          border: `1px solid rgba(${colorRgb},0.18)`,
          backdropFilter: "blur(8px)",
        }}
      >
        {/* Sweep glow on border */}
        <div
          className="absolute inset-0 rounded-[inherit] pointer-events-none"
          style={{
            padding: "1.5px",
            mask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
            WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
            maskComposite: "exclude",
            WebkitMaskComposite: "xor",
            background: `linear-gradient(90deg, transparent 0%, ${color} 30%, transparent 60%)`,
            backgroundSize: "200% 100%",
            animation: "tooltipSweep 3s ease-in-out infinite",
            opacity: 0.55,
          }}
        />
        {/* Inner ambient pulse */}
        <div
          className="absolute inset-0 rounded-[inherit] pointer-events-none"
          style={{
            boxShadow: `inset 0 0 30px -14px ${color}, 0 0 20px -10px ${color}`,
            animation: `${pulseAnim} 2.5s ease-in-out infinite`,
          }}
        />
        {/* Content */}
        <div className="relative z-10 flex items-center gap-3">
          <span className="relative flex h-2.5 w-2.5 shrink-0">
            <span className="absolute inline-flex h-full w-full rounded-full"
              style={{ backgroundColor: color, opacity: 0.4, animation: "dotPing 2s cubic-bezier(0,0,0.2,1) infinite" }} />
            <span className="absolute inline-flex h-full w-full rounded-full"
              style={{ backgroundColor: color, opacity: 0.2, animation: "dotPing 2s cubic-bezier(0,0,0.2,1) infinite 0.5s" }} />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: color, animation: `${dotAnim} 2s ease-in-out infinite` }} />
          </span>
          <span className="font-body text-sm" style={{ color: textColor }}>{text}</span>
          <div className="ml-auto flex gap-[3px]">
            {[0, 1, 2].map((i) => (
              <span key={i}
                style={{
                  display: "inline-block", width: "3px", height: "9px", borderRadius: "1.5px",
                  backgroundColor: color,
                  animation: `barBlink 1.5s ease-in-out infinite ${i * 0.2}s`,
                }} />
            ))}
          </div>
        </div>
      </div>
      {/* Notch glow */}
      <div className="flex justify-center -mt-px">
        <div style={{
          width: "50px", height: "3px", borderRadius: "0 0 4px 4px",
          background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
          animation: `${pulseAnim} 2.5s ease-in-out infinite`, opacity: 0.4,
        }} />
      </div>
    </div>
  );
}

/* ═══════════════════════ MAIN ═══════════════════════ */
export function ValueLeak() {
  const root = useRef(null);
  const leftCard = useRef(null);
  const rightCardInner = useRef(null);
  const [dripsActive, setDripsActive] = useState(false);

  /* 3D card shadows */
  const card3dDark = [
    "0 1px 0 0 rgba(255,255,255,0.04)",          // top highlight edge
    "0 -1px 0 0 rgba(0,0,0,0.5)",                // bottom shadow edge
    "inset 0 1px 0 0 rgba(255,255,255,0.05)",     // inner top bevel
    "inset 0 -1px 0 0 rgba(0,0,0,0.3)",           // inner bottom
    "0 8px 40px -12px rgba(0,0,0,0.6)",            // depth shadow
    "0 20px 60px -20px rgba(0,0,0,0.4)",           // far shadow
  ].join(", ");

  const card3dLight = [
    `0 1px 0 0 rgba(255,255,255,0.9)`,             // top highlight
    `0 -1px 0 0 rgba(0,0,0,0.08)`,                 // bottom edge
    `inset 0 1px 0 0 rgba(255,255,255,0.8)`,        // inner top bevel
    `inset 0 -1px 0 0 rgba(0,0,0,0.05)`,            // inner bottom
    `0 8px 40px -12px rgba(0,0,0,0.3)`,              // depth
    `0 25px 70px -25px rgba(${GOLD_RGB},0.15)`,      // golden far shadow
  ].join(", ");

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: "top 78%", once: true },
      });

      tl.fromTo("[data-heading]",
        { y: 80, opacity: 0, filter: "blur(14px)" },
        { y: 0, opacity: 1, filter: "blur(0px)", duration: 1.2, ease: "power3.out" }, 0);

      tl.fromTo("[data-eyebrow]",
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, 0.15);

      tl.fromTo("[data-body]",
        { y: 35, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: "power3.out" }, 0.35);

      tl.fromTo(leftCard.current,
        { x: -70, opacity: 0, scale: 0.94, rotateY: 4, filter: "blur(8px)" },
        { x: 0, opacity: 1, scale: 1, rotateY: 0, filter: "blur(0px)", duration: 1.1, ease: "power3.out" }, 0.5);

      tl.fromTo(rightCardInner.current,
        { x: 70, opacity: 0, scale: 0.94, rotateY: -4, filter: "blur(8px)" },
        { x: 0, opacity: 1, scale: 1, rotateY: 0, filter: "blur(0px)", duration: 1.1, ease: "power3.out" }, 0.65);

      tl.fromTo("[data-step]",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.35, ease: "power2.out", stagger: 0.06 }, 0.9);

      tl.fromTo("[data-status]",
        { y: 16, opacity: 0, scale: 0.92 },
        { y: 0, opacity: 1, scale: 1, duration: 0.7, ease: "back.out(1.4)", stagger: 0.15 }, 1.3);

      tl.call(() => setDripsActive(true), null, 1.2);

      tl.fromTo("[data-belief]",
        { y: 50, opacity: 0, filter: "blur(10px)" },
        { y: 0, opacity: 1, filter: "blur(0px)", duration: 1, ease: "power3.out" }, 1.6);

      gsap.matchMedia().add("(min-width: 768px)", () => {
        gsap.to("[data-bg-sketch]", {
          y: -80, ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 1.5 },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="value-leak" ref={root}
      className="relative bg-new-moon text-full-moon py-24 md:py-40 overflow-hidden"
      style={{ perspective: "1200px" }}>

      <InjectKeyframes />

      <div data-bg-sketch className="absolute inset-0"><CinematicBackground /></div>

      {/* Vignette layers */}
      <div className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse 85% 65% at 50% 35%, transparent 25%, rgba(0,0,0,0.5) 100%)" }} />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40"
        style={{ background: "linear-gradient(to bottom, var(--color-new-moon, #0a0a0a), transparent)" }} />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40"
        style={{ background: "linear-gradient(to top, var(--color-new-moon, #0a0a0a), transparent)" }} />

      <Container className="relative z-10">

        {/* ═══ Heading (original layout + sizes) ═══ */}
        <div className="max-w-3xl">
          
          <h2 data-heading className="font-heading text-4xl md:text-6xl font-bold tracking-tight mt-6 leading-[1.0]">
            The Value Leak
          </h2>
          <p data-body className="font-body text-lg text-lunar mt-8 leading-relaxed">
            The highest value of any project is decided at the planning stage — not rescued later in sales.
            When architecture, market intelligence, and positioning work in sequence instead of together,
            value quietly drains away.
          </p>
        </div>

        {/* ═══ Cards ═══ */}
        <div className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-6"
          style={{ transformStyle: "preserve-3d" }}>

          {/* ── LEFT: Traditional (3D dark card + border shine) ── */}
          <BorderShineCard
            className="rounded-3xl overflow-hidden"
            style={{
              background: "linear-gradient(170deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.015) 100%)",
              borderTop: "1px solid rgba(255,255,255,0.1)",
              borderLeft: "1px solid rgba(255,255,255,0.06)",
              borderRight: "1px solid rgba(255,255,255,0.03)",
              borderBottom: "1px solid rgba(0,0,0,0.3)",
              backdropFilter: "blur(16px)",
              boxShadow: card3dDark,
            }}
          >
            <div ref={leftCard} className="relative" style={{ padding: "clamp(1.5rem, 3vw, 2.5rem)" }}>
              <LeakDrops active={dripsActive} />
              <div className="relative z-10">
                <div className="flex items-center justify-between">
                  <span className="font-body text-xs uppercase tracking-widest text-lunar">Traditional flow</span>
                  <span className="font-body text-[10px] uppercase tracking-widest px-3 py-1 rounded-full text-lunar"
                    style={{ border: "1px solid rgba(255,255,255,0.12)", background: "rgba(255,255,255,0.03)" }}>
                    Sequential
                  </span>
                </div>
                <div className="mt-8 flex flex-col gap-3">
                  {TRADITIONAL.map((step, i) => (
                    <div key={step} data-step>
                      <StepRow step={step} index={i} variant="dark" />
                      {i < TRADITIONAL.length - 1 && (
                        <div className="flex justify-center py-1">
                          <svg width="2" height="16" viewBox="0 0 2 16" className="opacity-20">
                            <line x1="1" y1="0" x2="1" y2="16" stroke="white" strokeWidth="1" strokeDasharray="3 3" />
                          </svg>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <StatusTooltip variant="leak" text="Value leaks at every handoff." />
              </div>
            </div>
          </BorderShineCard>

          {/* ── RIGHT: Moon (3D off-white + border shine + golden tooltip) ── */}
          <BorderShineCard
            className="rounded-3xl overflow-hidden"
            style={{
              background: "linear-gradient(170deg, #F8F6F1 0%, #EEEBE3 100%)",
              borderTop: "1px solid rgba(255,255,255,0.95)",
              borderLeft: "1px solid rgba(255,255,255,0.5)",
              borderRight: "1px solid rgba(0,0,0,0.04)",
              borderBottom: "1px solid rgba(0,0,0,0.1)",
              boxShadow: card3dLight,
            }}
          >
            <div ref={rightCardInner} className="relative" style={{ padding: "clamp(1.5rem, 3vw, 2.5rem)" }}>
              {/* Noise */}
              <div className="pointer-events-none absolute inset-0 opacity-25 mix-blend-multiply"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.06'/%3E%3C/svg%3E")`,
                }}
              />
              {/* Gold accent line */}
              <div className="absolute top-0 left-6 right-6 h-[2px] rounded-full"
                style={{
                  background: `linear-gradient(90deg, transparent, ${GOLD} 30%, ${GOLD} 70%, transparent)`,
                  opacity: 0.4,
                }} />

              <div className="relative z-10">
                <div className="flex items-center justify-between">
                  <span className="font-body text-xs uppercase tracking-widest" style={{ color: "#1a1a1a" }}>
                    The Moon flow
                  </span>
                  <span className="font-body text-[10px] uppercase tracking-widest px-3 py-1 rounded-full"
                    style={{ background: GOLD, color: "#fcfcfc", fontWeight: 600 }}>
                    Unified
                  </span>
                </div>

                <div className="mt-8 flex flex-col gap-3">
                  {MOON.map((step, i) => (
                    <div key={step} data-step>
                      <StepRow step={step} index={i} variant="light" />
                      {i < MOON.length - 1 && (
                        <div className="flex justify-center py-1">
                          <svg width="2" height="16" viewBox="0 0 2 16">
                            <line x1="1" y1="0" x2="1" y2="16" stroke={GOLD} strokeWidth="1.5" strokeDasharray="3 3" opacity="0.35" />
                          </svg>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <StatusTooltip variant="gold" text="Value is captured." />
              </div>
            </div>
          </BorderShineCard>
        </div>

        {/* ═══ Belief ═══ */}
        <div className="mt-24 flex flex-col items-center text-center">
          <p data-belief className="font-heading text-3xl md:text-5xl font-bold leading-tight max-w-3xl">
            Value is either engineered early
            <br />    <span style={{ color: "#c82f2f" }}>or lost forever.</span>
          </p>
        </div>
      </Container>
    </section>
  );
}