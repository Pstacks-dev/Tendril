import {tracks,courses} from './seeds/curriculum.js';
import {expandCourse} from './seeds/expandedCurriculum.js';
const errors=[];const expanded=courses.map(expandCourse);
if(courses.length!==5)errors.push(`Expected 5 courses, found ${courses.length}`);
for(let ci=0;ci<courses.length;ci++){
 const course=courses[ci],modules=expanded[ci];
 if(modules.length!==5)errors.push(`${course.slug}: expected 5 modules`);
 if(modules.reduce((n,m)=>n+m.lessons.length,0)<75)errors.push(`${course.slug}: fewer than 75 lessons`);
 for(const module of modules){
  if(module.lessons.length<15)errors.push(`${course.slug}/${module.title}: fewer than 15 lessons`);
  const slugs=module.lessons.map(l=>l.slug);if(new Set(slugs).size!==slugs.length)errors.push(`${course.slug}/${module.title}: duplicate lesson slugs`);
  for(const lesson of module.lessons){if(!lesson.content||lesson.content.length<120)errors.push(`${course.slug}/${lesson.slug}: lesson content is too short`);if(!lesson.quiz?.length)errors.push(`${course.slug}/${lesson.slug}: missing knowledge check`);if(!lesson.slug||!lesson.title)errors.push(`${course.slug}: lesson missing identity`)}
 }
}
if(tracks.length!==5)errors.push(`Expected 5 tracks, found ${tracks.length}`);
const totalModules=expanded.reduce((n,c)=>n+c.length,0);const totalLessons=expanded.reduce((n,c)=>n+c.reduce((x,m)=>x+m.lessons.length,0),0);if(totalModules!==25)errors.push(`Expected 25 modules, found ${totalModules}`);if(totalLessons<375)errors.push(`Expected at least 375 lessons, found ${totalLessons}`);if(errors.length){console.error(errors.join('\n'));process.exit(1)}
console.log(JSON.stringify({tracks:tracks.length,courses:courses.length,modules:expanded.reduce((n,c)=>n+c.length,0),lessons:expanded.reduce((n,c)=>n+c.reduce((x,m)=>x+m.lessons.length,0),0),assessments:expanded.reduce((n,c)=>n+c.length+1,0),perCourse:expanded.map((mods,i)=>({course:courses[i].slug,modules:mods.map(m=>({name:m.title,lessons:m.lessons.length}))}))},null,2));
