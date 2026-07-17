import { motion } from "motion/react";

// low-opacity fractal noise, tiled and drifted via the `grain` keyframe in index.css
const NOISE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E";

export function HeroBackground({ gridY, glowY, lightX, lightY, reduceMotion }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* blueprint grid — slowest parallax plane */}
      <motion.div
        style={{
          y: gridY,
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse at 50% 40%, black 30%, transparent 80%)",
        }}
        className="absolute inset-0 opacity-[0.06]"
      />

      {/* large ambient glow, drifts on its own + faster parallax on scroll */}
      <motion.div
        style={{ y: glowY, animation: reduceMotion ? undefined : "float-slow 10s ease-in-out infinite" }}
        className="absolute left-1/2 top-1/3 h-[52vh] w-[52vh] -translate-x-1/2 rounded-full blur-[120px]"
      >
        <div
          className="h-full w-full rounded-full"
          style={{ background: "radial-gradient(circle, rgba(255,255,255,0.07), transparent 70%)" }}
        />
      </motion.div>

      {/* tight signal-tinted glow, seated near the stats — lights up the value data */}
      <div
        className="absolute left-[6%] bottom-[18%] h-[36vh] w-[36vh] rounded-full blur-[100px] opacity-60"
        style={{ background: "radial-gradient(circle, color-mix(in srgb, var(--color-signal) 35%, transparent), transparent 70%)" }}
      />

      {/* cursor-reactive light source */}
      {!reduceMotion && (
        <motion.div
          style={{ x: lightX, y: lightY, translate: "-50% -50%" }}
          className="absolute left-0 top-0 h-[30vh] w-[30vh] rounded-full blur-[90px] opacity-40"
        >
          <div
            className="h-full w-full rounded-full"
            style={{ background: "radial-gradient(circle, color-mix(in srgb, var(--color-signal) 45%, transparent), transparent 70%)" }}
          />
        </motion.div>
      )}

      {/* film grain, near-static texture */}
      {!reduceMotion && (
        <div
          className="absolute -inset-[10%] opacity-[0.035] mix-blend-overlay"
          style={{ backgroundImage: `url("${NOISE}")`, animation: "grain 8s steps(10) infinite" }}
        />
      )}
    </div>
  );
}
