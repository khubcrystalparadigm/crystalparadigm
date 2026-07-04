"use client";

import { Search, Download, ChevronDown } from "lucide-react";

export interface FilterOption {
  label: string;
  value: string;
}

export interface FilterDropdown {
  placeholder: string;
  options: FilterOption[];
  selectedValue: string;
  onChange: (value: string) => void;
}

interface FilterBarProps {
  // Search
  searchQuery?: string;
  onSearchChange?: (val: string) => void;
  
  // Dynamic Dropdowns
  dropdowns?: FilterDropdown[];
  
  // Static Dropdowns (Fallback for Patents placeholder page)
  staticDropdowns?: string[];
  
  // Actions
  onExport?: () => void;
  
  // Footer metrics
  totalItems?: number | string;
  itemLabel: string;
  showFooter?: boolean;
  
  // Sort
  sortBy?: string;
  onSortByChange?: (val: string) => void;
}

export function FilterBar({ 
  searchQuery = "", 
  onSearchChange, 
  dropdowns, 
  staticDropdowns, 
  onExport,
  totalItems,
  itemLabel,
  showFooter = true,
  sortBy = "Most Recent",
  onSortByChange
}: FilterBarProps) {
  return (
    <div className="flex flex-col gap-6 w-full mb-8">
      {/* Top Row: Filters, Search, Export */}
      <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
        
        {/* Dropdowns */}
        <div className="flex flex-wrap items-center gap-3">
          {dropdowns && dropdowns.map((dd, idx) => (
            <div key={idx} className="relative min-w-[160px] flex-grow sm:flex-grow-0">
              <select
                value={dd.selectedValue}
                onChange={(e) => dd.onChange(e.target.value)}
                className="w-full appearance-none px-4 py-2.5 pr-10 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-sm font-medium text-gray-700 transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary cursor-pointer"
              >
                <option value="">{dd.placeholder}</option>
                {dd.options.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          ))}

          {staticDropdowns && staticDropdowns.map((dropdown, idx) => (
            <button 
              key={idx}
              className="flex items-center justify-between gap-2 px-4 py-2.5 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-sm font-medium text-gray-700 transition-colors shadow-sm min-w-[160px]"
            >
              {dropdown}
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </button>
          ))}
        </div>

        {/* Search & Export */}
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 lg:w-auto w-full">
          <div className="relative flex-grow sm:flex-grow-0 sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder={`Search ${itemLabel}...`}
              value={searchQuery}
              onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm shadow-sm transition-all"
            />
          </div>
          <button 
            onClick={onExport}
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-primary/20 bg-primary/5 text-primary hover:bg-primary/10 text-sm font-semibold transition-colors flex-shrink-0 lg:w-auto w-full sm:w-auto"
          >
            Export List
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Bottom Row: Item count and Sort */}
      {showFooter && (
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="text-sm text-gray-500 font-medium">
            {totalItems !== undefined && `Showing ${totalItems} ${itemLabel}`}
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-gray-500">Sort by:</span>
            {onSortByChange ? (
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => onSortByChange(e.target.value)}
                  className="appearance-none pr-6 font-semibold text-gray-900 hover:text-primary transition-colors focus:outline-none bg-transparent cursor-pointer"
                >
                  <option value="Most Recent">Most Recent</option>
                  <option value="Oldest">Oldest</option>
                </select>
                <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            ) : (
              <button className="flex items-center gap-1 font-semibold text-gray-900 hover:text-primary transition-colors">
                {sortBy}
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
