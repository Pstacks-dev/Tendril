import { db } from '../server/src/config/db.js';

const baselineTables = [
  'users', 'tracks', 'courses', 'modules', 'lessons', 'enrollments',
  'progress', 'questions', 'attempts', 'achievements', 'user_achievements',
  'snippets', 'streak_days', 'assessments', 'assessment_questions',
  'assessment_attempts'
];

try {
  // Supabase already contains the complete schema. Adopt it as migration 001
  // instead of attempting to recreate existing tables.
  const present = await Promise.all(baselineTables.map(table => db.schema.hasTable(table)));
  if (present.every(Boolean)) {
    if (!(await db.schema.hasTable('knex_migrations'))) await db.schema.createTable('knex_migrations', table => {
      table.increments('id').primary();
      table.string('name').notNullable();
      table.integer('batch').notNullable();
      table.timestamp('migration_time');
    });
    if (!(await db.schema.hasTable('knex_migrations_lock'))) await db.schema.createTable('knex_migrations_lock', table => {
      table.integer('index').primary();
      table.integer('is_locked').notNullable().defaultTo(0);
    });
    const baseline = await db('knex_migrations').where({ name: '001_initial.js' }).first();
    if (!baseline) {
      await db('knex_migrations').insert({
        name: '001_initial.js',
        batch: 1,
        migration_time: db.fn.now()
      });
      console.log('Adopted existing Supabase schema as 001_initial.js.');
    }
  }

  const [batch, migrations] = await db.migrate.latest({ directory: './database/migrations' });
  console.log('Migrations applied:', migrations);
} catch (error) {
  console.error('Database migration failed:', error);
  process.exitCode = 1;
} finally {
  await db.destroy();
}
