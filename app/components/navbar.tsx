import ThemeToggle from "./theme-toggle";
import ButtonLink from "./ui/button-link";
import { NAV_LINKS } from "../data/site";

export default function Navbar() {
  return (
    <header className="fo-nav">
      <a href="#top" className="fo-logo">
        FABLE <span>&amp;</span> ONCE
      </a>

      <nav className="fo-nav-pill" aria-label="Primary">
        {NAV_LINKS.map(({ label, href }) => (
          <a key={label} href={href}>
            {label}
          </a>
        ))}
      </nav>

      <ThemeToggle />

      <ButtonLink href="#contact" className="fo-nav-cta" trailing="↗">
        Start a project
      </ButtonLink>
    </header>
  );
}
