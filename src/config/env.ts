import dotenv from "dotenv";

/* =====================================
   LOAD ENV FILE
===================================== */
dotenv.config();

/* =====================================
   REQUIRED ENV VALIDATOR
===================================== */
const requireEnv = (key: string): string => {
  const value = process.env[key];

  if (!value) {
    throw new Error(
      `❌ Missing environment variable: ${key}`
    );
  }

  return value;
};

/* =====================================
   ENV CONFIG
===================================== */
export const ENV = {
  PORT: Number(process.env.PORT || 5000),

  DB: {
    HOST: requireEnv("DB_HOST"),
    PORT: Number(requireEnv("DB_PORT")),
    USER: requireEnv("DB_USER"),
    PASSWORD: requireEnv("DB_PASSWORD"),
    NAME: requireEnv("DB_NAME"),
  },

  /* ✅ KEEPING YOUR EXISTING NAMING */
  WHATSAPP: {
    TOKEN: requireEnv("WHATSAPP_TOKEN"),
    VERIFY_TOKEN: requireEnv(
      "WHATSAPP_VERIFY_TOKEN"
    ),
    PHONE_NUMBER_ID: requireEnv(
      "PHONE_NUMBER_ID"
    ),
  },

  OPENAI_API_KEY: requireEnv(
    "OPENAI_API_KEY"
  ),

    JWT: {
    SECRET: requireEnv("JWT_SECRET"),
    EXPIRES_IN: process.env.JWT_EXPIRES_IN || "7d",
  },

  FASTAPI_URL: requireEnv(
    "FASTAPI_URL"
  ),
};