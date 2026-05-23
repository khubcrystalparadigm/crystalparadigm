"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { smoothEase } from "@/lib/utils";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  duration?: number;
  once?: boolean;
}

export function Reveal({
  children,
  className,
  delay = 0,
  direction = "up",
  duration = 0.8,
  once = true,
}: RevealProps) {
  const directions = {
    up: { y: 36, x: 0 },
    down: { y: -36, x: 0 },
    left: { y: 0, x: 36 },
    right: { y: 0, x: -36 },
  };

  return (
    <motion.div
      className={cn(className)}
      initial={{
        opacity: 0,
        ...directions[direction],
        filter: "blur(10px)",
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        x: 0,
        filter: "blur(0px)",
      }}
      viewport={{ once, margin: "-80px" }}
      transition={{
        duration,
        delay,
        ease: smoothEase,
      }}
    >
      {children}
    </motion.div>
  );
}
