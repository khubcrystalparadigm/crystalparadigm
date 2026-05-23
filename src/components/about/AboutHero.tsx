"use client";

import { motion } from "framer-motion";
import { smoothEase } from "@/lib/utils";

export function AboutHero() {
  return (
    <section className="relative min-h-[70vh] sm:min-h-[80vh] flex items-center pt-20 sm:pt-24 lg:pt-28 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px]" />
      </div>

      <div className="container-main section-padding relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 50, filter: "blur(12px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.9, ease: smoothEase }}
          >
            <h1 className="page-heading mb-4 sm:mb-6">
              About <span className="gradient-text">Crystal Paradigm</span>
            </h1>
            <p className="body-text mb-4 sm:mb-6">
              We are a research-driven organization at the intersection of artificial intelligence and materials science.
            </p>
            <p className="body-text">
              Our mission is to accelerate the discovery of next-generation energy materials through AI, high-performance computing, and experimental validation.
            </p>
          </motion.div>

          <motion.div
            className="relative flex items-center justify-center"
            initial={{ opacity: 0, x: 100, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.3, ease: smoothEase }}
          >
            <div className="relative w-full max-w-[400px] sm:max-w-[500px]">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/15 to-primary-soft/10 rounded-full blur-[60px] scale-75" />
              <motion.div
                animate={{ y: [-6, 6, -6], rotate: [-1, 1, -1] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              >
                <img
                  src="/images/hero-crystal.png"
                  alt="Crystal Structure"
                  className="w-full h-auto drop-shadow-xl"
                />
              </motion.div>
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-[140%] h-[140%] border border-primary/10 rounded-full animate-orbit" />
                <div className="absolute w-[110%] h-[110%] border border-primary/15 rounded-full animate-orbit-reverse" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
