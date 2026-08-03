import { useState, useLayoutEffect, useRef, useCallback } from "react";
import { motion } from "motion/react";
import { Section } from "../components/primitives/Section";
import { Container } from "../components/primitives/Container";
import { Heading } from "../components/primitives/Heading";
import { Text } from "../components/primitives/Text";
import emailjs from "@emailjs/browser";

const WARM = "#C8A97E";
const EASE = [0.22, 1, 0.36, 1];

/* ═══ EmailJS Config ═══ */
const EMAILJS_SERVICE_ID = "service_g5287fh";
const EMAILJS_TEMPLATE_ID = "template_nbi7yqq";
const EMAILJS_PUBLIC_KEY = "iMtGvW1TrBVvHaFyU";

/* ═══ Contact Data ═══ */
const CONTACT = {
  email: "info@moonadvisory.in",
  phone: "+91 88558 25851",
  whatsapp: "918855825851",
  linkedin: "https://www.linkedin.com/company/the-moon-advisory/",
  address: "43EQ, Smartworks, Survey No 43 H. No. 8/1 P, Plot A, Balewadi, Pune, Maharashtra 411045",
  mapLat: "18.5679",
  mapLng: "73.7797",
};

/* ─── Inject keyframes ─── */
const STYLE_ID = "contact-v3-anim";
function injectStyles() {
  if (document.getElementById(STYLE_ID)) return;
  const s = document.createElement("style");
  s.id = STYLE_ID;
  s.textContent = `
    @keyframes ctUp { from { opacity:0; transform:translateY(28px) } to { opacity:1; transform:translateY(0) } }
    @keyframes ctSuccess { 0% { opacity:0; transform:scale(.92) translateY(16px) } 100% { opacity:1; transform:scale(1) translateY(0) } }
    @keyframes spin { to { transform:rotate(360deg) } }
    @keyframes glowPulse { 0%,100% { opacity:.4 } 50% { opacity:.8 } }
    @keyframes float1 { 0%,100% { transform:translateY(0px) scale(1) } 50% { transform:translateY(-20px) scale(1.05) } }
    @keyframes float2 { 0%,100% { transform:translateY(0px) scale(1) } 50% { transform:translateY(-30px) scale(1.08) } }
    @keyframes float3 { 0%,100% { transform:translateY(0px) } 50% { transform:translateY(-15px) } }
    @keyframes shimmer { 0% { background-position:-200% 0 } 100% { background-position:200% 0 } }
    .ct-h { opacity:0 }
    .ct-v { animation: ctUp .9s cubic-bezier(.22,1,.36,1) both }
    .ct-ok { animation: ctSuccess .7s cubic-bezier(.22,1,.36,1) both }
  `;
  document.head.appendChild(s);
}

/* ─── MaskWord ─── */
function MaskWord({ children, delay = 0, className = "" }) {
  return (
    <span className="block overflow-hidden pb-[0.12em]">
      <motion.span
        initial={{ y: "110%", opacity: 0, filter: "blur(8px)" }}
        animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
        transition={{ duration: 1, ease: EASE, delay }}
        className={`block ${className}`}
      >
        {children}
      </motion.span>
    </span>
  );
}

/* ─── Stagger wrapper ─── */
function A({ children, i, on }) {
  return (
    <div className={on ? "ct-v" : "ct-h"} style={on ? { animationDelay: `${i * 90}ms` } : undefined}>
      {children}
    </div>
  );
}

/* ─── Icons ─── */
const Ic = {
  mail: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>,
  phone: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg>,
  whatsapp: <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" /></svg>,
  linkedin: <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>,
  pin: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>,
  clock: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>,
  arrow: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M17 7H7M17 7V17" /></svg>,
  sparkle: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" /></svg>,
};

