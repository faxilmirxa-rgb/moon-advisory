import { useState, useEffect } from "react";

/* ─── Inject keyframes for pulse animation ─── */
const PULSE_STYLE_ID = "whatsapp-pulse";
function injectPulseStyles() {
  if (document.getElementById(PULSE_STYLE_ID)) return;
  const style = document.createElement("style");
  style.id = PULSE_STYLE_ID;
  style.textContent = `
    @keyframes pulse {
      0%, 100% { opacity: 0.2; transform: scale(1); }
      50% { opacity: 0.6; transform: scale(1.15); }
    }
  `;
  document.head.appendChild(style);
}
injectPulseStyles();

export function WhatsAppButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("[data-nav-theme]");
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      // Show after 2nd section (index 1)
      let showAfterSection = false;
      if (sections.length >= 2) {
        const secondSection = sections[1];
        const rect = secondSection.getBoundingClientRect();
        if (rect.bottom < 0) {
          showAfterSection = true;
        }
      } else {
        // Fallback: show after scrolling 600px
        if (scrollY > 600) {
          showAfterSection = true;
        }
      }

      // Hide before last 2 sections
      let hideBeforeLastSections = false;
      if (sections.length >= 2) {
        const lastSection = sections[sections.length - 1];
        const secondLastSection = sections[sections.length - 2];
        const lastRect = lastSection.getBoundingClientRect();
        const secondLastRect = secondLastSection.getBoundingClientRect();
        
        if (lastRect.top < windowHeight || secondLastRect.top < windowHeight) {
          hideBeforeLastSections = true;
        }
      } else {
        // Fallback: hide when near bottom (last 400px)
        if (scrollY > documentHeight - windowHeight - 400) {
          hideBeforeLastSections = true;
        }
      }

      // Final visibility
      if (showAfterSection && !hideBeforeLastSections) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    setTimeout(handleScroll, 300);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <a
      href="https://wa.me/918855825851"
      target="_blank"
      rel="noopener noreferrer"
      className={`fixed bottom-6 right-6 z-50 flex items-center justify-center rounded-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-110 active:scale-95 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none"
      }`}
      style={{
        width: "56px",
        height: "56px",
        backgroundColor: "#0F0F0E",
        border: "2px solid rgba(200,169,126,0.3)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.4), 0 0 20px rgba(200,169,126,0.1), inset 0 1px 0 rgba(255,255,255,0.05)",
      }}
      aria-label="Chat on WhatsApp"
    >
      {/* Steel shine effect */}
      <div className="absolute inset-0 rounded-full pointer-events-none overflow-hidden opacity-40" style={{
        background: "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, transparent 40%, transparent 60%, rgba(255,255,255,0.03) 100%)",
      }} />
      
      {/* Icon */}
      <svg viewBox="0 0 24 24" fill="#C8A97E" className="relative z-10 h-6 w-6">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
      </svg>
      
      {/* Glow pulse */}
      <span className="absolute inset-0 rounded-full pointer-events-none" style={{
        boxShadow: "0 0 20px 0 rgba(200,169,126,0.15)",
        animation: visible ? "pulse 2s ease-in-out infinite" : "none",
      }} />
    </a>
  );
}