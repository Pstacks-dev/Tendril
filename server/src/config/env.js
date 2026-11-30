import 'dotenv/config';
import { z } from 'zod';

const schema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().default(3000),
  APP_ORIGIN: z.string().url().default('http://localhost:3000'),
  SESSION_SECRET: z.string().min(32),
  DATABASE_CLIENT: z.enum(['sqlite3', 'pg']).default('sqlite3'),
  DATABASE_URL: z.string().optional(),
  SQLITE_FILE: z.string().default('./database/trendril.sqlite'),
  UPLOAD_DIR: z.string().default('./uploads'),
  MAX_AVATAR_BYTES: z.coerce.number().default(2 * 1024 * 1024),
  SMTP_URL: z.string().optional(),
  SMTP_HOST: z.string().optional(),
  SMTP_PORT: z.coerce.number().default(587),
  SMTP_SECURE: z.enum(['true', 'false']).default('false').transform(value => value === 'true'),
  SMTP_USER: z.string().optional(),
  SMTP_PASSWORD: z.string().optional(),
  SMTP_FROM: z.string().email().optional(),
  MAIL_FROM: z.string().default('hello@trendril.local')
});

export const env = schema.parse(process.env);
