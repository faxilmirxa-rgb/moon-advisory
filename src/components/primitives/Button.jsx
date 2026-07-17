import { Link } from "react-router-dom";

const base =
  "inline-flex items-center gap-2 rounded-pill px-7 py-3.5 font-body font-medium text-sm tracking-wide transition-all duration-300";
const variants = {
  solid: "bg-new-moon text-full-moon hover:bg-eclipse",           // light sections
  moon:  "bg-full-moon text-new-moon hover:bg-craterlight",       // dark sections
  ghost: "border border-current hover:bg-current",
};

export function Button({ variant = "solid", to, className = "", children, ...props }) {
  const cls = `${base} ${variants[variant]} ${className}`;
  if (to) return <Link to={to} className={cls} {...props}>{children}</Link>;
  return <button className={cls} {...props}>{children}</button>;
}