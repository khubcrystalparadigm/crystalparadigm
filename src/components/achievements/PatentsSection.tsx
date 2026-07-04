"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Shield, ArrowUpRight } from "lucide-react";
import { patents } from "@/data/achievements";
import { Reveal } from "@/components/ui/Reveal";

export function PatentsSection() {
  return (
    <section className="py-12 sm:py-16">
      <div className="glass-card rounded-[2rem] p-8 sm:p-12 border border-gray-100">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-12">
          <Reveal className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
              <Shield className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold font-heading text-gray-900 mb-1">Patents</h2>
              <p className="text-sm sm:text-base text-gray-500">Innovations protected for a sustainable future.</p>
            </div>
          </Reveal>
          
          <Reveal delay={0.1}>
            <Link 
              href="/achievements/patents" 
              className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary-soft transition-colors group"
            >
              View All Patents
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Reveal>
        </div>

        <div className="flex flex-wrap justify-center gap-6 lg:gap-8">
          {patents.map((patent, idx) => (
            <Reveal key={idx} delay={0.2 + idx * 0.1} className="w-full md:max-w-md">
              <motion.div 
                className="h-full flex flex-col p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow group text-left"
                whileHover={{ y: -4 }}
              >
                <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold mb-6 w-fit ${
                  patent.status === 'Pending' || patent.status === 'Filed'
                    ? 'bg-amber-50 text-amber-600' 
                    : 'bg-green-50 text-green-600'
                }`}>
                  {patent.status}
                </div>
                
                <h3 className="text-lg font-bold text-gray-900 mb-6 leading-snug group-hover:text-primary transition-colors flex-grow">
                  {patent.title}
                </h3>
                
                <a 
                  href={patent.link}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-soft transition-colors mt-auto pt-4 border-t border-gray-50"
                >
                  View Details
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </a>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
