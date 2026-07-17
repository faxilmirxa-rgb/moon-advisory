import { useRef, useState, useEffect } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useInView,
  useReducedMotion,
  animate,
} from "motion/react";
import { Link } from "react-router-dom";
import { Container } from "../../primitives/Container";
import { MagneticButton } from "../../ui/MagneticButton";
import { HeroBackground } from "./HeroBackground";
import { EASE } from "../../../lib/motion";

function MaskWord({ children, delay = 0, className = "", reduceMotion }) {
  return (
    <span className="block overflow-hidden pb-[0.12em]">
      <motion.span
        initial={reduceMotion ? { opacity: 0 } : { y: "110%", opacity: 0, filter: "blur(8px)" }}
        animate={reduceMotion ? { opacity: 1 } : { y: "0%", opacity: 1, filter: "blur(0px)" }}
        transition={{ duration: 1, ease: EASE, delay }}
        className={`block ${className}`}
      >
        {children}
      </motion.span>
    </span>
  );
}

function AnimatedStat({ value, suffix = "%", direction, label, delay }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.2,
      ease: EASE,
      delay: 0.1,
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return controls.stop;
  }, [inView, value]);

  const sign = display > 0 ? "+" : display < 0 ? "−" : "";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: EASE, delay }}
      className="group relative flex-1 border-t border-full-moon/15 pt-5"
    >
      <span className="absolute -top-px left-0 h-px w-0 bg-signal transition-all duration-500 ease-out group-hover:w-full" />
      <div className="flex items-baseline gap-2">
        <div className="font-heading text-5xl md:text-6xl font-bold text-full-moon leading-none tabular-nums">
          {sign}
          {Math.abs(display)}
          {suffix}
        </div>
        <span className="text-signal text-lg leading-none" aria-hidden="true">
          {direction === "down" ? "↓" : "↑"}
        </span>
      </div>
      <p className="font-body text-sm text-ash mt-3 max-w-[16rem]">{label}</p>
    </motion.div>
  );
}

export function Hero() {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const gridY = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, 140]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const lightX = useSpring(mx, { stiffness: 40, damping: 20, mass: 0.5 });
  const lightY = useSpring(my, { stiffness: 40, damping: 20, mass: 0.5 });

  useEffect(() => {
    if (reduceMotion) return;
    const onMove = (e) => {
      mx.set(e.clientX);
      my.set(e.clientY);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [reduceMotion, mx, my]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen overflow-hidden bg-new-moon text-full-moon flex items-center pt-28 pb-16"
    >
      <HeroBackground gridY={gridY} glowY={glowY} lightX={lightX} lightY={lightY} reduceMotion={reduceMotion} />

      <Container className="relative z-10">
        <motion.div style={{ y: contentY, opacity: fade }} className="max-w-4xl">
          {/* eyebrow */}
          <div className="flex items-center gap-4 mb-8">
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
              className="block h-px w-12 bg-ash origin-left"
            />
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="font-body text-xs uppercase tracking-[0.3em] text-ash"
            >
              Unified Intelligence for Real Estate
            </motion.p>
          </div>

          {/* headline */}
          <h1 className="font-heading font-bold text-5xl md:text-7xl lg:text-[5.25rem] leading-[0.98] tracking-tight">
            <MaskWord delay={0.35} reduceMotion={reduceMotion}>Between design and</MaskWord>
            <MaskWord delay={0.45} reduceMotion={reduceMotion}>demand lies</MaskWord>
            <MaskWord delay={0.55} className="text-ash" reduceMotion={reduceMotion}>untapped value.</MaskWord>
          </h1>

          {/* supporting */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.95 }}
            className="font-body text-lg md:text-xl text-ash mt-8 max-w-xl leading-relaxed"
          >
            Moon helps developers identify, engineer, and capture value before construction begins.
          </motion.p>

          {/* stats */}
          <div className="mt-14 flex flex-col sm:flex-row gap-8 sm:gap-14 max-w-xl">
            <AnimatedStat value={-5} direction="down" label="Units sold, even as prices climbed — the value gap." delay={1.15} />
            <AnimatedStat value={11} direction="up" label="Rise in price per sq ft, with demand falling behind." delay={1.3} />
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 1.45 }}
            className="mt-14 flex flex-wrap items-center gap-8"
          >
            <MagneticButton to="/approach" variant="moon">Discover How</MagneticButton>
            <Link
              to="/value-leak"
              className="group font-body text-sm text-ash hover:text-full-moon transition-colors duration-300"
            >
              <span className="border-b border-transparent group-hover:border-full-moon/40 pb-0.5 transition-colors duration-300">
                See the data
              </span>
              <span className="ml-1 inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
          </motion.div>
        </motion.div>
      </Container>

      {/* scroll cue */}
      <motion.div style={{ opacity: fade }} className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
        <span className="font-body text-[10px] uppercase tracking-[0.3em] text-ash">Scroll</span>
        <div className="relative h-10 w-px bg-full-moon/15">
          <motion.span
            className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-signal"
            animate={reduceMotion ? {} : { top: ["0%", "80%", "0%"] }}
            transition={{ duration: 2.2, repeat: reduceMotion ? 0 : Infinity, ease: EASE }}
          />
        </div>
      </motion.div>
    </section>
  );
}
