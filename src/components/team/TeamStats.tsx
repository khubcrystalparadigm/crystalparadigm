"use client";

import { motion } from "framer-motion";
import { teamStats } from "@/data/team";
import { CountUpNumber } from "@/components/ui/CountUpNumber";

export function TeamStats() {
  return (
    <motion.div
      className="grid grid-cols-3 gap-4 sm:gap-6 lg:gap-8 p-4 sm:p-6 lg:p-8 rounded-card bg-white border border-border"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
    >
      {teamStats.map((stat) => (
        <CountUpNumber
          key={stat.label}
          end={stat.value}
          suffix={stat.suffix}
          label={stat.label}
        />
      ))}
    </motion.div>
  );
}
