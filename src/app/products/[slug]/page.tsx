"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Package, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { SectionLink } from "@/components/SectionLink";
import { Footer } from "@/components/Footer";
import { KAPI_PRODUCTS, ProductItem } from "@/data/kapiData";
import { fetchPublicProducts } from "@/lib/kapiApi";

export default function ProductDetailPage() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug || "";

  const [products, setProducts] = useState<ProductItem[]>(KAPI_PRODUCTS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetchPublicProducts().then(({ products: liveProducts }) => {
      if (active) {
        if (liveProducts.length > 0) setProducts(liveProducts);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const product = products.find((p) => p.slug === slug) || products[0];

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Navbar />
      <main className="flex-1 bg-slate-50 py-10 lg:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-center justify-between">
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>All Products</span>
            </Link>
            {loading && <span className="text-xs text-slate-400">Syncing catalog...</span>}
          </div>

          {product && (
            <div className="grid gap-8 rounded-md border border-slate-200 bg-white p-6 sm:p-8 lg:grid-cols-12">
              <div className="flex items-center justify-center rounded border border-slate-200 bg-slate-50 p-8 lg:col-span-5">
                {product.image ? (
                  <img
                    src={product.image}
                    alt={product.name}
                    className="max-h-80 w-auto object-contain"
                  />
                ) : (
                  <div className="flex h-64 flex-col items-center justify-center text-slate-400">
                    <Package className="h-12 w-12 stroke-[1.5]" />
                    <span className="mt-2 text-sm font-medium">No Image Uploaded</span>
                  </div>
                )}
              </div>

              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="rounded px-2.5 py-0.5 text-xs font-medium text-white"
                    style={{ backgroundColor: product.accentColor }}
                  >
                    {product.grade}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                    <Package className="h-3.5 w-3.5 text-slate-500" />
                    <span>{product.weight}</span>
                  </span>
                  <span className="rounded border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                    {product.category}
                  </span>
                </div>

                <h1 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                  {product.name}
                </h1>

                <p className="mt-3 text-sm font-normal leading-relaxed text-slate-600 sm:text-base">
                  {product.summary}
                </p>

                <div className="mt-6 grid gap-6 border-t border-slate-100 pt-6 sm:grid-cols-2">
                  <div>
                    <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Recommended Applications
                    </h2>
                    <ul className="mt-3 space-y-2">
                      {product.applications.map((app) => (
                        <li key={app} className="flex items-start gap-2 text-sm text-slate-700">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                          <span>{app}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Key Benefits
                    </h2>
                    <ul className="mt-3 space-y-2">
                      {product.highlights.map((hl) => (
                        <li key={hl} className="flex items-start gap-2 text-sm text-slate-700">
                          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {product.variants && product.variants.length > 0 && (
                  <div className="mt-6 border-t border-slate-100 pt-5">
                    <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Available Pack Sizes &amp; SKUs
                    </h2>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {product.variants.map((v) => (
                        <span
                          key={v.id}
                          className="rounded border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700"
                        >
                          {v.size} ({v.sku})
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-8 flex flex-wrap gap-3 border-t border-slate-100 pt-6">
                  <SectionLink
                    sectionId="contact"
                    productName={product.name}
                    className="inline-flex items-center gap-2 rounded bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
                  >
                    <span>Request Bulk / Dealer Quote</span>
                    <ArrowRight className="h-4 w-4" />
                  </SectionLink>
                  <Link
                    href="/distributors-dealers"
                    className="inline-flex items-center gap-2 rounded border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
                  >
                    <span>Find Authorized Dealers</span>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
