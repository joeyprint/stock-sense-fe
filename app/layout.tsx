import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

// shortcut: Geist stays until F0.3 swaps in Lato + Chakra Petch.
const sans = Geist({ variable: "--font-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "StockSense",
  description: "ติดตามหุ้นสหรัฐฯ และ Watchlist",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="th" className={`${sans.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
