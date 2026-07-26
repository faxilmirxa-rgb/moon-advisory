import { useEffect, useRef, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Container } from "../../primitives/Container";

gsap.registerPlugin(ScrollTrigger);

const GOLD = "#C8A97E";
const GOLD_RGB = "200,169,126";
const INK = "#12222A";

const QUOTE = "A curator produces addresses, not units. We help developers engineer extraordinary projects — designed to be coveted, not compared.";

// Split quote into parts with highlighted words
const QUOTE_PARTS = [
  { text: "A curator produces ", highlight: false },
  { text: "addresses", highlight: true },
  { text: ", not ", highlight: false },
  { text: "units", highlight: true },
  { text: ". We help developers engineer ", highlight: false },
  { text: "extraordinary", highlight: true },
  { text: " projects — designed to be ", highlight: false },
  { text: "coveted", highlight: true },
  { text: ", not ", highlight: false },
  { text: "compared", highlight: true },
  { text: ".", highlight: false },
];

const TAGLINE = "Beyond Obvious";
const SEPARATOR = "\u00A0\u00A0\u00A0·\u00A0\u00A0\u00A0";

export function Manifesto() {
  const root = useRef(null);
  const marqueeRef = useRef(null);
  const glowRef = useRef(null);

  const handleMove = useCallback((e) => {
    if (!glowRef.current || !root.current) return;
    const rect = root.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    glowRef.current.style.background = `radial-gradient(600px circle at ${x}px ${y}px, rgba(${GOLD_RGB},0.07) 0%, transparent 50%)`;
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    el.addEventListener("mousemove", handleMove);
    return () => el.removeEventListener("mousemove", handleMove);
  }, [handleMove]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const marqueeInner = marqueeRef.current;
      if (marqueeInner) {
        const clone = marqueeInner.innerHTML;
        marqueeInner.innerHTML += clone;
        gsap.to(marqueeInner, {
          xPercent: -50,
          duration: 8,
          ease: "none",
          repeat: -1,
        });
      }

      gsap.fromTo("[data-marquee-wrap]",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1.2, ease: "power3.out",
          scrollTrigger: { trigger: root.current, start: "top 78%", once: true } });

      gsap.fromTo("[data-line-left]",
        { scaleX: 0 },
        { scaleX: 1, duration: 1.2, ease: "power3.inOut",
          scrollTrigger: { trigger: "[data-line-left]", start: "top 85%", once: true } });
      gsap.fromTo("[data-line-right]",
        { scaleX: 0 },
        { scaleX: 1, duration: 1.2, ease: "power3.inOut",
          scrollTrigger: { trigger: "[data-line-right]", start: "top 85%", once: true } });

      gsap.fromTo("[data-eyebrow]",
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power3.out",
          scrollTrigger: { trigger: "[data-eyebrow]", start: "top 85%", once: true } });

      gsap.fromTo("[data-diamond]",
        { opacity: 0, scale: 0, rotate: 45 },
        { opacity: 1, scale: 1, rotate: 45, duration: 0.6, ease: "back.out(2)",
          scrollTrigger: { trigger: "[data-diamond]", start: "top 86%", once: true } });

      gsap.fromTo("[data-q-open]",
        { opacity: 0, scale: 0.4, y: 20 },
        { opacity: 1, scale: 1, y: 0, duration: 0.9, ease: "back.out(1.5)",
          scrollTrigger: { trigger: "[data-q-open]", start: "top 86%", once: true } });
      gsap.fromTo("[data-q-close]",
        { opacity: 0, scale: 0.4, y: -14 },
        { opacity: 1, scale: 1, y: 0, duration: 0.9, ease: "back.out(1.5)",
          scrollTrigger: { trigger: "[data-q-close]", start: "top 88%", once: true } });

      gsap.fromTo("[data-q-line]",
        { opacity: 0, y: 30, filter: "blur(5px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: "[data-q-line]", start: "top 88%", once: true } });

      gsap.fromTo("[data-bottom-line]",
        { scaleX: 0 },
        { scaleX: 1, duration: 1, ease: "power3.inOut",
          scrollTrigger: { trigger: "[data-bottom-line]", start: "top 92%", once: true } });

    }, root);
    return () => ctx.revert();
  }, []);

  const marqueePhrase = `${TAGLINE}${SEPARATOR}`;
  const marqueeContent = Array(4).fill(marqueePhrase).join("");

  return (
    <section
      id="manifesto"
      ref={root}
      className="relative bg-craterlight overflow-hidden"
      style={{ padding: "clamp(5rem, 9vw, 8rem) 0 clamp(5rem, 9vw, 8rem)" }}
    >
      <div ref={glowRef} className="pointer-events-none absolute inset-0 z-0" />

      {/* ═══ MARQUEE ═══ */}
      <div
        data-marquee-wrap
        className="relative w-full overflow-hidden select-none"
        style={{
          opacity: 0,
          WebkitMaskImage: "linear-gradient(90deg, transparent 0%, black 6%, black 94%, transparent 100%)",
          maskImage: "linear-gradient(90deg, transparent 0%, black 6%, black 94%, transparent 100%)",
        }}
      >
        <div ref={marqueeRef} className="flex whitespace-nowrap will-change-transform">
          <span
            className="font-bold"
            style={{
              fontFamily: "'Times New Roman', 'Times', 'Georgia', serif",
              fontSize: "clamp(4rem, 10vw, 9rem)",
              lineHeight: 1,
              color: INK,
              opacity: 0.06,
              letterSpacing: "-0.02em",
            }}
          >
            {marqueeContent}
          </span>
        </div>
      </div>

      {/* ═══ QUOTE — center aligned ═══ */}
      <Container className="relative z-10">
        {/* Decorative header: ——— ◆ MANIFESTO ◆ ——— */}
        <div className="flex items-center justify-center gap-4 mt-10 md:mt-14">
          <div
            data-line-left
            className="origin-right"
            style={{
              width: "clamp(2rem, 8vw, 5rem)",
              height: "1px",
              background: `linear-gradient(90deg, rgba(${GOLD_RGB},0.05), ${GOLD})`,
            }}
          />
          <div className="flex items-center gap-3">
            <div
              data-diamond
              className="shrink-0"
              style={{
                width: "6px",
                height: "6px",
                background: GOLD,
                transform: "rotate(45deg)",
                opacity: 0,
              }}
            />
            <p
              data-eyebrow
              className="font-body text-xs uppercase tracking-[0.3em]"
              style={{ color: GOLD, opacity: 0 }}
            >
              Manifesto
            </p>
            <div
              data-diamond
              className="shrink-0"
              style={{
                width: "6px",
                height: "6px",
                background: GOLD,
                transform: "rotate(45deg)",
                opacity: 0,
              }}
            />
          </div>
          <div
            data-line-right
            className="origin-left"
            style={{
              width: "clamp(2rem, 8vw, 5rem)",
              height: "1px",
              background: `linear-gradient(90deg, ${GOLD}, rgba(${GOLD_RGB},0.05))`,
            }}
          />
        </div>

        {/* The quote — centered with equal gaps */}
        <div className="mt-10 md:mt-14 flex flex-col items-center text-center">
          {/* Open mark - EQUAL GAP */}
          <span
            data-q-open
            className="select-none block leading-none"
            style={{
              fontFamily: "'Times New Roman', 'Times', 'Georgia', serif",
              fontSize: "clamp(5rem, 10vw, 8rem)",
              lineHeight: 0.8,
              color: GOLD,
              opacity: 0,
              marginBottom: "0.5rem",
            }}
          >
            &ldquo;
          </span>

          {/* Body with highlighted words */}
          <div className="max-w-4xl px-4">
            <p
              data-q-line
              className="font-heading font-bold tracking-tight"
              style={{
                fontSize: "clamp(1.55rem, 3.8vw, 3rem)",
                lineHeight: 1.3,
                color: INK,
                opacity: 0,
              }}
            >
              {QUOTE_PARTS.map((part, index) => (
                <span
                  key={index}
                  style={{
                    color: part.highlight ? GOLD : INK,
                    transition: "color 0.3s ease",
                  }}
                >
                  {part.text}
                </span>
              ))}
            </p>
          </div>

          {/* Close mark - EQUAL GAP */}
          <span
            data-q-close
            className="select-none block leading-none"
            style={{
              fontFamily: "'Times New Roman', 'Times', 'Georgia', serif",
              fontSize: "clamp(5rem, 10vw, 8rem)",
              lineHeight: 1.5,
              color: GOLD,
              opacity: 0,
              marginTop: "0.5rem",
            }}
          >
            &rdquo;
          </span>
        </div>

        {/* Bottom ornamental line */}
        <div className="flex justify-center mt-10 md:mt-14">
          <div
            data-bottom-line
            className="origin-center"
            style={{
              width: "clamp(3rem, 10vw, 6rem)",
              height: "1px",
              background: `linear-gradient(90deg, rgba(${GOLD_RGB},0.05), ${GOLD} 50%, rgba(${GOLD_RGB},0.05))`,
            }}
          />
        </div>
      </Container>
    </section>
  );
}