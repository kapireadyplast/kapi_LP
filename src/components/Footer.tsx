import React from "react";
import { KAPI_CONTACT, KAPI_PRODUCTS } from "@/data/kapiData";

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <img
              src="/images/brand/logo-white.png"
              alt="Kapi Ready Plast"
              className="h-10 w-auto object-contain"
            />
            <p className="mt-4 max-w-sm text-sm font-normal leading-relaxed text-slate-400">
              {KAPI_CONTACT.certification}. Manufacturing polymer-modified tile adhesives, block
              jointing mortar, and ready mix plaster with an integrated 3-tier B2B distribution
              network.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">Products</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {KAPI_PRODUCTS.map((p) => (
                <li key={p.id}>
                  <a href="#products" className="text-slate-400 transition-colors hover:text-white">
                    {p.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Offices &amp; Plant
            </h3>
            <div className="mt-3 space-y-2.5 text-sm text-slate-400">
              {KAPI_CONTACT.branches.map((branch) => (
                <p key={branch.label} className="leading-snug">
                  <span className="font-medium text-slate-300">{branch.label}:</span>{" "}
                  {branch.address}
                </p>
              ))}
              <p className="pt-1">
                Phone:{" "}
                <a href={KAPI_CONTACT.phoneHref} className="text-slate-200 hover:text-white">
                  {KAPI_CONTACT.phone}
                </a>
              </p>
              <p>
                Email:{" "}
                <a href={KAPI_CONTACT.emailHref} className="text-slate-200 hover:text-white">
                  {KAPI_CONTACT.email}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} {KAPI_CONTACT.company}. All rights reserved.</p>
          <p>{KAPI_CONTACT.tagline} • {KAPI_CONTACT.certification}</p>
        </div>
      </div>
    </footer>
  );
}
