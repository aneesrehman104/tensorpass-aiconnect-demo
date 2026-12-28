"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { PRODUCTS } from "@/lib/catalog";

export const categories = [...new Set(PRODUCTS.map((product) => product.category))];

export const collections = [
  {
    name: "Hiking gear",
    image: "hiking",
    label: "Hiking collection",
    headline: "Built for the trail.",
    description: "Waterproof boots, packable layers and daypacks for your next hike.",
    products: ["trail-02", "jacket-04", "pack-06", "socks-10", "cap-09", "bottle-08"],
  },
  {
    name: "Running gear",
    image: "running",
    label: "Running collection",
    headline: "Daily running gear.",
    description: "Cushioned shoes, merino socks and a light cotton cap for sunny routes.",
    products: ["runner-01", "socks-10", "cap-09", "bottle-08"],
  },
  {
    name: "Rain gear",
    image: "rain",
    label: "Wet weather collection",
    headline: "Out in the rain.",
    description: "A seam-sealed jacket and waterproof boots for wet days on the trail.",
    products: ["jacket-04", "trail-02"],
  },
];

type Props = { onShop: (selection?: string) => void };

export function Collections({ onShop }: Props) {
  const [active, setActive] = useState(0);
  const slide = collections[active];

  function move(step: number) {
    setActive((index) => (index + step + collections.length) % collections.length);
  }

  return (
    <>
      <section className="hero" aria-label="Featured collections" aria-roledescription="carousel">
        {collections.map(({ image }, index) => (
          <Image
            className={index === active ? "hero-image active" : "hero-image"}
            src={`/images/collections/${image}.webp`}
            key={image}
            alt=""
            unoptimized
            fill
            loading="eager"
            fetchPriority={index === active ? "high" : "low"}
          />
        ))}
        <div className="wrap hero-inner">
          <div aria-live="polite" aria-atomic="true" className="hero-copy">
            <p className="eyebrow">{slide.label}</p>
            <h1>{slide.headline}</h1>
            <p className="intro">{slide.description}</p>
            <button className="button light" onClick={() => onShop(slide.name)}>
              Shop {slide.name.toLowerCase()} <ArrowRight size={19} />
            </button>
          </div>
          <div className="slide-controls">
            <div className="slide-index">
              {collections.map(({ name }, index) => (
                <button
                  key={name}
                  aria-label={`Show ${name.toLowerCase()}`}
                  aria-pressed={index === active}
                  onClick={() => setActive(index)}
                />
              ))}
            </div>
            <div className="slide-arrows">
              <button aria-label="Previous collection" onClick={() => move(-1)}>
                <ArrowLeft />
              </button>
              <button aria-label="Next collection" onClick={() => move(1)}>
                <ArrowRight />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap categories" aria-labelledby="category-title" id="categories">
        <div className="section-row">
          <h2 id="category-title">Shop by category</h2>
          <button className="text-link" onClick={() => onShop()}>
            Shop all <ArrowRight size={18} />
          </button>
        </div>
        <div className="category-list">
          {categories.map((category) => (
            <button key={category} onClick={() => onShop(category)}>
              <Image
                src={`/images/categories/${category.toLowerCase()}.webp`}
                unoptimized
                loading="eager"
                alt=""
                width={508}
                height={508}
              />
              <span>
                {category} <ArrowUpRight />
              </span>
            </button>
          ))}
        </div>
      </section>
    </>
  );
}
