import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/dm-sans";
import AiConnectChat from "./components/AiConnectChat";
import "./globals.css";

export const metadata: Metadata = {
  title: "Northwind Supply | Outdoor Clothing, Footwear & Gear",
  description:
    "Shop hiking boots, running shoes, waterproof jackets, bags and training gear. Check sizes, colors, availability and delivery options at Northwind Supply.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const siteKey = process.env.NEXT_PUBLIC_TENSORPASS_SITE_KEY?.trim();

  return (
    <html lang="en">
      <body id="top">
        <a className="skip-link" href="#products">
          Skip to products
        </a>
        {children}
        {siteKey && siteKey !== "tpk_your_public_site_key" && <AiConnectChat siteKey={siteKey} />}
      </body>
    </html>
  );
}
