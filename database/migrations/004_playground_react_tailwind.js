export async function up(knex){await knex.schema.alterTable('snippets',t=>{t.text('react');t.text('tailwind')})}
export async function down(knex){await knex.schema.alterTable('snippets',t=>{t.dropColumn('react');t.dropColumn('tailwind')})}
