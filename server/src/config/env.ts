import dotenv from 'dotenv';

dotenv.config();


if (!process.env.OPENAI_API_KEY) {
    throw new Error("🛑 CRITICAL: OPENAI_API_KEY is missing from your .env file!");
}

if (!process.env.DATABASE_URL) {
    throw new Error("🛑 CRITICAL: DATABASE_URL is missing from your .env file!");
}


export const ENV = {
    OPENAI_API_KEY: process.env.OPENAI_API_KEY,
    DATABASE_URL: process.env.DATABASE_URL,
};