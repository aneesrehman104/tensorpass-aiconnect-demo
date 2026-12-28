"use client";

import { useState } from "react";
import {
  ArrowUp,
  Check,
  ChevronDown,
  Heart,
  Menu,
  Plus,
  Search,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { POLICIES, PRODUCTS, STORE } from "@/lib/catalog";
import { categories, collections, Collections } from "./components/Collections";
import { ProductImage, SaveButton, Stock } from "./components/Product";
import { ShopPanel, type Panel } from "./components/ShopPanel";
import { useShoppingList } from "./components/useShoppingList";

const policies = [
  ["Shipping & delivery", POLICIES.shipping],
  ["Returns & refunds", POLICIES.returns],
  ["Size exchanges", POLICIES.exchanges],
  ["Sizing & fit", POLICIES.sizing],
  ["Warranty", POLICIES.warranty],
];

function Brand() {
  return (
    <a className="brand" href="#top">
      <svg viewBox="0 0 46 30" fill="currentColor" aria-hidden="true">
        <path d="M0 28 16 1l7 11.8-3.8 6.5-3.2-5.5L7.7 28zm12.6 0 16-27 16 27H30l-3.5-6h6.9l-4.8-8.2L20.3 28z" />
      </svg>
      {STORE.name}
    </a>
  );
}

export default function Home() {
  const list = useShoppingList();
  const [panel, setPanel] = useState<Panel | null>(null);
  const [selection, setSelection] = useState<string>();
  const [sort, setSort] = useState("featured");
  const [inStock, setInStock] = useState(false);
  const count = list.bag.reduce((sum, line) => sum + line.quantity, 0);

  function shop(name?: string) {
    setPanel(null);
    setSelection(name);
    requestAnimationFrame(() => {
      const section = document.getElementById("products")!;
      section.focus({ preventScroll: true });
      section.scrollIntoView();
    });
  }

  const collection = collections.find((item) => item.name === selection);
  const products = PRODUCTS.filter((product) => {
    if (inStock && product.stock === "out-of-stock") return false;
    return collection
      ? collection.products.includes(product.id)
      : !selection || product.category === selection;
  });
  if (sort === "low") products.sort((a, b) => a.price - b.price);
  else if (sort === "high") products.sort((a, b) => b.price - a.price);
  else if (collection)
    products.sort((a, b) => collection.products.indexOf(a.id) - collection.products.indexOf(b.id));

  return (
    <>
      <a href="#policies" className="announcement">
        <Truck size={17} /> Free shipping on orders over $60 <span aria-hidden="true" /> Free 30-day
        returns
      </a>
      <header className="site-header">
        <div className="wrap header-inner">
          <button className="icon mobile-menu" aria-label="Open menu" onClick={() => setPanel("menu")}>
            <Menu />
          </button>
          <Brand />
          <nav aria-label="Shop">
            <button onClick={() => shop()}>Shop all</button>
            {categories.map((name) => (
              <button key={name} aria-current={selection === name} onClick={() => shop(name)}>
                {name}
              </button>
            ))}
          </nav>
          <div className="tools">
            <button className="icon" aria-label="Search products" onClick={() => setPanel("search")}>
              <Search />
            </button>
            <button
              className="icon"
              aria-label={`Saved items (${list.saved.length})`}
              onClick={() => setPanel("saved")}
            >
              <Heart />
              {list.saved.length > 0 && <span className="badge">{list.saved.length}</span>}
            </button>
            <button
              className="icon"
              aria-label={`Shopping bag (${count})`}
              onClick={() => setPanel("bag")}
            >
              <ShoppingBag />
              {count > 0 && <span className="badge">{count}</span>}
            </button>
          </div>
        </div>
      </header>

      <main id="main">
        <Collections onShop={shop} />

        <section className="wrap catalog" id="products" tabIndex={-1} aria-labelledby="product-title">
          <div className="section-row catalog-heading">
            <div className="row">
              <h2 id="product-title" aria-live="polite">
                {selection ?? "All products"} <small>({products.length})</small>
              </h2>
              {selection && (
                <button className="underlined" onClick={() => shop()}>
                  View all
                </button>
              )}
            </div>
            <div className="filters row">
              <label className="stock-filter">
                <input
                  type="checkbox"
                  checked={inStock}
                  onChange={(event) => setInStock(event.target.checked)}
                />
                <Check size={13} />
                In stock only
              </label>
              <label className="sort">
                <select
                  aria-label="Sort products"
                  value={sort}
                  onChange={(event) => setSort(event.target.value)}
                >
                  <option value="featured">Featured</option>
                  <option value="low">Lowest price</option>
                  <option value="high">Highest price</option>
                </select>
                <ChevronDown size={16} />
              </label>
            </div>
          </div>

          <ul className="product-grid">
            {products.map((product) => (
              <li className="product" key={product.id}>
                <button className="product-link" onClick={() => setPanel(product)}>
                  <ProductImage product={product} />
                  <span className="product-title">
                    <strong>{product.name}</strong>
                    <strong>${product.price}</strong>
                  </span>
                  <span className="product-meta">
                    {product.colors.length} {product.colors.length === 1 ? "color" : "colors"}
                    <Stock product={product} />
                  </span>
                </button>
                <SaveButton product={product} list={list} />
              </li>
            ))}
          </ul>
        </section>

        <section id="policies" className="wrap policies" aria-labelledby="help-title">
          <h2 id="help-title">Shopping help</h2>
          <div>
            {policies.map(([title, content]) => (
              <details key={title}>
                <summary>
                  {title}
                  <Plus size={20} />
                </summary>
                <p>{content}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <Brand />
          <p>Prices in {STORE.currency}. Online checkout is currently unavailable.</p>
          <a href="#top" className="text-link">
            Back to top <ArrowUp size={17} />
          </a>
        </div>
      </footer>
      {panel && <ShopPanel initial={panel} list={list} onShop={shop} onClose={() => setPanel(null)} />}
    </>
  );
}
