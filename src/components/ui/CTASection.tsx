"use client";

import { motion } from "framer-motion";
import { Button } from "./Button";
import { cn } from "@/lib/utils";

interface CTASectionProps {
  title: string;
  description: string;
  buttonText: string;
  buttonHref: string;
  className?: string;
  image?: string;
}

export function CTASection({
  title,
  description,
  buttonText,
  buttonHref,
  className,
  image,
}: CTASectionProps) {
  return (
    <motion.div
      className={cn(
        "relative overflow-hidden rounded-card bg-gradient-to-br from-background-soft to-white border border-border p-8 sm:p-12 lg:p-16",
        className
      )}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 lg:gap-12">
        <div className="max-w-xl">
          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-semibold mb-3 sm:mb-4">
            {title}
          </h3>
          <p className="body-text">{description}</p>
        </div>
        <Button href={buttonHref} variant="primary">
          {buttonText}
        </Button>
      </div>
      {image && (
        <div className="absolute right-0 bottom-0 w-64 h-64 opacity-20 pointer-events-none hidden lg:block">
          <img src={image} alt="" className="w-full h-full object-contain" />
        </div>
      )}
      <div className="absolute -top-20 -left-20 w-40 h-40 bg-primary/5 rounded-full blur-[80px]" />
      <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-primary-soft/5 rounded-full blur-[80px]" />
    </motion.div>
  );
}
