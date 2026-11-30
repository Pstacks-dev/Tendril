import {tracks, courses} from '../seeds/curriculum.js';

async function insertId(query) {\n  const rows = await query.returning('id');\n  const first = rows?.[0];\n  return first && typeof first === 'object' ? first.id : first;\n}\n\nasync function insertLesson(knex, moduleId, lesson, sortOrder) {
  const lessonId = await insertId(knex('lessons').insert({
    module_id: moduleId,
    slug: lesson.slug,
    title: lesson.title,
    summary: lesson.summary,
    duration_minutes: lesson.minutes,
    content: lesson.content,
    sort_order: sortOrder,
    has_quiz: true
  }));
  for (const q of lesson.quiz || []) {
    await knex('questions').insert({
      lesson_id: lessonId,
      prompt: q.q,
      options: JSON.stringify(q.o),
      correct_index: q.a,
      explanation: q.e
    });
  }
}

export async function up(knex) {
  await knex.transaction(async trx => {
    for (const track of tracks) {
      let trackRow = await trx('tracks').where({slug: track.slug}).first();
      if (!trackRow) {
        const id = await insertId(trx('tracks').insert(track));
        trackRow = {id, ...track};
      }
      const seed = courses.find(course => course.track === track.slug);
      if (!seed) continue;

      const existingCourses = await trx('courses').where({track_id: trackRow.id}).orderBy('sort_order');
      if (!existingCourses.length) {
        const courseId = await insertId(trx('courses').insert({
          track_id: trackRow.id, slug: seed.slug, title: seed.title,
          description: seed.description, level: seed.level,
          duration_minutes: seed.minutes, sort_order: 0
        }));
        for (let mi = 0; mi < seed.modules.length; mi++) {
          const module = seed.modules[mi];
          const moduleId = await insertId(trx('modules').insert({course_id: courseId, title: module.title, description: module.description, sort_order: mi}));
          for (let li = 0; li < module.lessons.length; li++) await insertLesson(trx, moduleId, module.lessons[li], li);
        }
        continue;
      }

      const canonical = existingCourses[0];
      const legacyIds = existingCourses.slice(1).map(course => course.id);
      const oldModules = await trx('modules')
        .join('courses', 'modules.course_id', 'courses.id')
        .whereIn('courses.id', existingCourses.map(course => course.id))
        .select('modules.*', 'courses.sort_order as course_order')
        .orderBy('courses.sort_order').orderBy('modules.sort_order');

      await trx('courses').where({id: canonical.id}).update({
        slug: seed.slug, title: seed.title, description: seed.description,
        level: seed.level, duration_minutes: seed.minutes, sort_order: 0
      });

      for (let mi = 0; mi < seed.modules.length; mi++) {
        const moduleSeed = seed.modules[mi];
        let module = oldModules[mi];
        if (!module) {
          const moduleId = await insertId(trx('modules').insert({course_id: canonical.id, title: moduleSeed.title, description: moduleSeed.description, sort_order: mi}));
          module = {id: moduleId};
        } else {
          await trx('modules').where({id: module.id}).update({course_id: canonical.id, title: moduleSeed.title, description: moduleSeed.description, sort_order: mi});
        }

        for (let li = 0; li < moduleSeed.lessons.length; li++) {
          const lesson = moduleSeed.lessons[li];
          const found = await trx('lessons').where({module_id: module.id, title: lesson.title}).first() || await trx('lessons').where({module_id: module.id, slug: lesson.slug}).first();
          if (found) {
            await trx('lessons').where({id: found.id}).update({
              slug: lesson.slug, title: lesson.title, summary: lesson.summary, duration_minutes: lesson.minutes,
              content: lesson.content, sort_order: li, has_quiz: true
            });
          } else {
            await insertLesson(trx, module.id, lesson, li);
          }
        }
      }

      for (const oldId of legacyIds) {
        const oldEnrollments = await trx('enrollments').where({course_id: oldId}).select('user_id', 'enrolled_at');
        for (const enrollment of oldEnrollments) {
          await trx('enrollments').insert({user_id: enrollment.user_id, course_id: canonical.id, enrolled_at: enrollment.enrolled_at}).onConflict(['user_id', 'course_id']).ignore();
        }
        await trx('enrollments').where({course_id: oldId}).del();
        await trx('courses').where({id: oldId}).del();
      }
    }
  });
}

export async function down() {
  // Intentionally non-destructive: learner progress and enrollments must not be discarded by rollback.
}
