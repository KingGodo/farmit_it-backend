import { pool } from "../../config/db";

/* =====================================
   CREATE AI INTERACTION
===================================== */
export const createInteraction = async (data: any) => {
  const result = await pool.query(
    `
      INSERT INTO ai_interactions (
        farmer_id,
        question,
        response,
        language
      )
      VALUES ($1,$2,$3,$4)
      RETURNING *
    `,
    [
      data.farmer_id,
      data.question,
      data.response,
      data.language || "english",
    ]
  );

  return result.rows[0];
};

/* =====================================
   GET ALL INTERACTIONS
===================================== */
export const getAllInteractions = async () => {
  const result = await pool.query(
    `
      SELECT *
      FROM ai_interactions
      ORDER BY created_at DESC
    `
  );

  return result.rows;
};

/* =====================================
   GET INTERACTIONS BY FARMER
===================================== */
export const getInteractionsByFarmer = async (farmerId: string) => {
  const result = await pool.query(
    `
      SELECT *
      FROM ai_interactions
      WHERE farmer_id = $1
      ORDER BY created_at DESC
    `,
    [farmerId]
  );

  return result.rows;
};

export const getInteractionById = async (id: string) => {
  const result = await pool.query(
    `
      SELECT *
      FROM ai_interactions
      WHERE id = $1
    `,
    [id]
  );

  return result.rows[0];
};

export const deleteInteraction = async (id: string) => {
  await pool.query(
    `
      DELETE FROM ai_interactions
      WHERE id = $1
    `,
    [id]
  );
};