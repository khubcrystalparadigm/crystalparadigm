"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Brain, Zap, Battery, Activity, Network, HardDrive, Atom, TrendingUp } from "lucide-react";

const pillars = [
  {
    icon: Brain,
    bgIcon: Network,
    title: "AI & Machine Learning",
    description: "Use machine learning to map structure-property relationships and discover novel compounds faster.",
  },
  {
    icon: Zap,
    bgIcon: HardDrive,
    title: "High-Throughput Simulation",
    description: "Screen millions of candidates with first-principles accuracy.",
  },
  {
    icon: Battery,
    bgIcon: Atom,
    title: "Battery Materials Design",
    description: "Design safer, longer-lasting and high-energy density materials.",
  },
  {
    icon: Activity,
    bgIcon: TrendingUp,
    title: "AI Property Prediction",
    description: "Predict material behavior and electrochemical performance directly using trained models.",
  },
];

export function ResearchPillars() {
  return (
    <section className="pt-12 sm:pt-16 lg:pt-20 pb-8 sm:pb-10 lg:pb-12">
      <div className="container-main section-padding">
        <SectionHeader
          title="The Future of"
          highlight="Material Discovery"
          description="Our multidisciplinary approach combines machine learning, quantum chemistry and high-throughput computing to accelerate discovery at unprecedented scale."
          className="mb-8 sm:mb-10 lg:mb-12"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            const BgIcon = pillar.bgIcon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="group relative bg-white/80 backdrop-blur-md rounded-[24px] border border-indigo-100/60 p-7 sm:p-8 shadow-sm hover:border-primary/40 hover:shadow-md transition-all duration-200 flex flex-col justify-between overflow-hidden"
              >
                <div>
                  {/* Top icons container */}
                  <div className="flex items-center justify-between mb-8 sm:mb-10 relative">
                    {/* Primary Icon in soft purple rounded box */}
                    <div className="w-12 h-12 rounded-2xl bg-indigo-50/80 flex items-center justify-center text-primary shadow-sm">
                      <Icon className="w-6 h-6 stroke-[2.2]" />
                    </div>

                    {/* Faint watermark outline icon on top right */}
                    <div className="text-indigo-200/50">
                      <BgIcon className="w-14 h-14 stroke-[1.2]" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-heading font-bold text-slate-900 mb-3 leading-snug">
                    {pillar.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-slate-500 leading-relaxed font-normal">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
