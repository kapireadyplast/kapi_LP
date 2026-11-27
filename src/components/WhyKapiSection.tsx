import React from "react";
import { Droplets, Clock, Shield, Sparkles } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const PILLARS = [
  {
    icon: Sparkles,
    title: "Ready to Use",
    description:
      "Pre-blended dry-mix formulations that require only clean water on site, eliminating batching errors and sand sieving.",
  },
  {
    icon: Droplets,
    title: "Water Resistant",
    description:
      "Polymer-modified chemistry engineered to resist moisture seepage in bathrooms, kitchens, terraces, and external walls.",
  },
  {
    icon: Clock,
    title: "Save Time & Labour",
    description:
      "Faster trowel application, thin-bed coverage, and minimal material wastage help contractors finish projects ahead of schedule.",
  },
  {
    icon: Shield,
    title: "Superior Bonding",
    description:
      "High tensile adhesion strength across ceramic, vitrified, granite, marble, and AAC block substrates.",
  },
];

export function WhyKapiSection() {
  return (
    <section id="why-kapi" className="border-b border-slate-200 bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-wider text-blue-600">
              Quality &amp; Performance
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              Why Contractors &amp; Dealers Trust Kapi Ready Plast
            </h2>
          </div>
          <div className="rounded border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-700">
            ISO 9001:2015 Quality Management Certified
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delayMs={idx * 70}>
                <div
                  className="h-full rounded-md border border-slate-200 bg-slate-50 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white"
                >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded border border-slate-200 bg-white text-blue-600">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm font-normal leading-relaxed text-slate-600">
                  {item.description}
                </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
