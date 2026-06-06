import { useEffect, useState } from "react";
import { GithubLogo, LinkedinLogo, EnvelopeSimple } from "@phosphor-icons/react";
import { portfolioData } from "../data/portfolio";

const sections = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function Sidebar() {
  const { identity } = portfolioData;
  const [active, setActive] = useState("about");

  useEffect(() => {
    const opts = { rootMargin: "-45% 0px -45% 0px", threshold: 0 };
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) setActive(e.target.id);
      });
    }, opts);
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <header
      data-testid="sidebar"
      className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-1/2 lg:flex-col lg:justify-between lg:py-24 py-12"
    >
      <div>
        <h1
          data-testid="sidebar-name"
          className="text-4xl md:text-5xl font-bold tracking-tight text-lightest-slate"
        >
          {identity.name}
        </h1>
        <h2 className="mt-3 text-lg md:text-xl font-medium text-lightest-slate">
          {identity.title}
        </h2>
        <p className="mt-4 max-w-sm leading-normal text-slate text-base">
          {identity.subtitle}
        </p>

        {/* Nav with line indicators (desktop only) */}
        <nav className="nav hidden lg:block mt-16" aria-label="In-page jump links">
          <ul className="space-y-3">
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  data-testid={`sidebar-link-${s.id}`}
                  className={`nav-link group ${active === s.id ? "is-active" : ""}`}
                >
                  <span className="nav-line" />
                  <span>{s.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Socials */}
      <ul
        className="ml-1 mt-8 flex items-center gap-5"
        aria-label="Social links"
        data-testid="sidebar-socials"
      >
        <li>
          <a
            href={identity.github}
            target="_blank"
            rel="noreferrer"
            data-testid="social-github"
            aria-label="GitHub"
            className="text-slate hover:text-green transition-colors"
          >
            <GithubLogo size={22} weight="regular" />
          </a>
        </li>
        <li>
          <a
            href={identity.linkedin}
            target="_blank"
            rel="noreferrer"
            data-testid="social-linkedin"
            aria-label="LinkedIn"
            className="text-slate hover:text-green transition-colors"
          >
            <LinkedinLogo size={22} weight="regular" />
          </a>
        </li>
        <li>
          <a
            href={`mailto:${identity.email}`}
            data-testid="social-email"
            aria-label="Email"
            className="text-slate hover:text-green transition-colors"
          >
            <EnvelopeSimple size={22} weight="regular" />
          </a>
        </li>
      </ul>

      {/* Mobile resume button under socials */}
      <div className="mt-8 lg:mt-10">
        <a
          href={identity.resumeFile}
          target="_blank"
          rel="noreferrer"
          data-testid="sidebar-resume"
          className="btn-primary"
        >
          View Resume
        </a>
      </div>
    </header>
  );
}
