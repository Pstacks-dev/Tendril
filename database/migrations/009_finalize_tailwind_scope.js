import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../source-curriculum');
const sources=[
  {track:'html',file:'html.json',modules:3,lessons:14},
  {track:'css',file:'css.json',modules:3,lessons:14},
  {track:'javascript',file:'javascript.json',modules:3,lessons:13},
  {track:'react',file:'react.json',modules:5,lessons:41},
  {track:'tailwind',file:'tailwind-css.json',modules:5,lessons:42}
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

export async function up(knex){
  const parsed=sources.map(definition=>{
    const source=JSON.parse(fs.readFileSync(path.join(root,definition.file),'utf8'));
    if(source.modules?.length!==definition.modules)throw new Error(`${definition.track}: unexpected module count.`);
    const lessons=source.modules.flatMap(module=>module.lessons||[]);
    if(lessons.length!==definition.lessons)throw new Error(`${definition.track}: expected ${definition.lessons} curated lessons, found ${lessons.length}.`);
    const urls=lessons.map(lesson=>lesson.source_url);
    if(urls.some(url=>!url)||new Set(urls).size!==urls.length)throw new Error(`${definition.track}: source URLs are missing or duplicated.`);
    return {...definition,source};
  });

  await knex.transaction(async trx=>{
    for(const {track,source} of parsed){
      const trackRow=await trx('tracks').where({slug:track}).first();
      if(!trackRow)throw new Error(`Missing ${track} track; refusing to create a parallel course.`);
      const course=await trx('courses').where({track_id:trackRow.id}).orderBy('sort_order').first();
      if(!course)throw new Error(`Missing ${track} course.`);
      const modules=await trx('modules').where({course_id:course.id,is_active:true}).orderBy('sort_order');
      if(modules.length!==source.modules.length)throw new Error(`${track}: module identities do not match uploaded source.`);

      let totalMinutes=0;
      for(const [moduleIndex,moduleSource] of source.modules.entries()){
        const module=modules[moduleIndex];
        const rows=await trx('lessons').where({module_id:module.id}).select('*');
        const keepIds=[];
        for(const [lessonIndex,lesson] of moduleSource.lessons.entries()){
          const matches=rows.filter(row=>row.source_url===lesson.source_url);
          if(matches.length!==1)throw new Error(`${track}: expected one existing lesson identity for ${lesson.title}; found ${matches.length}. No progress rows were deleted.`);
          const existing=matches[0];
          const content=normalizeNotes(lesson.lesson_notes||lesson.content);
          if(!content||content.length<100)throw new Error(`${track}: incomplete notes for ${lesson.title}.`);
          const minutes=Math.max(4,Math.min(30,Math.ceil(content.length/1000)));
          totalMinutes+=minutes;
          await trx('lessons').where({id:existing.id}).update({
            title:String(lesson.title).slice(0,250),
            summary:String(lesson.title).slice(0,500),
            duration_minutes:minutes,
            content,
            sort_order:lessonIndex,
            is_active:true,
            source_url:lesson.source_url,
            source_license:lesson.licence,
            source_title:lesson.source_title
          });
          keepIds.push(existing.id);
        }
        await trx('modules').where({id:module.id}).update({
          title:moduleSource.title,
          description:(moduleSource.topics||[]).join(' · '),
          sort_order:moduleIndex,
          is_active:true
        });
        if(keepIds.length)await trx('lessons').where({module_id:module.id}).whereNotIn('id',keepIds).update({is_active:false});
      }
      await trx('courses').where({id:course.id}).update({
        title:source.course_title||source.subject,
        description:`Learn ${source.subject} through the refined uploaded curriculum.`,
        duration_minutes:totalMinutes
      });
      console.log(`Re-refined ${source.subject}: ${source.modules.length} modules, existing lesson IDs retained.`);
    }
  });
}

export async function down(){
  // Intentionally non-destructive: inactive lesson rows and learner progress remain available.
}
