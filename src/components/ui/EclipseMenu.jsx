import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Link, useLocation } from "react-router-dom";
import { NAV_LINKS, NAV_CTA } from "../../lib/nav-links";

/*
  Moon Advisory — Mobile overlay ("EclipseMenu")
  ----------------------------------------------
  Redesigned from the circle-wipe / slide-in version to match the title-block system:
  - The sheet DEVELOPS in (opacity + faint scale), it does not wipe. Calm, gallery-like.
  - A hairline draws across the top (title block). A faint survey grid sits beneath.
  - Links are big Rethink Sans, set up from blur, staggered in reading order.
  - Same signature dimension-line underline; active route carries the scarce brass tick.
  - No 01/02/03 numbering — destinations are parallel, not a sequence.
  - Footer is a drafting title-block: contact + location + a coordinate.
*/

const EASE = [0.16, 1, 0.3, 1];
const BRASS = "#C9A227";

function OverlayLink({ to, label, index, onNavigate }) {
  const { pathname } = useLocation();
  const reduce = useReducedMotion();
  const active = to === "/" ? pathname === "/" : pathname.startsWith(to);

  const enter = reduce
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0 } } }
    : {
        hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
        show: {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          transition: { duration: 0.7, ease: EASE, delay: 0.2 + index * 0.07 },
        },
      };
  const exit = reduce ? { opacity: 0 } : { opacity: 0, y: 14, transition: { duration: 0.25 } };
  const t = reduce ? { duration: 0 } : { duration: 0.5, ease: EASE };

  const line = { rest: { scaleX: 0 }, hover: { scaleX: 1 }, active: { scaleX: 1 } };
  const tick = { rest: { opacity: 0 }, hover: { opacity: 1 }, active: { opacity: 1 } };

  return (
    <motion.div variants={enter} exit={exit}>
      <motion.div
        className="relative inline-block"
        initial="rest"
        animate={active ? "active" : "rest"}
        whileHover="hover"
        whileTap="hover"
      >
        <Link
          to={to}
          onClick={onNavigate}
          className="font-heading text-5xl font-bold leading-[1.05] tracking-tight text-full-moon md:text-7xl"
        >
          {label}
        </Link>

        <div aria-hidden className="pointer-events-none absolute -bottom-2 left-0 right-0 h-[10px]">
          <motion.span
            variants={line}
            transition={t}
            className="absolute bottom-0 left-0 right-0 h-px origin-left bg-full-moon/60"
          />
          <motion.span
            variants={tick}
            transition={t}
            className="absolute bottom-0 left-0 h-[9px] w-px bg-full-moon/60"
          />
          <motion.span
            variants={tick}
            transition={t}
            className="absolute bottom-0 right-0 h-[9px] w-px bg-full-moon/60"
          />
          {active && (
            <span
              className="absolute -bottom-[3px] left-0 h-[4px] w-[4px] rounded-full"
              style={{ backgroundColor: BRASS }}
            />
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export function EclipseMenu({ open, onClose }) {
  const reduce = useReducedMotion();
  const to = NAV_CTA?.to ?? "/contact";
  const ctaLabel = NAV_CTA?.label ?? "Begin a Conversation";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] bg-new-moon"
          initial={{ opacity: 0, scale: reduce ? 1 : 1.02, pointerEvents: "none" }}
          animate={{ opacity: 1, scale: 1, pointerEvents: "auto" }}
          exit={{ opacity: 0, scale: reduce ? 1 : 1.01, pointerEvents: "none" }}
          transition={{ duration: reduce ? 0 : 0.55, ease: EASE }}
        >
          {/* faint survey grid */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage:
                "linear-gradient(#F4F1EA 1px, transparent 1px), linear-gradient(90deg, #F4F1EA 1px, transparent 1px)",
              backgroundSize: "72px 72px",
            }}
          />

          {/* top title-block rule */}
          <motion.div
            className="absolute left-8 right-8 top-8 h-px origin-left bg-full-moon/20"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            exit={{ scaleX: 0 }}
            transition={{ duration: reduce ? 0 : 0.8, ease: EASE }}
          />

          {/* eyebrow */}
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 0.15, duration: 0.4 }}
            className="absolute left-8 top-12 font-body text-[11px] uppercase tracking-[0.3em] text-ash"
          >
            Navigation
          </motion.span>

          {/* close */}
          <motion.button
            onClick={onClose}
            aria-label="Close menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 0.15, duration: 0.4 }}
            className="absolute right-8 top-11 flex items-center gap-3 font-body text-[11px] uppercase tracking-[0.25em] text-full-moon/70 hover:text-full-moon"
          >
            Close
            <span className="relative block h-3 w-3">
              <span className="absolute left-1/2 top-1/2 h-px w-full -translate-x-1/2 -translate-y-1/2 rotate-45 bg-full-moon" />
              <span className="absolute left-1/2 top-1/2 h-px w-full -translate-x-1/2 -translate-y-1/2 -rotate-45 bg-full-moon" />
            </span>
          </motion.button>

          {/* destinations */}
          <motion.nav
            className="flex h-full flex-col justify-center gap-5 pl-8 pr-8 md:gap-7 md:pl-20"
            initial="hidden"
            animate="show"
            exit="hidden"
          >
            {NAV_LINKS.map((l, i) => (
              <OverlayLink key={l.to} to={l.to} label={l.label} index={i} onNavigate={onClose} />
            ))}

            {/* CTA — distinct from destinations, holds the scarce brass */}
            <motion.div
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: 14 }}
              transition={{ duration: reduce ? 0 : 0.7, ease: EASE, delay: 0.2 + NAV_LINKS.length * 0.07 }}
              className="mt-6"
            >
              <Link
                to={to}
                onClick={onClose}
                className="group relative inline-flex items-center gap-3 overflow-hidden border border-full-moon/25 px-7 py-4"
              >
                <span
                  aria-hidden
                  className="absolute inset-0 origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 motion-reduce:transition-none"
                  style={{ backgroundColor: BRASS }}
                />
                <span className="relative z-10 font-body text-sm tracking-[0.08em] text-full-moon transition-colors duration-500 group-hover:text-new-moon">
                  {ctaLabel}
                </span>
                <span className="relative z-10 font-body text-sm text-full-moon transition-all duration-500 group-hover:translate-x-1 group-hover:text-new-moon">
                  &rarr;
                </span>
              </Link>
            </motion.div>
          </motion.nav>

          {/* footer title-block */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="absolute bottom-8 left-8 flex flex-col gap-1 font-body text-[11px] uppercase tracking-[0.25em] text-ash md:left-20"
          >
            <span>+91 807799 0834</span>
            <span>Moon Advisory · Pune, India</span>
          </motion.div>

          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="absolute bottom-8 right-8 font-body text-[11px] uppercase tracking-[0.25em] text-ash/70"
          >
            18.5204° N
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}