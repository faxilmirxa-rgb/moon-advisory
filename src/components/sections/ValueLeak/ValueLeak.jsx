import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "react-router-dom";
import { Container } from "../../primitives/Container";

gsap.registerPlugin(ScrollTrigger);

const TRADITIONAL = ["Architecture", "Marketing", "Sales"];
const MOON = ["Market Intelligence", "Product Engineering", "Positioning", "Revenue"];

export function ValueLeak() {
  const root = useRef(null);
  const leak = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray("[data-fade]").forEach((el) => {
        gsap.from(el, { y: 50, opacity: 0, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 82%" } });
      });
      // the "leak" drip animation loops
      gsap.to(leak.current, { opacity: 1, duration: 0.4,
        scrollTrigger: { trigger: leak.current, start: "top 80%" } });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="value-leak" ref={root} className="relative bg-new-moon text-full-moon py-24 md:py-40 overflow-hidden">
      {/* faint grid */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{ backgroundImage: "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)", backgroundSize: "56px 56px", maskImage: "radial-gradient(ellipse at 50% 30%, black 40%, transparent 85%)" }} />

      <Container className="relative">
        {/* heading */}
        <div className="max-w-3xl">
          <p data-fade className="font-body text-xs uppercase tracking-[0.3em] text-signal">Section 03 — The Value Leak</p>
          <h2 data-fade className="font-heading text-4xl md:text-6xl font-bold tracking-tight mt-6 leading-[1.0]">
            You lose value<br />before you break ground.
          </h2>
          <p data-fade className="font-body text-lg text-lunar mt-8 leading-relaxed">
            The highest value of any project is decided at the planning stage — not rescued later in sales.
            When architecture, market intelligence, and positioning work in sequence instead of together,
            value quietly drains away.
          </p>
        </div>

        {/* two flows compared */}
        <div className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* traditional — leaks */}
          <div data-fade ref={leak} className="relative rounded-3xl border border-full-moon/10 bg-eclipse p-8 md:p-10">
            <div className="flex items-center justify-between">
              <span className="font-body text-xs uppercase tracking-widest text-lunar">Traditional flow</span>
              <span className="font-body text-[10px] uppercase tracking-widest px-3 py-1 rounded-full border border-full-moon/20 text-lunar">Sequential</span>
            </div>
            <div className="mt-8 flex flex-col gap-3">
              {TRADITIONAL.map((step, i) => (
                <div key={step}>
                  <div className="flex items-center gap-4 rounded-xl border border-full-moon/10 bg-new-moon/40 px-5 py-4">
                    <span className="font-heading text-sm text-lunar">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-heading text-lg font-bold">{step}</span>
                  </div>
                  {i < TRADITIONAL.length - 1 && (
                    <div className="flex justify-center py-1"><span className="text-lunar/40">↓</span></div>
                  )}
                </div>
              ))}
            </div>
            {/* leak indicator */}
            <div className="mt-8 flex items-center gap-3 rounded-xl bg-new-moon/50 px-5 py-4">
              <span className="relative flex h-3 w-3">
                <span className="absolute inline-flex h-full w-full rounded-full bg-red-500/60 animate-ping" />
                <span className="relative inline-flex h-3 w-3 rounded-full bg-red-500" />
              </span>
              <span className="font-body text-sm text-lunar">Value leaks at every handoff.</span>
            </div>
          </div>

          {/* moon — captures */}
          <div data-fade className="relative rounded-3xl border border-signal/40 bg-eclipse p-8 md:p-10"
            style={{ boxShadow: "0 0 40px -20px var(--color-signal)" }}>
            <div className="flex items-center justify-between">
              <span className="font-body text-xs uppercase tracking-widest text-signal">The Moon flow</span>
              <span className="font-body text-[10px] uppercase tracking-widest px-3 py-1 rounded-full bg-signal/15 text-signal">Unified</span>
            </div>
            <div className="mt-8 flex flex-col gap-3">
              {MOON.map((step, i) => (
                <div key={step}>
                  <div className="flex items-center gap-4 rounded-xl border border-signal/20 bg-new-moon/40 px-5 py-4">
                    <span className="font-heading text-sm text-signal">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-heading text-lg font-bold">{step}</span>
                  </div>
                  {i < MOON.length - 1 && (
                    <div className="flex justify-center py-1"><span className="text-signal/50">↓</span></div>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-8 flex items-center gap-3 rounded-xl bg-signal/10 px-5 py-4">
              <span className="h-3 w-3 rounded-full bg-signal" style={{ boxShadow: "0 0 10px 2px var(--color-signal)" }} />
              <span className="font-body text-sm text-signal">Value is captured, not lost.</span>
            </div>
          </div>
        </div>

        {/* belief line + CTA */}
        <div className="mt-24 flex flex-col items-center text-center">
          <p data-fade className="font-heading text-3xl md:text-5xl font-bold leading-tight max-w-3xl">
            Value is either engineered early<br /><span className="text-lunar">or lost forever.</span>
          </p>
          <div data-fade className="mt-10">
            <Link to="/value-leak"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-full-moon px-8 py-4">
              <span className="absolute inset-0 bg-signal translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
              <span className="relative z-10 font-body text-sm font-medium text-new-moon">Explore the Value Leak</span>
              <span className="relative z-10 text-new-moon transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}