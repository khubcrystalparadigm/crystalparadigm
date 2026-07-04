"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, Shield } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const stats = [
  { value: "3", label: "Publications", subtext: "Under Review", icon: BookOpen },
  { value: "1", label: "Patents", subtext: "Filed", icon: Shield },
];

export function AchievementsGlance() {
  return (
    <section className="pb-16 sm:pb-20 lg:pb-28">
      <div className="container-main section-padding">
        <Reveal>
          <div className="glass-card rounded-[2rem] p-8 sm:p-12 border border-gray-100 shadow-sm bg-gradient-to-r from-gray-50/50 via-white/50 to-gray-50/50">
            <div className="flex flex-col lg:flex-row gap-12 items-center justify-between">
              
              {/* Left Column: Info */}
              <div className="lg:w-1/3 text-left">
                <h2 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-4">
                  Achievements <br className="hidden sm:inline" /> at a Glance
                </h2>
                <p className="text-sm sm:text-base text-gray-500 mb-8 max-w-sm leading-relaxed">
                  Pushing the boundaries of AI-driven materials research.
                </p>
                <Link 
                  href="/achievements" 
                  className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary-soft transition-colors group text-sm"
                >
                  View All Achievements
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              {/* Right Column: Stats Grid */}
              <div className="lg:w-2/3 grid grid-cols-2 sm:grid-cols-2 gap-4 w-full">
                {stats.map((stat, idx) => (
                  <div key={idx} className="bg-white rounded-2xl p-6 border border-gray-100 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-shadow group">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform duration-300">
                      <stat.icon className="w-6 h-6" />
                    </div>
                    <div className="text-3xl font-bold font-heading text-primary mb-1">{stat.value}</div>
                    <div className="text-sm font-bold text-gray-900 mb-1">{stat.label}</div>
                    <div className="text-xs text-gray-500">{stat.subtext}</div>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
