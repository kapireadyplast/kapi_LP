import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Layers,
  ShieldCheck,
  Sparkles,
  Clock,
  CheckCircle2,
  Gauge,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const SERVICES = [
  {
    icon: Sparkles,
    title: "Premium Wall Finishing",
    description:
      "Smooth, uniform and professional wall surfaces with a superior-quality finish for strong and durable construction.",
  },
  {
    icon: ShieldCheck,
    title: "Superior Strength",
    description:
      "High-performance polymer-modified formulations engineered for strong and durable construction across residential and commercial sites.",
  },
  {
    icon: Layers,
    title: "Crack Resistance",
    description:
      "Advanced formulation with graded micron sand helps reduce shrinkage cracking and improves long-term wall performance.",
  },
  {
    icon: Clock,
    title: "Easy & Fast Application",
    description:
      "Ready-mix solutions designed for faster trowel application, better workability, and reduced site labour.",
  },
  {
    icon: CheckCircle2,
    title: "Consistent Quality",
    description:
      "ISO 9001:2015 quality-controlled materials provide reliable, uniform performance from every single batch.",
  },
  {
    icon: Gauge,
    title: "Precision Performance",
    description:
      "Carefully graded materials deliver consistent coverage, low rebound loss, and dependable site results.",
  },
];

export default function OurServicesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Navbar />
      <main className="flex-1 bg-slate-50">
        <div className="border-b border-slate-200 bg-white py-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Home</span>
            </Link>
            <h1 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              Our Services &amp; Site Solutions
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
              End-to-end ready-mix construction material solutions engineered for strength,
              consistency, and faster project execution.
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  className="flex flex-col justify-between rounded-md border border-slate-200 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300"
                >
                  <div>
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded border border-blue-100 bg-blue-50 text-blue-600">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h2 className="mt-4 text-lg font-semibold text-slate-900">{service.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-slate-100 pt-3">
                    <Link
                      href="/products"
                      className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700"
                    >
                      <span>Explore Products</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
