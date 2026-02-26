import { pool } from "../../config/db";

/* =========================
   GET SESSION
========================= */
export const getSession = async (farmerId: string) => {

  const result = await pool.query(
    `SELECT * FROM farmer_sessions WHERE farmer_id=$1`,
    [farmerId]
  );

  return result.rows[0];
};


/* =========================
   CREATE SESSION
========================= */
export const createSession = async (
  farmerId: string,
  state: string
) => {

  await pool.query(
    `
    INSERT INTO farmer_sessions
    (farmer_id, current_state)
    VALUES ($1,$2)
    ON CONFLICT (farmer_id)
    DO UPDATE SET current_state=$2
    `,
    [farmerId, state]
  );
};


/* =========================
   UPDATE STATE
========================= */
export const updateSessionState = async (
  farmerId: string,
  state: string
) => {

  await pool.query(
    `
    UPDATE farmer_sessions
    SET current_state=$1,
        updated_at=NOW()
    WHERE farmer_id=$2
    `,
    [state, farmerId]
  );
};