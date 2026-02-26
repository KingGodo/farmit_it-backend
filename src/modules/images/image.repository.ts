import { pool } from "../../config/db";

/* =====================================
   SAVE IMAGE RECORD
===================================== */
export const saveImage = async (
  farmerId: string,
  imageUrl: string,
  localPath: string,
  mimeType?: string,
  fileSize?: number
) => {

  const result = await pool.query(
    `
      INSERT INTO images (
        farmer_id,
        image_url,
        local_path,
        mime_type,
        file_size
      )
      VALUES ($1,$2,$3,$4,$5)
      RETURNING *
    `,
    [
      farmerId,
      imageUrl,
      localPath,
      mimeType || null,
      fileSize || null,
    ]
  );

  return result.rows[0];
};