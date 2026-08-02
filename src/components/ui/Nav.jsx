import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { NAV_LINKS, NAV_CTA } from "../../lib/nav-links";
import logo from "../../assets/logo.svg";

/*
  Moon Advisory — Navigation v6
  ------------------------------
  Changes in this pass:
  - Navbar stays visible till 3rd section then disappears smoothly
  - On scroll up, it reappears
  - Darker background with steel shine border effect
*/

const EASE = [0.16, 1, 0.3, 1];
const BRASS = "#C8A97E";

/* ---------- scroll direction + hide after 3rd section ---------- */
function useScrollHide() {
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const ticking = useRef(false);
  const [hasPassedThird, setHasPassedThird] = useState(false);

  useEffect(() => {
    const update = () => {
      const y = window.scrollY;
      
      // Find all sections with data-nav-theme
      const sections = document.querySelectorAll("[data-nav-theme]");
      let passedThirdSection = false;
      
      if (sections.length >= 12) {
  const fifthSection = sections[11]; // 5th section (index 4)
  const rect = fifthSection.getBoundingClientRect();
  if (rect.bottom < 0) {
    passedThirdSection = true;
  }
} else {
        // If there aren't 3 sections, use a fallback (scroll past 1500px)
        if (y > 3000) {
          passedThirdSection = true;
        }
      }

      setHasPassedThird(passedThirdSection);

      // If we haven't passed the 3rd section, always show
      if (!passedThirdSection) {
        setHidden(false);
        lastY.current = y;
        ticking.current = false;
        return;
      }

      // After passing 3rd section, use scroll direction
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
    
    // Initial check after mount
    setTimeout(update, 200);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return { hidden };
}

/* ---------- adaptive light/dark theme ---------- */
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

/* ---------- desktop link ---------- */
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
        style={active ? { color: BRASS, textShadow: "0 0 10px rgba(200,169,126,0.4)" } : undefined}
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

/* ---------- CTA pill (Desktop - shows "Start the Conversation") ---------- */
function BeginCta({ onClick, isLight }) {
  const to = NAV_CTA?.to ?? "/contact";
  const label = NAV_CTA?.label ?? "Start the Conversation";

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
      <span
        aria-hidden
        className="absolute inset-[3px] -z-10 overflow-hidden rounded-full opacity-0 transition-opacity duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100"
        style={{ backgroundColor: fillColor }}
      >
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

/* ---------- Mobile Menu Link ---------- */
function MobileMenuLink({ to, label, onClick, index, total }) {
  const { pathname } = useLocation();
  const active = to === "/" ? pathname === "/" : pathname.startsWith(to);
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: reduce ? 0 : 0.2 + index * 0.07,
        duration: reduce ? 0 : 0.5,
        ease: EASE,
      }}
      className="flex flex-col items-center"
    >
      <Link
        to={to}
        onClick={onClick}
        className="group relative inline-block"
      >
        <span
          className="relative z-10 block font-heading text-5xl font-bold leading-[1.05] tracking-tight text-full-moon transition-colors duration-300 group-hover:text-white md:text-7xl"
          style={active ? { color: BRASS } : undefined}
        >
          {label}
        </span>
      </Link>
      
      {/* Small line between items */}
      {index < total - 1 && (
        <div className="mt-4 w-8 h-px bg-full-moon/10" />
      )}
    </motion.div>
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
          y: hidden && !open ? -100 : 0,
          opacity: hidden && !open ? 0 : 1,
        }}
        transition={{
          duration: 0.5,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="fixed inset-x-0 top-4 z-[80] px-4 md:top-6 md:px-6"
      >
        {/* Steel shine border effect - outer glow */}
        <div className="absolute inset-0 rounded-full pointer-events-none" style={{
          boxShadow: `0 0 30px 0 rgba(200,169,126,0.08), inset 0 0 30px 0 rgba(200,169,126,0.04)`,
        }} />

        <div
          className={[
            "relative mx-auto flex w-full max-w-5xl items-center justify-between rounded-full border px-4 py-2.5 backdrop-blur-xl md:px-6 md:py-3",
            isLight
              ? "border-new-moon/20 bg-full-moon/95 shadow-[0_8px_40px_-14px_rgba(0,0,0,0.25)]"
              : "border-white/20 bg-new-moon/95 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.7)]",
          ].join(" ")}
          style={{
            // Steel shine border effect
            boxShadow: isLight 
              ? `0 8px 40px -14px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.3), inset 0 -1px 0 rgba(0,0,0,0.05)`
              : `0 8px 40px -12px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.15), inset 0 -1px 0 rgba(0,0,0,0.3)`,
          }}
        >
          {/* Steel shine overlay - subtle diagonal light streak */}
          <div className="pointer-events-none absolute inset-0 rounded-full overflow-hidden opacity-40" style={{
            background: `linear-gradient(135deg, 
              rgba(255,255,255,${isLight ? '0.3' : '0.05'}) 0%, 
              transparent 20%, 
              transparent 40%, 
              rgba(255,255,255,${isLight ? '0.15' : '0.03'}) 50%, 
              transparent 60%, 
              transparent 80%, 
              rgba(255,255,255,${isLight ? '0.1' : '0.02'}) 100%
            )`,
          }} />

          {/* Brass ambient glow */}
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

          {/* Desktop: Shows "Start the Conversation" */}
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

      {/* ─── Mobile Menu ─── */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70] bg-new-moon/98 backdrop-blur-xl md:hidden"
            initial={{ clipPath: `circle(0% at ${origin})` }}
            animate={{ clipPath: `circle(150% at ${origin})` }}
            exit={{ clipPath: `circle(0% at ${origin})` }}
            transition={reduce ? { duration: 0 } : { duration: 0.65, ease: EASE }}
          >
            {/* Steel shine overlay on mobile menu */}
            <div className="pointer-events-none absolute inset-0 opacity-10" style={{
              background: `linear-gradient(135deg, 
                rgba(255,255,255,0.05) 0%, 
                transparent 30%, 
                transparent 50%, 
                rgba(255,255,255,0.03) 60%, 
                transparent 80%, 
                rgba(255,255,255,0.01) 100%
              )`,
            }} />

            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage:
                  "linear-gradient(#F4F1EA 1px, transparent 1px), linear-gradient(90deg, #F4F1EA 1px, transparent 1px)",
                backgroundSize: "64px 64px",
              }}
            />

            {/* ── Centered Navigation ── */}
            <nav className="flex h-full flex-col items-center justify-center gap-6 px-8">
              {NAV_LINKS.map((l, index) => (
                <MobileMenuLink 
                  key={l.to} 
                  to={l.to} 
                  label={l.label} 
                  onClick={() => setOpen(false)}
                  index={index}
                  total={NAV_LINKS.length}
                />
              ))}

              {/* ── Small line before CTA ── */}
              <div className="w-8 h-px bg-full-moon/10" />

              {/* ── Mobile CTA: Shows "Contact Us" ── */}
              <motion.div
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: reduce ? 0 : 0.2 + NAV_LINKS.length * 0.07 + 0.1,
                  duration: reduce ? 0 : 0.5,
                  ease: EASE,
                }}
                className="flex flex-col items-center"
              >
                <Link
                  to={NAV_CTA?.to ?? "/contact"}
                  onClick={() => setOpen(false)}
                  className="group relative inline-block"
                >
                  <span className="relative z-10 block font-heading text-5xl font-bold leading-[1.05] tracking-tight text-full-moon transition-colors duration-300 group-hover:text-white md:text-7xl">
                    Contact Us
                    <span className="inline-block transition-all duration-300 group-hover:translate-x-1">
                      &nbsp;&rarr;
                    </span>
                  </span>
                </Link>
              </motion.div>
            </nav>

            {/* ── Footer - centered ── */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: reduce ? 0 : 0.6, duration: 0.4 }}
              className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 font-body text-[11px] uppercase tracking-[0.25em] text-ash/60"
            >
              <span>+91 88558 25851</span>
              <span>Moon Advisory · Pune, India</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}