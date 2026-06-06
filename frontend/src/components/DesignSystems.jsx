import { portfolioData } from "../data/portfolio";
import Reveal from "./Reveal";
import { Cube } from "@phosphor-icons/react";

export default function DesignSystems() {
  const ds = portfolioData.designSystems;
  return (
    <section
      id="systems"
      data-testid="design-systems-section"
      className="relative py-24 md:py-36 border-t border-[#D9D4C7]/60 bg-[#EFECE6]/40"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-12 gap-8 md:gap-16 mb-16">
          <div className="col-span-12 md:col-span-5">
            <Reveal>
              <span className="overline">{ds.overline}</span>
              <h2 className="headline text-4xl md:text-5xl lg:text-6xl mt-6">
                {ds.title.split(" ").slice(0, 2).join(" ")}
                <br />
                <em className="italic text-olive">
                  {ds.title.split(" ").slice(2).join(" ")}
                </em>
              </h2>
            </Reveal>
          </div>
          <div className="col-span-12 md:col-span-6 md:col-start-7">
            <Reveal delay={100}>
              <p className="text-lg md:text-xl leading-relaxed text-[#3a3a3a]">
                {ds.intro}
              </p>
            </Reveal>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#D9D4C7] border border-[#D9D4C7]">
          {ds.pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 80}>
              <div
                data-testid={`ds-pillar-${i}`}
                className="bg-bone p-8 md:p-10 h-full hover:bg-white transition-colors duration-500 group"
              >
                <div className="flex items-center justify-between mb-6">
                  <Cube size={26} weight="thin" className="text-olive" />
                  <span className="font-mono text-xs text-[#8C7A6B]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="font-serif text-2xl md:text-3xl text-ink mb-3">
                  {p.title}
                </h3>
                <p className="text-[#5C5C5C] leading-relaxed">{p.body}</p>
              </div>
            </Reveal>
          ))}
          {/* Filler block for visual balance */}
          <Reveal delay={ds.pillars.length * 80}>
            <div className="bg-ink text-bone p-8 md:p-10 h-full flex flex-col justify-between">
              <span className="overline" style={{ color: "#A89986" }}>
                Even if designers created the system —
              </span>
              <p className="font-serif italic text-2xl md:text-3xl mt-6 leading-snug">
                &ldquo;...my contribution is to make it real. Codified, accessible, adopted.&rdquo;
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
