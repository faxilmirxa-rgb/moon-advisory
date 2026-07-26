import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Section } from "../components/primitives/Section";
import { Container } from "../components/primitives/Container";
import { Heading } from "../components/primitives/Heading";
import { Text } from "../components/primitives/Text";
import teamImage from "../assets/team.png";

gsap.registerPlugin(ScrollTrigger);

/* ═══════════ CTA BUTTON ═══════════ */
function CtaButton({ href, children }) {
  return (
    <a
      href={href}
      className="group relative inline-flex cursor-pointer items-center gap-2.5 rounded-full border-2 border-black dark:border-white px-8 py-4 font-body text-sm font-semibold tracking-[0.04em] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03] active:scale-[0.98]"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-[3px] rounded-full bg-black dark:bg-white opacity-0 transition-opacity duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100"
      />
      <span className="relative z-10 text-black dark:text-white transition-colors duration-300 group-hover:text-white dark:group-hover:text-black">
        {children}
      </span>
      <span className="relative z-10 text-black dark:text-white transition-[color,transform] duration-300 group-hover:translate-x-0.5 group-hover:text-white dark:group-hover:text-black">
        &rarr;
      </span>
    </a>
  );
}

/* ═══════════ 3D BEVEL CARD WITH STEEL SHINE ═══════════ */
function BevelCard({ children, className = "" }) {
  const cardRef = useRef(null);
  const shineRef = useRef(null);

  const handleMove = (e) => {
    if (!cardRef.current || !shineRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    shineRef.current.style.opacity = "1";
    shineRef.current.style.background = `radial-gradient(
      400px circle at ${x}px ${y}px,
      rgba(255,255,255,0.4) 0%,
      rgba(255,255,255,0.1) 30%,
      transparent 60%
    )`;
  };

  const handleLeave = () => {
    if (shineRef.current) shineRef.current.style.opacity = "0";
  };

  return (
    <div
      ref={cardRef}
      className={`relative overflow-hidden ${className}`}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        borderRadius: "16px",
        background: "linear-gradient(145deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02))",
        boxShadow: [
          "0 20px 60px rgba(0,0,0,0.2)",
          "inset 0 1px 0 rgba(255,255,255,0.15)",
          "inset 0 -2px 0 rgba(0,0,0,0.2)",
          "0 0 0 1px rgba(255,255,255,0.05)",
        ].join(", "),
        transform: "perspective(1000px) rotateX(2deg) rotateY(1deg)",
        transition: "transform 0.3s ease",
      }}
      onMouseEnter={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        e.currentTarget.style.transform = `perspective(1000px) rotateX(${y * -3}deg) rotateY(${x * 3}deg)`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "perspective(1000px) rotateX(2deg) rotateY(1deg)";
      }}
    >
      {/* Steel shine */}
      <div
        ref={shineRef}
        className="pointer-events-none absolute -inset-[2px] z-30"
        style={{
          borderRadius: "16px",
          opacity: 0,
          transition: "opacity 0.4s ease",
          mask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          maskComposite: "exclude",
          WebkitMaskComposite: "xor",
          padding: "2px",
        }}
      />
      
      {/* Inner glow */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-white/5 via-transparent to-transparent" />
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-tl from-transparent via-transparent to-black/5" />
      
      {children}
    </div>
  );
}

