import { Container } from "../primitives/Container";
import { NAV_LINKS } from "../../lib/nav-links";
import { Link } from "react-router-dom";
import logo from "../../assets/logo.svg";

const BRASS = "#C9A227";

/* ---------- Social Icon with navbar-style hover ---------- */
function SocialIcon({ href, label, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="group relative inline-block"
    >
      {/* Brass glow bloom - matches navbar DeskLink */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 scale-75 rounded-full opacity-0 blur-lg transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[2.2] group-hover:opacity-25"
        style={{ backgroundColor: BRASS }}
      />
      <span className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/60 transition-colors duration-300 hover:text-white">
        {children}
      </span>
    </a>
  );
}

/* ---------- Footer Link with navbar DeskLink hover effect ---------- */
function FooterLink({ to, children }) {
  return (
    <Link to={to} className="group relative inline-block py-0.5">
      {/* Brass glow bloom */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 scale-75 rounded-full opacity-0 blur-lg transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[2.2] group-hover:opacity-25"
        style={{ backgroundColor: BRASS }}
      />
      <span className="relative z-10 font-body text-sm tracking-[0.04em] text-white/60 transition-colors duration-300 group-hover:text-white">
        {children}
      </span>
      {/* Underline draw - matches navbar exactly */}
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-1 left-0 h-px w-full origin-center scale-x-0 transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
        style={{ background: `linear-gradient(90deg, transparent, ${BRASS}, transparent)` }}
      />
    </Link>
  );
}

/* ---------- External Footer Link (for tel/mail) ---------- */
function FooterExternalLink({ href, children }) {
  return (
    <a href={href} className="group relative inline-block py-0.5">
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 scale-75 rounded-full opacity-0 blur-lg transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[2.2] group-hover:opacity-25"
        style={{ backgroundColor: BRASS }}
      />
      <span className="relative z-10 font-body text-sm tracking-[0.04em] text-white/60 transition-colors duration-300 group-hover:text-white">
        {children}
      </span>
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-1 left-0 h-px w-full origin-center scale-x-0 transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
        style={{ background: `linear-gradient(90deg, transparent, ${BRASS}, transparent)` }}
      />
    </a>
  );
}

/* ---------- Heading with navbar-style subtle text ---------- */
function FooterHeading({ children }) {
  return (
    <h4 className="mb-4 font-body text-xs font-medium uppercase tracking-[0.15em] text-white/40">
      {children}
    </h4>
  );
}

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

const MailIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
  </svg>
);

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/5 bg-new-moon pt-16 pb-6 md:pt-20">
      {/* Brass ambient glow - matches navbar */}
      <span
        aria-hidden
        className="pointer-events-none absolute left-8 top-1/2 h-10 w-24 -translate-y-1/2 rounded-full opacity-20 blur-2xl"
        style={{ backgroundColor: BRASS }}
      />

      {/* Faint grid overlay */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <Container className="relative">
        {/* Main footer grid */}
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_0.8fr_0.8fr_0.8fr]">
          {/* Brand column - enlarged logo */}
          <div className="space-y-4">
            <Link to="/" className="inline-block group relative">
              {/* Brass glow on logo hover */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10 scale-75 rounded-full opacity-0 blur-lg transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[2.2] group-hover:opacity-25"
                style={{ backgroundColor: BRASS }}
              />
              <img
                src={logo}
                alt="Moon Advisory"
                className="relative z-10 h-10 w-auto transition-opacity duration-300 group-hover:opacity-90 md:h-11 lg:h-12"
              />
            </Link>

            {/* Social icons - LinkedIn, WhatsApp, and Mail */}
            <div className="flex items-center gap-2 pt-2">
              <SocialIcon
                href="https://linkedin.com/company/moonadvisory"
                label="LinkedIn"
              >
                <LinkedInIcon />
              </SocialIcon>
              <SocialIcon
                href="https://wa.me/918855825851"
                label="WhatsApp"
              >
                <WhatsAppIcon />
              </SocialIcon>
              <SocialIcon
                href="mailto:info@moonadvisory.in"
                label="Email"
              >
                <MailIcon />
              </SocialIcon>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <FooterHeading>Navigate</FooterHeading>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.to}>
                  <FooterLink to={l.to}>{l.label}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <FooterHeading>Legal</FooterHeading>
            <ul className="space-y-2.5">
              <li>
                <FooterLink to="/privacy-policy">Privacy Policy</FooterLink>
              </li>
              <li>
                <FooterLink to="/terms">Terms &amp; Conditions</FooterLink>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <FooterHeading>Connect</FooterHeading>
            <ul className="space-y-2.5">
              <li>
                <FooterExternalLink href="tel:+918855825851">
                  +91 88558 25851
                </FooterExternalLink>
              </li>
              <li>
                <FooterExternalLink href="mailto:info@moonadvisory.in">
                  info@moonadvisory.in
                </FooterExternalLink>
              </li>
              <li>
                <span className="font-body text-sm text-white/40">
                  Balewadi, Pune
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar - Copyright only, centered */}
        <div className="mt-12 flex justify-center border-t border-white/5 pt-6">
          <p className="font-body text-xs text-white/30">
            &copy; {currentYear} Moon Advisory. All rights reserved.
          </p>
        </div>
      </Container>

      {/* Horizontal brass accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brass/30 to-transparent" />
    </footer>
  );
}