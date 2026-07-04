"use client";

import { motion } from "framer-motion";
import { ArrowRight, Presentation, Trophy, Newspaper } from "lucide-react";
import { highlights } from "@/data/achievements";
import { Reveal } from "@/components/ui/Reveal";

export function HighlightsSection() {
  return (
    <section className="py-12 sm:py-16">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {/* Talks Column */}
        <Reveal delay={0.1} className="glass-card rounded-[2rem] p-8 border border-gray-100 flex flex-col">
          <div className="flex flex-col mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <Presentation className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold font-heading text-gray-900">Talks & Presentations</h3>
            </div>
            <p className="text-sm text-gray-500 mb-4 pl-13">Sharing knowledge worldwide.</p>
            <a href="#" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-soft transition-colors group pl-13">
              View All Talks
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
          <div className="space-y-6 flex-grow">
            {highlights.talks.map((item, idx) => (
              <div key={idx} className="flex gap-4 group">
                <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-gray-400 group-hover:text-primary group-hover:bg-primary/5 transition-colors flex-shrink-0">
                  <Presentation className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900 group-hover:text-primary transition-colors">{item.title}</h4>
                  <p className="text-xs text-gray-500 mt-1">{item.event}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Awards Column */}
        <Reveal delay={0.2} className="glass-card rounded-[2rem] p-8 border border-gray-100 flex flex-col">
          <div className="flex flex-col mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <Trophy className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold font-heading text-gray-900">Awards & Recognition</h3>
            </div>
            <p className="text-sm text-gray-500 mb-4 pl-13">Honors that motivate our journey.</p>
            <a href="#" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-soft transition-colors group pl-13">
              View All Awards
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
          <div className="space-y-6 flex-grow">
            {highlights.awards.map((item, idx) => (
              <div key={idx} className="flex gap-4 group">
                <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center text-amber-500 group-hover:scale-110 transition-transform flex-shrink-0">
                  <Trophy className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900 group-hover:text-primary transition-colors">{item.title}</h4>
                  <p className="text-xs text-gray-500 mt-1">{item.event}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Media Column */}
        <Reveal delay={0.3} className="glass-card rounded-[2rem] p-8 border border-gray-100 flex flex-col">
          <div className="flex flex-col mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <Newspaper className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold font-heading text-gray-900">Media & Features</h3>
            </div>
            <p className="text-sm text-gray-500 mb-4 pl-13">In the news.</p>
            <a href="#" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-soft transition-colors group pl-13">
              View All Media
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
          <div className="space-y-6 flex-grow">
            {highlights.media.map((item, idx) => (
              <div key={idx} className="flex gap-4 group">
                <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-gray-400 group-hover:text-primary group-hover:bg-primary/5 transition-colors flex-shrink-0">
                  <Newspaper className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900 group-hover:text-primary transition-colors">{item.title}</h4>
                  <p className="text-xs text-gray-500 mt-1">{item.event}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
