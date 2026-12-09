import { h } from "hydro-js";

export type Product = {
  name: string;
  searchName: string;
  price: number;
  category: string;
};

function ProductCard({ product }: { product: Product }) {
  return (
    <article class="card" data-name={product.searchName}>
      <div class="pname">{product.name}</div>
      <span class="cat">{product.category}</span>
      <div class="price">${product.price}</div>
    </article>
  );
}

export function Page({
  css,
  products,
  renderedAt,
}: {
  css: string;
  products: Product[];
  renderedAt: number;
}) {
  return (
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Widget Showcase - Hydro.js</title>
        <style>{css}</style>
        <script type="module" src="/client.js"></script>
      </head>
      <body>
        <header>
          <span class="name">Hydro.js</span>
          <button id="theme-toggle" type="button" aria-label="Toggle theme">
            Toggle theme
          </button>
        </header>
        <main>
          <section class="hero">
            <h1>Widget Showcase</h1>
            <p>A cross-framework benchmark page, rendered with Hydro.js.</p>
          </section>
          <section>
            <button id="counter" type="button">
              Count: 0
            </button>
          </section>
          <section class="controls">
            <input
              id="search"
              type="search"
              placeholder="Filter products…"
              autocomplete="off"
            />
          </section>
          <section class="grid" id="grid">
            {products.map((product) => (
              <ProductCard product={product} />
            ))}
          </section>
        </main>
        <footer>
          Built with Hydro.js
          <span data-rendered-at={renderedAt} hidden>
            {renderedAt}
          </span>
        </footer>
      </body>
    </html>
  );
}
