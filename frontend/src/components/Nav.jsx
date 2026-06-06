import { useEffect, useState } from "react";
import { List, X } from "@phosphor-icons/react";

const links = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#systems", label: "Design Systems" },
  { href: "#leadership", label: "Leadership" },
  { href: "#contact", label: "Contact" },
];

export default function Nav({ resumeFile }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      data-testid="site-nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-bone/80 backdrop-blur-2xl border-b border-[#D9D4C7]/60"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-5 flex items-center justify-between">
        <a
          href="#top"
          data-testid="nav-logo"
          className="font-serif text-xl md:text-2xl tracking-tight text-ink"
        >
          Ramyadevi <span className="italic text-olive">Vijaykumar</span>
        </a>

        <div className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-testid={`nav-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
              className="link-underline font-mono uppercase text-[11px] tracking-[0.18em] text-[#3a3a3a] hover:text-ink"
            >
              {l.label}
            </a>
          ))}
          <a
            href={resumeFile}
            download
            data-testid="nav-resume-download"
            className="btn-primary"
          >
            Resume
          </a>
        </div>

        <button
          aria-label="Toggle menu"
          data-testid="nav-mobile-toggle"
          onClick={() => setOpen((s) => !s)}
          className="md:hidden p-2 -mr-2 text-ink"
        >
          {open ? <X size={22} /> : <List size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-bone/95 backdrop-blur-2xl border-t border-[#D9D4C7]/60">
          <div className="px-6 py-6 flex flex-col gap-5">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                data-testid={`nav-mobile-link-${l.label.toLowerCase()}`}
                className="font-mono uppercase text-xs tracking-[0.18em] text-[#3a3a3a]"
              >
                {l.label}
              </a>
            ))}
            <a
              href={resumeFile}
              download
              data-testid="nav-mobile-resume"
              className="btn-primary w-fit"
            >
              Download Resume
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
