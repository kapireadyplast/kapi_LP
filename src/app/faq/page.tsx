"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { Footer } from "@/components/Footer";

const FAQS = [
  {
    q: "What products does Kapi Ready Plast manufacture?",
    a: "We manufacture polymer-modified Tile Adhesives (Tilegrip K1, K2, K3, and K4 in 20 KG bags), Block Jointing Mortar (Blockgrip A in 20 KG bags), and Ready Mix Plaster (40 KG bags) using graded micron sand.",
  },
  {
    q: "How do I choose between Tilegrip K1, K2, K3, and K4?",
    a: "K1 (C1T) is ideal for standard ceramic floor and wall tiles. K2 (C2T) suits vitrified and porcelain tiles. K3 (C2TE) offers extended open time for large-format tiles and granite. K4 (C2TES1) is our flexible heavy-duty grade for Italian marble, large slabs, and exterior facades.",
  },
  {
    q: "What is the advantage of KAPI Blockgrip A over traditional cement mortar?",
    a: "Blockgrip A is a ready-to-use thin-bed mortar (3 mm joint) specifically formulated for AAC and concrete blocks. It saves time and labour, reduces material wastage, and requires minimal water curing.",
  },
  {
    q: "Can I place bulk project orders or apply for regional distributorship?",
    a: "Yes. Builders, contractors, retailers, and distributors can submit an inquiry on our Contact section or call +91 95729 95730 directly. Authorized partners also get access to the Kapi 3-Tier B2B Distribution Portal.",
  },
  {
    q: "Where are Kapi Ready Plast offices and manufacturing plant located?",
    a: "Our Registered Office is at Tulsi Arcade, Mota Varachha, Surat; our Branch Office is in Bagasara, Gujarat; and our Production House is on N.H. 48, Jhanghar, Bharuch, Gujarat.",
  },
];

export default function FaqPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Navbar />
      <main className="flex-1 bg-slate-50">
        <PageHeroBanner
          badge="Support & Technical Guide"
          title="Frequently Asked Questions"
          subtitle="Common questions about Kapi Ready Plast products, application grades, bulk orders, and dealership."
          image="/images/hero/about-plaster.webp"
          imageAlt="Ready mix plaster finishing on AAC block wall"
        />
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-md border border-slate-200 bg-white transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-semibold text-slate-900 focus:outline-none sm:text-base"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`ml-4 h-4 w-4 shrink-0 text-slate-500 transition-transform duration-150 ${
                        isOpen ? "rotate-180 text-blue-600" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 px-5 py-4 text-sm leading-relaxed text-slate-600">
                      {item.a}
                    </div>
                  )}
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
