import dotenv from "dotenv";
import { z } from "zod";

dotenv.config({ override: true });

const envSchema = z.object({
    NODE_ENV: z
        .enum(["development", "test", "production"])
        .default("development"),
    PORT: z.coerce.number().default(3000),
    BASE_URL: z.string().url(),

    DATABASE_URL: z.string(),
    REDIS_URL: z.string(),
    RABBITMQ_URL: z.string(),

    FEATURE_ANALYTICS: z.coerce.boolean().default(true),
    FEATURE_LINK_EXPIRATION: z.coerce.boolean().default(true),
    FEATURE_DEDUPE: z.coerce.boolean().default(false),
    RATE_LIMIT_ENABLED: z.coerce.boolean().default(true),
});

export const env = envSchema.parse(process.env);
