import React from "react";
import { Navbar } from "@/components/Navbar";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { ProductCatalog } from "@/components/ProductCatalog";
import { Footer } from "@/components/Footer";

export default function ProductsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Navbar />
      <main className="flex-1">
        <PageHeroBanner
          badge="Kapi Ready Plast • Product Lineup"
          title="Our Products"
          subtitle="Complete range of Kapi Ready Plast tile adhesives, block jointing mortar, and ready mix plaster—synced with our live product catalog."
          image="/images/hero/hero-site.webp"
          imageAlt="Tile adhesive application on modern floor"
        />
        <ProductCatalog />
      </main>
      <Footer />
    </div>
  );
}
