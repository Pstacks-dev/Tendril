import {db} from '../server/src/config/db.js';
import {tracks,courses,achievements} from './seeds/curriculum.js';
import {expandCourse} from './seeds/expandedCurriculum.js';
import {extras} from './seeds/extraQuestions.js';
try {
 // This is an initial-install seed. Do not run against a database containing learner activity.
 await db('assessment_attempts').del();
 await db('assessment_questions').del();
 await db('assessments').del();
 await db('user_achievements').del();await db('attempts').del();await db('questions').del();await db('progress').del();await db('enrollments').del();await db('lessons').del();await db('modules').del();await db('courses').del();await db('tracks').del();await db('achievements').del();
 for(const t of tracks) await db('tracks').insert(t);
 let totalLessons=0,totalQuestions=0,totalAssessments=0;
 for(const c of courses){
  const track=await db('tracks').where({slug:c.track}).first();
  const expanded=expandCourse(c);
  const totalMinutes=expanded.reduce((sum,m)=>sum+m.lessons.reduce((n,l)=>n+l.minutes,0),0);
  const [courseId]=await db('courses').insert({track_id:track.id,slug:c.slug,title:c.title,description:c.description,level:c.level,duration_minutes:totalMinutes,sort_order:courses.indexOf(c)});
  const questionPools=[];
  for(let mi=0;mi<expanded.length;mi++){
   const mod=expanded[mi];const [moduleId]=await db('modules').insert({course_id:courseId,title:mod.title,description:mod.description,sort_order:mi});
   const moduleQuestions=[];
   for(let li=0;li<mod.lessons.length;li++){
    const l=mod.lessons[li];const [lessonId]=await db('lessons').insert({module_id:moduleId,slug:l.slug,title:l.title,summary:l.summary,duration_minutes:l.minutes,content:l.content,sort_order:li,has_quiz:true});totalLessons++;
    const lessonQs=[...l.quiz,...(extras[l.slug]?[extras[l.slug]]:[])];
    for(const q of lessonQs){const [questionId]=await db('questions').insert({lesson_id:lessonId,prompt:q.q,options:JSON.stringify(q.o),correct_index:q.a,explanation:q.e});moduleQuestions.push({id:questionId,...q});totalQuestions++;}
   }
   questionPools.push(moduleQuestions);
   const [assessmentId]=await db('assessments').insert({course_id:courseId,module_id:moduleId,type:'module_test',title:`${mod.title} · Final Test`,pass_percentage:70});totalAssessments++;
   for(let i=0;i<10;i++){const q=moduleQuestions[i];await db('assessment_questions').insert({assessment_id:assessmentId,prompt:q.q,options:JSON.stringify(q.o),correct_index:q.a,explanation:q.e,sort_order:i});}
  }
  const [examId]=await db('assessments').insert({course_id:courseId,module_id:null,type:'final_exam',title:`${c.title} · Final Exam`,pass_percentage:70});totalAssessments++;
  let order=0;
  for(const pool of questionPools){for(let i=0;i<6;i++){const q=pool[18+i];await db('assessment_questions').insert({assessment_id:examId,prompt:q.q,options:JSON.stringify(q.o),correct_index:q.a,explanation:q.e,sort_order:order++});}}
 }
 for(const [key,name,description,rule_type,threshold,track_slug] of achievements) await db('achievements').insert({key,name,description,icon:key,rule_type,threshold,track_slug:track_slug||null});
 console.log(`Seeded ${tracks.length} tracks, ${courses.length} courses, 15 modules, ${totalLessons} lessons, ${totalQuestions} lesson questions, ${totalAssessments} assessments and ${achievements.length} achievements.`);
} catch(e){console.error(e);process.exitCode=1} finally{await db.destroy()}
