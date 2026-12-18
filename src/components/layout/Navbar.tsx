"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Atom, Zap, Magnet, Battery, Plane, FlaskConical, Sun, Award, BookOpen, FileText } from "lucide-react";
import { navItems } from "@/data/nav";
import { cn } from "@/lib/utils";

const researchDropdown = [
  {
    label: "Lithium-Ion Battery",
    href: "/research/lithium-ion",
    icon: Battery,
    desc: "Next-gen energy storage",
    color: "from-amber-500/20 to-orange-500/20",
    iconColor: "text-amber-600",
  },
  {
    label: "Solid State Battery",
    href: "/research/solid-state",
    icon: Zap,
    desc: "Solid electrolyte systems",
    color: "from-blue-500/20 to-cyan-500/20",
    iconColor: "text-blue-600",
  },
  {
    label: "Magnetic Hyperthermia",
    href: "/research/magnetic-hyperthermia",
    icon: Magnet,
    desc: "Biomedical nanoparticles",
    color: "from-purple-500/20 to-violet-500/20",
    iconColor: "text-purple-600",
  },
  {
    label: "Super Capacitors",
    href: "/research/supercapacitors",
    icon: FlaskConical,
    desc: "High-power energy storage",
    color: "from-emerald-500/20 to-green-500/20",
    iconColor: "text-emerald-600",
  },
  {
    label: "Aerospace",
    href: "/research/advanced-materials",
    icon: Plane,
    desc: "High-performance aerospace materials",
    color: "from-rose-500/20 to-pink-500/20",
    iconColor: "text-rose-600",
  },
  {
    label: "Solar Cells",
    href: "/research/solar-cells",
    icon: Sun,
    desc: "Next-gen tandem photovoltaics",
    color: "from-yellow-500/20 to-amber-500/20",
    iconColor: "text-yellow-600",
  },
];

