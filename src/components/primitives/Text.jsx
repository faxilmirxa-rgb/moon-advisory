const sizes = { sm: "text-sm", base: "text-base md:text-lg", lg: "text-lg md:text-xl" };
export function Text({ size = "base", muted = false, className = "", children }) {
  return (
    <p className={`font-body leading-relaxed ${sizes[size]} ${muted ? "text-ash" : ""} ${className}`}>
      {children}
    </p>
  );
}