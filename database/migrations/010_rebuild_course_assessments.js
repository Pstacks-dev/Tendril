/**
 * Rebuild all five courses' assessments from the maintained course quiz bank.
 * Replaces scraped wiki fragments, preserves assessment IDs and learner attempts.
 */
import { courses as courseSeeds } from '../seeds/curriculum.js';
import { expandCourse } from '../seeds/expandedCurriculum.js';

const MODULE_QUESTION_COUNT = 5;
const FINAL_QUESTION_COUNT = 20;
const BAD_CONTENT = [
  /wikitext|wiki(markup|text)?|mediawiki|wikibooks|wikiversity/i,
  /====|===|\{\{|\}\}|\[\[|\]\]/,
  /\b(?:few methods that PHP|HTML audio|The character used|Another important component|This subject|A typical example)\b/i,
  /^(?:here|following|this subject|another important component|a typical example|the first case)[?.! ]*$/i,
  /which term is best described|which of the following best describes|what is (?:note that|the following|here|another important)/i
];

function cleanQuestion(question, id) {
  const prompt = String(question.q || '').trim();
  const options = Array.isArray(question.o) ? question.o.map(x => String(x).trim()) : [];
  const correctIndex = Number(question.a);
  if (prompt.length < 18 || prompt.length > 280) return null;
  if (BAD_CONTENT.some(pattern => pattern.test(prompt))) return null;
  if (options.length !== 4 || options.some(x => !x || x.length > 220)) return null;
  if (new Set(options.map(x => x.toLowerCase())).size !== 4) return null;
  if (options.some(x => BAD_CONTENT.some(pattern => pattern.test(x)))) return null;
  if (!Number.isInteger(correctIndex) || correctIndex < 0 || correctIndex > 3) return null;
  return {
    id,
    prompt,
    options,
    correct_index: correctIndex,
    explanation: String(question.e || 'Review the worked example in the related lesson and compare its behavior with each option.').trim()
  };
}

function uniqueQuestions(modules, prefix) {
  const seen = new Set();
  return modules.flatMap((module, moduleIndex) => module.lessons.flatMap((lesson, lessonIndex) =>
    (lesson.quiz || []).map((q, questionIndex) => cleanQuestion(q, `${prefix}:${moduleIndex}:${lessonIndex}:${questionIndex}`))
  )).filter(q => {
    if (!q) return false;
    const key = q.prompt.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function spreadQuestions(pools, count) {
  const result = [];
  const used = new Set();
  let round = 0;
  while (result.length < count) {
    let added = false;
    for (let i = 0; i < pools.length && result.length < count; i++) {
      const pool = pools[(i + round) % pools.length];
      const next = pool.find(q => !used.has(q.id));
      if (next) {
        result.push(next);
        used.add(next.id);
        added = true;
      }
    }
    if (!added) break;
    round++;
  }
  return result;
}

function moduleSourceGroups(expanded, activeCount) {
  if (activeCount === 5) return expanded.map(module => [module]);
  if (activeCount === 3) return [[expanded[0], expanded[1]], [expanded[2], expanded[3]], [expanded[4]]];
  throw new Error(`Unsupported active module count: ${activeCount}`);
}

async function upsertAssessment(trx, course, module, type, title) {
  let row = await trx('assessments').where({
    course_id: course.id, module_id: module?.id ?? null, type
  }).first();
  if (!row) {
    const inserted = await trx('assessments').insert({
      course_id: course.id, module_id: module?.id ?? null, type, title,
      pass_percentage: 70, is_active: true
    }).returning('id');
    const first = Array.isArray(inserted) ? inserted[0] : inserted;
    row = { id: typeof first === 'object' && first !== null ? first.id : first };
  } else {
    await trx('assessments').where({ id: row.id }).update({
      title, pass_percentage: 70, is_active: true
    });
  }
  return row;
}

async function replaceQuestions(trx, assessmentId, questions) {
  await trx('assessment_questions').where({ assessment_id: assessmentId }).del();
  await trx('assessment_questions').insert(questions.map((q, index) => ({
    assessment_id: assessmentId,
    prompt: q.prompt,
    options: JSON.stringify(q.options),
    correct_index: q.correct_index,
    explanation: q.explanation,
    sort_order: index
  })));
}

export async function up(knex) {
  const seedByTrack = new Map(courseSeeds.map(seed => [seed.track, seed]));
  await knex.transaction(async trx => {
    const courseRows = await trx('courses')
      .join('tracks', 'courses.track_id', 'tracks.id')
      .select('courses.id', 'courses.title', 'tracks.slug as track_slug')
      .whereIn('tracks.slug', ['html', 'css', 'javascript', 'react', 'tailwind'])
      .orderBy('courses.sort_order');
    if (courseRows.length !== 5) throw new Error(`Expected all five courses; found ${courseRows.length}.`);

    for (const course of courseRows) {
      const seed = seedByTrack.get(course.track_slug);
      if (!seed) throw new Error(`Missing maintained quiz bank for ${course.track_slug}.`);
      const expanded = expandCourse(seed);
      const activeModules = await trx('modules')
        .where({ course_id: course.id, is_active: true }).orderBy('sort_order');
      const groups = moduleSourceGroups(expanded, activeModules.length);
      const modulePools = [];

      for (let index = 0; index < activeModules.length; index++) {
        const module = activeModules[index];
        const candidates = uniqueQuestions(groups[index], `${course.track_slug}:${index}`);
        if (candidates.length < MODULE_QUESTION_COUNT) {
          throw new Error(`${course.track_slug}/${module.title}: only ${candidates.length} valid maintained questions; need ${MODULE_QUESTION_COUNT}. No data changed.`);
        }
        const chosen = spreadQuestions([candidates], MODULE_QUESTION_COUNT);
        const assessment = await upsertAssessment(
          trx, course, module, 'module_test', `${module.title} — Module Test`
        );
        await replaceQuestions(trx, assessment.id, chosen);
        modulePools.push(candidates);
      }

      const finalQuestions = spreadQuestions(modulePools, FINAL_QUESTION_COUNT);
      if (finalQuestions.length < FINAL_QUESTION_COUNT) {
        throw new Error(`${course.track_slug}: only ${finalQuestions.length} valid questions for the final exam; need ${FINAL_QUESTION_COUNT}. No data changed.`);
      }
      const finalExam = await upsertAssessment(
        trx, course, null, 'final_exam', `${course.title} — Final Exam`
      );
      await replaceQuestions(trx, finalExam.id, finalQuestions);
    }
  });
}

export async function down() {
  // Keep repaired assessments and all learner attempt history on rollback.
}
