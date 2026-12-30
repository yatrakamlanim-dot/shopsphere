import type { Product } from "../api/client";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="product-card">
      <div className="product-art" aria-hidden="true">{product.category.slice(0, 1)}</div>
      <div className="product-info">
        <p className="category">{product.category}</p>
        <h2>{product.name}</h2>
        <p>{product.description}</p>
        <div className="product-meta">
          <strong>${product.price.toFixed(2)}</strong>
          <span>★ {product.rating}</span>
        </div>
      </div>
    </article>
  );
}
