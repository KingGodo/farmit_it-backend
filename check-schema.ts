import { Pool } from 'pg';
import { ENV } from './src/config/env';

const pool = new Pool({
  host: ENV.DB.HOST,
  port: ENV.DB.PORT,
  user: ENV.DB.USER,
  password: ENV.DB.PASSWORD,
  database: ENV.DB.NAME,
});

async function check() {
  const client = await pool.connect();
  const res = await client.query(`
    SELECT column_name, column_default, is_nullable, data_type 
    FROM information_schema.columns 
    WHERE table_name = 'farmers';
  `);
  console.log(JSON.stringify(res.rows, null, 2));
  client.release();
  process.exit(0);
}

check().catch(console.error);
