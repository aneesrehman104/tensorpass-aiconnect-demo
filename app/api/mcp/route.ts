import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { z } from "zod";
import { PRODUCTS, POLICIES, formatProduct, searchProducts } from "@/lib/catalog";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function buildServer(): McpServer {
  const server = new McpServer({ name: "northwind-supply", version: "0.1.0" });

  server.registerTool(
    "search_products",
    {
      title: "Search products",
      description:
        "Search the Northwind Supply catalogue by keywords (for example running shoes, waterproof, backpack) and optionally a maximum price in USD. Always use this before recommending a product.",
      inputSchema: {
        query: z.string().describe("Keywords describing what the visitor wants"),
        max_price: z.number().positive().optional().describe("Maximum price in USD"),
      },
      annotations: { readOnlyHint: true },
    },
    async ({ query, max_price }) => {
      const results = searchProducts(query, max_price);
      const text = results.length
        ? results.map(formatProduct).join("\n")
        : `No products match "${query}"${max_price ? ` under $${max_price}` : ""}. Suggest broadening the search or a different category: Footwear, Clothing, Bags, Accessories, Fitness.`;
      return { content: [{ type: "text" as const, text }] };
    },
  );

  server.registerTool(
    "get_product",
    {
      title: "Get product details",
      description: "Get full details for one product by its id, for example runner-01.",
      inputSchema: { id: z.string().describe("Product id from search results") },
      annotations: { readOnlyHint: true },
    },
    async ({ id }) => {
      const product = PRODUCTS.find((p) => p.id === id);
      return {
        content: [
          {
            type: "text" as const,
            text: product ? formatProduct(product) : `No product with id "${id}". Use search_products first.`,
          },
        ],
      };
    },
  );

  server.registerTool(
    "store_policies",
    {
      title: "Store policies",
      description:
        "Answer questions about returns, size exchanges, shipping, sizing advice and warranty. Pick the topic that matches the visitor's question.",
      inputSchema: {
        topic: z
          .enum(["returns", "exchanges", "shipping", "sizing", "warranty", "all"])
          .describe("Which policy the visitor is asking about"),
      },
      annotations: { readOnlyHint: true },
    },
    async ({ topic }) => {
      const text =
        topic === "all"
          ? Object.entries(POLICIES)
              .map(([k, v]) => `${k}: ${v}`)
              .join("\n")
          : POLICIES[topic];
      return { content: [{ type: "text" as const, text }] };
    },
  );

  return server;
}

async function handle(request: Request): Promise<Response> {
  const server = buildServer();
  const transport = new WebStandardStreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
    enableJsonResponse: true,
  });
  await server.connect(transport);
  try {
    return await transport.handleRequest(request);
  } finally {
    await transport.close().catch(() => undefined);
    await server.close().catch(() => undefined);
  }
}

export const GET = handle;
export const POST = handle;
export const DELETE = handle;
