"use client";

import { motion } from "framer-motion";
import { useState } from "react";

interface InfiniteSliderProps {
  children: React.ReactNode;
  gap?: number;
  speedOnHover?: number;
  duration?: number;
  className?: string;
}

export function InfiniteSlider({
  children,
  gap = 24,
  speedOnHover = 40,
  duration = 25,
  className = "",
}: InfiniteSliderProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`overflow-hidden relative w-full ${className}`}
      style={{
        maskImage:
          "linear-gradient(to right, transparent, black 5%, black 95%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent, black 5%, black 95%, transparent)",
      }}
    >
      <motion.div
        className="flex items-center w-max"
        style={{ gap: `${gap}px` }}
        animate={{
          x: ["0%", "-50%"],
        }}
        transition={{
          ease: "linear",
          duration: isHovered ? speedOnHover : duration,
          repeat: Infinity,
          repeatType: "loop",
        }}
      >
        {/* Render children twice for seamless looping */}
        <div className="flex items-center" style={{ gap: `${gap}px` }}>
          {children}
        </div>
        <div className="flex items-center" style={{ gap: `${gap}px` }}>
          {children}
        </div>
      </motion.div>
    </div>
  );
}
