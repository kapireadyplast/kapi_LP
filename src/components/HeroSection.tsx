"use client";

import React, { useState, useEffect } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  BrickWall,
  Droplets,
  Gauge,
} from "lucide-react";

const HERO_SLIDES = [
  {
    image: "/images/hero/hero-banner-1.webp",
    alt: "Modern multi-storey building construction with tower crane and AAC blocks at golden hour",
    badge: "ISO 9001:2015 Certified • Since 2012",
    title: "Built Smooth.\nBuilt Strong.",
    subtitle:
      "Manufactured by Kapi Enterprise using premium graded micron sand—delivering high-bond tile adhesives, block mortar, and ready-mix plaster across Gujarat.",
  },
  {
    image: "/images/hero/hero-banner-2.webp",
    alt: "Commercial construction site at dusk with masonry blocks and concrete mixer",
    badge: "Kapi Enterprise • We Build A Trust",
    title: "Crafting Stronger,\nSmoother Walls",
    subtitle:
      "Consistent factory-blended dry-mix formulations backed by our connected 3-tier B2B distribution portal for Manufacturers, Distributors, and Retailers.",
  },
  {
    image: "/images/hero/hero-site.webp",
    alt: "Precision large-format porcelain tile installation with notched trowel and polymer adhesive",
    badge: "Tilegrip K1–K4 • Blockgrip A • Ready Mix",
    title: "Precision Bonding\nFor Modern Sites",
    subtitle:
      "From ceramic and vitrified tiles to Italian marble and AAC block masonry—engineered for water resistance, zero slip, and faster site execution.",
  },
];

export function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [paused]);

  const goPrev = () => {
    setCurrent((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const goNext = () => {
    setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const slide = HERO_SLIDES[current];

  return (
    <section id="top" className="bg-slate-50">
      <div
        className="relative h-[500px] w-full overflow-hidden bg-slate-950 sm:h-[540px] lg:h-[580px]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {HERO_SLIDES.map((s, idx) => {
          const isActive = idx === current;
          return (
            <div
              key={s.image}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                isActive ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              <img
                src={s.image}
                alt={s.alt}
                className={`h-full w-full object-cover object-center transition-transform duration-[6000ms] ease-out ${
                  isActive ? "scale-105" : "scale-100"
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/65 to-slate-950/25" />
            </div>
          );
        })}

        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-4 sm:px-6 lg:px-8">
          <div key={current} className="animate-kapi-fade-up max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-slate-100 backdrop-blur-xs">
              <ShieldCheck className="h-3.5 w-3.5 text-amber-400" />
              <span>{slide.badge}</span>
            </div>

            <h1 className="whitespace-pre-line text-3xl font-semibold tracking-tight text-white sm:text-5xl lg:text-[52px] lg:leading-[1.12]">
              {slide.title}
            </h1>

            <p className="mt-4 max-w-xl text-sm font-normal leading-relaxed text-slate-200 sm:text-base">
              {slide.subtitle}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })
                }
                className="inline-flex items-center gap-2 rounded bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
              >
                <span>Explore Products</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
                }
                className="inline-flex items-center gap-2 rounded border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-xs transition-colors hover:bg-white/20"
              >
                <span>Distributor Inquiry</span>
              </button>
            </div>
          </div>

          <div className="mt-10 flex items-center justify-between pt-4">
            <div className="flex items-center gap-2">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.image}
                  type="button"
                  aria-label={`Go to slide ${idx + 1}`}
                  onClick={() => setCurrent(idx)}
                  className={`h-1.5 rounded-sm transition-all duration-300 ${
                    idx === current ? "w-8 bg-blue-500" : "w-3 bg-white/40 hover:bg-white/70"
                  }`}
                />
              ))}
              <span className="ml-2 text-xs font-medium text-slate-300">
                0{current + 1} / 0{HERO_SLIDES.length}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous slide"
                className="inline-flex h-8 w-8 items-center justify-center rounded border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next slide"
                className="inline-flex h-8 w-8 items-center justify-center rounded border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-3">
          <div className="flex items-start gap-4 rounded-md border border-slate-200 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300">
            <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded border border-blue-100 bg-blue-50 text-blue-600">
              <BrickWall className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-slate-900">Built for Strength</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                High-performance polymer formulations engineered for durable, long-lasting masonry
                and tile bonding.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 rounded-md border border-slate-200 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300">
            <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded border border-amber-100 bg-amber-50 text-[#a24b2a]">
              <Droplets className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-slate-900">Crack &amp; Water Resistant</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                Graded micron sand and moisture-resistant polymers prevent shrinkage cracks and
                seepage.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 rounded-md border border-slate-200 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300">
            <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded border border-emerald-100 bg-emerald-50 text-emerald-700">
              <Gauge className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-slate-900">Faster Site Application</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                Ready-to-use dry mix saves labour time, reduces rebound wastage, and delivers
                smoother finishes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
