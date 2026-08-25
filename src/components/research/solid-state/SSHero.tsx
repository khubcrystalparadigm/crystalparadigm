"use client";

import { motion } from "framer-motion";
import { solidStateResearchData } from "@/data/solidStateResearchData";
import Link from "next/link";
import { BookOpen, Shield, ArrowRight, ChevronLeft } from "lucide-react";

export function SSHero() {
  const { hero } = solidStateResearchData;

  return (
    <section id="overview" className="pt-28 sm:pt-32 pb-8 sm:pb-12 relative z-10 scroll-mt-24">
      <div className="container-main section-padding">
        
        {/* Back Button */}
        <div className="mb-4">
          <Link href="/research" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-primary transition-colors">
            <ChevronLeft className="w-4 h-4" />
            Back to Research
          </Link>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Column: Hero Copy */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <span className="label-text mb-3 text-xs sm:text-sm font-bold tracking-[0.2em] text-primary">
              AI RESEARCH TEAM
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-slate-800 leading-tight mb-6">
              {hero.title}
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-text-secondary leading-relaxed mb-8">
              {hero.mission}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/achievements/publications#solid-state-batteries"
                className="flex flex-col gap-2 bg-white border border-border rounded-xl px-4 py-3 shadow-sm hover:border-primary/50 hover:shadow-md transition-all group min-w-[150px]"
              >
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-full bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                    <BookOpen className="w-3.5 h-3.5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-base font-heading font-bold text-slate-800 leading-none">
                      1
                    </span>
                    <span className="text-[11px] text-text-secondary mt-0.5 font-medium">
                      Research Paper
                    </span>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary group-hover:translate-x-0.5 transition-transform pt-1 border-t border-slate-100">
                  Learn More <ArrowRight className="w-3 h-3" />
                </span>
              </Link>

              <Link
                href="/achievements#patent-ai-materials-informatics"
                className="flex flex-col gap-2 bg-white border border-border rounded-xl px-4 py-3 shadow-sm hover:border-primary/50 hover:shadow-md transition-all group min-w-[150px]"
              >
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-full bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                    <Shield className="w-3.5 h-3.5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-base font-heading font-bold text-slate-800 leading-none">
                      1
                    </span>
                    <span className="text-[11px] text-text-secondary mt-0.5 font-medium">
                      Patent Published
                    </span>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary group-hover:translate-x-0.5 transition-transform pt-1 border-t border-slate-100">
                  Learn More <ArrowRight className="w-3 h-3" />
                </span>
              </Link>
            </div>
          </div>

          {/* Right Column: Hero Graphic */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="relative w-full max-w-[500px] rounded-3xl overflow-hidden shadow-lg border border-slate-200/50 bg-white/70 backdrop-blur-sm animate-float"
            >
              <img
                src="/images/ss_hero.png"
                alt="Solid state battery research"
                className="w-full h-auto object-contain rounded-3xl block"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
