import { useLayoutEffect, useRef, useCallback, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Section } from "../components/primitives/Section";
import { Container } from "../components/primitives/Container";
import { Heading } from "../components/primitives/Heading";
import { Text } from "../components/primitives/Text";
import { BLOG_POSTS } from "../lib/blog-posts";

const WARM = "#C8A97E";

/* ─── Easing from Hero ─── */
const EASE = [0.22, 1, 0.36, 1];

/* ─── Inject keyframes once ─── */
const STYLE_ID = "blog-entrance-anim";
function injectStyles() {
  if (document.getElementById(STYLE_ID)) return;
  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = `
    @keyframes blogFadeUp {
      from { opacity: 0; transform: translateY(32px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    .blog-anim-hidden { opacity: 0; }
    .blog-anim-visible {
      animation: blogFadeUp 0.9s cubic-bezier(0.22, 1, 0.36, 1) both;
    }
  `;
  document.head.appendChild(style);
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/* ─── Reusable entrance hook (CSS keyframes, not inline styles) ─── */
function useStaggerEntrance(ref) {
  const [ready, setReady] = useState(false);

  useLayoutEffect(() => {
    injectStyles();
    setReady(false);

    const raf = requestAnimationFrame(() => {
      setReady(true);
    });

    return () => cancelAnimationFrame(raf);
  }, []);

  return ready;
}

/* ─── Animated wrapper ─── */
function AnimItem({ children, index, visible }) {
  return (
    <div
      className={visible ? "blog-anim-visible" : "blog-anim-hidden"}
      style={visible ? { animationDelay: `${index * 110}ms` } : undefined}
    >
      {children}
    </div>
  );
}

/* ─── MaskWord Component (from Hero) ─── */
function MaskWord({ children, delay = 0, className = "", reduceMotion = false }) {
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

/* ─── Floating Glass Tag ─── */
function FloatingTag({ children }) {
  return (
    <span
      className="inline-block rounded-full px-3.5 py-[5px] text-[10px] font-medium uppercase tracking-[0.18em]"
      style={{
        backgroundColor: "rgba(255,255,255,0.42)",
        backdropFilter: "blur(16px) saturate(1.5)",
        WebkitBackdropFilter: "blur(16px) saturate(1.5)",
        border: "1px solid rgba(255,255,255,0.5)",
        boxShadow:
          "0 2px 8px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.6)",
        color: "rgba(0,0,0,0.6)",
      }}
    >
      {children}
    </span>
  );
}

/* ─── Featured / Hero Card ─── */
function FeaturedCard({ post }) {
  const cardRef = useRef(null);

  const handleEnter = useCallback(() => {
    const c = cardRef.current;
    if (!c) return;
    c.style.transform = "translateY(-4px)";
    c.style.boxShadow =
      "0 2px 4px rgba(0,0,0,0.04), 0 20px 50px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.9), inset 0 -1px 0 rgba(0,0,0,0.03)";
  }, []);

  const handleLeave = useCallback(() => {
    const c = cardRef.current;
    if (!c) return;
    c.style.transform = "translateY(0)";
    c.style.boxShadow =
      "0 1px 2px rgba(0,0,0,0.03), 0 8px 30px rgba(0,0,0,0.04), inset 0 1px 0 rgba(255,255,255,0.9), inset 0 -1px 0 rgba(0,0,0,0.03)";
  }, []);

  return (
    <Link
      to={`/blog/${post.slug}`}
      ref={cardRef}
      className="group relative flex flex-col md:flex-row"
      style={{
        borderRadius: "28px",
        border: "5px solid rgba(255,255,255,0.7)",
        boxShadow:
          "0 1px 2px rgba(0,0,0,0.03), 0 8px 30px rgba(0,0,0,0.04), inset 0 1px 0 rgba(255,255,255,0.9), inset 0 -1px 0 rgba(0,0,0,0.03)",
        backgroundColor: "#fff",
        overflow: "hidden",
        transition:
          "transform 0.7s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.7s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      {/* ── Image half ── */}
      <div className="relative w-full md:w-[50%] h-60 sm:h-64 md:h-[400px] flex-shrink-0 overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          className="h-full w-full object-cover transition-transform duration-[900ms] group-hover:scale-[1.03]"
          style={{
            transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />

        <div
          className="pointer-events-none absolute inset-0 hidden md:block"
          style={{
            background:
              "linear-gradient(to right, transparent 50%, rgba(255,255,255,0.35) 70%, rgba(255,255,255,0.82) 88%, #fff 100%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-0 md:hidden"
          style={{
            background:
              "linear-gradient(to bottom, transparent 55%, rgba(255,255,255,0.5) 78%, #fff 100%)",
          }}
        />

        <div
          className="pointer-events-none absolute inset-0 opacity-20 transition-opacity duration-700 group-hover:opacity-40"
          style={{
            background:
              "linear-gradient(125deg, rgba(255,255,255,0.6) 0%, transparent 32%, transparent 68%, rgba(255,255,255,0.18) 100%)",
            transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />
      </div>

      {/* ── Content half ── */}
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-8 md:p-10 md:pl-4 relative z-10">
        <div>
          <FloatingTag>{post.tag}</FloatingTag>

          <Heading
            level={2}
            as="h2"
            className="mt-5 font-heading text-[1.45rem] sm:text-[1.65rem] md:text-[1.85rem] leading-[1.18] tracking-[-0.01em] transition-colors duration-500"
            style={{ color: "rgba(0,0,0,0.88)" }}
          >
            {post.title}
          </Heading>

          <Text
            className="mt-4 text-[0.875rem] sm:text-[0.9375rem] leading-[1.72] line-clamp-3"
            style={{ color: "rgba(0,0,0,0.4)" }}
          >
            {post.excerpt}
          </Text>
        </div>

        <div className="mt-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span
              className="h-[5px] w-[5px] rounded-full"
              style={{ backgroundColor: WARM }}
            />
            <span
              className="text-[10.5px] uppercase tracking-[0.18em]"
              style={{ color: "rgba(0,0,0,0.3)" }}
            >
              {post.readTime}
            </span>
          </div>
          <span
            className="text-[11px] tracking-[0.01em]"
            style={{ color: "rgba(0,0,0,0.3)" }}
          >
            by{" "}
            <span style={{ color: WARM, fontWeight: 500 }}>Moon Advisory</span>
          </span>
        </div>
      </div>
    </Link>
  );
}

/* ─── Grid Card ─── */
function GridCard({ post }) {
  const cardRef = useRef(null);

  const handleEnter = useCallback(() => {
    const c = cardRef.current;
    if (!c) return;
    c.style.transform = "translateY(-4px)";
    c.style.boxShadow =
      "0 2px 4px rgba(0,0,0,0.04), 0 16px 44px rgba(0,0,0,0.07), inset 0 1px 0 rgba(255,255,255,0.9), inset 0 -1px 0 rgba(0,0,0,0.03)";
  }, []);

  const handleLeave = useCallback(() => {
    const c = cardRef.current;
    if (!c) return;
    c.style.transform = "translateY(0)";
    c.style.boxShadow =
      "0 1px 2px rgba(0,0,0,0.03), 0 8px 30px rgba(0,0,0,0.04), inset 0 1px 0 rgba(255,255,255,0.9), inset 0 -1px 0 rgba(0,0,0,0.03)";
  }, []);

  return (
    <Link
      to={`/blog/${post.slug}`}
      ref={cardRef}
      className="group flex flex-col h-full relative"
      style={{
        borderRadius: "28px",
        border: "5px solid rgba(255,255,255,0.7)",
        boxShadow:
          "0 1px 2px rgba(0,0,0,0.03), 0 8px 30px rgba(0,0,0,0.04), inset 0 1px 0 rgba(255,255,255,0.9), inset 0 -1px 0 rgba(0,0,0,0.03)",
        backgroundColor: "#fff",
        overflow: "hidden",
        transition:
          "transform 0.7s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.7s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <div className="relative h-48 sm:h-52 md:h-56 flex-shrink-0 overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          className="h-full w-full object-cover transition-transform duration-[900ms] group-hover:scale-[1.03]"
          style={{
            transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />

        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, transparent 45%, rgba(255,255,255,0.35) 70%, rgba(255,255,255,0.82) 88%, #fff 100%)",
          }}
        />

        <div
          className="pointer-events-none absolute inset-0 opacity-15 transition-opacity duration-700 group-hover:opacity-35"
          style={{
            background:
              "linear-gradient(130deg, rgba(255,255,255,0.55) 0%, transparent 32%, transparent 68%, rgba(255,255,255,0.22) 100%)",
            transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />
      </div>

      <div
        className="absolute right-4 z-20"
        style={{ top: "14px" }}
      >
        <FloatingTag>{post.tag}</FloatingTag>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <Heading
            level={3}
            as="h2"
            className="font-heading text-[1.05rem] sm:text-[1.1rem] md:text-lg leading-[1.28] tracking-[-0.005em] transition-colors duration-500"
            style={{ color: "rgba(0,0,0,0.85)" }}
          >
            {post.title}
          </Heading>

          <Text
            className="mt-3 text-[0.8125rem] leading-[1.65] line-clamp-2"
            style={{ color: "rgba(0,0,0,0.38)" }}
          >
            {post.excerpt}
          </Text>
        </div>

        <div
          className="mt-5 flex items-center gap-2 pt-4"
          style={{ borderTop: "1px solid rgba(0,0,0,0.05)" }}
        >
          <span
            className="h-1 w-1 rounded-full"
            style={{ backgroundColor: WARM }}
          />
          <span
            className="text-[10px] uppercase tracking-[0.2em]"
            style={{ color: "rgba(0,0,0,0.28)" }}
          >
            {post.readTime}
          </span>
          <span
            className="text-[9px] mx-1"
            style={{ color: "rgba(0,0,0,0.12)" }}
          >
            &middot;
          </span>
          <span
            className="text-[10px] uppercase tracking-[0.18em]"
            style={{ color: "rgba(0,0,0,0.22)" }}
          >
            {formatDate(post.date)}
          </span>
        </div>
      </div>
    </Link>
  );
}

/* ═══════════════════════════════════════════
   Blog Listing Page
   ═══════════════════════════════════════════ */
export default function Blog() {
  const rootRef = useRef(null);
  const visible = useStaggerEntrance(rootRef);
  const reduceMotion = false;

  const featured = BLOG_POSTS[0];
  const rest = BLOG_POSTS.slice(1);

  return (
    <Section
      tone="light"
      className="min-h-screen"
      style={{ backgroundColor: "#F6F5F2" }}
    >
      <Container ref={rootRef} className="relative z-10">
        {/* ── Heading ── */}
        <AnimItem index={0} visible={visible}>
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center pt-5 sm:pt-5 md:pt-1 lg:pt-1">
            {/* ── Eyebrow with lines ── */}
            <div className="mb-6 flex items-center gap-4 md:mb-7">
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
                className="hidden h-px w-10 origin-right bg-[rgba(0,0,0,0.15)] sm:block"
              />
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="font-body text-[10px] uppercase tracking-[0.3em] text-ash sm:text-xs"
                style={{ color: "rgba(0,0,0,0.35)" }}
              >
                Insights & Analysis
              </motion.p>
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
                className="hidden h-px w-10 origin-left bg-[rgba(0,0,0,0.15)] sm:block"
              />
            </div>

            {/* ── Heading with MaskWord animation ── */}
            <h1 className="font-heading text-[2.15rem] font-bold leading-[1.08] tracking-tight sm:text-[clamp(2rem,5.4vw,3.9rem)]">
              <MaskWord delay={0.35} reduceMotion={reduceMotion}>
                Perspectives that sharpen
              </MaskWord>
              <MaskWord delay={0.48} className="text-[#C8A97E]" reduceMotion={reduceMotion}>
                decisions.
              </MaskWord>
            </h1>

            {/* ── Supporting text ── */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.9 }}
              className="mt-6 max-w-xl font-body text-base leading-relaxed md:mt-7 md:text-lg"
              style={{ color: "rgba(0,0,0,0.4)" }}
            >
              Expert insights on real estate intelligence, market trends, and strategic advisory.
            </motion.p>
          </div>
        </AnimItem>

        {/* ── Featured Post ── */}
        <AnimItem index={1} visible={visible}>
          <div className="mt-8 md:mt-10">
            <FeaturedCard post={featured} />
          </div>
        </AnimItem>

        {/* ── Grid Posts ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6 mt-5 md:mt-7">
          {rest.map((post, i) => (
            <AnimItem key={post.slug} index={i + 2} visible={visible}>
              <GridCard post={post} />
            </AnimItem>
          ))}
        </div>
      </Container>
    </Section>
  );
}