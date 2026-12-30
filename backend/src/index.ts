import cors from "cors";
import "dotenv/config";
import express from "express";
import { apiRouter } from "./routes";
import { errorHandler } from "./middleware/errorHandler";

const app = express();
app.use(cors({ origin: process.env.CORS_ORIGIN?.split(",") ?? true }));
app.use(express.json());
app.use("/api", apiRouter);
app.get("/health", (_req, res) => res.json({ status: "ok" }));
app.use(errorHandler);

const port = Number(process.env.PORT ?? 5000);
if (require.main === module) {
  app.listen(port, () => console.log(`ShopSphere API listening on port ${port}`));
}

export default app;
