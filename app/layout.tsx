import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import { bakeryConfig } from "@/data/bakery";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-serif",
  display: "swap"
});

const sans = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap"
});

export function generateMetadata(): Metadata {
  return {
    title: bakeryConfig.brand.seoTitle,
    description: bakeryConfig.brand.seoDescription,
    metadataBase: new URL("https://maisonduble.example"),
    alternates: {
      canonical: "/"
    },
    openGraph: {
      title: bakeryConfig.brand.seoTitle,
      description: bakeryConfig.brand.seoDescription,
      images: [bakeryConfig.hero.image.src],
      type: "website"
    }
  };
}

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${serif.variable} ${sans.variable} font-sans antialiased`}>{children}</body>
    </html>
  );
}
