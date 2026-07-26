import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

/*
  Moon Advisory — CitySketch v2
  ------------------------------
  A drafted skyline that draws itself, composed as a VALLEY: tall masses on the
  left and right, low-rise through the middle, so centred hero copy sits in the
  clear gap rather than fighting the linework.

  What's new vs v1:
  - Responsive. The SVG swaps viewBox at the md breakpoint instead of relying on
    `slice` to crop arbitrarily. Desktop shows the full 1440-wide skyline; mobile
    crops to the right-hand portion (x 760-1440) so the luxury tower stays the
    focal point on a narrow screen instead of being cut off.
  - One LUXURY TOWER: gold stroke, soft outer glow (SVG feGaussianBlur filter),
    a crown + spire + beacon, and individually lit windows that breathe at
    staggered intervals. Everything else stays dim white linework so the gold
    reads as genuinely scarce.
  - More architectural variety: art-deco setbacks, a pitched roof, a rooftop
    water tower, parapet caps, a construction crane.

  Draw order still reads like real drafting: horizon -> masses L-to-R ->
  details -> mullions -> crane -> the luxury tower last, as the payoff.

  All geometry lives in the arrays below — reshaping the skyline is just editing
  coordinates. Ground line is y=640 in a 1440x760 viewBox.
*/

const STROKE = "rgba(255,255,255,0.30)";
const STROKE_DIM = "rgba(255,255,255,0.13)";
const GOLD = "#C9A227";
const GOLD_BRIGHT = "#E8C55A";

/* ---- ordinary masses, left to right ---- */
const BUILDINGS = [
  "M 20 640 L 20 340 L 130 340 L 130 640",
  "M 130 640 L 130 420 L 210 420 L 210 640",
  "M 230 640 L 230 380 L 360 380 L 360 640",
  "M 380 640 L 380 500 L 460 500 L 460 640",
  "M 480 640 L 480 540 L 570 540 L 570 640",
  "M 590 640 L 590 480 L 680 480 L 680 640",
  "M 700 640 L 700 520 L 790 520 L 790 640",
  "M 810 640 L 810 440 L 880 440 L 880 640",
  "M 1110 640 L 1110 460 L 1190 460 L 1190 640",
  "M 1210 640 L 1210 330 L 1330 330 L 1330 640",
  "M 1350 640 L 1350 400 L 1440 400 L 1440 640",
];

/* ---- roof caps, setbacks, rooftop kit ---- */
const DETAILS = [
  "M 14 340 L 14 326 L 136 326 L 136 340", // parapet cap
  "M 250 380 L 250 300 L 340 300 L 340 380", // deco setback 1
  "M 270 300 L 270 240 L 320 240 L 320 300", // deco setback 2
  "M 295 240 L 295 188", // deco finial
  "M 470 540 L 525 502 L 580 540", // pitched roof
  "M 730 520 L 734 482", // water tower leg
  "M 762 520 L 758 482", // water tower leg
  "M 724 482 L 768 482 L 768 456 L 746 442 L 724 456 Z", // water tank
  "M 1230 330 L 1230 288 L 1310 288 L 1310 330", // setback
  "M 1344 400 L 1344 386 L 1440 386", // parapet
];

/* ---- floor mullions on the ordinary masses ---- */
const WINDOWS = [
  "M 34 380 L 116 380", "M 34 424 L 116 424", "M 34 468 L 116 468",
  "M 34 512 L 116 512", "M 34 556 L 116 556",
  "M 144 456 L 196 456", "M 144 500 L 196 500", "M 144 544 L 196 544",
  "M 244 416 L 346 416", "M 244 458 L 346 458", "M 244 500 L 346 500",
  "M 244 542 L 346 542", "M 244 584 L 346 584",
  "M 394 534 L 446 534", "M 394 574 L 446 574",
  "M 494 574 L 556 574", "M 494 608 L 556 608",
  "M 604 514 L 666 514", "M 604 556 L 666 556", "M 604 598 L 666 598",
  "M 714 554 L 776 554", "M 714 596 L 776 596",
  "M 824 474 L 866 474", "M 824 516 L 866 516", "M 824 558 L 866 558",
  "M 824 600 L 866 600",
  "M 1124 494 L 1176 494", "M 1124 536 L 1176 536", "M 1124 578 L 1176 578",
  "M 1224 366 L 1316 366", "M 1224 408 L 1316 408", "M 1224 450 L 1316 450",
  "M 1224 492 L 1316 492", "M 1224 534 L 1316 534", "M 1224 576 L 1316 576",
  "M 1364 436 L 1426 436", "M 1364 478 L 1426 478", "M 1364 520 L 1426 520",
  "M 1364 562 L 1426 562",
];

