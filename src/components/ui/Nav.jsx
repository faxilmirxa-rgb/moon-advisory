import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { NAV_LINKS, NAV_CTA } from "../../lib/nav-links";
import { EclipseMenu } from "./EclipseMenu";
import logo from "../../assets/logo.svg";

/*
  Moon Advisory — Navigation
  --------------------------
  Concept: the title block of an architectural drawing sheet, not a nav bar.
  - Full-width hairline rule (never a floating pill).
  - Transparent on arrival -> frosted "vellum" + contract on scroll. Persistent, never solid.
  - Signature interaction: the DIMENSION-LINE underline (a measured span with end ticks)
    drawn left-to-right on hover / held on the active route, with a single scarce BRASS tick.
  - Brass (#C9A227) appears in exactly two places on this bar: the active tick and the CTA fill.
    Keep it that scarce. It is the whole premium signal.

  Fonts (do not change): font-heading = Rethink Sans, font-body = Poppins.
  Tokens used: bg-new-moon (graphite), text-full-moon (limestone), text-ash (fog).
  Brass is inlined as #C9A227 — consider adding `brass: "#C9A227"` to your Tailwind theme
  and swapping the arbitrary values for `bg-brass` / `text-brass`.
*/

const EASE = [0.16, 1, 0.3, 1]; // weighted: fast commit, long settle. Never bounce.
const BRASS = "#C9A227";

/* ---------- Desktop link with dimension-line underline ---------- */
function DeskLink({ to, label }) {
  const { pathname } = useLocation();
  const reduce = useReducedMotion();
  const active = to === "/" ? pathname === "/" : pathname.startsWith(to);

  const t = reduce ? { duration: 0 } : { duration: 0.42, ease: EASE };

  const label_ = {
    rest: { opacity: 0.7 },
    hover: { opacity: 1 },
    active: { opacity: 1 },
  };
  const line = {
    rest: { scaleX: 0 },
    hover: { scaleX: 1 },
    active: { scaleX: 1 },
  };
  const tick = {
    rest: { opacity: 0 },
    hover: { opacity: 1 },
    active: { opacity: 1 },
  };

  return (
    <motion.div
      className="relative"
      initial="rest"
      animate={active ? "active" : "rest"}
      whileHover="hover"
    >
      <Link to={to} className="block py-1 outline-none focus-visible:opacity-100">
        <motion.span
          variants={label_}
          transition={t}
          className="font-body text-[13px] tracking-[0.06em] text-full-moon"
        >
          {label}
        </motion.span>
      </Link>

      {/* dimension line: rule + end ticks + scarce brass "you are here" mark */}
      <div aria-hidden className="pointer-events-none absolute -bottom-1 left-0 right-0 h-[7px]">
        <motion.span
          variants={line}
          transition={t}
          className="absolute bottom-0 left-0 right-0 h-px origin-left bg-full-moon/70"
        />
        <motion.span
          variants={tick}
          transition={t}
          className="absolute bottom-0 left-0 h-[6px] w-px bg-full-moon/70"
        />
        <motion.span
          variants={tick}
          transition={t}
          className="absolute bottom-0 right-0 h-[6px] w-px bg-full-moon/70"
        />
        {active && (
          <span
            className="absolute -bottom-[2px] left-1/2 h-[3px] w-[3px] -translate-x-1/2 rounded-full"
            style={{ backgroundColor: BRASS }}
          />
        )}
      </div>
    </motion.div>
  );
}