/* ─── Form Input (dark theme) ─── */
function Field({ label, name, type = "text", required = true, value, onChange, placeholder }) {
  const [focused, setFocused] = useState(false);
  const active = focused || value.length > 0;
  return (
    <div>
      <label htmlFor={name} className="block text-[10.5px] uppercase tracking-[0.22em] mb-2 transition-colors duration-300" style={{ color: active ? WARM : "rgba(255,255,255,0.35)" }}>
        {label}
        {!required && <span className="ml-1.5 normal-case tracking-normal text-[10px]" style={{ color: "rgba(255,255,255,0.2)" }}>(optional)</span>}
      </label>
      <div className="relative overflow-hidden rounded-xl transition-all duration-500" style={{
        background: focused ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.03)",
        border: `1.5px solid ${focused ? "rgba(200,169,126,0.5)" : "rgba(255,255,255,0.06)"}`,
        boxShadow: focused ? "0 4px 24px rgba(200,169,126,0.08)" : "none",
      }}>
        {focused && (
          <div className="pointer-events-none absolute inset-0 opacity-30" style={{
            background: "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 50%, transparent 70%, rgba(255,255,255,0.05) 100%)",
          }} />
        )}
        <input id={name} name={name} type={type} required={required} value={value} onChange={onChange}
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} placeholder={placeholder}
          className="relative w-full bg-transparent text-[0.9375rem] leading-[1.6] outline-none px-4 py-3.5 placeholder:text-white/15"
          style={{ color: "rgba(255,255,255,0.9)", caretColor: WARM }} />
        <div className="absolute bottom-0 left-0 right-0 h-[2px] transition-all duration-500 origin-left"
          style={{ background: `linear-gradient(to right, ${WARM}, transparent)`, transform: focused ? "scaleX(1)" : "scaleX(0)", opacity: focused ? 1 : 0 }} />
      </div>
    </div>
  );
}

/* ─── Form Textarea ─── */
function Area({ label, name, required = false, value, onChange, placeholder }) {
  const [focused, setFocused] = useState(false);
  const active = focused || value.length > 0;
  return (
    <div>
      <label htmlFor={name} className="block text-[10.5px] uppercase tracking-[0.22em] mb-2 transition-colors duration-300" style={{ color: active ? WARM : "rgba(255,255,255,0.35)" }}>
        {label}
        {!required && <span className="ml-1.5 normal-case tracking-normal text-[10px]" style={{ color: "rgba(255,255,255,0.2)" }}>(optional)</span>}
      </label>
      <div className="relative overflow-hidden rounded-xl transition-all duration-500" style={{
        background: focused ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.03)",
        border: `1.5px solid ${focused ? "rgba(200,169,126,0.5)" : "rgba(255,255,255,0.06)"}`,
        boxShadow: focused ? "0 4px 24px rgba(200,169,126,0.08)" : "none",
      }}>
        {focused && (
          <div className="pointer-events-none absolute inset-0 opacity-30" style={{
            background: "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 50%, transparent 70%, rgba(255,255,255,0.05) 100%)",
          }} />
        )}
        <textarea id={name} name={name} required={required} value={value} onChange={onChange}
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} placeholder={placeholder} rows={4}
          className="relative w-full bg-transparent text-[0.9375rem] leading-[1.6] outline-none px-4 py-3.5 resize-none placeholder:text-white/15"
          style={{ color: "rgba(255,255,255,0.9)", caretColor: WARM }} />
        <div className="absolute bottom-0 left-0 right-0 h-[2px] transition-all duration-500 origin-left"
          style={{ background: `linear-gradient(to right, ${WARM}, transparent)`, transform: focused ? "scaleX(1)" : "scaleX(0)", opacity: focused ? 1 : 0 }} />
      </div>
    </div>
  );
}

/* ─── Contact link row ─── */
function ContactLink({ icon, label, value, href, target }) {
  return (
    <a href={href} target={target} rel={target === "_blank" ? "noopener noreferrer" : undefined}
      className="flex items-center gap-4 py-4 group" style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-105"
        style={{ background: "rgba(255,255,255,0.04)", color: WARM }}>{icon}</div>
      <div className="min-w-0 flex-1">
        <p className="text-[10px] uppercase tracking-[0.2em] mb-0.5" style={{ color: "rgba(255,255,255,0.25)" }}>{label}</p>
        <p className="text-[0.875rem] font-medium truncate transition-colors duration-300 group-hover:text-[#C8A97E]" style={{ color: "rgba(255,255,255,0.6)" }}>{value}</p>
      </div>
      <div className="opacity-0 -translate-x-1 transition-all duration-300 group-hover:opacity-40 group-hover:translate-x-0" style={{ color: WARM }}>{Ic.arrow}</div>
    </a>
  );
}

