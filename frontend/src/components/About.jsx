import { portfolioData } from "../data/portfolio";
import Reveal from "./Reveal";

export default function About() {
  const { about, experience } = portfolioData;

  return (
    <section
      id="about"
      data-testid="about-section"
      className="relative py-24 md:py-36 border-t border-[#D9D4C7]/60"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-12 gap-8 md:gap-16">
          <div className="col-span-12 lg:col-span-4">
            <Reveal>
              <span className="overline">{about.overline} · 01</span>
              <h2
                className="headline text-4xl md:text-5xl mt-6"
                dangerouslySetInnerHTML={{ __html: about.headline }}
              />
            </Reveal>
          </div>

          <div className="col-span-12 lg:col-span-7 lg:col-start-6">
            <Reveal delay={100}>
              <div className="space-y-6 text-lg md:text-xl leading-relaxed text-[#3a3a3a] font-light">
                {about.body.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-14 pt-10 border-t border-[#D9D4C7]">
                {about.facts.map((f) => (
                  <div key={f.label} data-testid={`about-fact-${f.label.toLowerCase().replace(/\s+/g, "-")}`}>
                    <div className="overline mb-2">{f.label}</div>
                    <div className="font-serif text-xl md:text-2xl text-ink leading-tight">
                      {f.value}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        {/* experience strip */}
        <Reveal delay={300}>
          <div className="mt-24 md:mt-32">
            <div className="flex items-baseline justify-between mb-8">
              <span className="overline">Experience · Timeline</span>
              <span className="font-mono text-xs text-[#6B5A4B]">
                {experience.length} chapters
              </span>
            </div>
            <ul className="divide-y divide-[#D9D4C7] border-t border-b border-[#D9D4C7]">
              {experience.map((e) => (
                <li
                  key={e.company}
                  data-testid={`exp-row-${e.company.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                  className="grid grid-cols-12 gap-4 py-5 items-baseline group cursor-default"
                >
                  <span className="col-span-12 md:col-span-4 font-serif text-2xl text-ink group-hover:italic transition-all duration-500">
                    {e.company}
                  </span>
                  <span className="col-span-12 md:col-span-5 text-[#5C5C5C]">{e.role}</span>
                  <span className="col-span-12 md:col-span-3 md:text-right font-mono text-xs tracking-widest text-[#6B5A4B]">
                    {e.period}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
