export function MoonPhase({ phase = 0.5, size = 28, lit = "#ffffff", dark = "#0a0a0b" }) {
  const r = 50, p = ((phase % 1) + 1) % 1, waxing = p <= 0.5;
  const frac = waxing ? p / 0.5 : (1 - p) / 0.5;
  const rx = r * Math.abs(1 - 2 * frac), bigLit = frac > 0.5;
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden>
      <circle cx="50" cy="50" r={r} fill={dark} />
      <path d={`M50,0 A${r},${r} 0 0 ${waxing ? 1 : 0} 50,100 Z`} fill={lit} />
      <ellipse cx="50" cy="50" rx={rx} ry={r} fill={bigLit ? lit : dark} />
    </svg>
  );
}