import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { Container } from "../../primitives/Container";

gsap.registerPlugin(ScrollTrigger);

const GOLD = "#C8A97E";
const GOLD_RGB = "200,169,126";

const ENGINES = [
  {
    id: "product",
    n: "01",
    title: "Product Engineering",
    goal: "Design products people genuinely want.",
    body: "We improve the physical product itself — before a single wall is priced.",
    items: ["Architectural value audit", "Layout optimization", "Unit-mix strategy", "Sellability index"],
  },
  {
    id: "value",
    n: "02",
    title: "Value Engineering",
    goal: "Increase value per square foot.",
    body: "We maximize the financial outcome of every design decision through objective reasoning.",
    items: ["Premium layering", "Micro-market benchmarking", "Revenue uplift model"],
  },
  {
    id: "market",
    n: "03",
    title: "Market Engineering",
    goal: "Make product and perception work together.",
    body: "We ensure the way a project is positioned is earned by the product itself.",
    items: ["Positioning strategy", "Brand strategy", "Digital strategy", "Experience design"],
  },
];

/* ═══════════ BACKGROUND: three engines converging into one system ═══════════ */
function SystemBackground() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 1440 1100"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="uiGold" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={GOLD} stopOpacity="0.1" />
          <stop offset="100%" stopColor={GOLD} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Ambient light */}
      <circle cx="1250" cy="200" r="260" fill="url(#uiGold)">
        <animate attributeName="r" values="260;290;260" dur="11s" repeatCount="indefinite" />
      </circle>
      <circle cx="150" cy="850" r="220" fill="url(#uiGold)" opacity="0.6">
        <animate attributeName="r" values="220;245;220" dur="9s" repeatCount="indefinite" />
      </circle>

      {/* ── Engine 1 sketch: compass / architectural draft (top area) ── */}
      <g opacity="0.05" stroke="#0a0a0a" strokeWidth="0.6">
        <circle cx="150" cy="140" r="70" strokeDasharray="4 4" />
        <path d="M150 90 L172 190 L150 165 L128 190 Z" strokeDasharray="3 3" />
        <line x1="80" y1="140" x2="220" y2="140" strokeDasharray="1 6" opacity="0.5" />
        <line x1="150" y1="70" x2="150" y2="210" strokeDasharray="1 6" opacity="0.5" />
        {/* floor plan fragment */}
        <rect x="240" y="90" width="90" height="60" strokeDasharray="3 3" />
        <line x1="285" y1="90" x2="285" y2="150" strokeDasharray="2 3" opacity="0.6" />
        <line x1="240" y1="120" x2="330" y2="120" strokeDasharray="2 3" opacity="0.4" />
      </g>

      {/* ── Engine 2 sketch: rising value chart (mid-right) ── */}
      <g opacity="0.05" stroke="#0a0a0a" strokeWidth="0.6">
        <line x1="1080" y1="480" x2="1080" y2="380" strokeDasharray="1 5" opacity="0.4" />
        <line x1="1080" y1="480" x2="1280" y2="480" strokeDasharray="1 5" opacity="0.4" />
        <rect x="1100" y="440" width="20" height="40" fill="#0a0a0a" opacity="0.4" stroke="none" />
        <rect x="1135" y="415" width="20" height="65" fill={GOLD} opacity="0.2" stroke="none" />
        <rect x="1170" y="430" width="20" height="50" fill="#0a0a0a" opacity="0.3" stroke="none" />
        <rect x="1205" y="400" width="20" height="80" fill={GOLD} opacity="0.25" stroke="none" />
        <path d="M1110 445 L1145 418 L1180 435 L1215 405" stroke={GOLD} strokeWidth="0.8" strokeDasharray="3 3" opacity="0.5" />
        <circle cx="1215" cy="405" r="4" fill={GOLD} opacity="0.3" stroke="none" />
      </g>

      {/* ── Engine 3 sketch: market signal / broadcast (bottom-left) ── */}
      <g opacity="0.05" stroke="#0a0a0a" strokeWidth="0.6">
        <circle cx="130" cy="820" r="10" fill="#0a0a0a" opacity="0.3" stroke="none" />
        <circle cx="130" cy="820" r="30" strokeDasharray="3 3" />
        <circle cx="130" cy="820" r="55" strokeDasharray="3 4" opacity="0.6" />
        <circle cx="130" cy="820" r="80" strokeDasharray="3 5" opacity="0.35" />
        {/* Network nodes */}
        <circle cx="250" cy="760" r="4" fill={GOLD} opacity="0.3" stroke="none" />
        <circle cx="270" cy="850" r="3" fill="#0a0a0a" opacity="0.3" stroke="none" />
        <circle cx="220" cy="900" r="3.5" fill={GOLD} opacity="0.25" stroke="none" />
        <line x1="160" y1="800" x2="250" y2="760" strokeDasharray="2 4" opacity="0.4" />
        <line x1="160" y1="840" x2="270" y2="850" strokeDasharray="2 4" opacity="0.3" />
        <line x1="150" y1="850" x2="220" y2="900" strokeDasharray="2 4" opacity="0.3" />
      </g>

      {/* ── Converging lines: three engines → one system (center) ── */}
      <g opacity="0.06" stroke={GOLD} strokeWidth="0.7">
        <path d="M220 180 C450 300 550 500 700 560" strokeDasharray="4 7">
          <animate attributeName="stroke-dashoffset" values="0;-22" dur="5s" repeatCount="indefinite" />
        </path>
        <path d="M1150 460 C950 500 800 530 700 560" strokeDasharray="4 7">
          <animate attributeName="stroke-dashoffset" values="0;-22" dur="5.5s" repeatCount="indefinite" />
        </path>
        <path d="M230 850 C420 720 580 620 700 560" strokeDasharray="4 7">
          <animate attributeName="stroke-dashoffset" values="0;-22" dur="6s" repeatCount="indefinite" />
        </path>
      </g>

      {/* Convergence node */}
      <g opacity="0.08">
        <circle cx="700" cy="560" r="40" stroke={GOLD} strokeWidth="0.8" strokeDasharray="4 4" fill="none" />
        <circle cx="700" cy="560" r="20" stroke={GOLD} strokeWidth="0.6" strokeDasharray="2 3" fill="none" opacity="0.6" />
        <circle cx="700" cy="560" r="5" fill={GOLD} opacity="0.4" stroke="none">
          <animate attributeName="opacity" values="0.2;0.5;0.2" dur="3s" repeatCount="indefinite" />
        </circle>
      </g>

      {/* Blueprint corner marks */}
      <g opacity="0.03" stroke="#0a0a0a" strokeWidth="0.5">
        <path d="M30 30 L30 80" /><path d="M30 30 L80 30" />
        <path d="M1410 30 L1410 80" /><path d="M1410 30 L1360 30" />
        <path d="M30 1070 L30 1020" /><path d="M30 1070 L80 1070" />
        <path d="M1410 1070 L1410 1020" /><path d="M1410 1070 L1360 1070" />
      </g>

      {/* Floating particles */}
      <g>
        {[
          { cx: 400, cy: 300, dur: "15s", r: 1.3, color: GOLD, op: 0.15 },
          { cx: 900, cy: 200, dur: "13s", r: 1, color: "#0a0a0a", op: 0.08 },
          { cx: 600, cy: 900, dur: "17s", r: 1.5, color: GOLD, op: 0.12 },
          { cx: 1100, cy: 700, dur: "14s", r: 1, color: "#0a0a0a", op: 0.06 },
          { cx: 350, cy: 600, dur: "12s", r: 1.2, color: GOLD, op: 0.14 },
        ].map((p, i) => (
          <circle key={i} cx={p.cx} cy={p.cy} r={p.r} fill={p.color} opacity={p.op}>
            <animate attributeName="cy" values={`${p.cy};${p.cy - 400}`} dur={p.dur} repeatCount="indefinite" />
            <animate attributeName="opacity" values={`0;${p.op};0`} dur={p.dur} repeatCount="indefinite" />
          </circle>
        ))}
      </g>
    </svg>
  );
}

