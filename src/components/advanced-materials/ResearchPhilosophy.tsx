"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { Brain, ShieldCheck, Cpu, Flame, Users } from "lucide-react";

export function ResearchPhilosophy() {
  const tenets = [
    {
      icon: Brain,
      title: "AI-First Discovery",
      desc: "Deploy neural network surrogates to filter composition databases, accelerating search speed by several orders of magnitude."
    },
    {
      icon: ShieldCheck,
      title: "Scientific Validation",
      desc: "Strict verification parameters utilizing first-principles DFT and CALPHAD solid-solution phase diagram computations."
    },
    {
      icon: Cpu,
      title: "Simulation Before Experimentation",
      desc: "High-fidelity finite element modeling to solve complex multiphysics stressors across thousands of operational cycles before moving to synthesis."
    },
    {
      icon: Users,
      title: "Engineering Collaboration",
      desc: "Working with emerging innovators and advanced engineering programs to validate material properties against real-world extreme environments."
    },
    {
      icon: Flame,
      title: "Computational Acceleration",
      desc: "Harnessing GPU clusters to relaxation-screen novel structural models and accelerate the transition from computational design to advanced manufacturing."
    }
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-transparent border-t border-purple-100/50">
      {/* Background crystal lattice network watermark */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.02] select-none flex items-center justify-center">
        <svg className="w-[800px] h-[800px] animate-slow-rotate" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="0.2" strokeDasharray="1 3" />
          <polygon points="50,5 95,50 50,95 5,50" fill="none" stroke="currentColor" strokeWidth="0.3" />
          <polygon points="50,20 80,50 50,80 20,50" fill="none" stroke="currentColor" strokeWidth="0.2" />
          <line x1="50" y1="5" x2="50" y2="95" stroke="currentColor" strokeWidth="0.2" />
          <line x1="5" y1="50" x2="95" y2="50" stroke="currentColor" strokeWidth="0.2" />
        </svg>
      </div>

      <div className="container-main section-padding relative z-10">
        <div className="aero-glass rounded-[2rem] p-8 sm:p-12 lg:p-16 relative overflow-hidden border border-purple-100/50">
        {/* Section Header */}
        <Reveal className="mb-16 text-center max-w-2xl mx-auto">
          <div className="flex flex-col items-center">
            <span className="label-text mb-4 text-xs font-bold tracking-[0.2em] text-primary uppercase">
              Core Principles
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-text-primary mb-6 tracking-tight">
              Our Research Philosophy
            </h2>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed text-balance">
              How Crystal Paradigm delivers rapid discovery cycles and solves intractable materials engineering constraints without compromising on scientific accuracy.
            </p>
          </div>
        </Reveal>

        {/* Tenets Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {tenets.map((t, index) => (
            <Reveal key={index} delay={index * 0.1}>
              <motion.div
                className="aero-glass rounded-3xl p-6 sm:p-8 border border-purple-100/50 bg-gradient-to-br from-white/70 via-white/40 to-transparent flex flex-col items-start text-left h-full transition-all duration-300 hover:border-primary/30"
                whileHover={{ y: -6 }}
              >
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6">
                  <t.icon className="w-6 h-6" />
                </div>
                
                <h3 className="font-heading font-bold text-lg text-text-primary mb-3">
                  {t.title}
                </h3>
                
                <p className="text-sm text-text-secondary leading-relaxed font-medium">
                  {t.desc}
                </p>
              </motion.div>
            </Reveal>
          ))}
        </div>
        </div>
      </div>
    </section>
  );
}
