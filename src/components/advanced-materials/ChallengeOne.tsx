"use client";

import { Reveal } from "@/components/ui/Reveal";


export function ChallengeOne() {
  const bladeLayers = [
    {
      id: "tbc",
      name: "Thermal Barrier Coating (TBC)",
      composition: "Lanthanum Zirconate (LZO) Ceramic",
      thickness: "Layers 9-11 (Outer)",
      desc: "Protects the metal substrate from the 1400°C combustion gas stream.",
      color: "bg-purple-100/80 border-purple-300/60",
    },
    {
      id: "fgm",
      name: "Functionally Graded Interface",
      composition: "Graded Metal-Ceramic Transition",
      thickness: "Layers 2-8 (Transition)",
      desc: "AI-optimized gradient profile that transitions smoothly from metal to ceramic.",
      color: "bg-indigo-50/80 border-indigo-200/60",
    },
    {
      id: "core",
      name: "Refractory Alloy Core",
      composition: "9-Element Refractory High Entropy Alloy",
      thickness: "Layer 1 (Substrate)",
      desc: "Mo-Nb-Ta-W-Cr-V-Ti-Zr-Hf base RHEA that provides high mechanical strength.",
      color: "bg-slate-100/90 border-slate-300/60",
    }
  ];

  return (
    <Reveal className="h-full">
      <div className="bg-white border border-gray-100 rounded-[2rem] p-6 sm:p-8 flex flex-col gap-6 shadow-sm h-full">
        {/* Header */}
        <div className="flex justify-between items-center">
          <h3 className="text-xl sm:text-2xl font-bold font-heading text-gray-900">
            Thermal Protection
          </h3>
          <span className="px-4 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-semibold">
            Active
          </span>
        </div>

        {/* Graphic Block */}
        <div className="w-full bg-slate-50/50 rounded-2xl overflow-hidden border border-purple-100/50 relative h-[350px]">
          <img
            src="/images/ai-turbine-blade.png"
            alt="Thermal Protection"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>



        {/* Objective */}
        <div className="space-y-2 mt-2">
          <h4 className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Objective</h4>
          <p className="text-gray-600 text-sm leading-relaxed">
            Design functionally graded materials that prevent delamination and survive extreme environments, capable of operating at High Temperatures.
          </p>
        </div>

        {/* AI Methods Badges (without title) */}
        <div className="flex flex-wrap gap-2 mt-2">
          <span className="px-3 py-1.5 bg-purple-50 text-purple-600 border border-purple-200 rounded-full text-xs font-medium">High Temperatures Shielding</span>
          <span className="px-3 py-1.5 bg-purple-50 text-purple-600 border border-purple-200 rounded-full text-xs font-medium">Gradient Profiles</span>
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
