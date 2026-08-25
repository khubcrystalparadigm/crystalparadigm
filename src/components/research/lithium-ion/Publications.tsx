"use client";

import { liIonResearchData } from "@/data/liIonResearchData";
import { Quote } from "lucide-react";

export function Publications() {
  const { publications } = liIonResearchData;
  const featured = publications[0];

  return (
    <section id="publications" className="py-16 sm:py-20 relative z-10 bg-transparent">
      <div className="container-main section-padding">
        <div className="bg-white/60 backdrop-blur-md border border-white/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-[2rem] p-8 sm:p-12 lg:p-16 relative overflow-hidden">
          {/* Subtle decorative glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[60px] pointer-events-none" />
          
          <div className="mb-10 text-center relative z-10">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-slate-800">
              Publications
            </h2>
          </div>

          <div className="max-w-4xl mx-auto relative z-10">
            {/* Featured Publication */}
            <div className="bg-white border border-slate-100 rounded-[1.25rem] p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow mb-8 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-[6px] h-full bg-[#5B4CFF]" />
              
              <div className="flex flex-wrap items-center gap-3 mb-5 pl-2">
                <span className="text-[10px] sm:text-xs font-bold tracking-wider uppercase text-[#5B4CFF] bg-[#5B4CFF]/10 px-2.5 py-1 rounded">Journal Article</span>
                <span className="text-xs font-semibold text-slate-500">{featured.year}</span>
                <span className="text-xs font-medium text-slate-300">&bull;</span>
                <span className="text-[10px] sm:text-xs font-semibold text-amber-600 bg-amber-50 px-2.5 py-1 rounded">{(featured as any).status || "Under Review"}</span>
              </div>
              
              <h3 className="text-xl sm:text-[22px] font-heading font-bold text-[#1E293B] mb-2 leading-snug pl-2">
                {featured.title}
              </h3>
              
              <div className="text-xs sm:text-sm text-slate-500 mb-4 pl-2 font-normal">
                <strong className="font-semibold text-slate-700">Authors: </strong>
                {(featured as any).authors || "Shilpa Choudhary, Kasarapu Venkataramana, Sarde Raghava Manikanta, M.A Raza, A.Ashreta"}
              </div>
              
              <div className="flex flex-wrap gap-2 mb-6 pl-2">
                {featured.tags.map((tag, i) => (
                  <span key={i} className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider px-2 py-1 bg-slate-50 text-slate-500 rounded">
                    {tag}
                  </span>
                ))}
              </div>
              
              <div className="bg-[#F8FAFC]/50 rounded-xl p-5 text-sm sm:text-[15px] text-slate-500 leading-relaxed mx-2 mb-2">
                <Quote className="w-5 h-5 text-slate-200 mb-2 inline-block mr-2 -mt-1" />
                {featured.abstract}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
