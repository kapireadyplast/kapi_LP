import React from "react";
import Link from "next/link";
import { Quote, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const TESTIMONIALS = [
  {
    quote:
      "Tilegrip K2 and K3 give our masons great open time and zero vertical slip even on heavy vitrified slabs. Consistent quality across every lot.",
    author: "Patel Tiles & Granites",
    role: "Authorized Dealer • Ahmedabad",
  },
  {
    quote:
      "Switching to KAPI Ready Mix Plaster and Blockgrip A saved significant labour time on our residential sites with noticeably fewer hairline cracks.",
    author: "Shreeji Constructions",
    role: "Project Contractor • Surat",
  },
  {
    quote:
      "The Kapi B2B distribution portal makes stock tracking, GST invoicing, and retailer orders effortless without manual paperwork.",
    author: "National Trading",
    role: "Authorized Distributor • Bhavnagar",
  },
];

export function TestimonialsSection() {
  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-blue-600">
              Trusted Across Gujarat
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              What Our Distributors &amp; Contractors Say
            </h2>
          </div>
          <Link
            href="/distributors-dealers"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            <span>View Partner Directory</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => (
            <Reveal key={item.author} delayMs={idx * 70}>
            <div
              className="flex h-full flex-col justify-between rounded-md border border-slate-200 bg-slate-50 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300"
            >
              <div>
                <Quote className="h-5 w-5 text-blue-600" />
                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <div className="mt-5 border-t border-slate-200 pt-3">
                <p className="text-sm font-semibold text-slate-900">{item.author}</p>
                <p className="text-xs text-slate-500">{item.role}</p>
              </div>
            </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
