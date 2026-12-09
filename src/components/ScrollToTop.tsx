"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll to top"
      className="group fixed right-5 bottom-5 z-40 inline-flex h-10 w-10 items-center justify-center rounded border border-blue-600 bg-blue-600 text-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-blue-700 hover:bg-blue-700 hover:shadow-md focus:outline-none"
    >
      <ArrowUp className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
    </button>
  );
}
