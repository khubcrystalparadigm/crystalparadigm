"use client";

import { motion } from "framer-motion";
import { researchStats } from "@/data/research";
import { CountUpNumber } from "@/components/ui/CountUpNumber";
import { FlaskConical, FileText, Users, Clock } from "lucide-react";

const iconMap = [FlaskConical, FileText, Users, Clock];

export function ResearchStats() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 border-y border-border bg-background-soft/50">
      <div className="container-main section-padding">
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          {researchStats.map((stat, index) => {
            const Icon = iconMap[index];
            return (
              <div key={stat.label} className="flex items-center gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                </div>
                <CountUpNumber
                  end={stat.value}
                  suffix={stat.suffix}
                  label={stat.label}
                  className="text-left"
                />
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
