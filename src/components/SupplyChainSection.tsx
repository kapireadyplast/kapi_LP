import React from "react";
import { Factory, Warehouse, Store, Check, FileText, Boxes, ReceiptIndianRupee, Ticket } from "lucide-react";
import { SUPPLY_CHAIN_TIERS, PLATFORM_MODULES } from "@/data/kapiData";
import { Reveal } from "@/components/Reveal";

const TIER_ICONS = [Factory, Warehouse, Store];
const MODULE_ICONS = [FileText, Boxes, ReceiptIndianRupee, Ticket];

export function SupplyChainSection() {
  return (
    <section id="supply-chain" className="border-b border-slate-200 bg-slate-50 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-wider text-blue-600">
            Kapi Distribution System
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Connected 3-Tier B2B Supply Chain Platform
          </h2>
          <p className="mt-2 text-sm font-normal leading-relaxed text-slate-600">
            Beyond manufacturing, Kapi Ready Plast operates a dedicated digital distribution portal
            linking Plant HQ, Distributors, and Retailers with live inventory, GST invoicing, and
            party-wise pricing.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {SUPPLY_CHAIN_TIERS.map((item, idx) => {
            const Icon = TIER_ICONS[idx] ?? Factory;
            return (
              <Reveal key={item.role} delayMs={idx * 75}>
                <div
                  className="h-full rounded-md border border-slate-200 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300"
                >
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded border border-slate-200 bg-slate-50 text-blue-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                    {item.tier} • {item.role}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm font-normal leading-relaxed text-slate-600">
                  {item.description}
                </p>

                <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                  {item.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2 text-sm text-slate-700">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-10 rounded-md border border-slate-200 bg-white p-6 sm:p-8">
          <div className="border-b border-slate-100 pb-4">
            <h3 className="text-lg font-semibold text-slate-900">
              Built-In Portal Capabilities
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Every authorized distributor and retailer gets role-based access to manage daily
              operations without spreadsheets.
            </p>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PLATFORM_MODULES.map((mod, idx) => {
              const Icon = MODULE_ICONS[idx] ?? FileText;
              return (
                <div key={mod.title} className="flex flex-col">
                  <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded border border-slate-200 bg-slate-50 text-slate-700">
                    <Icon className="h-4 w-4 text-blue-600" />
                  </div>
                  <h4 className="text-sm font-semibold text-slate-900">{mod.title}</h4>
                  <p className="mt-1.5 text-sm font-normal leading-relaxed text-slate-600">
                    {mod.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
