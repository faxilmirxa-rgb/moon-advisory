import { useEffect, useRef, useCallback } from "react";
import { motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Container } from "../components/primitives/Container";
import teamImage from "../assets/team.png";

gsap.registerPlugin(ScrollTrigger);

const WARM = "#C8A97E";
const EASE = [0.22, 1, 0.36, 1];

/* ─── MaskWord ─── */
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

/* ─── CTA Button (original) ─── */
function CtaButton({ href, children, dark = false }) {
  return (
    <a href={href} className={`group relative inline-flex cursor-pointer items-center gap-2.5 rounded-full border-2 px-8 py-4 font-body text-sm font-semibold tracking-[0.04em] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03] active:scale-[0.98] ${dark ? "border-[#C8A97E]" : "border-black"}`}>
      <span aria-hidden className={`pointer-events-none absolute inset-[3px] rounded-full opacity-0 transition-opacity duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 ${dark ? "bg-[#C8A97E]" : "bg-black"}`} />
      <span className={`relative z-10 transition-colors duration-300 group-hover:text-white ${dark ? "text-[#C8A97E]" : "text-black"}`}>{children}</span>
      <span className={`relative z-10 transition-[color,transform] duration-300 group-hover:translate-x-0.5 group-hover:text-white ${dark ? "text-[#C8A97E]" : "text-black"}`}>&rarr;</span>
    </a>
  );
}

/* ─── Scroll reveal ─── */
function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(el,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1.1, ease: "power3.out", delay,
          scrollTrigger: { trigger: el, start: "top 90%", once: true } },
      );
    }, el);
    return () => ctx.revert();
  }, [delay]);
  return <div ref={ref} className={className} style={{ opacity: 0 }}>{children}</div>;
}

/* ─── Belief Card — premium with golden accent ─── */
function BeliefCard({ number, title, description, delay = 0 }) {
  const ref = useRef(null);

  const enter = useCallback(() => {
    const c = ref.current; if (!c) return;
    c.style.transform = "translateY(-8px)";
    c.style.boxShadow = "0 24px 64px rgba(200,169,126,0.12), 0 8px 24px rgba(0,0,0,0.08)";
  }, []);
  const leave = useCallback(() => {
    const c = ref.current; if (!c) return;
    c.style.transform = "translateY(0)";
    c.style.boxShadow = "0 4px 24px rgba(0,0,0,0.05)";
  }, []);

  return (
    <Reveal delay={delay}>
      <div
        ref={ref}
        className="relative rounded-2xl bg-white h-full overflow-hidden"
        style={{
          boxShadow: "0 4px 24px rgba(0,0,0,0.05)",
          transition: "transform .6s cubic-bezier(.22,1,.36,1), box-shadow .6s cubic-bezier(.22,1,.36,1)",
        }}
        onMouseEnter={enter}
        onMouseLeave={leave}
      >
        {/* Top golden accent bar */}
        <div className="h-1" style={{ background: `linear-gradient(to right, ${WARM}, rgba(200,169,126,0.3))` }} />

        <div className="p-8 md:p-10">
          {/* Large watermark number */}
          <span
            className="font-heading text-[5rem] md:text-[6rem] font-bold leading-none block mb-2"
            style={{ color: "rgba(200,169,126,0.08)" }}
          >
            {number}
          </span>

          <h3 className="font-heading text-xl md:text-2xl font-bold tracking-tight mb-4 -mt-8 relative" style={{ color: "rgba(0,0,0,0.88)" }}>
            {title}
          </h3>

          {/* Golden dot separator */}
          <div className="flex items-center gap-2 mb-4">
            <span className="h-1 w-1 rounded-full" style={{ backgroundColor: WARM }} />
            <span className="h-px w-8" style={{ backgroundColor: WARM, opacity: 0.3 }} />
          </div>

          <p className="font-body text-[0.9375rem] leading-[1.75]" style={{ color: "rgba(0,0,0,0.45)" }}>
            {description}
          </p>
        </div>
      </div>
    </Reveal>
  );
}

