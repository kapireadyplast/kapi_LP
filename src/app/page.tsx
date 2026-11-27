"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutVisionSection } from "@/components/AboutVisionSection";
import { ProductCatalog } from "@/components/ProductCatalog";
import { SupplyChainSection } from "@/components/SupplyChainSection";
import { WhyKapiSection } from "@/components/WhyKapiSection";
import { ContactInquirySection } from "@/components/ContactInquirySection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  const [selectedProduct, setSelectedProduct] = useState("");

  const handleSelectProduct = (productName: string) => {
    setSelectedProduct(productName);
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutVisionSection />
        <ProductCatalog onSelectProduct={handleSelectProduct} />
        <SupplyChainSection />
        <WhyKapiSection />
        <ContactInquirySection selectedProduct={selectedProduct} />
      </main>
      <Footer />
    </div>
  );
}
