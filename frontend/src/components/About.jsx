import { portfolioData } from "../data/portfolio";

export default function About() {
  const { about, identity } = portfolioData;
  return (
    <section
      id="about"
      data-testid="about-section"
      className="max-w-[900px] mx-auto py-20 md:py-28 px-6 md:px-12 lg:px-16"
    >
      <h2 className="numbered-heading">About Me</h2>

      <div className="grid grid-cols-12 gap-10 md:gap-14">
        <div className="col-span-12 md:col-span-7 space-y-4 text-slate text-base leading-relaxed">
          <p>
            <span className="text-lightest-slate font-medium">{about.intro}</span>{" "}
            <span dangerouslySetInnerHTML={{ __html: about.paragraphs[0] }} />
          </p>
          {about.paragraphs.slice(1).map((p, i) => (
            <p key={i} dangerouslySetInnerHTML={{ __html: p }} />
          ))}

          <p>Here are a few technologies I&apos;ve been working with recently:</p>

          <ul
            className="mt-3 grid grid-cols-2 gap-x-2 gap-y-2 max-w-md"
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
        </div>

        <div className="col-span-12 md:col-span-5 flex md:justify-end" data-testid="about-photo-wrapper">
          <div className="photo-wrapper">
            <div className="photo-inner">
              <img
                src="/profile.jpeg"
                alt={`${identity.name} — profile portrait`}
                style={{ objectFit: "cover", objectPosition: "50% 0%", aspectRatio: "1 / 1" }}
              />
            </div>
            <span className="photo-border" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
