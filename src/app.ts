import dotenv from "dotenv";
dotenv.config(); // ✅ MUST be first

import express from "express";
import whatsappRoutes from "./routes/whatsappRoutes";
import farmRoutes from "./routes/farmRoutes";

const app = express();

// 🔧 Middleware
app.use(express.json());

// 🩺 Health check
app.get("/", (_req, res) => {
  res.status(200).json({
    status: "ok",
    service: "FARMIT API"
  });
});

// 🌱 WhatsApp webhook routes
app.use("/", whatsappRoutes);
app.use("/", farmRoutes);

export default app;
