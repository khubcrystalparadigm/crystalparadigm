"use client";

const KEY_REQUIREMENTS = [
  "High Visible & NIR Transparency",
  "Low Sheet & Contact Resistance",
  "Low-Temp Processability (< 150°C)",
  "Interface Compatibility",
  "Indium-Free & Fluorine-Free",
];

const KEYWORDS = [
  "ML-Guided Discovery",
  "Doped SnO₂ & ZTO",
  "Tandem Photovoltaics",
  "Interface Engineering",
];

export function SolarCellsResearchSection() {
  return (
    <section className="pt-14 sm:pt-20 lg:pt-24 pb-12 sm:pb-16 lg:pb-20 relative z-10">
      <div className="container-main section-padding">
        {/* Section Heading + Purple-Themed Active Indicator */}
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="label-text text-xs sm:text-sm font-bold tracking-[0.2em] text-primary">
            RESEARCH IN SOLAR MATERIALS
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 border border-primary/20 px-3 py-1 text-xs font-semibold text-primary">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            Active
          </span>
          <span className="text-xs sm:text-sm text-slate-500 font-medium">
            Ongoing Research Track
          </span>
        </div>

        {/* Subsection Title */}
        <div className="mb-8 sm:mb-10 max-w-5xl">
          <h2 className="text-2xl sm:text-3xl lg:text-[2rem] font-heading font-bold text-slate-800 leading-snug">
            Machine-Learning-Guided Discovery of Fluorine-Free &amp; Indium-Free TCOs for TOPCon–Perovskite Tandem Solar Cells
          </h2>
        </div>

        {/* Complete Workflow Diagram (clear, slightly larger inside container, crisp shadow, no hover/float effects) */}
        <div className="w-full rounded-2xl bg-white border border-slate-200/80 shadow-lg shadow-slate-900/5 p-1.5 sm:p-2.5 lg:p-3 mb-10 sm:mb-12 overflow-hidden">
          <img
            src="/images/solar-cells-workflow.png"
            alt="AI-Accelerated Discovery & Material Targets and TOPCon-Perovskite Tandem Device Integration"
            className="w-full h-auto object-contain block rounded-xl"
            decoding="sync"
          />
        </div>

        {/* Objective & Key Requirements */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-10">
          <div className="lg:col-span-6">
            <h3 className="text-lg sm:text-xl font-heading font-semibold text-slate-800 mb-3">
              Objective
            </h3>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed font-normal">
              Develop and optimize fluorine-free, indium-free TCO alternatives (doped SnO2 and ZTO) using machine learning to replace ITO/FTO in TOPCon–perovskite tandem architectures, achieving high visible/NIR transparency, low sheet &amp; contact resistance and low-temperature processability.
            </p>
          </div>

          <div className="lg:col-span-6">
            <h3 className="text-lg sm:text-xl font-heading font-semibold text-slate-800 mb-3">
              Key Requirements
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {KEY_REQUIREMENTS.map((req) => (
                <span
                  key={req}
                  className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-slate-700 shadow-xs"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-primary/70 shrink-0" />
                  {req}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Keywords at the very end */}
        <div className="pt-6 border-t border-slate-200/80 flex flex-wrap items-center gap-2.5">
          <span className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-500 mr-1">
            Keywords:
          </span>
          {KEYWORDS.map((keyword) => (
            <span
              key={keyword}
              className="rounded-full bg-primary/10 border border-primary/20 px-3.5 py-1 text-xs sm:text-sm font-medium text-primary"
            >
              {keyword}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
