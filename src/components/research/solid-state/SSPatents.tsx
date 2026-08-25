"use client";

import { solidStateResearchData } from "@/data/solidStateResearchData";
import { Quote } from "lucide-react";

type PatentEntry = {
  title: string;
  status: string;
  year: number;
  tags: string[];
  abstract: string;
  patentNumber?: string;
};

export function SSPatents() {
  const patentData = (solidStateResearchData as unknown as { patents?: PatentEntry[] });
  const patents = patentData.patents;
  const featured = patents?.[0];

  if (!featured) return null;

  return (
    <section id="patents" className="py-16 sm:py-20 relative z-10 bg-transparent">
      <div className="container-main section-padding">
        <div className="bg-white/60 backdrop-blur-md border border-white/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-[2rem] p-8 sm:p-12 lg:p-16 relative overflow-hidden">
          {/* Subtle decorative glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-[60px] pointer-events-none" />
          
          <div className="mb-10 text-center relative z-10">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-slate-800">
              Patents
            </h2>
          </div>

          <div className="max-w-4xl mx-auto relative z-10">
            {/* Featured Patent */}
            <div className="bg-white/80 backdrop-blur-sm border border-emerald-100/50 rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500" />
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="text-xs font-bold tracking-wider uppercase text-emerald-600 bg-emerald-50 px-2 py-1 rounded">Featured Patent</span>
                <span className="text-xs font-semibold text-slate-500">{featured.year}</span>
                <span className="text-xs font-medium text-slate-400">&bull;</span>
                <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-100 px-2 py-1 rounded">{featured.status}</span>
              </div>
              
              <h3 className="text-xl sm:text-2xl font-heading font-bold text-slate-800 mb-3 leading-snug">
                {featured.title}
              </h3>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {featured.tags.map((tag: string, i: number) => (
                  <span key={i} className="text-[10px] font-semibold uppercase tracking-wider px-2 py-1 bg-slate-100/80 text-slate-600 rounded">
                    {tag}
                  </span>
                ))}
              </div>
              
              <div className="bg-slate-50/50 rounded-xl p-4 sm:p-5 text-sm text-slate-600 leading-relaxed border border-slate-100/50">
                <Quote className="w-4 h-4 text-emerald-300 mb-2 inline-block mr-2" />
                {featured.abstract}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
