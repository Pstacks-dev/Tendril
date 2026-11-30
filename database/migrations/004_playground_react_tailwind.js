export async function up(knex) {
  const hasReact = await knex.schema.hasColumn('snippets', 'react');
  const hasTailwind = await knex.schema.hasColumn('snippets', 'tailwind');
  if (!hasReact || !hasTailwind) {
    await knex.schema.alterTable('snippets', table => {
      if (!hasReact) table.text('react');
      if (!hasTailwind) table.text('tailwind');
    });
  }
}

export async function down(knex) {
  const hasReact = await knex.schema.hasColumn('snippets', 'react');
  const hasTailwind = await knex.schema.hasColumn('snippets', 'tailwind');
  if (hasReact || hasTailwind) {
    await knex.schema.alterTable('snippets', table => {
      if (hasReact) table.dropColumn('react');
      if (hasTailwind) table.dropColumn('tailwind');
    });
  }
}
