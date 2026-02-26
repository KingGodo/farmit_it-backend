import { pool } from "../../config/db";
import bcrypt from "bcrypt";
import jwt, { SignOptions } from "jsonwebtoken";
import { ENV } from "../../config/env";

/* ===============================
   REGISTER ADMIN
================================ */
export const registerAdminService = async (
  fullname: string,
  email: string,
  password: string
) => {

  // Check if admin already exists
  const existing = await pool.query(
    `SELECT * FROM users WHERE email=$1 LIMIT 1`,
    [email]
  );

  if (existing.rows.length > 0)
    throw new Error("Admin already exists");

  const hashedPassword = await bcrypt.hash(password, 10);

  const result = await pool.query(
    `INSERT INTO users (fullname, email, password, role)
     VALUES ($1, $2, $3, 'admin')
     RETURNING userid, fullname, email, role, status`,
    [fullname, email, hashedPassword]
  );

  return result.rows[0];
};

/* ===============================
   LOGIN ADMIN
================================ */
export const loginAdminService = async (
  email: string,
  password: string
) => {

  const result = await pool.query(
    `SELECT * FROM users
     WHERE email=$1 AND role='admin'
     LIMIT 1`,
    [email]
  );

  const user = result.rows[0];

  if (!user)
    throw new Error("Admin not found");

  if (user.status !== "active")
    throw new Error("Account inactive");

  const validPassword = await bcrypt.compare(
    password,
    user.password
  );

  if (!validPassword)
    throw new Error("Invalid credentials");

  const jwtOptions: SignOptions = {
    expiresIn: ENV.JWT.EXPIRES_IN as SignOptions["expiresIn"],
  };

  const token = jwt.sign(
    {
      userid: user.userid,
      role: user.role,
    },
    ENV.JWT.SECRET,
    jwtOptions
  );

  return {
    token,
    user: {
      userid: user.userid,
      fullname: user.fullname,
      email: user.email,
      role: user.role,
    },
  };
};