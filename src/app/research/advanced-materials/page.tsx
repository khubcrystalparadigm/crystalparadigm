"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";

// Scoped styles
import "./advancedMaterials.css";

// Page-level effects
import { CursorGlow } from "@/components/advanced-materials/CursorGlow";

// Sections
import { AeroHero } from "@/components/advanced-materials/AeroHero";

import { ChallengeOne } from "@/components/advanced-materials/ChallengeOne";
import { ChallengeTwo } from "@/components/advanced-materials/ChallengeTwo";
import { ResearchPhilosophy } from "@/components/advanced-materials/ResearchPhilosophy";
import { AeroContact } from "@/components/advanced-materials/AeroContact";

export default function AerospaceMaterialsPage() {
  return (
    <div className="min-h-screen relative overflow-hidden bg-transparent pb-16">
      {/* Back to research bar */}
      <div className="container-main section-padding pt-32 pb-0 relative z-20">
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex"
        >
          <Link
            href="/research"
            className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-primary hover:text-primary-soft transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Research
          </Link>
        </motion.div>
      </div>

      {/* Stacking sections */}
      <div className="relative z-10">
        <AeroHero />

        <div className="container-main section-padding py-24">
          <div className="mb-10 w-full">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-text-primary mb-4">
              Research in Aerospace materials
            </h2>
            <p className="text-text-secondary/80 leading-relaxed text-sm sm:text-base w-full">
              Beyond energy storage, we apply our AI-driven materials science to the aerospace sector, engineering ultra-high-temperature alloys and advanced thermal coatings. Our methodology accelerates the discovery of lightweight, highly resilient materials built to withstand the extreme environments of next-generation aviation.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch mb-16">
            <ChallengeOne />
            <ChallengeTwo />
          </div>
        </div>
        <AeroContact />
      </div>
    </div>
  );
}
