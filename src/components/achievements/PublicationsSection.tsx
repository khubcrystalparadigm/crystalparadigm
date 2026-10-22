"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, ExternalLink } from "lucide-react";
import { publications } from "@/data/achievements";
import { Reveal } from "@/components/ui/Reveal";

export function PublicationsSection() {
  // Dot indicator — derived from geometry, NOT driving the rotation
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const isHoveredRef = useRef(false);

  useEffect(() => {
    isHoveredRef.current = isHovered;
  }, [isHovered]);

  // ── Core: angle only ever accumulates in one direction ──
  // targetAngle keeps decrementing forever (−120, −240, −360, −480 …)
  const targetAngleRef = useRef(0);
  const currentAngleRef = useRef(0);
  const animationFrameRef = useRef<number | null>(null);
  const lastActiveRef = useRef(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const displayPublications = publications.slice(0, 4);
  const totalCards = displayPublications.length;
  const anglePerCard = 360 / totalCards; // 120°
  const radius = 220;

  // ── Autoplay: every 5 s subtract one step — never resets, never reverses ──
  useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(() => {
      targetAngleRef.current -= anglePerCard;
    }, 5000);
    return () => clearInterval(timer);
  }, [isHovered, anglePerCard]);

  // ── Dot click: always roll FORWARD to reach the desired card ──
  const handleDotClick = (idx: number) => {
    const normalised = ((-currentAngleRef.current % 360) + 360) % 360;
    const targetNorm = (idx * anglePerCard) % 360;
    let delta = targetNorm - normalised;
    if (delta < 0) delta += 360;
    if (delta === 0) return;
    targetAngleRef.current = currentAngleRef.current - delta;
  };

  // ── Frame-by-frame LERP loop ──
  useEffect(() => {
    let running = true;

    const loop = () => {
      if (!running) return;

      if (!isHoveredRef.current) {
        currentAngleRef.current += (targetAngleRef.current - currentAngleRef.current) * 0.06;
      }
      const rot = currentAngleRef.current;

      if (containerRef.current) {
        containerRef.current.style.transform = `rotateX(${rot}deg)`;
      }

      cardRefs.current.forEach((el, idx) => {
        if (!el) return;
        const fixedAngle = idx * anglePerCard;
        let eff = (fixedAngle + rot) % 360;
        if (eff > 180)  eff -= 360;
        if (eff < -180) eff += 360;

        const abs     = Math.abs(eff);
        const opacity = abs < 90 ? Math.pow(1 - abs / 90, 1.2) : 0;
        const scale   = abs < 90 ? 0.88 + 0.12 * (1 - abs / 90) : 0.85;

        el.style.opacity       = opacity.toString();
        el.style.transform     = `rotateX(${fixedAngle}deg) translateZ(${radius}px) scale(${scale})`;
        el.style.pointerEvents = abs < 25 ? "auto" : "none";
      });

      // Update active dot only when card changes
      const norm    = ((-rot % 360) + 360) % 360;
      const derived = Math.round(norm / anglePerCard) % totalCards;
      if (derived !== lastActiveRef.current) {
        lastActiveRef.current = derived;
        setActiveIndex(derived);
      }

      animationFrameRef.current = requestAnimationFrame(loop);
    };

    animationFrameRef.current = requestAnimationFrame(loop);
    return () => {
      running = false;
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, [anglePerCard, totalCards, radius]);

  return (
    <section className="py-14 sm:py-20">
      <div className="rounded-[2.5rem] p-8 sm:p-12 lg:p-14 bg-white/80 backdrop-blur-md border border-indigo-100/70 shadow-sm">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-8 sm:mb-12">
          <Reveal className="flex items-center gap-4">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-indigo-50/80 flex items-center justify-center text-primary shadow-xs">
              <BookOpen className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2]" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold font-heading text-slate-900 mb-1">
                Publications
              </h2>
              <p className="text-sm sm:text-base text-slate-500 font-normal">
                High-impact research in leading peer-reviewed journals.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <Link
              href="/achievements/publications"
              className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary-soft transition-colors group text-sm"
            >
              <span>View All Publications</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Reveal>
        </div>

        {/* 3D Cylinder */}
        <div className="max-w-3xl mx-auto">
          <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="relative h-[320px] sm:h-[300px] w-full flex items-center justify-center"
            style={{ perspective: "1000px", perspectiveOrigin: "50% 50%" }}
          >
            {/* Shared rotating cylinder parent */}
            <div
              ref={containerRef}
              className="relative w-full h-full flex items-center justify-center"
              style={{ transformStyle: "preserve-3d", willChange: "transform" }}
            >
              {displayPublications.map((pub, idx) => (
                <div
                  key={idx}
                  ref={(el) => { cardRefs.current[idx] = el; }}
                  className="absolute w-full max-w-2xl bg-white/95 backdrop-blur-xl rounded-2xl p-4 sm:p-5 border border-indigo-50/80 shadow-md"
                  style={{
                    transformStyle: "preserve-3d",
                    backfaceVisibility: "hidden",
                    willChange: "transform, opacity",
                  }}
                >
                  {/* Status Badge & Journal */}
                  <div className="flex items-center justify-between mb-2.5">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          pub.status === "Published"
                            ? "bg-emerald-100/80 text-emerald-700 border border-emerald-200/60"
                            : "bg-amber-50 text-amber-600 border border-amber-100"
                        }`}
                      >
                        {pub.status}
                      </span>
                      {pub.impactFactor && pub.impactFactor !== "-" && (
                        <span className="bg-primary text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                          {pub.impactFactor}
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] sm:text-xs font-semibold text-slate-400">
                      {pub.journal ? `${pub.journal} (${pub.year})` : pub.year}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-sm sm:text-base font-bold font-heading text-slate-900 mb-2 leading-snug">
                    {pub.title}
                  </h3>

                  {/* Authors */}
                  {pub.authors && (
                    <p className="text-[10px] sm:text-xs text-slate-500 mb-2.5 font-normal leading-relaxed">
                      <strong className="font-semibold text-slate-700">Authors: </strong>
                      {pub.authors}
                    </p>
                  )}

                  {/* Learn More Button — only for Published papers */}
                  {pub.status === "Published" && pub.link && pub.link !== "#" && (
                    <a
                      href={pub.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-semibold text-primary hover:text-primary-soft transition-colors group/link mt-1"
                    >
                      Learn More
                      <ExternalLink className="w-3 h-3 group-hover/link:translate-x-0.5 transition-transform" />
                    </a>
                  )}

                </div>
              ))}
            </div>
          </div>

          {/* Navigation Dots */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {displayPublications.map((_, idx) => (
              <button
                key={idx}
                onClick={() => handleDotClick(idx)}
                aria-label={`Go to publication ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  activeIndex === idx
                    ? "w-6 bg-primary"
                    : "w-2 bg-indigo-200/60 hover:bg-primary/40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


