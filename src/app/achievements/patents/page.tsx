"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Shield, ExternalLink, FileSearch, ShieldCheck, BadgeCheck, ArrowLeft } from "lucide-react";
import { patents } from "@/data/achievements";
import { Reveal } from "@/components/ui/Reveal";
import { FilterBar } from "@/components/ui/FilterBar";
import { CTASection } from "@/components/ui/CTASection";

const patentStats = [
  { value: "1", label: "Total Patents", subtext: "Filed", icon: Shield },
  { value: "1", label: "Patents Filed", subtext: "With IP offices", icon: ShieldCheck },
];

export default function PatentsPage() {
  // Filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [techAreaFilter, setTechAreaFilter] = useState("");
  const [yearFilter, setYearFilter] = useState("");
  const [sortBy, setSortBy] = useState("Most Recent");

  // Helper to extract year from date string (e.g. "Jan 20, 2024" -> "2024")
  const getYearFromFiledDate = (filedDate: string) => {
    const parts = filedDate.split(",");
    if (parts.length > 1) {
      return parts[1].trim();
    }
    const spaceParts = filedDate.split(" ");
    return spaceParts[spaceParts.length - 1] || "";
  };

  // Get unique filter options dynamically from data
  const statusOptions = useMemo(() => {
    const statuses = new Set(patents.map(p => p.status).filter(Boolean));
    return Array.from(statuses).map(status => ({ label: status, value: status }));
  }, []);

  const techAreaOptions = useMemo(() => {
    const areas = new Set(patents.map(p => p.technologyArea).filter(Boolean));
    return Array.from(areas).map(area => ({ label: area, value: area }));
  }, []);

  const yearOptions = useMemo(() => {
    const years = new Set(patents.map(p => getYearFromFiledDate(p.filed)).filter(Boolean));
    return Array.from(years).sort().reverse().map(yr => ({ label: yr, value: yr }));
  }, []);

  // Filter and Sort Logic
  const filteredPatents = useMemo(() => {
    let result = [...patents];

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.title.toLowerCase().includes(q) ||
        p.inventors.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        (p.applicationNo && p.applicationNo.toLowerCase().includes(q))
      );
    }

    // Status filter
    if (statusFilter) {
      result = result.filter(p => p.status === statusFilter);
    }

    // Technology Area filter
    if (techAreaFilter) {
      result = result.filter(p => p.technologyArea === techAreaFilter);
    }

    // Year filter
    if (yearFilter) {
      result = result.filter(p => getYearFromFiledDate(p.filed) === yearFilter);
    }

    // Sorting
    result.sort((a, b) => {
      const yearA = parseInt(getYearFromFiledDate(a.filed)) || 0;
      const yearB = parseInt(getYearFromFiledDate(b.filed)) || 0;

      if (sortBy === "Most Recent") {
        return yearB - yearA;
      } else {
        return yearA - yearB;
      }
    });

    return result;
  }, [searchQuery, statusFilter, techAreaFilter, yearFilter, sortBy]);

  // CSV Export Logic
  const handleExport = () => {
    const headers = ["Title", "Status", "Application/Patent No", "Filed/Granted Date", "Inventors", "Description", "Technology Area", "Jurisdiction"];
    const rows = filteredPatents.map(p => [
      `"${p.title.replace(/"/g, '""')}"`,
      p.status,
      `"${(p.applicationNo || "").replace(/"/g, '""')}"`,
      p.filed,
      `"${p.inventors.replace(/"/g, '""')}"`,
      `"${p.description.replace(/"/g, '""')}"`,
      `"${(p.technologyArea || "").replace(/"/g, '""')}"`,
      `"${(p.jurisdiction || "").replace(/"/g, '""')}"`
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `crystal_paradigm_patents_${new Date().toISOString().split('T')[0]}.csv`);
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
              Patents
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="text-lg text-gray-600 leading-relaxed max-w-md">
              Innovations protected for a sustainable future through advanced materials and AI.
            </p>
          </Reveal>
        </div>

        {/* Right: Stats Row */}
        <div className="lg:w-2/3">
          <Reveal delay={0.3} className="glass-card rounded-2xl p-6 border border-gray-100 flex justify-around gap-6 shadow-sm max-w-lg lg:ml-auto">
            {patentStats.map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center text-center flex-1 min-w-[120px]">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4">
                  <stat.icon className="w-6 h-6" />
                </div>
                <div className="text-3xl font-bold font-heading text-primary mb-1">{stat.value}</div>
                <div className="text-sm font-bold text-gray-900 mb-1">{stat.label}</div>
                <div className="text-xs text-gray-500">{stat.subtext}</div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>

      {/* Filter Bar */}
      <Reveal delay={0.4}>
        <FilterBar 
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          dropdowns={[
            {
              placeholder: "All Patent Status",
              options: statusOptions,
              selectedValue: statusFilter,
              onChange: setStatusFilter
            },
            {
              placeholder: "All Technology Areas",
              options: techAreaOptions,
              selectedValue: techAreaFilter,
              onChange: setTechAreaFilter
            },
            {
              placeholder: "All Years",
              options: yearOptions,
              selectedValue: yearFilter,
              onChange: setYearFilter
            }
          ]}
          onExport={handleExport}
          itemLabel="patents"
          sortBy={sortBy}
          onSortByChange={setSortBy}
          totalItems={filteredPatents.length}
        />
      </Reveal>

      {/* Patents List */}
      <div className="flex flex-col gap-6">
        {filteredPatents.length > 0 ? (
          filteredPatents.map((patent, idx) => (
            <Reveal key={patent.title} delay={0.1}>
              <div className="glass-card rounded-[1.5rem] p-6 sm:p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col sm:flex-row gap-6 sm:gap-8 group">
                
                {/* Icon */}
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center text-primary border border-gray-100 group-hover:bg-primary/5 transition-colors">
                    <Shield className="w-8 h-8" />
                  </div>
                </div>

                {/* Main Info */}
                <div className="flex-grow flex flex-col">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${
                      patent.status === 'Pending' || patent.status === 'Filed'
                        ? 'bg-amber-100 text-amber-700' 
                        : 'bg-green-100 text-green-700'
                    }`}>
                      {patent.status}
                    </span>
                  </div>
                  
                  <h3 className="text-xl sm:text-2xl font-bold font-heading text-gray-900 mb-6 group-hover:text-primary transition-colors flex-grow">
                    {patent.title}
                  </h3>
                  
                  <a href={patent.link} className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary-soft transition-colors mt-auto text-sm w-fit">
                    View Details
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>

              </div>
            </Reveal>
          ))
        ) : (
          <Reveal>
            <div className="text-center py-16 bg-gray-50/50 rounded-2xl border border-dashed border-gray-200">
              <p className="text-gray-500 font-medium">No patents found matching the criteria.</p>
            </div>
          </Reveal>
        )}
      </div>

      {/* Collaborate With Us banner at the bottom */}
      <section className="py-12 mt-12">
        <CTASection 
          title="Collaborate With Us"
          description="Join us in building the next generation of sustainable energy materials."
          buttonText="Get in Touch"
          buttonHref="/contact"
        />
      </section>
    </main>
  );
}
