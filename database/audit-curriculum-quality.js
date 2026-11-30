import { courses } from './seeds/curriculum.js';
import { expandCourse } from './seeds/expandedCurriculum.js';

const failures = [];
const all = [];
const perCourse = [];
for (const course of courses) {
  const modules = expandCourse(course);
  const lessons = modules.flatMap(module => module.lessons);
  all.push(...lessons);
  const titles = lessons.map(lesson => lesson.title.trim().toLowerCase());
  const slugs = lessons.map(lesson => lesson.slug);
  const bodies = lessons.map(lesson => lesson.content.trim());
  const questions = lessons.flatMap(lesson => (lesson.quiz || []).map(item => item.q?.trim().toLowerCase()).filter(Boolean));
  const examples = lessons.flatMap(lesson => [...lesson.content.matchAll(/```[\s\S]*?```/g)].map(match => match[0].replace(/\s+/g, ' ').trim()));
  const paragraphCounts = new Map();
  const sentenceCounts = new Map();
  for (const lesson of lessons) {
    for (const paragraph of lesson.content.split(/\n\s*\n/).map(value => value.trim())) {
      if (paragraph.length <= 100 || paragraph.includes('http') || paragraph.startsWith('```') || /^#{1,6}\s/.test(paragraph)) continue;
      const normalized = paragraph.replace(/\s+/g, ' ').toLowerCase();
      paragraphCounts.set(normalized, (paragraphCounts.get(normalized) || 0) + 1);
      for (const sentence of paragraph.split('\n').filter(line => !/^\s*(?:[-*+] |\d+\. )/.test(line)).join(' ').split(/(?<=[.!?])\s+/).map(value => value.trim()).filter(value => value.length > 65)) {
        const key = sentence.replace(/\s+/g, ' ').toLowerCase();
        sentenceCounts.set(key, (sentenceCounts.get(key) || 0) + 1);
      }
    }
  }
  const words = lessons.map(lesson => lesson.content.split(/\s+/).length);
  const metric = {
    track: course.track,
    lessons: lessons.length,
    uniqueTitles: new Set(titles).size,
    uniqueSlugs: new Set(slugs).size,
    uniqueBodies: new Set(bodies).size,
    uniqueQuizQuestions: new Set(questions).size,
    quizQuestions: questions.length,
    uniqueCodeExamples: new Set(examples).size,
    codeExamples: examples.length,
    lessonsWithCode: lessons.filter(lesson => /```/.test(lesson.content)).length,
    lessonsWithReferences: lessons.filter(lesson => /https?:\/\//.test(lesson.content)).length,
    topicSpecificDeepening: lessons.filter(lesson => /## (Semantic structure|Cascade, layout|Execution model|Component ownership|Utility architecture)/.test(lesson.content)).length,
    duplicateTeachingParagraphTypes: [...paragraphCounts.values()].filter(count => count > 1).length,
    duplicateLongSentenceTypes: [...sentenceCounts.values()].filter(count => count > 1).length,
    minimumWords: Math.min(...words),
    averageWords: Math.round(words.reduce((sum, count) => sum + count, 0) / words.length)
  };
  perCourse.push(metric);
  for (const key of ['uniqueTitles', 'uniqueSlugs', 'uniqueBodies', 'uniqueQuizQuestions', 'uniqueCodeExamples', 'lessonsWithCode', 'lessonsWithReferences', 'topicSpecificDeepening']) {
    if (metric[key] !== (key.startsWith('lessonsWith') || key === 'topicSpecificDeepening' ? metric.lessons : key === 'uniqueQuizQuestions' ? metric.quizQuestions : key === 'uniqueCodeExamples' ? metric.codeExamples : metric.lessons)) failures.push(`${course.track}: ${key} is ${metric[key]}`);
  }
  if (metric.duplicateTeachingParagraphTypes !== 0) failures.push(`${course.track}: ${metric.duplicateTeachingParagraphTypes} repeated teaching paragraphs remain`);
  if (metric.duplicateLongSentenceTypes !== 0) failures.push(`${course.track}: ${metric.duplicateLongSentenceTypes} repeated long-form sentences remain`);
  if (metric.minimumWords < 300) failures.push(`${course.track}: shortest lesson is below 300 words`);
}
const totalLessons = all.length;
const totals = {
  courses: courses.length,
  modules: perCourse.length * 5,
  lessons: totalLessons,
  uniqueTitles: new Set(all.map(lesson => lesson.title.trim().toLowerCase())).size,
  uniqueSlugs: new Set(all.map(lesson => lesson.slug)).size,
  uniqueBodies: new Set(all.map(lesson => lesson.content.trim())).size,
  lessonNotesWithCode: all.filter(lesson => /```/.test(lesson.content)).length,
  lessonNotesWithTopicDeepening: all.filter(lesson => /## (Semantic structure|Cascade, layout|Execution model|Component ownership|Utility architecture)/.test(lesson.content)).length
};
if (totals.lessons !== 400) failures.push(`Expected 400 lessons, found ${totals.lessons}`);
if (totals.modules !== 25) failures.push(`Expected 25 modules, found ${totals.modules}`);
const score = failures.length === 0 ? 100 : Math.max(0, 100 - failures.length * 5);
const report = { score, scoreType: 'automated structural uniqueness and coverage score; not a substitute for expert human review', totals, perCourse, failures };
console.log(JSON.stringify(report, null, 2));
if (failures.length) process.exit(1);
