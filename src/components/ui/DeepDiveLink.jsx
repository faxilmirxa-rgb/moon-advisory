import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { EASE } from "../../lib/motion";
export function DeepDiveLink({ to, children }) {
  return (
    <Link to={to} className="group inline-flex items-center gap-3 font-body text-sm tracking-wide uppercase">
      <span className="border-b border-current pb-1">{children}</span>
      <motion.span className="inline-block" whileHover={{ x: 6 }} transition={{ ease: EASE }}>→</motion.span>
    </Link>
  );
}