import { GithubLogo, LinkedinLogo, EnvelopeSimple } from "@phosphor-icons/react";
import { portfolioData } from "../data/portfolio";

export default function Footer() {
  const { identity } = portfolioData;
  const year = new Date().getFullYear();
  return (
    <footer
      data-testid="site-footer"
      className="text-center pb-6 pt-2 text-xs text-light-slate font-mono"
    >
      <ul className="flex items-center justify-center gap-5 mb-5 lg:hidden">
        <li>
          <a
            href={identity.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-light-slate hover:text-green transition-colors"
          >
            <GithubLogo size={20} />
          </a>
        </li>
        <li>
          <a
            href={identity.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-light-slate hover:text-green transition-colors"
          >
            <LinkedinLogo size={20} />
          </a>
        </li>
        <li>
          <a
            href={`mailto:${identity.email}`}
            aria-label="Email"
            className="text-light-slate hover:text-green transition-colors"
          >
            <EnvelopeSimple size={20} />
          </a>
        </li>
      </ul>
      <p>
        Designed & built by{" "}
        <a
          href={identity.linkedin}
          target="_blank"
          rel="noreferrer"
          className="inline-link"
          data-testid="footer-credit"
        >
          {identity.name}
        </a>
      </p>
      <p className="opacity-60 mt-1">© {year} · {identity.portfolioLabel}</p>
    </footer>
  );
}
