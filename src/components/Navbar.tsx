"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Menu,
  X,
  ArrowUpRight,
  Phone,
  ChevronDown,
  Package,
  Users,
  Network,
  HelpCircle,
  Briefcase,
  Wrench,
} from "lucide-react";
import { KAPI_CONTACT, KAPI_PRODUCTS, ProductItem } from "@/data/kapiData";
import { fetchPublicProducts } from "@/lib/kapiApi";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pagesOpen, setPagesOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [products, setProducts] = useState<ProductItem[]>(KAPI_PRODUCTS);

  const pagesRef = useRef<HTMLDivElement | null>(null);
  const productsRef = useRef<HTMLDivElement | null>(null);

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

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      const target = e.target as Node;
      if (pagesRef.current && !pagesRef.current.contains(target)) {
        setPagesOpen(false);
      }
      if (productsRef.current && !productsRef.current.contains(target)) {
        setProductsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isHome = pathname === "/";
  const isProducts = pathname?.startsWith("/products");
  const isPagesActive =
    pathname?.startsWith("/our-services") ||
    pathname?.startsWith("/distributors-dealers") ||
    pathname?.startsWith("/faq") ||
    pathname?.startsWith("/work-sample");

  const navLinkClass = (active: boolean) =>
    `rounded px-3 py-1.5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-blue-600 ${
      active
        ? "bg-blue-50 text-blue-600"
        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
    }`;

  const handleLogoOrHomeClick = (e: React.MouseEvent) => {
    setMobileOpen(false);
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSectionClick = (e: React.MouseEvent, sectionId: string) => {
    e.preventDefault();
    setMobileOpen(false);
    setPagesOpen(false);
    if (pathname === "/") {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    } else {
      sessionStorage.setItem("kapi_scroll_target", sectionId);
      router.push("/");
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[70px] max-w-[1380px] items-center justify-between px-4 sm:px-6 lg:px-10">
        <Link
          href="/"
          onClick={handleLogoOrHomeClick}
          className="flex shrink-0 items-center focus:outline-none focus-visible:ring-1 focus-visible:ring-blue-600"
        >
          <img
            src="/images/brand/logo-color.png"
            alt="Kapi Ready Plast - We Build A Trust"
            className="h-11 w-auto object-contain"
          />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          <Link href="/" onClick={handleLogoOrHomeClick} className={navLinkClass(isHome)}>
            Home
          </Link>

          <div
            ref={pagesRef}
            className="relative"
            onMouseEnter={() => setPagesOpen(true)}
            onMouseLeave={() => setPagesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setPagesOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1 ${navLinkClass(Boolean(isPagesActive))}`}
            >
              <span>Pages</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  pagesOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {pagesOpen && (
              <div className="absolute top-full left-0 z-50 pt-1.5">
                <div className="w-60 rounded-md border border-slate-200 bg-white py-1.5 shadow-sm">
                  <Link
                    href="/our-services"
                    onClick={() => setPagesOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2 text-sm text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 focus:outline-none"
                  >
                    <Wrench className="h-4 w-4 text-blue-600" />
                    <span>Our Services</span>
                  </Link>
                  <Link
                    href="/faq"
                    onClick={() => setPagesOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2 text-sm text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 focus:outline-none"
                  >
                    <HelpCircle className="h-4 w-4 text-blue-600" />
                    <span>FAQ</span>
                  </Link>
                  <Link
                    href="/distributors-dealers"
                    onClick={() => setPagesOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2 text-sm text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 focus:outline-none"
                  >
                    <Users className="h-4 w-4 text-blue-600" />
                    <span>Distributor &amp; Dealer</span>
                  </Link>
                  <Link
                    href="/work-sample"
                    onClick={() => setPagesOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2 text-sm text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 focus:outline-none"
                  >
                    <Briefcase className="h-4 w-4 text-blue-600" />
                    <span>Work Sample</span>
                  </Link>
                  <Link
                    href="/#supply-chain"
                    onClick={(e) => handleSectionClick(e, "supply-chain")}
                    className="flex items-center gap-2.5 border-t border-slate-100 px-4 py-2 text-sm text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 focus:outline-none"
                  >
                    <Network className="h-4 w-4 text-blue-600" />
                    <span>Distribution Platform</span>
                  </Link>
                </div>
              </div>
            )}
          </div>

          <div
            ref={productsRef}
            className="relative"
            onMouseEnter={() => setProductsOpen(true)}
            onMouseLeave={() => setProductsOpen(false)}
          >
            <button
              type="button"
              onClick={() => setProductsOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1 ${navLinkClass(Boolean(isProducts))}`}
            >
              <span>Our Products</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  productsOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {productsOpen && (
              <div className="absolute top-full left-0 z-50 pt-1.5">
                <div
                  className={`rounded-md border border-slate-200 bg-white py-1.5 shadow-sm ${
                    products.length > 4 ? "w-[640px]" : "min-w-[290px] max-w-[360px]"
                  }`}
                >
                  <Link
                    href="/products"
                    onClick={() => setProductsOpen(false)}
                    className="flex items-center justify-between border-b border-slate-100 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-blue-600 hover:bg-slate-50 focus:outline-none"
                  >
                    <span>All Products ({products.length})</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  <div
                    className={`kapi-thin-scroll grid max-h-[70vh] overflow-y-auto p-1.5 ${
                      products.length > 4 ? "grid-cols-2 gap-x-2" : "grid-cols-1"
                    }`}
                  >
                    {products.map((product) => (
                      <Link
                        key={product.id}
                        href={`/products/${product.slug}`}
                        onClick={() => setProductsOpen(false)}
                        className="flex items-center justify-between gap-2 rounded px-3 py-2 text-sm text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 focus:outline-none"
                      >
                        <span className="flex items-center gap-2">
                          <Package className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                          <span>{product.name}</span>
                        </span>
                        <span className="shrink-0 text-[11px] text-slate-400">
                          {product.grade}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/#about"
            onClick={(e) => handleSectionClick(e, "about")}
            className={navLinkClass(false)}
          >
            About Us
          </Link>

          <Link
            href="/#contact"
            onClick={(e) => handleSectionClick(e, "contact")}
            className={navLinkClass(false)}
          >
            Contact
          </Link>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <a
            href={KAPI_CONTACT.phoneHref}
            className="inline-flex items-center gap-1.5 rounded border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-100 focus:outline-none"
          >
            <Phone className="h-3.5 w-3.5 text-slate-500" />
            <span>{KAPI_CONTACT.phone}</span>
          </a>
          <Link
            href="/#contact"
            onClick={(e) => handleSectionClick(e, "contact")}
            className="inline-flex items-center gap-1.5 rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus:outline-none"
          >
            <span>Contact Us</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <a
            href={KAPI_CONTACT.instagramUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="inline-flex h-9 w-9 items-center justify-center rounded border border-slate-200 text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
          </a>
          <a
            href={KAPI_CONTACT.facebookUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
            className="inline-flex h-9 w-9 items-center justify-center rounded border border-slate-200 text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center rounded border border-slate-200 p-2 text-slate-700 hover:bg-slate-50 focus:outline-none lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-1.5">
            <Link href="/" onClick={handleLogoOrHomeClick} className={navLinkClass(isHome)}>
              Home
            </Link>
            <Link
              href="/our-services"
              onClick={() => setMobileOpen(false)}
              className={navLinkClass(pathname === "/our-services")}
            >
              Our Services
            </Link>
            <Link
              href="/faq"
              onClick={() => setMobileOpen(false)}
              className={navLinkClass(pathname === "/faq")}
            >
              FAQ
            </Link>
            <Link
              href="/distributors-dealers"
              onClick={() => setMobileOpen(false)}
              className={navLinkClass(pathname === "/distributors-dealers")}
            >
              Distributor &amp; Dealer
            </Link>
            <Link
              href="/work-sample"
              onClick={() => setMobileOpen(false)}
              className={navLinkClass(pathname === "/work-sample")}
            >
              Work Sample
            </Link>

            <div>
              <button
                type="button"
                onClick={() => setMobileProductsOpen((prev) => !prev)}
                className={`flex w-full items-center justify-between ${navLinkClass(Boolean(isProducts))}`}
              >
                <span>Our Products ({products.length})</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileProductsOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileProductsOpen && (
                <div className="mt-1 ml-3 flex flex-col gap-1 border-l border-slate-200 pl-3">
                  <Link
                    href="/products"
                    onClick={() => setMobileOpen(false)}
                    className="py-1 text-xs font-medium text-blue-600"
                  >
                    View All Products
                  </Link>
                  {products.map((product) => (
                    <Link
                      key={product.id}
                      href={`/products/${product.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className="py-1 text-sm text-slate-600 hover:text-slate-900"
                    >
                      {product.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/#about"
              onClick={(e) => handleSectionClick(e, "about")}
              className={navLinkClass(false)}
            >
              About Us
            </Link>
            <Link
              href="/#contact"
              onClick={(e) => handleSectionClick(e, "contact")}
              className={navLinkClass(false)}
            >
              Contact
            </Link>

            <div className="mt-2 flex flex-col gap-2 border-t border-slate-100 pt-3">
              <a
                href={KAPI_CONTACT.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700"
              >
                <Phone className="h-4 w-4 text-slate-500" />
                <span>{KAPI_CONTACT.phone}</span>
              </a>
              <Link
                href="/#contact"
                onClick={(e) => handleSectionClick(e, "contact")}
                className="inline-flex items-center justify-center gap-1.5 rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white"
              >
                <span>Contact Us</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
