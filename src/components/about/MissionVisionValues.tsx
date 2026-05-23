"use client";

import { motion } from "framer-motion";
import { missionVisionValues } from "@/data/about";
import { Target, Eye, Heart } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  target: <Target className="w-8 h-8 sm:w-10 sm:h-10 text-primary" />,
  eye: <Eye className="w-8 h-8 sm:w-10 sm:h-10 text-primary" />,
  heart: <Heart className="w-8 h-8 sm:w-10 sm:h-10 text-primary" />,
};

export function MissionVisionValues() {
  return (
    <section className="py-16 sm:py-24 lg:py-32 bg-background-soft">
      <div className="container-main section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {missionVisionValues.map((item, index) => (
            <motion.div
              key={item.title}
              className="relative p-8 sm:p-12 lg:p-14 rounded-card bg-white border border-border hover:border-primary/45 hover:shadow-card-hover hover:-translate-y-2.5 transition-all duration-300 flex flex-col justify-start"
              initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 sm:mb-8 flex-shrink-0">
                {iconMap[item.icon]}
              </div>
              <h3 className="text-2xl sm:text-3xl font-heading font-bold mb-4 sm:mb-6 text-text-primary">
                {item.title}
              </h3>
              <p className="text-base sm:text-lg text-text-secondary leading-relaxed font-normal">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
