import { pool } from "../../config/db";

export const createConversation = async (data: any) => {
  const query = `
    INSERT INTO conversations (
      farmer_id,
      message,
      message_type,
      sender,
      intent,
      ai_used,
      response_time_ms
    )
    VALUES ($1,$2,$3,$4,$5,$6,$7)
    RETURNING *;
  `;

  const values = [
    data.farmer_id,
    data.message,
    data.message_type,
    data.sender,
    data.intent,
    data.ai_used || false,
    data.response_time_ms,
  ];

  const { rows } = await pool.query(query, values);
  return rows[0];
};

export const getConversationsByFarmer = async (farmerId: string) => {
  const { rows } = await pool.query(
    `SELECT * FROM conversations 
     WHERE farmer_id = $1 
     ORDER BY created_at ASC`,
    [farmerId]
  );
  return rows;
};

export const getConversationById = async (id: string) => {
  const { rows } = await pool.query(
    `SELECT * FROM conversations WHERE id = $1`,
    [id]
  );
  return rows[0];
};

export const deleteConversation = async (id: string) => {
  await pool.query(`DELETE FROM conversations WHERE id = $1`, [id]);
};