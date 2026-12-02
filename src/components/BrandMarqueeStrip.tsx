import React from "react";

const MARQUEE_ITEMS = [
  "ISO 9001:2015 CERTIFIED",
  "ESTABLISHED 2012",
  "KAPI TILEGRIP K1 (C1T)",
  "KAPI TILEGRIP K2 (C2T)",
  "KAPI TILEGRIP K3 (C2TE)",
  "KAPI TILEGRIP K4 (C2TES1)",
  "KAPI BLOCKGRIP A",
  "KAPI READY MIX PLASTER (40 KG)",
  "GRADED MICRON SAND",
  "3-TIER B2B DISTRIBUTION",
];

export function BrandMarqueeStrip() {
  return (
    <div className="overflow-hidden border-y border-slate-200 bg-slate-900 py-3 text-slate-200">
      <div className="animate-kapi-marquee flex items-center gap-8 whitespace-nowrap text-xs font-medium tracking-wider uppercase">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
          <span key={`${item}-${idx}`} className="inline-flex items-center gap-8">
            <span>{item}</span>
            <span className="h-1.5 w-1.5 bg-[#a24b2a]" />
          </span>
        ))}
      </div>
    </div>
  );
}
