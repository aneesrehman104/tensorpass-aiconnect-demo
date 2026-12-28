# Northwind Supply — TensorPass AI Connect demo store

A small Next.js demo store built by **Anees Ur Rehman** to try
[TensorPass AI Connect](https://github.com/tensorpass/aiconnect) in a real
storefront flow: visitors ask in plain language, and the chat searches the
store's own catalogue through an MCP server before it answers.

![Desktop preview](preview.png)

## What it does

- **Catalogue**: 12 fake products across Footwear, Clothing, Bags,
  Accessories and Fitness, with prices, sizes, colors and stock states
  (`lib/catalog.ts`). No real or confidential data; checkout is disabled.
- **AI chat**: the AI Connect React popup (`AiChatPopup`) with a system
  prompt that forces catalogue-grounded answers, suggested questions, and
  the public site key read from `NEXT_PUBLIC_TENSORPASS_SITE_KEY`.
  Answers run on the visitor's own AI account through AI Wallet, or on
  free answers enabled by the site key.
- **MCP server**: a stateless Streamable HTTP MCP route at `/api/mcp`
  (official `@modelcontextprotocol/sdk`) exposing three read-only tools:
  - `search_products` — keyword search with optional max price
  - `get_product` — full details by product id
  - `store_policies` — returns, exchanges, shipping, sizing, warranty
- **Site key discovery**: `public/.well-known/tensorpass-site.txt` publishes
  the `tensorpass-key=tpk_...` line so TensorPass Explore can list the site
  once it is deployed on the domain the key was created for.
- **Polish**: responsive layout, dark-mode support, skip link, labelled
  navigation/sections, visible focus states, and a clear fallback message
  if the site key env var is missing.

## Run it locally

```bash
npm install
cp .env.example .env.local   # then put your public site key in it
npm run dev
```

Open http://localhost:3000 and click the chat button in the bottom-right
corner. Try:

- “Waterproof shoes for hiking under $140”
- “What is your returns policy?”
- “I am between shoe sizes, what should I pick?”

The site key is public by design: it starts with `tpk_`, belongs in page
code, and grants no access by itself. Get one at
https://plan.tensorpass.app/sites after signing in to TensorPass.
The key also works on `http://localhost` at any port, so local testing
works before deployment.

## Verify

```bash
npm run build   # type-checks and builds; / is static, /api/mcp is dynamic
npm run start
```

MCP smoke test:

```bash
curl -X POST http://localhost:3000/api/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}'
```

## Project structure

```
app/
  page.tsx                  storefront (server component)
  layout.tsx                shell, metadata, chat mount
  globals.css               design system, responsive, dark mode
  components/AiConnectChat.tsx   AI Connect provider + popup (client)
  api/mcp/route.ts          stateless MCP server (3 read-only tools)
lib/catalog.ts              products, policies, search
public/.well-known/tensorpass-site.txt
```

## Deploy notes

- Set `NEXT_PUBLIC_TENSORPASS_SITE_KEY` in the host's environment for
  production builds.
- Deploy on the domain the site key was created for so the
  `/.well-known/tensorpass-site.txt` line verifies and Explore can list it.
  Until TensorPass finds that line, the key shows “Waiting for the domain”
  at https://plan.tensorpass.app/sites — the chat itself still works.

## About the author

Anees Ur Rehman — Full-Stack & AI Engineer / Lead Frontend Engineer,
5+ years building SaaS and eCommerce platforms with React, Next.js,
TypeScript and Node.js.
Portfolio: https://imanees.vercel.app/ · GitHub: https://github.com/aneesrehman104
