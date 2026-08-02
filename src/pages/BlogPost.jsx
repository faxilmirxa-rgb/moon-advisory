import { useLayoutEffect, useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Section } from "../components/primitives/Section";
import { Container } from "../components/primitives/Container";
import { Heading } from "../components/primitives/Heading";
import { Text } from "../components/primitives/Text";
import { BLOG_POSTS } from "../lib/blog-posts";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "motion/react";

const WARM = "#C8A97E";

/* ─── Inject keyframes once ─── */
const STYLE_ID = "blogpost-entrance-anim";
function injectStyles() {
  if (document.getElementById(STYLE_ID)) return;
  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = `
    @keyframes blogpostFadeUp {
      from { opacity: 0; transform: translateY(28px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    .bp-anim-hidden { opacity: 0; }
    .bp-anim-visible {
      animation: blogpostFadeUp 0.9s cubic-bezier(0.22, 1, 0.36, 1) both;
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

/* ─── Animated wrapper ─── */
function AnimItem({ children, index, visible }) {
  return (
    <div
      className={visible ? "bp-anim-visible" : "bp-anim-hidden"}
      style={visible ? { animationDelay: `${index * 70}ms` } : undefined}
    >
      {children}
    </div>
  );
}

export default function BlogPost() {
  const rootRef = useRef(null);
  const { slug } = useParams();
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  const [visible, setVisible] = useState(false);

  /* Scroll to top */
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [slug]);

  /* Entrance animation */
  useLayoutEffect(() => {
    injectStyles();
    setVisible(false);
    const raf = requestAnimationFrame(() => {
      setVisible(true);
    });
    return () => cancelAnimationFrame(raf);
  }, [slug]);

  /* ── 404 ── */
  if (!post) {
    return (
      <Section
        tone="light"
        className="flex min-h-screen items-center"
        style={{ backgroundColor: "#F6F5F2" }}
      >
        <Container className="text-center">
          <Heading level={2} style={{ color: "rgba(0,0,0,0.85)" }}>
            Post not found
          </Heading>
          <Text className="mt-4" style={{ color: "rgba(0,0,0,0.4)" }}>
            That article doesn't exist, or has been moved.
          </Text>
          <Link
            to="/blog"
            className="mt-8 inline-block text-[11px] uppercase tracking-[0.22em] transition-colors duration-300"
            style={{ color: "rgba(0,0,0,0.35)" }}
          >
            &larr; Back to Blog
          </Link>
        </Container>
      </Section>
    );
  }

  /* Build content items for stagger indexing */
  let animIndex = 0;

  return (
    <Section
      tone="light"
      className="min-h-screen"
      style={{ backgroundColor: "#F6F5F2" }}
    >
      <Container ref={rootRef} className="max-w-[780px]">
        {/* ── Hero Image ── */}
        <AnimItem index={animIndex++} visible={visible}>
          <div
            className="-mx-4 md:-mx-8 mb-10 overflow-hidden relative h-52 sm:h-64 md:h-[360px]"
            style={{ borderRadius: "28px" }}
          >
            <img
              src={
                post.image ||
                "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1200&h=600&fit=crop"
              }
              alt={post.title}
              className="w-full h-full object-cover"
            />
            {/* Glossy overlay */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                borderRadius: "28px",
                background:
                  "linear-gradient(155deg, rgba(255,255,255,0.28) 0%, transparent 35%, transparent 65%, rgba(255,255,255,0.12) 100%)",
              }}
            />
            {/* Bottom fade */}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
              style={{
                borderRadius: "0 0 28px 28px",
                background:
                  "linear-gradient(to top, rgba(246,245,242,0.45), transparent)",
              }}
            />
          </div>
        </AnimItem>

        {/* ── Back Link ── */}
        <AnimItem index={animIndex++} visible={visible}>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-[10.5px] uppercase tracking-[0.26em] transition-colors duration-300 mb-7"
            style={{ color: "rgba(0,0,0,0.28)" }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.color = "rgba(0,0,0,0.55)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = "rgba(0,0,0,0.28)")
            }
          >
            <span>&larr;</span> Blog
          </Link>
        </AnimItem>

        {/* ── Tag + Meta ── */}
        <AnimItem index={animIndex++} visible={visible}>
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span
              className="inline-block rounded-full px-3.5 py-[5px] text-[10px] uppercase tracking-[0.22em]"
              style={{
                border: "1px solid rgba(200,169,126,0.3)",
                color: WARM,
                backgroundColor: "rgba(200,169,126,0.04)",
              }}
            >
              {post.tag}
            </span>
            <span className="text-xs" style={{ color: "rgba(0,0,0,0.1)" }}>
              &middot;
            </span>
            <span
              className="text-[10.5px] uppercase tracking-[0.18em]"
              style={{ color: "rgba(0,0,0,0.28)" }}
            >
              {formatDate(post.date)}
            </span>
            <span className="text-xs" style={{ color: "rgba(0,0,0,0.1)" }}>
              &middot;
            </span>
            <span
              className="text-[10.5px] uppercase tracking-[0.18em]"
              style={{ color: "rgba(0,0,0,0.28)" }}
            >
              {post.readTime}
            </span>
          </div>
        </AnimItem>

        {/* ── Title ── */}
        <AnimItem index={animIndex++} visible={visible}>
          <Heading
            level={1}
            className="font-heading text-[1.65rem] sm:text-[2rem] md:text-[2.5rem] leading-[1.1] tracking-[-0.015em]"
            style={{ color: "rgba(0,0,0,0.88)" }}
          >
            {post.title}
          </Heading>
        </AnimItem>

        {/* ── Divider ── */}
        <AnimItem index={animIndex++} visible={visible}>
          <div
            className="mt-8 mb-10 h-px w-full"
            style={{ backgroundColor: "rgba(0,0,0,0.05)" }}
          />
        </AnimItem>

        {/* ── Article Body ── */}
        <article>
          {post.content.map((block, i) => {
            const idx = animIndex++;
            if (block.type === "heading") {
              return (
                <AnimItem key={i} index={idx} visible={visible}>
                  <Heading
                    level={3}
                    className="font-heading text-lg sm:text-xl md:text-[1.4rem] leading-snug mt-10 mb-4"
                    style={{ color: "rgba(0,0,0,0.82)" }}
                  >
                    {block.body}
                  </Heading>
                </AnimItem>
              );
            }
            return (
              <AnimItem key={i} index={idx} visible={visible}>
                <Text
                  size="lg"
                  className="leading-[1.85] mb-5"
                  style={{
                    fontSize: "1.05rem",
                    color: "rgba(0,0,0,0.46)",
                  }}
                >
                  {block.body}
                </Text>
              </AnimItem>
            );
          })}
        </article>

        {/* ── Footer ── */}
        <AnimItem index={animIndex++} visible={visible}>
          <div
            className="mt-16 pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            style={{ borderTop: "1px solid rgba(0,0,0,0.05)" }}
          >
            <div className="flex items-center gap-3">
              <div
                className="h-9 w-[3px] rounded-full"
                style={{ backgroundColor: WARM, opacity: 0.4 }}
              />
              <div>
                <span
                  className="block text-[9.5px] uppercase tracking-[0.24em]"
                  style={{ color: "rgba(0,0,0,0.22)" }}
                >
                  Written by
                </span>
                <span
                  className="block text-sm font-medium mt-0.5"
                  style={{ color: "rgba(0,0,0,0.62)" }}
                >
                  Moon Advisory
                </span>
              </div>
            </div>
            <Link
              to="/blog"
              className="text-[10.5px] uppercase tracking-[0.22em] transition-colors duration-300"
              style={{ color: "rgba(0,0,0,0.28)" }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "rgba(0,0,0,0.55)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "rgba(0,0,0,0.28)")
              }
            >
              &larr; Back to Blog
            </Link>
          </div>
        </AnimItem>
      </Container>
    </Section>
  );
}