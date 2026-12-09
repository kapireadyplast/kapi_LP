"use client";

import React, { useState } from "react";
import { Calculator, ArrowRight, Package } from "lucide-react";
import { CustomSelect } from "@/components/CustomSelect";
import { Reveal } from "@/components/Reveal";

interface BagCalculatorProps {
  onQuoteWithEstimate: (productName: string, note: string) => void;
}

const CALC_PRODUCTS = [
  {
    value: "KAPI Tilegrip K1",
    label: "KAPI Tilegrip K1 (20 KG • Ceramic)",
    bagKg: 20,
    sqftPerBagAt3mm: 55,
  },
  {
    value: "KAPI Tilegrip K2",
    label: "KAPI Tilegrip K2 (20 KG • Vitrified)",
    bagKg: 20,
    sqftPerBagAt3mm: 55,
  },
  {
    value: "KAPI Tilegrip K3",
    label: "KAPI Tilegrip K3 (20 KG • Large Format)",
    bagKg: 20,
    sqftPerBagAt3mm: 50,
  },
  {
    value: "KAPI Tilegrip K4",
    label: "KAPI Tilegrip K4 (20 KG • Marble & Facade)",
    bagKg: 20,
    sqftPerBagAt3mm: 48,
  },
  {
    value: "KAPI Blockgrip A",
    label: "KAPI Blockgrip A (20 KG • AAC Block Mortar)",
    bagKg: 20,
    sqftPerBagAt3mm: 110,
  },
  {
    value: "KAPI Ready Mix Plaster",
    label: "KAPI Ready Mix Plaster (40 KG • Wall Plaster)",
    bagKg: 40,
    sqftPerBagAt3mm: 18,
  },
];

const THICKNESS_OPTIONS = [
  { value: "1", label: "Standard (3 mm Bed / 12 mm Plaster)" },
  { value: "1.5", label: "Medium (4.5–6 mm Bed / 18 mm Plaster)" },
  { value: "2", label: "Heavy (6–8 mm Large Slab / Double Coat)" },
];

export function BagCalculatorSection({ onQuoteWithEstimate }: BagCalculatorProps) {
  const [selectedProduct, setSelectedProduct] = useState(CALC_PRODUCTS[0].value);
  const [areaSqFt, setAreaSqFt] = useState(1000);
  const [thicknessFactor, setThicknessFactor] = useState("1");

  const productMeta =
    CALC_PRODUCTS.find((p) => p.value === selectedProduct) || CALC_PRODUCTS[0];
  const factor = Number(thicknessFactor) || 1;
  const effectiveCoverage = productMeta.sqftPerBagAt3mm / factor;
  const estimatedBags = Math.max(1, Math.ceil(areaSqFt / effectiveCoverage));
  const totalWeightKg = estimatedBags * productMeta.bagKg;

  return (
    <section className="bg-slate-50 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal direction="scale">
        <div className="grid items-center gap-8 rounded-md border border-slate-200 bg-white p-6 sm:p-8 lg:grid-cols-12 lg:p-10">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
              <Calculator className="h-3.5 w-3.5" />
              <span>Site Material Estimator</span>
            </div>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              Calculate Your Bag Requirement in Seconds
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Planning a residential, commercial, or AAC masonry project? Estimate the exact
              number of Kapi Ready Plast bags needed for your site area and request a bulk quote
              instantly.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-4 rounded border border-slate-200 bg-slate-50 p-4">
              <div>
                <p className="text-xs font-medium text-slate-500">Estimated Bags</p>
                <p className="mt-1 text-2xl font-semibold text-blue-600">
                  {estimatedBags} Bags
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">Total Material Weight</p>
                <p className="mt-1 text-2xl font-semibold text-slate-900">
                  {totalWeightKg.toLocaleString("en-IN")} KG
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-5 lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              <CustomSelect
                id="calc-product"
                label="Select Kapi Product"
                value={selectedProduct}
                options={CALC_PRODUCTS.map((p) => ({ value: p.value, label: p.label }))}
                onChange={setSelectedProduct}
              />
              <CustomSelect
                id="calc-thickness"
                label="Application Thickness"
                value={thicknessFactor}
                options={THICKNESS_OPTIONS}
                onChange={setThicknessFactor}
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="calc-area" className="text-xs font-medium text-slate-700">
                  Project Area (Sq. Ft.)
                </label>
                <span className="rounded border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-semibold text-slate-900">
                  {areaSqFt.toLocaleString("en-IN")} sq.ft
                </span>
              </div>
              <input
                id="calc-area"
                type="range"
                min={100}
                max={10000}
                step={50}
                value={areaSqFt}
                onChange={(e) => setAreaSqFt(Number(e.target.value))}
                className="mt-2 h-2 w-full cursor-pointer appearance-none rounded bg-slate-200 accent-blue-600"
              />
              <div className="mt-1 flex justify-between text-[11px] text-slate-400">
                <span>100 sq.ft</span>
                <span>2,500 sq.ft</span>
                <span>5,000 sq.ft</span>
                <span>10,000 sq.ft</span>
              </div>
            </div>

            <div className="flex flex-col items-start justify-between gap-4 border-t border-slate-100 pt-4 sm:flex-row sm:items-center">
              <p className="flex items-center gap-1.5 text-xs text-slate-500">
                <Package className="h-3.5 w-3.5 text-slate-400" />
                <span>Pack size: {productMeta.bagKg} KG/bag • Indicative site estimate</span>
              </p>
              <button
                type="button"
                onClick={() =>
                  onQuoteWithEstimate(
                    selectedProduct,
                    `Estimated requirement: ~${estimatedBags} bags (${totalWeightKg} KG) for ${areaSqFt} sq.ft.`
                  )
                }
                className="inline-flex items-center gap-2 rounded bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
              >
                <span>Request Quote for {estimatedBags} Bags</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
