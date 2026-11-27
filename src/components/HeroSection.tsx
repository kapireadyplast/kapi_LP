import React from "react";
import { ArrowRight, ShieldCheck, Building2, Layers, CheckSquare, BrickWall, Droplets, Gauge } from "lucide-react";

export function HeroSection() {
  return (
    <section id="top" className="border-b border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="animate-kapi-fade-up lg:col-span-7">
            <div className="mb-5 inline-flex items-center gap-2 rounded border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700">
              <ShieldCheck className="h-4 w-4 text-blue-600" />
              <span>ISO 9001:2015 Certified</span>
              <span className="text-slate-300">|</span>
              <span>Since 2012</span>
              <span className="text-slate-300">|</span>
              <span className="text-[#a24b2a]">We Build A Trust</span>
            </div>

            <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:text-[42px] lg:leading-[1.18]">
              Built Smooth. Built Strong. Tile Adhesives, Block Mortar &amp; Ready Mix Plaster
            </h1>

            <p className="mt-4 max-w-2xl text-base font-normal leading-relaxed text-slate-600 sm:text-lg">
              Manufactured by Kapi Enterprise since 2012 using premium graded micron sand—engineered
              for superior bonding strength and powered by our 3-tier B2B distribution portal.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#products"
                className="inline-flex items-center gap-2 rounded bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
              >
                <span>Explore Product Range</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50"
              >
                <span>Distributor &amp; Dealer Inquiry</span>
              </a>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4 border-t border-slate-200 pt-6 sm:grid-cols-4">
              <div>
                <p className="text-xl font-semibold text-slate-900">6 SKUs</p>
                <p className="mt-0.5 text-xs font-normal text-slate-500">Adhesives, Mortar &amp; Plaster</p>
              </div>
              <div>
                <p className="text-xl font-semibold text-slate-900">3-Tier</p>
                <p className="mt-0.5 text-xs font-normal text-slate-500">B2B Supply Network</p>
              </div>
              <div>
                <p className="text-xl font-semibold text-slate-900">GST Ready</p>
                <p className="mt-0.5 text-xs font-normal text-slate-500">Live Invoicing &amp; Ledger</p>
              </div>
              <div>
                <p className="text-xl font-semibold text-slate-900">ISO 9001</p>
                <p className="mt-0.5 text-xs font-normal text-slate-500">2015 Quality Certified</p>
              </div>
            </div>
          </div>

          <div className="animate-kapi-fade-up-delay lg:col-span-5">
            <div className="rounded-md border border-slate-200 bg-white p-5 shadow-xs">
              <div className="mb-4 overflow-hidden rounded border border-slate-200 bg-slate-100">
                <img
                  src="/images/hero/hero-site.jpg"
                  alt="Precision porcelain tile installation using polymer tile adhesive"
                  className="h-44 w-full object-cover"
                />
              </div>

              <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                    Core Product Lineup
                  </p>
                  <p className="text-sm font-semibold text-slate-900">
                    Kapi Ready Plast — 20 KG &amp; 40 KG Packs
                  </p>
                </div>
                <span className="rounded border border-blue-200 bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700">
                  B2B Ready
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {[
                  { src: "/images/products/k1-tilegrip.jpg", label: "Tilegrip K1", sub: "C1T • 20 KG" },
                  { src: "/images/products/k2-tilegrip.jpg", label: "Tilegrip K2", sub: "C2T • 20 KG" },
                  { src: "/images/products/k3-tilegrip.jpg", label: "Tilegrip K3", sub: "C2TE • 20 KG" },
                  { src: "/images/products/k4-tilegrip.jpg", label: "Tilegrip K4", sub: "C2TES1 • 20 KG" },
                  { src: "/images/products/blockgrip-a.jpg", label: "Blockgrip A", sub: "Mortar • 20 KG" },
                  { src: "/images/products/ready-mix-plaster.jpg", label: "Ready Mix", sub: "Plaster • 40 KG" },
                ].map((item) => (
                  <a
                    key={item.label}
                    href="#products"
                    className="group rounded border border-slate-200 bg-slate-50 p-2 text-center transition-colors hover:border-blue-300 hover:bg-white"
                  >
                    <div className="flex h-24 items-center justify-center overflow-hidden bg-white p-1">
                      <img
                        src={item.src}
                        alt={item.label}
                        className="h-full w-auto object-contain transition-transform duration-200 group-hover:scale-105"
                      />
                    </div>
                    <p className="mt-2 truncate text-xs font-medium text-slate-900">{item.label}</p>
                    <p className="text-[11px] text-slate-500">{item.sub}</p>
                  </a>
                ))}
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2 border-t border-slate-100 pt-3 text-xs text-slate-600">
                <div className="flex items-center gap-1.5">
                  <Building2 className="h-3.5 w-3.5 text-blue-600" />
                  <span>Manufacturer</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Layers className="h-3.5 w-3.5 text-blue-600" />
                  <span>Distributor</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckSquare className="h-3.5 w-3.5 text-blue-600" />
                  <span>Retailer</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-5 border-t border-slate-200 pt-8 sm:grid-cols-3">
          <div className="flex items-start gap-4 rounded-md border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300">
            <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded border border-blue-100 bg-blue-50 text-blue-600">
              <BrickWall className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-slate-900">Built for Strength</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                High-performance polymer formulations engineered for durable, long-lasting masonry
                and tile bonding.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 rounded-md border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300">
            <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded border border-amber-100 bg-amber-50 text-[#a24b2a]">
              <Droplets className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-slate-900">Crack &amp; Water Resistant</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                Graded micron sand and moisture-resistant polymers prevent shrinkage cracks and
                seepage.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 rounded-md border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300">
            <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded border border-emerald-100 bg-emerald-50 text-emerald-700">
              <Gauge className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-slate-900">Faster Site Application</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                Ready-to-use dry mix saves labour time, reduces rebound wastage, and delivers
                smoother finishes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