/* ─── Approach Row ─── */
function ApproachRow({ number, title, description, delay = 0 }) {
  const ref = useRef(null);
  const enter = useCallback(() => { if (ref.current) ref.current.style.borderBottomColor = "rgba(200,169,126,0.3)"; }, []);
  const leave = useCallback(() => { if (ref.current) ref.current.style.borderBottomColor = "rgba(255,255,255,0.06)"; }, []);

  return (
    <Reveal delay={delay}>
      <div
        ref={ref}
        className="flex gap-6 md:gap-10 py-8 md:py-10 items-start"
        style={{ borderBottom: "1px solid rgba(255,255,255,0.06)", transition: "border-color .5s" }}
        onMouseEnter={enter} onMouseLeave={leave}
      >
        <span className="font-heading text-4xl md:text-5xl font-bold shrink-0 w-16 md:w-20" style={{ color: "rgba(200,169,126,0.2)" }}>{number}</span>
        <div>
          <h3 className="font-heading text-xl md:text-2xl font-bold tracking-tight mb-3" style={{ color: "rgba(255,255,255,0.9)" }}>{title}</h3>
          <p className="font-body text-lg leading-relaxed" style={{ color: "rgba(255,255,255,0.35)" }}>{description}</p>
        </div>
      </div>
    </Reveal>
  );
}

/* ═══════════════════════════════════════════
   About Page
   ═══════════════════════════════════════════ */
