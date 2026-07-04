"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

export function Pagination() {
  return (
    <div className="flex items-center justify-center gap-2 mt-12 mb-8">
      <button className="w-10 h-10 rounded-full flex items-center justify-center border border-gray-200 text-gray-400 hover:text-gray-600 hover:border-gray-300 transition-colors bg-white shadow-sm" disabled>
        <ChevronLeft className="w-4 h-4" />
      </button>
      
      <button className="w-10 h-10 rounded-full flex items-center justify-center bg-primary text-white font-medium shadow-sm transition-transform hover:scale-105">
        1
      </button>
      <button className="w-10 h-10 rounded-full flex items-center justify-center border border-gray-200 text-gray-700 font-medium hover:bg-gray-50 transition-colors bg-white shadow-sm">
        2
      </button>
      <button className="w-10 h-10 rounded-full flex items-center justify-center border border-gray-200 text-gray-700 font-medium hover:bg-gray-50 transition-colors bg-white shadow-sm">
        3
      </button>
      
      <span className="text-gray-400 px-1">...</span>
      
      <button className="w-10 h-10 rounded-full flex items-center justify-center border border-gray-200 text-gray-700 font-medium hover:bg-gray-50 transition-colors bg-white shadow-sm">
        6
      </button>
      
      <button className="w-10 h-10 rounded-full flex items-center justify-center border border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors bg-white shadow-sm">
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}
