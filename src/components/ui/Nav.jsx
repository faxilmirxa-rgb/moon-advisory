import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { NAV_LINKS, NAV_CTA } from "../../lib/nav-links";
import logo from "../../assets/logo.svg";

/*
  Moon Advisory — Navigation v5
  ------------------------------
  Changes in this pass:
  - Pill background no longer has a lighter/more-transparent "unscrolled"
    state. It's always the same solid dark pill (previously only shown after
    scrolling past 20px) — this fixes the washed-out gray look you were
    getting on route change / before scrolling on light pages.
  - Nav link text is now literally text-white (not the token text-full-moon,
    which is an off-white and was reading duller than intended).
  - CTA rebuilt again: kept the inset-gap/border style from before, added a
    "mirror shine" — a soft diagonal light streak that sweeps across the
    filled button shortly after the fill lands (delay-150), using
    mix-blend-mode: overlay so it reads as a reflection rather than a flat
    stripe.

  Tokens still assumed: bg-new-moon (near-black), text-ash (secondary gray),
  brass (#C9A227) as the single accent (active-link dot/underline + ambient
  bloom only).
  Fonts: font-heading = Rethink Sans, font-body = Poppins.
*/

const EASE = [0.16, 1, 0.3, 1];
const BRASS = "#C9A227";

/* ---------- scroll direction + "near top" guard (still used to hide/reveal) ---------- */
function useScrollHide() {
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    const update = () => {
      const y = window.scrollY;
      if (y < 80) {
        setHidden(false);
      } else if (y > lastY.current + 8) {
        setHidden(true);
      } else if (y < lastY.current - 8) {
        setHidden(false);
      }
      lastY.current = y;
      ticking.current = false;
    };
    const onScroll = () => {
      if (!ticking.current) {
        ticking.current = true;
        requestAnimationFrame(update);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return { hidden };
}

/* ---------- adaptive light/dark theme based on what's behind the nav ----------
   Tag any section in your pages like:
     <section data-nav-theme="light" className="bg-full-moon">...</section>
   Untagged sections, or data-nav-theme="dark", are treated as dark (the
   default, solid pill you now always see). */
function useNavTheme() {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    const sections = document.querySelectorAll("[data-nav-theme]");
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) {
          setTheme(visible.target.dataset.navTheme === "light" ? "light" : "dark");
        }
      },
      { rootMargin: "-96px 0px -85% 0px", threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return theme;
}

/* ---------- hamburger that morphs into an X ---------- */
function HamburgerIcon({ open, isLight }) {
  const reduce = useReducedMotion();
  const t = reduce ? { duration: 0 } : { duration: 0.35, ease: EASE };
  const barClass = isLight ? "bg-new-moon" : "bg-white";
  return (
    <span className="relative flex h-4 w-5 flex-col items-center justify-center">
      <motion.span
        className={`absolute h-px w-5 transition-colors duration-500 ${barClass}`}
        animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -5 }}
        transition={t}
      />
      <motion.span
        className={`absolute h-px w-5 transition-colors duration-500 ${barClass}`}
        animate={open ? { opacity: 0, x: 6 } : { opacity: 1, x: 0 }}
        transition={{ duration: reduce ? 0 : 0.2 }}
      />
      <motion.span
        className={`absolute h-px w-5 transition-colors duration-500 ${barClass}`}
        animate={open ? { rotate: -45, y: 0 } : { rotate: 0, y: 5 }}
        transition={t}
      />
    </span>
  );
}

/* ---------- desktop link: pure white text, glow bloom + underline draw ---------- */
function DeskLink({ to, label, isLight }) {
  const { pathname } = useLocation();
  const active = to === "/" ? pathname === "/" : pathname.startsWith(to);
  const base = isLight
    ? "text-new-moon/65 group-hover:text-new-moon"
    : "text-white/75 group-hover:text-white";

  return (
    <Link to={to} className="group relative inline-block py-1">
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 scale-75 rounded-full opacity-0 blur-lg transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[2.2] group-hover:opacity-25"
        style={{ backgroundColor: BRASS }}
      />
      <span
        className={`relative z-10 font-body text-[13px] tracking-[0.04em] transition-colors duration-300 ${base}`}
        style={active ? { color: BRASS, textShadow: "0 0 10px rgba(201,162,39,0.4)" } : undefined}
      >
        {label}
      </span>
      <span
        aria-hidden
        className={[
          "pointer-events-none absolute -bottom-1.5 left-0 h-px w-full origin-center transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]",
          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
        ].join(" ")}
        style={{ background: `linear-gradient(90deg, transparent, ${BRASS}, transparent)` }}
      />
    </Link>
  );
}

