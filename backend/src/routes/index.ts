import { Router } from "express";
import { getProducts, getProduct } from "../controllers/productController";
import { register, login, me } from "../controllers/authController";
import { getRecommendations } from "../controllers/recommendationController";
import { requireAuth } from "../middleware/auth";

export const apiRouter = Router();

apiRouter.post("/auth/register", register);
apiRouter.post("/auth/login", login);
apiRouter.get("/auth/me", requireAuth, me);
apiRouter.get("/products", getProducts);
apiRouter.get("/products/:id", getProduct);
apiRouter.get("/recommendations", getRecommendations);
