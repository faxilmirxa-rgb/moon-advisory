export function Section({ tone = "light", id, className = "", children }) {
  const tones = { light: "bg-craterlight text-new-moon", dark: "bg-new-moon text-full-moon" };
  return (
    <section id={id} className={`relative w-full py-24 md:py-36 ${tones[tone]} ${className}`}>
      {children}
    </section>
  );
}