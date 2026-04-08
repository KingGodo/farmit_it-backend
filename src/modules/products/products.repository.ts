import { pool } from "../../config/db";

/* =====================================
   CREATE PRODUCT
===================================== */
export const createProduct = async (data: any) => {
  const result = await pool.query(
    `
      INSERT INTO products (
        product_name,
        description,
        target_disease,
        usage_instructions,
        dosage,
        manufacturer
      )
      VALUES ($1,$2,$3,$4,$5,$6)
      RETURNING *
    `,
    [
      data.product_name,
      data.description || null,
      data.target_disease || null,
      data.usage_instructions || null,
      data.dosage || null,
      data.manufacturer || null,
    ]
  );

  return result.rows[0];
};

/* =====================================
   GET ALL PRODUCTS
===================================== */
export const getAllProducts = async () => {
  const result = await pool.query(
    `
      SELECT *
      FROM products
      ORDER BY created_at DESC
    `
  );

  return result.rows;
};

/* =====================================
   GET PRODUCT BY ID
===================================== */
export const getProductById = async (id: string) => {
  const result = await pool.query(
    `
      SELECT *
      FROM products
      WHERE id = $1
    `,
    [id]
  );

  return result.rows[0];
};

/* =====================================
   GET PRODUCTS BY DISEASE
===================================== */
export const getProductsByDisease = async (disease: string) => {
  const result = await pool.query(
    `
      SELECT *
      FROM products
      WHERE target_disease ILIKE $1
      ORDER BY product_name ASC
    `,
    [`%${disease}%`]
  );

  return result.rows;
};

/* =====================================
   DELETE PRODUCT
===================================== */
export const deleteProduct = async (id: string) => {
  await pool.query(
    `
      DELETE FROM products
      WHERE id = $1
    `,
    [id]
  );
};