"use client";

import { useEffect, useState } from "react";
import { PRODUCTS } from "@/lib/catalog";

export type BagLine = { id: string; size: string; color: string; quantity: number };

const STORAGE_KEY = "northwind.shopping-list.v1";
const products = new Map(PRODUCTS.map((product) => [product.id, product]));

function addLine(bag: BagLine[], line: BagLine): BagLine[] {
  const { id, size, color, quantity } = line;
  const product = products.get(id);
  if (
    !product ||
    product.stock === "out-of-stock" ||
    !product.sizes.includes(size) ||
    !product.colors.includes(color) ||
    !Number.isSafeInteger(quantity) ||
    quantity < 1
  )
    return bag;

  const match = bag.find((item) => item.id === id && item.size === size && item.color === color);
  if (!match) return [...bag, { id, size, color, quantity }];
  const total = match.quantity + quantity;
  if (!Number.isSafeInteger(total)) return bag;
  return bag.map((item) => (item === match ? { ...item, quantity: total } : item));
}

export function useShoppingList() {
  const [saved, setSaved] = useState<string[]>([]);
  const [bag, setBag] = useState<BagLine[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const data = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
      if (Array.isArray(data?.saved)) {
        const ids = data.saved.filter((id: string) => products.has(id));
        setSaved([...new Set<string>(ids)]);
      }
      if (Array.isArray(data?.bag)) {
        setBag(data.bag.filter(Boolean).reduce(addLine, []));
      }
    } catch {
      // Unavailable or corrupt storage leaves the list empty.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ saved, bag }));
    } catch {
      // The list still works in memory when storage is blocked or full.
    }
  }, [ready, saved, bag]);

  function toggleSaved(id: string) {
    if (!products.has(id)) return;
    setSaved((ids) => (ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id]));
  }

  function addToBag(id: string, size: string, color: string) {
    setBag((items) => addLine(items, { id, size, color, quantity: 1 }));
  }

  function setQuantity(index: number, quantity: number) {
    if (!Number.isSafeInteger(quantity) || quantity < 0) return;
    setBag((items) =>
      quantity === 0
        ? items.filter((_, i) => i !== index)
        : items.map((item, i) => (i === index ? { ...item, quantity } : item)),
    );
  }

  return { saved, toggleSaved, bag, addToBag, setQuantity };
}