/* ---------- The weighted CTA: brass fills left -> right on hover ---------- */
function BeginCta() {
  const reduce = useReducedMotion();
  const to = NAV_CTA?.to ?? "/contact";
  const label = NAV_CTA?.label ?? "Begin a Conversation";

  const fill = {
    rest: { scaleX: 0 },
    hover: { scaleX: 1 },
    tap: { scaleX: 1 },
  };
  const lift = {
    rest: { y: 0 },
    hover: { y: reduce ? 0 : -1 },
    tap: { y: 0 },
  };

  return (
    <motion.div
      className="group relative inline-flex"
      initial="rest"
      whileHover="hover"
      whileTap="tap"
      variants={lift}
      transition={{ duration: 0.4, ease: EASE }}
    >
      <Link
        to={to}
        className="relative inline-flex items-center gap-2 overflow-hidden border border-full-moon/25 px-6 py-[11px]
          transition-shadow duration-500 group-hover:shadow-[0_18px_40px_-18px_rgba(201,162,39,0.55)]
          focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-full-moon/60"
      >
        <motion.span
          aria-hidden
          variants={fill}
          transition={reduce ? { duration: 0 } : { duration: 0.5, ease: EASE }}
          className="absolute inset-0 origin-left"
          style={{ backgroundColor: BRASS }}
        />
        <span className="relative z-10 font-body text-[13px] tracking-[0.08em] text-full-moon transition-colors duration-500 group-hover:text-new-moon">
          {label}
        </span>
        <span className="relative z-10 font-body text-[13px] text-full-moon transition-all duration-500 group-hover:translate-x-1 group-hover:text-new-moon">
          &rarr;
        </span>
      </Link>
    </motion.div>
  );
}

/* ---------- The bar ---------- */
export function Nav() {
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // load orchestration — content develops in, staggered; rule draws in independently
  const container = {
    hidden: {},
    show: { transition: { delayChildren: 0.15, staggerChildren: 0.1 } },
  };
  const group = {
    hidden: {},
    show: { transition: { staggerChildren: 0.06 } },
  };
  const item = reduce
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0 } } }
    : {
        hidden: { opacity: 0, y: 8, filter: "blur(6px)" },
        show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: EASE } },
      };

  return (
    <>
      <header
        className={[
          "fixed inset-x-0 top-0 z-[80] transition-[background-color,backdrop-filter] duration-500",
          scrolled ? "bg-new-moon/70 backdrop-blur-xl" : "bg-transparent",
        ].join(" ")}
      >
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className={[
            "mx-auto flex items-center justify-between px-6 md:px-12 lg:px-16",
            "transition-[height] duration-500",
            scrolled ? "h-16 md:h-[68px]" : "h-20 md:h-24",
          ].join(" ")}
        >
          {/* Title block: mark + drafting annotation */}
          <motion.div variants={item} className="flex items-center gap-3 md:gap-4">
            <Link to="/" aria-label="Moon Advisory — home" className="flex items-center">
              <img src={logo} alt="Moon Advisory" className="h-8 w-auto object-contain md:h-9" />
            </Link>
            <span className="hidden h-6 w-px bg-full-moon/15 md:block" />
            <span className="hidden font-body text-[10px] uppercase leading-tight tracking-[0.3em] text-ash md:block">
              Strategic
              <br />
              Advisory
            </span>
          </motion.div>

          {/* Right cluster: destinations, divider, action */}
          <motion.div variants={group} className="hidden items-center md:flex">
            <nav className="flex items-center gap-9 lg:gap-12">
              {NAV_LINKS.map((l) => (
                <motion.div key={l.to} variants={item}>
                  <DeskLink to={l.to} label={l.label} />
                </motion.div>
              ))}
            </nav>

            <span className="mx-8 h-6 w-px bg-full-moon/15 lg:mx-10" />

            <motion.div variants={item}>
              <BeginCta />
            </motion.div>
          </motion.div>

          {/* Mobile trigger — drafted two-line mark, different lengths */}
          <motion.button
            variants={item}
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="flex items-center gap-3 md:hidden"
          >
            <span className="font-body text-[11px] uppercase tracking-[0.25em] text-full-moon/70">
              Menu
            </span>
            <span className="flex flex-col items-end gap-[5px]">
              <span className="h-px w-6 bg-full-moon" />
              <span className="h-px w-4 bg-full-moon" />
            </span>
          </motion.button>
        </motion.div>

        {/* Title-block rule — draws in on load, gains a silver edge on scroll */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={reduce ? { duration: 0 } : { duration: 0.9, delay: 0.1, ease: EASE }}
          className={[
            "h-px w-full origin-left transition-colors duration-500",
            scrolled ? "bg-full-moon/25" : "bg-full-moon/10",
          ].join(" ")}
        />
      </header>

      <EclipseMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}