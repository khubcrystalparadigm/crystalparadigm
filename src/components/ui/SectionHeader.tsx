"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  label?: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  label,
  title,
  highlight,
  description,
  align = "center",
  className,
}: SectionHeaderProps) {
  const alignClass = align === "center" ? "text-center" : "text-left";

  return (
    <motion.div
      className={cn("max-w-3xl mx-auto mb-12 sm:mb-16 lg:mb-20", alignClass, className)}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, margin: "-100px" }}
      variants={{
        initial: {},
        animate: {
          transition: { staggerChildren: 0.1 },
        },
      }}
    >
      {label && (
        <motion.p
          className="label-text mb-4"
          variants={fadeInUp}
        >
          {label}
        </motion.p>
      )}
      <motion.h2
        className="section-heading"
        variants={fadeInUp}
      >
        {title}{" "}
        {highlight && <span className="gradient-text">{highlight}</span>}
      </motion.h2>
      {description && (
        <motion.p
          className="body-text mt-4 sm:mt-6 max-w-2xl mx-auto"
          variants={fadeInUp}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}
