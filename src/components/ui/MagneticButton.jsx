import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Magnetic } from "./Magnetic";

export function MagneticButton({ to, variant = "moon", className = "", children }) {
  const styles = {
    moon:  "bg-full-moon text-new-moon",   // dark sections
    solid: "bg-new-moon text-full-moon",   // light sections
  };
  const sweep = variant === "moon" ? "bg-new-moon" : "bg-full-moon";
  const sweepText = variant === "moon" ? "text-full-moon" : "text-new-moon";

  const inner = (
    <Magnetic strength={0.5}>
      <div className={`group relative overflow-hidden rounded-pill px-9 py-4 font-body font-medium text-sm tracking-wide ${styles[variant]} ${className}`}>
        {/* sweep fill rises from bottom on hover */}
        <span className={`absolute inset-0 ${sweep} translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]`} />
        <Magnetic strength={0.35}>
          <span className={`relative z-10 flex items-center gap-2 transition-colors duration-300 group-hover:${sweepText}`}>
            {children}
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </span>
        </Magnetic>
      </div>
    </Magnetic>
  );

  return to ? <Link to={to}>{inner}</Link> : inner;
}