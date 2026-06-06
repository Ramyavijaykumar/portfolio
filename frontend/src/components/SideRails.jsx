import { GithubLogo, LinkedinLogo, InstagramLogo, TwitterLogo } from "@phosphor-icons/react";
import { portfolioData } from "../data/portfolio";

export function SideSocials() {
  const { identity } = portfolioData;
  return (
    <aside className="side-rail" aria-label="Social media">
      <ul>
        <li>
          <a
            href={identity.github}
            target="_blank"
            rel="noreferrer"
            data-testid="rail-github"
            aria-label="GitHub"
          >
            <GithubLogo size={20} />
          </a>
        </li>
        <li>
          <a
            href={identity.linkedin}
            target="_blank"
            rel="noreferrer"
            data-testid="rail-linkedin"
            aria-label="LinkedIn"
          >
            <LinkedinLogo size={20} />
          </a>
        </li>
        <li>
          <a
            href={`https://twitter.com/`}
            target="_blank"
            rel="noreferrer"
            data-testid="rail-twitter"
            aria-label="Twitter / X"
            style={{ visibility: "hidden", height: 0, padding: 0, display: "none" }}
          >
            <TwitterLogo size={20} />
          </a>
        </li>
        <li>
          <a
            href="https://instagram.com/"
            target="_blank"
            rel="noreferrer"
            data-testid="rail-instagram"
            aria-label="Instagram"
            style={{ visibility: "hidden", height: 0, padding: 0, display: "none" }}
          >
            <InstagramLogo size={20} />
          </a>
        </li>
      </ul>
    </aside>
  );
}

export function SideEmail() {
  const { identity } = portfolioData;
  return (
    <aside className="side-rail right" aria-label="Email contact">
      <a
        href={`mailto:${identity.email}`}
        data-testid="rail-email"
        className="email-rotated"
      >
        {identity.email}
      </a>
    </aside>
  );
}
