import knexFactory from 'knex';
import {env} from './env.js';
export const db=knexFactory(env.DATABASE_CLIENT==='pg'?{client:'pg',connection:env.DATABASE_URL,pool:{min:2,max:10}}:{client:'sqlite3',connection:{filename:env.SQLITE_FILE},useNullAsDefault:true,pool:{afterCreate:(conn,done)=>conn.run('PRAGMA foreign_keys = ON',done)}});
