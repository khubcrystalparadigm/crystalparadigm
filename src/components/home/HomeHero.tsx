"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { smoothEase } from "@/lib/utils";

export function HomeHero() {
  const heroRef = useRef<HTMLDivElement>(null);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[100dvh] flex items-center overflow-hidden pt-20 sm:pt-24 lg:pt-28"
    >
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 left-1/3 w-[400px] h-[400px] bg-primary-soft/5 rounded-full blur-[100px]" />
      </div>

      <div className="container-main section-padding relative z-10">
        <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto">
          {/* Main Content */}
          <motion.div
            className="w-full flex flex-col items-center"
          >
            <motion.p
              className="label-text mb-4 sm:mb-6"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: smoothEase }}
            >
              AI + MATERIALS SCIENCE
            </motion.p>

            <h1 className="hero-heading mb-4 sm:mb-6 flex flex-wrap justify-center gap-x-3 gap-y-1">
              {["AI-Driven", "Materials", "for", "the", "Energy", "Future"].map((word, i) => (
                <motion.span
                  key={i}
                  className={word === "Energy" || word === "Future" ? "gradient-text" : ""}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.15, ease: smoothEase }}
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <motion.p
              className="body-text mb-6 sm:mb-8 max-w-lg"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 6 * 0.15 + 0.1, ease: smoothEase }}
            >
              We use artificial intelligence and first-principles modeling to design
              advanced materials for next-generation batteries.
            </motion.p>

            <motion.div
              className="flex flex-wrap justify-center gap-3 sm:gap-4"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5, ease: smoothEase }}
            >
              <Button href="/research" variant="primary">
                Explore Research
              </Button>
              <Button href="/projects" variant="secondary" external>
                View Projects
              </Button>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
