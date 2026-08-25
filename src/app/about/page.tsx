"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Atom, Layers, Flame, Leaf,
  Database, LineChart, CheckCircle2, Binary,
  Compass, Network, Shield, Sparkles, Zap,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { smoothEase } from "@/lib/utils";

// â”€â”€â”€ AI Pipeline Steps â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const pipelineSteps = [
  {
    title: "Data & Knowledge",
    desc: "Curated datasets, experiments & domain knowledge",
    icon: Database,
    color: "from-violet-500 to-indigo-500",
    glow: "shadow-violet-200",
  },
  {
    title: "AI Models",
    desc: "ML/AI models for property prediction & generation",
    icon: Binary,
    color: "from-indigo-500 to-blue-500",
    glow: "shadow-blue-200",
  },
  {
    title: "Simulation & Validation",
    desc: "Multiscale simulations & virtual testing",
    icon: Atom,
    color: "from-blue-500 to-cyan-500",
    glow: "shadow-cyan-200",
  },
  {
    title: "Optimization",
    desc: "AI/optimization for materials & process design",
    icon: LineChart,
    color: "from-cyan-500 to-teal-500",
    glow: "shadow-teal-200",
  },
  {
    title: "Real-World Impact",
    desc: "Manufacturable solutions with measurable performance",
    icon: CheckCircle2,
    color: "from-teal-500 to-emerald-500",
    glow: "shadow-emerald-200",
  },
];

// â”€â”€â”€ Five Coating Layers â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const coatingLayers = [
  {
    num: 1,
    label: "Protective Outer Layer",
    desc: "Environmental protection against heat, moisture, abrasion & surface wear.",
    color: "bg-slate-700",
    accent: "border-slate-500",
    textColor: "text-slate-100",
  },
  {
    num: 2,
    label: "Impedance Matching Layer",
    desc: "Minimises radar wave reflection by matching electromagnetic impedance.",
    color: "bg-indigo-700",
    accent: "border-indigo-400",
    textColor: "text-indigo-100",
  },
  {
    num: 3,
    label: "Dielectric Absorption Layer",
    desc: "Absorbs electromagnetic energy through dielectric losses.",
    color: "bg-violet-700",
    accent: "border-violet-400",
    textColor: "text-violet-100",
  },
  {
    num: 4,
    label: "Magnetic Absorption Layer",
    desc: "Enhances microwave absorption using magnetic loss mechanisms.",
    color: "bg-purple-700",
    accent: "border-purple-400",
    textColor: "text-purple-100",
  },
  {
    num: 5,
    label: "Structural Base Layer",
    desc: "Provides mechanical stability and aircraft/body integration.",
    color: "bg-fuchsia-800",
    accent: "border-fuchsia-500",
    textColor: "text-fuchsia-100",
  },
];

// â”€â”€â”€ Smart Material Capabilities â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const smartMaterialCapabilities = [
  {
    num: 1,
    label: "AI-Powered Surface Engineering",
    desc: "We develop AI-powered smart materials and advanced surface engineering solutions for extreme industrial environments.",
    color: "bg-slate-700",
    accent: "border-slate-500",
    textColor: "text-slate-100",
  },
  {
    num: 2,
    label: "Intelligent Coatings & Thermal Barriers",
    desc: "Our research focuses on intelligent coatings, corrosion protection, self-healing systems and thermal barrier technologies capable of operating up to 1400Â°C.",
    color: "bg-indigo-700",
    accent: "border-indigo-400",
    textColor: "text-indigo-100",
  },
  {
    num: 3,
    label: "Functionally Graded Materials",
    desc: "Using functionally graded materials, ion implantation and portable CVD ceramic coatings, we enhance surface performance and reliability.",
    color: "bg-violet-700",
    accent: "border-violet-400",
    textColor: "text-violet-100",
  },
  {
    num: 4,
    label: "Industrial & Aerospace Impact",
    desc: "Our innovations extend component lifespan, improve durability and enable next-generation energy, aerospace and industrial applications.",
    color: "bg-purple-700",
    accent: "border-purple-400",
    textColor: "text-purple-100",
  },
];

const missionValues = [
  { title: "AI-First", desc: "Machine learning and simulation at the core of our workflows.", icon: Network },
  { title: "Materials Expertise", desc: "Deep knowledge across metals, ceramics, polymers and hybrids.", icon: Atom },
  { title: "Multiscale Approach", desc: "From atomic interactions to system-level performance.", icon: Compass },
  { title: "Impact Driven", desc: "Building solutions for performance, reliability and sustainability.", icon: Leaf },
];

