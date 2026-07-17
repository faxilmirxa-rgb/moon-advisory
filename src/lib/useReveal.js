import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// animates direct children (or [data-reveal] elements) up + in, staggered
export function useReveal(opts = {}) {
  const scope = useRef(null);
  useEffect(() => {
    const el = scope.current;
    if (!el) return;
    const targets = el.querySelectorAll("[data-reveal]");
    const ctx = gsap.context(() => {
      gsap.from(targets, {
        y: opts.y ?? 40,
        opacity: 0,
        duration: opts.duration ?? 0.9,
        ease: "power3.out",
        stagger: opts.stagger ?? 0.12,
        scrollTrigger: {
          trigger: el,
          start: opts.start ?? "top 75%",
        },
      });
    }, el);
    return () => ctx.revert();
  }, []);
  return scope;
}