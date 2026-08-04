import dotenv from "dotenv";

dotenv.config();

export const env = {
  PORT: Number(process.env.PORT) || 3000,
  AUTH_TOKEN: process.env.AUTH_TOKEN || "",
  OCR_API_KEY: process.env.OCR_API_KEY || "",
};
