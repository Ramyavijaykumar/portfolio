import { FolderOpen, ArrowUpRight } from "@phosphor-icons/react";
import { portfolioData } from "../data/portfolio";

export default function Work() {
  const { featuredProjects, otherProjects } = portfolioData;

  return (
    <section
      id="work"
      data-testid="work-section"
      className="max-w-[1000px] mx-auto py-20 md:py-28 px-6 md:px-12 lg:px-16"
    >
      <h2 className="numbered-heading">Some Things I&apos;ve Built</h2>

      <ul className="space-y-24">
        {featuredProjects.map((p, i) => {
          const alt = i % 2 === 1;
          return (
            <li
              key={p.id}
              data-testid={`featured-project-${p.id}`}
              className="relative grid grid-cols-12 gap-2 items-center"
            >
              {/* Image */}
              <div
                className={`col-span-12 md:col-span-7 md:row-start-1 relative ${
                  alt ? "md:col-start-1" : "md:col-start-6"
                }`}
              >
                <a
                  href={p.image}
                  target="_blank"
                  rel="noreferrer"
                  data-testid={`featured-image-${p.id}`}
                  className="block relative group rounded overflow-hidden"
                  aria-label={`${p.title} screenshot`}
                >
                  <div className="absolute inset-0 z-10 bg-green/30 mix-blend-screen transition-colors duration-300 group-hover:bg-transparent" />
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="w-full h-[280px] md:h-[380px] object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                </a>
              </div>

              {/* Content card */}
              <div
                className={`col-span-12 md:col-span-6 md:row-start-1 z-20 ${
                  alt
                    ? "md:col-start-7 md:text-left"
                    : "md:col-start-1 md:text-right"
                }`}
              >
                <div
                  className={`md:bg-light-navy md:p-7 md:rounded md:shadow-[0_10px_30px_-15px_rgba(2,12,27,0.7)] ${
                    alt ? "md:translate-x-[-24px]" : "md:translate-x-[24px]"
                  }`}
                >
                  <p className="font-mono text-xs text-green mb-2">Featured Project</p>
                  <h3
                    className="text-2xl md:text-[28px] font-bold text-lightest-slate mb-4 hover:text-green transition-colors"
                    data-testid={`featured-title-${p.id}`}
                  >
                    {p.title}
                  </h3>
                  <div className="text-sm leading-relaxed text-light-slate">
                    {p.description}
                  </div>
                  <ul
                    className={`mt-4 flex flex-wrap gap-x-4 gap-y-2 font-mono text-xs text-light-slate ${
                      alt ? "md:justify-start" : "md:justify-end"
                    }`}
                    aria-label="Technologies used"
                  >
                    {p.tech.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <div
                    className={`mt-5 font-mono text-[11px] uppercase tracking-widest text-slate ${
                      alt ? "md:text-left" : "md:text-right"
                    }`}
                  >
                    {p.year}
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      {/* Other Noteworthy */}
      <div className="mt-28" data-testid="other-projects-block">
        <h3 className="text-center text-3xl md:text-4xl font-bold text-lightest-slate mb-2">
          Other Noteworthy Projects
        </h3>
        <p className="text-center font-mono text-sm text-green mb-12">
          <a
            href="#contact"
            className="inline-link"
            data-testid="other-projects-archive-link"
          >
            view the archive
          </a>
        </p>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {otherProjects.map((o, i) => (
            <li key={o.title} data-testid={`other-project-${i}`}>
              <div className="project-card">
                <div className="flex items-start justify-between mb-7">
                  <FolderOpen size={36} weight="thin" className="text-green" />
                  <ArrowUpRight size={18} className="text-light-slate opacity-60" />
                </div>
                <h3 className="text-lightest-slate font-semibold text-lg transition-colors">
                  {o.title}
                </h3>
                <p className="mt-3 text-sm text-light-slate leading-relaxed flex-1">
                  {o.description}
                </p>
                <ul className="mt-6 flex flex-wrap gap-3 font-mono text-[11px] text-light-slate">
                  {o.tech.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
