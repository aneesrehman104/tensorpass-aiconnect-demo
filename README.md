# Northwind Supply

A responsive outdoor gear storefront built by **Anees Ur Rehman** with Next.js.
Customers can browse hiking, running and rain gear, compare sizes and colors,
and save items on their device. The store uses sample inventory. It does not
take orders or process payments.

![Northwind Supply on desktop](preview.png)

[View the mobile layout](preview-mobile.png)

## What it does

- Browse 12 products across Footwear, Clothing, Bags, Accessories and Fitness.
  Search by product, color or size, filter by stock and sort by price.
- Choose sizes and colors, save favorites and manage bag quantities.
  The browser stores both lists locally when storage is available.
- Optional [TensorPass AI Connect](https://github.com/tensorpass/aiconnect) shopping help uses a system 
  prompt to ground suggestions in the catalog through the MCP server.
  Answers run on the visitor's own AI account through AI Wallet, or on
  free answers enabled by the site key.
- The stateless Streamable HTTP MCP route at `/api/mcp` uses
  `@modelcontextprotocol/sdk` to expose three read-only tools.
  - `search_products` — keyword search with optional max price
  - `get_product` — full details by product id
  - `store_policies` — returns, exchanges, shipping, sizing, warranty
- For site key discovery, `public/.well-known/tensorpass-site.txt` publishes
  the `tensorpass-key=tpk_...` line so TensorPass Explore can list the site
  once it is deployed on the domain the key was created for.
- The store supports keyboard navigation, dark mode and reduced motion.
  Photos are local WebP assets in `public/images`. They illustrate the
  sample products and were generated with ImageGen.

## Run it locally

```bash
npm ci
npm run dev
```

Open http://localhost:3000. The catalog, search, saved items and bag all
work without a key. To enable the optional help popup, copy `.env.example` to
`.env.local`, set `NEXT_PUBLIC_TENSORPASS_SITE_KEY` and restart the dev server.
Open **Shopping help** in the bottom-right corner and try these questions.

- “Waterproof shoes for hiking under $140”
- “What is your returns policy?”
- “I am between shoe sizes, what should I pick?”

The site key is public by design. It starts with `tpk_`, belongs in page
code, and grants no access by itself. Get one at
https://plan.tensorpass.app/sites after signing in to TensorPass.
The key also works on `http://localhost` at any port, so local testing
works before deployment.

## Verify

```bash
npm run build   # type-checks and builds; / is static, /api/mcp is dynamic
npm run start
```

Run this command to check which tools the catalog server exposes.

```bash
curl -X POST http://localhost:3000/api/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}'
```

## Project structure

```
app/
  page.tsx                  storefront and catalog controls
  layout.tsx                shell, metadata, chat mount
  globals.css               design system, responsive, dark mode
  components/
    Collections.tsx         campaigns and category navigation
    Product.tsx             product details and variant selection
    ShopPanel.tsx           menu, search, saved items and shopping bag
    useShoppingList.ts      local saved items and bag state
    AiConnectChat.tsx       optional shopping help
  api/mcp/route.ts          stateless MCP server (3 read-only tools)
lib/catalog.ts              products, policies, search
public/images/              collection, category and product photography
public/.well-known/tensorpass-site.txt
```

## Deploy notes

- To include shopping help, set `NEXT_PUBLIC_TENSORPASS_SITE_KEY` in the
  host environment before the production build.
- Deploy on the domain the site key was created for so the
  `/.well-known/tensorpass-site.txt` line verifies and Explore can list it.
  Until TensorPass finds that line, the key shows “Waiting for the domain”
  at https://plan.tensorpass.app/sites — the chat itself still works.

## About the author

Anees Ur Rehman — Full-Stack & AI Engineer / Lead Frontend Engineer,
5+ years building SaaS and eCommerce platforms with React, Next.js,
TypeScript and Node.js.
Portfolio: https://imanees.vercel.app/ · GitHub: https://github.com/aneesrehman104
