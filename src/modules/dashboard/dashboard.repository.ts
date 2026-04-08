import { pool } from "../../config/db";

export const getDashboardStats = async () => {
  const farmers = await pool.query(
    `SELECT COUNT(*) FROM farmers`
  );

  const shops = await pool.query(
    `SELECT COUNT(*) FROM agro_shops`
  );

  const products = await pool.query(
    `SELECT COUNT(*) FROM products`
  );

  const images = await pool.query(
    `SELECT COUNT(*) FROM images`
  );

  const aiInteractions = await pool.query(
    `SELECT COUNT(*) FROM ai_interactions`
  );

  return {
    farmers: Number(farmers.rows[0].count),
    shops: Number(shops.rows[0].count),
    products: Number(products.rows[0].count),
    images: Number(images.rows[0].count),
    ai_interactions: Number(aiInteractions.rows[0].count),
  };
};