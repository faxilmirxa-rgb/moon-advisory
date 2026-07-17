import { Container } from "../primitives/Container";
import { NAV_LINKS } from "../../lib/nav-links";
import { Link } from "react-router-dom";
export function Footer() {
  return (
    <footer className="bg-new-moon text-full-moon py-16">
      <Container className="flex flex-col md:flex-row justify-between gap-10">
        <div>
          <p className="font-heading text-2xl font-bold">MOON</p>
          <p className="font-body text-sm text-ash mt-2 max-w-xs">
            Between design and demand lies the advantage most projects never capture.
          </p>
        </div>
        <div className="flex gap-16">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((l) => (
              <Link key={l.to} to={l.to} className="font-body text-sm text-ash hover:text-full-moon transition-colors">{l.label}</Link>
            ))}
          </div>
          <div className="flex flex-col gap-2 font-body text-sm text-ash">
            <span>+91 807799 0834</span>
            <span>Pune, India</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}