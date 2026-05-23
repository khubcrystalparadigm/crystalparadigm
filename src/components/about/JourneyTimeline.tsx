"use client";

import { motion } from "framer-motion";
import { timeline } from "@/data/about";

export function JourneyTimeline() {
  return (
    <section className="py-16 sm:py-20 lg:py-28 bg-background-soft/50">
      <div className="container-main section-padding">
        <motion.h2
          className="section-heading mb-12 sm:mb-16 lg:mb-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          Our Journey
        </motion.h2>

        <div className="relative">
          {/* Timeline line - desktop */}
          <div className="hidden md:block absolute top-6 left-0 right-0 h-0.5 bg-border">
            <motion.div
              className="h-full bg-gradient-to-r from-primary to-primary-soft"
              initial={{ width: "0%" }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-6">
            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                className="relative"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
              >
                {/* Dot */}
                <motion.div
                  className="w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-primary mb-4 sm:mb-6 relative z-10"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 + 0.3, duration: 0.4, type: "spring" }}
                />
                <div className="pl-6 sm:pl-8 md:pl-0 border-l-2 md:border-l-0 border-primary/20 md:border-0">
                  <span className="text-sm sm:text-base font-heading font-bold text-primary mb-2 block">
                    {item.year}
                  </span>
                  <h3 className="text-lg sm:text-xl font-heading font-semibold mb-2 sm:mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
