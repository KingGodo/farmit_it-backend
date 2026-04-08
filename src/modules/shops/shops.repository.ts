import { pool } from "../../config/db";

/* =====================================
   CREATE SHOP
===================================== */
export const createShop = async (data: any) => {
  const result = await pool.query(
    `
      INSERT INTO agro_shops (
        shop_name,
        district,
        province,
        latitude,
        longitude,
        contact_number
      )
      VALUES ($1,$2,$3,$4,$5,$6)
      RETURNING *
    `,
    [
      data.shop_name,
      data.district || null,
      data.province || null,
      data.latitude || null,
      data.longitude || null,
      data.contact_number || null,
    ]
  );

  return result.rows[0];
};

/* =====================================
   GET ALL SHOPS
===================================== */
export const getAllShops = async () => {
  const result = await pool.query(
    `
      SELECT *
      FROM agro_shops
      ORDER BY created_at DESC
    `
  );

  return result.rows;
};

/* =====================================
   GET SHOP BY ID
===================================== */
export const getShopById = async (id: string) => {
  const result = await pool.query(
    `
      SELECT *
      FROM agro_shops
      WHERE id = $1
    `,
    [id]
  );

  return result.rows[0];
};

/* =====================================
   GET SHOPS BY PROVINCE
===================================== */
export const getShopsByProvince = async (province: string) => {
  const result = await pool.query(
    `
      SELECT *
      FROM agro_shops
      WHERE province = $1
      ORDER BY shop_name ASC
    `,
    [province]
  );

  return result.rows;
};

/* =====================================
   DELETE SHOP
===================================== */
export const deleteShop = async (id: string) => {
  await pool.query(
    `
      DELETE FROM agro_shops
      WHERE id = $1
    `,
    [id]
  );
};