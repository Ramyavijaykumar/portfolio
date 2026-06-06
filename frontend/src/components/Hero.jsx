import { portfolioData } from "../data/portfolio";

export default function Hero() {
  const { identity } = portfolioData;
  return (
    <section
      id="top"
      data-testid="hero-section"
      className="min-h-screen flex flex-col justify-center max-w-[1000px] mx-auto px-6 md:px-12 lg:px-16 pt-32 pb-20"
    >
      <p
        className="font-mono text-green text-sm md:text-base mb-5"
        data-testid="hero-greeting"
      >
        Hi, my name is
      </p>

      <h1
        data-testid="hero-name"
        className="text-[clamp(40px,8vw,80px)] font-bold text-lightest-slate leading-[1.1] tracking-tight"
      >
        {identity.name}.
      </h1>

      <h2
        data-testid="hero-tagline"
        className="text-[clamp(32px,7vw,72px)] font-bold text-slate leading-[1.1] mt-3 tracking-tight"
      >
        I architect enterprise UI.
      </h2>

      <p
        data-testid="hero-bio"
        className="text-slate text-base md:text-lg max-w-2xl mt-6 leading-relaxed"
      >
        I&apos;m a Senior Front-End Architect and UI Engineering Lead based in
        Bangalore with over a decade of experience designing, building and
        shipping scalable enterprise applications, dashboards and design
        systems. I currently lead front-end architecture at{" "}
        <a
          href="https://www.solera.com"
          target="_blank"
          rel="noreferrer"
          className="inline-link"
          data-testid="hero-company-link"
        >
          Solera
        </a>
        , directing the Intelligence Center dashboard, real-time messaging and
        the SmartDrive UI uplift.
      </p>

      <div className="mt-12">
        <a
          href={identity.resumeFile}
          target="_blank"
          rel="noreferrer"
          data-testid="hero-resume-cta"
          className="btn-primary btn-primary-lg"
        >
          Check Out My Resume!
        </a>
      </div>
    </section>
  );
}
