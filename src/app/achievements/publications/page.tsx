"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { BookOpen, ExternalLink, Award, ArrowLeft } from "lucide-react";
import { publications } from "@/data/achievements";
import { Reveal } from "@/components/ui/Reveal";
import { FilterBar } from "@/components/ui/FilterBar";

const pubStats = [
  { value: "2", badge: "Q1-SCI", label: "Publications", subtext: "", icon: Award },
  { value: "4", badge: null, label: "Under Review", subtext: "In peer-review process", icon: BookOpen },
];

export default function PublicationsPage() {
  // Filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [researchArea, setResearchArea] = useState("");
  const [pubType, setPubType] = useState("");
  const [year, setYear] = useState("");
  const [sortBy, setSortBy] = useState("Most Recent");

  // Handle hash scrolling on load
  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.substring(1);
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 100);
    }
  }, []);

  // Get unique values for filters
  const researchAreas = useMemo(() => {
    const areas = new Set(publications.map(p => p.researchArea).filter(Boolean));
    return Array.from(areas).map(area => ({ label: area, value: area }));
  }, []);

  const pubTypes = useMemo(() => {
    const types = new Set(publications.map(p => p.type).filter(Boolean));
    return Array.from(types).map(type => ({ label: type, value: type }));
  }, []);

  const years = useMemo(() => {
    const yrs = new Set(publications.map(p => p.year).filter(Boolean));
    return Array.from(yrs).sort().reverse().map(yr => ({ label: yr, value: yr }));
  }, []);

  // Filter and sort publications
  const filteredPublications = useMemo(() => {
    let result = [...publications];

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.title.toLowerCase().includes(q) ||
        p.journal.toLowerCase().includes(q) ||
        p.authors.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }

    // Research area filter
    if (researchArea) {
      result = result.filter(p => p.researchArea === researchArea);
    }

    // Publication type filter
    if (pubType) {
      result = result.filter(p => p.type === pubType);
    }

    // Year filter
    if (year) {
      result = result.filter(p => p.year === year);
    }

    // Sorting
    result.sort((a, b) => {
      const yearA = parseInt(a.year) || 0;
      const yearB = parseInt(b.year) || 0;
      
      if (sortBy === "Most Recent") {
        return yearB - yearA;
      } else {
        return a.title.localeCompare(b.title); // fallback alphabetical or oldest year
      }
    });

    // If oldest, we sort by year ascending
    if (sortBy === "Oldest") {
      result.sort((a, b) => (parseInt(a.year) || 0) - (parseInt(b.year) || 0));
    }

    return result;
  }, [searchQuery, researchArea, pubType, year, sortBy]);

  // Export as CSV
  const handleExport = () => {
    const headers = ["Title", "Journal/Repository", "Year", "Authors", "Type", "Status", "Impact Factor / Posted Date", "Citations", "Research Area"];
    const rows = filteredPublications.map(p => [
      `"${p.title.replace(/"/g, '""')}"`,
      `"${p.journal.replace(/"/g, '""')}"`,
      p.year,
      `"${p.authors.replace(/"/g, '""')}"`,
      p.type,
      p.status,
      p.impactFactor,
      p.citations,
      p.researchArea
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `crystal_paradigm_publications_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <main className="min-h-screen px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pt-24 sm:pt-32 pb-12">
      
      {/* Back to Achievements link instead of breadcrumbs */}
      <Reveal>
        <Link 
          href="/achievements" 
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-soft transition-colors mb-6 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Achievements
        </Link>
      </Reveal>

      {/* Header Section */}
      <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-16 mb-16">
        
        {/* Left: Title & Subtitle */}
        <div className="lg:w-1/3">
          <Reveal delay={0.1}>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading text-gray-900 tracking-tight leading-tight mb-6">
              Publications
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="text-lg text-gray-600 leading-relaxed max-w-md">
              High-impact research contributions advancing the frontiers of AI-driven materials science.
            </p>
          </Reveal>
        </div>

        {/* Right: Two stat cards matching AchievementsHero style */}
        <div className="lg:w-2/3 grid grid-cols-2 gap-3 sm:gap-5 w-full">
          {pubStats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + idx * 0.12, duration: 0.5 }}
              className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-7 border border-indigo-50 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-all duration-300 group relative overflow-hidden"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-indigo-50/80 flex items-center justify-center text-primary mb-3 sm:mb-5 group-hover:scale-105 transition-transform duration-300">
                <stat.icon className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2]" />
              </div>
              <div className="flex items-center justify-center gap-1.5 sm:gap-2 mb-2 sm:mb-3">
                <span className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-primary leading-none">
                  {stat.value}
                </span>
                {stat.badge && (
                  <span className="bg-primary text-white text-[10px] sm:text-[11px] font-bold px-2 sm:px-2.5 py-0.5 rounded-md shadow-xs">
                    {stat.badge}
                  </span>
                )}
              </div>
              <div className="text-xs sm:text-sm font-bold text-slate-900 mb-0.5">{stat.label}</div>
              {stat.subtext && <div className="text-[10px] sm:text-xs text-slate-400 font-medium">{stat.subtext}</div>}
            </motion.div>
          ))}
        </div>
      </div>


      {/* Publications List */}
      <div className="flex flex-col gap-6">
        {filteredPublications.length > 0 ? (
          filteredPublications.map((pub, idx) => (
            <Reveal key={pub.title} delay={0.1}>
              <div 
                id={pub.researchArea ? pub.researchArea.toLowerCase().replace(/[^a-z0-9]+/g, '-') : undefined}
                className="glass-card scroll-mt-32 rounded-[1.5rem] p-6 sm:p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col sm:flex-row gap-6 sm:gap-8 group"
              >
                
                {/* Icon */}
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center text-primary border border-gray-100 group-hover:bg-primary/5 transition-colors">
                    <BookOpen className="w-8 h-8" />
                  </div>
                </div>

                {/* Main Info */}
                <div className="flex-grow flex flex-col">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-purple-100/80 text-purple-700 border border-purple-200/60">
                      {pub.type}
                    </span>
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${
                      pub.status === 'Under Review'
                        ? 'bg-amber-100/80 text-amber-700 border border-amber-200/60'
                        : pub.status === 'Preprint'
                        ? 'bg-gray-100 text-gray-700 border border-gray-200'
                        : 'bg-emerald-100/80 text-emerald-700 border border-emerald-200/60'
                    }`}>
                      {pub.status}
                    </span>
                  </div>
                  
                  <h3 className="text-xl sm:text-2xl font-bold font-heading text-gray-900 mb-4 group-hover:text-primary transition-colors">
                    {pub.title}
                  </h3>

                  {pub.authors && (
                    <div className="text-sm font-medium text-gray-600 flex-grow">
                      <div className="text-[10px] uppercase tracking-wider font-bold text-gray-400 mb-1">
                        Authors
                      </div>
                      <div className="text-gray-800 font-semibold leading-relaxed">{pub.authors}</div>
                    </div>
                  )}

                  {/* Learn More Button — only for Published papers */}
                  {pub.status === "Published" && pub.link && pub.link !== "#" && (
                    <a
                      href={pub.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 mt-4 text-sm font-semibold text-primary hover:text-primary-soft transition-colors group/link"
                    >
                      Learn More
                      <ExternalLink className="w-4 h-4 group-hover/link:translate-x-0.5 transition-transform" />
                    </a>
                  )}
                </div>

              </div>
            </Reveal>
          ))
        ) : (
          <Reveal>
            <div className="text-center py-16 bg-gray-50/50 rounded-2xl border border-dashed border-gray-200">
              <p className="text-gray-500 font-medium">No publications found matching the criteria.</p>
            </div>
          </Reveal>
        )}
      </div>
      
    </main>
  );
}
