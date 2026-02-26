import app from "./app";
import { ENV } from "./config/env";
import { pool } from "./config/db";

/* ===============================
   START SERVER
================================ */
const startServer = async () => {
  try {
    // Test DB connection
    await pool.query("SELECT 1");
    console.log("✅ Database connected");

    app.listen(ENV.PORT, () => {
      console.log(
        `🚀 FarmIT Server running on http://localhost:${ENV.PORT}`
      );
    });

  } catch (error) {
    console.error("❌ Failed to start server:", error);
    process.exit(1);
  }
};

startServer();