import { pool } from "../../config/db";

/* =====================================
   ADD PRODUCT TO SHOP
===================================== */
export const addProductToShop = async (data: any) => {
  const result = await pool.query(
    `
      INSERT INTO shop_products (
        shop_id,
        product_id,
        price,
        stock_status
      )
      VALUES ($1,$2,$3,$4)
      RETURNING *
    `,
    [
      data.shop_id,
      data.product_id,
      data.price || null,
      data.stock_status ?? true,
    ]
  );

  return result.rows[0];
};

/* =====================================
   GET PRODUCTS BY SHOP
===================================== */
export const getProductsByShop = async (shopId: string) => {
  const result = await pool.query(
    `
      SELECT 
        sp.id,
        sp.price,
        sp.stock_status,
        sp.last_updated,
        p.id as product_id,
        p.product_name,
        p.description,
        p.target_disease,
        p.manufacturer
      FROM shop_products sp
      JOIN products p ON sp.product_id = p.id
      WHERE sp.shop_id = $1
      ORDER BY p.product_name ASC
    `,
    [shopId]
  );

  return result.rows;
};

/* =====================================
   GET SHOPS SELLING A PRODUCT
===================================== */
export const getShopsByProduct = async (productId: string) => {
  const result = await pool.query(
    `
      SELECT 
        sp.id,
        sp.price,
        sp.stock_status,
        s.id as shop_id,
        s.shop_name,
        s.district,
        s.province,
        s.contact_number
      FROM shop_products sp
      JOIN agro_shops s ON sp.shop_id = s.id
      WHERE sp.product_id = $1
      ORDER BY s.shop_name ASC
    `,
    [productId]
  );

  return result.rows;
};

/* =====================================
   UPDATE PRICE / STOCK
===================================== */
export const updateShopProduct = async (
  id: string,
  price?: number,
  stockStatus?: boolean
) => {
  const result = await pool.query(
    `
      UPDATE shop_products
      SET 
        price = COALESCE($1, price),
        stock_status = COALESCE($2, stock_status),
        last_updated = CURRENT_TIMESTAMP
      WHERE id = $3
      RETURNING *
    `,
    [price ?? null, stockStatus ?? null, id]
  );

  return result.rows[0];
};

/* =====================================
   REMOVE PRODUCT FROM SHOP
===================================== */
export const deleteShopProduct = async (id: string) => {
  await pool.query(
    `
      DELETE FROM shop_products
      WHERE id = $1
    `,
    [id]
  );
};