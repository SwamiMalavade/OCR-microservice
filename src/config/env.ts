import dotenv from "dotenv";

dotenv.config();

export const env = {
  PORT: Number(process.env.PORT) || 3000,
  AUTH_TOKEN: process.env.AUTH_TOKEN || "",
  MARKER_API_KEY: process.env.MARKER_API_KEY || "",
  MARKER_API_URL: process.env.MARKER_API_URL || "",
};
