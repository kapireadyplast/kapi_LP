import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ScrollToTop } from "@/components/ScrollToTop";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Kapi Ready Plast | Tile Adhesives, Block Mortar & B2B Distribution",
  description:
    "ISO 9001:2015 certified manufacturer of Tilegrip Adhesives, Blockgrip Mortar, and Ready Mix Plaster, powered by the Kapi 3-Tier B2B Distribution System.",
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-white text-slate-900 antialiased">
        {children}
        <ScrollToTop />
      </body>
    </html>
  );
}
