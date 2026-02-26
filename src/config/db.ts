import { Pool } from "pg";
import { ENV } from "./env";

export const pool = new Pool({
  host: ENV.DB.HOST,
  port: ENV.DB.PORT,
  user: ENV.DB.USER,
  password: ENV.DB.PASSWORD,
  database: ENV.DB.NAME,
});

export const connectDB = async () => {
  try {
    const client = await pool.connect();

    const res = await client.query("SELECT NOW()");
    console.log("✅ Database Connected:", res.rows[0].now);

    client.release();
  } catch (error) {
    console.error("❌ Database connection failed");
    console.error(error);
    process.exit(1);
  }
};