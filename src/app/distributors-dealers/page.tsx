"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, MapPin, Phone, Search, Warehouse, Store, ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { KAPI_DEALERS, DealerItem } from "@/data/kapiData";
import { fetchPublicDealers } from "@/lib/kapiApi";

export default function DistributorsDealersPage() {
  const [dealers, setDealers] = useState<DealerItem[]>(KAPI_DEALERS);
  const [isLive, setIsLive] = useState(false);
  const [loading, setLoading] = useState(true);
  const [roleFilter, setRoleFilter] = useState<"ALL" | "DISTRIBUTOR" | "RETAILER">("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    let active = true;
    fetchPublicDealers().then(({ dealers: list, isLive: live }) => {
      if (active) {
        setDealers(list);
        setIsLive(live);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const filteredDealers = dealers.filter((dealer) => {
    const matchesRole = roleFilter === "ALL" || dealer.role === roleFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      dealer.name.toLowerCase().includes(q) ||
      (dealer.businessName && dealer.businessName.toLowerCase().includes(q)) ||
      dealer.address.toLowerCase().includes(q) ||
      dealer.phone.includes(q);
    return matchesRole && matchesSearch;
  });

  const distributorCount = dealers.filter((d) => d.role === "DISTRIBUTOR").length;
  const retailerCount = dealers.filter((d) => d.role === "RETAILER").length;

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Navbar />
      <main className="flex-1 bg-slate-50">
        <div className="border-b border-slate-200 bg-white py-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Back to Home</span>
                </Link>
                <h1 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                  Authorized Distributors &amp; Dealers
                </h1>
                <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
                  Find verified Kapi Ready Plast distributors and retail dealers near your project
                  location. Network directory syncs directly with our distribution portal.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span className="rounded border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600">
                  {loading
                    ? "Syncing network..."
                    : isLive
                    ? "Live Portal Network"
                    : "Verified Gujarat Network"}
                </span>
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-1.5 rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
                >
                  <span>Become a Partner</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 rounded-md border border-slate-200 bg-white p-4 sm:flex-row sm:items-center">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setRoleFilter("ALL")}
                className={`rounded border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  roleFilter === "ALL"
                    ? "border-blue-600 bg-blue-600 text-white"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                }`}
              >
                All Partners ({dealers.length})
              </button>
              <button
                type="button"
                onClick={() => setRoleFilter("DISTRIBUTOR")}
                className={`rounded border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  roleFilter === "DISTRIBUTOR"
                    ? "border-blue-600 bg-blue-600 text-white"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                }`}
              >
                Distributors ({distributorCount})
              </button>
              <button
                type="button"
                onClick={() => setRoleFilter("RETAILER")}
                className={`rounded border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  roleFilter === "RETAILER"
                    ? "border-blue-600 bg-blue-600 text-white"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                }`}
              >
                Dealers / Retailers ({retailerCount})
              </button>
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by city, name, or phone..."
                className="w-full rounded border border-slate-300 bg-white py-2 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
              />
            </div>
          </div>

          {filteredDealers.length === 0 ? (
            <div className="mt-8 rounded-md border border-slate-200 bg-white p-10 text-center">
              <p className="text-sm font-medium text-slate-700">
                No distributors or dealers matched &ldquo;{searchQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setRoleFilter("ALL");
                }}
                className="mt-3 rounded border border-slate-300 px-3.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredDealers.map((dealer) => {
                const isDistributor = dealer.role === "DISTRIBUTOR";
                const displayName = dealer.businessName || dealer.name;
                return (
                  <div
                    key={dealer.id}
                    className="flex flex-col justify-between rounded-md border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-0.5 text-xs font-medium ${
                            isDistributor
                              ? "border-blue-200 bg-blue-50 text-blue-700"
                              : "border-slate-200 bg-slate-50 text-slate-700"
                          }`}
                        >
                          {isDistributor ? (
                            <Warehouse className="h-3.5 w-3.5" />
                          ) : (
                            <Store className="h-3.5 w-3.5" />
                          )}
                          <span>{isDistributor ? "Distributor" : "Authorized Dealer"}</span>
                        </span>
                      </div>

                      <h2 className="mt-3 text-base font-semibold text-slate-900">{displayName}</h2>

                      <div className="mt-3 flex items-start gap-2 text-sm text-slate-600">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                        <span>{dealer.address}</span>
                      </div>
                    </div>

                    <div className="mt-4 border-t border-slate-100 pt-3">
                      <a
                        href={`tel:${dealer.phone}`}
                        className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700"
                      >
                        <Phone className="h-4 w-4" />
                        <span>{dealer.phone}</span>
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
