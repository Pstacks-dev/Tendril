import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const sourceDir = path.resolve(here, '../source-curriculum');
const tracks = ['html', 'css', 'javascript'];

async function insertId(query) {
  const rows = await query.returning('id');
  const first = rows?.[0];
  return first && typeof first === 'object' ? first.id : first;
}

function normalizeNotes(input) {
  return String(input || '')
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .map(line => {
      const heading = line.match(/^\s*(={1,6})\s*(.*?)\s*\1\s*$/);
      if (heading) return `${heading[1].length >= 3 ? '###' : '##'} ${heading[2].trim()}`;
      const bullet = line.match(/^\s*\*\s+(.*)$/);
      if (bullet) return `- ${bullet[1]}`;
      return line;
    })
    .join('\n')
    .trim();
}

export async function up(knex) {
  for (const [table, column, definition] of [
    ['modules', 'is_active', t => t.boolean('is_active').notNullable().defaultTo(true)],
    ['lessons', 'is_active', t => t.boolean('is_active').notNullable().defaultTo(true)],
    ['lessons', 'source_url', t => t.text('source_url')],
    ['lessons', 'source_license', t => t.text('source_license')],
    ['lessons', 'source_title', t => t.text('source_title')],
    ['assessments', 'is_active', t => t.boolean('is_active').notNullable().defaultTo(true)]
  ]) {
    if (!(await knex.schema.hasColumn(table, column))) {
      await knex.schema.alterTable(table, definition);
    }
  }

  await knex.transaction(async trx => {
    for (const trackSlug of tracks) {
      const filePath = path.join(sourceDir, `${trackSlug}.json`);
      const source = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      const track = await trx('tracks').where({slug: trackSlug}).first();
      if (!track) throw new Error(`Missing existing ${trackSlug} track; refusing to create a parallel course.`);
      const course = await trx('courses').where({track_id: track.id}).orderBy('sort_order').first();
      if (!course) throw new Error(`Missing existing ${trackSlug} course.`);

      const oldModules = await trx('modules').where({course_id: course.id}).select('id');
      const oldModuleIds = oldModules.map(row => row.id);
      if (oldModuleIds.length) {
        await trx('modules').whereIn('id', oldModuleIds).update({is_active: false});
        await trx('lessons').whereIn('module_id', oldModuleIds).update({is_active: false});
      }
      await trx('assessments').where({course_id: course.id}).update({is_active: false});

      let totalMinutes = 0;
      for (let moduleIndex = 0; moduleIndex < source.modules.length; moduleIndex++) {
        const moduleSource = source.modules[moduleIndex];
        const moduleId = await insertId(trx('modules').insert({
          course_id: course.id,
          title: moduleSource.title || `Module ${moduleIndex + 1}`,
          description: (moduleSource.topics || []).join(' · '),
          sort_order: moduleIndex,
          is_active: true
        }));

        for (let lessonIndex = 0; lessonIndex < (moduleSource.lessons || []).length; lessonIndex++) {
          const lesson = moduleSource.lessons[lessonIndex];
          const rawNotes = lesson.lesson_notes || lesson.content || '';
          const content = normalizeNotes(rawNotes);
          if (!content) throw new Error(`Empty lesson notes in ${trackSlug}: ${lesson.title || lessonIndex + 1}`);
          const minutes = Math.max(4, Math.min(30, Math.ceil(content.length / 1000)));
          totalMinutes += minutes;
          await trx('lessons').insert({
            module_id: moduleId,
            slug: `${trackSlug}-source-${moduleIndex + 1}-${lessonIndex + 1}`,
            title: String(lesson.title || lesson.topic || `Lesson ${lessonIndex + 1}`).slice(0, 250),
            summary: String(lesson.topic || lesson.title || source.subject).slice(0, 500),
            duration_minutes: minutes,
            content,
            sort_order: lessonIndex,
            has_quiz: false,
            is_active: true,
            source_url: lesson.source_url || null,
            source_license: lesson.licence || null,
            source_title: lesson.title || null
          });
        }
      }

      await trx('courses').where({id: course.id}).update({
        duration_minutes: totalMinutes
      });
      console.log(`Activated ${source.subject}: ${source.modules.length} modules, ${source.modules.reduce((n, m) => n + (m.lessons || []).length, 0)} lessons.`);
    }
  });
}

export async function down() {
  // Deliberately non-destructive: reverting would risk learner progress and source lesson history.
}
