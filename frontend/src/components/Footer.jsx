import { portfolioData } from "../data/portfolio";

export default function Footer() {
  const { identity } = portfolioData;
  const year = new Date().getFullYear();
  return (
    <footer
      data-testid="site-footer"
      className="border-t border-[#D9D4C7] bg-ink text-bone"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-14">
        <div className="grid grid-cols-12 gap-8 items-start">
          <div className="col-span-12 md:col-span-6">
            <div className="font-serif text-3xl md:text-4xl">
              {identity.firstName}{" "}
              <span className="italic text-[#A89986]">{identity.lastName}</span>
            </div>
            <p className="mt-3 text-sm text-[#B9B4A8] max-w-md leading-relaxed">
              {identity.portfolioLabel} — crafted with care in Bangalore. Available
              for senior engineering and architecture roles, globally.
            </p>
          </div>

          <div className="col-span-6 md:col-span-3">
            <span className="overline" style={{ color: "#A89986" }}>Sections</span>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a href="#about" className="link-underline text-bone">About</a></li>
              <li><a href="#work" className="link-underline text-bone">Selected Work</a></li>
              <li><a href="#systems" className="link-underline text-bone">Design Systems</a></li>
              <li><a href="#contact" className="link-underline text-bone">Contact</a></li>
            </ul>
          </div>

          <div className="col-span-6 md:col-span-3">
            <span className="overline" style={{ color: "#A89986" }}>Elsewhere</span>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a href={identity.linkedin} target="_blank" rel="noreferrer" className="link-underline text-bone">LinkedIn</a></li>
              <li><a href={identity.github} target="_blank" rel="noreferrer" className="link-underline text-bone">GitHub</a></li>
              <li><a href={`mailto:${identity.email}`} className="link-underline text-bone">Email</a></li>
              <li><a href={identity.resumeFile} download data-testid="footer-resume" className="link-underline text-bone">Resume (PDF)</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-[#333] flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs text-[#8C7A6B] font-mono uppercase tracking-[0.18em]">
          <span>© {year} {identity.name}. All rights reserved.</span>
          <span>Product Design & UI Engineering · {identity.location}</span>
        </div>
      </div>
    </footer>
  );
}
