import { motion } from "motion/react";
import { EASE } from "../../lib/motion";
export function Reveal({ children, delay = 0, y = 24, className = "" }) {
  return (
    <motion.div initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
      transition={{ duration: 0.8, ease: EASE, delay }} className={className}>
      {children}
    </motion.div>
  );
}