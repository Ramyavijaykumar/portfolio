import { ArrowRight, Quotes } from "@phosphor-icons/react";
import Reveal from "./Reveal";

export default function CaseStudy({ data, index }) {
  const isAlt = index % 2 === 1;
  return (
    <article
      id={data.id}
      data-testid={`case-study-${data.id}`}
      className="relative py-24 md:py-32 border-t border-[#D9D4C7]/60"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Header row */}
        <div className="grid grid-cols-12 gap-6 md:gap-10 mb-12 md:mb-20">
          <div className="col-span-12 md:col-span-2">
            <Reveal>
              <div className="font-serif text-5xl md:text-6xl text-olive italic leading-none">
                {data.number}
              </div>
              <div className="overline mt-3">Case Study</div>
            </Reveal>
          </div>

          <div className="col-span-12 md:col-span-7">
            <Reveal delay={100}>
              <div className="overline mb-3">{data.client} · {data.year}</div>
              <h2 className="headline text-4xl md:text-5xl lg:text-6xl">
                {data.title}
              </h2>
              <p className="mt-5 font-serif italic text-xl md:text-2xl text-[#5C5C5C] max-w-2xl">
                {data.tagline}
              </p>
            </Reveal>
          </div>

          <div className="col-span-12 md:col-span-3 md:text-right">
            <Reveal delay={150}>
              <div className="overline mb-2">Role</div>
              <div className="text-sm text-[#3a3a3a] mb-4">{data.role}</div>
              <div className="overline mb-2">Stack</div>
              <div className="flex flex-wrap md:justify-end gap-2">
                {data.stack.map((s) => (
                  <span key={s} className="chip">{s}</span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        {/* Image hero */}
        <Reveal delay={200}>
          <div className="relative aspect-[16/9] md:aspect-[21/9] overflow-hidden bg-[#EAE7E0] mb-16 md:mb-24 group">
            <img
              src={data.image}
              alt={`${data.title} — visual reference`}
              className="w-full h-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-[#1A1A1A]/15 to-transparent pointer-events-none" />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-bone">
              <span className="font-serif italic text-lg md:text-xl drop-shadow">
                {data.client}
              </span>
              <span className="font-mono text-[10px] tracking-[0.2em] uppercase drop-shadow">
                {data.id} · field study
              </span>
            </div>
          </div>
        </Reveal>

        {/* Problem + Users */}
        <div className={`grid grid-cols-12 gap-8 md:gap-16 mb-20 ${isAlt ? "md:[direction:rtl]" : ""}`}>
          <div className="col-span-12 md:col-span-5 md:[direction:ltr]">
            <Reveal>
              <span className="section-num">PROBLEM</span>
              <h3 className="headline text-3xl md:text-4xl mt-3 mb-6">
                {data.problem.title}
              </h3>
              <p className="text-lg leading-relaxed text-[#3a3a3a]">{data.problem.challenge}</p>
            </Reveal>
          </div>

          <div className="col-span-12 md:col-span-6 md:col-start-7 md:[direction:ltr]">
            <Reveal delay={100}>
              <div className="border-l-2 border-[#8C7A6B] pl-6 md:pl-8">
                <span className="overline">Users</span>
                <ul className="mt-4 space-y-2">
                  {data.problem.users.map((u) => (
                    <li key={u} className="font-serif text-2xl text-ink italic">
                      — {u}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Approach */}
        <div className="grid grid-cols-12 gap-8 md:gap-16 mb-20">
          <div className="col-span-12 md:col-span-4">
            <Reveal>
              <span className="section-num">APPROACH</span>
              <h3 className="headline text-3xl md:text-4xl mt-3">My process.</h3>
              <p className="mt-4 text-[#5C5C5C] leading-relaxed">
                {data.approachNarrative}
              </p>
            </Reveal>
          </div>
          <div className="col-span-12 md:col-span-7 md:col-start-6">
            <Reveal delay={100}>
              <ol className="space-y-0">
                {data.approach.map((step, i) => (
                  <li
                    key={step}
                    data-testid={`approach-${data.id}-${i}`}
                    className="flex items-center gap-6 py-4 border-b border-[#D9D4C7] last:border-b-0"
                  >
                    <span className="font-mono text-xs text-[#8C7A6B] w-10">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-serif text-xl md:text-2xl text-ink flex-1">
                      {step}
                    </span>
                    <ArrowRight size={16} className="text-[#8C7A6B]" />
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>

        {/* Solution & Impact */}
        <div className="grid grid-cols-12 gap-8 md:gap-12">
          <div className="col-span-12 md:col-span-6">
            <Reveal>
              <div className="bg-white border border-[#D9D4C7] p-8 md:p-10 h-full">
                <span className="section-num">SOLUTION</span>
                <h3 className="headline text-2xl md:text-3xl mt-3 mb-6">
                  What we shipped.
                </h3>
                <ul className="space-y-4">
                  {data.solution.map((s) => (
                    <li key={s} className="flex gap-3 text-[#3a3a3a]">
                      <span className="text-olive mt-1">✦</span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <div className="col-span-12 md:col-span-6">
            <Reveal delay={150}>
              <div className="bg-ink text-bone p-8 md:p-10 h-full relative overflow-hidden">
                <Quotes size={48} weight="thin" className="text-[#8C7A6B] mb-4" />
                <span className="overline" style={{ color: "#A89986" }}>
                  IMPACT
                </span>
                <h3 className="font-serif text-2xl md:text-3xl mt-3 mb-6 text-bone">
                  Outcomes that mattered.
                </h3>
                <ul className="space-y-4">
                  {data.impact.map((s) => (
                    <li key={s} className="flex gap-3 text-[#E8E4DB]">
                      <span className="text-[#A89986] mt-1">→</span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </article>
  );
}
