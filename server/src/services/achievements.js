import {db} from '../config/db.js';
export async function evaluateAchievements(userId){
 const [lessons,enrollments,perfect,streak,playground]=await Promise.all([
 db('progress').where({user_id:userId,completed:true}).count({n:'id'}).first(),db('enrollments').where({user_id:userId}).count({n:'id'}).first(),db('attempts').where({user_id:userId,perfect:true}).first(),db('streak_days').where({user_id:userId}).count({n:'id'}).first(),db('snippets').where({user_id:userId}).count({n:'id'}).first()
 ]);
 const streakRows=await db('streak_days').where({user_id:userId}).orderBy('day');let run=0,longest=0,previous=null;for(const row of streakRows){const date=new Date(`${row.day}T00:00:00Z`);run=previous&&(date-previous)/86400000===1?run+1:1;longest=Math.max(longest,run);previous=date;}
 const earned=[];const defs=await db('achievements');
 for(const a of defs){let ok=false;if(a.rule_type==='lessons')ok=Number(lessons.n)>=a.threshold;if(a.rule_type==='enrollments')ok=Number(enrollments.n)>=a.threshold;if(a.rule_type==='perfect')ok=!!perfect;if(a.rule_type==='streak')ok=longest>=a.threshold;if(a.rule_type==='playground')ok=Number(playground.n)>=a.threshold;
  if(a.rule_type==='course'){const courses=await db('courses').join('tracks','courses.track_id','tracks.id').where('tracks.slug',a.track_slug).select('courses.id');for(const c of courses){const total=Number((await db('lessons').join('modules','lessons.module_id','modules.id').where('modules.course_id',c.id).count({n:'lessons.id'}).first()).n);const done=Number((await db('progress').join('lessons','progress.lesson_id','lessons.id').join('modules','lessons.module_id','modules.id').where({'progress.user_id':userId,'progress.completed':true,'modules.course_id':c.id}).count({n:'progress.id'}).first()).n);if(total>0&&total===done){ok=true;break;}}}
  if(a.rule_type==='track'){const total=await db('lessons').join('modules','lessons.module_id','modules.id').join('courses','modules.course_id','courses.id').join('tracks','courses.track_id','tracks.id').where('tracks.slug',a.track_slug).countDistinct({n:'lessons.id'}).first();const done=await db('progress').join('lessons','progress.lesson_id','lessons.id').join('modules','lessons.module_id','modules.id').join('courses','modules.course_id','courses.id').join('tracks','courses.track_id','tracks.id').where({'progress.user_id':userId,'progress.completed':true,'tracks.slug':a.track_slug}).countDistinct({n:'lessons.id'}).first();ok=Number(total.n)>0&&Number(total.n)===Number(done.n)}
  if(ok){const exists=await db('user_achievements').where({user_id:userId,achievement_id:a.id}).first();if(!exists){await db('user_achievements').insert({user_id:userId,achievement_id:a.id});earned.push({key:a.key,name:a.name,description:a.description,icon:a.icon});}}
 }
 return earned;
}
export async function recordStreak(userId){const day=new Date().toISOString().slice(0,10);await db('streak_days').insert({user_id:userId,day}).onConflict(['user_id','day']).ignore()}