export default function About() {
  return (
    <div className="overflow-hidden">

      {/* ══════════════════════════════════════════
          HERO — text only, centered
         ══════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden flex items-center"
        style={{ backgroundColor: "#0F0F0E", paddingTop: "clamp(7rem, 12vw, 10rem)", paddingBottom: "clamp(2rem, 4vw, 3rem)" }}
      >
        {/* Orbit illustration */}
        <div aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
          <svg width="700" height="700" viewBox="0 0 700 700" fill="none" className="opacity-[0.04] w-[80vw] max-w-[700px] h-auto">
            <circle cx="350" cy="350" r="320" stroke="white" strokeWidth="0.5" />
            <circle cx="350" cy="350" r="230" stroke="white" strokeWidth="0.5" strokeDasharray="4 8" />
            <circle cx="350" cy="350" r="140" stroke="white" strokeWidth="0.5" />
            <circle cx="350" cy="350" r="50" stroke="white" strokeWidth="0.5" strokeDasharray="2 6" />
            <line x1="350" y1="30" x2="350" y2="670" stroke="white" strokeWidth="0.3" />
            <line x1="30" y1="350" x2="670" y2="350" stroke="white" strokeWidth="0.3" />
            <circle cx="350" cy="30" r="3" fill={WARM} opacity="0.5" />
            <circle cx="670" cy="350" r="2.5" fill={WARM} opacity="0.4" />
            <circle cx="200" cy="580" r="2" fill={WARM} opacity="0.3" />
          </svg>
        </div>

        <Container className="relative z-10">
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <div className="mb-6 flex items-center gap-4 md:mb-7">
              <motion.span initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.9, ease: EASE, delay: 0.2 }} className="hidden h-px w-10 origin-right sm:block" style={{ backgroundColor: "rgba(255,255,255,0.15)" }} />
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="font-body text-xs uppercase tracking-[0.3em]" style={{ color: "rgba(255,255,255,0.35)" }}>About Moon Advisory</motion.p>
              <motion.span initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.9, ease: EASE, delay: 0.2 }} className="hidden h-px w-10 origin-left sm:block" style={{ backgroundColor: "rgba(255,255,255,0.15)" }} />
            </div>

            <h1 className="font-heading text-4xl md:text-6xl font-bold leading-[1.0] tracking-tight">
              <MaskWord delay={0.35} className="text-white">
                We see what <span style={{ color: WARM }}>others miss.</span>
              </MaskWord>
            </h1>

            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.8 }} className="font-body text-lg mt-6 leading-relaxed max-w-xl" style={{ color: "rgba(255,255,255,0.35)" }}>
              The value hidden in your next project isn't lost. It's waiting to be engineered.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 1.0 }} className="mt-6 md:mt-8">
              <CtaButton href="/contact" dark>Work With Us</CtaButton>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* ══════════════════════════════════════════
          TEAM IMAGE — all 5 members visible
         ══════════════════════════════════════════ */}
      <section style={{ backgroundColor: "#0F0F0E" }}>
        <Reveal>
          <div className="relative mx-auto overflow-hidden" style={{ maxWidth: "1200px" }}>
            {/* Image at natural aspect — no cropping */}
            <img
              src={teamImage}
              alt="The Moon Advisory Team"
              className="w-full block relative z-0"
              style={{
                height: "auto",
                filter: "grayscale(1) brightness(0.85) contrast(1.15)",
                mixBlendMode: "lighten",
              }}
            />

            {/* Side + top + bottom blend */}
            <div className="pointer-events-none absolute inset-0 z-10" style={{ background: "linear-gradient(to right, #0F0F0E 0%, transparent 6%, transparent 94%, #0F0F0E 100%)" }} />
            <div className="pointer-events-none absolute inset-0 z-10" style={{ background: "linear-gradient(to bottom, #0F0F0E 0%, transparent 25%, transparent 85%, #0F0F0E 100%)" }} />
          </div>
        </Reveal>
      </section>

      {/* ══════════════════════════════════════════
          OUR STORY (light)
         ══════════════════════════════════════════ */}
      <section style={{ backgroundColor: "#F6F5F2", paddingTop: "clamp(5rem, 10vw, 8rem)", paddingBottom: "clamp(5rem, 10vw, 8rem)" }}>
        <Container>
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-4">
              <Reveal>
                <div className="lg:sticky lg:top-32">
                  <p className="font-body text-xs uppercase tracking-[0.3em] mb-4" style={{ color: WARM }}>Our Story</p>
                  <h2 className="font-heading text-4xl md:text-6xl font-bold tracking-tight leading-[1.0]" style={{ color: "rgba(0,0,0,0.88)" }}>Why Moon</h2>
                  <p className="font-heading text-4xl md:text-6xl font-bold tracking-tight leading-[1.0]" style={{ color: "rgba(0,0,0,0.3)" }}>exists.</p>
                  <div className="mt-6 h-px w-12" style={{ backgroundColor: WARM, opacity: 0.4 }} />
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-8">
              <Reveal delay={0.1}>
                <p className="font-body text-lg leading-relaxed mb-6" style={{ color: "rgba(0,0,0,0.55)" }}>
                  We didn't start Moon Advisory to build another consultancy. We started it after observing the same systemic pattern repeat across the industry: strong architecture, aggressive marketing, and yet, underwhelming financial outcomes.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="font-body text-lg leading-relaxed mb-6" style={{ color: "rgba(0,0,0,0.55)" }}>
                  The problem was never a lack of effort. It was structural fragmentation. Architects design for compliance, marketing agencies deploy subjective campaigns, and sales teams are left to defend velocity through heavy discounting. Decisions worth crores were being taken on instinct rather than data.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="rounded-xl p-6 mt-2" style={{ background: "rgba(200,169,126,0.06)", borderLeft: `3px solid ${WARM}` }}>
                  <p className="font-body text-lg leading-relaxed font-medium italic" style={{ color: "rgba(0,0,0,0.7)" }}>
                    "In real estate, value is not created at launch. It is either engineered during the planning phase — or lost forever."
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* ══════════════════════════════════════════
          MISSION
         ══════════════════════════════════════════ */}
      <section className="relative overflow-hidden" style={{ backgroundColor: "#0F0F0E", paddingTop: "clamp(6rem, 14vw, 12rem)", paddingBottom: "clamp(6rem, 14vw, 12rem)" }}>
        {/* Illustration */}
        <div aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
          <svg width="600" height="600" viewBox="0 0 600 600" fill="none" className="opacity-[0.03] w-[70vw] max-w-[600px] h-auto">
            <circle cx="300" cy="300" r="280" stroke="white" strokeWidth="0.5" strokeDasharray="6 10" />
            <circle cx="300" cy="300" r="200" stroke="white" strokeWidth="0.5" />
            <circle cx="300" cy="300" r="120" stroke="white" strokeWidth="0.5" strokeDasharray="3 7" />
            <line x1="300" y1="20" x2="300" y2="580" stroke="white" strokeWidth="0.3" />
            <line x1="20" y1="300" x2="580" y2="300" stroke="white" strokeWidth="0.3" />
          </svg>
        </div>

        <Container className="relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Reveal><p className="font-body text-xs uppercase tracking-[0.3em] mb-8" style={{ color: WARM }}>Our Mission</p></Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-heading text-4xl md:text-6xl font-bold tracking-tight leading-[1.0]" style={{ color: "rgba(255,255,255,0.92)" }}>
                We bring architecture, finance, and perception into{" "}
                <span style={{ color: WARM }}>one unified system.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="font-body text-lg mt-10 leading-relaxed max-w-2xl mx-auto" style={{ color: "rgba(255,255,255,0.35)" }}>
                We operate as a Unified Intelligence Unit for real estate developers. Our core directive is to quantify subjective aesthetics into a defensible, mathematical yield engine.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ══════════════════════════════════════════
          WHAT WE BELIEVE — premium cards
         ══════════════════════════════════════════ */}
      <section style={{ backgroundColor: "#F6F5F2", paddingTop: "clamp(5rem, 10vw, 8rem)", paddingBottom: "clamp(5rem, 10vw, 8rem)" }}>
        <Container>
          <Reveal>
            <div className="max-w-3xl mx-auto text-center mb-14 md:mb-16">
              <p className="font-body text-xs uppercase tracking-[0.3em] mb-6" style={{ color: WARM }}>What We Believe</p>
              <h2 className="font-heading text-4xl md:text-6xl font-bold tracking-tight leading-[1.0]" style={{ color: "rgba(0,0,0,0.88)" }}>
                Three convictions.
                <br className="hidden sm:block" />
                <span style={{ color: WARM }}>Zero compromises.</span>
              </h2>
            </div>
          </Reveal>

          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            <BeliefCard
              number="01"
              title="Value Is Engineered Early"
              description="The decisions made before construction begins determine the financial ceiling of the entire project. Miss this window and no amount of marketing will recover it."
              delay={0}
            />
            <BeliefCard
              number="02"
              title="The Glossy Disconnect Is Fatal"
              description="A strong corporate brand without a distinctive physical product is a promise the building itself breaks. The gap between brochure and experience kills premiums."
              delay={0.12}
            />
            <BeliefCard
              number="03"
              title="Proof Over Promises"
              description="Every design choice must have a measurable financial outcome. We don't trade in opinions — we engineer evidence. If it can't be quantified, it can't be defended."
              delay={0.24}
            />
          </div>
        </Container>
      </section>


      {/* ══════════════════════════════════════════
    DELIVERY ROADMAP
   ══════════════════════════════════════════ */}
