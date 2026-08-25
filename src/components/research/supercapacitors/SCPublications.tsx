"use client";

import { supercapacitorResearchData } from "@/data/supercapacitorResearchData";
import { Quote } from "lucide-react";


export function SCPublications() {
  const { publications } = supercapacitorResearchData;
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
            <div className="bg-white/80 backdrop-blur-sm border border-primary/10 rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow mb-8 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
              
              {/* Status Badge & Journal */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${
                      (featured as any).status === "Published"
                        ? "bg-emerald-100/80 text-emerald-700 border border-emerald-200/60"
                        : "bg-amber-50 text-amber-600 border border-amber-100"
                    }`}
                  >
                    {(featured as any).status || "Under Review"}
                  </span>
                  {(featured as any).impactFactor && (
                    <span className="bg-primary text-white text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded">
                      {(featured as any).impactFactor}
                    </span>
                  )}
                  <span className="text-xs font-bold tracking-wider uppercase text-primary bg-primary/10 px-2 py-0.5 rounded">
                    Journal article
                  </span>
                </div>
                {(featured as any).journal && (
                  <span className="text-xs sm:text-sm font-semibold text-slate-500">
                    {(featured as any).journal} ({featured.year})
                  </span>
                )}
              </div>
              
              <h3 className="text-xl sm:text-2xl font-heading font-bold text-slate-800 mb-2 leading-snug">
                {featured.title}
              </h3>
              
              <div className="text-xs sm:text-sm text-slate-500 mb-4 font-normal">
                <strong className="font-semibold text-slate-700">Authors: </strong>
                {(featured as any).authors || "Shilpa Choudhary, Kasarapu Venkataramana, Sreethi Balasa, Kaushik Pashupathi, S. Pramod Reddy, Akshith Ponugoti, Sandeep Kumar"}
              </div>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {featured.tags.map((tag, i) => (
                  <span key={i} className="text-[10px] font-semibold uppercase tracking-wider px-2 py-1 bg-slate-100/80 text-slate-600 rounded">
                    {tag}
                  </span>
                ))}
              </div>
              
              <div className="bg-slate-50/50 rounded-xl p-4 sm:p-5 mb-6 text-sm text-slate-600 leading-relaxed border border-slate-100/50">
                <Quote className="w-4 h-4 text-slate-300 mb-2 inline-block mr-2" />
                {featured.abstract}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
