import { useState } from "react";
import Image from "next/image";
import { Heart, Plus } from "lucide-react";
import { POLICIES, type Product } from "@/lib/catalog";
import type { useShoppingList } from "./useShoppingList";

export type ShoppingList = ReturnType<typeof useShoppingList>;
type Props = { product: Product; list: ShoppingList };

export function ProductImage({ product }: { product: Product }) {
  return (
    <span className="product-image">
      <Image unoptimized src={`/images/products/${product.id}.webp`} alt="" width={620} height={620} />
    </span>
  );
}

export function SaveButton({ product, list }: Props) {
  const saved = list.saved.includes(product.id);
  return (
    <button
      className="icon save"
      aria-label={`Save ${product.name}`}
      aria-pressed={saved}
      onClick={() => list.toggleSaved(product.id)}
    >
      <Heart size={20} fill={saved ? "currentColor" : "none"} />
    </button>
  );
}

const stockLabels = {
  "in-stock": "In stock",
  "low-stock": "Low stock",
  "out-of-stock": "Out of stock",
};

export function Stock({ product }: { product: Product }) {
  return <span className={`stock ${product.stock}`}>{stockLabels[product.stock]}</span>;
}

export function ProductDetails({ product, list, onAdded }: Props & { onAdded: () => void }) {
  const [color, setColor] = useState(product.colors[0]);
  const [size, setSize] = useState(product.sizes.length === 1 ? product.sizes[0] : "");
  const soldOut = product.stock === "out-of-stock";

  return (
    <div className="detail">
      <ProductImage product={product} />
      <div className="section-row">
        <h3>{product.name}</h3>
        <strong>${product.price}</strong>
      </div>
      <Stock product={product} />
      <p className="description">{product.description}</p>
      <fieldset>
        <legend>
          Color{" "}
          {color !== product.colors[0] && (
            <span className="caption"> · Shown in {product.colors[0]}</span>
          )}
        </legend>
        {product.colors.map((value) => (
          <button key={value} aria-pressed={value === color} onClick={() => setColor(value)}>
            {value}
          </button>
        ))}
      </fieldset>
      <fieldset>
        <legend>Size</legend>
        {product.sizes.map((value) => (
          <button key={value} aria-pressed={value === size} onClick={() => setSize(value)}>
            {value}
          </button>
        ))}
      </fieldset>
      <div className="add-row">
        <button
          className="button"
          disabled={soldOut || !size}
          onClick={() => {
            list.addToBag(product.id, size, color);
            onAdded();
          }}
        >
          {soldOut ? "Out of stock" : !size ? "Select a size" : "Add to bag"}
        </button>
        <SaveButton product={product} list={list} />
      </div>
      <p className="caption">You can save items in your bag. Checkout is currently unavailable.</p>
      {product.sizes.length > 1 && (
        <details>
          <summary>
            Sizing &amp; fit <Plus size={18} />
          </summary>
          <p>{POLICIES.sizing}</p>
        </details>
      )}
      <details>
        <summary>
          Shipping &amp; returns <Plus size={18} />
        </summary>
        <p>{POLICIES.shipping}</p>
        <p>{POLICIES.returns}</p>
      </details>
    </div>
  );
}
