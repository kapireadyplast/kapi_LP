"use client";

import React, { useState } from "react";
import { Droplets, Layers, CheckSquare, UserCheck, ClipboardList, Truck, ReceiptIndianRupee, Hammer } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const SITE_STEPS = [
  {
    step: "01",
    icon: Layers,
    title: "Surface Preparation",
    desc: "Ensure the concrete, screed, or block wall is clean, sound, and free from loose dust or oil.",
  },
  {
    step: "02",
    icon: Droplets,
    title: "Mix With Clean Water",
    desc: "Add Kapi dry-mix slowly to potable water and mix for 3–5 minutes into a smooth, lump-free paste.",
  },
  {
    step: "03",
    icon: Hammer,
    title: "Notched Trowel Application",
    desc: "Spread evenly using a notched trowel for uniform bed thickness and maximum contact area.",
  },
  {
    step: "04",
    icon: CheckSquare,
    title: "Fix & Align Effortlessly",
    desc: "Press tiles or AAC blocks firmly into position with extended open-time adjustability.",
  },
];

const B2B_STEPS = [
  {
    step: "01",
    icon: UserCheck,
    title: "Partner Onboarding",
    desc: "Distributors and retail dealers are onboarded under Plant HQ with verified GSTIN and credit terms.",
  },
  {
    step: "02",
    icon: ClipboardList,
    title: "Place Digital Order",
    desc: "Select Kapi SKUs with custom party-wise pricing directly from the Kapi Distribution Portal.",
  },
  {
    step: "03",
    icon: Truck,
    title: "Approved & Dispatched",
    desc: "Track live order status from Pending and Approved to Dispatched and Delivered.",
  },
  {
    step: "04",
    icon: ReceiptIndianRupee,
    title: "GST Billing & Coupons",
    desc: "Download GST invoices, reconcile ledgers, and redeem loyalty coupon schemes seamlessly.",
  },
];

export function SiteProcessSection() {
  const [mode, setMode] = useState<"SITE" | "B2B">("SITE");
  const steps = mode === "SITE" ? SITE_STEPS : B2B_STEPS;

  return (
    <section className="bg-slate-50 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-wider text-blue-600">
              How It Works
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              From Factory Batch to Final Wall Finish
            </h2>
          </div>

          <div className="inline-flex rounded border border-slate-200 bg-white p-1">
            <button
              type="button"
              onClick={() => setMode("SITE")}
              className={`rounded px-4 py-1.5 text-sm font-medium transition-colors ${
                mode === "SITE"
                  ? "bg-blue-600 text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Site Application
            </button>
            <button
              type="button"
              onClick={() => setMode("B2B")}
              className={`rounded px-4 py-1.5 text-sm font-medium transition-colors ${
                mode === "B2B"
                  ? "bg-blue-600 text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              B2B Partner Ordering
            </button>
          </div>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={`${mode}-${item.step}`} delayMs={idx * 60}>
              <div
                className="h-full rounded-md border border-slate-200 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300"
              >
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded border border-slate-200 bg-slate-50 text-blue-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-semibold tracking-wider text-slate-400">
                    STEP {item.step}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
              </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
