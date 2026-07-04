"use client";

import { motion } from "framer-motion";
import { stats } from "@/data/achievements";
import { CountUpNumber } from "@/components/ui/CountUpNumber";
import { Reveal } from "@/components/ui/Reveal";

export function AchievementsHero() {
  return (
    <div className="pt-32 sm:pt-40 pb-12 sm:pb-16 lg:pb-24">
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
        {/* Left: Text */}
        <div className="lg:w-1/3">
          <Reveal delay={0.1}>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading text-gray-900 tracking-tight leading-tight mb-6">
              Our Achievements
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="text-lg text-gray-600 leading-relaxed max-w-md">
              Recognizing our progress and impact in advancing AI-driven materials science.
            </p>
          </Reveal>
        </div>

        {/* Right: Stat Cards */}
        <div className="lg:w-2/3 grid grid-cols-2 md:grid-cols-2 gap-4 sm:gap-6 w-full">
          {stats.map((stat, index) => (
            <Reveal
              key={stat.label}
              delay={0.3 + index * 0.1}
              className="glass-card p-6 rounded-2xl flex flex-col items-center justify-center text-center group hover:shadow-lg transition-all duration-300 border border-gray-100"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform duration-300">
                <stat.icon className="w-6 h-6" />
              </div>
              
              <CountUpNumber 
                end={stat.value} 
                suffix={stat.suffix} 
                label={stat.label} 
                className="mb-1"
              />
              
              <div className="text-xs text-gray-500">{stat.subtext}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