const achievementsDropdown = [
  {
    label: "Publications",
    href: "/achievements/publications",
    icon: BookOpen,
    desc: "Peer-reviewed research",
    color: "from-sky-500/20 to-blue-500/20",
    iconColor: "text-sky-600",
  },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const pathname = usePathname();
  const dropdownTimeout = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const handleDropdownEnter = (key: string) => {
    if (dropdownTimeout.current) clearTimeout(dropdownTimeout.current);
    setActiveDropdown(key);
  };

  const handleDropdownLeave = () => {
    dropdownTimeout.current = setTimeout(() => setActiveDropdown(null), 150);
  };

  // Items that have dropdowns
  const hasDropdown = (label: string) => label === "Research";

  const getDropdownItems = (label: string) => researchDropdown;

  return (
    <>
      <motion.header
        className={cn(
          "fixed top-3 sm:top-6 left-3 sm:left-6 right-3 sm:right-6 z-50",
          "mx-auto max-w-7xl rounded-full overflow-visible",
          "transition-all duration-500",
          scrolled
            ? "bg-white/80 backdrop-blur-xl border border-slate-200/80 shadow-lg shadow-slate-900/10"
            : "bg-slate-100/70 backdrop-blur-md border border-slate-200/50 shadow-sm"
        )}
        initial={{ y: -120, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Animated shimmer border on scroll */}
        <AnimatePresence>
          {scrolled && (
            <motion.div
              className="absolute inset-0 rounded-full pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, rgba(99,102,241,0.15) 50%, transparent 100%)",
                backgroundSize: "200% 100%",
              }}
            />
          )}
        </AnimatePresence>

        {/* Ambient gradient pulse */}
        <motion.div
          className="absolute inset-0 rounded-full z-0 opacity-30 pointer-events-none"
          animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
          transition={{ duration: 10, ease: "linear", repeat: Infinity }}
          style={{
            backgroundImage:
              "radial-gradient(circle at center, #6366f1 0%, transparent 60%)",
            backgroundSize: "200% 200%",
          }}
        />

        <div className="relative z-10 px-4 sm:px-5 lg:px-8">
          <nav className="flex items-center justify-between h-14 sm:h-16 lg:h-20">
            {/* ── Logo ── */}
            <Link href="/" className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
              <div className="relative w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-full overflow-hidden border border-primary/20 shadow-sm flex-shrink-0 bg-white">
                <Image
                  src="/images/logo.png"
                  alt="CrystalParadigm Logo"
                  fill
                  className="object-cover rounded-full"
                  priority
                />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-base sm:text-lg text-primary leading-tight tracking-tight">
                  CRYSTALPARADIGM
                </span>
                <span className="text-[10px] sm:text-xs text-primary/70 font-semibold tracking-widest uppercase hidden sm:block">
                  ai meets material science
                </span>
              </div>
            </Link>

            {/* ── Desktop Navigation ── */}
            <div className="hidden lg:flex items-center gap-0.5 bg-slate-200/50 p-1 rounded-full border border-slate-300/30">
              {navItems.map((item) => {
                const active = isActive(item.href);
                const withDrop = hasDropdown(item.label);

                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={() => {
                      setHoveredItem(item.href);
                      if (withDrop) handleDropdownEnter(item.label);
                    }}
                    onMouseLeave={() => {
                      setHoveredItem(null);
                      if (withDrop) handleDropdownLeave();
                    }}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        "relative flex items-center gap-1 px-4 py-2 text-sm font-semibold rounded-full transition-colors duration-200",
                        active
                          ? "text-primary"
                          : "text-slate-600 hover:text-primary"
                      )}
                    >
                      {/* Per-item fade pill */}
                      <AnimatePresence>
                        {(active || hoveredItem === item.href) && (
                          <motion.div
                            key={item.href + "-pill"}
                            className={cn(
                              "absolute inset-0 rounded-full",
                              active ? "bg-white shadow-sm" : "bg-white/50"
                            )}
                            initial={{ opacity: 0, scale: 0.92 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.92 }}
                            transition={{ duration: 0.18, ease: "easeOut" }}
                          />
                        )}
                      </AnimatePresence>
                      <span className="relative z-10">{item.label}</span>
                      {withDrop && (
                        <motion.span
                          className="relative z-10"
                          animate={{
                            rotate: activeDropdown === item.label ? 180 : 0,
                          }}
                          transition={{ duration: 0.25 }}
                        >
                          <ChevronDown className="w-3.5 h-3.5 opacity-60" />
                        </motion.span>
                      )}
                    </Link>

                    {/* Dropdown */}
                    {withDrop && (
                      <AnimatePresence>
                        {activeDropdown === item.label && (
                          <motion.div
                            className="absolute top-full left-1/2 -translate-x-1/2 pt-3"
                            initial={{ opacity: 0, y: -8, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -8, scale: 0.96 }}
                            transition={{
                              duration: 0.22,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            onMouseEnter={() => handleDropdownEnter(item.label)}
                            onMouseLeave={handleDropdownLeave}
                          >
                            <div
                              className={cn(
                                "bg-white/90 backdrop-blur-xl border border-slate-200/80 rounded-2xl shadow-xl shadow-slate-900/10 p-2 overflow-hidden",
                                item.label === "Research"
                                  ? "w-[340px]"
                                  : "w-[260px]"
                              )}
                            >
                              {/* Top glow line */}
                              <div className="h-[2px] w-full rounded-full mb-2 bg-gradient-to-r from-transparent via-indigo-400/50 to-transparent" />
                              <div className="space-y-1">
                                {getDropdownItems(item.label).map(
                                  (sub, i) => (
                                    <motion.div
                                      key={sub.href}
                                      initial={{ opacity: 0, x: -10 }}
                                      animate={{ opacity: 1, x: 0 }}
                                      transition={{ delay: i * 0.05 }}
                                    >
                                      <Link
                                        href={sub.href}
                                        className={cn(
                                          "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group/sub",
                                          "hover:bg-slate-50 hover:shadow-sm"
                                        )}
                                      >
                                        <div
                                          className={cn(
                                            "w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 bg-gradient-to-br transition-transform duration-200 group-hover/sub:scale-110",
                                            sub.color
                                          )}
                                        >
                                          <sub.icon
                                            className={cn(
                                              "w-4 h-4",
                                              sub.iconColor
                                            )}
                                          />
                                        </div>
                                        <div>
                                          <div className="text-sm font-semibold text-slate-800 group-hover/sub:text-primary transition-colors">
                                            {sub.label}
                                          </div>
                                          <div className="text-xs text-slate-500">
                                            {sub.desc}
                                          </div>
                                        </div>
                                        <motion.div
                                          className="ml-auto text-slate-300 group-hover/sub:text-primary/60 transition-colors"
                                          initial={{ x: 0 }}
                                          whileHover={{ x: 3 }}
                                        >
                                          →
                                        </motion.div>
                                      </Link>
                                    </motion.div>
                                  )
                                )}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    )}
                  </div>
                );
              })}
            </div>



            {/* ── Mobile Menu Button ── */}
            <motion.button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden relative p-2.5 text-primary bg-white/60 hover:bg-white/90 border border-slate-200/60 rounded-full transition-all duration-200 shadow-sm"
              aria-label="Toggle menu"
              whileTap={{ scale: 0.9 }}
            >
              <AnimatePresence mode="wait">
                {mobileOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X className="w-5 h-5" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu className="w-5 h-5" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </nav>
        </div>
      </motion.header>

      {/* ── Mobile Full-screen Drawer ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-black/30 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            {/* Drawer panel */}
            <motion.div
              className="absolute top-[72px] sm:top-[88px] left-3 right-3 bg-white/95 backdrop-blur-xl border border-slate-200/80 rounded-2xl shadow-2xl shadow-slate-900/15 overflow-hidden"
              initial={{ y: -20, opacity: 0, scale: 0.97 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -20, opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Top accent */}
              <div className="h-1 w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />

              <div className="p-4 space-y-1">
                {navItems.map((item, index) => {
                  const active = isActive(item.href);
                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05, duration: 0.3 }}
                    >
                      <Link
                        href={item.href}
                        className={cn(
                          "flex items-center justify-between px-4 py-3.5 text-base font-semibold rounded-xl transition-all duration-200",
                          active
                            ? "bg-primary/8 text-primary border border-primary/15"
                            : "text-slate-700 hover:bg-slate-50 hover:text-primary"
                        )}
                      >
                        <span>{item.label}</span>
                        {active && (
                          <motion.div
                            className="w-2 h-2 rounded-full bg-primary"
                            animate={{ scale: [1, 1.4, 1] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                          />
                        )}
                      </Link>
                    </motion.div>
                  );
                })}

                {/* Mobile Research Quick Links */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: navItems.length * 0.05 + 0.1 }}
                  className="pt-2 border-t border-slate-100"
                >
                  <p className="px-4 py-2 text-xs font-bold uppercase tracking-widest text-slate-400">
                    Research Areas
                  </p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {researchDropdown.map((sub, i) => (
                      <motion.div
                        key={sub.href}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: navItems.length * 0.05 + 0.15 + i * 0.04 }}
                      >
                        <Link
                          href={sub.href}
                          className={cn(
                            "flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium text-slate-700 hover:text-primary transition-all duration-200",
                            `bg-gradient-to-br ${sub.color} hover:shadow-sm`
                          )}
                        >
                          <sub.icon className={cn("w-4 h-4 flex-shrink-0", sub.iconColor)} />
                          <span className="truncate">{sub.label}</span>
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
