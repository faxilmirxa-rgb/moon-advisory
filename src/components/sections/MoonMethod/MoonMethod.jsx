import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "react-router-dom";
import { Container } from "../../primitives/Container";

gsap.registerPlugin(ScrollTrigger);

const PHASES = [
  {
    n: "01", key: "Scan", title: "Project Scan",
    desc: "We study the plans and find what's leaking value.",
    items: ["Unit mix vs demand", "Pricing gaps vs competitors", "Layouts, views & sellability", "Missed premium opportunities"],
  },
  {
    n: "02", key: "Fit", title: "Market Fit",
    desc: "We map the project against real buyer demand.",
    items: ["Buyer segments", "Winning price ranges", "Fast-selling configurations", "Competitor strengths & gaps"],
  },
  {
    n: "03", key: "Fix", title: "Product Fix",
    desc: "We reshape the product to command a premium.",
    items: ["Layout changes", "Unit-mix correction", "Amenity planning", "Design linked to buyer preference"],
  },
  {
    n: "04", key: "GTM", title: "Go-To-Market",
    desc: "We launch it as a distinct, desirable event.",
    items: ["Clear positioning", "Sales pitch for CPs & team", "Launch & pricing strategy", "Experience inputs"],
  },
];

export function MoonMethod() {
  const root = useRef(null);
  const line = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray("[data-fade]").forEach((el) => {
        gsap.from(el, { y: 50, opacity: 0, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%" } });
      });
      // progress line draws as you scroll through the phases
      gsap.fromTo(line.current, { scaleY: 0 }, {
        scaleY: 1, ease: "none",
        scrollTrigger: { trigger: line.current, start: "top 70%", end: "bottom 60%", scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="method" ref={root} className="relative bg-new-moon text-full-moon py-24 md:py-40 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{ backgroundImage: "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)", backgroundSize: "56px 56px", maskImage: "radial-gradient(ellipse at 50% 20%, black 40%, transparent 85%)" }} />

      <Container className="relative">
        {/* heading */}
        <div className="max-w-3xl">
          <p data-fade className="font-body text-xs uppercase tracking-[0.3em] text-signal">Section 05 — The Moon Method</p>
          <h2 data-fade className="font-heading text-4xl md:text-6xl font-bold tracking-tight mt-6 leading-[1.0]">
            A method, not<br />a meeting.
          </h2>
          <p data-fade className="font-body text-lg text-lunar mt-8 leading-relaxed">
            Four phases that turn a set of plans into an engineered, differentiated launch —
            with a measurable financial outcome at every step.
          </p>
        </div>

        {/* roadmap */}
        <div className="mt-20 relative pl-0 md:pl-8">
          {/* vertical progress rail (desktop) */}
          <div className="absolute left-[27px] top-4 bottom-4 w-px bg-full-moon/10 hidden md:block">
            <div ref={line} className="absolute inset-0 origin-top bg-signal"
              style={{ boxShadow: "0 0 12px 0 var(--color-signal)" }} />
          </div>

          <div className="flex flex-col gap-6">
            {PHASES.map((p) => (
              <div key={p.n} data-fade className="group relative flex flex-col md:flex-row gap-6 md:gap-10">
                {/* node */}
                <div className="flex md:flex-col items-center md:items-start gap-4 md:w-14 shrink-0">
                  <span className="relative z-10 grid h-14 w-14 place-items-center rounded-full border border-full-moon/20 bg-new-moon font-heading text-lg font-bold group-hover:border-signal group-hover:text-signal transition-colors duration-500">
                    {p.n}
                  </span>
                </div>

                {/* card */}
                <div className="flex-1 rounded-3xl border border-full-moon/10 bg-eclipse p-8 transition-all duration-500 group-hover:-translate-y-1 group-hover:border-full-moon/30">
                  <div className="flex items-center justify-between">
                    <h3 className="font-heading text-2xl md:text-3xl font-bold">{p.title}</h3>
                    <span className="font-body text-[10px] uppercase tracking-widest px-3 py-1 rounded-full bg-signal/10 text-signal">{p.key}</span>
                  </div>
                  <p className="font-body text-base text-lunar mt-3">{p.desc}</p>
                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {p.items.map((it) => (
                      <div key={it} className="flex items-center gap-3 rounded-xl border border-full-moon/5 bg-new-moon/40 px-4 py-3">
                        <span className="h-1.5 w-1.5 rounded-full bg-signal shrink-0" />
                        <span className="font-body text-sm text-full-moon/90">{it}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div data-fade className="mt-16 flex justify-center">
          <Link to="/method"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-full-moon px-8 py-4">
            <span className="absolute inset-0 bg-signal translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
            <span className="relative z-10 font-body text-sm font-medium text-new-moon">See the full method</span>
            <span className="relative z-10 text-new-moon transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </Container>
    </section>
  );
}