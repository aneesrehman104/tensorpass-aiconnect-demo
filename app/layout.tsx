import type { Metadata } from "next";
import type { ReactNode } from "react";
import AiConnectChat from "./components/AiConnectChat";
import "./globals.css";

export const metadata: Metadata = {
  title: "Northwind Supply — AI Connect demo store",
  description:
    "A small Next.js demo store by Anees Ur Rehman. Product search, sizing and returns help run through TensorPass AI Connect and an MCP catalogue server.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to products
        </a>
        {children}
        <AiConnectChat />
      </body>
    </html>
  );
}
