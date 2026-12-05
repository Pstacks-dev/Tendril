import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../source-curriculum');
const sources=[
  {slug:'react',file:'react.json'},
  {slug:'tailwind',file:'tailwind-css.json'}
];

function normalizeNotes(input){
  return String(input||'').replace(/\r\n?/g,'\n').split('\n').map(line=>{
    const heading=line.match(/^\s*(={1,6})\s*(.*?)\s*\1\s*$/);
    if(heading)return `${heading[1].length>=3?'###':'##'} ${heading[2].trim()}`;
    const bullet=line.match(/^\s*\*\s+(.*)$/);
    if(bullet)return `- ${bullet[1]}`;
    return line;
  }).join('\n').trim();
}

function validateSource(source,slug){
  if(!Array.isArray(source.modules)||source.modules.length!==5)throw new Error(`${slug}: expected five uploaded modules.`);
  let lessons=0;
  for(const [mi,module] of source.modules.entries()){
    if(!Array.isArray(module.lessons)||!module.lessons.length)throw new Error(`${slug}: module ${mi+1} has no lessons.`);
    if(!Array.isArray(module.test?.questions)||!module.test.questions.length)throw new Error(`${slug}: module ${mi+1} has no supplied test questions.`);
    for(const [li,lesson] of module.lessons.entries()){
      if(!(lesson.lesson_notes||lesson.content||'').trim())throw new Error(`${slug}: empty notes in module ${mi+1}, lesson ${li+1}.`);
      lessons++;
    }
    for(const [qi,q] of module.test.questions.entries()){
      if(!q.question?.trim()||!Array.isArray(q.options)||q.options.length<2||!q.options.includes(q.answer))throw new Error(`${slug}: invalid test question ${mi+1}.${qi+1}.`);
    }
  }
  return lessons;
}

export async function up(knex){
  const parsed=sources.map(({slug,file})=>{
    const source=JSON.parse(fs.readFileSync(path.join(root,file),'utf8'));
    return {slug,source,lessonCount:validateSource(source,slug)};
  });

  await knex.transaction(async trx=>{
    for(const {slug,source,lessonCount} of parsed){
      const track=await trx('tracks').where({slug}).first();
      if(!track)throw new Error(`Missing ${slug} track; refusing to create a duplicate track.`);
      const course=await trx('courses').where({track_id:track.id}).orderBy('sort_order').first();
      if(!course)throw new Error(`Missing ${slug} course; refusing to create a duplicate course.`);

      const oldModules=await trx('modules').where({course_id:course.id}).select('id');
      const oldIds=oldModules.map(row=>row.id);
      if(oldIds.length){
        await trx('lessons').whereIn('module_id',oldIds).update({is_active:false});
        await trx('modules').whereIn('id',oldIds).update({is_active:false});
      }
      await trx('assessments').where({course_id:course.id}).update({is_active:false});

      let totalMinutes=0;
      for(const [mi,moduleSource] of source.modules.entries()){
        const [insertedModule]=await trx('modules').insert({
          course_id:course.id,
          title:moduleSource.title,
          description:(moduleSource.topics||[]).join(' · '),
          sort_order:mi,
          is_active:true
        }).returning('id');
        const moduleId=typeof insertedModule==='object'?insertedModule.id:insertedModule;

        for(const [li,lesson] of moduleSource.lessons.entries()){
          const content=normalizeNotes(lesson.lesson_notes||lesson.content);
          const duration=Math.max(4,Math.min(30,Math.ceil(content.length/1000)));
          totalMinutes+=duration;
          await trx('lessons').insert({
            module_id:moduleId,
            slug:`${slug}-uploaded-${mi+1}-${li+1}`,
            title:String(lesson.title||lesson.topic||`Lesson ${li+1}`).slice(0,250),
            summary:String(lesson.topic||lesson.title||source.subject).slice(0,500),
            duration_minutes:duration,
            content,
            sort_order:li,
            has_quiz:false,
            is_active:true,
            source_url:lesson.source_url||null,
            source_license:lesson.licence||null,
            source_title:lesson.title||null
          });
        }

        const testQuestions=moduleSource.test.questions;
        const [insertedAssessment]=await trx('assessments').insert({
          course_id:course.id,
          module_id:moduleId,
          type:'module_test',
          title:`${moduleSource.title} — Module Test`,
          pass_percentage:70,
          is_active:true
        }).returning('id');
        const assessmentId=typeof insertedAssessment==='object'?insertedAssessment.id:insertedAssessment;
        await trx('assessment_questions').insert(testQuestions.map((q,qi)=>({
          assessment_id:assessmentId,
          prompt:q.question.trim(),
          options:JSON.stringify(q.options),
          correct_index:q.options.indexOf(q.answer),
          explanation:'',
          sort_order:qi
        })));
      }

      await trx('courses').where({id:course.id}).update({
        title:source.course_title||source.subject,
        description:`Learn ${source.subject} through the uploaded five-module curriculum.`,
        duration_minutes:totalMinutes
      });
      console.log(`Activated uploaded ${source.subject}: 5 modules, ${lessonCount} lessons, 5 module tests.`);
    }
  });
}

export async function down(){
  // Intentionally non-destructive: previous course history and learner progress remain in the database.
}
