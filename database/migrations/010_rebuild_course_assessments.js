/**
 * Rebuild every active course assessment from the lesson-level quiz bank.
 *
 * The uploaded HTML/CSS/JavaScript test payloads contain scraped fragments.
 * This migration preserves assessment IDs and attempt history, replacing only
 * question rows. It refuses to run if a course/module lacks enough valid
 * lesson questions, so it cannot silently publish an empty or weak assessment.
 */
const MIN_MODULE_QUESTIONS = 5;
const FINAL_EXAM_QUESTIONS = 20;
const BAD_CONTENT = [
  /wikitext|wiki(markup|text)?|mediawiki|wikibooks|wikiversity/i,
  /====|===|\{\{|\}\}|\[\[|\]\]/,
  /\b(?:few methods that PHP|HTML audio|The character used|Another important component|This subject|A typical example)\b/i,
  /^(?:here|following|this subject|another important component|a typical example|the first case)[?.! ]*$/i,
  /which term is best described|which of the following best describes|what is (?:note that|the following|here|another important)/i
];

function parseOptions(value) {
  try {
    const parsed = typeof value === 'string' ? JSON.parse(value) : value;
    return Array.isArray(parsed) ? parsed.map(x => String(x).trim()) : [];
  } catch {
    return [];
  }
}

function validQuestion(question) {
  const prompt = String(question.prompt || '').trim();
  const options = parseOptions(question.options);
  const correct = Number(question.correct_index);
  if (prompt.length < 18 || prompt.length > 280) return false;
  if (BAD_CONTENT.some(pattern => pattern.test(prompt))) return false;
  if (options.length !== 4 || options.some(x => !x || x.length > 220)) return false;
  if (new Set(options.map(x => x.toLowerCase())).size !== 4) return false;
  if (options.some(x => BAD_CONTENT.some(pattern => pattern.test(x)))) return false;
  if (!Number.isInteger(correct) || correct < 0 || correct > 3) return false;
  return true;
}

function toAssessmentQuestion(question, sortOrder) {
  const options = parseOptions(question.options);
  return {
    prompt: String(question.prompt).trim(),
    options: JSON.stringify(options),
    correct_index: Number(question.correct_index),
    explanation: String(question.explanation || 'Review the related lesson and compare each option with the demonstrated behavior.').trim(),
    sort_order: sortOrder
  };
}

function spreadQuestions(modulePools, count) {
  const selected = [];
  const used = new Set();
  let cursor = 0;
  while (selected.length < count) {
    let added = false;
    for (let offset = 0; offset < modulePools.length && selected.length < count; offset++) {
      const pool = modulePools[(cursor + offset) % modulePools.length];
      const candidate = pool.find(q => !used.has(q.id));
      if (candidate) {
        selected.push(candidate);
        used.add(candidate.id);
        added = true;
      }
    }
    if (!added) break;
    cursor++;
  }
  return selected;
}

async function ensureAssessment(trx, courseId, moduleId, type, title) {
  let assessment = await trx('assessments').where({ course_id: courseId, module_id: moduleId, type }).first();
  if (!assessment) {
    const inserted = await trx('assessments').insert({
      course_id: courseId, module_id: moduleId, type, title,
      pass_percentage: 70, is_active: true
    }).returning('id');
    const first = Array.isArray(inserted) ? inserted[0] : inserted;
    assessment = { id: typeof first === 'object' ? first.id : first };
  } else {
    await trx('assessments').where({ id: assessment.id }).update({ title, pass_percentage: 70, is_active: true });
  }
  return assessment;
}

export async function up(knex) {
  await knex.transaction(async trx => {
    const courses = await trx('courses').join('tracks', 'courses.track_id', 'tracks.id')
      .select('courses.id', 'courses.title', 'tracks.slug as track_slug')
      .whereIn('tracks.slug', ['html', 'css', 'javascript', 'react', 'tailwind'])
      .orderBy('courses.sort_order');
    if (courses.length !== 5) throw new Error(`Expected all five courses; found ${courses.length}.`);

    for (const course of courses) {
      const modules = await trx('modules').where({ course_id: course.id, is_active: true }).orderBy('sort_order');
      if (!modules.length) throw new Error(`${course.track_slug}: no active modules.`);
      const modulePools = [];

      for (const module of modules) {
        const lessons = await trx('lessons').where({ module_id: module.id, is_active: true }).orderBy('sort_order');
        const pool = [];
        for (const lesson of lessons) {
          const rows = await trx('questions').where({ lesson_id: lesson.id }).orderBy('id');
          pool.push(...rows.filter(validQuestion));
        }
        const distinct = pool.filter((q, i, all) => all.findIndex(x => x.prompt.trim().toLowerCase() === q.prompt.trim().toLowerCase()) === i);
        if (distinct.length < MIN_MODULE_QUESTIONS) {
          throw new Error(`${course.track_slug}/${module.title}: only ${distinct.length} valid lesson questions; need ${MIN_MODULE_QUESTIONS}. No assessment data was changed.`);
        }

        const assessment = await ensureAssessment(
          trx, course.id, module.id, 'module_test', `${module.title} — Module Test`
        );
        await trx('assessment_questions').where({ assessment_id: assessment.id }).del();
        const chosen = spreadQuestions(distinct.map(q => [q]), MIN_MODULE_QUESTIONS);
        await trx('assessment_questions').insert(chosen.map((q, index) => ({
          assessment_id: assessment.id, ...toAssessmentQuestion(q, index)
        })));
        modulePools.push(distinct);
      }

      const finalPool = spreadQuestions(modulePools, FINAL_EXAM_QUESTIONS);
      if (finalPool.length < FINAL_EXAM_QUESTIONS) {
        throw new Error(`${course.track_slug}: only ${finalPool.length} valid questions for the final exam; need ${FINAL_EXAM_QUESTIONS}. No assessment data was changed.`);
      }
      const finalExam = await ensureAssessment(
        trx, course.id, null, 'final_exam', `${course.title} — Final Exam`
      );
      await trx('assessment_questions').where({ assessment_id: finalExam.id }).del();
      await trx('assessment_questions').insert(finalPool.map((q, index) => ({
        assessment_id: finalExam.id, ...toAssessmentQuestion(q, index)
      })));
    }
  });
}

export async function down() {
  // Keep repaired assessments and all learner attempt history on rollback.
}
