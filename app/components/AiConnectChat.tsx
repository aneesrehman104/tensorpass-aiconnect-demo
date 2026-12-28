"use client";

import { useMemo } from "react";
import { AiConnect } from "@tensorpass/aiconnect";
import { AiChatPopup, AiConnectProvider } from "@tensorpass/aiconnect-react";
import "@tensorpass/aiconnect-react/styles.css";

const SYSTEM = [
  "You are the shopping assistant for Northwind Supply, a demo store built by Anees Ur Rehman with TensorPass AI Connect.",
  "Always search the catalogue with search_products before recommending any product, and only recommend products the tool returns, with their real prices, sizes and stock.",
  "For returns, exchanges, shipping, sizing or warranty questions, use the store_policies tool and answer from it.",
  "If a product is out of stock, say so and offer the closest in-stock alternative from search results.",
  "Keep answers short and helpful. This is a demo store, so do not take orders or payments; if asked to buy, explain checkout is disabled in the demo.",
].join(" ");

export default function AiConnectChat() {
  const siteKey = process.env.NEXT_PUBLIC_TENSORPASS_SITE_KEY;
  const client = useMemo(
    () => (siteKey ? new AiConnect({ siteKey }) : null),
    [siteKey],
  );

  if (!client) {
    return (
      <div className="chat-missing" role="status">
        AI chat is not configured. Set NEXT_PUBLIC_TENSORPASS_SITE_KEY in
        .env.local and restart the dev server.
      </div>
    );
  }

  return (
    <AiConnectProvider client={client} locale="en">
      <AiChatPopup
        system={SYSTEM}
        mcp="/api/mcp"
        suggestions={[
          "Waterproof shoes for hiking under $140",
          "What is your returns policy?",
          "I am between shoe sizes, what should I pick?",
          "A gift for someone who does home workouts",
        ]}
      />
    </AiConnectProvider>
  );
}
