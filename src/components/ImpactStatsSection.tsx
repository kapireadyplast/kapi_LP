"use client";

import React, { useEffect, useRef, useState } from "react";
import { Building2, MapPin, PackageCheck, ShieldCheck } from "lucide-react";

const STATS = [
  {
    icon: ShieldCheck,
    target: 14,
    suffix: "+ Yrs",
    label: "Industry Heritage",
    sub: "Kapi Enterprise since 2012",
  },
  {
    icon: MapPin,
    target: 3,
    suffix: " Hubs",
    label: "Gujarat Footprint",
    sub: "Surat HQ, Bagasara & Bharuch Plant",
  },
  {
    icon: PackageCheck,
    target: 6,
    suffix: " SKUs",
    label: "Core Product Range",
    sub: "20 KG Adhesives & 40 KG Plaster",
  },
  {
    icon: Building2,
    target: 3,
    suffix: "-Tier",
    label: "B2B Digital Portal",
    sub: "Manufacturer → Distributor → Retailer",
  },
];

function AnimatedNumber({ target, suffix, active }: { target: number; suffix: string; active: boolean }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!active) return;
    let frame = 0;
    const totalFrames = 24;
    const timer = setInterval(() => {
      frame += 1;
      const progress = Math.min(frame / totalFrames, 1);
      setVal(Math.round(target * progress));
      if (frame >= totalFrames) clearInterval(timer);
    }, 28);
    return () => clearInterval(timer);
  }, [active, target]);

  return (
    <span>
      {active ? val : target}
      {suffix}
    </span>
  );
}

export function ImpactStatsSection() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} className="bg-slate-900 py-14 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="rounded-md border border-slate-800 bg-slate-800/50 p-6 transition-colors hover:border-slate-700"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded border border-slate-700 bg-slate-900 text-blue-400">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="mt-4 text-3xl font-semibold tracking-tight text-white">
                  <AnimatedNumber target={item.target} suffix={item.suffix} active={inView} />
                </p>
                <p className="mt-1 text-sm font-medium text-slate-200">{item.label}</p>
                <p className="mt-0.5 text-xs text-slate-400">{item.sub}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
