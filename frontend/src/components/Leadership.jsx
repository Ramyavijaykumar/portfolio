import { portfolioData } from "../data/portfolio";
import Reveal from "./Reveal";

export default function Leadership() {
  const l = portfolioData.leadership;
  return (
    <section
      id="leadership"
      data-testid="leadership-section"
      className="relative py-24 md:py-36 border-t border-[#D9D4C7]/60"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-12 gap-8 md:gap-16">
          <div className="col-span-12 md:col-span-5">
            <Reveal>
              <span className="overline">{l.overline}</span>
              <h2 className="headline text-4xl md:text-5xl lg:text-6xl mt-6">
                {l.title.split(" ").slice(0, 2).join(" ")}
                <br />
                <em className="italic text-olive">
                  {l.title.split(" ").slice(2).join(" ")}
                </em>
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-[#3a3a3a] max-w-md">
                {l.intro}
              </p>
            </Reveal>
          </div>

          <div className="col-span-12 md:col-span-6 md:col-start-7 grid grid-cols-1 md:grid-cols-2 gap-10">
            {l.columns.map((col, i) => (
              <Reveal key={col.label} delay={i * 120}>
                <div className="border-l-2 border-[#8C7A6B] pl-6">
                  <span className="overline">{col.label}</span>
                  <ul className="mt-5 space-y-3">
                    {col.items.map((it) => (
                      <li
                        key={it}
                        data-testid={`leadership-item-${it.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                        className="font-serif text-xl md:text-2xl text-ink italic"
                      >
                        — {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
