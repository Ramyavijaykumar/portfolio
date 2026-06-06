import { portfolioData } from "../data/portfolio";

export default function About() {
  const { about } = portfolioData;
  return (
    <section
      id="about"
      data-testid="about-section"
      aria-label="About me"
      className="mb-24 scroll-mt-16 md:mb-28 lg:mb-36 lg:scroll-mt-24"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-navy/75 px-6 py-5 backdrop-blur lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="text-sm font-bold uppercase tracking-widest text-lightest-slate lg:sr-only">
          About
        </h2>
      </div>
      <div className="space-y-5 text-base md:text-lg leading-relaxed text-slate">
        <p>
          <span className="text-lightest-slate font-medium">{about.intro}</span>{" "}
          <span dangerouslySetInnerHTML={{ __html: about.paragraphs[0] }} />
        </p>
        {about.paragraphs.slice(1).map((p, i) => (
          <p key={i} dangerouslySetInnerHTML={{ __html: p }} />
        ))}
      </div>

      <ul
        className="mt-8 grid grid-cols-2 gap-x-2 gap-y-2 max-w-md"
        data-testid="about-skills"
        aria-label="Core technologies"
      >
        {about.skills.map((s) => (
          <li key={s} className="flex items-center text-sm text-slate">
            <span className="mr-2 text-green text-xs">▹</span>
            {s}
          </li>
        ))}
      </ul>
    </section>
  );
}
