import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Container } from "../../primitives/Container";

gsap.registerPlugin(ScrollTrigger);

const ENGINES = [
  {
    id: "product",
    n: "01",
    title: "Product Engineering",
    goal: "Design products people genuinely want.",
    body: "We improve the physical product itself — before a single wall is priced.",
    items: ["Architectural value audit", "Layout optimization", "Unit-mix strategy", "Sellability index"],
  },
  {
    id: "value",
    n: "02",
    title: "Value Engineering",
    goal: "Increase value per square foot.",
    body: "We maximize the financial outcome of every design decision through objective reasoning.",
    items: ["Elevation consultation", "Premium layering", "Micro-market benchmarking", "Revenue uplift model"],
  },
  {
    id: "market",
    n: "03",
    title: "Market Engineering",
    goal: "Make product and perception work together.",
    body: "We ensure the way a project is positioned is earned by the product itself.",
    items: ["Positioning strategy", "Brand strategy", "Digital strategy", "Experience design"],
  },
];

export function UnifiedIntelligence() {
  const root = useRef(null);
  const [active, setActive] = useState("product");

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray("[data-fade]").forEach((el) => {
        gsap.from(el, { y: 50, opacity: 0, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%" } });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="unified-intelligence" ref={root} className="relative bg-craterlight text-new-moon py-24 md:py-40">
      <Container>
        {/* heading */}
        <div className="max-w-3xl">
          <p data-fade className="font-body text-xs uppercase tracking-[0.3em] text-signal-dim">Section 04 — Unified Intelligence</p>
          <h2 data-fade className="font-heading text-4xl md:text-6xl font-bold tracking-tight mt-6 leading-[1.0]">
            Three engines.<br />One system.
          </h2>
          <p data-fade className="font-body text-lg text-ash mt-8 leading-relaxed">
            Most firms specialize in one discipline. Moon fuses architecture, finance, and market
            intelligence into a single decision-making system — so nothing is left to instinct.
          </p>
        </div>

        {/* accordion of engines */}
        <div data-fade className="mt-16 flex flex-col gap-4">
          {ENGINES.map((e) => {
            const open = active === e.id;
            return (
              <div key={e.id}
                onClick={() => setActive(e.id)}
                className={`group cursor-pointer rounded-3xl border p-8 md:p-10 transition-all duration-500
                  ${open ? "border-new-moon bg-new-moon text-full-moon" : "border-new-moon/10 bg-full-moon hover:border-new-moon/40"}`}>
                {/* header row */}
                <div className="flex items-center justify-between gap-6">
                  <div className="flex items-baseline gap-6">
                    <span className={`font-heading text-sm ${open ? "text-signal" : "text-signal-dim"}`}>{e.n}</span>
                    <h3 className="font-heading text-2xl md:text-4xl font-bold">{e.title}</h3>
                  </div>
                  <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-transform duration-500
                    ${open ? "border-signal text-signal rotate-45" : "border-new-moon/20 text-new-moon"}`}>+</span>
                </div>

                {/* expandable body */}
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden">
                      <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr] gap-8 pt-8">
                        <div>
                          <p className="font-heading text-xl font-bold text-signal">{e.goal}</p>
                          <p className="font-body text-sm text-lunar mt-3 leading-relaxed max-w-sm">{e.body}</p>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          {e.items.map((it) => (
                            <div key={it} className="rounded-xl border border-full-moon/10 bg-eclipse px-4 py-3">
                              <span className="font-body text-sm">{it}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div data-fade className="mt-16 flex justify-center">
          <Link to="/unified-intelligence"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-new-moon px-8 py-4">
            <span className="absolute inset-0 bg-signal translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
            <span className="relative z-10 font-body text-sm font-medium text-full-moon transition-colors group-hover:text-new-moon">See the full system</span>
            <span className="relative z-10 text-full-moon transition-all duration-300 group-hover:text-new-moon group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </Container>
    </section>
  );
}