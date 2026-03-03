import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kuluki Sarbath — Premium Craft Juice",
  description:
    "Experience the finest cold-pressed strawberry sarbath. Crafted in small batches, 100% natural, zero preservatives. Kuluki — the luxury beverage born from tradition.",
  keywords: ["Kuluki Sarbath", "premium juice", "cold-pressed", "strawberry beverage", "luxury drink"],
  openGraph: {
    title: "Kuluki Sarbath — Premium Craft Juice",
    description: "Liquid luxury. Crafted with passion. Cold-pressed. Zero preservatives.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body className="noise">{children}</body>
    </html>
  );
}
