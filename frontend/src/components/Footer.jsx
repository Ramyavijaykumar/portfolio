import { portfolioData } from "../data/portfolio";

export default function Footer() {
  const { identity } = portfolioData;
  const year = new Date().getFullYear();
  return (
    <footer
      data-testid="site-footer"
      className="pb-16 text-xs text-slate font-mono"
    >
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
        . © {year}.
      </p>
      <p className="mt-1">
        Hand-coded in VS Code · Deployed on Emergent · Inter & JetBrains Mono.
      </p>
    </footer>
  );
}
