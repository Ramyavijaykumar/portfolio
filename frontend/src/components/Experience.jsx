import { ArrowUpRight } from "@phosphor-icons/react";
import { portfolioData } from "../data/portfolio";

export default function Experience() {
  const { experience } = portfolioData;
  return (
    <section
      id="experience"
      data-testid="experience-section"
      aria-label="Work experience"
      className="mb-24 scroll-mt-16 md:mb-28 lg:mb-36 lg:scroll-mt-24"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-navy/75 px-6 py-5 backdrop-blur lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="text-sm font-bold uppercase tracking-widest text-lightest-slate lg:sr-only">
          Experience
        </h2>
      </div>

      <ol className="group/list">
        {experience.map((job) => (
          <li
            key={job.id}
            data-testid={`experience-${job.id}`}
            className="mb-12 last:mb-0"
          >
            <div className="group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
              <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-light-navy/40 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)]" />

              <header className="z-10 mb-2 mt-1 text-xs font-mono uppercase tracking-wide text-slate sm:col-span-2">
                {job.period}
              </header>

              <div className="z-10 sm:col-span-6">
                <h3 className="font-medium leading-snug text-lightest-slate">
                  <a
                    href={job.url}
                    target="_blank"
                    rel="noreferrer"
                    data-testid={`experience-link-${job.id}`}
                    className="group/link inline-flex items-baseline text-base font-semibold leading-tight text-lightest-slate hover:text-green focus-visible:text-green"
                  >
                    <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block" />
                    <span>
                      {job.role}{" "}
                      <span className="inline-block">
                        ·{" "}
                        <span className="inline-block">
                          {job.company}
                          <ArrowUpRight
                            size={14}
                            weight="bold"
                            className="ml-1 inline-block translate-y-1 transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 motion-reduce:transition-none"
                          />
                        </span>
                      </span>
                    </span>
                  </a>
                </h3>

                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate">
                  {job.bullets.map((b, i) => (
                    <li key={i} className="flex">
                      <span className="mr-2 mt-2 inline-block h-1 w-1 flex-shrink-0 rounded-full bg-slate" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-12">
        <a
          href={portfolioData.identity.resumeFile}
          target="_blank"
          rel="noreferrer"
          data-testid="experience-resume-link"
          className="inline-flex items-baseline font-medium leading-tight text-lightest-slate group"
        >
          <span className="border-b border-transparent pb-px transition group-hover:border-green motion-reduce:transition-none">
            View Full Resume
          </span>
          <ArrowUpRight
            size={14}
            weight="bold"
            className="ml-1 inline-block shrink-0 -translate-y-px transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 motion-reduce:transition-none"
          />
        </a>
      </div>
    </section>
  );
}
