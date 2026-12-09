"use client";

import React, { useState, useEffect } from "react";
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

  useEffect(() => {
    if (typeof window === "undefined") return;

    const pendingProduct = sessionStorage.getItem("kapi_selected_product");
    if (pendingProduct) {
      setSelectedProduct(pendingProduct);
      sessionStorage.removeItem("kapi_selected_product");
    }

    const target = sessionStorage.getItem("kapi_scroll_target");
    if (target) {
      sessionStorage.removeItem("kapi_scroll_target");
      setTimeout(() => {
        document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
      }, 120);
    }

    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname);
    }
  }, []);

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
