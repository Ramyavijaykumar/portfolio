import { ArrowDown, ArrowUpRight } from "@phosphor-icons/react";
import { portfolioData } from "../data/portfolio";

export default function Hero() {
  const { identity, chips } = portfolioData;

  return (
    <section
      id="top"
      data-testid="hero-section"
      className="relative overflow-hidden min-h-screen pt-32 md:pt-36 pb-20 grain"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
        {/* top label row */}
        <div className="flex items-center justify-between mb-10 md:mb-16">
          <span className="overline">{identity.portfolioLabel}</span>
          <span className="overline hidden md:inline">
            {identity.location} · Available for new chapters
          </span>
        </div>

        {/* main headline + side meta */}
        <div className="grid grid-cols-12 gap-6 md:gap-10 items-end">
          <div className="col-span-12 lg:col-span-9">
            <h1
              data-testid="hero-name"
              className="headline text-[clamp(3rem,9vw,8.5rem)]"
            >
              {identity.firstName}
              <br />
              <span className="italic text-olive">{identity.lastName}.</span>
            </h1>
            <p className="mt-8 font-serif italic text-2xl md:text-3xl text-[#3a3a3a] max-w-3xl leading-snug">
              {identity.title} <span className="text-[#8C7A6B]">·</span>{" "}
              {identity.subtitle.split("·")[0].trim()}
            </p>
          </div>

          <div className="col-span-12 lg:col-span-3 lg:pl-6 lg:border-l lg:border-[#D9D4C7]">
            <div className="flex flex-col gap-2 max-w-sm">
              <span className="overline">Experience</span>
              <span className="font-serif text-6xl md:text-7xl leading-none text-ink">
                {identity.years}
              </span>
              <span className="text-sm text-[#5C5C5C] mt-1">
                Years architecting enterprise UI,
                <br />
                dashboards & design systems.
              </span>
            </div>
          </div>
        </div>

        {/* chips */}
        <div
          className="mt-14 md:mt-20 flex flex-wrap gap-3"
          data-testid="hero-chips"
        >
          {chips.map((c) => (
            <span key={c} className="chip">
              {c}
            </span>
          ))}
        </div>

        {/* CTAs */}
        <div className="mt-12 flex flex-wrap items-center gap-4">
          <a
            href="#work"
            data-testid="hero-view-work"
            className="btn-primary"
          >
            View Selected Work <ArrowDown size={14} weight="bold" />
          </a>
          <a
            href={identity.resumeFile}
            download
            data-testid="hero-resume-download"
            className="btn-secondary"
          >
            Download Resume <ArrowUpRight size={14} weight="bold" />
          </a>
        </div>
      </div>

      {/* decorative bottom rule with running text */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-[#D9D4C7]/70 bg-bone/60 backdrop-blur-sm">
        <div className="overflow-hidden">
          <div className="marquee-track py-4 whitespace-nowrap text-[#6B5A4B]">
            {Array.from({ length: 4 }).map((_, i) => (
              <span
                key={i}
                className="font-serif italic text-lg md:text-xl px-8 opacity-70"
              >
                React · Angular · TypeScript · Node.js · Dashboard Design ·
                Design Systems · Healthcare IT · Financial Dashboards ·
                Real-time UI · Accessibility · ✦
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
