import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Container } from "../../primitives/Container";

gsap.registerPlugin(ScrollTrigger);

// the manifesto, broken into phrases so words can highlight as you scroll
const LINES = [
  { text: "A developer produces units.", plain: true },
  { text: "A curator produces addresses.", accent: true },
  { text: "We don't help developers market ordinary projects.", plain: true },
  { text: "We help them engineer extraordinary ones —", plain: true },
  { text: "designed to be coveted, not compared.", accent: true },
];

export function Manifesto() {
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // each line rises + brightens as it enters
      gsap.utils.toArray("[data-line]").forEach((el) => {
        gsap.fromTo(el,
          { opacity: 0.15, y: 30 },
          { opacity: 1, y: 0, duration: 1, ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 80%" } });
      });
      gsap.utils.toArray("[data-fade]").forEach((el) => {
        gsap.from(el, { y: 40, opacity: 0, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%" } });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="manifesto" ref={root} className="relative bg-craterlight text-new-moon py-32 md:py-48 overflow-hidden">
      {/* oversized watermark word */}
      <span className="pointer-events-none absolute -right-10 top-10 font-heading font-bold text-[22vw] leading-none text-new-moon/[0.03] select-none">
        BELIEF
      </span>

      <Container className="relative">
        <p data-fade className="font-body text-xs uppercase tracking-[0.3em] text-signal-dim">Section 06 — Manifesto</p>

        {/* the statement */}
        <div className="mt-14 max-w-4xl flex flex-col gap-6 md:gap-8">
          {LINES.map((l, i) => (
            <p key={i} data-line
              className={`font-heading font-bold tracking-tight leading-[1.05]
                ${l.accent ? "text-signal-dim text-4xl md:text-6xl" : "text-new-moon text-3xl md:text-5xl"}`}>
              {l.text}
            </p>
          ))}
        </div>

        {/* signature block */}
        <div data-fade className="mt-24 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-10 md:items-end border-t border-new-moon/10 pt-10">
          <p className="font-body text-lg text-ash max-w-xl leading-relaxed">
            We didn't start Moon to build another consultancy. We started it after seeing the same
            pattern repeat — strong architecture, aggressive marketing, and underwhelming outcomes.
            The problem was never effort. It was fragmentation.
          </p>
          <div className="text-right">
            <p className="font-heading text-xl font-bold">Moon Advisory</p>
            <p className="font-body text-xs uppercase tracking-widest text-ash mt-1">Pune · India</p>
          </div>
        </div>
      </Container>
    </section>
  );
}