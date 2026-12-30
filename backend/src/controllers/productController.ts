import { Request, Response } from "express";
import { products } from "../models/store";

export function getProducts(req: Request, res: Response) {
  const query = String(req.query.q ?? "").toLowerCase();
  const category = req.query.category ? String(req.query.category) : undefined;
  const filtered = products.filter((product) =>
    (!query || `${product.name} ${product.description}`.toLowerCase().includes(query)) &&
    (!category || product.category === category)
  );
  res.json({ data: filtered, total: filtered.length });
}

export function getProduct(req: Request, res: Response) {
  const product = products.find((item) => item.id === req.params.id);
  if (!product) return res.status(404).json({ error: "Product not found" });
  res.json(product);
}
