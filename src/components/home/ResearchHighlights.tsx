"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const highlights = [
  {
    title: "AI-Designed Cathode Materials",
    description: "Discovering novel cathode compositions with enhanced stability and energy density.",
    image: "/images/1_7_643_Li_Ion_Batteries_Royalty_Free.png",
  },
  {
    title: "Solid-State Electrolytes",
    description: "Machine learning reveals stability, ion-conductivity relationships leading to new electrolytes.",
    image: "/images/2_Chinese_Academy_announced_a_breakthrough.png",
  },
  {
    title: "Degradation Modeling",
    description: "Predicting battery degradation mechanisms for longer life and improved safety.",
    image: "/images/8_Nanoscale_Silver_Coating_Could_Unlock.png",
  },
];

export function ResearchHighlights() {
  return (
    <section className="py-16 sm:py-20 lg:py-28 bg-background-soft/50">
      <div className="container-main section-padding">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Content */}
          <div className="lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2 className="section-heading mb-4 sm:mb-6">
                Research Highlights
              </h2>
              <p className="body-text mb-6 sm:mb-8">
                Explore our latest advancements in AI-accelerated materials discovery.
              </p>
              <Button href="/research" variant="outline" arrow={false}>
                View All Research
              </Button>
            </motion.div>
          </div>

          {/* Right Cards */}
          <div className="lg:col-span-8 grid sm:grid-cols-2 gap-4 sm:gap-6">
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                className={cn(
                  "group relative overflow-hidden rounded-card bg-white border border-border hover:border-primary/30 transition-all duration-300",
                  index === 0 && "sm:col-span-2"
                )}
                initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6 }}
              >
                <div className="p-5 sm:p-6 lg:p-8">
                  <h3 className="text-lg sm:text-xl font-heading font-semibold mb-2 sm:mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-text-secondary mb-4 sm:mb-6">
                    {item.description}
                  </p>
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-all"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
                {item.image && (
                  <div className="relative h-40 sm:h-48 overflow-hidden">
                    <motion.img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.04 }}
                      transition={{ duration: 0.4 }}
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