/* ═══════════ VALUE CARD - Matching other sections ═══════════ */
function ValueCard({ icon, title, description, delay = 0 }) {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(ref.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          delay: delay,
          scrollTrigger: {
            trigger: ref.current,
            start: "top 85%",
            once: true,
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [delay]);

  return (
    <div ref={ref} className="group relative p-6 md:p-8 border border-black/10 dark:border-white/10 hover:border-black/30 dark:hover:border-white/30 transition-all duration-500 bg-white/50 dark:bg-black/50">
      <div className="absolute inset-0 bg-black/5 dark:bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="relative">
        <div className="text-2xl mb-4">{icon}</div>
        <h3 className="font-heading text-lg font-medium text-black dark:text-white mb-2">
          {title}
        </h3>
        <Text muted className="text-sm leading-relaxed">
          {description}
        </Text>
      </div>
    </div>
  );
}

/* ═══════════════════════ MAIN ABOUT PAGE ═══════════════════════ */
export default function About() {
  const root = useRef(null);
  const heroRef = useRef(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e) =>
      setMouse({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top 85%",
          once: true,
        },
      });

      tl.fromTo("[data-hero-label]",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, 0
      );

      tl.fromTo("[data-hero-title]",
        { opacity: 0, y: 50, filter: "blur(10px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.2, ease: "power3.out" }, 0.2
      );

      tl.fromTo("[data-hero-body]",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }, 0.5
      );

      tl.fromTo("[data-hero-cta]",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, 0.8
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="bg-white dark:bg-black min-h-screen text-black dark:text-white overflow-hidden">
      
      {/* ═══ HERO SECTION ═══ */}
      <Section
        ref={heroRef}
        tone="light"
        className="relative py-24 md:py-32 lg:py-40 overflow-hidden"
      >
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-[80vh] w-[80vh] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[160px]"
          style={{
            background: `radial-gradient(circle, rgba(0,0,0,0.04), transparent 70%)`,
            transform: `translate(calc(-50% + ${mouse.x}px), calc(-50% + ${mouse.y}px))`,
          }}
        />

        <Container>
          <div className="max-w-4xl mx-auto text-center">
            {/* Line - Label - Line */}
            <div data-hero-label className="flex items-center justify-center gap-6 mb-8">
              <div className="h-px flex-1 max-w-20 bg-black/30 dark:bg-white/30" />
              <p className="font-body text-xs uppercase tracking-[0.3em] text-black/50 dark:text-white/50 whitespace-nowrap">
                THE STORY BEHIND MOON
              </p>
              <div className="h-px flex-1 max-w-20 bg-black/30 dark:bg-white/30" />
            </div>

            <div data-hero-title>
              <Heading level={1} className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05]">
                We didn't start Moon
                <br />
                to build another
                <br />
                <span className="text-black/60 dark:text-white/60">consultancy.</span>
              </Heading>
            </div>

            <div data-hero-body className="mt-6 max-w-2xl mx-auto">
              <Text className="text-lg md:text-xl leading-relaxed">
                We started it after seeing the same pattern repeat across projects.
                Strong architecture, aggressive marketing, and yet, underwhelming
                financial outcomes.
              </Text>
            </div>

            <div data-hero-cta className="mt-10">
              <CtaButton href="/contact">Work With Us</CtaButton>
            </div>
          </div>
        </Container>
      </Section>

      {/* ═══ TEAM IMAGE WITH 3D BEVEL ═══ */}
      <Section tone="light" className="relative py-0">
        <Container>
          <div className="max-w-5xl mx-auto">
            <BevelCard className="w-full">
              <div className="relative overflow-hidden" style={{ borderRadius: "14px" }}>
                <img
                  src={teamImage}
                  alt="Moon Team"
                  className="w-full h-auto object-cover"
                  style={{ display: "block" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
              </div>
            </BevelCard>
          </div>
        </Container>
      </Section>

      {/* ═══ THE STORY ═══ */}
      <Section tone="light" className="relative py-16 md:py-20">
        <Container>
          <div className="max-w-3xl mx-auto">
            <Text className="text-base md:text-lg leading-relaxed text-black/80 dark:text-white/80 space-y-4">
              <p>
                We didn't start Moon to build another consultancy. We started it after seeing the same pattern 
                repeat across projects. Strong architecture, aggressive marketing, and yet, underwhelming 
                financial outcomes. The problem was never effort. It was fragmentation.
              </p>
              <p>
                Design was never priced. Positioning was never backed by product. And decisions worth crores 
                were taken on instinct. We built Moon to solve that gap. To bring architecture, finance, and 
                perception into one unified system, where every design choice has a measurable financial outcome.
              </p>
              <p className="text-black/60 dark:text-white/60 font-medium">
                Because in real estate, value is not created at launch. It is either engineered early or lost forever.
              </p>
            </Text>
          </div>
        </Container>
      </Section>

      {/* ═══ THREE PILLARS ═══ */}
      <Section tone="light" className="relative py-16 md:py-20 border-t border-black/10 dark:border-white/10">
        <Container>
          <div className="max-w-2xl mx-auto text-center mb-12">
            <p className="font-body text-xs uppercase tracking-[0.4em] text-black/50 dark:text-white/50">
              What We Stand For
            </p>
            <Heading level={2} className="text-3xl md:text-4xl font-bold tracking-tight mt-3">
              One Unified System.
              <br />
              <span className="text-black/60 dark:text-white/60">Three Pillars.</span>
            </Heading>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <ValueCard
              icon="◇"
              title="Architecture"
              description="Design that performs. Every square foot optimized for maximum value creation."
              delay={0.1}
            />
            <ValueCard
              icon="◈"
              title="Finance"
              description="Data-driven decisions that turn creative choices into measurable outcomes."
              delay={0.2}
            />
            <ValueCard
              icon="◆"
              title="Perception"
              description="Positioning backed by product. Engineering how the market sees your project."
              delay={0.3}
            />
          </div>
        </Container>
      </Section>

      {/* ═══ FINAL CTA ═══ */}
      <Section tone="light" className="relative py-16 md:py-20 border-t border-black/10 dark:border-white/10">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <div className="w-12 h-px bg-black/40 dark:bg-white/40 mx-auto mb-6" />
            
            <Heading level={2} className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1]">
              Let's bring architecture,
              <br />
              finance, and perception
              <br />
              <span className="text-black/60 dark:text-white/60">into one room.</span>
            </Heading>
            
            <Text className="mt-4 text-lg leading-relaxed text-black/70 dark:text-white/70">
              Before you break ground, let's find the value hiding in your next project.
            </Text>
            
            <div className="mt-10">
              <CtaButton href="/contact">Start the Conversation</CtaButton>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
}