import { useRef, useEffect, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "motion/react";
import { Container } from "../../primitives/Container";
import { HeroBackground } from "./HeroBackground";
import { CitySketch } from "./CitySketch";
import { EASE } from "../../../lib/motion";

/*
  Moon Advisory — Hero v2
  ------------------------
  Layout now follows the centred template: eyebrow / headline / paragraph / CTA
  all centre-aligned on the axis, with the skyline sitting beneath as a valley.

  Changes in this pass:
  - Centred composition (was left-aligned, max-w-4xl).
  - Mobile top padding cut right down. The section is min-h-screen + flex
    items-center, so heavy pt- was pushing content well below centre on phones.
    Now pt-24 on mobile (just clears the floating nav) scaling to pt-32 on md+.
  - Headline steps down to text-[2.5rem] on the smallest screens so three lines
    don't wrap into six.
  - CTA rebuilt to match the navbar button exactly: 2px border, 3px inset fill
    that FADES in and out (opacity, not a sweep), text colour crossfading with
    it. Replaces MagneticButton here so the two primary buttons on the page
    behave identically.
  - MagneticButton import removed — if nothing else on this page uses it, that's
    one less component on the critical path.
  - CTA now shows a pointer cursor on hover, and the scroll-to-method handler
    is hardened: it re-measures on click (not on a stale ref), retries once on
    the next frame in case Lenis/layout hasn't settled, and falls back to
    scrollIntoView if getBoundingClientRect ever comes back zeroed.

  Requires: the MoonMethod section further down this page must carry id="method"
  for the CTA scroll to resolve. See handleDiscover().
*/

/* Softens the sketch's top edge by dissolving its own alpha — no paint, so it
   never creates a seam against whatever is behind it. */
const SKETCH_MASK =
  "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.35) 18%, rgba(0,0,0,0.8) 38%, #000 55%)";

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

/* Same interaction model as the navbar CTA: bordered pill, inset fill that
   crossfades in/out. No sweep, no shine — pure opacity, both directions.
   cursor-pointer added explicitly since a <button> with no default cursor
   override can render as default/text cursor in some resets. */
function HeroCta({ onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative inline-flex cursor-pointer items-center gap-2.5 rounded-full border-2 border-white px-7 py-3 font-body text-sm font-semibold tracking-[0.04em] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03] active:scale-[0.98]"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-[3px] rounded-full bg-white opacity-0 transition-opacity duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100"
      />
      <span className="relative z-10 text-white transition-colors duration-300 group-hover:text-new-moon">
        {children}
      </span>
      <span className="relative z-10 text-white transition-[color,transform] duration-300 group-hover:translate-x-0.5 group-hover:text-new-moon">
        &rarr;
      </span>
    </button>
  );
}

