import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root=path.dirname(fileURLToPath(import.meta.url));
const expected={
  html:{subject:'HTML',modules:3,lessons:14},
  css:{subject:'CSS',modules:3,lessons:14},
  javascript:{subject:'JavaScript',modules:3,lessons:13},
  react:{subject:'React',modules:5,lessons:41},
  'tailwind-css':{subject:'Tailwind CSS',modules:5,lessons:47}
};
const errors=[],report=[];
for(const [slug,rule] of Object.entries(expected)){
  const file=path.join(root,'source-curriculum',slug+'.json');
  const source=JSON.parse(fs.readFileSync(file,'utf8'));
  const lessons=(source.modules||[]).flatMap(module=>module.lessons||[]);
  if(source.subject!==rule.subject)errors.push(`${slug}: subject metadata mismatch`);
  if(source.modules?.length!==rule.modules)errors.push(`${slug}: expected ${rule.modules} modules, found ${source.modules?.length}`);
  if(lessons.length!==rule.lessons)errors.push(`${slug}: expected ${rule.lessons} curated lessons, found ${lessons.length}`);
  const titles=new Set();
  for(const [index,lesson] of lessons.entries()){
    const title=String(lesson.title||'').trim();
    const notes=String(lesson.lesson_notes||lesson.content||'').trim();
    if(!title)errors.push(`${slug}: lesson ${index+1} has no learner-facing title`);
    if(!notes||notes.length<100)errors.push(`${slug}: lesson ${index+1} has missing or incomplete notes`);
    if(/\\b(?:Wikipedia|Wikibooks|Wikiversity|MediaWiki|Template:)\\b/i.test(notes))errors.push(`${slug}: source-site branding remains in lesson ${index+1}`);
    if(!(lesson.source_url||'').startsWith('https://')&&!(lesson.source_url||'').startsWith('http://'))errors.push(`${slug}: lesson ${index+1} has an invalid source URL`);
    if(!lesson.source_url||!lesson.licence||!lesson.source_title)errors.push(`${slug}: lesson ${index+1} is missing separate attribution metadata`);
    const key=title.toLowerCase();
    if(titles.has(key))errors.push(`${slug}: duplicate learner title "${title}"`);
    titles.add(key);
    if(/^\\s*(?:Wikipedia|MediaWiki|Wikibooks|Wikiversity)\\s*:/i.test(title))errors.push(`${slug}: source-site branding appears in lesson title`);
  }
  for(const [mi,module] of source.modules.entries()){
    if(!module.lessons?.length)errors.push(`${slug}: module ${mi+1} is empty`);
    const questions=module.test?.questions||[];
    if(!questions.length)errors.push(`${slug}: module ${mi+1} has no supplied test questions`);
    for(const [qi,q] of questions.entries()){
      if(!q.question?.trim()||!Array.isArray(q.options)||q.options.length<2||!q.options.includes(q.answer))
        errors.push(`${slug}: invalid module test question ${mi+1}.${qi+1}`);
    }
  }
  report.push({course:rule.subject,modules:source.modules?.length||0,lessons:lessons.length,moduleTestQuestions:source.modules.reduce((n,m)=>n+(m.test?.questions?.length||0),0)});
}
if(errors.length){console.error(errors.join('\n'));process.exit(1)}
console.log(JSON.stringify({valid:true,totalLessons:report.reduce((n,x)=>n+x.lessons,0),courses:report},null,2));