/* ═══════════ BORDER SHINE (adaptive to light/dark card state) ═══════════
   Smoothed with a lerp loop instead of snapping straight to the cursor —
   the glow now trails a little behind the pointer, which reads as slower
   and calmer rather than twitchy. */
function BorderShine({ isOpen }) {
  const glowRef = useRef(null);
  const wrapperRef = useRef(null);
  const stateRef = useRef({ tx: 0, ty: 0, cx: 0, cy: 0, raf: null, active: false });

  const applyFrame = useCallback(() => {
    const st = stateRef.current;
    const parent = wrapperRef.current?.parentElement;
    if (!parent || !glowRef.current) return;

    // Lower factor = more lag = smoother, slower-feeling motion.
    st.cx += (st.tx - st.cx) * 0.14;
    st.cy += (st.ty - st.cy) * 0.14;

    const color = isOpen ? "255,255,255" : GOLD_RGB;
    glowRef.current.style.background = `radial-gradient(450px circle at ${st.cx}px ${st.cy}px, rgba(${color},0.42) 0%, rgba(${color},0.12) 25%, transparent 55%)`;

    if (st.active || Math.abs(st.tx - st.cx) > 0.5 || Math.abs(st.ty - st.cy) > 0.5) {
      st.raf = requestAnimationFrame(applyFrame);
    } else {
      st.raf = null;
    }
  }, [isOpen]);

  const handleMove = useCallback((e) => {
    const parent = wrapperRef.current?.parentElement;
    if (!parent || !glowRef.current) return;
    const rect = parent.getBoundingClientRect();
    const st = stateRef.current;
    st.tx = e.clientX - rect.left;
    st.ty = e.clientY - rect.top;
    if (!st.active) {
      // First contact: snap the current position near the entry point so
      // the glow doesn't sweep in from a stale (0,0) corner.
      st.cx = st.tx;
      st.cy = st.ty;
    }
    st.active = true;
    glowRef.current.style.opacity = "1";
    if (!st.raf) st.raf = requestAnimationFrame(applyFrame);
  }, [applyFrame]);

  const handleLeave = useCallback(() => {
    stateRef.current.active = false;
    if (glowRef.current) glowRef.current.style.opacity = "0";
  }, []);

  useEffect(() => {
    const parent = wrapperRef.current?.parentElement;
    if (!parent) return;
    parent.addEventListener("mousemove", handleMove);
    parent.addEventListener("mouseleave", handleLeave);
    return () => {
      parent.removeEventListener("mousemove", handleMove);
      parent.removeEventListener("mouseleave", handleLeave);
      if (stateRef.current.raf) cancelAnimationFrame(stateRef.current.raf);
    };
  }, [handleMove, handleLeave]);

  return (
    <span ref={wrapperRef} style={{ display: "contents" }}>
      <div
        ref={glowRef}
        className="pointer-events-none absolute -inset-[1px] rounded-[inherit] z-30"
        style={{
          opacity: 0,
          transition: "opacity 0.45s ease",
          mask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          maskComposite: "exclude",
          WebkitMaskComposite: "xor",
          padding: "1.5px",
        }}
      />
    </span>
  );
}