/* ─── Step card ─── */
function StepCard({ number, title, description }) {
  const ref = useRef(null);
  const enter = useCallback(() => { const c = ref.current; if (!c) return; c.style.transform = "translateY(-4px)"; c.style.boxShadow = "0 12px 40px rgba(0,0,0,0.08)"; }, []);
  const leave = useCallback(() => { const c = ref.current; if (!c) return; c.style.transform = "translateY(0)"; c.style.boxShadow = "0 2px 12px rgba(0,0,0,0.04)"; }, []);
  
  return (
    <div ref={ref} className="rounded-2xl bg-white p-6 md:p-7 relative group"
      style={{ border: "1px solid rgba(0,0,0,0.06)", boxShadow: "0 2px 12px rgba(0,0,0,0.04)", transition: "transform .5s cubic-bezier(.22,1,.36,1), box-shadow .5s, border-color .5s" }}
      onMouseEnter={enter} onMouseLeave={leave}>
      <div className="absolute -top-3 -right-3 opacity-10 group-hover:opacity-20 transition-opacity duration-500">
        {Ic.sparkle}
      </div>
      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[0.75rem] font-bold" style={{ background: "rgba(200,169,126,0.1)", color: WARM }}>{number}</span>
      <h3 className="mt-4 font-heading text-lg font-semibold tracking-[-0.005em]" style={{ color: "rgba(0,0,0,0.85)" }}>{title}</h3>
      <p className="mt-2 font-body text-[0.875rem] leading-[1.65]" style={{ color: "rgba(0,0,0,0.4)" }}>{description}</p>
    </div>
  );
}

/* ═══════════════════════════════════════════
   Contact Page
   ═══════════════════════════════════════════ */
