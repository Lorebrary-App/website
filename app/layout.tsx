import { Cormorant_Garamond, Crimson_Pro } from "next/font/google";
import type { Metadata } from "next";
import { site } from "@/content/site";
import "./globals.css";

// Both are variable Google fonts: 3 woff2 files in total (Cormorant normal + italic, Crimson normal).
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-cormorant",
});

const crimson = Crimson_Pro({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-crimson",
});

export const metadata: Metadata = { metadataBase: new URL(site.url) };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${cormorant.variable} ${crimson.variable}`}>
      <body>{children}</body>
    </html>
  );
}