export function UnifiedIntelligence() {
  const root = useRef(null);
  const [active, setActive] = useState(null);
  const [isTouch, setIsTouch] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);
  const cardRefs = useRef({});

  useEffect(() => {
    const handleTouch = () => setIsTouch(true);
    document.addEventListener("touchstart", handleTouch);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-eyebrow]",
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: root.current, start: "top 82%", once: true } }
      );
      gsap.fromTo(
        "[data-heading]",
        { y: 70, opacity: 0, filter: "blur(14px)" },
        { y: 0, opacity: 1, filter: "blur(0px)", duration: 1.2, ease: "power3.out",
          scrollTrigger: { trigger: root.current, start: "top 82%", once: true } }
      );
      gsap.fromTo(
        "[data-body]",
        { y: 35, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: root.current, start: "top 82%", once: true } }
      );

      gsap.utils.toArray("[data-engine-card]").forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: 60, opacity: 0, scale: 0.96, filter: "blur(6px)" },
          {
            y: 0, opacity: 1, scale: 1, filter: "blur(0px)",
            duration: 0.9, ease: "power3.out", delay: i * 0.08,
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          }
        );
      });

      gsap.fromTo(
        "[data-rail-line]",
        { scaleY: 0 },
        {
          scaleY: 1, ease: "none",
          scrollTrigger: { trigger: "[data-cards-wrap]", start: "top 75%", end: "bottom 70%", scrub: true },
        }
      );
    }, root);

    return () => {
      document.removeEventListener("touchstart", handleTouch);
      ctx.revert();
    };
  }, []);

  // Hover-intent delay: without this, a mouse simply passing over the row
  // on its way somewhere else (or a fast scroll under a fixed cursor —
  // see the Hero scroll guard) toggles cards open/closed instantly, and
  // each toggle changes this section's height, which visibly jolts
  // everything on the page below it. Waiting for the cursor to actually
  // settle for a beat before committing to open/close removes almost all
  // of that "flutter" while still feeling responsive to an intentional
  // hover.
  const hoverIntentRef = useRef(null);
  const HOVER_INTENT_MS = 110;

  const handleCardClick = (id) => {
    if (isTouch) setActive(active === id ? null : id);
  };
  const handleCardHover = (id) => {
    if (isTouch) return;
    clearTimeout(hoverIntentRef.current);
    hoverIntentRef.current = setTimeout(() => {
      setActive(id);
      setHoveredCard(id);
    }, HOVER_INTENT_MS);
  };
  const handleCardLeave = () => {
    if (isTouch) return;
    clearTimeout(hoverIntentRef.current);
    hoverIntentRef.current = setTimeout(() => {
      setActive(null);
      setHoveredCard(null);
    }, HOVER_INTENT_MS);
  };

  useEffect(() => () => clearTimeout(hoverIntentRef.current), []);

  /* Subtle 3D tilt on hover for closed cards — lerped rather than snapped
     directly to the cursor, and toned down in intensity, so it reads as
     smooth and gentle instead of fast and twitchy. */
  const tiltState = useRef({});

  const tiltFrame = (id) => {
    const st = tiltState.current[id];
    const el = cardRefs.current[id];
    if (!st || !el) return;

    st.cx += (st.tx - st.cx) * 0.12;
    st.cy += (st.ty - st.cy) * 0.12;

    const rotX = (-st.cy * 1.4).toFixed(2);
    const rotY = (st.cx * 1.4).toFixed(2);
    el.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-2px)`;

    if (st.active || Math.abs(st.tx - st.cx) > 0.002 || Math.abs(st.ty - st.cy) > 0.002) {
      st.raf = requestAnimationFrame(() => tiltFrame(id));
    } else {
      st.raf = null;
    }
  };

  const handleTilt = (e, id, isOpen) => {
    if (isOpen || isTouch) return;
    const el = cardRefs.current[id];
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;

    if (!tiltState.current[id]) {
      tiltState.current[id] = { tx: px, ty: py, cx: px, cy: py, raf: null, active: false };
    }
    const st = tiltState.current[id];
    const wasActive = st.active;
    st.tx = px;
    st.ty = py;
    st.active = true;
    if (!wasActive) {
      // Starting fresh: strip any lingering transform-transition that
      // resetTilt() left behind so the rAF loop drives transform with no
      // CSS transition fighting it.
      el.style.transition = "border-color 0.6s ease, background-color 0.6s ease, box-shadow 0.5s ease";
    }
    if (!st.raf) st.raf = requestAnimationFrame(() => tiltFrame(id));
  };

  const resetTilt = (id) => {
    const st = tiltState.current[id];
    if (st) st.active = false;
    const el = cardRefs.current[id];
    if (el) {
      el.style.transition = "transform 0.6s cubic-bezier(0.16,1,0.3,1), border-color 0.5s, background-color 0.5s, box-shadow 0.45s ease";
      el.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)";
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 8, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 500, damping: 30 } },
  };
  const blinkVariants = {
    initial: { backgroundColor: `rgba(${GOLD_RGB}, 0)` },
    blink: {
      backgroundColor: [`rgba(${GOLD_RGB}, 0)`, `rgba(${GOLD_RGB}, 0.15)`, `rgba(${GOLD_RGB}, 0)`],
      transition: { duration: 0.8, ease: "easeInOut", times: [0, 0.5, 1] },
    },
  };

  return (
    <section
      id="unified-intelligence"
      ref={root}
      className="relative bg-craterlight text-new-moon py-24 md:py-40 overflow-hidden"
    >
      <div className="absolute inset-0">
        <SystemBackground />
      </div>

      {/* soft top/bottom fade to keep sketch from hard-cutting */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24"
        style={{ background: "linear-gradient(to bottom, var(--color-craterlight, #F5F2EC), transparent)" }} />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24"
        style={{ background: "linear-gradient(to top, var(--color-craterlight, #F5F2EC), transparent)" }} />

      <Container className="relative z-10">
        {/* Heading */}
        <div className="max-w-3xl">
          <p data-eyebrow className="font-body text-xs uppercase tracking-[0.3em] text-ash/60">
            Unified Intelligence
          </p>
          <h2 data-heading className="font-heading text-4xl md:text-6xl font-bold tracking-tight mt-6 leading-[1.0]">
            Three engines.<br />One system.
          </h2>
          <p data-body className="font-body text-lg text-ash/80 mt-8 leading-relaxed">
            Most firms specialize in one discipline. Moon fuses architecture,
            <span className="text-gold-500 font-medium" style={{ color: GOLD }}> analytics</span>, and market
            intelligence into a single decision-making system — so nothing is left to instinct.
          </p>
        </div>

        {/* Cards with connecting rail */}
        <div data-cards-wrap className="mt-16 relative">
          {/* Vertical rail connecting the three engines into "one system" */}
          <div className="absolute left-[27px] top-3 bottom-3 w-px hidden md:block" style={{ background: "rgba(10,10,10,0.08)" }}>
            <div
              data-rail-line
              className="absolute inset-0 origin-top"
              style={{
                width: "2px",
                marginLeft: "-0.5px",
                background: `linear-gradient(180deg, ${GOLD}, rgba(${GOLD_RGB},0.3))`,
                borderRadius: "1px",
                boxShadow: `0 0 10px 0 rgba(${GOLD_RGB},0.4)`,
              }}
            />
          </div>

          <div className="flex flex-col gap-3 md:pl-16">
            {ENGINES.map((e, index) => {
              const isOpen = active === e.id;
              const isFirst = index === 0;
              const isHovered = hoveredCard === e.id;

              return (
                // The outer motion.div carries `layout`: when this card's
                // height changes (accordion open/close), Framer measures the
                // before/after position of every sibling with `layout` and
                // animates the difference (FLIP), so the row glides into its
                // new spot instead of the browser silently reflowing it in
                // one frame — that instant reflow is what read as "flutter."
                // The inner [data-engine-card] div stays the GSAP entrance
                // target so the one-time scroll-in animation isn't affected.
                <motion.div
                  key={e.id}
                  layout
                  transition={{ layout: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
                  className="relative"
                >
                <div data-engine-card className="relative">
                  {/* Rail node (desktop) */}
                  <div
                    className="absolute -left-16 top-6 z-20 hidden md:grid h-8 w-8 place-items-center rounded-full transition-all duration-500"
                    style={{
                      border: `1.5px solid ${isOpen ? GOLD : "rgba(10,10,10,0.15)"}`,
                      background: isOpen ? "#0a0a0a" : "var(--color-craterlight, #F5F2EC)",
                      boxShadow: isOpen ? `0 0 16px -2px rgba(${GOLD_RGB},0.5)` : "none",
                    }}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full transition-colors duration-500"
                      style={{ background: isOpen ? GOLD : "rgba(10,10,10,0.25)" }}
                    />
                  </div>

                  <motion.div
                    ref={(el) => (cardRefs.current[e.id] = el)}
                    onClick={() => handleCardClick(e.id)}
                    onMouseEnter={() => handleCardHover(e.id)}
                    onMouseLeave={() => { handleCardLeave(); resetTilt(e.id); }}
                    onMouseMove={(ev) => handleTilt(ev, e.id, isOpen)}
                    className={`relative rounded-2xl border transition-colors duration-500 cursor-pointer overflow-hidden will-change-transform
                      ${isOpen ? "bg-[#0a0a0a] border-transparent" : "bg-white border-ash/10"}
                    `}
                    style={{
                      transformStyle: "preserve-3d",
                      // Transform is intentionally left out here: it's driven
                      // frame-by-frame by the rAF tilt loop, and a CSS
                      // transition on the same property would fight that,
                      // producing a laggy double-smoothed feel. resetTilt()
                      // adds a transform transition back in temporarily just
                      // for the "settle back to neutral" moment on mouse-leave.
                      transition: "border-color 0.6s ease, background-color 0.6s ease, box-shadow 0.5s ease",
                      boxShadow: isOpen
                        ? `0 1px 0 0 rgba(255,255,255,0.05), 0 20px 60px -20px rgba(0,0,0,0.5), 0 0 40px -15px rgba(${GOLD_RGB},0.25)`
                        : isHovered
                          ? `0 12px 30px -10px rgba(10,10,10,0.12), 0 4px 10px -4px rgba(${GOLD_RGB},0.15)`
                          : `0 2px 8px -4px rgba(10,10,10,0.06)`,
                    }}
                  >
                    <BorderShine isOpen={isOpen} />

                    {/* Large number in background on hover */}
                    {isHovered && !isOpen && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 0.05, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        className="absolute -right-2 -top-2 text-[200px] md:text-[280px] font-heading font-bold text-ash/20 pointer-events-none select-none leading-none"
                      >
                        {e.n}
                      </motion.div>
                    )}

                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 0.04, scale: 1 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="absolute -right-2 -top-2 text-[200px] md:text-[280px] font-heading font-bold text-white pointer-events-none select-none leading-none"
                      >
                        {e.n}
                      </motion.div>
                    )}

                    {/* Content */}
                    <div className="relative z-10 p-5 md:p-7">
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-baseline gap-3 md:gap-5">
                          <span
                            className="font-heading text-xs transition-colors duration-500"
                            style={{ color: isOpen ? GOLD : "rgba(10,10,10,0.4)" }}
                          >
                            {e.n}
                          </span>
                          <h3
                            className="font-heading text-xl md:text-2xl lg:text-3xl font-bold transition-colors duration-500"
                            style={{ color: isOpen ? "#fff" : "inherit" }}
                          >
                            {e.title}
                          </h3>
                        </div>
                        <motion.span
                          className="grid h-8 w-8 md:h-9 md:w-9 shrink-0 place-items-center rounded-full border-2 text-lg font-light transition-colors duration-500"
                          style={{
                            borderColor: isOpen ? GOLD : "rgba(10,10,10,0.15)",
                            background: isOpen ? `rgba(${GOLD_RGB},0.1)` : "transparent",
                            color: isOpen ? GOLD : "rgba(10,10,10,0.5)",
                          }}
                          animate={{ rotate: isOpen ? 45 : 0 }}
                          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        >
                          +
                        </motion.span>
                      </div>

                      <AnimatePresence mode="wait">
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], opacity: { duration: 0.4 } }}
                            className="overflow-hidden"
                          >
                            <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr] gap-4 pt-4 border-t border-white/10 mt-3">
                              <div>
                                <p className="font-heading text-base md:text-lg font-bold" style={{ color: GOLD }}>
                                  {e.goal}
                                </p>
                                <p className="font-body text-xs md:text-sm text-white/60 mt-1.5 leading-relaxed max-w-sm">
                                  {e.body}
                                </p>
                              </div>

                              <motion.div
                                className="grid grid-cols-2 gap-1.5 md:gap-2"
                                variants={containerVariants}
                                initial="hidden"
                                animate="visible"
                              >
                                {e.items.map((it, idx) => (
                                  <motion.div
                                    key={it}
                                    variants={itemVariants}
                                    className="relative rounded-lg border border-white/10 bg-white/5 px-3 py-2 md:px-3.5 md:py-2.5 overflow-hidden"
                                    whileHover={{
                                      borderColor: GOLD,
                                      backgroundColor: `rgba(${GOLD_RGB}, 0.08)`,
                                      transition: { duration: 0.2 },
                                    }}
                                  >
                                    {isFirst && idx === 0 && (
                                      <motion.div
                                        variants={blinkVariants}
                                        initial="initial"
                                        animate="blink"
                                        className="absolute inset-0 rounded-lg"
                                      />
                                    )}
                                    <span className="font-body text-xs md:text-sm text-white/90 relative z-10">
                                      {it}
                                    </span>
                                    <motion.div
                                      className="absolute inset-0 -translate-x-full"
                                      style={{ background: `linear-gradient(90deg, transparent, rgba(${GOLD_RGB},0.06), transparent)` }}
                                      whileHover={{ x: "100%", transition: { duration: 0.6, ease: "easeInOut" } }}
                                    />
                                  </motion.div>
                                ))}
                              </motion.div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.div>
                </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}