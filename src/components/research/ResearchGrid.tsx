"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { researchCards, ResearchCard } from "@/data/research";
import { ArrowRight, Plane, Atom } from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Standard card (used for Li-ion, Solid-State, Hyperthermia, etc.)   */
/* ------------------------------------------------------------------ */
function StandardCard({ card, index = 0 }: { card: ResearchCard; index?: number }) {
  const isSupercapacitor = card.id === 4;
  const isMagneticMaterials = card.id === 3;
  const isSolarCells = card.id === 6;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      viewport={{ once: false, margin: "-80px" }}
      transition={{ duration: 0.55, delay: (index % 2) * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="group relative overflow-hidden rounded-card bg-white border border-border hover:border-primary/30 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover"
    >
      <div className="grid sm:grid-cols-2 gap-0 h-full">
        <div className="p-5 sm:p-6 lg:p-8 flex flex-col justify-center order-2 sm:order-1">
          <h3 className="text-lg sm:text-xl font-heading font-semibold mb-2 sm:mb-3">
            {card.title}
          </h3>
          {card.description && (
            <p className="text-xs sm:text-sm text-text-secondary mb-4">
              {card.description}
            </p>
          )}
          <Link
            href={card.href || "#"}
            className="inline-flex items-center gap-2 text-sm font-medium text-primary group-hover:gap-3 transition-all"
          >
            Learn More
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className={`relative h-48 sm:h-auto overflow-hidden order-1 sm:order-2 bg-white flex items-center justify-center ${card.id === 1 || isSupercapacitor || isMagneticMaterials ? 'p-3' : 'p-0'}`}>
          <motion.img
            src={card.image}
            alt={card.title}
            className={`w-full h-full ${card.id === 1 || isSupercapacitor || isMagneticMaterials || isSolarCells ? 'object-contain' : 'object-cover'} ${isMagneticMaterials ? '-translate-x-4 sm:-translate-x-6 scale-95' : ''}`}
            initial={{ scale: isSolarCells ? 1.15 : 1 }}
            whileHover={{ scale: isSolarCells ? 1.2 : 1.04 }}
            transition={{ duration: 0.4 }}
            loading="lazy"
          />
        </div>
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Premium aerospace card – matches the uploaded design exactly       */
/* ------------------------------------------------------------------ */
function AerospaceCard({ card, index = 0 }: { card: ResearchCard; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      viewport={{ once: false, margin: "-80px" }}
      transition={{ duration: 0.65, delay: (index % 2) * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="group relative overflow-hidden rounded-card bg-white border border-border hover:border-primary/30 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-card-hover"
    >
      <Link href={card.href || "#"} className="block h-full">
        <div className="grid sm:grid-cols-2 gap-0 h-full items-stretch">
          {/* ── Left: Text content ── */}
          <div className="p-4 sm:p-5 lg:p-6 flex flex-col justify-center order-2 sm:order-1 relative z-10">
            {/* Title */}
            <h3 className="mt-3 sm:mt-5 text-lg sm:text-xl font-heading font-bold text-slate-800 leading-tight mb-2">
              {card.title}
            </h3>

            {/* Body */}
            <p className="text-xs sm:text-sm text-text-secondary leading-relaxed mb-4">
              {card.bodyText}
            </p>

            {/* CTA Button */}
            <div className="mt-auto">
              <span className="inline-flex items-center gap-2 text-sm font-medium text-primary group-hover:gap-3 transition-all">
                {card.ctaLabel || "Explore Research"}
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </div>

          {/* ── Right: Turbine image ── */}
          <div className="relative h-40 sm:h-auto min-h-[160px] sm:min-h-[200px] overflow-hidden order-1 sm:order-2 bg-background-soft p-2.5 sm:p-3">
            <motion.img
              src={card.image}
              alt={card.title}
              className="w-full h-full object-cover rounded-xl shadow-sm"
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.5 }}
              loading="lazy"
            />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Grid                                                               */
/* ------------------------------------------------------------------ */
export function ResearchGrid() {
  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <div className="container-main section-padding">
        <motion.div layout className="grid sm:grid-cols-2 gap-4 sm:gap-6">
          <AnimatePresence>
            {researchCards.map((card, index) =>
              card.isPremiumCard ? (
                <AerospaceCard key={card.id} card={card} index={index} />
              ) : (
                <StandardCard key={card.id} card={card} index={index} />
              )
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
