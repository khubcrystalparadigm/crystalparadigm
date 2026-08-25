"use client";

import { motion } from "framer-motion";

export function TeamGrid() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-background-soft">
      <div className="container-main section-padding">
        {/* Large Team Group Photo */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-card bg-white border border-border p-3 sm:p-4 hover:border-primary/30 transition-all duration-300 shadow-card hover:shadow-card-hover"
        >
          <div className="relative w-full overflow-hidden rounded-xl bg-background-soft">
            <motion.img
              src="/images/team_group.png"
              alt="Crystal Paradigm Research Team"
              className="w-full h-auto object-cover object-center"
              whileHover={{ scale: 1.015 }}
              transition={{ duration: 0.6 }}
              loading="lazy"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
