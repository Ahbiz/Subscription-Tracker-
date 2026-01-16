import { config } from "dotenv";

const envPath = `config/.env.${process.env.NODE_ENV || 'development'}.local`;
config({ path: envPath });

export const { PORT, NODE_ENV, JWT_SECRET, JWT_EXPIRES_IN, ARCJET_ENV, ARCJET_KEY, QSTASH_TOKEN, QSTASH_URL, SERVER_URL, EMAIL, EMAIL_PASSWORD } = process.env;
export const DB_URI = process.env.DB_URI || process.env.MONGODB_URI;
