"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Sparkles } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

interface CoreMember {
  name: string;
  github: string;
  linkedin: string;
}

const coreMembers: CoreMember[] = Array.from({ length: 18 }).map(() => ({
  name: "Team Member",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
}));

export function CoreTeam() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-white via-indigo-50/10 to-white overflow-hidden">
      <div className="container-main section-padding text-center">
        
        {/* Section Tag with centered label and lines */}
        <Reveal>
          <div className="relative flex items-center justify-center mb-6">
            <div className="absolute inset-0 flex items-center" aria-hidden="true">
              <div className="w-full border-t border-indigo-100/70"></div>
            </div>
            <div className="relative flex justify-center text-[10px] uppercase tracking-widest font-bold">
              <span className="bg-white px-4 py-1.5 rounded-full border border-indigo-100 text-primary font-heading shadow-sm">
                Our Team
              </span>
            </div>
          </div>
        </Reveal>

        {/* Header Title & Subtitle */}
        <div className="max-w-2xl mx-auto mb-16 text-center">
          <Reveal delay={0.1}>
            <h2 className="text-4xl sm:text-5xl font-bold font-heading text-gray-900 tracking-tight mb-4">
              Core Team
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-sm sm:text-base text-gray-500 leading-relaxed font-medium">
              A passionate group of builders, researchers, and dreamers united by a mission to advance the future through AI and deep technology.
            </p>
          </Reveal>
        </div>

        {/* Members Grid (4x4 on Desktop) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-16">
          {coreMembers.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: (index % 4) * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="group relative bg-white border border-indigo-50/80 hover:border-primary/20 rounded-[1.5rem] p-6 flex flex-col items-center text-center shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              {/* Sparkle Decoration in top right */}
              <Sparkles className="absolute top-4 right-4 w-4 h-4 text-primary/30 group-hover:text-primary transition-colors" />

              {/* Avatar Circle Container */}
              <div className="relative w-24 h-24 rounded-full p-1 bg-gradient-to-tr from-primary/5 via-primary-glow/30 to-violet-glow/30 flex items-center justify-center mb-5">
                <div className="w-full h-full rounded-full bg-indigo-50/60 border-2 border-dashed border-primary/25 flex items-center justify-center overflow-hidden">
                  <div className="w-16 h-16 rounded-full bg-primary/5 flex items-center justify-center text-primary/20">
                    {/* Placeholder Avatar Visual */}
                    <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24">
                      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Member Details */}
              <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-1 font-heading">
                {member.name}
              </h3>
              
              {/* Divider Underline */}
              <div className="w-8 h-0.5 bg-primary/60 rounded-full mb-6 group-hover:w-16 transition-all duration-300"></div>

              {/* Social Buttons */}
              <div className="flex items-center gap-3 mt-auto">
                <a
                  href={member.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl border border-gray-100 bg-white text-gray-500 hover:text-primary hover:border-primary/20 hover:bg-primary/5 flex items-center justify-center transition-all shadow-sm"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl border border-gray-100 bg-white text-gray-500 hover:text-primary hover:border-primary/20 hover:bg-primary/5 flex items-center justify-center transition-all shadow-sm"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
