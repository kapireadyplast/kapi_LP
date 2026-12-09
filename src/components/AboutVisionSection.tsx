import React from "react";
import { Check, Compass, Target, Award } from "lucide-react";
import { KAPI_STORY } from "@/data/kapiData";
import { Reveal } from "@/components/Reveal";

export function AboutVisionSection() {
  return (
    <section id="about" className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <Reveal direction="left" className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700">
              <Award className="h-3.5 w-3.5 text-[#a24b2a]" />
              <span>Kapi Enterprise • Established 2012</span>
            </div>

            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              {KAPI_STORY.subHeadline}
            </h2>

            <p className="mt-4 text-sm font-normal leading-relaxed text-slate-600 sm:text-base">
              {KAPI_STORY.about}
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {KAPI_STORY.pillars.map((pillar) => (
                <div
                  key={pillar}
                  className="flex items-center gap-2.5 rounded border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-800"
                >
                  <Check className="h-4 w-4 shrink-0 text-blue-600" />
                  <span>{pillar}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 overflow-hidden rounded-md border border-slate-200 bg-slate-100">
              <img
                src="/images/hero/about-plaster.webp"
                alt="AAC block wall finished with smooth ready-mix cement plaster"
                className="h-52 w-full object-cover"
              />
            </div>
          </Reveal>

          <div className="grid gap-5 lg:col-span-6">
            <Reveal direction="right" delayMs={70}>
              <div className="rounded-md border border-slate-200 bg-slate-50 p-6 transition-colors hover:border-slate-300">
                <div className="flex items-center gap-2.5">
                  <div className="inline-flex h-8 w-8 items-center justify-center rounded border border-slate-200 bg-white text-blue-600">
                    <Compass className="h-4 w-4" />
                  </div>
                  <h3 className="text-base font-semibold text-slate-900">Our Vision</h3>
                </div>
                <p className="mt-3 text-sm font-normal leading-relaxed text-slate-600">
                  {KAPI_STORY.vision}
                </p>
              </div>
            </Reveal>

            <Reveal direction="right" delayMs={140}>
              <div className="rounded-md border border-slate-200 bg-slate-50 p-6 transition-colors hover:border-slate-300">
                <div className="flex items-center gap-2.5">
                  <div className="inline-flex h-8 w-8 items-center justify-center rounded border border-slate-200 bg-white text-blue-600">
                    <Target className="h-4 w-4" />
                  </div>
                  <h3 className="text-base font-semibold text-slate-900">Our Mission</h3>
                </div>
                <ul className="mt-3 space-y-2">
                  {KAPI_STORY.mission.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
