import { useEffect, useState } from "react";
import { List, X } from "@phosphor-icons/react";
import { portfolioData } from "../data/portfolio";

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#work", label: "Work" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const { identity } = portfolioData;
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 50);
      setHidden(y > 100 && y > lastY);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-testid="top-nav"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-navy/85 backdrop-blur-md shadow-[0_10px_30px_-10px_rgba(2,12,27,0.7)] h-[70px]"
          : "h-[100px]"
      } ${hidden ? "-translate-y-full" : "translate-y-0"}`}
    >
      <div className="h-full px-6 md:px-12 lg:px-16 flex items-center justify-between">
        <a
          href="#top"
          data-testid="nav-logo"
          aria-label="Home"
          className="text-green font-mono text-xl font-semibold hover:text-green"
        >
          <span className="border border-green px-3 py-2 rounded inline-block hover:bg-green/10 transition-colors">
            R<span className="text-lightest-slate">V</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-2">
          <ol className="flex items-center gap-1">
            {links.map((l, i) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  data-testid={`nav-link-${l.label.toLowerCase()}`}
                  className="font-mono text-xs text-lightest-slate hover:text-green transition-colors px-3 py-2 inline-flex items-baseline gap-1"
                >
                  <span className="text-green">0{i + 1}.</span>
                  <span>{l.label}</span>
                </a>
              </li>
            ))}
          </ol>
          <a
            href={identity.resumeFile}
            target="_blank"
            rel="noreferrer"
            data-testid="nav-resume"
            className="ml-4 btn-primary"
            style={{ padding: "0.65rem 1rem", fontSize: "0.75rem" }}
          >
            Resume
          </a>
        </nav>

        <button
          aria-label="Toggle menu"
          data-testid="nav-mobile-toggle"
          onClick={() => setOpen((s) => !s)}
          className="md:hidden p-2 text-green"
        >
          {open ? <X size={22} /> : <List size={22} />}
        </button>
      </div>

      {open && (
        <div
          data-testid="nav-mobile-panel"
          className="md:hidden absolute top-full left-0 right-0 bg-light-navy/95 backdrop-blur-md border-t border-lightest-navy"
        >
          <nav className="px-6 py-6 flex flex-col items-center gap-5">
            <ol className="flex flex-col items-center gap-4 w-full">
              {links.map((l, i) => (
                <li key={l.href} className="w-full text-center">
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    data-testid={`nav-mobile-${l.label.toLowerCase()}`}
                    className="font-mono text-sm text-lightest-slate hover:text-green inline-flex items-baseline gap-2"
                  >
                    <span className="text-green">0{i + 1}.</span>
                    <span>{l.label}</span>
                  </a>
                </li>
              ))}
            </ol>
            <a
              href={identity.resumeFile}
              target="_blank"
              rel="noreferrer"
              data-testid="nav-mobile-resume"
              className="btn-primary mt-2"
            >
              Resume
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
