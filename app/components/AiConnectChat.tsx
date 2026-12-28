"use client";

import { useMemo } from "react";
import { AiConnect } from "@tensorpass/aiconnect";
import {
  AiChatPopup,
  AiConnectProvider,
  builtInMessages,
  builtInModuleMessages,
  builtInWebMessages,
} from "@tensorpass/aiconnect-react";
import "@tensorpass/aiconnect-react/styles.css";
import styles from "./AiConnectChat.module.css";

const SYSTEM = [
  "Help Northwind Supply shoppers compare products, check availability and choose a size.",
  "Always search the catalogue with search_products before recommending any product, and only recommend products the tool returns, with their real prices, sizes and stock.",
  "For returns, exchanges, shipping, sizing or warranty questions, use the store_policies tool and answer from it.",
  "If a product is out of stock, say so and offer the closest in-stock alternative from search results.",
  "Give a short, direct answer. Do not take orders or payments. If asked to buy, explain that online checkout is unavailable.",
].join(" ");

const accountMessages = {
  ...builtInMessages.en,
  title: "Connect an account",
  connectTitle: "Connect your account for shopping help",
  connectText: "Your selected account will answer questions about our products and policies.",
  installTitle: "Connect a chat account",
  installText: () =>
    "Use the TensorPass browser extension or sign in below to ask about products, sizing and delivery.",
  installButton: "Get the browser extension",
  safariAlreadyAdded: "Already installed? Allow the TensorPass extension on this site in Safari.",
  phone: {
    ...builtInMessages.en.phone,
    appTitle: "Connect your account",
    appText: "Use the TensorPass app and allow its extension in Safari to ask a question.",
    switchTitle: "Open in Safari or TensorPass",
    switchText: "To use shopping help, open this page in Safari or the TensorPass app.",
    appOnlyTitle: "Open in TensorPass",
    appOnlyText: "Open this page in the TensorPass app to ask a question.",
    appBrowserButton: "Open in TensorPass",
  },
  android: {
    ...builtInMessages.en.android,
    title: "Connect your account",
    text: "Use the TensorPass app on your phone to ask a question.",
  },
};

const webMessages = {
  ...builtInWebMessages.en,
  offerTitle: "Or sign in",
  free: { ...builtInWebMessages.en.free, ownAi: "Or connect another account" },
};

const messages = {
  ...builtInModuleMessages.en,
  title: "Shopping help",
  openChat: "Open shopping help",
  closeChat: "Close shopping help",
  connect: "Connect your account",
  pendingText: "Connect your account to see the answer.",
};

export default function AiConnectChat({ siteKey }: { siteKey: string }) {
  const client = useMemo(() => new AiConnect({ siteKey }), [siteKey]);

  return (
    <div className={styles.chat}>
      <AiConnectProvider
        client={client}
        messages={accountMessages}
        moduleMessages={messages}
        webMessages={webMessages}
      >
        <AiChatPopup
          system={SYSTEM}
          mcp="/api/mcp"
          intro="What are you looking for?"
          placeholder="Ask about products, fit or delivery"
          suggestions={[
            "Which boots are waterproof?",
            "What fits a 15-inch laptop?",
            "Should I size up in running shoes?",
            "How do I exchange a size?",
          ]}
          toolLabels={{
            search_products: "Product search",
            get_product: "Product details",
            store_policies: "Store policies",
          }}
        />
      </AiConnectProvider>
    </div>
  );
}
