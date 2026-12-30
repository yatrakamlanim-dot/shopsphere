const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:5000/api";

export type Product = {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  stock: number;
  rating: number;
};

export async function getProducts(query = ""): Promise<Product[]> {
  const response = await fetch(`${API_URL}/products?q=${encodeURIComponent(query)}`);
  if (!response.ok) throw new Error("Unable to load products");
  const body = await response.json();
  return body.data;
}
