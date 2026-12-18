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
                alt="Prof. Neil Gogte"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          {/* Details Content */}
          <div className="flex-1 text-left space-y-4">
            <div>
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-primary/70 mb-1">
                Leadership
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-text-primary">
                Prof. Neil Gogte
              </h2>
              <p className="text-sm sm:text-base font-semibold uppercase tracking-wider text-primary">
                Founder & Chairman of K-Hub
              </p>
            </div>

            <p className="text-sm sm:text-base text-text-secondary leading-relaxed font-normal">
              Neil Gogte graduated in Bachelors of Engineering with Electronics & Communication from <strong className="font-semibold text-text-primary">Osmania University in 1985</strong>, and pursued his Masters in Computer Science from <strong className="font-semibold text-text-primary">IIT Mumbai in 1987</strong>.
            </p>

            <p className="text-sm sm:text-base text-text-secondary leading-relaxed font-normal">
              Starting his career with <strong className="font-semibold text-text-primary">CMC Ltd.</strong> and <strong className="font-semibold text-text-primary">Sun Microsystems in the USA</strong>, he played a pivotal role in developing critical ERP interfaces.
            </p>

            <p className="text-sm sm:text-base text-text-secondary leading-relaxed font-normal">
              Currently, Prof. Gogte serves as the Founder and Chairman of three premier engineering institutes in Hyderabad: <strong className="font-semibold text-text-primary">Keshav Memorial Institute of Technology</strong>, <strong className="font-semibold text-text-primary">Neil Gogte Institute of Technology</strong>, and <strong className="font-semibold text-text-primary">Keshav Memorial Engineering College</strong>.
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
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-text-primary">
                Dr. Shilpa Choudhary
              </h2>
              <p className="text-sm sm:text-base font-medium text-primary">
                Principal & Head – Research & Development
              </p>
            </div>

            <p className="text-sm sm:text-base text-text-secondary leading-relaxed font-normal">
              Dr. Shilpa Choudhary is the <strong className="font-semibold text-text-primary">Principal and Head of Research & Development</strong> at Crystal Paradigm, with over <strong className="font-semibold text-text-primary">18 years of experience</strong> in academia, research, innovation and leadership. Her expertise spans <strong className="font-semibold text-text-primary">Artificial Intelligence, Machine Learning, Deep Learning, Computer Vision, NLP and Materials Science</strong>.
            </p>

            <p className="text-sm sm:text-base text-text-secondary leading-relaxed font-normal">
              She completed a Post-Doctoral Research Fellowship at the <strong className="font-semibold text-text-primary">Singapore Institute of Technology</strong> and is currently pursuing another at <strong className="font-semibold text-text-primary">NKUST, Taiwan</strong>. With <strong className="font-semibold text-text-primary">100+ research publications</strong>, multiple granted Indian and international patents and 10+ academic books, she was recognized among the <strong className="font-semibold text-text-primary">Stanford University – Elsevier Top 2% Scientists Worldwide (2025,2026)</strong>.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-border/50">
              {[
                { label: "Experience", value: "18+ Years" },
                { label: "Publications", value: "100+" },
                { label: "Citations", value: "1800+" },
                { label: "h-index", value: "22" }
              ].map((stat) => (
                <div key={stat.label} className="text-left">
                  <p className="text-lg sm:text-xl font-bold font-heading text-primary">{stat.value}</p>
                  <p className="text-[10px] sm:text-xs text-text-secondary uppercase tracking-wider">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="pt-2 flex gap-3">
              <a
                href="https://www.linkedin.com/in/dr-shilpa-choudhary-a8b3696a/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white border border-border hover:bg-gray-50 transition-all duration-200 shadow-sm"
                aria-label="LinkedIn Profile"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#0A66C2" className="w-5 h-5">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a
                href="https://www.scopus.com/authid/detail.uri?authorId=57209414479"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white border border-border hover:bg-gray-50 transition-all duration-200 shadow-sm"
                aria-label="Scopus Profile"
              >
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5">
                  <rect width="24" height="24" rx="4" fill="#F36D00"/>
                  <text x="12" y="16.5" fill="white" fontSize="13" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">SC</text>
                </svg>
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

        {/* Card 3: Dr. Kasarapu Venkataramana */}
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
                src="/images/team/Kasarapu_Venkataramana.jpg"
                alt="Dr. Kasarapu Venkataramana"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          {/* Details Content */}
          <div className="flex-1 text-left space-y-4">
            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-text-primary">
                Dr. Kasarapu Venkataramana
              </h2>
              <p className="text-sm sm:text-base font-medium text-primary">
                Research Scientist
              </p>
            </div>

            <p className="text-sm sm:text-base text-text-secondary leading-relaxed font-normal">
              Dr. Kasarapu Venkataramana is a <strong className="font-semibold text-text-primary">Research Scientist</strong> at Crystal Paradigm with over 12 years of experience in advanced functional materials. He holds an <strong className="font-semibold text-text-primary">M.Sc. and Ph.D. in Physics from Osmania University</strong> and previously served as a <strong className="font-semibold text-text-primary">Research Associate at CSIR-IICT, Hyderabad</strong>. His research focuses on <strong className="font-semibold text-text-primary">energy storage and conversion, functional ceramics, protective coatings and AI-assisted materials discovery</strong>. In 2024, he was awarded <strong className="font-semibold text-text-primary">Associate Fellow of the Telangana Academy of Sciences</strong>.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-border/50">
              {[
                { label: "Experience", value: "12+ Years" },
                { label: "Publications", value: "42" },
                { label: "Citations", value: "600+" },
                { label: "h-index", value: "14" }
              ].map((stat) => (
                <div key={stat.label} className="text-left">
                  <p className="text-lg sm:text-xl font-bold font-heading text-primary">{stat.value}</p>
                  <p className="text-[10px] sm:text-xs text-text-secondary uppercase tracking-wider">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="pt-2 flex gap-3">
              <a
                href="https://www.linkedin.com/in/dr-kasarapu-venkataramana-8a22b5217/?isSelfProfile=false"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white border border-border hover:bg-gray-50 transition-all duration-200 shadow-sm"
                aria-label="LinkedIn Profile"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#0A66C2" className="w-5 h-5">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a
                href="https://www.scopus.com/authid/detail.uri?authorId=57193835850"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white border border-border hover:bg-gray-50 transition-all duration-200 shadow-sm"
                aria-label="Scopus Profile"
              >
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5">
                  <rect width="24" height="24" rx="4" fill="#F36D00"/>
                  <text x="12" y="16.5" fill="white" fontSize="13" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">SC</text>
                </svg>
              </a>
            </div>
          </div>
        </motion.div>

        {/* Card 4: Dr. Bal Sydulu Singu */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12 p-6 sm:p-10 lg:p-12 rounded-card bg-white border border-border/80 hover:border-primary/20 shadow-card hover:shadow-card-hover transition-all duration-300"
        >
          {/* Details Content (Desktop: Left, Mobile: Stacks bottom) */}
          <div className="flex-1 text-left space-y-4 order-2 lg:order-1">
            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-text-primary">
                Dr. Bal Sydulu Singu
              </h2>
              <p className="text-sm sm:text-base font-medium text-primary">
                Research Scientist
              </p>
            </div>

            <p className="text-sm sm:text-base text-text-secondary leading-relaxed font-normal">
              Dr. Bal Sydulu Singu is a <strong className="font-semibold text-text-primary">Materials Chemist</strong> specializing in nanomaterials, electrocatalysis and energy storage technologies. He earned his <strong className="font-semibold text-text-primary">M.Sc. and Ph.D. in Chemistry from Osmania University</strong> (doctoral research at <strong className="font-semibold text-text-primary">CSIR-IICT, Hyderabad</strong>), followed by <strong className="font-semibold text-text-primary">11 years of postdoctoral research at Yonsei University, South Korea</strong>. Holding <strong className="font-semibold text-text-primary">one US and three Korean patents</strong> alongside two industry catalyst products, he led a Korean government-sponsored hydrogen energy project as Principal Investigator (2022–2025), focusing on green hydrogen catalysts, supercapacitors and batteries.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-border/50">
              {[
                { label: "Experience", value: "18 Years" },
                { label: "Publications", value: "42" },
                { label: "Citations", value: "1870" },
                { label: "h-index", value: "24" }
              ].map((stat) => (
                <div key={stat.label} className="text-left">
                  <p className="text-lg sm:text-xl font-bold font-heading text-primary">{stat.value}</p>
                  <p className="text-[10px] sm:text-xs text-text-secondary uppercase tracking-wider">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="pt-2 flex gap-3">
              <a
                href="https://www.linkedin.com/in/dr-bal-sydulu-singu-7554b935/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white border border-border hover:bg-gray-50 transition-all duration-200 shadow-sm"
                aria-label="LinkedIn Profile"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#0A66C2" className="w-5 h-5">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a
                href="https://www.scopus.com/authid/detail.uri?authorId=55638645700"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white border border-border hover:bg-gray-50 transition-all duration-200 shadow-sm"
                aria-label="Scopus Profile"
              >
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5">
                  <rect width="24" height="24" rx="4" fill="#F36D00"/>
                  <text x="12" y="16.5" fill="white" fontSize="13" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">SC</text>
                </svg>
              </a>
            </div>
          </div>

          {/* Portrait Container (Desktop: Right, Mobile: Stacks top) */}
          <div className="flex-shrink-0 relative w-48 h-48 sm:w-60 sm:h-60 lg:w-72 lg:h-72 rounded-full p-2 bg-gradient-to-tr from-primary/10 via-primary-glow to-violet-glow flex items-center justify-center order-1 lg:order-2">
            <div className="w-full h-full rounded-full overflow-hidden border-4 border-white shadow-md bg-white">
              <img
                src="/images/team/Bal_Sydulu_Singu.png"
                alt="Dr. Bal Sydulu Singu"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
