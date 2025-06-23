import z from 'zod';
const envSchema = z.object({
    LOCALHOST_URL: z.string().url().optional(),
    DATABASE_URL: z.string().url().optional(),
    PORT: z.coerce.number().default(8000),
    NODE_ENV: z.enum(['development', 'production']).default('development'),
});
export const env = envSchema.parse(process.env);
