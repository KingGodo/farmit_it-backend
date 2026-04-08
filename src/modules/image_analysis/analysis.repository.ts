import { pool } from "../../config/db";

export interface CreateAnalysisDTO {
  image_id: string;
  disease_detected?: string;
  confidence?: number;
  recommendation?: string;
  treatment?: string;
  crop_type?: string;
  severity_level?: string;
  ai_model_version?: string;
}

/* CREATE */
export const createAnalysis = async (
  data: CreateAnalysisDTO
) => {
  const result = await pool.query(
    `
    INSERT INTO image_analysis (
      image_id,
      disease_detected,
      confidence,
      recommendation,
      treatment,
      crop_type,
      severity_level,
      ai_model_version
    )
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
    RETURNING *
    `,
    [
      data.image_id,
      data.disease_detected ?? null,
      data.confidence ?? null,
      data.recommendation ?? null,
      data.treatment ?? null,
      data.crop_type ?? null,
      data.severity_level ?? null,
      data.ai_model_version ?? null,
    ]
  );

  return result.rows[0];
};

/* GET ALL (ADMIN) */
export const getAllAnalysis = async () => {
  const result = await pool.query(`
    SELECT 
      ia.*,
      f.full_name AS farmer_name,
      i.image_url
    FROM image_analysis ia
    JOIN images i ON ia.image_id = i.id
    JOIN farmers f ON i.farmer_id = f.id
    ORDER BY ia.analyzed_at DESC
  `);

  return result.rows;
};

/* GET BY IMAGE */
export const getAnalysisByImageId = async (
  imageId: string
) => {
  const result = await pool.query(
    `SELECT * FROM image_analysis WHERE image_id = $1`,
    [imageId]
  );
  return result.rows;
};

/* GET SINGLE */
export const getAnalysisById = async (id: string) => {
  const result = await pool.query(
    `SELECT * FROM image_analysis WHERE id = $1`,
    [id]
  );
  return result.rows[0];
};

/* DELETE */
export const deleteAnalysis = async (id: string) => {
  await pool.query(
    `DELETE FROM image_analysis WHERE id = $1`,
    [id]
  );
};