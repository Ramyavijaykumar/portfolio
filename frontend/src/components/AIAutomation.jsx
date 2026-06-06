import { portfolioData } from "../data/portfolio";
import Reveal from "./Reveal";
import { Sparkle } from "@phosphor-icons/react";

export default function AIAutomation() {
  const a = portfolioData.ai;
  return (
    <section
      id="ai"
      data-testid="ai-automation-section"
      className="relative py-24 md:py-36 border-t border-[#D9D4C7]/60 bg-ink text-bone overflow-hidden"
    >
      {/* faint stars */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(white 1px, transparent 1px), radial-gradient(white 1px, transparent 1px)",
          backgroundSize: "80px 80px, 120px 120px",
          backgroundPosition: "0 0, 40px 40px",
        }}
      />
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative">
        <div className="grid grid-cols-12 gap-8 md:gap-16 mb-16">
          <div className="col-span-12 md:col-span-5">
            <Reveal>
              <span className="overline" style={{ color: "#A89986" }}>
                {a.overline}
              </span>
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl mt-6 font-light leading-[1.05]">
                {a.title}
              </h2>
            </Reveal>
          </div>
          <div className="col-span-12 md:col-span-6 md:col-start-7">
            <Reveal delay={100}>
              <p className="text-lg md:text-xl leading-relaxed text-[#D6D2C8]">
                {a.intro}
              </p>
            </Reveal>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#2a2a2a]">
          {a.points.map((p, i) => (
            <Reveal key={p.title} delay={i * 80}>
              <div
                data-testid={`ai-point-${i}`}
                className="bg-ink p-8 md:p-12 h-full group hover:bg-[#222] transition-colors duration-500"
              >
                <div className="flex items-center justify-between mb-6">
                  <Sparkle size={22} weight="thin" className="text-[#A89986]" />
                  <span className="font-mono text-xs text-[#8C7A6B]">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="font-serif text-2xl md:text-3xl mb-4 text-bone">
                  {p.title}
                </h3>
                <p className="text-[#B9B4A8] leading-relaxed">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
