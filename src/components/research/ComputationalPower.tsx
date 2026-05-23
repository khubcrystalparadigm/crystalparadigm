"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { computationalFeatures } from "@/data/research";
import { Check } from "lucide-react";

export function ComputationalPower() {
  return (
    <section className="py-16 sm:py-20 lg:py-28">
      <div className="container-main section-padding">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 items-center">
          {/* Left Content */}
          <Reveal>
            <div>
              <h2 className="section-heading mb-4 sm:mb-6">
                Computational Power
              </h2>
              <p className="body-text mb-6 sm:mb-8">
                Leveraging state-of-the-art HPC resources to run large-scale simulations.
              </p>
              <ul className="space-y-3 sm:space-y-4">
                {computationalFeatures.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-sm sm:text-base text-text-secondary">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Right Visual */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative w-full max-w-[500px] mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-primary-soft/5 rounded-3xl blur-[60px]" />
              <motion.div
                animate={{ y: [-6, 6, -6] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              >
                <img
                  src="/images/6_High_Performance_Computing_HPC_Cyber.png"
                  alt="HPC Computing"
                  className="w-full h-auto rounded-2xl"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
