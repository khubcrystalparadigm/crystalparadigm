"use client";

import { motion } from "framer-motion";
import { solidStateResearchData } from "@/data/solidStateResearchData";

export function SSMaterialArchitecture() {
  const { domains } = solidStateResearchData;

  return (
    <section id="domains" className="py-12 sm:py-16 relative z-10 bg-slate-50/50 border-y border-slate-200/30 scroll-mt-24">
      <div className="container-main section-padding">
        <div className="mb-10 text-center">
          <span className="label-text mb-3 text-xs sm:text-sm font-bold tracking-[0.2em] text-primary">
            RESEARCH DOMAINS
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-slate-800 mb-3">
            Active Research Areas
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          {domains.map((domain, idx) => {
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white border border-border p-6 sm:p-8 rounded-3xl shadow-sm flex flex-col h-full hover:shadow-md transition-shadow duration-300"
              >
                <div className="flex items-start justify-between mb-6 min-h-[56px]">
                  <div className="flex flex-col">
                    <h3 className="font-heading font-bold text-xl sm:text-2xl text-slate-800 leading-snug">
                      {domain.title}
                    </h3>
                    {(domain as any).subtitle && (
                      <span className="text-sm sm:text-base font-semibold text-slate-800 mt-1 tracking-wide">
                        {domain.subtitle}
                      </span>
                    )}
                  </div>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 text-slate-600 flex-shrink-0 ml-3">
                    {domain.status}
                  </span>
                </div>

                <div
                  className={`mb-6 rounded-xl overflow-hidden shadow-sm border border-slate-200 flex-shrink-0 h-64 sm:h-72 relative flex items-center justify-center ${
                    (domain as any).image?.includes("llzo") ? "p-0" : "p-2"
                  }`}
                  style={(domain as any).imageBg ? { backgroundColor: (domain as any).imageBg } : { backgroundColor: "#ebebeb" }}
                >
                  {(domain as any).image ? (
                    <img
                      src={(domain as any).image}
                      alt={domain.title}
                      className={`transition-transform duration-500 ${
                        (domain as any).image?.includes("llzo")
                          ? "w-full h-full object-cover hover:scale-105"
                          : "w-full h-full object-contain hover:scale-105"
                      }`}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-slate-100 rounded-lg">
                      <span className="text-slate-400 text-sm font-medium">Image Placeholder</span>
                    </div>
                  )}
                </div>

                <div className="space-y-6 flex-grow">
                  <div>
                    <h4 className="text-xs text-text-muted font-bold uppercase tracking-wider mb-2">Objective</h4>
                    <p className="text-sm sm:text-base text-text-secondary leading-relaxed text-justify">
                      {domain.objective}
                    </p>
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-2">
                      {domain.aiMethods.map((method, i) => (
                        <span key={i} className="text-xs font-medium px-3 py-1 bg-primary/5 text-primary border border-primary/20 rounded-full">
                          {method}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-6 pt-6 border-t border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Status:</span>
                    <span className="text-xs font-semibold px-3 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full">
                      Ongoing
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
