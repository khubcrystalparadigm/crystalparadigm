"use client";
// This component is a client-side component because it uses framer-motion for animations and interactivity.
import { motion } from "framer-motion";
import { stats } from "@/data/achievements";
import { Reveal } from "@/components/ui/Reveal";

/* Clean, crisp number animation without layout glitches */
function StatNumber({ value, delay }: { value: string; delay: number }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: -16, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.6,
        delay: delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-primary leading-none"
    >
      {value}
    </motion.span>
  );
}

export function AchievementsHero() {
  return (
    <div className="pt-32 sm:pt-40 pb-12 sm:pb-16 lg:pb-24">
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center justify-between">
        {/* Left: Text */}
        <div className="lg:w-1/3 text-left">
          <Reveal delay={0.1}>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading text-slate-900 tracking-tight leading-tight mb-6">
              Our Achievements
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="text-base sm:text-lg text-slate-500 leading-relaxed max-w-md font-normal">
              Recognizing our progress and impact in advancing AI-driven materials science.
            </p>
          </Reveal>
        </div>

        {/* Right: Always 3 Cards in one single row */}
        <div className="lg:w-2/3 grid grid-cols-3 gap-3 sm:gap-5 w-full">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label + index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-7 border border-indigo-50 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-all duration-300 group relative overflow-hidden"
              >
                {/* Icon Badge */}
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-indigo-50/80 flex items-center justify-center text-primary mb-3 sm:mb-5 group-hover:scale-105 transition-transform duration-300 shadow-xs">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2]" />
                </div>

                {/* Number with smooth spring reveal & optional Badge */}
                <div className="flex items-center justify-center gap-1.5 sm:gap-2 mb-2 sm:mb-3">
                  <StatNumber value={stat.value} delay={0.2 + index * 0.15} />
                  {stat.badge && (
                    <span className="bg-primary text-white text-[10px] sm:text-[11px] font-bold px-2 sm:px-2.5 py-0.5 rounded-md shadow-xs">
                      {stat.badge}
                    </span>
                  )}
                </div>

                {/* Labels */}
                <div className="text-xs sm:text-sm font-bold text-slate-900 mb-0.5 line-clamp-1">
                  {stat.label}
                </div>
                {stat.subtext && (
                  <div className="text-[10px] sm:text-xs text-slate-400 font-medium line-clamp-1">
                    {stat.subtext}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
