"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FilterTabs } from "@/components/ui/FilterTabs";
import { projectTabs, projects } from "@/data/projects";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function ProjectList() {
  const [activeTab, setActiveTab] = useState("All");

  const filteredProjects =
    activeTab === "All"
      ? projects
      : projects.filter((p) => p.status === activeTab);

  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <div className="container-main section-padding">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8 sm:mb-12"
        >
          <FilterTabs tabs={projectTabs} activeTab={activeTab} onTabChange={setActiveTab} />
        </motion.div>

        <div className="space-y-4 sm:space-y-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-card bg-white border border-border hover:border-primary/30 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover"
              >
                <div className="grid sm:grid-cols-12 gap-0">
                  <div className="sm:col-span-4 relative h-48 sm:h-56 lg:h-64 overflow-hidden bg-background-soft">
                    <motion.img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.04 }}
                      transition={{ duration: 0.4 }}
                      loading="lazy"
                    />
                  </div>
                  <div className="sm:col-span-8 p-5 sm:p-6 lg:p-8 flex flex-col justify-center">
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <h3 className="text-lg sm:text-xl lg:text-2xl font-heading font-semibold">
                        {project.title}
                      </h3>
                      <span
                        className={cn(
                          "px-3 py-1 text-xs font-medium rounded-full",
                          project.status === "Ongoing"
                            ? "bg-primary/10 text-primary"
                            : "bg-green-50 text-green-600"
                        )}
                      >
                        {project.status}
                      </span>
                    </div>
                    <p className="text-sm sm:text-base text-text-secondary mb-4 sm:mb-6">
                      {project.description}
                    </p>
                    <Link
                      href={`/projects/${project.id}`}
                      className="inline-flex items-center gap-2 text-sm font-medium text-primary group-hover:gap-3 transition-all w-fit"
                    >
                      View Project
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
