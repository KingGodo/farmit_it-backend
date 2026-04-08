import express from "express";
import cors from "cors";
import path from "path";

import { pool } from "./config/db";
import whatsappRoutes from "./modules/whatsapp/whatsapp.routes";
import authRoutes from "./modules/auth/auth.routes";
import farmerRoutes from "./modules/farmers/farmer.routes";
import conversationRoutes from "./modules/conversations/conversations.routes";
import imageRoutes from "./modules/images/images.routes";
import analysisRoutes from "./modules/image_analysis/analysis.routes";
import shopRoutes from "./modules/shops/shops.routes";
import productRoutes from "./modules/products/products.routes";
import shopProductRoutes from "./modules/shop-products/shopProducts.routes";
import sessionRoutes from "./modules/sessions/sessions.routes";
import aiInteractionRoutes from "./modules/ai-interactions/aiInteractions.routes";
import dashboardRoutes from "./modules/dashboard/dashboard.routes";

import { errorMiddleware } from "./middleware/error.middleware";
import { AppError } from "./utils/AppError";

const app = express();

/* ✅ CORS */
app.use(
  cors({
    origin: "http://localhost:3000",
    methods: ["GET","POST","PUT","DELETE","PATCH","OPTIONS"],
    allowedHeaders: ["Content-Type","Authorization"],
    credentials: true,
  })
);

app.use(express.json());

/* ✅ SERVE LOCAL IMAGES */
app.use(
  "/uploads",
  express.static(
    path.join(__dirname, "..", "uploads")
  )
);

/* HEALTH CHECK */
app.get("/health", async (_req, res) => {
  await pool.query("SELECT 1");

  res.json({
    status: "OK",
    service: "FarmIT API",
  });
});

app.get("/test-error", () => {
  throw new AppError(
    "Farmit test error",
    400
  );
});

/* ROUTES */
app.use("/api/whatsapp", whatsappRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/farmers", farmerRoutes);
app.use("/api/conversations", conversationRoutes);
app.use("/api/images", imageRoutes);
app.use("/api/analysis", analysisRoutes);
app.use("/api/shops", shopRoutes);
app.use("/api/products", productRoutes);
app.use("/api/shop-products", shopProductRoutes);
app.use("/api/sessions", sessionRoutes);
app.use("/api/ai-interactions", aiInteractionRoutes);
app.use("/api/dashboard", dashboardRoutes);

app.use(errorMiddleware);

export default app;