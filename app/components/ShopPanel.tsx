import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Minus, Plus, Search, X } from "lucide-react";
import { PRODUCTS, type Product } from "@/lib/catalog";
import { categories } from "./Collections";
import { ProductDetails, ProductImage, SaveButton, Stock, type ShoppingList } from "./Product";

const titles = {
  search: "Search",
  saved: "Saved items",
  menu: "Shop",
  bag: "Shopping bag",
};

export type Panel = keyof typeof titles | Product;

type Props = {
  initial: Panel;
  list: ShoppingList;
  onShop: (name?: string) => void;
  onClose: () => void;
};

export function ShopPanel({ initial, list, onShop, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [view, setView] = useState(initial);
  const [query, setQuery] = useState("");
  const title = typeof view === "string" ? titles[view] : view.category;
  const showBack = typeof view !== "string" && typeof initial === "string";

  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => el.close();
  }, []);

  useEffect(() => {
    const el = dialog.current!;
    el.scrollTop = 0;
    const target = el.querySelector<HTMLElement>(view === "search" ? "input" : "h2");
    target?.focus({ preventScroll: true });
  }, [view]);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="panel-title"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="panel">
        <div className="panel-head">
          {showBack && (
            <button className="icon" aria-label="Back" onClick={() => setView(initial)}>
              <ArrowLeft />
            </button>
          )}
          <h2 id="panel-title" tabIndex={-1}>
            {title}
          </h2>
          <button className="icon" aria-label="Close" onClick={onClose}>
            <X />
          </button>
        </div>

        {view === "menu" && (
          <nav aria-label="Shop categories" className="menu-links">
            <button onClick={() => onShop()}>
              Shop all <ArrowRight />
            </button>
            {categories.map((name) => (
              <button key={name} onClick={() => onShop(name)}>
                {name} <ArrowRight />
              </button>
            ))}
            <a href="#policies" onClick={onClose}>
              Shopping help <ArrowRight />
            </a>
          </nav>
        )}

        {view === "search" && (
          <label className="search-input">
            <Search size={21} />
            <input
              type="search"
              aria-label="Find products"
              placeholder="Search products, colors or sizes"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
        )}
        {(view === "saved" || view === "search") && (
          <Results list={list} query={view === "search" ? query : undefined} onOpen={setView} />
        )}
        {view === "bag" && <Bag list={list} />}

        {typeof view !== "string" && (
          <ProductDetails product={view} list={list} onAdded={() => setView("bag")} />
        )}

        {(view === "bag" || view === "saved") && (
          <button className="button continue" onClick={() => onShop()}>
            Shop all products <ArrowRight size={18} />
          </button>
        )}
      </div>
    </dialog>
  );
}

function Results({
  list,
  query,
  onOpen,
}: {
  list: ShoppingList;
  query?: string;
  onOpen: (product: Product) => void;
}) {
  const terms = query?.trim().toLowerCase().split(/\s+/);
  const results = PRODUCTS.filter((product) => {
    if (!terms) return list.saved.includes(product.id);
    const fields = [
      product.name,
      product.category,
      product.description,
      ...product.colors,
      ...product.tags,
      ...product.sizes,
    ];
    const text = fields.join(" ").toLowerCase();
    return terms.every((term) => {
      if (["xs", "s", "m", "l", "xl"].includes(term)) {
        return product.sizes.includes(term.toUpperCase());
      }
      return text.includes(term);
    });
  });

  return (
    <>
      <p className="result-count" role="status">
        {results.length
          ? `${results.length} ${results.length === 1 ? "product" : "products"}`
          : terms
            ? "No matches. Try a product name or a color."
            : "Select the heart on a product to save it here."}
      </p>
      {results.map((product) => (
        <div className="result" key={product.id}>
          <button onClick={() => onOpen(product)}>
            <ProductImage product={product} />
            <span>
              <strong>{product.name}</strong>
              <span>${product.price}</span>
              <Stock product={product} />
            </span>
          </button>
          <SaveButton product={product} list={list} />
        </div>
      ))}
    </>
  );
}

function Bag({ list }: { list: ShoppingList }) {
  const lines = list.bag.map((line) => ({
    ...line,
    product: PRODUCTS.find((item) => item.id === line.id)!,
  }));
  const subtotal = lines.reduce((sum, { product, quantity }) => sum + product.price * quantity, 0);

  if (!lines.length) return <p className="result-count">Your bag is empty.</p>;

  return (
    <>
      {lines.map(({ product, quantity, color, size }, index) => (
        <div className="bag-line" key={`${product.id}-${color}-${size}`}>
          <ProductImage product={product} />
          <div>
            <strong>{product.name}</strong>
            <p>
              {color} · {size}
            </p>
            <div className="quantity">
              <button
                aria-label={`Decrease quantity of ${product.name}`}
                onClick={() => list.setQuantity(index, quantity - 1)}
              >
                <Minus size={15} />
              </button>
              {quantity}
              <button
                aria-label={`Increase quantity of ${product.name}`}
                onClick={() => list.setQuantity(index, quantity + 1)}
              >
                <Plus size={15} />
              </button>
            </div>
          </div>
          <div>
            <strong>${product.price * quantity}</strong>
            <button className="underlined" onClick={() => list.setQuantity(index, 0)}>
              Remove
            </button>
          </div>
        </div>
      ))}
      <div className="section-row total" aria-live="polite">
        <strong>Subtotal</strong>
        <strong>${subtotal}</strong>
      </div>
      <p className="caption">Online checkout is currently unavailable. No order has been placed.</p>
    </>
  );
}
