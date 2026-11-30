import { courses } from './seeds/curriculum.js';
import { expandCourse } from './seeds/expandedCurriculum.js';

const expanded = courses.map(expandCourse);
const lessons = expanded.flatMap(modules => modules.flatMap(module => module.lessons));
const wordCount = lesson => lesson.content
  .replace(/```[\s\S]*?```/g, ' ')
  .replace(/https?:\/\/\S+/g, ' ')
  .split(/\s+/)
  .filter(Boolean).length;
const words = lessons.map(wordCount);
const titleCounts = new Map();
const slugCounts = new Map();
const paragraphCounts = new Map();
for (const lesson of lessons) {
  titleCounts.set(lesson.title, (titleCounts.get(lesson.title) || 0) + 1);
  slugCounts.set(lesson.slug, (slugCounts.get(lesson.slug) || 0) + 1);
  for (const block of lesson.content.split(/\n\s*\n/)) {
    const value = block.trim();
    if (value.length < 120 || value.startsWith('```') || /^#{1,6}\s/.test(value)) continue;
    const key = value.replace(/\s+/g, ' ').toLowerCase();
    paragraphCounts.set(key, (paragraphCounts.get(key) || 0) + 1);
  }
}
const duplicateTitles = [...titleCounts].filter(([, count]) => count > 1).map(([title]) => title);
const duplicateSlugs = [...slugCounts].filter(([, count]) => count > 1).map(([slug]) => slug);
const repeatedParagraphs = [...paragraphCounts].filter(([, count]) => count > 2);
const referenceSections = lessons.filter(lesson => /^##\s+(?:Further reading|Free reference reading|References?|Sources?)\b/im.test(lesson.content));
const noCode = lessons.filter(lesson => !/```/.test(lesson.content));
const noQuiz = lessons.filter(lesson => !Array.isArray(lesson.quiz) || !lesson.quiz.length);
const totalModules = expanded.reduce((sum, modules) => sum + modules.length, 0);
const totalLessons = lessons.length;
const report = {
  generatedAt: new Date().toISOString(),
  courses: courses.length,
  modules: totalModules,
  lessons: totalLessons,
  assessments: totalModules + courses.length,
  minLessonWords: Math.min(...words),
  averageLessonWords: Math.round(words.reduce((sum, count) => sum + count, 0) / words.length),
  lessonsBelow250Words: lessons.filter((lesson, index) => words[index] < 250).length,
  lessonsWithCodeExamples: totalLessons - noCode.length,
  lessonsWithKnowledgeChecks: totalLessons - noQuiz.length,
  lessonReferenceSections: referenceSections.length,
  duplicateTitles,
  duplicateSlugs,
  paragraphTypesRepeatedMoreThanTwice: repeatedParagraphs.length,
  perCourse: courses.map((course, index) => ({
    track: course.track,
    modules: expanded[index].length,
    lessons: expanded[index].reduce((sum, module) => sum + module.lessons.length, 0)
  })),
  failures: [
    ...(courses.length !== 5 ? ['Expected five courses'] : []),
    ...(totalModules !== 25 ? ['Expected 25 modules'] : []),
    ...(totalLessons !== 400 ? ['Expected 400 lessons'] : []),
    ...(referenceSections.length ? ['Learner-facing lesson references remain'] : []),
    ...(lessons.some((lesson, index) => words[index] < 250) ? ['A lesson is below 250 words'] : []),
    ...(duplicateTitles.length ? ['Duplicate lesson titles'] : []),
    ...(duplicateSlugs.length ? ['Duplicate lesson slugs'] : []),
    ...(repeatedParagraphs.length ? ['Exact teaching paragraphs repeated more than twice'] : []),
    ...(noCode.length ? ['Lessons missing code examples'] : []),
    ...(noQuiz.length ? ['Lessons missing knowledge checks'] : [])
  ]
};
console.log(JSON.stringify(report, null, 2));
if (report.failures.length) process.exit(1);
