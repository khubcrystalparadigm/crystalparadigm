"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, BookOpen, ExternalLink } from "lucide-react";
import { publications } from "@/data/achievements";
import { Reveal } from "@/components/ui/Reveal";

export function PublicationsSection() {
  return (
    <section className="py-12 sm:py-16">
      <div className="glass-card rounded-[2rem] p-8 sm:p-12 border border-gray-100">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-12">
          <Reveal className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
              <BookOpen className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold font-heading text-gray-900 mb-1">Publications</h2>
              <p className="text-sm sm:text-base text-gray-500">High-impact research in leading journals.</p>
            </div>
          </Reveal>
          
          <Reveal delay={0.1}>
            <Link 
              href="/achievements/publications" 
              className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary-soft transition-colors group"
            >
              View All Publications
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {publications.map((pub, idx) => (
            <Reveal key={idx} delay={0.2 + idx * 0.1}>
              <motion.div 
                className="h-full flex flex-col p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow group"
                whileHover={{ y: -4 }}
              >
                <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold mb-6 w-fit ${
                  pub.status === 'Published' 
                    ? 'bg-green-50 text-green-600' 
                    : 'bg-amber-50 text-amber-600'
                }`}>
                  {pub.status}
                </div>
                
                <h3 className="text-lg font-bold text-gray-900 mb-4 leading-snug group-hover:text-primary transition-colors">
                  {pub.title}
                </h3>

                <div className="text-xs sm:text-sm text-gray-500 mb-6 font-medium flex-grow">
                  <div className="text-[10px] uppercase tracking-wider font-bold text-gray-400 mb-1">
                    Authors
                  </div>
                  <div className="text-gray-700 font-semibold leading-relaxed">{pub.authors}</div>
                </div>
                
                <a 
                  href={pub.link}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-soft transition-colors mt-auto pt-4 border-t border-gray-50"
                >
                  View Details
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
