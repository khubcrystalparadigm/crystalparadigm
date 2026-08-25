"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { advancedMaterialsData } from "@/data/advancedMaterialsData";
import { TurbineEngine } from "./TurbineEngine";

export function AeroHero() {
  const { title, subtitle, description } = advancedMaterialsData.hero;

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative flex items-center pt-4 sm:pt-8 lg:pt-12 pb-12 overflow-hidden bg-transparent">
      {/* Background radial soft lights */}
      <div className="absolute top-[10%] left-[5%] w-[450px] h-[450px] rounded-full bg-primary-soft/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[5%] w-[450px] h-[450px] rounded-full bg-[#2dd4bf]/5 blur-[120px] pointer-events-none" />

      <div className="container-main section-padding relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Left Column: Title & Actions */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <motion.h1
              initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-heading font-bold text-text-primary tracking-tight leading-[1.1] mb-4 text-balance"
            >
              {title}
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 25, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="text-lg sm:text-xl lg:text-2xl font-heading font-semibold text-primary-soft mb-6 leading-relaxed"
            >
              {subtitle}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-sm sm:text-base lg:text-lg text-text-secondary leading-relaxed mb-8 max-w-2xl text-balance"
            >
              {description}
            </motion.p>


          </div>

          {/* Right Column: Premium Blueprint Graphic */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, filter: "blur(8px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 1, delay: 0.2 }}
              className="w-full max-w-[500px] aspect-square relative flex items-center justify-center p-4 select-none"
            >
              <img
                src="/images/aero-hero-layered.png"
                alt="AI Layered Aerospace Material Architecture"
                className="w-full h-full object-contain drop-shadow-[0_20px_30px_rgba(123,97,255,0.15)]"
              />
            </motion.div>
          </div>

        </div>
      </div>

      {/* Scroll Down Hint */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:block">
        <motion.button
          onClick={() => handleScrollTo("overview")}
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="p-2 rounded-full border border-border bg-white/40 backdrop-blur-sm text-text-muted hover:text-primary hover:border-primary/30 transition-all shadow-sm"
        >
          <ArrowDown className="w-4 h-4" />
        </motion.button>
      </div>
    </section>
  );
}
