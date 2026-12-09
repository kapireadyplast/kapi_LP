"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Check, ArrowRight, Package } from "lucide-react";
import { KAPI_PRODUCTS, ProductItem } from "@/data/kapiData";
import { fetchPublicProducts } from "@/lib/kapiApi";
import { Reveal } from "@/components/Reveal";
import { SectionLink } from "@/components/SectionLink";

interface ProductCatalogProps {
  onSelectProduct?: (productName: string) => void;
}

export function ProductCatalog({ onSelectProduct }: ProductCatalogProps) {
  const [products, setProducts] = useState<ProductItem[]>(KAPI_PRODUCTS);
  const [activeCategory, setActiveCategory] = useState<string>("All");

  useEffect(() => {
    let active = true;
    fetchPublicProducts().then(({ products: liveProducts }) => {
      if (active && liveProducts.length > 0) {
        setProducts(liveProducts);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const categories = ["All", ...Array.from(new Set(products.map((p) => p.category)))];

  const filteredProducts =
    activeCategory === "All"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <section id="products" className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 pb-2 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-blue-600">
              Product Catalog
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              Built for Strong Bonding &amp; Site Efficiency
            </h2>
            <p className="mt-2 max-w-2xl text-sm font-normal text-slate-600">
              Factory-formulated adhesives, block jointing mortar, and ready mix plaster engineered
              for consistent site performance.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "border-blue-600 bg-blue-600 text-white"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product, idx) => (
            <Reveal key={product.id} delayMs={idx * 60}>
              <article
                className="group flex h-full flex-col justify-between rounded-md border border-slate-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-xs"
              >
                <div>
                  <div className="relative flex h-60 items-center justify-center overflow-hidden border-b border-slate-200 bg-slate-50 p-6">
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-slate-400">
                        <Package className="h-10 w-10 stroke-[1.5]" />
                        <span className="mt-2 text-xs font-medium">No Image Uploaded</span>
                      </div>
                    )}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span
                      className="rounded px-2 py-0.5 text-xs font-medium text-white"
                      style={{ backgroundColor: product.accentColor }}
                    >
                      {product.grade}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3 flex items-center gap-1 rounded border border-slate-200 bg-white px-2 py-0.5 text-xs font-medium text-slate-700">
                    <Package className="h-3 w-3 text-slate-500" />
                    <span>{product.weight}</span>
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-slate-500">{product.category}</span>
                    <span className="text-xs font-medium text-slate-500">{product.code}</span>
                  </div>
                  <Link href={`/products/${product.slug}`} className="block">
                    <h3 className="mt-1 text-lg font-semibold text-slate-900 transition-colors hover:text-blue-600">
                      {product.name}
                    </h3>
                  </Link>
                  <p className="mt-2 text-sm font-normal leading-relaxed text-slate-600">
                    {product.summary}
                  </p>

                  <div className="mt-4 border-t border-slate-100 pt-3">
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                      Recommended Applications
                    </p>
                    <ul className="mt-2 space-y-1.5">
                      {product.applications.map((app) => (
                        <li key={app} className="flex items-start gap-2 text-sm text-slate-700">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                          <span>{app}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-5 py-3">
                <Link
                  href={`/products/${product.slug}`}
                  className="text-xs font-medium text-slate-600 hover:text-slate-900"
                >
                  View Details →
                </Link>
                {onSelectProduct ? (
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product.name)}
                    className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700"
                  >
                    <span>Request Quote</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                ) : (
                  <SectionLink
                    sectionId="contact"
                    productName={product.name}
                    className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700"
                  >
                    <span>Request Quote</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </SectionLink>
                )}
              </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
