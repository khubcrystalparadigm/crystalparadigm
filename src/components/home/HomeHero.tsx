"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { smoothEase } from "@/lib/utils";

const HEADING_LINE_1 = ["AI", "DRIVEN"];
const HEADING_LINE_2 = ["MATERIAL", "DISCOVERY"];

const SUBTITLE_SEGMENTS = [
  { text: "A ", highlight: false },
  { text: "physics-informed AI framework", highlight: true },
  { text: " for reliable ", highlight: false },
  { text: "screening, discovery and optimization", highlight: true },
  { text: " of next-generation materials.", highlight: false },
];

export function HomeHero() {
  const heroRef = useRef<HTMLDivElement>(null);

  const headingCharCount =
    HEADING_LINE_1.join(" ").length + 1 + HEADING_LINE_2.join(" ").length;
  const subtitleDelay = headingCharCount * 0.035 + 0.15;

  return (
    <section
      ref={heroRef}
      className="relative min-h-[100dvh] flex items-center overflow-hidden pt-4 sm:pt-6 lg:pt-8"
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
            <h1
              className="hero-heading mb-4 sm:mb-6 flex flex-col items-center gap-4"
              aria-label="AI DRIVEN MATERIAL DISCOVERY"
            >
              <span className="flex items-baseline gap-[0.22em]">
                {HEADING_LINE_1.map((word, wi) => {
                  const charOffset =
                    HEADING_LINE_1.slice(0, wi).join(" ").length + (wi > 0 ? 1 : 0);
                  return (
                    <span key={wi} className="inline-flex overflow-hidden">
                      {word.split("").map((char, ci) => {
                        const globalIdx = charOffset + ci;
                        return (
                          <span key={ci} className="inline-block overflow-hidden">
                            <motion.span
                              className="inline-block"
                              initial={{ y: 60, opacity: 0 }}
                              animate={{ y: 0, opacity: 1 }}
                              transition={{
                                duration: 0.35,
                                delay: globalIdx * 0.035,
                                ease: [0.175, 0.885, 0.32, 1.1],
                              }}
                            >
                              {char}
                            </motion.span>
                          </span>
                        );
                      })}
                    </span>
                  );
                })}
              </span>

              <span className="flex items-baseline gap-[0.22em]">
                {HEADING_LINE_2.map((word, wi) => {
                  const line1Len = HEADING_LINE_1.join(" ").length + 1;
                  const charOffset =
                    line1Len +
                    HEADING_LINE_2.slice(0, wi).join(" ").length +
                    (wi > 0 ? 1 : 0);
                  return (
                    <span key={wi} className="inline-flex overflow-hidden">
                      {word.split("").map((char, ci) => {
                        const globalIdx = charOffset + ci;
                        return (
                          <span key={ci} className="inline-block overflow-hidden">
                            <motion.span
                              className="inline-block gradient-text"
                              initial={{ y: 60, opacity: 0 }}
                              animate={{ y: 0, opacity: 1 }}
                              transition={{
                                duration: 0.35,
                                delay: globalIdx * 0.035,
                                ease: [0.175, 0.885, 0.32, 1.1],
                              }}
                            >
                              {char}
                            </motion.span>
                          </span>
                        );
                      })}
                    </span>
                  );
                })}
              </span>
            </h1>

            <motion.p
              className="body-text mb-6 sm:mb-8 max-w-2xl text-balance text-base sm:text-lg leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: subtitleDelay, ease: smoothEase }}
            >
              {SUBTITLE_SEGMENTS.map((segment, index) => (
                <motion.span
                  key={index}
                  className={segment.highlight ? "gradient-text-shimmer font-medium" : ""}
                  initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{
                    duration: 0.6,
                    delay: subtitleDelay + index * 0.12,
                    ease: smoothEase,
                  }}
                >
                  {segment.text}
                </motion.span>
              ))}
            </motion.p>

            <motion.div
              className="flex flex-wrap justify-center gap-3 sm:gap-4"
              initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, delay: subtitleDelay + 0.55, ease: smoothEase }}
            >
              <Button href="/research" variant="primary">
                Explore Research
              </Button>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
