"use client";

import { motion } from "framer-motion";
import { Linkedin } from "lucide-react";

export function TeamProfiles() {
  return (
    <section className="py-12 sm:py-16 bg-background">
      <div className="container-main section-padding space-y-12 sm:space-y-16">
        {/* Card 1: Mr. Neil Gogte */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12 p-6 sm:p-10 lg:p-12 rounded-card bg-white border border-border/80 hover:border-primary/20 shadow-card hover:shadow-card-hover transition-all duration-300"
        >
          {/* Portrait Container */}
          <div className="flex-shrink-0 relative w-48 h-48 sm:w-60 sm:h-60 lg:w-72 lg:h-72 rounded-full p-2 bg-gradient-to-tr from-primary/10 via-primary-glow to-violet-glow flex items-center justify-center">
            <div className="w-full h-full rounded-full overflow-hidden border-4 border-white shadow-md">
              <img
                src="/images/team/neil_gogte.png"
                alt="Mr. Neil Gogte"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          {/* Details Content */}
          <div className="flex-1 text-left space-y-4">
            <div>
              <span className="inline-block px-3 py-1 text-[10px] sm:text-xs font-semibold tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200/60 rounded-full uppercase mb-3">
                Leadership
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-text-primary">
                Mr. Neil Gogte
              </h2>
              <p className="text-sm sm:text-base font-medium text-primary">
                Founder & Chairman
              </p>
            </div>

            <p className="text-sm sm:text-base text-text-secondary leading-relaxed font-normal">
              Mr. Neil Gogte is a distinguished technologist, academic leader, and visionary educationist. He completed his Bachelor of Engineering in Electronics & Communication from <strong className="font-semibold text-text-primary">Osmania University</strong> in 1985 and later pursued his Master’s in Computer Science from <strong className="font-semibold text-text-primary">IIT Mumbai</strong> in 1987.
            </p>

            {/* Quote Block */}
            <div className="pl-4 border-l-4 border-emerald-500 bg-background-soft/60 py-3 pr-4 rounded-r-xl">
              <p className="text-sm sm:text-base text-text-secondary italic font-medium leading-relaxed">
                &ldquo;Starting his career with CMC Ltd. and Sun Microsystems in the USA, he played a pivotal role in developing critical ERP interfaces. His strong technical background, industry exposure, and leadership experience helped him build a clear vision for modern engineering education.&rdquo;
              </p>
            </div>

            <p className="text-sm sm:text-base text-text-secondary leading-relaxed font-normal">
              As the main leadership personality of the organization, Mr. Neil Gogte continues to guide the growth and development of premier institutions in Hyderabad, including Keshav Memorial Institute of Technology, Neil Gogte Institute of Technology, Keshav Memorial Engineering College, and Keshav Memorial College of Engineering. Under his leadership, these institutions focus on academic excellence, innovation, practical learning, and preparing students to become skilled professionals in engineering and technology.
            </p>
          </div>
        </motion.div>

        {/* Card 2: Dr. Shilpa Choudhary */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12 p-6 sm:p-10 lg:p-12 rounded-card bg-white border border-border/80 hover:border-primary/20 shadow-card hover:shadow-card-hover transition-all duration-300"
        >
          {/* Details Content (Desktop: Left, Mobile: Stacks bottom so we use order-2 lg:order-1) */}
          <div className="flex-1 text-left space-y-4 order-2 lg:order-1">
            <div>
              <span className="inline-block px-3 py-1 text-[10px] sm:text-xs font-semibold tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200/60 rounded-full uppercase mb-3">
                Tech Lead
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-text-primary">
                Dr. Shilpa Choudhary
              </h2>
              <p className="text-sm sm:text-base font-medium text-primary">
                Tech Lead
              </p>
            </div>

            <p className="text-sm sm:text-base text-text-secondary leading-relaxed font-normal">
              Senior technologist and researcher driving real-world impact in cybersecurity, GenAI, and emerging technologies. Led government and industry-funded R&D, with publications and a US patent, and a strong passion for mentoring future engineers.
            </p>

            {/* Social Link (LinkedIn Only) */}
            <div className="pt-2">
              <a
                href="https://www.linkedin.com/in/dr-shilpa-choudhary-a8b3696a/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white border border-border text-text-secondary hover:text-primary hover:border-primary/30 transition-all duration-200 shadow-sm"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Portrait Container (Desktop: Right, Mobile: Stacks top so we use order-1 lg:order-2) */}
          <div className="flex-shrink-0 relative w-48 h-48 sm:w-60 sm:h-60 lg:w-72 lg:h-72 rounded-full p-2 bg-gradient-to-tr from-primary/10 via-primary-glow to-violet-glow flex items-center justify-center order-1 lg:order-2">
            <div className="w-full h-full rounded-full overflow-hidden border-4 border-white shadow-md">
              <img
                src="/images/team/Shilpa_Choudhary.png"
                alt="Dr. Shilpa Choudhary"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
