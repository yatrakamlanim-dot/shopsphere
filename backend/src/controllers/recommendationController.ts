import { Request, Response } from "express";
import { products } from "../models/store";

export function getRecommendations(req: Request, res: Response) {
  const category = req.query.category ? String(req.query.category) : undefined;
  const matches = products.filter((product) => !category || product.category === category);
  res.json({ data: matches.slice(0, 8), model: "popularity-v1" });
}
