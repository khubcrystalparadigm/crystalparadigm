"use client";

import { motion } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline";
  href?: string;
  onClick?: () => void;
  className?: string;
  external?: boolean;
  arrow?: boolean;
}

export function Button({
  children,
  variant = "primary",
  href,
  onClick,
  className,
  external = false,
  arrow = true,
}: ButtonProps) {
  const baseClasses = cn(
    "inline-flex items-center gap-2 font-medium rounded-button transition-all duration-300",
    variant === "primary" && "btn-primary",
    variant === "secondary" && "btn-secondary",
    variant === "outline" && "px-6 py-3 border border-border rounded-button text-text-primary hover:border-primary/40 hover:text-primary transition-all",
    className
  );

  const content = (
    <>
      {children}
      {arrow && (
        <motion.span
          className="inline-flex"
          initial={{ x: 0 }}
          whileHover={{ x: 4 }}
          transition={{ duration: 0.2 }}
        >
          {external ? <ExternalLink className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
        </motion.span>
      )}
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        className={baseClasses}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      onClick={onClick}
      className={baseClasses}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
    >
      {content}
    </motion.button>
  );
}