// â”€â”€â”€ Page Component â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
export default function AboutPage() {
  const [activeTab, setActiveTab] = useState<"smart-materials" | "five-layer-coatings">("smart-materials");
  const [activeLayer, setActiveLayer] = useState<number | null>(null);
  const [activeSmartItem, setActiveSmartItem] = useState<number | null>(null);

  const handleTabChange = (tab: typeof activeTab) => {
    setActiveTab(tab);
    setActiveLayer(null);
    setActiveSmartItem(null);
  };

  const sectionVariants = {
    hidden: { opacity: 0, y: 28 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: 0.15 + i * 0.1, duration: 0.6, ease: smoothEase },
    }),
  };

  return (
    <main className="min-h-screen pt-28 sm:pt-36 pb-20 overflow-x-hidden relative">

      {/* BACKGROUND BLOBS */}
      <div className="absolute top-[10%] left-[-10%] w-[40%] h-[30%] bg-primary/5 blur-[120px] rounded-full pointer-events-none z-0" />
      <div className="absolute top-[40%] right-[-10%] w-[35%] h-[25%] bg-indigo-500/5 blur-[130px] rounded-full pointer-events-none z-0" />
      <div className="absolute bottom-[20%] left-[-5%] w-[45%] h-[35%] bg-primary/5 blur-[150px] rounded-full pointer-events-none z-0" />

      {/* 1. HERO */}
      <motion.section
        custom={0}
        initial="hidden"
        animate="visible"
        variants={sectionVariants}
        className="container-main section-padding py-16 sm:py-20 lg:py-24 relative z-10"
      >
        <div className="max-w-5xl text-left space-y-8">
          <Reveal>
            <motion.span
              whileHover={{ scale: 1.04, boxShadow: "0 4px 20px rgba(66, 55, 255, 0.12)" }}
              transition={{ duration: 0.25 }}
              className="inline-block text-xs sm:text-sm font-bold uppercase tracking-widest text-primary bg-primary/5 px-5 py-2 rounded-full border border-primary/10 cursor-default"
            >
              About Us
            </motion.span>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold font-heading text-gray-800 tracking-tight leading-none">
              <motion.span
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: smoothEase }}
                className="block"
              >
                Reimagining Materials.
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.12, ease: smoothEase }}
                className="block bg-gradient-to-r from-primary via-indigo-600 to-violet-600 bg-clip-text text-transparent"
              >
                Intelligently.
              </motion.span>
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-lg sm:text-xl text-gray-600 leading-relaxed font-medium max-w-3xl">
              Crystal Paradigm applies artificial intelligence, high-fidelity simulation and deep materials expertise to solve complex challenges in advanced materials and engineered systems.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <p className="text-lg sm:text-xl text-gray-600 leading-relaxed font-medium max-w-3xl">
              Our work spans the design of next-generation materials, smart surface solutions and AI-enabled processesâ€”accelerating innovation from concept to real-world impact.
            </p>
          </Reveal>
        </div>
      </motion.section>

      {/* 2. MISSION & CORE VALUES */}
      <motion.section
        custom={1}
        initial="hidden"
        animate="visible"
        variants={sectionVariants}
        className="container-main py-8 px-4 relative z-10"
      >
        <Reveal>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: smoothEase }}
            whileHover={{ y: -3, boxShadow: "0 20px 50px rgba(36, 45, 80, 0.08)" }}
            className="relative bg-gradient-to-br from-white to-slate-50/40 border border-gray-100 rounded-[2rem] p-6 sm:p-8 lg:p-10 shadow-sm sm:shadow-md flex flex-col gap-8 overflow-hidden transition-shadow duration-500"
          >
            {/* Decorative hexagon */}
            <motion.div
              className="absolute -right-8 top-1/2 -translate-y-1/2 w-48 h-48 pointer-events-none opacity-[0.04]"
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
            >
              <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
                <polygon points="50,2 98,27 98,73 50,98 2,73 2,27" stroke="currentColor" strokeWidth="1.5" className="text-primary" />
                <polygon points="50,15 85,35 85,65 50,85 15,65 15,35" stroke="currentColor" strokeWidth="1" className="text-primary" />
              </svg>
            </motion.div>

            <div className="flex flex-col items-center justify-center gap-4 w-full border-b border-gray-100 pb-7 relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: smoothEase }}
                className="space-y-3 max-w-5xl text-center"
              >
                <span className="block text-sm sm:text-base font-bold tracking-[0.2em] text-primary uppercase">Our Mission</span>
                <p className="text-xl sm:text-2xl lg:text-3xl text-gray-800 font-bold leading-relaxed">
                  To accelerate the discovery, design and deployment of advanced materials through AI-driven science and engineering.
                </p>
              </motion.div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 w-full gap-6 md:gap-0 md:divide-x divide-gray-100 relative z-10">
              {missionValues.map((value, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.5, ease: smoothEase }}
                  whileHover={{ y: -4 }}
                  className="group flex flex-col items-center text-center px-4 space-y-2 cursor-default"
                >
                  <motion.div
                    whileHover={{ scale: 1.12, rotate: 3 }}
                    transition={{ type: "spring", stiffness: 400, damping: 15 }}
                    className="w-9 h-9 rounded-lg bg-primary/5 group-hover:bg-primary/10 flex items-center justify-center text-primary transition-colors duration-300"
                  >
                    <value.icon className="w-5 h-5" />
                  </motion.div>
                  <div className="space-y-1">
                    <h4 className="text-sm sm:text-base font-bold text-gray-900 tracking-tight font-heading group-hover:text-primary transition-colors duration-300">
                      {value.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-500 group-hover:text-gray-600 leading-normal font-medium max-w-[180px] mx-auto transition-colors duration-300">
                      {value.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </Reveal>
      </motion.section>

      {/* 3. FOCUS AREAS â€“ TABBED */}
      <motion.section
        custom={2}
        initial="hidden"
        animate="visible"
        variants={sectionVariants}
        className="py-16 sm:py-20 lg:py-24 relative z-10"
      >
        <div className="container-main px-4 text-center space-y-8">
          <Reveal>
            <div className="text-center space-y-3 mb-8">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-gray-900 tracking-tight">
                Our Focus Areas <span className="text-primary text-2xl sm:text-3xl font-normal block sm:inline mt-1 sm:mt-0 sm:ml-2">. Aerospace & Beyond</span>
              </h2>
              <div className="w-16 h-1 bg-primary mx-auto rounded-full mt-4" />
            </div>
          </Reveal>

          {/* Tab Switcher */}
          <Reveal delay={0.1}>
            <div className="flex justify-center mb-10">
              <div className="bg-slate-100/80 backdrop-blur-sm p-1.5 rounded-full inline-flex border border-slate-200/50 shadow-inner">
                {[
                  { key: "smart-materials", label: "Smart Materials", Icon: Flame },
                  { key: "five-layer-coatings", label: "Five-Layer Coatings", Icon: Layers },
                ].map(({ key, label, Icon }) => (
                  <button
                    key={key}
                    onClick={() => handleTabChange(key as typeof activeTab)}
                    className={`px-6 py-2.5 rounded-full text-sm font-bold transition-colors duration-200 flex items-center gap-2 relative z-10 ${activeTab === key ? "text-primary" : "text-gray-500 hover:text-gray-900"
                      }`}
                  >
                    {activeTab === key && (
                      <motion.div
                        layoutId="about-active-tab"
                        className="absolute inset-0 bg-white rounded-full shadow-sm -z-10"
                        transition={{ type: "spring", stiffness: 300, damping: 25 }}
                      />
                    )}
                    <Icon className="w-4 h-4" />
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Tab Content */}
          <div className="relative min-h-[420px]">
            <AnimatePresence mode="wait">

              {activeTab === "smart-materials" && (
                <motion.div
                  key="smart-materials"
                  initial={{ opacity: 0, y: 15, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -15, scale: 0.98 }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                  className="bg-white border border-gray-100 rounded-[2rem] p-6 sm:p-8 lg:p-10 shadow-md grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center text-left"
                >
                  <div className="lg:col-span-6 w-full flex items-center justify-center order-last lg:order-first">
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      className="group relative w-full rounded-2xl overflow-hidden border border-gray-100 shadow-sm bg-white"
                    >
                      <motion.img
                        src="/images/about/turbine_cutaway.jpg"
                        alt="Turbine Engine Cutaway"
                        className="w-full h-auto object-contain rounded-2xl"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.5, ease: smoothEase }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl" />
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileHover={{ opacity: 1, y: 0 }}
                        className="absolute bottom-4 left-4 right-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                      >
                        <Sparkles className="w-4 h-4 text-white drop-shadow" />
                        <span className="text-xs font-bold text-white drop-shadow">Smart Surface Engineering</span>
                      </motion.div>
                    </motion.div>
                  </div>

                  <div className="lg:col-span-6 space-y-5">
                    <div className="space-y-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-primary">Challenge 01</span>
                      <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-heading text-gray-900 leading-tight">
                        Smart Materials â€“ multi-functionality, performance & sustainability
                      </h3>
                      <p className="text-sm text-gray-500">Click a capability to explore its function.</p>
                    </div>
                    <div className="space-y-2">
                      {smartMaterialCapabilities.map((item, i) => (
                        <motion.button
                          key={item.num}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.07, duration: 0.4 }}
                          whileHover={{ scale: 1.01, x: 2 }}
                          whileTap={{ scale: 0.99 }}
                          onClick={() => setActiveSmartItem(activeSmartItem === item.num ? null : item.num)}
                          className={`w-full text-left rounded-xl border px-4 py-3 transition-all duration-300 ${item.color} ${item.accent} ${item.textColor}`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <span className="text-xs font-black opacity-60 w-5">{item.num}</span>
                              <span className="text-sm font-bold">{item.label}</span>
                            </div>
                            <motion.span
                              animate={{ rotate: activeSmartItem === item.num ? 90 : 0 }}
                              transition={{ duration: 0.2 }}
                              className="text-lg opacity-60 leading-none"
                            >
                              â€º
                            </motion.span>
                          </div>
                          <AnimatePresence>
                            {activeSmartItem === item.num && (
                              <motion.p
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.25 }}
                                className="overflow-hidden text-xs mt-2 ml-8 opacity-80 leading-relaxed"
                              >
                                {item.desc}
                              </motion.p>
                            )}
                          </AnimatePresence>
                        </motion.button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "five-layer-coatings" && (
                <motion.div
                  key="five-layer-coatings"
                  initial={{ opacity: 0, y: 15, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -15, scale: 0.98 }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                  className="bg-white border border-gray-100 rounded-[2rem] p-6 sm:p-8 lg:p-10 shadow-md grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center text-left"
                >
                  <div className="lg:col-span-5 w-full flex items-center justify-center order-last lg:order-first">
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      className="group relative w-full rounded-2xl overflow-hidden border border-gray-100 shadow-sm bg-white"
                    >
                      <motion.img
                        src="/images/about/stealth_coating.jpg"
                        alt="5-Layer Adaptive Stealth Coating System"
                        className="w-full h-auto object-contain rounded-2xl"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.5, ease: smoothEase }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl" />
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileHover={{ opacity: 1, y: 0 }}
                        className="absolute bottom-4 left-4 right-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                      >
                        <Shield className="w-4 h-4 text-white drop-shadow" />
                        <span className="text-xs font-bold text-white drop-shadow">Adaptive Stealth System</span>
                      </motion.div>
                    </motion.div>
                  </div>

                  <div className="lg:col-span-7 space-y-5">
                    <div className="space-y-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-primary">Challenge 02</span>
                      <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-heading text-gray-900 leading-tight">
                        5-Layer Adaptive Stealth Coating System
                      </h3>
                      <p className="text-sm text-gray-500">Click a layer to explore its function.</p>
                    </div>
                    <div className="space-y-2">
                      {coatingLayers.map((layer, i) => (
                        <motion.button
                          key={layer.num}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.07, duration: 0.4 }}
                          whileHover={{ scale: 1.01, x: 2 }}
                          whileTap={{ scale: 0.99 }}
                          onClick={() => setActiveLayer(activeLayer === layer.num ? null : layer.num)}
                          className={`w-full text-left rounded-xl border px-4 py-3 transition-all duration-300 ${layer.color} ${layer.accent} ${layer.textColor}`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <span className="text-xs font-black opacity-60 w-5">{layer.num}</span>
                              <span className="text-sm font-bold">{layer.label}</span>
                            </div>
                            <motion.span
                              animate={{ rotate: activeLayer === layer.num ? 90 : 0 }}
                              transition={{ duration: 0.2 }}
                              className="text-lg opacity-60 leading-none"
                            >
                              â€º
                            </motion.span>
                          </div>
                          <AnimatePresence>
                            {activeLayer === layer.num && (
                              <motion.p
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.25 }}
                                className="overflow-hidden text-xs mt-2 ml-8 opacity-80 leading-relaxed"
                              >
                                {layer.desc}
                              </motion.p>
                            )}
                          </AnimatePresence>
                        </motion.button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>
        </div>
      </motion.section>

      {/* 4. AI-DRIVEN MATERIAL SCIENCE */}
      <motion.section
        custom={3}
        initial="hidden"
        animate="visible"
        variants={sectionVariants}
        className="container-main py-12 px-4 relative z-10"
      >
        <Reveal>
          <div className="relative bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 rounded-[2rem] p-8 sm:p-12 lg:p-14 overflow-hidden shadow-2xl">

            {/* Animated orbs */}
            <motion.div
              className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-violet-600/20 blur-3xl pointer-events-none"
              animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute -bottom-20 -right-10 w-96 h-96 rounded-full bg-cyan-500/15 blur-3xl pointer-events-none"
              animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.7, 0.4] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            />

            {/* Dot grid */}
            <div
              className="absolute inset-0 pointer-events-none z-0 opacity-10"
              style={{ backgroundImage: "radial-gradient(circle, #a78bfa 1px, transparent 1px)", backgroundSize: "32px 32px" }}
            />

            <div className="relative z-10 space-y-12">
              {/* Header */}
              <div className="text-left space-y-3">
                <motion.span
                  initial={{ opacity: 0, y: -10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="inline-block text-xs font-bold uppercase tracking-[0.25em] text-violet-400 bg-violet-400/10 border border-violet-400/20 px-4 py-1.5 rounded-full"
                >
                  Our Framework
                </motion.span>
                <motion.h2
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="text-2xl sm:text-3xl lg:text-4xl font-bold font-heading text-white tracking-tight"
                >
                  AI-Driven Material Science
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="text-sm sm:text-base text-slate-400 max-w-2xl leading-relaxed"
                >
                  We combine data, physics and engineering to create a closed-loop framework for accelerated materials innovation.
                </motion.p>
              </div>

              {/* Pipeline Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
                {pipelineSteps.map((step, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1, duration: 0.5 }}
                    whileHover={{ y: -6, scale: 1.03 }}
                    className="relative group flex flex-col gap-4 bg-white/5 border border-white/10 hover:border-white/25 rounded-2xl p-5 backdrop-blur-sm transition-colors duration-300 cursor-default"
                  >
                    {idx < pipelineSteps.length - 1 && (
                      <div className="hidden lg:block absolute -right-3 top-8 z-20 text-white/30 text-xl font-bold">â€º</div>
                    )}
                    <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg flex-shrink-0`}>
                      <step.icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white mb-1 font-heading">{step.title}</h4>
                      <p className="text-xs text-slate-400 leading-relaxed">{step.desc}</p>
                    </div>
                    <span className="absolute top-4 right-4 text-[10px] font-black text-white/20">0{idx + 1}</span>
                  </motion.div>
                ))}
              </div>

              {/* Bottom stats */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="grid grid-cols-2 gap-4 border-t border-white/10 pt-8 max-w-lg mx-auto w-full"
              >
                {[
                  { value: "10Ã—", label: "Faster Discovery", icon: Zap },
                  { value: "5", label: "Research Domains", icon: Sparkles },
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ y: -3, scale: 1.03 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    className="text-center group cursor-default"
                  >
                    <div className="flex justify-center mb-2">
                      <stat.icon className="w-4 h-4 text-violet-400/60 group-hover:text-violet-400 transition-colors duration-300" />
                    </div>
                    <div className="text-2xl sm:text-3xl font-black text-white font-heading">{stat.value}</div>
                    <div className="text-xs text-slate-500 mt-1 font-medium group-hover:text-slate-400 transition-colors duration-300">{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </div>

          </div>
        </Reveal>
      </motion.section>

      {/* 5. OUR TEAM */}
      <motion.section
        custom={4}
        initial="hidden"
        animate="visible"
        variants={sectionVariants}
        className="container-main py-12 sm:py-16 lg:py-20 px-4 relative z-10"
      >
        <Reveal>
          <div className="text-center space-y-3 mb-8 sm:mb-10">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-gray-900 tracking-tight">
              Our Team
            </h2>
            <div className="w-16 h-1 bg-primary mx-auto rounded-full mt-4" />
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              A diverse group of scientists, engineers and researchers united by a common mission.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: smoothEase }}
            whileHover={{ y: -3, boxShadow: "0 20px 50px rgba(36, 45, 80, 0.08)" }}
            className="relative overflow-hidden rounded-[2rem] bg-white border border-gray-100 p-3 sm:p-4 shadow-md transition-shadow duration-500"
          >
            <div className="relative w-full overflow-hidden rounded-xl">
              <motion.img
                src="/images/team_group.png"
                alt="Crystal Paradigm Research Team"
                className="w-full h-auto object-cover object-center"
                whileHover={{ scale: 1.015 }}
                transition={{ duration: 0.6, ease: smoothEase }}
                loading="lazy"
              />
            </div>
          </motion.div>
        </Reveal>
      </motion.section>

    </main>
  );
}

