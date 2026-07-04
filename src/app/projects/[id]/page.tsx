"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { 
  ArrowLeft, Shield, FileSearch, ShieldCheck, 
  Check, Play, Circle, Calendar, Briefcase 
} from "lucide-react";
import { projects } from "@/data/projects";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const tabs = ["Overview", "Milestones", "Data & Resources", "Insights"];

export default function ProjectDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = Number(params.id);

  // Find current project
  const project = projects.find((p) => p.id === id);

  // State for active tab
  const [activeTab, setActiveTab] = useState("Overview");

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
    <main className="min-h-screen px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pt-28 sm:pt-36 pb-16 print:pt-4">
      
      {/* Top Header Actions */}
      <div className="flex items-center justify-between mb-8 print:hidden">
        <Link 
          href="/projects" 
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-soft transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Projects
        </Link>
      </div>

      {/* Project Title Block & Hero Image */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-12">
        {/* Left: Project title and details */}
        <div className="lg:col-span-7 text-left">
          <Reveal>
            <div className="flex items-center gap-3 mb-4">
              <span className={cn(
                "px-3 py-1 text-xs font-semibold rounded-full",
                project.status === "Ongoing" ? "bg-primary/10 text-primary" : "bg-green-100 text-green-700"
              )}>
                {project.status}
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-500">
                <Briefcase className="w-4 h-4 text-gray-400" />
                {project.category}
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="text-4xl sm:text-5xl font-bold font-heading text-gray-900 tracking-tight leading-tight mb-4">
              {project.title}
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="text-lg text-gray-600 leading-relaxed max-w-2xl">
              {project.subtitle}
            </p>
          </Reveal>
        </div>

        {/* Right: Project Image */}
        <div className="lg:col-span-5 w-full">
          <Reveal delay={0.3} className="relative h-64 sm:h-80 rounded-3xl overflow-hidden shadow-md border border-gray-100 bg-gray-50">
            <img 
              src={project.image} 
              alt={project.title} 
              className="w-full h-full object-cover"
            />
          </Reveal>
        </div>
      </div>

      {/* Progress & Meta metrics (3 Cards - Team Members removed) */}
      <Reveal delay={0.4}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-12">
          
          {/* Progress Card */}
          <div className="glass-card p-6 rounded-2xl border border-gray-100 flex flex-col justify-between shadow-sm text-left">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Project Progress</span>
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <ShieldCheck className="w-4 h-4" />
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold font-heading text-gray-900 mb-2">{project.progress}%</div>
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full animate-progress" style={{ width: `${project.progress}%` }}></div>
              </div>
            </div>
          </div>

          {/* Start Date Card */}
          <div className="glass-card p-6 rounded-2xl border border-gray-100 flex flex-col justify-between shadow-sm text-left">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Start Date</span>
              <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-500">
                <Calendar className="w-4 h-4" />
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold font-heading text-gray-900">{project.startDate}</div>
            </div>
          </div>

          {/* Completion Date Card */}
          <div className="glass-card p-6 rounded-2xl border border-gray-100 flex flex-col justify-between shadow-sm text-left">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                {project.status === "Completed" ? "Completed Date" : "Est. Completion"}
              </span>
              <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-500">
                <Calendar className="w-4 h-4" />
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold font-heading text-gray-900">{project.completionDate}</div>
            </div>
          </div>

        </div>
      </Reveal>

      {/* Tabs Navigation (Team & Publications tabs removed) */}
      <div className="border-b border-gray-200 mb-10 overflow-x-auto scrollbar-none print:hidden">
        <div className="flex gap-8 min-w-max pb-0.5">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "pb-4 text-sm font-semibold border-b-2 transition-all relative",
                activeTab === tab
                  ? "border-primary text-primary"
                  : "border-transparent text-gray-500 hover:text-gray-900"
              )}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Contents */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Main Left Content Panel */}
        <div className="lg:col-span-8 flex flex-col gap-8">
          {activeTab === "Overview" && (
            <>
              {/* About Project Block */}
              <Reveal>
                <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm text-left">
                  <h3 className="text-xl font-bold font-heading text-gray-900 mb-4">About This Project</h3>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    {project.about}
                  </p>

                  <h4 className="text-md font-bold font-heading text-gray-800 mt-8 mb-4">Key Objectives</h4>
                  <ul className="space-y-3">
                    {project.objectives.map((objective, idx) => (
                      <li key={idx} className="flex gap-3 text-sm sm:text-base text-gray-600">
                        <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 mt-0.5">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                        {objective}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              {/* Milestone Progress Timeline */}
              <Reveal delay={0.1}>
                <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm text-left">
                  <h3 className="text-xl font-bold font-heading text-gray-900 mb-10">Milestone Progress</h3>
                  
                  {/* Timeline Row Container */}
                  <div className="flex flex-col md:flex-row justify-between items-stretch md:items-start gap-8 md:gap-0 md:px-2 py-4">
                    {project.milestones.map((milestone, idx) => {
                      const isCompleted = milestone.status === "Completed";
                      const isInProgress = milestone.status === "In Progress";
                      const isLast = idx === project.milestones.length - 1;
                      
                      return (
                        <div key={idx} className="flex md:flex-col items-start md:items-center gap-4 md:gap-4 flex-1 relative group">
                          
                          {/* Connecting Line (Desktop) */}
                          {!isLast && (
                            <div className={cn(
                              "hidden md:block absolute left-[calc(50%+20px)] w-[calc(100%-40px)] top-[20px] h-0.5 z-0 transition-colors duration-300",
                              isCompleted ? "bg-primary" : "bg-gray-200"
                            )} />
                          )}

                          {/* Connecting Line (Mobile) */}
                          {!isLast && (
                            <div className={cn(
                              "md:hidden absolute left-[20px] top-[40px] bottom-[-32px] w-0.5 z-0 transition-colors duration-300",
                              isCompleted ? "bg-primary" : "bg-gray-200"
                            )} />
                          )}

                          {/* Indicator Circle */}
                          <div className={cn(
                            "w-10 h-10 rounded-full flex items-center justify-center border shadow-sm transition-all bg-white z-10 flex-shrink-0",
                            isCompleted ? "bg-primary border-primary text-white" : "",
                            isInProgress ? "bg-white border-primary text-primary ring-4 ring-primary/10" : "",
                            milestone.status === "Pending" ? "border-gray-200 text-gray-400" : ""
                          )}>
                            {isCompleted && <Check className="w-4 h-4" />}
                            {isInProgress && <Play className="w-4 h-4 fill-primary text-primary" />}
                            {milestone.status === "Pending" && <Circle className="w-4 h-4" />}
                          </div>
                          
                          {/* Label Block */}
                          <div className="text-left md:text-center mt-1 md:mt-0 md:px-2">
                            <h4 className="text-sm font-bold text-gray-900 leading-tight">{milestone.title}</h4>
                            <div className={cn(
                              "text-xs font-semibold mt-1",
                              isCompleted ? "text-green-600" : "",
                              isInProgress ? "text-primary" : "",
                              milestone.status === "Pending" ? "text-gray-400" : ""
                            )}>
                              {milestone.status}
                            </div>
                            <div className="text-[10px] text-gray-400 mt-0.5">{milestone.date}</div>
                          </div>

                        </div>
                      );
                    })}
                  </div>
                </div>
              </Reveal>

              {/* Bottom Cards: Key Metrics, Latest Updates, Related Publications */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Key Metrics */}
                <Reveal delay={0.2}>
                  <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm h-full flex flex-col justify-between text-left">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-4">Key Metrics</h4>
                    <div className="space-y-4">
                      {project.metrics.map((m, idx) => (
                        <div key={idx} className="flex items-baseline justify-between border-b border-gray-50 pb-2">
                          <span className="text-xs font-medium text-gray-500">{m.label}</span>
                          <span className="text-lg font-bold text-primary font-heading">{m.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>

                {/* Latest Updates */}
                <Reveal delay={0.3}>
                  <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm h-full flex flex-col justify-between text-left">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-4">Latest Updates</h4>
                    <div className="flex-grow">
                      <p className="text-sm text-gray-700 font-medium mb-2 leading-relaxed">
                        {project.latestUpdate.text}
                      </p>
                      <span className="text-xs text-gray-400">{project.latestUpdate.date}</span>
                    </div>
                    <Link 
                      href={`/projects/${project.id}/updates`}
                      className="text-primary font-bold text-xs hover:text-primary-soft mt-6 flex items-center gap-1 w-fit"
                    >
                      View All Updates &rarr;
                    </Link>
                  </div>
                </Reveal>

                {/* Related Publications */}
                <Reveal delay={0.4}>
                  <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm h-full flex flex-col justify-between text-left">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-4">Related Publications</h4>
                    <div className="flex-grow">
                      <h5 className="text-sm font-bold text-gray-900 group-hover:text-primary transition-colors line-clamp-2 leading-relaxed">
                        {project.relatedPublication.title}
                      </h5>
                      <p className="text-xs text-gray-500 mt-1">
                        {project.relatedPublication.journal}, {project.relatedPublication.year}
                      </p>
                    </div>
                    <Link 
                      href={project.relatedPublication.link} 
                      className="text-primary font-bold text-xs hover:text-primary-soft mt-6 flex items-center gap-1 w-fit"
                    >
                      View Publication &rarr;
                    </Link>
                  </div>
                </Reveal>

              </div>
            </>
          )}

          {activeTab === "Milestones" && (
            <Reveal>
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm text-left">
                <h3 className="text-xl font-bold font-heading text-gray-900 mb-6">Detailed Milestones</h3>
                <div className="space-y-6">
                  {project.milestones.map((m, idx) => (
                    <div key={idx} className="flex items-start gap-4 border-b border-gray-50 pb-4 last:border-0 last:pb-0">
                      <div className={cn(
                        "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5",
                        m.status === "Completed" ? "bg-green-100 text-green-700" : "",
                        m.status === "In Progress" ? "bg-primary/10 text-primary animate-pulse" : "",
                        m.status === "Pending" ? "bg-gray-100 text-gray-400" : ""
                      )}>
                        {m.status === "Completed" && <Check className="w-4 h-4" />}
                        {m.status === "In Progress" && <Play className="w-3.5 h-3.5 fill-primary" />}
                        {m.status === "Pending" && <Circle className="w-3.5 h-3.5" />}
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-gray-900">{m.title}</h4>
                        <p className="text-sm text-gray-500 mt-0.5">Status: <span className="font-semibold text-gray-700">{m.status}</span></p>
                        <p className="text-xs text-gray-400 mt-1">Expected: {m.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          )}

          {activeTab === "Data & Resources" && (
            <Reveal>
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm text-left">
                <h3 className="text-xl font-bold font-heading text-gray-900 mb-4">Datasets & Simulation Code</h3>
                <p className="text-sm text-gray-600 font-semibold italic">
                  will be given as per request
                </p>
              </div>
            </Reveal>
          )}

          {activeTab === "Insights" && (
            <Reveal>
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm text-left">
                <h3 className="text-xl font-bold font-heading text-gray-900 mb-4">Research Insights</h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-6">
                  Key observations and takeaways derived during the project's execution.
                </p>
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-primary/5 border border-primary/10">
                    <h4 className="text-sm font-bold text-primary mb-1">Synergistic Doping Effects</h4>
                    <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                      Co-doping transition metal sites with Al and Mn significantly mitigates phase transition fatigue during high-voltage cycling, showing a 15% improvement in structural stability.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-indigo-50/50 border border-indigo-100">
                    <h4 className="text-sm font-bold text-indigo-700 mb-1">Model Accuracy & Generalizability</h4>
                    <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                      Using Graph Neural Networks trained on DFT relaxations allows us to screen candidate compounds 10,000x faster than first-principles methods with an average error rate under 2.5%.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          )}
        </div>

        {/* Sidebar: Technologies Used */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Sidebar Card: Technologies List */}
          <Reveal delay={0.2}>
            <div className="glass-card rounded-2xl p-6 border border-gray-100 shadow-sm text-left">
              <h3 className="text-lg font-bold font-heading text-gray-900 mb-4">Technologies Used</h3>
              <div className="flex flex-col gap-3">
                {project.technologies.map((tech, idx) => (
                  <div 
                    key={idx} 
                    className="flex items-center gap-3 p-3 rounded-xl border border-gray-50 bg-white hover:bg-gray-50 transition-colors shadow-sm text-sm font-semibold text-gray-700"
                  >
                    <div className="w-6 h-6 rounded-lg bg-primary/10 flex items-center justify-center text-primary text-xs font-bold">
                      {idx + 1}
                    </div>
                    {tech}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

        </div>

      </div>

      {/* Bottom Layout - full technology tags list */}
      <Reveal delay={0.5} className="mt-12 pt-8 border-t border-gray-100 text-left print:hidden">
        <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Technologies Used</h4>
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span 
              key={tech} 
              className="px-4 py-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 transition-colors text-sm font-semibold text-gray-700 shadow-sm"
            >
              {tech}
            </span>
          ))}
        </div>
      </Reveal>

    </main>
  );
}
