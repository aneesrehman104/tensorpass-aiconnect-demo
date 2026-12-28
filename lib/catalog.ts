export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  sizes: string[];
  colors: string[];
  stock: "in-stock" | "low-stock" | "out-of-stock";
  tags: string[];
};

export const STORE = {
  name: "Northwind Supply",
  tagline: "Everyday essentials, answered by AI Connect",
  currency: "USD",
};

export const PRODUCTS: Product[] = [
  { id: "runner-01", name: "Velocity Runner Shoes", category: "Footwear", price: 89, description: "Lightweight breathable running shoes with cushioned sole for daily training.", sizes: ["UK 7", "UK 8", "UK 9", "UK 10", "UK 11"], colors: ["Black", "White", "Blue"], stock: "in-stock", tags: ["running", "shoes", "sport", "training", "lightweight"] },
  { id: "trail-02", name: "Trailhead Hiking Boots", category: "Footwear", price: 129, description: "Waterproof hiking boots with grippy outsole for wet trails.", sizes: ["UK 7", "UK 8", "UK 9", "UK 10"], colors: ["Brown", "Grey"], stock: "low-stock", tags: ["hiking", "boots", "waterproof", "outdoor", "trail"] },
  { id: "hoodie-03", name: "Cloudsoft Hoodie", category: "Clothing", price: 59, description: "Soft fleece hoodie, relaxed fit, kangaroo pocket.", sizes: ["S", "M", "L", "XL"], colors: ["Sage", "Charcoal", "Cream"], stock: "in-stock", tags: ["hoodie", "fleece", "warm", "casual"] },
  { id: "jacket-04", name: "Stormshell Rain Jacket", category: "Clothing", price: 119, description: "Packable waterproof jacket with sealed seams and adjustable hood.", sizes: ["S", "M", "L", "XL"], colors: ["Navy", "Olive"], stock: "in-stock", tags: ["rain", "jacket", "waterproof", "outdoor"] },
  { id: "tee-05", name: "Essential Cotton Tee", category: "Clothing", price: 25, description: "Heavyweight organic cotton t-shirt, pre-shrunk, true to size.", sizes: ["XS", "S", "M", "L", "XL"], colors: ["White", "Black", "Sand"], stock: "in-stock", tags: ["t-shirt", "tee", "cotton", "basic"] },
  { id: "pack-06", name: "Voyager Backpack 25L", category: "Bags", price: 79, description: "25 litre commuter backpack with padded 15-inch laptop sleeve.", sizes: ["One size"], colors: ["Black", "Forest"], stock: "in-stock", tags: ["backpack", "laptop", "commute", "travel", "bag"] },
  { id: "tote-07", name: "Canvas Market Tote", category: "Bags", price: 35, description: "Sturdy canvas tote with inner zip pocket, fits a 14-inch laptop.", sizes: ["One size"], colors: ["Natural", "Black"], stock: "low-stock", tags: ["tote", "canvas", "bag", "shopping"] },
  { id: "bottle-08", name: "Steel Bottle 750ml", category: "Accessories", price: 22, description: "Insulated stainless bottle, keeps drinks cold 24 hours or hot 12 hours.", sizes: ["750ml"], colors: ["Silver", "Matte Black"], stock: "in-stock", tags: ["bottle", "water", "insulated", "gym"] },
  { id: "cap-09", name: "Everyday Cap", category: "Accessories", price: 28, description: "Six-panel cotton cap with adjustable strap.", sizes: ["One size"], colors: ["Stone", "Navy", "Black"], stock: "in-stock", tags: ["cap", "hat", "summer"] },
  { id: "socks-10", name: "Merino Trail Socks (3-pack)", category: "Accessories", price: 24, description: "Merino blend socks with cushioned heel, three pairs per pack.", sizes: ["S", "M", "L"], colors: ["Grey Mix"], stock: "in-stock", tags: ["socks", "merino", "hiking", "running"] },
  { id: "yoga-11", name: "Flow Yoga Mat 6mm", category: "Fitness", price: 45, description: "Non-slip 6mm yoga mat with carry strap, extra grip when wet.", sizes: ["183 x 61 cm"], colors: ["Teal", "Lavender"], stock: "out-of-stock", tags: ["yoga", "mat", "fitness", "stretch"] },
  { id: "band-12", name: "Resistance Bands Set", category: "Fitness", price: 32, description: "Five fabric resistance bands from light to extra-heavy with travel pouch.", sizes: ["Set of 5"], colors: ["Multi"], stock: "in-stock", tags: ["resistance", "bands", "workout", "home", "fitness"] },
];

export const POLICIES = {
  returns:
    "Free returns within 30 days of delivery. Items must be unworn with tags attached. Refunds go to the original payment method within 5 business days of us receiving the parcel. Sale items can be exchanged for size or store credit.",
  exchanges:
    "Size exchanges are free within 30 days. Tell us the new size and we ship the replacement once the original is on its way back.",
  shipping:
    "Standard shipping is free over $60, otherwise $5.95. Delivery takes 2-4 business days. Express next-business-day shipping is $12.95 for orders placed before 2pm.",
  sizing:
    "Clothing runs true to size. If you are between sizes, size up for hoodies and jackets, and take your usual size for tees. Shoes run half a size small: if you are between shoe sizes, go up. Sock size M fits UK 6-9, L fits UK 9-12.",
  warranty:
    "Footwear and bags carry a 12-month warranty against manufacturing defects. This does not cover normal wear.",
};

export function searchProducts(query: string, maxPrice?: number): Product[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return PRODUCTS.filter((p) => {
    if (maxPrice !== undefined && p.price > maxPrice) return false;
    if (words.length === 0) return true;
    const haystack = `${p.name} ${p.category} ${p.description} ${p.tags.join(" ")} ${p.colors.join(" ")}`.toLowerCase();
    return words.some((w) => haystack.includes(w));
  }).slice(0, 8);
}

export function formatProduct(p: Product): string {
  return `${p.name} (${p.id}) — $${p.price}, ${p.category}. ${p.description} Sizes: ${p.sizes.join(", ")}. Colors: ${p.colors.join(", ")}. Stock: ${p.stock}.`;
}
