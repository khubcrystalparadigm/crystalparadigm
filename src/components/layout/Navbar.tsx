"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { navItems } from "@/data/nav";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      <motion.header
        className={cn(
          "fixed top-3 sm:top-6 left-3 sm:left-6 right-3 sm:right-6 z-50 transition-all duration-300",
          "mx-auto max-w-7xl rounded-full overflow-hidden",
          "bg-slate-100/80 backdrop-blur-md border border-slate-200/60 shadow-sm"
        )}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Ambient Fluid Background */}
        <motion.div
          className="absolute inset-0 z-0 opacity-40 mix-blend-multiply"
          animate={{
            backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
          }}
          transition={{
            duration: 8,
            ease: "linear",
            repeat: Infinity,
          }}
          style={{
            backgroundImage: "radial-gradient(circle at center, #6366f1 0%, transparent 50%)",
            backgroundSize: "200% 200%",
          }}
        />

        <div className="relative z-10 px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center justify-between h-14 sm:h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 sm:gap-3 group">
              <motion.div
                className="relative w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 overflow-hidden flex-shrink-0"
                style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }}
                whileHover={{ rotate: 15, scale: 1.1 }}
                transition={{ duration: 0.3 }}
              >
                <Image 
                  src="/images/logo.png" 
                  alt="Crystal Paradigm Logo"
                  fill
                  className="object-cover"
                  priority
                />
              </motion.div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-base sm:text-lg text-primary leading-tight tracking-tight">
                  CRYSTAL PARADIGM
                </span>
                <span className="text-[10px] sm:text-xs text-primary/70 font-medium tracking-widest uppercase hidden sm:block">
                  WHERE AI MEETS INNOVATION
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1 bg-slate-200/50 p-1 rounded-full border border-slate-300/30">
              {navItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "px-5 py-2 text-sm font-semibold rounded-full transition-all duration-300",
                      active
                        ? "bg-white text-primary shadow-sm"
                        : "text-slate-600 hover:text-primary hover:bg-white/40"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
              
              {/* Contact Button (Integrated into links) */}
              <Link
                href="/contact"
                className={cn(
                  "px-5 py-2 text-sm font-semibold rounded-full transition-all duration-300",
                  isActive("/contact")
                    ? "bg-white text-primary shadow-sm"
                    : "text-slate-600 hover:text-primary hover:bg-white/40"
                )}
              >
                Contact
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 text-primary hover:text-primary/70 transition-colors bg-white/50 rounded-full"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </nav>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div
              className="absolute inset-0 bg-black/20 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              className="absolute top-16 sm:top-20 left-0 right-0 bg-white border-b border-border shadow-lg"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="px-4 py-6 space-y-1">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        "block px-4 py-3 text-base font-medium rounded-lg transition-colors",
                        isActive(item.href)
                          ? "text-primary bg-primary/5"
                          : "text-text-secondary hover:text-primary hover:bg-background-soft"
                      )}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: navItems.length * 0.05 }}
                  className="pt-2"
                >
                  <Link
                    href="/contact"
                    className="block w-full text-center px-4 py-3 bg-gradient-to-r from-primary to-primary-soft text-white font-medium rounded-button"
                  >
                    Contact Us
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
