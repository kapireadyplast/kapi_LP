"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { BrandMarqueeStrip } from "@/components/BrandMarqueeStrip";
import { AboutVisionSection } from "@/components/AboutVisionSection";
import { ImpactStatsSection } from "@/components/ImpactStatsSection";
import { ProductCatalog } from "@/components/ProductCatalog";
import { BagCalculatorSection } from "@/components/BagCalculatorSection";
import { AdhesiveComparisonSection } from "@/components/AdhesiveComparisonSection";
import { SiteProcessSection } from "@/components/SiteProcessSection";
import { SupplyChainSection } from "@/components/SupplyChainSection";
import { WhyKapiSection } from "@/components/WhyKapiSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { ContactInquirySection } from "@/components/ContactInquirySection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  const [selectedProduct, setSelectedProduct] = useState("");
  const [prefilledMessage, setPrefilledMessage] = useState("");

  const handleSelectProduct = (productName: string, note = "") => {
    setSelectedProduct(productName);
    if (note) setPrefilledMessage(note);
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
        <BrandMarqueeStrip />
        <AboutVisionSection />
        <ImpactStatsSection />
        <ProductCatalog onSelectProduct={(name) => handleSelectProduct(name)} />
        <BagCalculatorSection
          onQuoteWithEstimate={(name, note) => handleSelectProduct(name, note)}
        />
        <AdhesiveComparisonSection />
        <SiteProcessSection />
        <SupplyChainSection />
        <WhyKapiSection />
        <TestimonialsSection />
        <ContactInquirySection
          selectedProduct={selectedProduct}
          prefilledMessage={prefilledMessage}
        />
      </main>
      <Footer />
    </div>
  );
}
