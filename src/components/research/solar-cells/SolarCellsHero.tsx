"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export function SolarCellsHero() {
  return (
    <section id="overview" className="pt-28 sm:pt-32 pb-16 sm:pb-20 relative z-10 scroll-mt-24">
      <div className="container-main section-padding">
        {/* Back Button */}
        <div className="mb-4">
          <Link
            href="/research"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-primary transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Back to Research
          </Link>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Column: Hero Copy (plain, without Research Project block) */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <span className="label-text mb-3 text-xs sm:text-sm font-bold tracking-[0.2em] text-primary">
              SOLAR CELLS
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] xl:text-5xl font-heading font-extrabold text-slate-800 leading-tight mb-6">
              ML-Guided Discovery of Fluorine- &amp; Indium-Free TCOs
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-text-secondary leading-relaxed">
              Accelerating TOPCon–perovskite tandem solar cells by using machine learning to discover sustainable, low-temperature doped SnO&#8322; and ZTO transparent conducting oxides.
            </p>
          </div>

          {/* Right Column: Hero Graphic with float + hover animations */}
          <div className="lg:col-span-6 flex justify-center items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              whileHover={{ y: -6, scale: 1.015 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="group relative w-full max-w-[560px] rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl border border-slate-200/60 hover:border-primary/30 bg-white/80 backdrop-blur-sm transition-all duration-300 animate-float"
            >
              <motion.img
                src="/images/solar-cells-hero.png"
                alt="ML-Guided Discovery of Fluorine- and Indium-Free TCOs for TOPCon-perovskite tandem solar cells"
                className="w-full h-auto object-cover"
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
