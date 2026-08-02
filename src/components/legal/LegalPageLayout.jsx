import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Container } from "../primitives/Container";

// --- Color Palette ---
const BRASS = "#C9A227";
const BRASS_RGB = "201, 162, 39";

/* ─── Easing (same as Blog/Hero) ─── */
const EASE = [0.22, 1, 0.36, 1];

// --- Professional Inline SVG Icons ---
const SECTION_ICONS = {
  "Information We Collect": (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5" />
      <path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3" />
    </svg>
  ),
  "How We Use Your Information": (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  "Data Security and Confidentiality": (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  ),
  "Contact Us": (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  ),
  "Intellectual Property Rights": (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" x2="8" y1="13" y2="13" />
      <line x1="16" x2="8" y1="17" y2="17" />
      <line x1="10" x2="8" y1="9" y2="9" />
    </svg>
  ),
  "Professional Advisory Disclaimer": (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2v20" />
      <path d="M2 12h20" />
      <path d="m4.93 4.93 14.14 14.14" />
      <path d="m19.07 4.93-14.14 14.14" />
    </svg>
  ),
  "Governing Law": (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </svg>
  ),
};

/* ---------- Helper to turn an email into a mailto link ---------- */
function renderTextWithEmailLink(text) {
  const emailRegex = /([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g;

  if (!emailRegex.test(text)) {
    return text;
  }

  const parts = text.split(emailRegex);
  return parts.map((part, index) => {
    if (emailRegex.test(part)) {
      return (
        <a
          key={index}
          href={`mailto:${part}`}
          className="inline-block border-b border-brass/30 text-brass hover:border-brass transition-all duration-300 hover:scale-[1.02]"
          style={{ transformOrigin: "bottom" }}
        >
          {part}
        </a>
      );
    }
    return <span key={index}>{part}</span>;
  });
}

/* ─── MaskWord — slide-up + blur (identical to Blog/Hero) ─── */
function MaskWord({ children, delay = 0, className = "" }) {
  return (
    <span className="block overflow-hidden pb-[0.12em]">
      <motion.span
        initial={{ y: "110%", opacity: 0, filter: "blur(8px)" }}
        animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
        transition={{ duration: 1, ease: EASE, delay }}
        className={`block ${className}`}
      >
        {children}
      </motion.span>
    </span>
  );
}

/* ---------- Clean Legal Card ---------- */
function LegalCard({ id, index, heading, blocks }) {
  const icon = SECTION_ICONS[heading] || (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
      <polyline points="14 2 14 8 20 8" />
    </svg>
  );

  return (
    <div
      id={id}
      className="scroll-mt-24 group relative rounded-2xl bg-white border border-black/5 p-8 md:p-10 transition-all duration-300 ease-out hover:shadow-xl hover:border-brass/30"
      style={{
        boxShadow: "0 4px 20px rgba(0,0,0,0.03)",
      }}
    >
      <div className="flex items-center justify-between mb-6 border-b border-black/5 pb-5">
        <div className="flex items-center gap-5">
          <div
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 group-hover:bg-brass/10"
            style={{
              background: `rgba(${BRASS_RGB},0.05)`,
              color: BRASS,
            }}
          >
            {icon}
          </div>
          <div>
            <span className="font-body text-[10px] uppercase tracking-widest text-black/30 block mb-0.5">
              Section {index}
            </span>
            <h2 className="font-heading text-xl md:text-2xl font-bold tracking-tight text-black group-hover:text-brass transition-colors duration-300">
              {heading}
            </h2>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {blocks.map((block, i) => {
          if (block.type === "list") {
            return (
              <ul key={i} className="flex flex-col gap-3 mt-1">
                {block.items.map((item, ii) => (
                  <li key={ii} className="flex items-start gap-4">
                    <span
                      className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full transition-colors duration-300 group-hover:bg-brass"
                      style={{ backgroundColor: `rgba(${BRASS_RGB},0.4)` }}
                    />
                    <span className="font-body text-[15px] leading-[1.7] text-black/60 group-hover:text-black/80 transition-colors duration-300">
                      {heading === "Contact Us" ? renderTextWithEmailLink(item) : item}
                    </span>
                  </li>
                ))}
              </ul>
            );
          }
          return (
            <p key={i} className="font-body text-[15px] leading-[1.7] text-black/60 group-hover:text-black/80 transition-colors duration-300">
              {heading === "Contact Us" ? renderTextWithEmailLink(block.text) : block.text}
            </p>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Shared shell for legal/policy pages.
 *
 * Hero animations, font sizes, spacing, and centered layout
 * are identical to the Blog listing page.
 */
export function LegalPageLayout({ eyebrow, title, effectiveDate, intro, sections }) {
  return (
    <main
      className="relative min-h-screen overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #F8F9FA 0%, #EAECEF 100%)",
        paddingTop: "clamp(6rem, 12vw, 10rem)",
        paddingBottom: "clamp(4rem, 8vw, 6rem)",
      }}
    >
      {/* Background Glow Effect */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[60vh] w-[80vw] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px]"
        style={{
          background: `radial-gradient(circle at 50% 0%, rgba(${BRASS_RGB}, 0.06), transparent 70%)`,
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 bottom-0 h-[40vh] w-[40vw] rounded-full blur-[120px]"
        style={{ background: `radial-gradient(circle, rgba(0,0,0,0.02), transparent 70%)` }}
      />

      <Container className="relative">
        {/* ══════════════════════════════════════════
            HERO — centered, same as Blog
           ══════════════════════════════════════════ */}
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center pt-5 sm:pt-5 md:pt-1 lg:pt-1 mb-16">

          {/* ── Eyebrow with flanking lines (Blog-identical) ── */}
          <div className="mb-6 flex items-center gap-4 md:mb-7">
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
              className="hidden h-px w-10 origin-right sm:block"
              style={{ backgroundColor: "rgba(0,0,0,0.15)" }}
            />
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="font-body text-[10px] uppercase tracking-[0.3em] sm:text-xs"
              style={{ color: "rgba(0,0,0,0.35)" }}
            >
              {eyebrow}
            </motion.p>
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
              className="hidden h-px w-10 origin-left sm:block"
              style={{ backgroundColor: "rgba(0,0,0,0.15)" }}
            />
          </div>

          {/* ── Heading — MaskWord slide-up + blur (Blog-identical) ── */}
          <h1 className="font-heading text-[2.15rem] font-bold leading-[1.08] tracking-tight sm:text-[clamp(2rem,5.4vw,3.9rem)]">
            <MaskWord delay={0.35}>
              {title}
            </MaskWord>
          </h1>

          {/* ── Intro paragraph — fade + lift (Blog-identical) ── */}
          {intro && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.9 }}
              className="mt-6 font-body text-base leading-relaxed md:mt-7 md:text-lg"
              style={{ color: "rgba(0,0,0,0.4)" }}
            >
              {intro}
            </motion.p>
          )}

          {/* ── Effective Date Badge — MaskWord reveal ── */}
          <span className="block overflow-hidden pb-[0.12em] mt-6">
            <motion.div
              initial={{ y: "110%", opacity: 0, filter: "blur(8px)" }}
              animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 1, ease: EASE, delay: 1.1 }}
              className="inline-flex items-center gap-3 px-4 py-2 rounded-full"
              style={{
                border: `1px solid rgba(${BRASS_RGB},0.15)`,
                background: "rgba(255, 255, 255, 0.6)",
              }}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{
                  backgroundColor: BRASS,
                  boxShadow: `0 0 8px 2px rgba(${BRASS_RGB}, 0.4)`,
                }}
              />
              <span className="font-body text-sm text-black/60">{effectiveDate}</span>
            </motion.div>
          </span>
        </div>

        {/* ══ CARD COLLECTION ══ */}
        <div className="max-w-4xl mx-auto flex flex-col gap-8 md:gap-10">
          {sections.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.9,
                ease: EASE,
                delay: 1.2 + i * 0.11,
              }}
            >
              <LegalCard
                id={s.id}
                index={String(i + 1).padStart(2, "0")}
                heading={s.heading}
                blocks={s.blocks}
              />
            </motion.div>
          ))}
        </div>

        {/* ══ FOOTER ══ */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: EASE, delay: 1.6 }}
          className="mt-20 md:mt-24 pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
          style={{ borderTop: "1px solid rgba(0,0,0,0.06)" }}
        >
          <p className="font-body text-xs text-black/30 tracking-wide">
            Formalis Moon Initiative Private Limited — Moon Advisory
          </p>
          <Link
            to="/"
            className="group relative inline-flex items-center gap-2 rounded-full border border-black/20 px-5 py-2.5 font-body text-xs font-medium tracking-wide transition-all duration-300 hover:border-black/40 hover:bg-black/5"
          >
            <span className="text-black/60 transition-colors duration-300 group-hover:text-black">
              Back to Home
            </span>
            <span className="text-black/60 transition-[color,transform] duration-300 group-hover:translate-x-0.5 group-hover:text-brass">
              &rarr;
            </span>
          </Link>
        </motion.div>
      </Container>
    </main>
  );
}