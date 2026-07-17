const sizes = {
  1: "text-5xl md:text-7xl lg:text-[5.5rem] leading-[0.95] tracking-tight",
  2: "text-4xl md:text-6xl leading-[1.0] tracking-tight",
  3: "text-2xl md:text-4xl leading-[1.1]",
  4: "text-xl md:text-2xl leading-snug",
};
export function Heading({ level = 2, as, className = "", children }) {
  const Tag = as || `h${level}`;
  return <Tag className={`font-heading font-bold ${sizes[level]} ${className}`}>{children}</Tag>;
}