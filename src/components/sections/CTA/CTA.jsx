import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "react-router-dom";
import { Container } from "../../primitives/Container";

gsap.registerPlugin(ScrollTrigger);

export function CTA() {
  const root = useRef(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray("[data-fade]").forEach((el, i) => {
        gsap.from(el, { y: 50, opacity: 0, duration: 1, ease: "power3.out", delay: i * 0.08,
          scrollTrigger: { trigger: root.current, start: "top 70%" } });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const onMove = (e) => setMouse({
      x: (e.clientX / window.innerWidth - 0.5) * 40,
      y: (e.clientY / window.innerHeight - 0.5) * 40,
    });
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section id="contact" ref={root} className="relative bg-new-moon text-full-moon py-32 md:py-48 overflow-hidden">
      {/* grid + glow */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{ backgroundImage: "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)", backgroundSize: "56px 56px", maskImage: "radial-gradient(ellipse at 50% 50%, black 30%, transparent 80%)" }} />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[40vh] w-[40vh] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px]"
        style={{ background: "radial-gradient(circle, rgba(34,211,238,0.12), transparent 70%)", transform: `translate(calc(-50% + ${mouse.x}px), calc(-50% + ${mouse.y}px))` }} />

      <Container className="relative flex flex-col items-center text-center">
        <p data-fade className="font-body text-xs uppercase tracking-[0.3em] text-signal">Start the Conversation</p>

        <h2 data-fade className="font-heading text-4xl md:text-7xl font-bold tracking-tight mt-8 leading-[1.0] max-w-4xl">
          Let's find the value<br />hiding in your next project.
        </h2>

        <p data-fade className="font-body text-lg text-lunar mt-8 max-w-xl leading-relaxed">
          Bring us your plans before you break ground. We'll show you where the value leaks —
          and how to engineer it back in.
        </p>

        {/* primary CTA */}
        <div data-fade className="mt-12">
          <Link to="/contact"
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-full-moon px-10 py-5">
            <span className="absolute inset-0 bg-signal translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
            <span className="relative z-10 font-body text-base font-medium text-new-moon">Identify Your Value Leak</span>
            <span className="relative z-10 text-new-moon text-lg transition-transform duration-300 group-hover:translate-x-1.5">→</span>
          </Link>
        </div>

        {/* direct contact */}
        <div data-fade className="mt-16 flex flex-col md:flex-row items-center gap-6 md:gap-12">
          <a href="tel:+918077990834" className="group flex items-center gap-3 font-body text-sm text-lunar hover:text-full-moon transition-colors">
            <span className="h-1.5 w-1.5 rounded-full bg-signal" />
            +91 807799 0834
          </a>
          <span className="hidden md:block h-4 w-px bg-full-moon/20" />
          <span className="font-body text-sm text-lunar">Majestique Signature Towers, Baner, Pune</span>
        </div>
      </Container>
    </section>
  );
}