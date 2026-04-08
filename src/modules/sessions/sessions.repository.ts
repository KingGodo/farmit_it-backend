import { pool } from "../../config/db";

/* =====================================
   CREATE OR UPDATE SESSION (UPSERT)
===================================== */
export const upsertSession = async (
  farmerId: string,
  currentState?: string,
  sessionData?: any,
  expiresAt?: Date
) => {
  const result = await pool.query(
    `
      INSERT INTO farmer_sessions (
        farmer_id,
        current_state,
        session_data,
        expires_at,
        updated_at
      )
      VALUES ($1,$2,$3,$4,CURRENT_TIMESTAMP)
      ON CONFLICT (farmer_id)
      DO UPDATE SET
        current_state = EXCLUDED.current_state,
        session_data = EXCLUDED.session_data,
        expires_at = EXCLUDED.expires_at,
        updated_at = CURRENT_TIMESTAMP
      RETURNING *
    `,
    [
      farmerId,
      currentState || null,
      sessionData ? JSON.stringify(sessionData) : null,
      expiresAt || null,
    ]
  );

  return result.rows[0];
};

/* =====================================
   GET SESSION
===================================== */
export const getSession = async (farmerId: string) => {
  const result = await pool.query(
    `
      SELECT *
      FROM farmer_sessions
      WHERE farmer_id = $1
    `,
    [farmerId]
  );

  return result.rows[0];
};

/* =====================================
   DELETE SESSION
===================================== */
export const deleteSession = async (farmerId: string) => {
  await pool.query(
    `
      DELETE FROM farmer_sessions
      WHERE farmer_id = $1
    `,
    [farmerId]
  );
};

/* =====================================
   CLEAN EXPIRED SESSIONS
===================================== */
export const deleteExpiredSessions = async () => {
  await pool.query(
    `
      DELETE FROM farmer_sessions
      WHERE expires_at IS NOT NULL
      AND expires_at < NOW()
    `
  );
};