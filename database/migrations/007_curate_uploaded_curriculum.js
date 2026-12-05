import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../source-curriculum');
const sources=[
  {track:'html',file:'html.json',modules:3,lessons:14},
  {track:'css',file:'css.json',modules:3,lessons:14},
  {track:'javascript',file:'javascript.json',modules:3,lessons:13},
  {track:'react',file:'react.json',modules:5,lessons:41},
  {track:'tailwind',file:'tailwind-css.json',modules:5,lessons:47}
];

function normalizeNotes(input){
  return String(input||'').replace(/\r\n?/g,'\n').split('\n').map(line=>{
    const heading=line.match(/^\s*(={1,6})\s*(.*?)\s*\1\s*$/);
    if(heading)return `${heading[1].length>=3?'###':'##'} ${heading[2].trim()}`;
    const bullet=line.match(/^\s*\*\s+(.*)$/);
    if(bullet)return `- ${bullet[1]}`;
    return line;
  }).join('\n').replace(/\n{3,}/g,'\n\n').trim();
}

function validate(source,definition){
  if(!Array.isArray(source.modules)||source.modules.length!==definition.modules)
    throw new Error(`${definition.track}: expected ${definition.modules} modules.`);
  const lessons=source.modules.flatMap(module=>module.lessons||[]);
  if(lessons.length!==definition.lessons)
    throw new Error(`${definition.track}: expected ${definition.lessons} curated lessons, found ${lessons.length}.`);
  const titles=new Set();
  for(const lesson of lessons){
    const title=String(lesson.title||'').trim();
    const content=normalizeNotes(lesson.lesson_notes||lesson.content);
    if(!title||!content||content.length<100)throw new Error(`${definition.track}: incomplete lesson record.`);
    if(!lesson.source_url||!lesson.licence||!lesson.source_title)
      throw new Error(`${definition.track}: source attribution is incomplete for ${title}.`);
    const key=title.toLowerCase();
    if(titles.has(key))throw new Error(`${definition.track}: duplicate lesson title ${title}.`);
    titles.add(key);
  }
  for(const module of source.modules){
    if(!Array.isArray(module.lessons)||!module.lessons.length)
      throw new Error(`${definition.track}: empty module ${module.title}.`);
  }
  return lessons.length;
}

async function mergeProgress(trx,duplicateIds,targetId){
  if(!duplicateIds.length)return;
  const rows=await trx('progress').whereIn('lesson_id',duplicateIds).select('user_id','completed','completed_at');
  for(const row of rows){
    const existing=await trx('progress').where({user_id:row.user_id,lesson_id:targetId}).first();
    const oldTime=row.completed_at?new Date(row.completed_at).getTime():0;
    const currentTime=existing?.completed_at?new Date(existing.completed_at).getTime():0;
    const completed=!!(row.completed||existing?.completed);
    const completedAt=oldTime>currentTime?row.completed_at:(existing?.completed_at||row.completed_at||null);
    if(existing){
      await trx('progress').where({id:existing.id}).update({completed,completed_at:completedAt});
    }else{
      await trx('progress').insert({user_id:row.user_id,lesson_id:targetId,completed,completed_at:completedAt});
    }
  }
}

export async function up(knex){
  const parsed=sources.map(definition=>{
    const source=JSON.parse(fs.readFileSync(path.join(root,definition.file),'utf8'));
    return {...definition,source,lessonCount:validate(source,definition)};
  });

  await knex.transaction(async trx=>{
    for(const {track,source,lessonCount} of parsed){
      const trackRow=await trx('tracks').where({slug:track}).first();
      if(!trackRow)throw new Error(`Missing ${track} track; refusing to create a parallel course.`);
      const course=await trx('courses').where({track_id:trackRow.id}).orderBy('sort_order').first();
      if(!course)throw new Error(`Missing ${track} course.`);
      const modules=await trx('modules').where({course_id:course.id,is_active:true}).orderBy('sort_order');
      if(modules.length!==source.modules.length)
        throw new Error(`${track}: active module count changed (${modules.length}); refusing a destructive replacement.`);

      let totalMinutes=0;
      for(const [mi,moduleSource] of source.modules.entries()){
        const module=modules[mi];
        await trx('modules').where({id:module.id}).update({
          title:moduleSource.title,
          description:(moduleSource.topics||[]).join(' · '),
          sort_order:mi,
          is_active:true
        });

        const existing=await trx('lessons').where({module_id:module.id}).select('*');
        const keepIds=[];
        for(const [li,lesson] of moduleSource.lessons.entries()){
          const sourceUrl=lesson.source_url;
          const match=existing.find(row=>row.source_url===sourceUrl);
          if(!match)throw new Error(`${track}: no existing lesson row matches source URL for ${lesson.title}; refusing to create a new progress identity.`);
          const topic=String(lesson.topic||lesson.title||'').trim();
          const duplicates=existing.filter(row=>row.id!==match.id&&String(row.summary||'').trim()===topic);
          await mergeProgress(trx,duplicates.map(row=>row.id),match.id);

          const content=normalizeNotes(lesson.lesson_notes||lesson.content);
          const minutes=Math.max(4,Math.min(30,Math.ceil(content.length/1000)));
          totalMinutes+=minutes;
          await trx('lessons').where({id:match.id}).update({
            title:String(lesson.title).slice(0,250),
            summary:String(lesson.title||topic).slice(0,500),
            duration_minutes:minutes,
            content,
            sort_order:li,
            is_active:true,
            source_url:lesson.source_url,
            source_license:lesson.licence,
            source_title:lesson.source_title
          });
          keepIds.push(match.id);
        }
        await trx('lessons').where({module_id:module.id}).whereNotIn('id',keepIds).update({is_active:false});
      }

      await trx('courses').where({id:course.id}).update({
        title:source.course_title||source.subject,
        description:`Learn ${source.subject} through the curated uploaded curriculum.`,
        duration_minutes:totalMinutes
      });
      console.log(`Curated ${source.subject}: ${source.modules.length} modules, ${lessonCount} lessons. Existing lesson IDs and progress retained.`);
    }
  });
}

export async function down(){
  // Deliberately non-destructive: the prior curriculum and progress history are retained as inactive rows.
}
