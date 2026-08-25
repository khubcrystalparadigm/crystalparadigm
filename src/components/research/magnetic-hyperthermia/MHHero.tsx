"use client";

import { motion } from "framer-motion";
import { magneticHyperthermiaData } from "@/data/magneticHyperthermiaData";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export function MHHero() {
  const { hero } = magneticHyperthermiaData;

  return (
    <section id="overview" className="pt-4 sm:pt-8 pb-8 sm:pb-12 relative z-10 scroll-mt-24">
      <div className="container-main section-padding">
        
        {/* Back Button */}
        <div className="mb-4">
          <Link href="/research" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-primary transition-colors">
            <ChevronLeft className="w-4 h-4" />
            Back to Research
          </Link>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Hero Copy */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <span className="label-text mb-3 text-xs sm:text-sm font-bold tracking-[0.2em] text-primary">
              AI RESEARCH TEAM
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-slate-800 leading-tight mb-6">
              {hero.title}
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-text-secondary leading-relaxed mb-8">
              {hero.mission}
            </p>
          </div>

          {/* Right Column: Hero Graphic */}
          <div className="lg:col-span-6 flex justify-center items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="relative w-full max-w-[640px] rounded-3xl overflow-hidden shadow-xl border border-slate-200/60 bg-white/90 backdrop-blur-sm animate-float"
            >
              <img
                src="/images/magnetic materials page.png"
                alt="Magnetic Materials Research"
                className="w-full h-auto object-cover block hover:scale-[1.01] transition-transform duration-300"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
