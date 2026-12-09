"use client";

import React from "react";
import { usePathname, useRouter } from "next/navigation";

interface SectionLinkProps {
  sectionId: string;
  productName?: string;
  className?: string;
  onAfterClick?: () => void;
  children: React.ReactNode;
}

export function SectionLink({
  sectionId,
  productName,
  className = "",
  onAfterClick,
  children,
}: SectionLinkProps) {
  const pathname = usePathname();
  const router = useRouter();

  const handleClick = () => {
    if (onAfterClick) onAfterClick();
    if (productName) {
      sessionStorage.setItem("kapi_selected_product", productName);
    }

    if (pathname === "/") {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    } else {
      sessionStorage.setItem("kapi_scroll_target", sectionId);
      router.push("/");
    }
  };

  return (
    <button type="button" onClick={handleClick} className={className}>
      {children}
    </button>
  );
}
