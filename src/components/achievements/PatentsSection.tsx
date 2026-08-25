"use client";

import { useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Shield, Calendar, Globe } from "lucide-react";
import { patents } from "@/data/achievements";
import { Reveal } from "@/components/ui/Reveal";

export function PatentsSection() {
  // Handle hash scrolling on load
  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.substring(1);
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 100);
    }
  }, []);

  return (
    <section className="py-12 sm:py-16">
      <div className="glass-card rounded-[2rem] p-8 sm:p-12 border border-gray-100">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-10">
          <Reveal className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
              <Shield className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold font-heading text-gray-900 mb-1">Patents</h2>
              <p className="text-sm sm:text-base text-gray-500">Innovations protected for a sustainable future.</p>
            </div>
          </Reveal>
        </div>

        {/* Patent cards — each card has an image beside it */}
        <div className="flex flex-col gap-6">
          {patents.map((patent, idx) => (
            <Reveal key={idx} delay={0.15 + idx * 0.1}>
              <div 
                id={patent.technologyArea ? 'patent-' + patent.technologyArea.toLowerCase().replace(/[^a-z0-9]+/g, '-') : undefined}
                className="scroll-mt-32 rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow bg-white group min-h-[220px] flex flex-col justify-between"
              >

                {/* Main Card Content */}
                <motion.div
                  className="p-6 sm:p-8 flex flex-col justify-between h-full flex-grow min-h-[220px]"
                  whileHover={{ x: 2 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                >
                  <div>
                    {/* Status & Application Number */}
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-emerald-100/80 text-emerald-700 border border-emerald-200/60">
                        {patent.status}
                      </span>
                      {patent.applicationNo && (
                        <span className="text-xs font-semibold text-gray-600 bg-gray-100 px-3 py-1 rounded-full border border-gray-200">
                          Application Number: {patent.applicationNo}
                        </span>
                      )}
                    </div>

                    {/* Title */}
                    <h3 className="text-xl sm:text-2xl font-bold font-heading text-gray-900 leading-snug group-hover:text-primary transition-colors">
                      {patent.title}
                    </h3>
                  </div>

                  {/* View Details Link */}
                  <a
                    href={patent.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary-soft transition-colors text-sm pt-6 w-fit"
                  >
                    View Details
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </motion.div>

              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

