import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root=path.dirname(fileURLToPath(import.meta.url));
const expected={html:31,css:30,javascript:32};
const report=[];
const errors=[];
for(const [slug,expectedLessons] of Object.entries(expected)){
  const file=path.join(root,'source-curriculum',slug+'.json');
  const source=JSON.parse(fs.readFileSync(file,'utf8'));
  const lessons=(source.modules||[]).flatMap(module=>module.lessons||[]);
  if(source.subject?.toLowerCase()!==slug)errors.push(`${slug}: subject metadata mismatch`);
  if(source.modules?.length!==3)errors.push(`${slug}: expected 3 modules`);
  if(lessons.length!==expectedLessons)errors.push(`${slug}: expected ${expectedLessons} lessons, found ${lessons.length}`);
  for(const [index,lesson] of lessons.entries()){
    if(!(lesson.lesson_notes||lesson.content||'').trim())errors.push(`${slug}: lesson ${index+1} has no notes`);
    if(!lesson.source_url)errors.push(`${slug}: lesson ${index+1} has no source URL`);
  }
  report.push({subject:source.subject,modules:source.modules.length,lessons:lessons.length,notes:lessons.filter(l=>(l.lesson_notes||l.content||'').trim()).length});
}
if(errors.length){console.error(errors.join('\n'));process.exit(1)}
console.log(JSON.stringify({valid:true,totalLessons:report.reduce((n,x)=>n+x.lessons,0),courses:report},null,2));
