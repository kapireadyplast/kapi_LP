import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Building2, Check, Layers } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const WORK_SAMPLES = [
  {
    category: "Wall Plastering",
    title: "High-Rise Residential Internal & External Plaster",
    productUsed: "KAPI Ready Mix Plaster (40 KG)",
    slug: "ready-mix-plaster",
    image: "/images/products/ready-mix-plaster.jpg",
    highlights: [
      "Uniform micron-sand finish with minimal rebound loss",
      "Zero site sand sieving required",
      "Consistent curing and crack-resistant walls",
    ],
  },
  {
    category: "AAC Block Masonry",
    title: "Commercial Complex Thin-Bed Block Jointing",
    productUsed: "KAPI Blockgrip A (20 KG)",
    slug: "blockgrip-a",
    image: "/images/products/blockgrip-a.jpg",
    highlights: [
      "3 mm thin-bed jointing for AAC & CLC blocks",
      "High tensile bond strength with faster masonry speed",
      "Reduced water curing and zero wastage",
    ],
  },
  {
    category: "Large-Format Flooring",
    title: "Showroom & Lobby Vitrified & Granite Installation",
    productUsed: "KAPI Tilegrip K3 (C2TE)",
    slug: "tilegrip-k3",
    image: "/images/products/k3-tilegrip.jpg",
    highlights: [
      "Extended open time for large-format vitrified slabs",
      "Superior grip on heavy granite & natural stone",
      "Slip-resistant vertical & floor performance",
    ],
  },
  {
    category: "Heavy-Duty Facade",
    title: "Italian Marble & Exterior Elevation Cladding",
    productUsed: "KAPI Tilegrip K4 (C2TES1)",
    slug: "tilegrip-k4",
    image: "/images/products/k4-tilegrip.jpg",
    highlights: [
      "Flexible S1 deformable polymer matrix",
      "Handles thermal expansion on exterior facades",
      "Water-resistant for terraces & wet zones",
    ],
  },
];

export default function WorkSamplePage() {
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
              Work Samples &amp; Site Applications
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
              Proven on-site applications of Kapi Ready Plast adhesives, block mortar, and ready-mix
              plaster across Gujarat.
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {WORK_SAMPLES.map((sample) => (
              <div
                key={sample.title}
                className="flex flex-col justify-between rounded-md border border-slate-200 bg-white p-6"
              >
                <div className="flex flex-col gap-5 sm:flex-row">
                  <div className="flex h-40 w-full shrink-0 items-center justify-center rounded border border-slate-200 bg-slate-50 p-4 sm:w-36">
                    <img
                      src={sample.image}
                      alt={sample.productUsed}
                      className="h-full w-auto object-contain"
                    />
                  </div>
                  <div className="flex-1">
                    <span className="inline-flex items-center gap-1.5 rounded border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                      <Building2 className="h-3.5 w-3.5 text-blue-600" />
                      <span>{sample.category}</span>
                    </span>
                    <h2 className="mt-2.5 text-lg font-semibold text-slate-900">{sample.title}</h2>
                    <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-blue-600">
                      <Layers className="h-3.5 w-3.5" />
                      <span>{sample.productUsed}</span>
                    </p>
                    <ul className="mt-3 space-y-1.5">
                      {sample.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2 text-sm text-slate-600">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3">
                  <Link
                    href={`/products/${sample.slug}`}
                    className="text-sm font-medium text-slate-700 hover:text-slate-900"
                  >
                    View Product Specs
                  </Link>
                  <Link
                    href="/#contact"
                    className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700"
                  >
                    <span>Request Site Sample</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
