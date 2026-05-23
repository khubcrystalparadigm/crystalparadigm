"use client";

import { useCountUp } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface CountUpNumberProps {
  end: number;
  suffix?: string;
  label: string;
  className?: string;
}

export function CountUpNumber({ end, suffix = "", label, className }: CountUpNumberProps) {
  const { count, ref } = useCountUp(end, 2000);

  return (
    <div ref={ref} className={cn("text-center", className)}>
      <div className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-primary">
        {count}
        {suffix}
      </div>
      <div className="mt-2 text-sm sm:text-base text-text-secondary">{label}</div>
    </div>
  );
}
