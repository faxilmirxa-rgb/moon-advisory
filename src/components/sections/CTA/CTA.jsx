import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Container } from "../../primitives/Container";

gsap.registerPlugin(ScrollTrigger);

const GOLD = "#C8A97E";
const GOLD_RGB = "200,169,126";

/* ═══════════ HERO-STYLE CTA BUTTON ═══════════
   Bordered pill, inset fill that fades in/out on hover (not a sweep).
   Text + arrow crossfade color. Matches the Hero exactly. */
function CtaButton({ href, children }) {
  return (
    <a
      href={href}
      className="group relative inline-flex cursor-pointer items-center gap-2.5 rounded-full border-2 border-white px-8 py-4 font-body text-sm font-semibold tracking-[0.04em] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03] active:scale-[0.98]"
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
    </a>
  );
}

/* ═══════════════════════ MAIN ═══════════════════════ */
export function CTA() {
  const root = useRef(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: "top 72%", once: true },
      });

      tl.fromTo("[data-eyebrow]",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, 0);

      tl.fromTo("[data-heading]",
        { opacity: 0, y: 60, filter: "blur(12px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.2, ease: "power3.out" }, 0.15);

      tl.fromTo("[data-body]",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }, 0.4);

      tl.fromTo("[data-cta-btn]",
        { opacity: 0, y: 20, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "back.out(1.3)" }, 0.6);

      tl.fromTo("[data-contact]",
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, 0.8);
    }, root);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const onMove = (e) =>
      setMouse({
        x: (e.clientX / window.innerWidth - 0.5) * 40,
        y: (e.clientY / window.innerHeight - 0.5) * 40,
      });
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section
      id="contact"
      ref={root}
      className="relative bg-new-moon text-full-moon py-32 md:py-48 overflow-hidden"
    >
      {/* Grid + glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse at 50% 50%, black 30%, transparent 80%)",
        }}
      />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[40vh] w-[40vh] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px]"
        style={{
          background: `radial-gradient(circle, rgba(${GOLD_RGB},0.12), transparent 70%)`,
          transform: `translate(calc(-50% + ${mouse.x}px), calc(-50% + ${mouse.y}px))`,
        }}
      />

      <Container className="relative">
        <div className="max-w-3xl mx-auto text-center">
          {/* ── Content ── */}
          <p
            data-eyebrow
            className="font-body text-xs uppercase tracking-[0.3em]"
            style={{ color: GOLD, opacity: 0 }}
          >
            Start the Conversation
          </p>

         <h2
  data-heading
  className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mt-8 leading-[1.0]"
  style={{ opacity: 0 }}
>
  Let's find the value hiding in your <span style={{ color: GOLD }}>next project.</span>
</h2>

          <p
            data-body
            className="font-body text-lg text-lunar mt-8 leading-relaxed max-w-2xl mx-auto"
            style={{ opacity: 0 }}
          >
            Bring us your plans before you break ground. We'll show you where
            the value leaks — and how to engineer it back in.
          </p>

          <div data-cta-btn className="mt-10" style={{ opacity: 0 }}>
            <CtaButton href="/contact">Start the Conversation</CtaButton>
          </div>

          {/* Contact details */}
          <div
            data-contact
            className="mt-12 flex flex-col sm:flex-row sm:items-center justify-center gap-4 sm:gap-8"
            style={{ opacity: 0 }}
          >
            <a
              href="tel:+918855825851"
              className="group flex items-center gap-3 font-body text-sm text-lunar hover:text-full-moon transition-colors"
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ background: GOLD, boxShadow: `0 0 6px 1px rgba(${GOLD_RGB},0.4)` }}
              />
              +91 88558 25851
            </a>
            <span className="hidden sm:block h-4 w-px bg-full-moon/20" />
            <span className="font-body text-sm text-lunar">
              Smartworks (43 EQ), Balewadi, Pune
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}