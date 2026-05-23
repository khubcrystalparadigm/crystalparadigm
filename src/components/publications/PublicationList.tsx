"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FilterTabs } from "@/components/ui/FilterTabs";
import { publicationTabs, publications } from "@/data/publications";
import { ArrowRight, FileText, Network, Atom, Hexagon, ClipboardList, Brain } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  "file-text": <FileText className="w-6 h-6 text-primary" />,
  network: <Network className="w-6 h-6 text-primary" />,
  atom: <Atom className="w-6 h-6 text-primary" />,
  hexagon: <Hexagon className="w-6 h-6 text-primary" />,
  "clipboard-list": <ClipboardList className="w-6 h-6 text-primary" />,
  brain: <Brain className="w-6 h-6 text-primary" />,
};

export function PublicationList() {
  const [activeTab, setActiveTab] = useState("All");

  const filteredPublications =
    activeTab === "All"
      ? publications
      : publications.filter((p) => p.type === activeTab);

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
          <FilterTabs tabs={publicationTabs} activeTab={activeTab} onTabChange={setActiveTab} />
        </motion.div>

        <div className="space-y-3 sm:space-y-4">
          <AnimatePresence mode="popLayout">
            {filteredPublications.map((pub, index) => (
              <motion.div
                key={pub.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="group flex items-center gap-4 sm:gap-6 p-4 sm:p-6 rounded-card bg-white border border-border hover:border-primary/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  {iconMap[pub.icon]}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm sm:text-base lg:text-lg font-heading font-semibold truncate">
                    {pub.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-text-muted mt-1">
                    {pub.journal}, {pub.year}
                  </p>
                </div>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-sm font-medium text-primary group-hover:gap-3 transition-all flex-shrink-0"
                >
                  <span className="hidden sm:inline">View</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