<section style={{ backgroundColor: "#0F0F0E", paddingTop: "clamp(5rem, 10vw, 8rem)", paddingBottom: "clamp(5rem, 10vw, 8rem)" }}>
  <Container>
    <div className="max-w-4xl mx-auto">
      <Reveal>
        <div className="mb-12 md:mb-16">
          <p className="font-body text-xs uppercase tracking-[0.3em] mb-6" style={{ color: WARM }}>Delivery Roadmap</p>
          <h2 className="font-heading text-4xl md:text-6xl font-bold tracking-tight leading-[1.0]" style={{ color: "rgba(255,255,255,0.92)" }}>
            Our<span style={{ color: WARM }}> framework.</span>
          </h2>
          <p className="font-body text-lg mt-6 leading-relaxed max-w-2xl" style={{ color: "rgba(255,255,255,0.35)" }}>
            A unified system that governs all downstream product & brand actions.
          </p>
        </div>
      </Reveal>

      <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <ApproachRow 
          number="01" 
          title="NARRATIVE" 
          description="Creating a overarching strategic thought that governs and directs all downstream product & brand actions." 
          delay={0} 
        />
        <ApproachRow 
          number="02" 
          title="PRODUCT" 
          description="Audits facade, massing, & elevation vectors to ensure the physical building directly validates the sovereign narrative." 
          delay={0.08} 
        />
        <ApproachRow 
          number="03" 
          title="INTELLIGENCE" 
          description="Quantifies visual massing, facade proportions, and aesthetics into quantified data to justify an elevated Average Selling Price (ASP)." 
          delay={0.16} 
        />
        <ApproachRow 
          number="04" 
          title="BRANDING" 
          description="Building high-equity branding grounded strictly in physical product proof and narrative alignment." 
          delay={0.24} 
        />
        <ApproachRow 
          number="05" 
          title="IMPACT" 
          description="Maximizes overall IRR of the project by driving per sqft. pricing and accelerating inventory turnover velocity." 
          delay={0.32} 
        />
      </div>
    </div>
  </Container>
</section>

      {/* ══════════════════════════════════════════
          CLOSING CTA
         ══════════════════════════════════════════ */}
      <section className="relative overflow-hidden" style={{ backgroundColor: "#0F0F0E", paddingTop: "clamp(5rem, 10vw, 7rem)", paddingBottom: "clamp(5rem, 10vw, 7rem)" }}>
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(to right, transparent 20%, rgba(200,169,126,0.15) 50%, transparent 80%)` }} />

        <Container className="relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <Reveal><p className="font-body text-xs uppercase tracking-[0.3em] mb-8" style={{ color: WARM }}>Ready?</p></Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-heading text-4xl md:text-6xl font-bold tracking-tight leading-[1.0]" style={{ color: "rgba(255,255,255,0.92)" }}>
                Let's find the value<br className="hidden sm:block" />
                <span style={{ color: WARM }}>hiding in plain sight.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="font-body text-lg mt-8 leading-relaxed max-w-lg mx-auto" style={{ color: "rgba(255,255,255,0.3)" }}>
                Before you break ground, let's make sure every square foot is working for your bottom line.
              </p>
            </Reveal>
            <Reveal delay={0.3}><div className="mt-9"><CtaButton href="/contact" dark>Start the Conversation</CtaButton></div></Reveal>
          </div>
        </Container>
      </section>
    </div>
  );
}