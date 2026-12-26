import type { Metadata } from "next";
import { Suspense } from "react";
import { Plus_Jakarta_Sans, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollToTop } from "@/components/ScrollToTop";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Nankhoma Urban Farm | Family Leisure & Outdoor Recreation in Lilongwe",
    template: "%s | Nankhoma Urban Farm",
  },
  icons: {
    icon: "/logo.jpg",
    shortcut: "/logo.jpg",
    apple: "/logo.jpg",
  },
  description:
    "Discover Nankhoma Urban Farm in Area 49, New Shire, Lilongwe, Malawi. A welcoming family leisure and outdoor recreation destination with swimming, gardens, animal viewing, and event spaces.",
  keywords: [
    "Nankhoma Urban Farm",
    "Family activities in Lilongwe",
    "Places to visit in Lilongwe",
    "Swimming pools in Lilongwe",
    "Family outings in Malawi",
    "Outdoor events venues Lilongwe",
    "Area 49 New Shire Lilongwe",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${bricolage.variable} h-full antialiased`}>
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-white text-[#0b2419] selection:bg-[#facc15] selection:text-[#071a11]"
      >
        <Suspense fallback={<div className="h-20" />}>
          <Navbar />
        </Suspense>
        <main className="flex-1">{children}</main>
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}
