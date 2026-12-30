export type Product = {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  stock: number;
  rating: number;
};

export const products: Product[] = [
  { id: "p-001", name: "Wireless Headphones", description: "Noise-cancelling everyday headphones", category: "Electronics", price: 79.99, stock: 24, rating: 4.7 },
  { id: "p-002", name: "Smart Watch", description: "Fitness and notification smartwatch", category: "Electronics", price: 129.99, stock: 18, rating: 4.5 },
  { id: "p-003", name: "Running Shoes", description: "Lightweight cushioned trainers", category: "Fashion", price: 89.50, stock: 31, rating: 4.6 },
  { id: "p-004", name: "Ceramic Mug", description: "Hand-finished 350 ml mug", category: "Home", price: 18.00, stock: 60, rating: 4.8 },
  { id: "p-005", name: "Laptop Backpack", description: "Water-resistant 15-inch backpack", category: "Accessories", price: 49.99, stock: 42, rating: 4.4 },
  { id: "p-006", name: "Mechanical Keyboard", description: "Compact wireless mechanical keyboard", category: "Electronics", price: 95.00, stock: 12, rating: 4.8 }
];
