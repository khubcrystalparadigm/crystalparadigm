"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { Cpu, Atom, Battery, Database, FlaskConical } from "lucide-react";

const workflowItems = [
  { icon: Cpu, label: "AI Modeling" },
  { icon: Atom, label: "DFT Workflows" },
  { icon: Battery, label: "Battery Materials" },
  { icon: Database, label: "Crystal Data" },
  { icon: FlaskConical, label: "Lab Validation" },
];

export function ResearchWorkflow() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 border-y border-border bg-background-soft/50">
      <div className="container-main section-padding">
        <Reveal>
          <p className="text-center text-sm sm:text-base text-text-muted mb-8 sm:mb-10 max-w-2xl mx-auto">
            Designed for research-grade materials discovery workflows
          </p>
        </Reveal>

        <div className="flex flex-wrap justify-center gap-6 sm:gap-8 lg:gap-12">
          {workflowItems.map((item, index) => (
            <motion.div
              key={item.label}
              className="flex items-center gap-2 sm:gap-3 text-text-secondary"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <item.icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary/70" />
              <span className="text-sm sm:text-base font-medium">{item.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
