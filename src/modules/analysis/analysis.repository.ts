import { pool } from "../../config/db";

export interface ImageAnalysisData {
  disease: string | null;
  confidence: number;
  recommendation: string;
  treatment: string;
  severity: string;
  cropType?: string;
  modelVersion?: string;
}

export const saveImageAnalysis = async (
  imageId: string,
  data: ImageAnalysisData
) => {
  const query = `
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
  `;

  const values = [
    imageId,
    data.disease,               
    Number(data.confidence),
    data.recommendation,
    data.treatment,
    data.cropType || "Maize",
    data.severity,
    data.modelVersion || "maize_v1"
  ];

  const result = await pool.query(query, values);

  return result.rows[0];
};