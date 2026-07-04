"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Calendar, FileText, CheckCircle2, Award, Zap, Brain, Settings } from "lucide-react";
import { projects } from "@/data/projects";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

// Helper to resolve icon based on update category
const getCategoryIcon = (category: string) => {
  const cat = category.toLowerCase();
  if (cat.includes("ai") || cat.includes("model")) return Brain;
  if (cat.includes("synthesis") || cat.includes("validation")) return Zap;
  if (cat.includes("sim") || cat.includes("dft")) return Settings;
  if (cat.includes("milestone") || cat.includes("kickoff")) return CheckCircle2;
  return FileText;
};

// Helper to resolve category badge styling
const getCategoryBadgeClass = (category: string) => {
  const cat = category.toLowerCase();
  if (cat.includes("ai") || cat.includes("model")) return "bg-primary/10 text-primary";
  if (cat.includes("synthesis") || cat.includes("validation")) return "bg-emerald-100 text-emerald-700";
  if (cat.includes("sim") || cat.includes("dft")) return "bg-indigo-100 text-indigo-700";
  if (cat.includes("milestone") || cat.includes("kickoff")) return "bg-amber-100 text-amber-700";
  return "bg-gray-100 text-gray-700";
};

export default function ProjectUpdatesPage() {
  const params = useParams();
  const id = Number(params.id);

  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center pt-24">
        <h2 className="text-2xl font-bold font-heading mb-4 text-gray-900">Project Not Found</h2>
        <Link href="/projects" className="text-primary font-semibold hover:underline">
          Back to Projects
        </Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto pt-28 sm:pt-36 pb-16">
      
      {/* Back button */}
      <Reveal>
        <Link 
          href={`/projects/${project.id}`} 
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-soft transition-colors mb-6 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to {project.title}
        </Link>
      </Reveal>

      {/* Header */}
      <div className="border-b border-gray-100 pb-8 mb-12 text-left">
        <Reveal delay={0.1}>
          <div className="flex items-center gap-3 mb-3">
            <span className={cn(
              "px-3 py-1 text-xs font-semibold rounded-full",
              project.status === "Ongoing" ? "bg-primary/10 text-primary" : "bg-green-100 text-green-700"
            )}>
              {project.status}
            </span>
            <span className="text-sm font-medium text-gray-500">{project.category}</span>
          </div>
        </Reveal>
        <Reveal delay={0.2}>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-gray-900 tracking-tight mb-4">
            Project Updates & Logs
          </h1>
        </Reveal>
        <Reveal delay={0.3}>
          <p className="text-lg text-gray-600 leading-relaxed">
            Historical log of accomplishments, model runs, and experimental validations for <span className="font-semibold text-gray-900">{project.title}</span>.
          </p>
        </Reveal>
      </div>

      {/* Vertical Timeline Feed */}
      <div className="relative border-l-2 border-gray-100 pl-6 sm:pl-8 ml-4 sm:ml-6 space-y-12 py-4 text-left">
        
        {project.updates && project.updates.map((update, idx) => {
          const Icon = getCategoryIcon(update.category);
          const badgeClass = getCategoryBadgeClass(update.category);
          
          return (
            <Reveal key={idx} delay={idx * 0.1}>
              <div className="relative">
                
                {/* Timeline Circle Node */}
                <div className="absolute -left-[45px] sm:-left-[53px] top-1.5 w-10 h-10 rounded-full bg-white border border-gray-100 shadow-sm flex items-center justify-center text-primary z-10">
                  <Icon className="w-5 h-5" />
                </div>

                {/* Content Card */}
                <div className="glass-card p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow bg-white flex flex-col md:flex-row md:items-start gap-4 justify-between">
                  <div className="flex-grow">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <span className={cn("px-2.5 py-0.5 rounded-full text-xs font-bold", badgeClass)}>
                        {update.category}
                      </span>
                      <span className="text-xs text-gray-400 font-semibold inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {update.date}
                      </span>
                    </div>
                    
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 font-heading">
                      {update.title}
                    </h3>
                    
                    <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                      {update.text}
                    </p>
                  </div>
                </div>

              </div>
            </Reveal>
          );
        })}

      </div>

    </main>
  );
}
