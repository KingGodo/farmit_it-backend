import { pool } from "../../config/db";

/* =========================
   FARMER TYPE
========================= */
export interface Farmer {
  id: string;
  phone_number: string;
  full_name?: string;
  province?: string;
  district?: string;
  location?: string;
  main_crop?: string;
  language?: string;
  state?: string;
}

/* =========================
   FIND FARMER BY PHONE
========================= */
export const findFarmerByPhone = async (
  phone: string
): Promise<Farmer | null> => {
  const result = await pool.query(
    `SELECT * FROM farmers WHERE phone_number = $1`,
    [phone]
  );
  return result.rows[0] || null;
};

/* =========================
   CREATE FARMER
========================= */
export const createFarmer = async (
  phone: string,
  state: string
): Promise<Farmer> => {
  const result = await pool.query(
    `
      INSERT INTO farmers (phone_number, state)
      VALUES ($1, $2)
      RETURNING *
    `,
    [phone, state]
  );
  return result.rows[0];
};

/* =========================
   ALLOWED UPDATE FIELDS
========================= */
const allowedFields = [
  "full_name",
  "province",
  "district",
  "location",
  "main_crop",
  "language",
  "state",
] as const;

type FarmerField = typeof allowedFields[number];

/* =========================
   SAFE FARMER UPDATE
========================= */
export const updateFarmer = async (
  farmerId: string,
  field: FarmerField,
  value: string
): Promise<void> => {
  if (!allowedFields.includes(field)) {
    throw new Error(`Invalid farmer field: ${field}`);
  }
  await pool.query(
    `
      UPDATE farmers
      SET ${field} = $1,
          updated_at = NOW()
      WHERE id = $2
    `,
    [value, farmerId]
  );
};

/* =========================
   GET FARMER BY ID
========================= */
export const getFarmerById = async (
  farmerId: string
): Promise<Farmer | null> => {
  const result = await pool.query(
    `SELECT * FROM farmers WHERE id = $1`,
    [farmerId]
  );
  return result.rows[0] || null;
};