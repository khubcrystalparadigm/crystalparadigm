"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
}

export function GlassCard({ children, className, hover = true, glow = false }: GlassCardProps) {
  return (
    <motion.div
      className={cn(
        "glass-card rounded-card p-6 sm:p-8",
        hover && "card-hover",
        glow && "relative overflow-hidden",
        className
      )}
      initial="rest"
      whileHover={hover ? "hover" : undefined}
      variants={{
        rest: { y: 0, scale: 1 },
        hover: { y: -6, scale: 1.015 },
      }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
    >
      {glow && (
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/10 rounded-full blur-[60px] pointer-events-none" />
      )}
      {children}
    </motion.div>
  );
}
