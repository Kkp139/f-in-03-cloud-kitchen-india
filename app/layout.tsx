import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TiffinBox Cloud Kitchen | Order Fresh Home Food Online | Ahmedabad, Surat",
  description: "Order fresh, homestyle food directly on WhatsApp. No Zomato/Swiggy fees. Daily tiffin, subscription meals & party orders. Delivered hot in 45 mins.",
  keywords: "cloud kitchen Ahmedabad, tiffin service Surat, home food delivery Ahmedabad, WhatsApp food order, daily meal subscription, homestyle food delivery Gujarat",
  openGraph: {
    title: "TiffinBox Cloud Kitchen | Fresh Home Food",
    description: "Order directly on WhatsApp. No commission, fresher food, better price.",
    type: "website",
    locale: "en_IN",
  },
  other: {
    "geo.region": "IN-GJ",
    "geo.placename": "Ahmedabad",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className="scroll-smooth">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
