export type RecommendationInput = {
  userId?: string;
  productId?: string;
  category?: string;
  limit?: number;
};

export function rankRecommendations(input: RecommendationInput, candidates: string[]) {
  const limit = input.limit ?? 10;
  return candidates.slice(0, limit);
}
