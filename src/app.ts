import express from "express";
import cors from "cors";

import { pool } from "./config/db";
import whatsappRoutes from "./modules/whatsapp/whatsapp.routes";
import authRoutes from "./modules/auth/auth.routes";

import { errorMiddleware } from "./middleware/error.middleware";
import { AppError } from "./utils/AppError";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", async (_req, res) => {
  await pool.query("SELECT 1");

  res.json({
    status: "OK",
    service: "FarmIT API",
  });
});

app.get("/test-error", () => {
  throw new AppError("Farmit test error", 400);
});

app.use("/api/whatsapp", whatsappRoutes);
app.use("/api/auth", authRoutes);

app.use(errorMiddleware);

export default app;