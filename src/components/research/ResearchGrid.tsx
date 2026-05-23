"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FilterTabs } from "@/components/ui/FilterTabs";
import { researchTabs, researchCards } from "@/data/research";
import { ArrowRight } from "lucide-react";

export function ResearchGrid() {
  const [activeTab, setActiveTab] = useState("All");

  const filteredCards =
    activeTab === "All"
      ? researchCards
      : researchCards.filter((card) => card.category === activeTab);

  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <div className="container-main section-padding">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8 sm:mb-12"
        >
          <FilterTabs tabs={researchTabs} activeTab={activeTab} onTabChange={setActiveTab} />
        </motion.div>

        <motion.div layout className="grid sm:grid-cols-2 gap-4 sm:gap-6">
          <AnimatePresence mode="wait">
            {filteredCards.map((card, index) => (
              <motion.div
                key={`${activeTab}-${card.id}`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="group relative overflow-hidden rounded-card bg-white border border-border hover:border-primary/30 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover"
              >
                <div className="grid sm:grid-cols-2 gap-0">
                  <div className="p-5 sm:p-6 lg:p-8 flex flex-col justify-center order-2 sm:order-1">
                    <h3 className="text-lg sm:text-xl font-heading font-semibold mb-4 sm:mb-6">
                      {card.title}
                    </h3>
                    <a
                      href="#"
                      className="inline-flex items-center gap-2 text-sm font-medium text-primary group-hover:gap-3 transition-all"
                    >
                      Learn More
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                  <div className="relative h-48 sm:h-auto overflow-hidden order-1 sm:order-2 bg-background-soft">
                    <motion.img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.04 }}
                      transition={{ duration: 0.4 }}
                      loading="lazy"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
