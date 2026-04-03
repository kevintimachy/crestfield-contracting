import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Crestfield Contracting | Toronto General Contractor",
  description:
    "Licensed and insured general contractor serving Toronto and the GTA. Renovations, kitchens, bathrooms, basements, and commercial builds.",
  keywords: [
    "contractor Toronto",
    "general contractor GTA",
    "home renovation Toronto",
    "kitchen renovation Toronto",
    "basement finishing Toronto",
  ],
  openGraph: {
    title: "Crestfield Contracting | Toronto General Contractor",
    description:
      "Licensed and insured general contractor serving Toronto and the GTA.",
    type: "website",
    locale: "en_CA",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
