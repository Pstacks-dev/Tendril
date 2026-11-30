import knexFactory from 'knex';
import { env } from './env.js';

if (env.DATABASE_CLIENTS === 'pg' && !env.DATABASE_URL) {
  throw new Error('DATABASE_URL is required when DATABASE_CLIENTS=pg');
}

export const db = knexFactory(
  env.DATABASE_CLIENTS === 'pg'
    ? {
        client: 'pg',
        connection: {
          connectionString: env.DATABASE_URL,
          ssl: process.env.NODE_ENV === 'production'
            ? { rejectUnauthorized: false }
            : undefined
        },
        pool: { min: 2, max: 10 }
      }
    : {
        client: 'sqlite3',
        connection: { filename: env.SQLITE_FILE },
        useNullAsDefault: true,
        pool: {
          afterCreate: (conn, done) =>
            conn.run('PRAGMA foreign_keys = ON', done)
        }
      }
);
