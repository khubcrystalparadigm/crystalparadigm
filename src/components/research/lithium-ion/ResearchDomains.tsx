"use client";

import { motion } from "framer-motion";
import { liIonResearchData } from "@/data/liIonResearchData";
import { cn } from "@/lib/utils";


export function ResearchDomains() {
  const { domains } = liIonResearchData;
  const domain = domains[0]; // Assuming there is only one domain now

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

        <div className="flex justify-center items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-2xl bg-white border border-border p-6 sm:p-8 rounded-3xl shadow-sm"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-heading font-bold text-xl sm:text-2xl text-slate-800">
                {domain.title}
              </h3>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 text-slate-600">
                {domain.status}
              </span>
            </div>

            {(domain as any).image && (
              <div
                className="mb-6 rounded-xl overflow-hidden shadow-sm border border-slate-200 flex-shrink-0 relative w-full flex items-center justify-center"
                style={(domain as any).imageBg ? { backgroundColor: (domain as any).imageBg } : {}}
              >
                <img
                  src={(domain as any).image}
                  alt={domain.title}
                  className="w-full h-auto object-contain hover:scale-[1.02] transition-transform duration-500"
                />
              </div>
            )}

            <div className="space-y-6">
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
        </div>
      </div>
    </section>
  );
}
