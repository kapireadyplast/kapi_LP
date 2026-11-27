import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ProductCatalog } from "@/components/ProductCatalog";
import { Footer } from "@/components/Footer";

export default function ProductsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Navbar />
      <main className="flex-1">
        <div className="border-b border-slate-200 bg-slate-50 py-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Home</span>
            </Link>
            <h1 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              Our Products
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
              Complete range of Kapi Ready Plast tile adhesives, block jointing mortar, and ready
              mix plaster—synced with our live product catalog.
            </p>
          </div>
        </div>
        <ProductCatalog />
      </main>
      <Footer />
    </div>
  );
}
