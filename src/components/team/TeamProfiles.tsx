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

        {/* Card 3: Placeholder Team Member */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12 p-6 sm:p-10 lg:p-12 rounded-card bg-white border border-border/80 hover:border-primary/20 shadow-card hover:shadow-card-hover transition-all duration-300"
        >
          {/* Portrait Container */}
          <div className="flex-shrink-0 relative w-48 h-48 sm:w-60 sm:h-60 lg:w-72 lg:h-72 rounded-full p-2 bg-gradient-to-tr from-primary/10 via-primary-glow to-violet-glow flex items-center justify-center">
            <div className="w-full h-full rounded-full overflow-hidden border-4 border-white shadow-md bg-indigo-50/50 flex items-center justify-center">
              <svg className="w-20 h-20 text-primary/20 fill-current" viewBox="0 0 24 24">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
              </svg>
            </div>
          </div>

          {/* Details Content */}
          <div className="flex-1 text-left space-y-4">
            <div>
              <span className="inline-block px-3 py-1 text-[10px] sm:text-xs font-semibold tracking-wider text-primary bg-primary/5 border border-primary/20 rounded-full uppercase mb-3">
                Research / Team
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-text-primary">
                Team Member Name
              </h2>
              <p className="text-sm sm:text-base font-medium text-primary">
                Role / Title
              </p>
            </div>

            <p className="text-sm sm:text-base text-text-secondary leading-relaxed font-normal">
              This is a placeholder bio for the team member. You can edit this text later with their specific accomplishments, background, research interests, and academic achievements.
            </p>

            {/* Quote Block */}
            <div className="pl-4 border-l-4 border-primary bg-background-soft/60 py-3 pr-4 rounded-r-xl">
              <p className="text-sm sm:text-base text-text-secondary italic font-medium leading-relaxed">
                &ldquo;Placeholder quote or research philosophy highlighting this team member's academic focus.&rdquo;
              </p>
            </div>

            <p className="text-sm sm:text-base text-text-secondary leading-relaxed font-normal">
              You can add more details here about their specific duties, past projects, or academic history when you update the page with their final details.
            </p>

            {/* Social Link (LinkedIn Only) */}
            <div className="pt-2">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white border border-border text-text-secondary hover:text-primary hover:border-primary/30 transition-all duration-200 shadow-sm"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
