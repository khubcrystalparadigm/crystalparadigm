"use client";

import { Reveal } from "@/components/ui/Reveal";


export function ChallengeTwo() {
  return (
    <Reveal delay={0.1} className="h-full">
      <div className="bg-white border border-gray-100 rounded-[2rem] p-6 sm:p-8 flex flex-col gap-6 shadow-sm h-full">
        {/* Header */}
        <div className="flex justify-between items-center">
          <h3 className="text-xl sm:text-2xl font-bold font-heading text-gray-900">
            Stealth Architecture
          </h3>
          <span className="px-4 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-semibold">
            Active
          </span>
        </div>

        {/* Graphic Block */}
        <div className="w-full bg-slate-50/50 rounded-2xl overflow-hidden border border-purple-100/50 relative h-[350px]">
          <img
            src="/images/stealth-coating.png.png"
            alt="Multi-Layer Stealth Architecture"
            className="absolute inset-0 w-full h-full object-cover"
            onError={(e) => { e.currentTarget.src = "/images/stealth-coating.png.png" }}
          />
        </div>

        {/* Objective */}
        <div className="space-y-2 mt-2">
          <h4 className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Objective</h4>
          <p className="text-gray-600 text-sm leading-relaxed">
            Rapid discovery of advanced multi-layer materials using AI and high-fidelity electromagnetic simulations, drastically reducing R&D timelines.
          </p>
        </div>

        {/* AI Methods Badges (without title) */}
        <div className="flex flex-wrap gap-2 mt-2">
          <span className="px-3 py-1.5 bg-purple-50 text-purple-600 border border-purple-200 rounded-full text-xs font-medium">AI Discovery</span>
          <span className="px-3 py-1.5 bg-purple-50 text-purple-600 border border-purple-200 rounded-full text-xs font-medium">Digital Twins</span>
        </div>

        {/* Footer */}
        <div className="mt-auto pt-6 border-t border-gray-100 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Status:</span>
            <span className="px-3 py-1 bg-green-50 text-green-600 rounded-full text-xs font-semibold capitalize">Ongoing</span>
          </div>

        </div>
      </div>
    </Reveal>
  );
}
