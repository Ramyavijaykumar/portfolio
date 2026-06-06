import { ArrowUpRight, FolderOpen } from "@phosphor-icons/react";
import { portfolioData } from "../data/portfolio";

export default function Projects() {
  const { featuredProjects, otherProjects } = portfolioData;

  return (
    <section
      id="projects"
      data-testid="projects-section"
      aria-label="Selected projects"
      className="mb-24 scroll-mt-16 md:mb-28 lg:mb-36 lg:scroll-mt-24"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-navy/75 px-6 py-5 backdrop-blur lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="text-sm font-bold uppercase tracking-widest text-lightest-slate lg:sr-only">
          Projects
        </h2>
      </div>

      <ul className="group/list">
        {featuredProjects.map((p) => (
          <li
            key={p.id}
            data-testid={`project-${p.id}`}
            className="mb-12 last:mb-0"
          >
            <div className="group relative grid gap-4 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
              <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-light-navy/40 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)]" />

              <div className="z-10 sm:order-2 sm:col-span-6">
                <h3>
                  <span
                    data-testid={`project-title-${p.id}`}
                    className="inline-flex items-baseline font-semibold leading-tight text-lightest-slate hover:text-green text-base"
                  >
                    {p.title} · <span className="ml-1 text-slate font-normal italic">{p.tagline}</span>
                  </span>
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate">
                  {p.description}
                </p>

                <ul className="mt-3 flex flex-wrap gap-x-2 gap-y-2" aria-label="Technologies used">
                  {p.tech.map((t) => (
                    <li key={t}>
                      <div className="flex items-center rounded-full bg-green/10 px-3 py-1 text-xs font-mono leading-5 text-green">
                        {t}
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 text-xs font-mono text-slate uppercase tracking-wide">
                  {p.year}
                </div>
              </div>

              <div className="z-10 sm:order-1 sm:col-span-2 sm:translate-y-1">
                <div className="aspect-video w-full overflow-hidden rounded border border-lightest-navy/60 bg-light-navy/60">
                  <img
                    src={p.image}
                    alt={`${p.title} preview`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>

      {/* Other Noteworthy Projects */}
      <div className="mt-20" data-testid="other-projects-block">
        <h2 className="mb-2 font-semibold text-xl text-lightest-slate">
          Other Noteworthy Work
        </h2>
        <p className="text-sm text-slate mb-8">
          Selected adjacent projects from across enterprise UI, real-time
          systems and healthcare workflows.
        </p>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-2">
          {otherProjects.map((o, i) => (
            <li key={o.title} data-testid={`other-project-${i}`}>
              <div className="project-card">
                <div className="flex items-start justify-between mb-4">
                  <FolderOpen size={28} weight="thin" className="text-green" />
                  <ArrowUpRight size={16} className="text-light-slate opacity-50" />
                </div>
                <h3 className="text-lightest-slate font-semibold text-base transition-colors">
                  {o.title}
                </h3>
                <p className="mt-2 text-sm text-slate leading-relaxed flex-1">
                  {o.description}
                </p>
                <ul className="mt-4 flex flex-wrap gap-3">
                  {o.tech.map((t) => (
                    <li key={t} className="tech-tag">
                      {t}
                    </li>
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
