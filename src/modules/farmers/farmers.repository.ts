import { pool } from "../../config/db";

export const createFarmer = async (data: any) => {
  const query = `
    INSERT INTO farmers (
      phone_number,
      full_name,
      location,
      ward,
      district,
      province,
      main_crop,
      farm_size,
      language,
      registration_source
    )
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
    RETURNING *;
  `;

  const values = [
    data.phone_number,
    data.full_name,
    data.location,
    data.ward,
    data.district,
    data.province,
    data.main_crop,
    data.farm_size,
    data.language || "english",
    data.registration_source || "whatsapp",
  ];

  const { rows } = await pool.query(query, values);
  return rows[0];
};

export const getAllFarmers = async () => {
  const { rows } = await pool.query("SELECT * FROM farmers ORDER BY created_at DESC");
  return rows;
};

export const getFarmerById = async (id: string) => {
  const { rows } = await pool.query(
    "SELECT * FROM farmers WHERE id = $1",
    [id]
  );
  return rows[0];
};

export const updateFarmer = async (id: string, data: any) => {
  const query = `
    UPDATE farmers
    SET
      full_name = $1,
      location = $2,
      ward = $3,
      district = $4,
      province = $5,
      main_crop = $6,
      farm_size = $7,
      language = $8,
      updated_at = CURRENT_TIMESTAMP
    WHERE id = $9
    RETURNING *;
  `;

  const values = [
    data.full_name,
    data.location,
    data.ward,
    data.district,
    data.province,
    data.main_crop,
    data.farm_size,
    data.language,
    id,
  ];

  const { rows } = await pool.query(query, values);
  return rows[0];
};

export const deleteFarmer = async (id: string) => {
  await pool.query("DELETE FROM farmers WHERE id = $1", [id]);
};