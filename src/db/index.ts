import pkg from "pg";
const { Pool } = pkg;

const pool = new Pool({
  user: process.env.DB_USER || "postgres",
  host: process.env.DB_HOST || "localhost",
  database: process.env.DB_NAME || "farmit_db",
  password: process.env.DB_PASSWORD || "King@2001",
  port: Number(process.env.DB_PORT) || 5432,
});

// Log successful connection
pool.on("connect", () => {
  console.log("🟢 Connected to PostgreSQL database");
});

// Log errors
pool.on("error", (err: Error) => {
  console.error("❌ PostgreSQL pool error:", err);
});

// Optional test function
export const testDB = async () => {
  try {
    const client = await pool.connect();
    const res = await client.query("SELECT NOW()");
    console.log("🕒 PostgreSQL test query result:", res.rows[0]);
    client.release();
  } catch (err) {
    console.error("❌ PostgreSQL test query failed:", err);
  }
};

export default pool;
