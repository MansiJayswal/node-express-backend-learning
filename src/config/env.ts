import z from 'zod';
import dotenv from 'dotenv';

dotenv.config();

const envSchema = z.object({
  LOCALHOST_URL: z.string().url().optional(),
  DATABASE_URL: z.string().url().optional(),
  PORT: z.coerce.number().default(8000),
  NODE_ENV: z.enum(['development', 'production']).default('development'),
  DB_HOST: z.string().optional(),
  DB_USER: z.string().optional(),
  DB_PASSWORD: z.string().optional(),
  DB_NAME: z.string().optional(),
  CLOUDINARY_CLOUD_NAME: z.string().optional(),
  CLOUDINARY_API_KEY: z.string().optional(),
  CLOUDINARY_API_SECRET: z.string().optional(),
  JWT_SECRET: z.string().min(8, 'JWT_SECRET must be at least 8 characters long'),
  LOG_LEVEL: z
    .enum(['error', 'warn', 'info', 'http', 'verbose', 'debug', 'silly'])
    .default('http'),
  MONGO_URI: z.string().url().optional(),
  GOOGLE_CLIENT_ID: z.string().optional(),
  GOOGLE_CLIENT_SECRET: z.string().optional(),
  GOOGLE_REDIRECT_URI: z.string().optional(),
  SESSION_SECRET: z.string().optional(),
});

export const envConfig = envSchema.parse(process.env);
