import { POLICIES, PRODUCTS, STORE } from "@/lib/catalog";

const stockLabel: Record<string, string> = {
  "in-stock": "In stock",
  "low-stock": "Low stock",
  "out-of-stock": "Out of stock",
};

export default function Home() {
  const categories = [...new Set(PRODUCTS.map((p) => p.category))];

  return (
    <>
      <header className="site-header">
        <div className="wrap header-inner">
          <p className="brand">{STORE.name}</p>
          <nav aria-label="Store sections">
            <a href="#products">Products</a>
            <a href="#policies">Returns &amp; sizing</a>
            <a href="#about">About this demo</a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero wrap">
          <p className="eyebrow">TensorPass AI Connect demo</p>
          <h1>{STORE.tagline}</h1>
          <p className="lede">
            Ask the chat in plain language — “waterproof hiking boots under
            $140”, “what if the size is wrong?” — and it searches the real
            catalogue through an MCP server before it answers. Answers run on
            your own AI account through AI Connect, or on free answers with
            the site key.
          </p>
          <ul className="hero-points">
            <li>Next.js App Router + TypeScript</li>
            <li>AI Connect React popup, site key from env</li>
            <li>Stateless MCP route at <code>/api/mcp</code></li>
          </ul>
        </section>

        <section id="products" className="wrap" aria-labelledby="products-heading">
          <h2 id="products-heading">Products</h2>
          {categories.map((category) => (
            <div key={category} className="category">
              <h3>{category}</h3>
              <ul className="grid">
                {PRODUCTS.filter((p) => p.category === category).map((p) => (
                  <li key={p.id} className="card">
                    <div className="card-top">
                      <h4>{p.name}</h4>
                      <p className="price">${p.price}</p>
                    </div>
                    <p className="desc">{p.description}</p>
                    <p className="meta">
                      Sizes: {p.sizes.join(", ")}
                      <br />
                      Colors: {p.colors.join(", ")}
                    </p>
                    <p className={`stock stock-${p.stock}`}>{stockLabel[p.stock]}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section id="policies" className="wrap policies" aria-labelledby="policies-heading">
          <h2 id="policies-heading">Returns, sizing &amp; shipping</h2>
          <div className="policy-grid">
            <article>
              <h3>Returns</h3>
              <p>{POLICIES.returns}</p>
            </article>
            <article>
              <h3>Size exchanges</h3>
              <p>{POLICIES.exchanges}</p>
            </article>
            <article>
              <h3>Sizing advice</h3>
              <p>{POLICIES.sizing}</p>
            </article>
            <article>
              <h3>Shipping</h3>
              <p>{POLICIES.shipping}</p>
            </article>
          </div>
        </section>

        <section id="about" className="wrap about" aria-labelledby="about-heading">
          <h2 id="about-heading">About this demo</h2>
          <p>
            Built by Anees Ur Rehman, a full-stack TypeScript/React engineer
            who builds eCommerce platforms. The catalogue is fake and checkout
            is disabled; the point is the integration: an AI Connect chat in
            the corner, grounded in this store&apos;s own data through MCP
            tools (<code>search_products</code>, <code>get_product</code>,{" "}
            <code>store_policies</code>), so it recommends real products at
            real prices instead of guessing.
          </p>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap">
          <p>
            {STORE.name} is a demo store. No orders are taken. Built with
            Next.js and TensorPass AI Connect.
          </p>
        </div>
      </footer>
    </>
  );
}
