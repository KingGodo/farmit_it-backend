import { pool } from "../../config/db";

/* =====================================
   TYPES
===================================== */
export interface CreateImageDTO {
  farmer_id: string;
  image_url: string;
  local_path: string;
  mime_type?: string;
  file_size?: number;
  latitude?: number;
  longitude?: number;
}

/* =====================================
   SAVE IMAGE (Backward Compatible)
===================================== */
export const saveImage = async (
  farmerId: string,
  imageUrl: string,
  localPath: string,
  mimeType?: string,
  fileSize?: number,
  latitude?: number,
  longitude?: number
) => {
  const result = await pool.query(
    `
      INSERT INTO images (
        farmer_id,
        image_url,
        local_path,
        mime_type,
        file_size,
        latitude,
        longitude
      )
      VALUES ($1,$2,$3,$4,$5,$6,$7)
      RETURNING *
    `,
    [
      farmerId,
      imageUrl,
      localPath,
      mimeType ?? null,
      fileSize ?? null,
      latitude ?? null,
      longitude ?? null,
    ]
  );

  return result.rows[0];
};

/* =====================================
   CREATE IMAGE (DTO BASED)
===================================== */
export const createImage = async (data: CreateImageDTO) => {
  const result = await pool.query(
    `
      INSERT INTO images (
        farmer_id,
        image_url,
        local_path,
        mime_type,
        file_size,
        latitude,
        longitude
      )
      VALUES ($1,$2,$3,$4,$5,$6,$7)
      RETURNING *
    `,
    [
      data.farmer_id,
      data.image_url,
      data.local_path,
      data.mime_type ?? null,
      data.file_size ?? null,
      data.latitude ?? null,
      data.longitude ?? null,
    ]
  );

  return result.rows[0];
};

/* =====================================
   GET ALL IMAGES (ADMIN)
===================================== */
export const getAllImages = async () => {
  const result = await pool.query(`
    SELECT 
      images.*,
      farmers.full_name AS farmer_name,
      farmers.phone_number
    FROM images
    LEFT JOIN farmers 
      ON images.farmer_id = farmers.id
    ORDER BY images.uploaded_at DESC
  `);

  return result.rows;
};

/* =====================================
   GET IMAGES BY FARMER
===================================== */
export const getImagesByFarmer = async (farmerId: string) => {
  const result = await pool.query(
    `
      SELECT *
      FROM images
      WHERE farmer_id = $1
      ORDER BY uploaded_at DESC
    `,
    [farmerId]
  );

  return result.rows;
};

/* =====================================
   GET SINGLE IMAGE
===================================== */
export const getImageById = async (id: string) => {
  const result = await pool.query(
    `
      SELECT *
      FROM images
      WHERE id = $1
    `,
    [id]
  );

  return result.rows[0];
};

/* =====================================
   DELETE IMAGE
===================================== */
export const deleteImage = async (id: string) => {
  await pool.query(
    `
      DELETE FROM images
      WHERE id = $1
    `,
    [id]
  );
};