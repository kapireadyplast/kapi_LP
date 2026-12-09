import React from "react";
import Link from "next/link";
import { Check, Minus, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const COMPARISON_ROWS = [
  {
    feature: "EN / IS Classification",
    k1: "C1T",
    k2: "C2T",
    k3: "C2TE",
    k4: "C2TES1",
  },
  {
    feature: "Recommended Tiles & Stone",
    k1: "Ceramic & Clay Tiles",
    k2: "Vitrified & Porcelain",
    k3: "Large Vitrified & Granite",
    k4: "Italian Marble & Slabs",
  },
  {
    feature: "Interior Floor & Wall",
    k1: true,
    k2: true,
    k3: true,
    k4: true,
  },
  {
    feature: "Bathrooms & Wet Areas",
    k1: false,
    k2: true,
    k3: true,
    k4: true,
  },
  {
    feature: "Extended Open Time (E)",
    k1: false,
    k2: false,
    k3: true,
    k4: true,
  },
  {
    feature: "Exterior Facades & Flexibility (S1)",
    k1: false,
    k2: false,
    k3: false,
    k4: true,
  },
];

function CellValue({ val }: { val: string | boolean }) {
  if (typeof val === "string") {
    return <span className="text-xs font-medium text-slate-800 sm:text-sm">{val}</span>;
  }
  return val ? (
    <span className="inline-flex h-6 w-6 items-center justify-center rounded border border-emerald-200 bg-emerald-50 text-emerald-700">
      <Check className="h-3.5 w-3.5" />
    </span>
  ) : (
    <span className="inline-flex h-6 w-6 items-center justify-center rounded border border-slate-200 bg-slate-50 text-slate-400">
      <Minus className="h-3.5 w-3.5" />
    </span>
  );
}

export function AdhesiveComparisonSection() {
  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-wider text-blue-600">
              Technical Grade Matrix
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              Compare KAPI Tilegrip Grades (K1 – K4)
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Select the right polymer-modified adhesive grade based on tile porosity, slab size,
              and site exposure.
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            <span>Explore Full Catalog</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <Reveal direction="scale">
        <div className="mt-8 overflow-x-auto rounded-md border border-slate-200">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Specification
                </th>
                <th className="px-4 py-3.5 text-center text-sm font-semibold text-slate-900">
                  Tilegrip K1
                </th>
                <th className="px-4 py-3.5 text-center text-sm font-semibold text-slate-900">
                  Tilegrip K2
                </th>
                <th className="px-4 py-3.5 text-center text-sm font-semibold text-blue-600">
                  Tilegrip K3
                </th>
                <th className="px-4 py-3.5 text-center text-sm font-semibold text-slate-900">
                  Tilegrip K4
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.feature} className="transition-colors hover:bg-slate-50/70">
                  <td className="px-5 py-3.5 text-sm font-medium text-slate-700">
                    {row.feature}
                  </td>
                  <td className="px-4 py-3.5 text-center">
                    <CellValue val={row.k1} />
                  </td>
                  <td className="px-4 py-3.5 text-center">
                    <CellValue val={row.k2} />
                  </td>
                  <td className="bg-blue-50/30 px-4 py-3.5 text-center">
                    <CellValue val={row.k3} />
                  </td>
                  <td className="px-4 py-3.5 text-center">
                    <CellValue val={row.k4} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
