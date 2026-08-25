"use client";

import { motion } from "framer-motion";
import { Mail, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { smoothEase } from "@/lib/utils";

export function HomeContactCTA() {
  return (
    <section className="pb-16 sm:pb-20 lg:pb-24 border-t border-indigo-100/60">
      <div className="container-main section-padding pt-12 sm:pt-14 lg:pt-16">
        <Reveal>
          <motion.div
            className="group relative mx-auto max-w-3xl"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: smoothEase }}
            whileHover={{ y: -6 }}
          >
            {/* Gradient border */}
            <div className="absolute -inset-[1px] rounded-[2rem] bg-gradient-to-r from-primary/40 via-primary-soft/60 to-indigo-400/40 opacity-70 blur-[1px] transition-opacity duration-500 group-hover:opacity-100" />

            <div className="relative overflow-hidden rounded-[2rem] border border-indigo-100/70 bg-gradient-to-br from-white via-indigo-50/40 to-white px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14 text-center shadow-sm transition-shadow duration-500 group-hover:shadow-lg group-hover:shadow-primary/10">
              {/* Dot grid texture */}
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.35]"
                style={{
                  backgroundImage:
                    "radial-gradient(circle, rgba(66,55,255,0.12) 1px, transparent 1px)",
                  backgroundSize: "24px 24px",
                }}
              />

              {/* Floating glow orbs */}
              <motion.div
                className="pointer-events-none absolute -top-16 left-1/2 h-44 w-44 -translate-x-1/2 rounded-full bg-primary/15 blur-[80px]"
                animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.div
                className="pointer-events-none absolute -bottom-12 -left-8 h-32 w-32 rounded-full bg-primary-soft/15 blur-[70px]"
                animate={{ x: [0, 12, 0], y: [0, -8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.div
                className="pointer-events-none absolute -bottom-8 -right-6 h-28 w-28 rounded-full bg-indigo-400/15 blur-[60px]"
                animate={{ x: [0, -10, 0], y: [0, 10, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              />

              {/* Shimmer sweep */}
              <motion.div
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent skew-x-12"
                animate={{ x: ["-120%", "220%"] }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  repeatDelay: 2.5,
                  ease: "easeInOut",
                }}
              />

              {/* Sparkle accents */}
              <motion.div
                className="pointer-events-none absolute top-8 right-10 text-primary/30"
                animate={{ opacity: [0.2, 0.7, 0.2], scale: [0.9, 1.1, 0.9], rotate: [0, 15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <Sparkles className="h-5 w-5" />
              </motion.div>
              <motion.div
                className="pointer-events-none absolute bottom-10 left-10 text-primary-soft/30"
                animate={{ opacity: [0.15, 0.55, 0.15], scale: [0.85, 1.05, 0.85], rotate: [0, -12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              >
                <Sparkles className="h-4 w-4" />
              </motion.div>

              {/* Icon */}
              <motion.div
                className="relative z-10 mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-indigo-100 bg-white text-primary shadow-sm transition-all duration-300 group-hover:border-primary/30 group-hover:shadow-md group-hover:shadow-primary/15"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, ease: smoothEase }}
                animate={{ y: [0, -4, 0] }}
                whileHover={{ scale: 1.08 }}
              >
                <motion.div
                  className="absolute inset-0 rounded-2xl bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
                <Mail className="relative h-6 w-6 stroke-[2]" />
              </motion.div>

              {/* Title */}
              <motion.h2
                className="relative z-10 mb-3 text-2xl sm:text-3xl font-heading font-bold text-slate-900"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.55, delay: 0.08, ease: smoothEase }}
              >
                Let&apos;s Build the{" "}
                <span className="gradient-text">Future Together</span>
              </motion.h2>

              <motion.p
                className="relative z-10 mx-auto mb-8 max-w-xl text-sm sm:text-base text-slate-500 leading-relaxed"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.55, delay: 0.16, ease: smoothEase }}
              >
                Have a research collaboration, partnership, idea, or any questions?<br />
                We&apos;d love to hear from you.
              </motion.p>

              <motion.div
                className="relative z-10 flex justify-center"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: 0.24, ease: smoothEase }}
              >
                <Button
                  href="/contact"
                  variant="primary"
                  className="px-8 sm:px-10 py-4 text-sm sm:text-base shadow-button-glow transition-shadow duration-300 group-hover:shadow-glow-md"
                >
                  Contact Us
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