/* ---------- CTA pill: inset gap from border + fill + mirror shine sweep ---------- */
function BeginCta({ onClick, isLight }) {
  const to = NAV_CTA?.to ?? "/contact";
  const label = NAV_CTA?.label ?? "Begin a Conversation";

  const borderClass = isLight ? "border-new-moon" : "border-white";
  const fillColor = isLight ? "#0A0A0B" : "#FFFFFF";
  const restText = isLight ? "text-new-moon" : "text-white";
  const hoverText = isLight ? "group-hover:text-white" : "group-hover:text-new-moon";

  return (
    <Link
      to={to}
      onClick={onClick}
      className={`group relative inline-flex items-center gap-2 rounded-full border-1 px-5 py-2 text-[13px] font-semibold tracking-[0.04em] ${borderClass}`}
    >
      {/* inset fill — 3px gap ring against the border, holds at rest AND fully hovered */}
      <span
  aria-hidden
  className="absolute inset-[3px] -z-10 overflow-hidden rounded-full opacity-0 transition-opacity duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100"
  style={{ backgroundColor: fillColor }}
>
        {/* mirror shine: diagonal light streak crosses once the fill has landed */}
        <span
          aria-hidden
          className="absolute inset-y-0 left-0 w-1/3 -translate-x-[250%] -skew-x-12 bg-gradient-to-r from-transparent via-white/80 to-transparent opacity-0 transition-all duration-700 delay-150 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-[250%] group-hover:opacity-100"
          style={{ mixBlendMode: "overlay" }}
        />
      </span>
      <span className={`relative z-10 transition-colors duration-300 ${restText} ${hoverText}`}>
        {label}
      </span>
      <span
        className={`relative z-10 transition-[color,transform] duration-300 group-hover:translate-x-0.5 ${restText} ${hoverText}`}
      >
        &rarr;
      </span>
    </Link>
  );
}

/* ---------- the nav ---------- */
export function Nav() {
  const reduce = useReducedMotion();
  const { pathname } = useLocation();
  const { hidden } = useScrollHide();
  const theme = useNavTheme();
  const isLight = theme === "light";
  const [open, setOpen] = useState(false);
  const btnRef = useRef(null);
  const [origin, setOrigin] = useState("calc(100% - 40px) 40px");

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (btnRef.current) {
      const r = btnRef.current.getBoundingClientRect();
      setOrigin(`${r.left + r.width / 2}px ${r.top + r.height / 2}px`);
    }
  }, [open]);

  return (
    <>
      <motion.header
        animate={{
          y: hidden && !open ? -96 : 0,
          opacity: hidden && !open ? 0 : 1,
        }}
        transition={
          reduce ? { duration: 0 } : { type: "spring", stiffness: 210, damping: 28, mass: 0.9 }
        }
        className="fixed inset-x-0 top-4 z-[80] px-4 md:top-6 md:px-6"
      >
        <div
          className={[
            "relative mx-auto flex w-full max-w-5xl items-center justify-between rounded-full border px-4 py-2.5 backdrop-blur-xl md:px-6 md:py-3",
            // always the solid pill — no lighter "unscrolled" variant anymore
            isLight
              ? "border-new-moon/15 bg-full-moon/90 shadow-[0_8px_40px_-14px_rgba(0,0,0,0.25)]"
              : "border-white/15 bg-new-moon/85 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.7)]",
          ].join(" ")}
        >
          <span
            aria-hidden
            className="pointer-events-none absolute left-8 top-1/2 h-10 w-24 -translate-y-1/2 rounded-full opacity-20 blur-2xl"
            style={{ backgroundColor: BRASS }}
          />

          <Link to="/" aria-label="Moon Advisory — home" className="relative z-10 flex items-center">
            <img
              src={logo}
              alt="Moon Advisory"
              className="h-7 w-auto object-contain transition-[filter] duration-500 md:h-8"
              style={{ filter: isLight ? "invert(1)" : "none" }}
            />
          </Link>

          <nav className="relative z-10 hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((l) => (
              <DeskLink key={l.to} to={l.to} label={l.label} isLight={isLight} />
            ))}
          </nav>

          <div className="relative z-10 hidden md:block">
            <BeginCta isLight={isLight} />
          </div>

          <button
            ref={btnRef}
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full md:hidden"
          >
            <HamburgerIcon open={open} isLight={isLight} />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70] bg-new-moon md:hidden"
            initial={{ clipPath: `circle(0% at ${origin})` }}
            animate={{ clipPath: `circle(150% at ${origin})` }}
            exit={{ clipPath: `circle(0% at ${origin})` }}
            transition={reduce ? { duration: 0 } : { duration: 0.65, ease: EASE }}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage:
                  "linear-gradient(#F4F1EA 1px, transparent 1px), linear-gradient(90deg, #F4F1EA 1px, transparent 1px)",
                backgroundSize: "64px 64px",
              }}
            />

            <nav className="flex h-full flex-col items-start justify-center gap-6 px-8">
              {NAV_LINKS.map((l, i) => (
                <motion.div
                  key={l.to}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: reduce ? 0 : 0.28 + i * 0.06,
                    duration: reduce ? 0 : 0.5,
                    ease: EASE,
                  }}
                >
                  <Link to={l.to} onClick={() => setOpen(false)} className="group relative inline-block">
                    <motion.span
                      whileTap={{ scale: 0.95 }}
                      className="relative z-10 block font-heading text-4xl font-semibold leading-tight text-white/90 transition-colors duration-300 group-hover:text-white group-active:text-white"
                    >
                      {l.label}
                    </motion.span>
                    <span
                      aria-hidden
                      className="pointer-events-none absolute -bottom-1 left-0 h-[2px] w-full origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 group-active:scale-x-100"
                      style={{ background: `linear-gradient(90deg, ${BRASS}, transparent)` }}
                    />
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: reduce ? 0 : 0.28 + NAV_LINKS.length * 0.06,
                  duration: reduce ? 0 : 0.5,
                  ease: EASE,
                }}
                className="mt-4"
              >
                <BeginCta onClick={() => setOpen(false)} isLight={false} />
              </motion.div>
            </nav>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: reduce ? 0 : 0.5, duration: 0.4 }}
              className="absolute bottom-8 left-8 flex flex-col gap-1 font-body text-[11px] uppercase tracking-[0.25em] text-ash"
            >
              <span>+91 807799 0834</span>
              <span>Moon Advisory · Pune, India</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}