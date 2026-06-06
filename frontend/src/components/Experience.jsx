import { useState, useRef, useEffect } from "react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { portfolioData } from "../data/portfolio";

export default function Experience() {
  const { experience } = portfolioData;
  const [active, setActive] = useState(0);
  const tabsRef = useRef([]);
  const [highlightStyle, setHighlightStyle] = useState({});

  useEffect(() => {
    const el = tabsRef.current[active];
    if (!el) return;
    if (window.innerWidth >= 768) {
      setHighlightStyle({ transform: `translateY(${el.offsetTop}px)` });
    } else {
      setHighlightStyle({ transform: `translateX(${el.offsetLeft}px)` });
    }
  }, [active]);

  const job = experience[active];

  return (
    <section
      id="experience"
      data-testid="experience-section"
      className="max-w-[700px] mx-auto py-20 md:py-28"
    >
      <h2 className="numbered-heading">Where I&apos;ve Worked</h2>

      <div className="flex flex-col md:flex-row gap-6 md:gap-8">
        {/* Tab list */}
        <div className="relative md:min-w-[200px]" role="tablist" aria-label="Job tabs">
          <div className="flex md:flex-col overflow-x-auto md:overflow-x-visible">
            {experience.map((j, i) => (
              <button
                key={j.id}
                ref={(el) => (tabsRef.current[i] = el)}
                role="tab"
                aria-selected={active === i}
                data-testid={`exp-tab-${j.id}`}
                onClick={() => setActive(i)}
                className={`tab-button ${active === i ? "is-active" : ""}`}
              >
                {j.company}
              </button>
            ))}
            <div className="tab-highlight" style={highlightStyle} aria-hidden="true" />
          </div>
        </div>

        {/* Active panel */}
        <div
          role="tabpanel"
          data-testid={`exp-panel-${job.id}`}
          className="flex-1 min-h-[300px] pt-4 md:pt-0 md:pl-4"
        >
          <h3 className="text-xl text-lightest-slate font-medium leading-snug">
            <span>{job.role}</span>
            <span className="text-green">
              {" "}@&nbsp;
              <a
                href={job.url}
                target="_blank"
                rel="noreferrer"
                className="inline-link"
                data-testid={`exp-link-${job.id}`}
              >
                {job.company}
              </a>
            </span>
          </h3>

          <p className="font-mono text-xs text-light-slate mt-1 mb-5 tracking-wide">
            {job.period}
          </p>

          <ul className="space-y-3 text-sm leading-relaxed text-slate" data-testid={`exp-bullets-${job.id}`}>
            {job.bullets.map((b, i) => (
              <li key={i} className="relative pl-7">
                <span className="absolute left-0 top-[2px] text-green text-base leading-none">▹</span>
                {b}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-12">
        <a
          href={portfolioData.identity.resumeFile}
          target="_blank"
          rel="noreferrer"
          data-testid="experience-resume-link"
          className="inline-flex items-baseline font-medium leading-tight text-lightest-slate group"
        >
          <span className="border-b border-transparent pb-px transition group-hover:border-green">
            View Full Resume
          </span>
          <ArrowUpRight
            size={14}
            weight="bold"
            className="ml-1 inline-block shrink-0 -translate-y-px transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </a>
      </div>
    </section>
  );
}
