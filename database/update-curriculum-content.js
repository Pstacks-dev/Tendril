/**
 * Non-destructive curriculum content refresh.
 * Updates existing lesson copy by stable slug and leaves users, enrollments,
 * progress, attempts, questions and assessment records untouched.
 *
 * Run: npm run db:refresh-curriculum
 * Preview: npm run db:refresh-curriculum -- --dry-run
 */
import { db } from '../server/src/config/db.js';
import { courses } from './seeds/curriculum.js';
import { expandCourse } from './seeds/expandedCurriculum.js';

const dryRun = process.argv.includes('--dry-run');

try {
  const lessons = courses.flatMap(course =>
    expandCourse(course).flatMap(module =>
      module.lessons.map(lesson => ({
        slug: lesson.slug,
        title: lesson.title,
        summary: lesson.summary,
        duration_minutes: lesson.minutes,
        content: lesson.content
      }))
    )
  );

  const duplicateSlugs = lessons.map(lesson => lesson.slug)
    .filter((slug, index, all) => all.indexOf(slug) !== index);
  if (duplicateSlugs.length) {
    throw new Error(`Refusing update: duplicate source lesson slugs: ${[...new Set(duplicateSlugs)].join(', ')}`);
  }

  const existing = await db('lessons').select('id', 'slug');
  const existingSlugs = new Set(existing.map(row => row.slug));
  const matched = lessons.filter(lesson => existingSlugs.has(lesson.slug));
  const missing = lessons.filter(lesson => !existingSlugs.has(lesson.slug));

  if (matched.length < 375) {
    throw new Error(`Refusing update: only ${matched.length}/400 source lessons matched the database. Run migrations and verify the target database first.`);
  }

  console.log(JSON.stringify({
    mode: dryRun ? 'dry-run' : 'update',
    sourceLessons: lessons.length,
    matchedLessons: matched.length,
    missingLessons: missing.length,
    missingSlugs: missing.map(lesson => lesson.slug),
    destructiveOperations: 0
  }, null, 2));

  if (!dryRun) {
    await db.transaction(async trx => {
      for (const lesson of matched) {
        await trx('lessons').where({ slug: lesson.slug }).update({
          title: lesson.title,
          summary: lesson.summary,
          duration_minutes: lesson.duration_minutes,
          content: lesson.content
        });
      }
    });
    console.log(`Updated ${matched.length} lesson records in place. Learner progress and assessment history were not modified.`);
  }
} catch (error) {
  console.error(error);
  process.exitCode = 1;
} finally {
  await db.destroy();
}
