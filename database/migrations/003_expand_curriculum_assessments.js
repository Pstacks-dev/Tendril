import {expandCourse,moduleNames} from '../seeds/expandedCurriculum.js';
import {courses,tracks} from '../seeds/curriculum.js';

async function insertId(query) {
 const rows = await query.returning('id');
 const first = rows?.[0];
 return first && typeof first === 'object' ? first.id : first;
}

async function insertLesson(trx,moduleId,lesson,order){
 const lessonId=await insertId(trx('lessons').insert({module_id:moduleId,slug:lesson.slug,title:lesson.title,summary:lesson.summary,content:lesson.content,duration_minutes:lesson.minutes,sort_order:order,has_quiz:true}));
 for(const q of lesson.quiz||[])await trx('questions').insert({lesson_id:lessonId,prompt:q.q,options:JSON.stringify(q.o),correct_index:q.a,explanation:q.e});
}

export async function up(knex){
 if (!(await knex.schema.hasTable('assessments'))) await knex.schema.createTable('assessments',t=>{t.increments('id');t.integer('course_id').unsigned().notNullable().references('id').inTable('courses').onDelete('CASCADE');t.integer('module_id').unsigned().nullable().references('id').inTable('modules').onDelete('CASCADE');t.string('type').notNullable();t.string('title').notNullable();t.integer('pass_percentage').notNullable().defaultTo(70);t.unique(['module_id','type']);t.index(['course_id','type'])});
 if (!(await knex.schema.hasTable('assessment_questions'))) await knex.schema.createTable('assessment_questions',t=>{t.increments('id');t.integer('assessment_id').unsigned().notNullable().references('id').inTable('assessments').onDelete('CASCADE');t.text('prompt').notNullable();t.text('options').notNullable();t.integer('correct_index').notNullable();t.text('explanation').notNullable();t.integer('sort_order').notNullable()});
 if (!(await knex.schema.hasTable('assessment_attempts'))) await knex.schema.createTable('assessment_attempts',t=>{t.increments('id');t.integer('assessment_id').unsigned().notNullable().references('id').inTable('assessments').onDelete('CASCADE');t.integer('user_id').unsigned().notNullable().references('id').inTable('users').onDelete('CASCADE');t.integer('score').notNullable();t.integer('total').notNullable();t.integer('percentage').notNullable();t.boolean('passed').notNullable();t.timestamp('created_at').defaultTo(knex.fn.now());t.index(['user_id','assessment_id'])});
 await knex.transaction(async trx=>{
  for(const trackSeed of tracks){
   let track=await trx('tracks').where({slug:trackSeed.slug}).first();
   if(!track){const id=await insertId(trx('tracks').insert(trackSeed));track={id,...trackSeed}}
   const seed=courses.find(c=>c.track===trackSeed.slug);if(!seed)continue;
   let course=await trx('courses').where({slug:seed.slug}).first();
   if(!course){const id=await insertId(trx('courses').insert({track_id:track.id,slug:seed.slug,title:seed.title,description:seed.description,level:seed.level,duration_minutes:seed.minutes,sort_order:courses.indexOf(seed)}));course={id,...seed}}
   const expanded=expandCourse(seed);const existing=await trx('modules').where({course_id:course.id}).orderBy('sort_order');
   if(existing.length!==0&&existing.length!==3&&existing.length!==5)throw new Error(`${seed.track} has an unexpected ${existing.length}-module structure`);
   for(let mi=0;mi<expanded.length;mi++){
    let module=existing.length===3&&[0,2,4].includes(mi)?existing[[0,2,4].indexOf(mi)]:existing.length===5?existing[mi]:null;
    if(!module){const id=await insertId(trx('modules').insert({course_id:course.id,title:expanded[mi].title,description:expanded[mi].description,sort_order:mi}));module={id}}
    await trx('modules').where({id:module.id}).update({course_id:course.id,title:expanded[mi].title,description:expanded[mi].description,sort_order:mi});
    for(let li=0;li<expanded[mi].lessons.length;li++){
     const lesson=expanded[mi].lessons[li];const found=await trx('lessons').where({module_id:module.id,slug:lesson.slug}).first();
     if(found)await trx('lessons').where({id:found.id}).update({title:lesson.title,summary:lesson.summary,content:lesson.content,duration_minutes:lesson.minutes,sort_order:li,has_quiz:true});
     else await insertLesson(trx,module.id,lesson,li);
    }
   }
   const ordered=await trx('modules').where({course_id:course.id}).orderBy('sort_order');
   if(ordered.length!==5)throw new Error(`${seed.track} did not receive five modules`);
   for(const module of ordered){
    const lessons=await trx('lessons').where({module_id:module.id}).orderBy('sort_order');
    if(lessons.length<15)throw new Error(`${seed.track}/${module.title} has only ${lessons.length} lessons`);
    const assessmentId=await insertId(trx('assessments').insert({course_id:course.id,module_id:module.id,type:'module_test',title:`${module.title} · Final Test`,pass_percentage:70}));
    for(let i=0;i<10;i++){const q=await trx('questions').where({lesson_id:lessons[i].id}).orderBy('id').first();if(!q)throw new Error(`Missing quiz question for ${seed.track}/${lessons[i].title}`);await trx('assessment_questions').insert({assessment_id:assessmentId,prompt:q.prompt,options:q.options,correct_index:q.correct_index,explanation:q.explanation,sort_order:i})}
   }
   const examId=await insertId(trx('assessments').insert({course_id:course.id,module_id:null,type:'final_exam',title:`${seed.title} · Final Exam`,pass_percentage:70}));let examOrder=0;
   for(const module of ordered){const lessons=await trx('lessons').where({module_id:module.id}).orderBy('sort_order');for(let i=0;i<6;i++){const q=await trx('questions').where({lesson_id:lessons[i+9].id}).orderBy('id').first();await trx('assessment_questions').insert({assessment_id:examId,prompt:q.prompt,options:q.options,correct_index:q.correct_index,explanation:q.explanation,sort_order:examOrder++})}}
   const duration=await trx('lessons').join('modules','lessons.module_id','modules.id').where('modules.course_id',course.id).sum({minutes:'lessons.duration_minutes'}).first();
   await trx('courses').where({id:course.id}).update({track_id:track.id,title:seed.title,description:seed.description,level:seed.level,duration_minutes:Number(duration.minutes||0)});
  }
 });
}
export async function down(){/* Non-destructive: preserve learner progress and assessment attempts. */}
