import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root=path.dirname(fileURLToPath(import.meta.url));
const expected={
  html:{lessons:31,modules:3,tests:3},
  css:{lessons:30,modules:3,tests:3},
  javascript:{lessons:32,modules:3,tests:3},
  react:{lessons:53,modules:5,tests:5},
  'tailwind-css':{lessons:55,modules:5,tests:5}
};
const report=[];
const errors=[];
for(const [slug,counts] of Object.entries(expected)){
  const source=JSON.parse(fs.readFileSync(path.join(root,'source-curriculum',slug+'.json'),'utf8'));
  const modules=source.modules||[];
  const lessons=modules.flatMap(module=>module.lessons||[]);
  const tests=modules.filter(module=>Array.isArray(module.test?.questions)&&module.test.questions.length);
  if(source.subject?.toLowerCase().replace(/\s+/g,'-')!==slug)errors.push(`${slug}: subject metadata mismatch`);
  if(modules.length!==counts.modules)errors.push(`${slug}: expected ${counts.modules} modules, found ${modules.length}`);
  if(lessons.length!==counts.lessons)errors.push(`${slug}: expected ${counts.lessons} lessons, found ${lessons.length}`);
  if(tests.length!==counts.tests)errors.push(`${slug}: expected ${counts.tests} module tests, found ${tests.length}`);
  for(const [index,lesson] of lessons.entries()){
    if(!(lesson.lesson_notes||lesson.content||'').trim())errors.push(`${slug}: lesson ${index+1} has no notes`);
    if(['html','css','javascript'].includes(slug)&&!lesson.source_url)errors.push(`${slug}: lesson ${index+1} has no source URL`);
  }
  for(const [mi,module] of modules.entries()){
    for(const [qi,q] of (module.test?.questions||[]).entries()){
      if(!q.question?.trim()||!Array.isArray(q.options)||q.options.length<2||!q.options.includes(q.answer))errors.push(`${slug}: invalid module test question ${mi+1}.${qi+1}`);
    }
  }
  report.push({subject:source.subject,modules:modules.length,lessons:lessons.length,moduleTests:tests.length,testQuestions:tests.reduce((n,m)=>n+m.test.questions.length,0)});
}
if(errors.length){console.error(errors.join('\n'));process.exit(1)}
console.log(JSON.stringify({valid:true,totalLessons:report.reduce((n,x)=>n+x.lessons,0),courses:report},null,2));
