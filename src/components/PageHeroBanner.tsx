import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface PageHeroBannerProps {
  title: string;
  subtitle: string;
  badge?: string;
  image: string;
  imageAlt: string;
  children?: React.ReactNode;
}

export function PageHeroBanner({
  title,
  subtitle,
  badge,
  image,
  imageAlt,
  children,
}: PageHeroBannerProps) {
  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-slate-900">
      <img
        src={image}
        alt={imageAlt}
        className="absolute inset-0 h-full w-full object-cover object-center opacity-45"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/75 to-slate-900/50" />

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="animate-kapi-fade-up flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Home</span>
            </Link>

            {badge && (
              <div className="mt-3">
                <span className="inline-block rounded border border-white/20 bg-white/10 px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider text-slate-200 backdrop-blur-xs">
                  {badge}
                </span>
              </div>
            )}

            <h1 className="mt-2.5 text-2xl font-semibold tracking-tight text-white sm:text-3xl lg:text-4xl">
              {title}
            </h1>
            <p className="mt-2 max-w-2xl text-sm font-normal leading-relaxed text-slate-200 sm:text-base">
              {subtitle}
            </p>
          </div>

          {children && <div className="shrink-0">{children}</div>}
        </div>
      </div>
    </section>
  );
}
