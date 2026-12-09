"use client";

import React, { useState, useEffect } from "react";
import { MapPin, Phone, Mail, CheckCircle2, Send } from "lucide-react";
import { KAPI_CONTACT, KAPI_PRODUCTS, ProductItem } from "@/data/kapiData";
import { fetchPublicProducts, submitPublicInquiry } from "@/lib/kapiApi";
import { CustomSelect } from "@/components/CustomSelect";

const INQUIRY_ROLE_OPTIONS = [
  { value: "Distributor", label: "Become a Distributor" },
  { value: "Retailer", label: "Retailer / Dealer Onboarding" },
  { value: "Contractor", label: "Contractor / Bulk Project Order" },
];

interface ContactInquirySectionProps {
  selectedProduct: string;
  prefilledMessage?: string;
}

export function ContactInquirySection({
  selectedProduct,
  prefilledMessage = "",
}: ContactInquirySectionProps) {
  const [products, setProducts] = useState<ProductItem[]>(KAPI_PRODUCTS);
  const [formState, setFormState] = useState({
    name: "",
    businessName: "",
    phone: "",
    role: "Distributor",
    product: selectedProduct || KAPI_PRODUCTS[0].name,
    city: "",
    message: "",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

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

  const productOptions = [
    ...products.map((p) => ({ value: p.name, label: `${p.name} (${p.weight})` })),
    { value: "Full Product Range", label: "Full Product Range" },
  ];

  useEffect(() => {
    if (selectedProduct || prefilledMessage) {
      setFormState((prev) => ({
        ...prev,
        ...(selectedProduct ? { product: selectedProduct } : {}),
        ...(prefilledMessage ? { message: prefilledMessage } : {}),
      }));
    }
  }, [selectedProduct, prefilledMessage]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPhone = formState.phone.replace(/\D/g, "");

    if (!formState.name.trim()) {
      setError("Please enter your full name.");
      return;
    }
    if (cleanedPhone.length !== 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (!formState.city.trim()) {
      setError("Please enter your city or region.");
      return;
    }

    setError("");
    setSubmitting(true);
    const result = await submitPublicInquiry({
      name: formState.name.trim(),
      businessName: formState.businessName.trim(),
      phone: cleanedPhone,
      city: formState.city.trim(),
      role: formState.role,
      product: formState.product,
      message: formState.message.trim(),
    });
    setSubmitting(false);

    if (!result.ok) {
      setError(result.error || "Failed to submit inquiry.");
      return;
    }

    setSubmitted(true);
  };

  return (
    <section id="contact" className="bg-slate-50 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium uppercase tracking-wider text-blue-600">
              Partner &amp; Bulk Inquiries
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              Connect With Kapi Ready Plast
            </h2>
            <p className="mt-3 text-sm font-normal leading-relaxed text-slate-600">
              Looking for regional distributorship, retail dealership, or bulk project supply?
              Share your requirements and our Surat sales team will connect with you.
            </p>

            <div className="mt-8 space-y-3">
              {KAPI_CONTACT.branches.map((branch) => (
                <div
                  key={branch.label}
                  className="flex items-start gap-3 rounded-md border border-slate-200 bg-white p-4"
                >
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                      {branch.label}
                    </p>
                    <p className="mt-0.5 text-sm font-normal text-slate-800">{branch.address}</p>
                  </div>
                </div>
              ))}

              <div className="flex items-start gap-3 rounded-md border border-slate-200 bg-white p-4">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                    Sales &amp; Dealership Desk
                  </p>
                  <a
                    href={KAPI_CONTACT.phoneHref}
                    className="mt-0.5 block text-sm font-medium text-slate-800 hover:text-blue-600"
                  >
                    {KAPI_CONTACT.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-md border border-slate-200 bg-white p-4">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                    Email
                  </p>
                  <a
                    href={KAPI_CONTACT.emailHref}
                    className="mt-0.5 block text-sm font-medium text-slate-800 hover:text-blue-600"
                  >
                    {KAPI_CONTACT.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-md border border-slate-200 bg-white p-6 sm:p-8">
              {submitted ? (
                <div className="py-10 text-center">
                  <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded border border-emerald-200 bg-emerald-50 text-emerald-600">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">
                    Inquiry Received
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
                    Thank you, {formState.name}. Our team will reach out on{" "}
                    <span className="font-medium text-slate-900">{formState.phone}</span> regarding{" "}
                    <span className="font-medium text-slate-900">{formState.product}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormState((prev) => ({
                        ...prev,
                        name: "",
                        businessName: "",
                        phone: "",
                        city: "",
                        message: "",
                      }));
                    }}
                    className="mt-6 rounded border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="border-b border-slate-100 pb-4">
                    <h3 className="text-lg font-semibold text-slate-900">
                      Request Dealership or Bulk Quote
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      Fill in your business details below. Fields marked with * are required.
                    </p>
                  </div>

                  {error && (
                    <div className="rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                      {error}
                    </div>
                  )}

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="inq-name" className="block text-xs font-medium text-slate-700">
                        Full Name *
                      </label>
                      <input
                        id="inq-name"
                        type="text"
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        placeholder="e.g. Rajesh Patel"
                        className="mt-1.5 w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="inq-business" className="block text-xs font-medium text-slate-700">
                        Firm / Business Name
                      </label>
                      <input
                        id="inq-business"
                        type="text"
                        value={formState.businessName}
                        onChange={(e) => setFormState({ ...formState, businessName: e.target.value })}
                        placeholder="e.g. Shreeji Ceramics"
                        className="mt-1.5 w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="inq-phone" className="block text-xs font-medium text-slate-700">
                        Mobile Number (10 digits) *
                      </label>
                      <input
                        id="inq-phone"
                        type="tel"
                        maxLength={10}
                        value={formState.phone}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            phone: e.target.value.replace(/\D/g, ""),
                          })
                        }
                        placeholder="9876543210"
                        className="mt-1.5 w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="inq-city" className="block text-xs font-medium text-slate-700">
                        City / District *
                      </label>
                      <input
                        id="inq-city"
                        type="text"
                        value={formState.city}
                        onChange={(e) => setFormState({ ...formState, city: e.target.value })}
                        placeholder="e.g. Surat, Gujarat"
                        className="mt-1.5 w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <CustomSelect
                      id="inq-role"
                      label="Inquiry Type"
                      value={formState.role}
                      options={INQUIRY_ROLE_OPTIONS}
                      onChange={(val) => setFormState({ ...formState, role: val })}
                    />
                    <CustomSelect
                      id="inq-product"
                      label="Primary Product Interest"
                      value={formState.product}
                      options={productOptions}
                      onChange={(val) => setFormState({ ...formState, product: val })}
                    />
                  </div>

                  <div>
                    <label htmlFor="inq-message" className="block text-xs font-medium text-slate-700">
                      Requirement / Message
                    </label>
                    <textarea
                      id="inq-message"
                      rows={3}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Estimated monthly bag volume or site location details..."
                      className="mt-1.5 w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:opacity-60 sm:w-auto"
                  >
                    <Send className="h-4 w-4" />
                    <span>{submitting ? "Submitting..." : "Submit Inquiry"}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
