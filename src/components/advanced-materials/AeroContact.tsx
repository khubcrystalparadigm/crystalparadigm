"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRight, Mail } from "lucide-react";
import Link from "next/link";

export function AeroContact() {
  const headline = "Let's Build the Future of Aerospace Materials";
  const subtext = "We collaborate with leading materials synthesis groups, industry organizations, academic laboratories and emerging aerospace innovation initiatives to accelerate technology validation. Partner with Crystal Paradigm to explore advanced high-temperature alloys and functionally graded thermal barrier coatings.";

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-white border-t border-purple-100/50">
      {/* Soft background glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] bg-purple-400/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="container-main section-padding relative z-10 text-center max-w-4xl mx-auto">
        <Reveal>
          <div className="aero-glass rounded-[2rem] p-8 sm:p-12 md:p-16 border border-purple-100/50 bg-gradient-to-b from-white via-slate-50/20 to-purple-50/10 shadow-lg shadow-purple-500/5 relative overflow-hidden flex flex-col items-center">
            {/* Grid blueprint pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(90,79,243,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(90,79,243,0.02)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />

            {/* Header Icon */}
            <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/15 flex items-center justify-center text-primary mb-6 relative z-10">
              <Mail className="w-5 h-5" />
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-text-primary mb-6 tracking-tight text-balance leading-tight relative z-10">
              {headline}
            </h2>
            
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed mb-10 max-w-2xl text-balance relative z-10">
              {subtext}
            </p>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-primary-soft text-white font-semibold rounded-button text-sm sm:text-base shadow-button-glow hover:shadow-glow-md hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300 relative z-10"
            >
              Contact Team
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
