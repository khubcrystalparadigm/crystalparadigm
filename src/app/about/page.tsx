"use client";

import { motion } from "framer-motion";
import { 
  Target, Cpu, Atom, Layers, Flame, Leaf, 
  Database, LineChart, CheckCircle2, ChevronRight, Binary,
  ShieldCheck, Droplets, Snowflake, ShieldAlert,
  Blocks, GitBranch, Share2, Compass, Network, Zap
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

// Capabilities
const capabilities = [
  {
    icon: Cpu,
    title: "AI & Machine Learning",
    desc: "Predictive modeling, generative design, & optimization"
  },
  {
    icon: Atom,
    title: "Multiscale Simulation",
    desc: "DFT to continuum modeling for accurate performance prediction"
  },
  {
    icon: Layers,
    title: "Advanced Materials",
    desc: "Metals, ceramics, polymers, composites, and hybrid systems"
  },
  {
    icon: Flame,
    title: "Coatings & Interfaces",
    desc: "EBC, TBC, CVD, ion implantation, interface engineering"
  },
  {
    icon: Target,
    title: "Testing & Validation",
    desc: "Virtual & experimental validation for reliability and performance"
  },
  {
    icon: Leaf,
    title: "Sustainability",
    desc: "Designing materials and processes with environmental impact in mind"
  }
];

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-28 sm:pt-36 pb-20 overflow-x-hidden relative">
      
      {/* PREMIUM BACKGROUND EFFECTS */}
      <div className="absolute top-[10%] left-[-10%] w-[40%] h-[30%] bg-primary/5 blur-[120px] rounded-full pointer-events-none z-0"></div>
      <div className="absolute top-[40%] right-[-10%] w-[35%] h-[25%] bg-indigo-500/5 blur-[130px] rounded-full pointer-events-none z-0"></div>
      <div className="absolute bottom-[20%] left-[-5%] w-[45%] h-[35%] bg-primary/5 blur-[150px] rounded-full pointer-events-none z-0"></div>

      {/* 1. HERO HEADER SECTION */}
      <section className="container-main section-padding py-16 sm:py-20 lg:py-24 relative z-10">
        <div className="max-w-5xl text-left space-y-8">
          <Reveal>
            <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-primary bg-primary/5 px-5 py-2 rounded-full border border-primary/10">
              About Us
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold font-heading text-gray-900 tracking-tight leading-none">
              Reimagining Materials.<br />
              Intelligently.
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 leading-relaxed font-medium">
              Crystal Paradigm applies artificial intelligence, high-fidelity simulation, and deep materials expertise to solve complex challenges in advanced materials and engineered systems.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 leading-relaxed font-medium">
              Our work spans the design of next-generation materials, smart surface solutions, and AI-enabled processes—accelerating innovation from concept to real-world impact.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 2. MISSION & CORE VALUES BAR */}
      <section className="container-main py-8 px-4 relative z-10">
        <Reveal>
          <div className="bg-white border border-gray-100 rounded-3xl p-6 lg:p-8 shadow-sm flex flex-col xl:flex-row items-stretch gap-8 text-left">
            {/* Mission Section */}
            <div className="flex items-center gap-5 xl:border-r border-gray-100 xl:pr-10 max-w-xl flex-shrink-0">
              <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-white shadow-md shadow-primary/20 flex-shrink-0">
                <Target className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <span className="text-xs sm:text-sm font-bold tracking-widest text-primary uppercase">Our Mission</span>
                <p className="text-base sm:text-lg text-gray-700 font-semibold leading-relaxed">
                  To accelerate the discovery, design, and deployment of advanced materials through AI-driven science and engineering.
                </p>
              </div>
            </div>

            {/* Core Values Row (Centered alignment with vertical dividers) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 w-full gap-y-6 sm:gap-y-0 md:divide-x divide-gray-100">
              {[
                { title: "AI-First", desc: "Machine learning and simulation at the core of our workflows.", icon: Network },
                { title: "Materials Expertise", desc: "Deep knowledge across metals, ceramics, polymers, and hybrids.", icon: Atom },
                { title: "Multiscale Approach", desc: "From atomic interactions to system-level performance.", icon: Compass },
                { title: "Impact Driven", desc: "Building solutions for performance, reliability, and sustainability.", icon: Leaf }
              ].map((value, idx) => (
                <div key={idx} className="flex flex-col items-center text-center px-4 space-y-2">
                  <div className="w-9 h-9 rounded-lg bg-primary/5 flex items-center justify-center text-primary">
                    <value.icon className="w-5.5 h-5.5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-sm sm:text-base font-bold text-gray-900 tracking-tight font-heading">{value.title}</h4>
                    <p className="text-xs sm:text-sm text-gray-500 leading-normal font-medium max-w-[180px] mx-auto">
                      {value.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* 3. OUR FOCUS AREAS SECTION */}
      <section className="py-16 sm:py-20 lg:py-24 relative z-10">
        <div className="container-main px-4 text-center space-y-12">
          
          {/* Centered Section Tag */}
          <Reveal>
            <div className="text-center space-y-3 mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-gray-900 tracking-tight">
                Our Focus Areas in Aerospace
              </h2>
              <div className="w-16 h-1 bg-primary mx-auto rounded-full mt-4"></div>
            </div>
          </Reveal>

          {/* CHALLENGE 01 - CARD */}
          <Reveal>
            <div className="bg-white border border-gray-100 rounded-[2rem] p-6 sm:p-8 lg:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center text-left">
              
              {/* Left Content Column */}
              <div className="lg:col-span-6 space-y-6">
                <div className="space-y-3">
                  <span className="inline-block px-3 py-1 text-xs sm:text-sm font-semibold tracking-wider text-primary bg-primary/5 border border-primary/20 rounded-full uppercase">
                    Challenge 01
                  </span>
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-heading text-gray-900 leading-tight">
                    Smart Materials – multi-functionality, performance & sustainability
                  </h3>
                </div>

                <div className="space-y-4">
                  <h4 className="text-base sm:text-lg lg:text-xl font-bold text-primary font-heading leading-relaxed">
                    1. Smart materials for surface solutions and functionalities
                  </h4>
                  <ul className="space-y-3.5 text-sm sm:text-base lg:text-lg text-gray-500 leading-relaxed font-medium">
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span>Coating and fiber based systems with integrated functionalities (eg, corrosion sensing, chemical-composition monitoring, self-healing, tribological control, de-icing/anti-icing...)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span>Next generation Environmental Barrier Coatings (EBC) and Thermal Barrier Coatings (TBC)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span>Tailored ion implantation techniques for interface hybridization in bulk and fiber systems</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span>Portable or mobile solutions for localized Chemical Vapor Deposition (CVD) ceramic coating depositions</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Right Graphics Column */}
              <div className="lg:col-span-6 w-full h-full flex items-center justify-center">
                <div className="relative w-full rounded-2xl overflow-hidden border border-gray-100 shadow-sm bg-white">
                  <img 
                    src="/images/about/turbine_cutaway.jpg" 
                    alt="Turbine Engine Cutaway Diagram" 
                    className="w-full h-auto object-contain rounded-2xl"
                  />
                </div>
              </div>

            </div>
          </Reveal>

          {/* CHALLENGE 02 - CARD */}
          <Reveal delay={0.1}>
            <div className="bg-white border border-gray-100 rounded-[2rem] p-6 sm:p-8 lg:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center text-left">
              
              {/* Left Content Column */}
              <div className="lg:col-span-6 space-y-6">
                <div className="space-y-3">
                  <span className="inline-block px-3 py-1 text-xs sm:text-sm font-semibold tracking-wider text-primary bg-primary/5 border border-primary/20 rounded-full uppercase">
                    Challenge 02
                  </span>
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-heading text-gray-900 leading-tight">
                    Intelligence for materials & processes – towards augmented design and testing
                  </h3>
                </div>

                <div className="space-y-6">
                  {/* Topic 1 */}
                  <div className="space-y-3.5">
                    <h4 className="text-base sm:text-lg lg:text-xl font-bold text-primary font-heading">
                      1. AI-driven material design for physico-chemical properties
                    </h4>
                    <ul className="space-y-3.5 text-sm sm:text-base lg:text-lg text-gray-500 leading-relaxed font-medium">
                      <li className="flex items-start gap-2">
                        <span className="text-primary font-bold mt-0.5">•</span>
                        <span>Hybrid material systems combining metal-ceramic and metal-organic constituents</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary font-bold mt-0.5">•</span>
                        <span>Engineered chemical-gradient architectures for ceramics and metallic alloys, enabling tunable thermo-mechanical properties</span>
                      </li>
                    </ul>
                  </div>

                  {/* Topic 2 */}
                  <div className="space-y-3.5 pt-6 border-t border-gray-100">
                    <h4 className="text-base sm:text-lg lg:text-xl font-bold text-primary font-heading">
                      2. AI-driven material architecturing
                    </h4>
                    <ul className="space-y-3.5 text-sm sm:text-base lg:text-lg text-gray-500 leading-relaxed font-medium">
                      <li className="flex items-start gap-2">
                        <span className="text-primary font-bold mt-0.5">•</span>
                        <span>AI-enabled design of composite architectures for metals, ceramics, and organic composite systems</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary font-bold mt-0.5">•</span>
                        <span>AI-based optimization of organic composite architectures, including short/long fiber hybridization, textile weaving patterns, and fabric architectures</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              {/* Right Graphics Column */}
              <div className="lg:col-span-6 w-full h-full flex items-center justify-center">
                <div className="relative w-full rounded-2xl overflow-hidden border border-gray-100 shadow-sm bg-white">
                  <img 
                    src="/images/about/stealth_coating.jpg" 
                    alt="5-Layer Adaptive Stealth Coating System Diagram" 
                    className="w-full h-auto object-contain rounded-2xl"
                  />
                </div>
              </div>

            </div>
          </Reveal>

        </div>
      </section>

      {/* 4. AI-DRIVEN MATERIAL SCIENCE (Exactly matching layout: no internal card borders, left-aligned) */}
      <section className="container-main py-12 px-4 relative z-10">
        <div className="bg-[#050b24] text-white border border-indigo-950/60 rounded-[2rem] p-8 sm:p-12 lg:p-14 relative overflow-hidden shadow-xl">
          
          {/* Neon dot grid background wave on the right */}
          <div className="absolute top-0 right-0 bottom-0 w-1/2 pointer-events-none opacity-40 z-0">
            <svg className="w-full h-full text-indigo-500/20 stroke-current" viewBox="0 0 400 300" fill="none">
              <path d="M 200 200 C 250 150, 280 250, 350 180 C 400 120, 420 280, 500 200" strokeWidth="1" />
              <path d="M 180 220 C 230 180, 260 270, 330 200 C 380 140, 400 290, 480 220" strokeWidth="1" strokeDasharray="3,3" />
              <circle cx="200" cy="200" r="1.5" fill="#818cf8" />
              <circle cx="250" cy="150" r="1.5" fill="#818cf8" />
              <circle cx="280" cy="250" r="1.5" fill="#818cf8" />
              <circle cx="350" cy="180" r="1.5" fill="#818cf8" />
              <circle cx="330" cy="200" r="1.5" fill="#818cf8" />
            </svg>
          </div>
          
          <div className="relative z-10 text-left space-y-12">
            <Reveal>
              <div className="space-y-3">
                <h2 className="text-xl sm:text-2xl font-bold font-heading text-white tracking-tight">
                  AI-DRIVEN MATERIAL SCIENCE
                </h2>
                <p className="text-xs sm:text-sm text-gray-400 max-w-2xl leading-relaxed">
                  We combine data, physics, and engineering to create a closed-loop framework for accelerated materials innovation.
                </p>
              </div>
            </Reveal>

            {/* Timeline Flow Elements (Unboxed and left-aligned) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6 items-start">
              {[
                { title: "Data & Knowledge", desc: "Curated datasets, experiments & domain knowledge", icon: Database },
                { title: "AI Models", desc: "ML/AI models for property prediction & generation", icon: Binary },
                { title: "Simulation & Validation", desc: "Multiscale simulations & virtual testing", icon: Atom },
                { title: "Optimization", desc: "AI/optimization for materials & process design", icon: LineChart },
                { title: "Real-World Impact", desc: "Manufacturable solutions with measurable performance", icon: CheckCircle2 }
              ].map((step, idx) => (
                <div key={idx} className="flex flex-col items-start text-left relative w-full group">
                  
                  {/* Connecting Arrow between icon squares (Desktop) */}
                  {idx !== 4 && (
                    <div className="hidden lg:block absolute left-[3.5rem] right-[-1.5rem] top-6 h-[1px] bg-indigo-500/25 z-0">
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 border-t border-r border-indigo-400 transform rotate-45"></div>
                    </div>
                  )}

                  {/* Icon Square with soft purple glow */}
                  <div className="w-12 h-12 rounded-xl bg-[#091036] border border-indigo-500/30 flex items-center justify-center text-indigo-400 shadow-[0_0_15px_rgba(79,70,229,0.15)] group-hover:text-white group-hover:bg-primary transition-all duration-300 mb-5 z-10">
                    <step.icon className="w-5.5 h-5.5" />
                  </div>

                  {/* Step Titles and Descs */}
                  <h4 className="text-sm font-bold text-white mb-2 font-heading">{step.title}</h4>
                  <p className="text-[11px] sm:text-xs text-gray-400 leading-normal font-medium max-w-[160px] whitespace-pre-line">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. OUR CAPABILITIES SECTION */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white relative z-10">
        <div className="container-main section-padding text-center">
          
          {/* Centered Section Tag */}
          <Reveal>
            <div className="text-center space-y-3 mb-16">
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-primary bg-primary/5 px-4 py-1.5 rounded-full border border-primary/10">
                Core Strengths
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-gray-900 tracking-tight">
                Our Capabilities
              </h2>
              <div className="w-16 h-1 bg-primary mx-auto rounded-full mt-4"></div>
            </div>
          </Reveal>

          {/* Capabilities Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {capabilities.map((cap, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (idx % 3) * 0.05, duration: 0.6 }}
                className="bg-white border border-gray-100 hover:border-primary/20 p-6 sm:p-8 rounded-[1.5rem] flex flex-col items-start text-left shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/5 flex items-center justify-center text-primary mb-5 flex-shrink-0">
                  <cap.icon className="w-5.5 h-5.5" />
                </div>
                <h4 className="text-lg sm:text-xl font-bold text-gray-900 font-heading mb-2">
                  {cap.title}
                </h4>
                <p className="text-sm sm:text-base text-gray-500 leading-relaxed font-medium">
                  {cap.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}
