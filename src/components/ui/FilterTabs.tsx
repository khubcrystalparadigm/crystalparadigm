"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface FilterTabsProps {
  tabs: string[];
  activeTab: string;
  onTabChange: (tab: string) => void;
  className?: string;
}

export function FilterTabs({ tabs, activeTab, onTabChange, className }: FilterTabsProps) {
  return (
    <div className={cn("flex flex-wrap gap-2 sm:gap-3", className)}>
      {tabs.map((tab) => (
        <motion.button
          key={tab}
          onClick={() => onTabChange(tab)}
          className={cn(
            "relative px-4 sm:px-6 py-2 sm:py-2.5 text-sm font-medium rounded-full transition-colors duration-200",
            activeTab === tab
              ? "text-white"
              : "text-text-secondary bg-white border border-border hover:border-primary/30 hover:text-primary"
          )}
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.98 }}
        >
          {activeTab === tab && (
            <motion.div
              layoutId="activeTab"
              className="absolute inset-0 bg-gradient-to-r from-primary to-primary-soft rounded-full"
              transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
            />
          )}
          <span className="relative z-10">{tab}</span>
        </motion.button>
      ))}
    </div>
  );
}