/* ---- construction crane ---- */
const CRANE = [
  "M 405 640 L 405 252",
  "M 330 252 L 500 252",
  "M 405 252 L 442 288 L 405 288",
  "M 405 252 L 372 230",
  "M 405 252 L 438 230",
  "M 470 252 L 470 312",
  "M 458 312 L 482 312 L 482 328 L 458 328 Z",
];

/* ---- the luxury tower: gold, glowing, lit ---- */
const LUX_STRUCTURE = [
  "M 950 640 L 950 212 L 1090 212 L 1090 640", // main shaft
  "M 970 212 L 970 168 L 1070 168 L 1070 212", // crown setback
  "M 970 168 L 1020 118 L 1070 168", // crown taper
  "M 1020 118 L 1020 72", // spire
];
const LUX_MULLIONS = [
  "M 985 212 L 985 640",
  "M 1020 212 L 1020 640",
  "M 1055 212 L 1055 640",
];
const LUX_FLOORS = Array.from({ length: 10 }, (_, i) => {
  const y = 252 + i * 40;
  return `M 950 ${y} L 1090 ${y}`;
});
/* lit window cells — [x, y] top-left of each 28x24 pane */
const LUX_LIT = [
  [957, 258], [1027, 258],
  [992, 298], [1059, 298],
  [957, 338], [1027, 338], [1059, 338],
  [992, 378],
  [957, 418], [1059, 418],
  [992, 458], [1027, 458],
  [957, 498], [1059, 498],
  [1027, 538], [992, 578],
];

