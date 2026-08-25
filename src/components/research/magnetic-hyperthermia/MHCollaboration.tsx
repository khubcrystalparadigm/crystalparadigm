"use client";

// import { magneticHyperthermiaData } from "@/data/magneticHyperthermiaData";
// import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export function MHCollaboration() {
  return (
    <section id="MHCollaboration" className="py-16 sm:py-24 relative z-10 bg-slate-50/50 border-t border-slate-200/50 scroll-mt-24">
      <div className="container-main section-padding">
        <div className="mt-8 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-white border border-slate-200/80 rounded-2xl p-2.5 pl-6 sm:pr-2.5 shadow-lg shadow-slate-900/5 hover:border-primary/30 transition-all duration-300">
            <span className="text-slate-800 font-semibold text-sm sm:text-base py-3 sm:py-2">
              Ready to accelerate your Magnetic Materials R&D?
            </span>
            <Link href="/contact" className="btn-primary w-full sm:w-auto font-semibold px-6 py-2.5">
              Contact Team
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

