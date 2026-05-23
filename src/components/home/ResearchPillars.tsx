"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlassCard } from "@/components/ui/GlassCard";
import { Brain, Zap, Battery, Microscope } from "lucide-react";

const pillars = [
  {
    icon: Brain,
    title: "AI & Machine Learning",
    description: "Detect non-intuitive patterns in material properties and accelerate discovery.",
    image: "/images/5_Abstract_3D_Render_of_a_Molecular.png",
  },
  {
    icon: Zap,
    title: "High-Throughput Simulation",
    description: "Screen millions of candidates with first-principles accuracy.",
    image: "/images/7_Abstract_3D_Render_of_a_Molecular.png",
  },
  {
    icon: Battery,
    title: "Battery Materials Design",
    description: "Design safer, longer-lasting, and high-energy density materials.",
    image: "/images/10_Single_blue_lithium_ion_battery_cell.png",
  },
  {
    icon: Microscope,
    title: "Experimental Validation",
    description: "Close the loop with synthesis and electrochemical testing.",
    image: "/images/2_Chinese_Academy_announced_a_breakthrough.png",
  },
];

export function ResearchPillars() {
  return (
    <section className="py-16 sm:py-20 lg:py-28">
      <div className="container-main section-padding">
        <SectionHeader
          title="Where AI Meets"
          highlight="Materials Science"
          description="Our multidisciplinary approach combines machine learning, quantum chemistry, and high-throughput computing to accelerate discovery at unprecedented scale."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <GlassCard className="h-full flex flex-col" glow>
                <div className="mb-4 sm:mb-6 relative">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br from-primary/10 to-primary-soft/10 flex items-center justify-center mb-4">
                    <pillar.icon className="w-6 h-6 sm:w-7 sm:h-7 text-primary" />
                  </div>
                  {pillar.image && (
                    <div className="absolute -top-2 -right-2 w-16 h-16 sm:w-20 sm:h-20 opacity-60">
                      <img
                        src={pillar.image}
                        alt=""
                        className="w-full h-full object-contain"
                        loading="lazy"
                      />
                    </div>
                  )}
                </div>
                <h3 className="text-lg sm:text-xl font-heading font-semibold mb-2 sm:mb-3">
                  {pillar.title}
                </h3>
                <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                  {pillar.description}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
