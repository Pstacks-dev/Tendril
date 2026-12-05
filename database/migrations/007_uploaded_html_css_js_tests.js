import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../source-curriculum');
const tracks=['html','css','javascript'];

export async function up(knex){
  await knex.transaction(async trx=>{
    for(const slug of tracks){
      const source=JSON.parse(fs.readFileSync(path.join(root,`${slug}.json`),'utf8'));
      const track=await trx('tracks').where({slug}).first();
      if(!track)throw new Error(`Missing ${slug} track.`);
      const course=await trx('courses').where({track_id:track.id}).orderBy('sort_order').first();
      if(!course)throw new Error(`Missing ${slug} course.`);

      for(const [index,moduleSource] of source.modules.entries()){
        const module=await trx('modules').where({course_id:course.id,sort_order:index,is_active:true}).first();
        if(!module)throw new Error(`Missing active uploaded module ${slug} #${index+1}.`);
        const questions=moduleSource.test?.questions||[];
        if(!questions.length)continue;
        const existing=await trx('assessments').where({module_id:module.id,type:'module_test',is_active:true}).first();
        if(existing)continue;

        const [inserted]=await trx('assessments').insert({
          course_id:course.id,module_id:module.id,type:'module_test',
          title:`${moduleSource.title} — Module Test`,pass_percentage:70,is_active:true
        }).returning('id');
        const assessmentId=typeof inserted==='object'?inserted.id:inserted;
        await trx('assessment_questions').insert(questions.map((q,qi)=>({
          assessment_id:assessmentId,
          prompt:q.question.trim(),
          options:JSON.stringify(q.options),
          correct_index:q.options.indexOf(q.answer),
          explanation:'',
          sort_order:qi
        })));
      }
    }
  });
}

export async function down(){
  // Preserve attempts and imported assessment history; rollback is intentionally non-destructive.
}
