import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Container } from "../../primitives/Container";

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  { k: "01", year: "2020", who: "Developer A", note: "Launches with an infinity pool and a double-height lobby. It performs well." },
  { k: "02", year: "2021", who: "Developer B", note: "Studies the data and replicates the features. Buyers begin to expect them." },
  { k: "03", year: "2022", who: "Developer C", note: "Builds them in as baseline. Adds a rooftop yoga deck to stand out." },
  { k: "04", year: "2023", who: "Everyone", note: "Every project offers the same checklist. Differentiators are now table stakes.", end: true },
];

const PROBLEMS = [
  { n: "01", title: "Luxury Commoditization", body: "High-end finishes appear in every development, losing their premium appeal." },
  { n: "02", title: "Amenity Replication", body: "Pools, gyms, and co-working lounges are no longer differentiators — they're expected." },
  { n: "03", title: "Pricing Pressure", body: "Without differentiation, developers compete on price alone. Margins erode." },
];

const BARS = [
  { label: "Registrations", value: 25, sign: "+" },
  { label: "Stamp duty", value: 33, sign: "+" },
  { label: "Price / sq ft", value: 11, sign: "+" },
  { label: "Units sold", value: -5, sign: "", loss: true },
];

/* ---------- LIVE PROOF STRIP ---------- */
function LiveStrip() {
  const panel = useRef(null);
  const bars = useRef([]);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const max = 33;
      bars.current.forEach((bar, i) => {
        gsap.fromTo(bar, { height: "0%" }, {
          height: `${(Math.abs(BARS[i].value) / max) * 100}%`,
          duration: 1.1, ease: "power3.out", delay: i * 0.1,
          scrollTrigger: { trigger: panel.current, start: "top 80%", onEnter: () => setLive(true) },
        });
      });
    }, panel);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!live) return;
    const id = setInterval(() => {
      bars.current.forEach((b) => b && gsap.to(b, {
        scaleY: 1 + (Math.random() - 0.5) * 0.04, transformOrigin: "bottom",
        duration: 0.5, ease: "sine.inOut", yoyo: true, repeat: 1 }));
    }, 1500);
    return () => clearInterval(id);
  }, [live]);

  return (
    <div ref={panel} className="relative rounded-3xl border border-new-moon/10 bg-new-moon text-full-moon p-8 md:p-10 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{ backgroundImage: "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)", backgroundSize: "44px 44px" }} />
      <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-signal" style={{ boxShadow: "0 0 8px 2px var(--color-signal)", animation: "twinkle 1.2s ease-in-out infinite" }} />
            <span className="font-body text-[10px] uppercase tracking-widest text-signal">Live · Pune market</span>
          </div>
          <h3 className="font-heading text-2xl md:text-3xl font-bold mt-3 max-w-sm leading-tight">
            The market is telling on itself.
          </h3>
          <p className="font-body text-sm text-lunar mt-3 max-w-sm leading-relaxed">
            Prices climb while sales fall — <span className="text-signal">supply is outrunning demand.</span>
          </p>
        </div>

        {/* bars */}
        <div className="flex items-end gap-4 md:gap-6 h-44">
          {BARS.map((b, i) => (
            <div key={i} className="flex flex-col items-center justify-end h-full w-14">
              <span className={`font-heading text-lg font-bold mb-2 ${b.loss ? "text-signal" : "text-full-moon"}`}>{b.sign}{b.value}%</span>
              <div className="relative w-full flex-1 flex items-end">
                <div ref={(el) => (bars.current[i] = el)}
                  className={`w-full rounded-t ${b.loss ? "bg-signal" : "bg-full-moon/80"}`}
                  style={b.loss ? { boxShadow: "0 0 18px 0 var(--color-signal)" } : {}} />
                {b.loss && <span className="absolute -top-1 left-1/2 -translate-x-1/2 h-2.5 w-2.5 rounded-full bg-signal"
                  style={{ boxShadow: "0 0 10px 3px var(--color-signal)", animation: "twinkle 0.9s ease-in-out infinite" }} />}
              </div>
              <span className={`font-body text-[10px] mt-2 text-center leading-tight ${b.loss ? "text-signal" : "text-lunar"}`}>{b.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- SECTION ---------- */
export function Problem() {
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray("[data-fade]").forEach((el) => {
        gsap.from(el, { y: 50, opacity: 0, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 82%" } });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="problem" ref={root} className="relative bg-craterlight text-new-moon py-24 md:py-40">
      <Container>
        {/* split: sticky statement + scrolling story */}
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-20">
          {/* LEFT — sticky */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p data-fade className="font-body text-xs uppercase tracking-[0.3em] text-signal-dim">Section 02 — The Problem</p>
            <h2 data-fade className="font-heading text-4xl md:text-6xl font-bold tracking-tight mt-6 leading-[1.0]">
              Luxury has<br />become a<br /><span className="relative inline-block">
                commodity.
                <span className="absolute -bottom-2 left-0 h-[3px] w-full bg-signal" style={{ boxShadow: "0 0 12px 0 var(--color-signal)" }} />
              </span>
            </h2>
            <p data-fade className="font-body text-lg text-ash mt-8 max-w-md leading-relaxed">
              Traditional development is failing. Differentiation is disappearing — and pricing power is sliding to the buyer.
            </p>
            <div data-fade className="mt-10 flex items-center gap-4 text-ash">
              <span className="h-px w-10 bg-ash" />
              <span className="font-body text-xs uppercase tracking-widest">Scroll the cycle →</span>
            </div>
          </div>

          {/* RIGHT — the replication story, vertical connected list */}
          <div className="relative">
            {/* vertical line */}
            <span className="absolute left-[18px] top-2 bottom-2 w-px bg-new-moon/15 hidden sm:block" />
            <div className="flex flex-col gap-8">
              {STEPS.map((s) => (
                <div key={s.k} data-fade className="group relative flex gap-6">
                  {/* node */}
                  <span className={`relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full font-heading text-sm font-bold
                    ${s.end ? "bg-new-moon text-signal ring-2 ring-signal" : "bg-new-moon text-full-moon"}`}>
                    {s.k}
                  </span>
                  {/* card */}
                  <div className={`flex-1 rounded-2xl border p-6 transition-all duration-500 group-hover:-translate-y-1
                    ${s.end ? "border-signal bg-new-moon text-full-moon" : "border-new-moon/10 bg-full-moon group-hover:border-new-moon/40"}`}>
                    <div className="flex items-center justify-between">
                      <span className={`font-body text-xs tracking-widest ${s.end ? "text-lunar" : "text-ash"}`}>{s.year}</span>
                      {s.end && <span className="font-body text-[10px] uppercase tracking-widest px-2 py-1 rounded-full bg-signal/15 text-signal">Identical</span>}
                    </div>
                    <h4 className="font-heading text-xl font-bold mt-3">{s.who}</h4>
                    <p className={`font-body text-sm mt-2 leading-relaxed ${s.end ? "text-lunar" : "text-ash"}`}>{s.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* three problems — clean row under the split */}
        <div className="mt-28 grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROBLEMS.map((p) => (
            <div key={p.n} data-fade
              className="group relative rounded-2xl border border-new-moon/10 bg-full-moon p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-new-moon/40">
              <span className="font-heading text-4xl font-bold text-new-moon/10 group-hover:text-signal transition-colors duration-500">{p.n}</span>
              <h3 className="font-heading text-xl font-bold mt-4">{p.title}</h3>
              <p className="font-body text-sm text-ash mt-3 leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>

        {/* live proof strip */}
        <div data-fade className="mt-8"><LiveStrip /></div>

        {/* punchline */}
        <p data-fade className="font-heading text-3xl md:text-5xl font-bold text-center mt-28 leading-tight">
          This is not a pricing problem.<br />
          <span className="text-signal-dim">It is a meaning problem.</span>
        </p>
      </Container>
    </section>
  );
}