export function Hero() {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();

  // the scroll-linked opacity fade reads badly on phones — the viewport is
  // short, so the hero starts dissolving almost immediately after the first
  // flick. Disabled below md; desktop keeps it.
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const apply = () => setIsMobile(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const gridY = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const sketchY = useTransform(scrollYProgress, [0, 1], [0, -60]);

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

  // ── Pointer-events guard for the duration of a programmatic scroll ──
  //
  // Bug this fixes: during the smooth-scroll animation triggered by this
  // button, the user's cursor stays visually fixed on screen while the
  // page content moves underneath it. The browser still re-runs hit
  // testing as that content moves, so the cursor "meets" whatever element
  // now happens to be under it and fires a normal mouseenter — even though
  // the user never touched the mouse. Downstream, UnifiedIntelligence's
  // cards expand on hover, which grows that section's height. Since the
  // browser's scroll animation targets a fixed pixel offset computed
  // up-front, a mid-flight height change below the current scroll position
  // shifts the actual location of the target, and the animation stalls or
  // lands short — visually, "the page stops at that section."
  //
  // Fix: block pointer events on the whole document for the lifetime of
  // the scroll animation, so nothing further down the page can react to
  // the cursor's apparent position while we're mid-scroll. This is a
  // one-line CSS class, not a rewrite of every section's hover logic, and
  // it protects any future hover-driven section the same way.
  const SCROLL_GUARD_CLASS = "is-programmatic-scrolling";
  const SCROLL_GUARD_STYLE_ID = "programmatic-scroll-guard-style";
  const SCROLL_GUARD_FALLBACK_MS = 1200;

  const ensureScrollGuardStyle = () => {
    if (document.getElementById(SCROLL_GUARD_STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = SCROLL_GUARD_STYLE_ID;
    style.textContent = `
      .${SCROLL_GUARD_CLASS}, .${SCROLL_GUARD_CLASS} * {
        pointer-events: none !important;
      }
    `;
    document.head.appendChild(style);
  };

  const withScrollGuard = (runScroll) => {
    ensureScrollGuardStyle();
    document.documentElement.classList.add(SCROLL_GUARD_CLASS);

    let released = false;
    const release = () => {
      if (released) return;
      released = true;
      document.documentElement.classList.remove(SCROLL_GUARD_CLASS);
      window.removeEventListener("scrollend", release);
    };

    // Prefer the real 'scrollend' event where supported (modern Chrome/
    // Firefox) so the guard lifts the instant motion actually stops.
    // Safari doesn't fire it reliably yet, so a timeout fallback always
    // runs alongside it — whichever fires first wins, the other is a
    // no-op via the `released` guard.
    window.addEventListener("scrollend", release, { once: true });
    setTimeout(release, SCROLL_GUARD_FALLBACK_MS);

    runScroll();
  };

  // Smooth-scroll to the MoonMethod section on this same page.
  //
  // IMPORTANT: if a virtual-scroll library (Lenis, Locomotive Scroll, etc.)
  // is running on this page, window.scrollTo is the wrong tool. Those
  // libraries move content with a transform and re-sync scroll position
  // every animation frame from their own internal state — so a manual
  // window.scrollTo gets stomped on the very next tick, and the page
  // settles wherever Lenis's own model says it should, not where we asked.
  // In practice that shows up as landing noticeably short: often almost
  // exactly one section early, since the offset is roughly the distance
  // Lenis "catches up" over. window.scrollY also can't be trusted as the
  // source of truth in that setup, which is what made the old offset math
  // drift.
  //
  // Fix: look for a Lenis instance on window first and drive it directly.
  // Lenis is commonly exposed as window.lenis by whatever sets it up (see
  // the app's scroll-provider/root layout) — if it's exposed under a
  // different name in this codebase, update LENIS_GLOBAL_KEYS below.
  // Only fall through to native scrollIntoView when no such instance is
  // found, i.e. the page is on normal browser scroll.
  const LENIS_GLOBAL_KEYS = ["lenis", "__lenis"];

  const getLenis = () => {
    for (const key of LENIS_GLOBAL_KEYS) {
      const instance = window[key];
      if (instance && typeof instance.scrollTo === "function") return instance;
    }
    return null;
  };

  const handleDiscover = () => {
    const target = document.getElementById("method");
    if (!target) return;

    withScrollGuard(() => {
      const lenis = getLenis();

      if (lenis) {
        // Let Lenis do the measuring + scrolling — it knows its own
        // transform offset, so this lands exactly on target instead of
        // racing window.scrollTo against Lenis's raf loop.
        lenis.scrollTo(target, {
          offset: -80,
          duration: reduceMotion ? 0 : undefined, // undefined = Lenis default
          immediate: reduceMotion,
        });
        return;
      }

      // No virtual-scroll library detected — normal browser scroll applies,
      // so window.scrollTo + getBoundingClientRect is reliable here.
      const scrollToTarget = () => {
        const rect = target.getBoundingClientRect();
        const isMeasured = rect.top !== 0 || rect.bottom !== 0;
        if (!isMeasured) return false;

        const top = rect.top + window.scrollY - 80;
        window.scrollTo({ top, behavior: reduceMotion ? "auto" : "smooth" });
        return true;
      };

      if (scrollToTarget()) return;

      // Layout wasn't ready yet — try again next frame, then fall back.
      requestAnimationFrame(() => {
        if (scrollToTarget()) return;
        target.scrollIntoView({
          behavior: reduceMotion ? "auto" : "smooth",
          block: "start",
        });
      });
    });
  };

  return (
    <section
      ref={ref}
      // items-start (not items-center) is the key change: vertical centring was
      // dropping the copy straight into the skyline. Now the block is pinned to
      // a controlled distance below the nav and the sketch sits clear beneath it.
      // pt values are tuned to just clear the floating pill (~72px mobile,
      // ~88px desktop) plus a small breathing gap.
      className="relative flex min-h-screen items-start justify-center overflow-hidden bg-new-moon pb-32 pt-28 text-full-moon sm:pt-32 md:pt-36 lg:pt-40"
    >
      <HeroBackground
        gridY={gridY}
        glowY={glowY}
        lightX={lightX}
        lightY={lightY}
        reduceMotion={reduceMotion}
      />

      {/* the drawing city — anchored bottom, behind the copy.
          The top edge is softened with a CSS MASK, not an overlaid gradient
          div. An overlay painted solid new-moon over the HeroBackground grid,
          which is what produced the visible horizontal seam on phones. A mask
          paints nothing — it just dissolves the sketch's own alpha. */}
      <motion.div
        style={{
          y: sketchY,
          opacity: isMobile ? 1 : fade,
          WebkitMaskImage: SKETCH_MASK,
          maskImage: SKETCH_MASK,
        }}
        className="pointer-events-none absolute inset-x-0 -bottom-[5vh] z-[1] h-[46vh] sm:-bottom-[6vh] sm:h-[56vh] md:-bottom-[8vh] md:h-[66vh]"
      >
        <CitySketch className="h-full w-full" reduceMotionOverride={reduceMotion} />
      </motion.div>

      <Container className="relative z-10">
        <motion.div
          style={{ y: contentY, opacity: isMobile ? 1 : fade }}
          className="mx-auto flex max-w-3xl flex-col items-center text-center"
        >
          {/* eyebrow */}
          <div className="mb-6 flex items-center gap-4 md:mb-7">
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
              className="hidden h-px w-10 origin-right bg-ash sm:block"
            />
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="font-body text-[10px] uppercase tracking-[0.3em] text-ash sm:text-xs"
            >
              Unified Intelligence for Real Estate
            </motion.p>
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
              className="hidden h-px w-10 origin-left bg-ash sm:block"
            />
          </div>

          {/* headline — wraps on small phones (where forcing one line made the
              type tiny), then locks to a single non-wrapping row from sm up
              where there's width for it. The nowrap is applied per-line only
              at sm+, so it never leaks to other sections' headings. */}
          <h1 className="font-heading text-[2.15rem] font-bold leading-[1.08] tracking-tight sm:text-[clamp(2rem,5.4vw,3.9rem)]">
            <MaskWord delay={0.35} reduceMotion={reduceMotion} className="sm:whitespace-nowrap">
              Between design & demand
            </MaskWord>
            <MaskWord delay={0.48} className="text-ash sm:whitespace-nowrap" reduceMotion={reduceMotion}>
              lies an untapped value.
            </MaskWord>
          </h1>

          {/* supporting */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.9 }}
            className="mt-6 max-w-xl font-body text-base leading-relaxed text-ash md:mt-7 md:text-lg"
          >
            Moon helps developers identify, engineer, and capture value before construction begins.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 1.1 }}
            className="mt-8 md:mt-10"
          >
            <HeroCta onClick={handleDiscover}>Discover How</HeroCta>
          </motion.div>
        </motion.div>
      </Container>

      {/* scroll cue
      <motion.div
        style={{ opacity: isMobile ? 1 : fade }}
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 md:bottom-8"
      >
        <span className="font-body text-[10px] uppercase tracking-[0.3em] text-ash">Scroll</span>
        <div className="relative h-10 w-px bg-full-moon/15">
          <motion.span
            className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-signal"
            animate={reduceMotion ? {} : { top: ["0%", "80%", "0%"] }}
            transition={{ duration: 2.2, repeat: reduceMotion ? 0 : Infinity, ease: EASE }}
          />
        </div>
      </motion.div> */}
    </section>
  );
}