export default function Contact() {
  const rootRef = useRef(null);
  const [vis, setVis] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", email: "", mobile: "", message: "" });
  const onChange = useCallback((e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value })), []);

  useLayoutEffect(() => { injectStyles(); setVis(false); const r = requestAnimationFrame(() => setVis(true)); return () => cancelAnimationFrame(r); }, []);

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault(); setLoading(true); setError("");
    const params = { from_name: form.name, from_email: form.email, mobile: form.mobile, message: form.message || "No message provided.", to_email: "info@moonadvisory.in" };
    try { await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, params, EMAILJS_PUBLIC_KEY); }
    catch { setError("Something went wrong. Please try again or reach out directly."); setLoading(false); return; }
    try { await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_AUTOREPLY_TEMPLATE_ID, params, EMAILJS_PUBLIC_KEY); } catch {}
    setLoading(false); setSubmitted(true);
  }, [form]);

 if (submitted) {
  return (
    <section className="min-h-screen flex items-center" style={{ backgroundColor: "#0F0F0E" }}>
      <Container className="max-w-[560px]">
        <div className="ct-ok flex flex-col items-center text-center py-20">
          <div className="relative h-20 w-20 rounded-full flex items-center justify-center mb-8" style={{ 
            background: "rgba(200,169,126,0.1)", 
            border: "1.5px solid rgba(200,169,126,0.2)", 
            boxShadow: "0 8px 32px rgba(200,169,126,0.12)" 
          }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={WARM} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          
          <h2 className="font-heading text-3xl md:text-5xl font-bold tracking-tight leading-[1.1]" style={{ color: "#FFFFFF" }}>
            Thank you for reaching out.
          </h2>
          
          <p className="mt-4 font-body text-lg leading-relaxed max-w-md" style={{ color: "rgba(255,255,255,0.55)" }}>
            We've received your message and will respond within 24 hours. 
            A member of our team will be in touch shortly to discuss how we can help.
          </p>
          
          <div className="mt-8 h-px w-12" style={{ backgroundColor: WARM, opacity: 0.3 }} />
          
          <a href="/" className="mt-8 font-body text-xs uppercase tracking-[0.3em] transition-colors duration-300" style={{ color: "rgba(255,255,255,0.3)" }}>
            Return to Home
          </a>
        </div>
      </Container>
    </section>
  );
}
  let idx = 0;

  return (
    <div className="overflow-hidden">
      {/* ══════════════════════════════════════════
          HERO — Left content + Right form
         ══════════════════════════════════════════ */}
      <section className="relative overflow-hidden" style={{ backgroundColor: "#0F0F0E", paddingTop: "clamp(7rem, 12vw, 10rem)", paddingBottom: "clamp(4rem, 8vw, 6rem)" }}>
        
        {/* ── Background Effects ── */}
        <div className="pointer-events-none absolute inset-0">
          {/* Warm glow orbs - no grid lines */}
          <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full" style={{ background: "radial-gradient(circle, rgba(200,169,126,0.06), transparent 70%)", animation: "float1 8s ease-in-out infinite" }} />
          <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full" style={{ background: "radial-gradient(circle, rgba(200,169,126,0.04), transparent 70%)", animation: "float2 10s ease-in-out infinite reverse" }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full" style={{ background: "radial-gradient(circle, rgba(200,169,126,0.02), transparent 70%)", animation: "float3 12s ease-in-out infinite" }} />
          
          {/* Subtle gradient overlay */}
          <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 80%, rgba(200,169,126,0.02), transparent 70%)" }} />
        </div>

        <Container className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">

            {/* ── LEFT: Content ── */}
            <div>
              <A i={idx++} on={vis}>
                <div className="mb-6 flex items-center gap-4 md:mb-7">
                  <motion.span initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.9, ease: EASE, delay: 0.2 }} className="h-px w-10 origin-left" style={{ backgroundColor: "rgba(255,255,255,0.15)" }} />
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="font-body text-xs uppercase tracking-[0.3em]" style={{ color: "rgba(255,255,255,0.35)" }}>Get in Touch</motion.p>
                </div>

                <h1 className="font-heading text-4xl md:text-6xl font-bold leading-[1.0] tracking-tight">
                  <MaskWord delay={0.35} className="text-white">Start the</MaskWord>
                  <MaskWord delay={0.48} className="text-[#C8A97E]">conversation.</MaskWord>
                </h1>

                <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.9 }}
                  className="font-body text-lg mt-6 leading-relaxed max-w-md" style={{ color: "rgba(255,255,255,0.35)" }}>
                  Tell us what you're working on — we'll figure out the rest together.
                </motion.p>
              </A>

              {/* Quick contact links */}
              <A i={idx++} on={vis}>
                <div className="mt-10">
                  <ContactLink icon={Ic.mail} label="Email" value={CONTACT.email} href={`mailto:${CONTACT.email}`} />
                  <ContactLink icon={Ic.phone} label="Call" value={CONTACT.phone} href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} />
                  <ContactLink icon={Ic.whatsapp} label="WhatsApp" value="Send a message" href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" />
                  <ContactLink icon={Ic.linkedin} label="LinkedIn" value="Moon Advisory" href={CONTACT.linkedin} target="_blank" />
                </div>
              </A>

              {/* Availability */}
              <A i={idx++} on={vis}>
                <div className="mt-8 flex items-center gap-3">
                  <span className="h-2.5 w-2.5 rounded-full shrink-0" style={{ backgroundColor: "#34D399", boxShadow: "0 0 12px 3px rgba(52,211,153,0.3)", animation: "glowPulse 2s ease-in-out infinite" }} />
                  <p className="text-[0.8125rem]" style={{ color: "rgba(255,255,255,0.4)" }}>Typically respond within 4 hours</p>
                </div>
              </A>
            </div>

            {/* ── RIGHT: Form ── */}
            <A i={idx++} on={vis}>
              <div className="relative rounded-2xl overflow-hidden" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", boxShadow: "0 4px 48px rgba(0,0,0,0.25)" }}>
                {/* Glass shimmer */}
                <div className="pointer-events-none absolute inset-0 opacity-20" style={{
                  background: "linear-gradient(135deg, rgba(255,255,255,0.05) 0%, transparent 50%, transparent 70%, rgba(255,255,255,0.02) 100%)",
                }} />
                
                <div className="h-[2px]" style={{ background: `linear-gradient(to right, transparent, ${WARM}, transparent)`, opacity: 0.4 }} />

                <div className="p-6 sm:p-8">
                  <div className="flex items-center gap-3 mb-7">
                    <span className="h-[5px] w-[5px] rounded-full" style={{ backgroundColor: WARM }} />
                    <p className="text-[10.5px] uppercase tracking-[0.22em]" style={{ color: "rgba(255,255,255,0.25)" }}>Send us a message</p>
                  </div>

                  <form onSubmit={handleSubmit}>
                    <div className="flex flex-col gap-5">
                      <Field label="Name" name="name" value={form.name} onChange={onChange} placeholder="Full name" />
                      <Field label="Email" name="email" type="email" value={form.email} onChange={onChange} placeholder="you@company.com" />
                      <Field label="Mobile" name="mobile" type="tel" value={form.mobile} onChange={onChange} placeholder="+91 88558 25851" />
                      <Area label="Message" name="message" required={false} value={form.message} onChange={onChange} placeholder="Briefly describe what you need help with…" />

                      {error && (
                        <div className="rounded-xl px-4 py-3 text-[0.8125rem]" style={{ backgroundColor: "rgba(220,80,60,0.08)", border: "1px solid rgba(220,80,60,0.15)", color: "rgba(220,80,60,0.8)" }}>{error}</div>
                      )}

                      <div className="pt-2">
                        <button type="submit" disabled={loading}
                          className="group relative inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full border-2 border-[#C8A97E] px-8 py-4 font-body text-sm font-semibold tracking-[0.04em] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03] active:scale-[0.98]">
                          <span aria-hidden className="pointer-events-none absolute inset-[3px] rounded-full bg-[#C8A97E] opacity-0 transition-opacity duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100" />
                          <span className="relative z-10 text-[#C8A97E] transition-colors duration-300 group-hover:text-white">
                            {loading ? (
                              <span className="flex items-center gap-2">
                                <span className="inline-block h-3.5 w-3.5 rounded-full border-2 border-[#C8A97E] border-t-transparent group-hover:border-white group-hover:border-t-transparent" style={{ animation: "spin 0.8s linear infinite" }} />
                                Sending…
                              </span>
                            ) : "Send Message"}
                          </span>
                          <span className="relative z-10 text-[#C8A97E] transition-[color,transform] duration-300 group-hover:translate-x-0.5 group-hover:text-white">&rarr;</span>
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </A>
          </div>
        </Container>
      </section>

      {/* ══════════════════════════════════════════
          WHAT HAPPENS NEXT
         ══════════════════════════════════════════ */}
      <section style={{ backgroundColor: "#F6F5F2", paddingTop: "clamp(5rem,10vw,8rem)", paddingBottom: "clamp(5rem,10vw,8rem)" }}>
        <Container>
          <A i={idx++} on={vis}>
            <div className="mx-auto max-w-3xl text-center mb-12 md:mb-14">
              <p className="font-body text-xs uppercase tracking-[0.3em] mb-6" style={{ color: WARM }}>Our Process</p>
              <h2 className="font-heading text-4xl md:text-6xl font-bold tracking-tight leading-[1.0]" style={{ color: "rgba(0,0,0,0.88)" }}>
                What happens
                <br className="hidden sm:block" />
                <span style={{ color: "rgba(0,0,0,0.3)" }}>after you reach out.</span>
              </h2>
            </div>
          </A>

          <A i={idx++} on={vis}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
              <StepCard number="01" title="We Listen" description="Within 24 hours, a strategist reviews your inquiry and identifies the right approach." />
              <StepCard number="02" title="Discovery Call" description="A 30-minute conversation to understand your goals, constraints, and timeline." />
              <StepCard number="03" title="Tailored Proposal" description="We craft a scope-specific engagement plan with clear deliverables and pricing." />
              <StepCard number="04" title="Engagement Begins" description="Once aligned, our team mobilises to deliver insight-driven results." />
            </div>
          </A>
        </Container>
      </section>

      {/* ══════════════════════════════════════════
          MAP + OFFICE
         ══════════════════════════════════════════ */}
      <section style={{ backgroundColor: "#0F0F0E", paddingTop: "clamp(5rem,10vw,8rem)", paddingBottom: "clamp(5rem,10vw,8rem)" }}>
        <Container>
          <A i={idx++} on={vis}>
            <div className="mx-auto max-w-3xl text-center mb-12">
              <p className="font-body text-xs uppercase tracking-[0.3em] mb-6" style={{ color: "rgba(255,255,255,0.3)" }}>Visit Us</p>
              <h2 className="font-heading text-4xl md:text-6xl font-bold tracking-tight leading-[1.0]" style={{ color: "rgba(255,255,255,0.92)" }}>Our Office</h2>
            </div>
          </A>

          <A i={idx++} on={vis}>
            <div className="mx-auto max-w-4xl grid grid-cols-1 lg:grid-cols-5 gap-6">
              <div className="lg:col-span-3 rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.07)" }}>
                <div className="relative h-[300px] sm:h-[340px]" style={{ filter: "saturate(0) brightness(0.45) contrast(1.1)" }}>
                  <iframe title="Office Location" src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.2!2d${CONTACT.mapLng}!3d${CONTACT.mapLat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2z${CONTACT.mapLat}%2C${CONTACT.mapLng}!5e0!3m2!1sen!2sin!4v1`}
                    width="100%" height="100%" style={{ border: 0 }} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0" />
                  <div className="pointer-events-none absolute inset-0" style={{ background: "rgba(200,169,126,0.08)", mixBlendMode: "overlay" }} />
                </div>
              </div>

              <div className="lg:col-span-2 flex flex-col gap-5">
                <div className="rounded-2xl p-6" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
                  <div className="flex items-start gap-3 mb-5">
                    <div className="mt-0.5 shrink-0" style={{ color: WARM }}>{Ic.pin}</div>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] mb-1.5" style={{ color: "rgba(255,255,255,0.3)" }}>Address</p>
                      <p className="font-body text-[0.875rem] leading-[1.65]" style={{ color: "rgba(255,255,255,0.55)" }}>{CONTACT.address}</p>
                    </div>
                  </div>
                  <div className="h-px mb-5" style={{ backgroundColor: "rgba(255,255,255,0.06)" }} />
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 shrink-0" style={{ color: WARM }}>{Ic.clock}</div>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] mb-1.5" style={{ color: "rgba(255,255,255,0.3)" }}>Business Hours</p>
                      <p className="font-body text-[0.875rem] leading-[1.65]" style={{ color: "rgba(255,255,255,0.55)" }}>Monday – Saturday</p>
                      <p className="font-body text-[0.875rem] leading-[1.65]" style={{ color: "rgba(255,255,255,0.55)" }}>10:00 AM – 7:00 PM IST</p>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl p-5 flex items-center gap-4" style={{ background: "rgba(200,169,126,0.06)", border: "1px solid rgba(200,169,126,0.1)" }}>
                  <span className="h-2.5 w-2.5 rounded-full shrink-0" style={{ backgroundColor: "#34D399", boxShadow: "0 0 12px 3px rgba(52,211,153,0.3)", animation: "glowPulse 2s ease-in-out infinite" }} />
                  <div>
                    <p className="text-[0.8125rem] font-medium" style={{ color: "rgba(255,255,255,0.75)" }}>Currently accepting new projects</p>
                    <p className="text-[0.75rem] mt-0.5" style={{ color: "rgba(255,255,255,0.3)" }}>Typical response within 4 hours</p>
                  </div>
                </div>
              </div>
            </div>
          </A>
        </Container>
      </section>

      {/* ══════════════════════════════════════════
          CLOSING CTA
         ══════════════════════════════════════════ */}
      {/* ══════════════════════════════════════════
    CLOSING CTA
   ══════════════════════════════════════════ */}
{/* ══════════════════════════════════════════
    CLOSING CTA
   ══════════════════════════════════════════ */}
<section style={{ backgroundColor: "#0F0F0E", paddingTop: "clamp(4rem,8vw,5rem)", paddingBottom: "clamp(4rem,8vw,5rem)" }}>
  <div className="h-px" style={{ background: `linear-gradient(to right, transparent 20%, rgba(200,169,126,0.12) 50%, transparent 80%)` }} />
  <Container className="pt-12 md:pt-16">
    <div className="mx-auto max-w-3xl text-center">
      <p className="font-body text-xs uppercase tracking-[0.3em] mb-6" style={{ color: WARM }}>Ready?</p>
      <h2 className="font-heading text-4xl md:text-6xl font-bold tracking-tight leading-[1.0]" style={{ color: "rgba(255,255,255,0.92)" }}>
        Every great partnership starts
        <br className="hidden sm:block" />
        <span style={{ color: WARM }}>with a simple hello.</span>
      </h2>
      <p className="font-body text-lg mt-6 leading-relaxed max-w-md mx-auto" style={{ color: "rgba(255,255,255,0.3)" }}>
        No commitments, no pressure — just a conversation about what's possible.
      </p>
      <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
        
        <a href={`mailto:${CONTACT.email}`}
          className="group relative inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full border-2 border-white/15 px-7 py-3.5 font-body text-sm font-semibold tracking-[0.04em] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03] active:scale-[0.98] min-w-[200px]">
          <span aria-hidden className="pointer-events-none absolute inset-[3px] rounded-full bg-white/10 opacity-0 transition-opacity duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100" />
          <span className="relative z-10 text-white/60 transition-colors duration-300 group-hover:text-white flex items-center gap-2.5">
            <span className="h-5 w-4 flex-shrink-0">{Ic.mail}</span>
            <span>Send an Email</span>
          </span>
        </a>
      </div>
    </div>
  </Container>
</section>
    </div>
  );
}