export function CitySketch({ className = "", reduceMotionOverride }) {
  const reduceHook = useReducedMotion();
  const reduce = reduceMotionOverride ?? reduceHook;

  // viewBox swap instead of relying on preserveAspectRatio cropping —
  // this is what actually makes the sketch responsive
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const apply = () => setIsMobile(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  const viewBox = isMobile ? "760 40 680 720" : "0 0 1440 760";

  const draw = (delay, duration = 1.0) =>
    reduce
      ? { initial: { pathLength: 1, opacity: 1 }, animate: { pathLength: 1, opacity: 1 } }
      : {
          initial: { pathLength: 0, opacity: 0 },
          animate: { pathLength: 1, opacity: 1 },
          transition: {
            pathLength: { duration, ease: [0.16, 1, 0.3, 1], delay },
            opacity: { duration: 0.18, delay },
          },
        };

  return (
    <svg
      viewBox={viewBox}
      fill="none"
      aria-hidden="true"
      className={className}
      preserveAspectRatio="xMidYMax meet"
    >
      <defs>
        {/* soft bloom around the luxury tower's gold linework */}
        <filter id="lux-glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="6" result="b1" />
          <feGaussianBlur stdDeviation="16" result="b2" />
          <feMerge>
            <feMergeNode in="b2" />
            <feMergeNode in="b1" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="beacon-glow" x="-300%" y="-300%" width="700%" height="700%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <radialGradient id="lux-halo">
          <stop offset="0%" stopColor={GOLD} stopOpacity="0.30" />
          <stop offset="60%" stopColor={GOLD} stopOpacity="0.09" />
          <stop offset="100%" stopColor={GOLD} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* drafting grid */}
      <motion.g
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 0.1 }}
      >
        {Array.from({ length: 16 }).map((_, i) => (
          <line key={`v${i}`} x1={i * 100} y1="0" x2={i * 100} y2="760"
            stroke="rgba(255,255,255,0.035)" strokeWidth="1" />
        ))}
        {Array.from({ length: 9 }).map((_, i) => (
          <line key={`h${i}`} x1="0" y1={i * 100} x2="1440" y2={i * 100}
            stroke="rgba(255,255,255,0.035)" strokeWidth="1" />
        ))}
      </motion.g>

      {/* the moon — dim, far from the tower so the gold stays scarce */}
      <motion.circle cx="170" cy="160" r="46" stroke={GOLD} strokeWidth="1.1"
        opacity="0.28" {...draw(0.35, 1.6)} />

      {/* horizon */}
      <motion.path d="M 0 640 L 1440 640" stroke={STROKE} strokeWidth="1.25" {...draw(0.15, 1.5)} />
      <motion.path d="M 0 672 L 1440 672" stroke="rgba(255,255,255,0.07)" strokeWidth="1"
        {...draw(0.5, 1.5)} />

      {/* ordinary masses */}
      {BUILDINGS.map((d, i) => (
        <motion.path key={`b${i}`} d={d} stroke={STROKE} strokeWidth="1.4"
          strokeLinejoin="round" strokeLinecap="round" {...draw(0.5 + i * 0.11, 0.8)} />
      ))}

      {/* rooftop details */}
      {DETAILS.map((d, i) => (
        <motion.path key={`d${i}`} d={d} stroke={STROKE} strokeWidth="1.4"
          strokeLinejoin="round" strokeLinecap="round" {...draw(1.6 + i * 0.1, 0.55)} />
      ))}

      {/* mullions */}
      {WINDOWS.map((d, i) => (
        <motion.path key={`w${i}`} d={d} stroke={STROKE_DIM} strokeWidth="1"
          {...draw(2.0 + i * 0.025, 0.35)} />
      ))}

      {/* crane */}
      {CRANE.map((d, i) => (
        <motion.path key={`c${i}`} d={d} stroke="rgba(255,255,255,0.22)" strokeWidth="1.3"
          strokeLinejoin="round" strokeLinecap="round" {...draw(2.7 + i * 0.12, 0.5)} />
      ))}

      {/* ---------- LUXURY TOWER ---------- */}
      {/* ambient halo behind it */}
      <motion.ellipse
        cx="1020" cy="380" rx="190" ry="290" fill="url(#lux-halo)"
        initial={{ opacity: 0 }}
        animate={{ opacity: reduce ? 1 : [0, 1, 0.82, 1] }}
        transition={reduce ? { duration: 0 } : { duration: 5, delay: 3.1, times: [0, 0.3, 0.65, 1], repeat: Infinity, repeatType: "reverse" }}
      />

      <g filter="url(#lux-glow)">
        {LUX_STRUCTURE.map((d, i) => (
          <motion.path key={`lx${i}`} d={d} stroke={GOLD} strokeWidth="1.9"
            strokeLinejoin="round" strokeLinecap="round" {...draw(3.0 + i * 0.22, 0.9)} />
        ))}
      </g>

      {LUX_MULLIONS.map((d, i) => (
        <motion.path key={`lm${i}`} d={d} stroke={GOLD} strokeWidth="0.9" opacity="0.45"
          {...draw(3.9 + i * 0.1, 0.7)} />
      ))}
      {LUX_FLOORS.map((d, i) => (
        <motion.path key={`lf${i}`} d={d} stroke={GOLD} strokeWidth="0.8" opacity="0.32"
          {...draw(4.0 + i * 0.05, 0.5)} />
      ))}

      {/* lit windows — each fades up then breathes on its own offset */}
      {LUX_LIT.map(([x, y], i) => (
        <motion.rect
          key={`ll${i}`} x={x} y={y} width="28" height="24" rx="1.5" fill={GOLD_BRIGHT}
          initial={{ opacity: 0 }}
          animate={{ opacity: reduce ? 0.5 : [0, 0.62, 0.34, 0.62] }}
          transition={
            reduce
              ? { duration: 0 }
              : {
                  duration: 3.4 + (i % 5) * 0.7,
                  delay: 4.3 + i * 0.07,
                  times: [0, 0.25, 0.6, 1],
                  repeat: Infinity,
                  repeatType: "reverse",
                }
          }
        />
      ))}

      {/* spire beacon */}
      <motion.circle
        cx="1020" cy="72" r="5" fill={GOLD_BRIGHT} filter="url(#beacon-glow)"
        initial={{ opacity: 0 }}
        animate={{ opacity: reduce ? 0.9 : [0, 1, 0.25, 1] }}
        transition={
          reduce
            ? { duration: 0 }
            : { duration: 2.6, delay: 4.6, times: [0, 0.2, 0.6, 1], repeat: Infinity }
        }
      />
      <motion.circle cx="1020" cy="72" r="2" fill="#FFF6DC"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: reduce ? 0 : 4.6, duration: 0.4 }} />
    </svg>
  );
}