import { useEffect, useState } from "react";
import { getProducts, type Product } from "./api/client";
import ProductCard from "./components/ProductCard";
import Header from "./components/Header";

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    getProducts(query).then(setProducts).catch(() => setProducts([]));
  }, [query]);

  return (
    <div className="app">
      <Header query={query} onQueryChange={setQuery} />
      <main>
        <section className="hero">
          <p className="eyebrow">Curated for you</p>
          <h1>Discover everyday essentials</h1>
          <p>Browse a focused collection and find products tailored to your interests.</p>
        </section>
        <section className="catalog" aria-label="Product catalog">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
          {!products.length && <p className="empty">No products match your search.</p>}
        </section>
      </main>
    </div>
  );
}
