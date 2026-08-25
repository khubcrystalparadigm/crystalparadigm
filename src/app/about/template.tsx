"use client";

import { motion } from "framer-motion";
import { smoothEase } from "@/lib/utils";

export default function AboutTemplate({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.65, ease: smoothEase }}
    >
      {children}
    </motion.div>
  );
}
