import {beforeAll,afterAll,beforeEach,describe,it,expect} from 'vitest';
import request from 'supertest';
process.env.NODE_ENV='test';process.env.PORT='3101';process.env.SESSION_SECRET='trendril-test-session-secret-at-least-32-chars';process.env.DATABASE_CLIENT='sqlite3';process.env.SQLITE_FILE='./database/test.sqlite';process.env.UPLOAD_DIR='./uploads/test';process.env.APP_ORIGIN='http://localhost:3101';
let app,db,agent,course,lesson;
beforeAll(async()=>{({default:app}=await import('../src/index.js'));({db}=await import('../src/config/db.js'));await db.migrate.latest({directory:'./database/migrations'});const {tracks,courses,achievements}=await import('../../database/seeds/curriculum.js');const {extras}=await import('../../database/seeds/extraQuestions.js');for(const t of tracks)await db('tracks').insert(t).onConflict('slug').ignore();for(const c of courses){const t=await db('tracks').where({slug:c.track}).first();let cr=await db('courses').where({slug:c.slug}).first();if(!cr){const [id]=await db('courses').insert({track_id:t.id,slug:c.slug,title:c.title,description:c.description,level:c.level,duration_minutes:c.minutes});cr={id}}for(let mi=0;mi<c.modules.length;mi++){let m=await db('modules').where({course_id:cr.id,title:c.modules[mi].title}).first();if(!m){const [mid]=await db('modules').insert({course_id:cr.id,title:c.modules[mi].title,sort_order:mi});m={id:mid}}for(let li=0;li<c.modules[mi].lessons.length;li++){const l=c.modules[mi].lessons[li];let row=await db('lessons').where({module_id:m.id,slug:l.slug}).first();if(!row){const [lid]=await db('lessons').insert({module_id:m.id,slug:l.slug,title:l.title,summary:l.summary,content:l.content,duration_minutes:l.minutes,sort_order:li});row={id:lid}}for(const q of [...l.quiz,...(extras[l.slug]?[extras[l.slug]]:[])])if(!(await db('questions').where({lesson_id:row.id,prompt:q.q}).first()))await db('questions').insert({lesson_id:row.id,prompt:q.q,options:JSON.stringify(q.o),correct_index:q.a,explanation:q.e});}}}for(const [key,name,description,rule_type,threshold,track_slug] of achievements)await db('achievements').insert({key,name,description,icon:key,rule_type,threshold,track_slug:track_slug||null}).onConflict('key').ignore();course=await db('courses').where({slug:'html-complete-path'}).first();lesson=await db('lessons').join('modules','lessons.module_id','modules.id').where({'modules.course_id':course.id,'modules.is_active':true,'lessons.is_active':true}).select('lessons.*').first();agent=request.agent(app);});
afterAll(async()=>{await db.destroy()});
beforeEach(async()=>{agent=request.agent(app);const csrf=await agent.get('/api/v1/csrf');agent.csrf=csrf.body.csrfToken;});
const post=async(path,body)=>{const res=await agent.post(`/api/v1${path}`).set('CSRF-Token',agent.csrf).send(body);if(path==='/auth/signup'||path==='/auth/login'){const fresh=await agent.get('/api/v1/csrf');agent.csrf=fresh.body.csrfToken;}return res};
describe('Trendril API',()=>{
 it('creates an account and authenticates with a session',async()=>{const res=await post('/auth/signup',{name:'Test Learner',email:`learner-${Date.now()}@example.com`,password:'a-long-test-password'});expect(res.status).toBe(201);expect(res.body.user.name).toBe('Test Learner');const me=await agent.get('/api/v1/auth/me');expect(me.status).toBe(200);});
 it('lists seeded tracks and course curriculum',async()=>{const res=await agent.get('/api/v1/courses');expect(res.status).toBe(200);expect(res.body.courses.length).toBe(5);const detail=await agent.get('/api/v1/courses/html-complete-path');expect(detail.body.modules[0].lessons.length).toBeGreaterThan(0);});
 it('enrolls, records lesson progress and evaluates achievements',async()=>{const id=Date.now();await post('/auth/signup',{name:'Progress Learner',email:`progress-${id}@example.com`,password:'a-long-test-password'});const enrolled=await post(`/courses/${course.id}/enroll`,{});expect(enrolled.body.enrolled).toBe(true);const complete=await post(`/lessons/${lesson.id}/complete`,{});expect(complete.body.completed).toBe(true);expect(complete.body.earned.some(x=>x.key==='first_lesson')).toBe(true);});
 it('keeps source metadata private and does not invent quiz questions',async()=>{await post('/auth/signup',{name:'Quiz Learner',email:`quiz-${Date.now()}@example.com`,password:'a-long-test-password'});await post(`/courses/${course.id}/enroll`,{});const q=await agent.get(`/api/v1/lessons/${lesson.id}`);expect(q.status).toBe(200);expect(q.body.lesson).not.toHaveProperty('source_url');expect(q.body.lesson).not.toHaveProperty('source_license');expect(q.body.lesson).not.toHaveProperty('source_title');expect(q.body.questions).toEqual([]);const result=await post(`/lessons/${lesson.id}/quiz`,{answers:{}});expect(result.status).toBe(404);});
 it('loads and submits a repaired module assessment',async()=>{
  await post('/auth/signup',{name:'Assessment Learner',email:`assessment-${Date.now()}@example.com`,password:'a-long-test-password'});
  await post(`/courses/${course.id}/enroll`,{});
  const assessment=await db('assessments').where({course_id:course.id,type:'module_test',is_active:true}).first();
  expect(assessment).toBeTruthy();
  const questions=await db('assessment_questions').where({assessment_id:assessment.id}).orderBy('sort_order');
  expect(questions).toHaveLength(5);
  for(const q of questions){
    const options=JSON.parse(q.options);
    expect(q.prompt.length).toBeGreaterThan(17);
    expect(options).toHaveLength(4);
    expect(q.correct_index).toBeGreaterThanOrEqual(0);
    expect(q.correct_index).toBeLessThan(4);
    expect(q.prompt).not.toMatch(/wikitext|which term is best described|which of the following best describes/i);
  }
  const loaded=await agent.get(`/api/v1/assessments/${assessment.id}`);
  expect(loaded.status).toBe(200);
  expect(loaded.body.questions).toHaveLength(5);
  const answers=Object.fromEntries(questions.map(q=>[q.id,q.correct_index]));
  const submitted=await post(`/assessments/${assessment.id}/submit`,{answers});
  expect(submitted.status,JSON.stringify(submitted.body)).toBe(200);
  expect(submitted.body.attemptId).toBeTruthy();
  expect(submitted.body.passed).toBe(true);
  const allCourses=await db('courses').select('id');
  for(const item of allCourses){
    const moduleTests=await db('assessments').where({course_id:item.id,type:'module_test',is_active:true});
    expect(moduleTests.length).toBeGreaterThan(0);
    for(const test of moduleTests){
      const count=await db('assessment_questions').where({assessment_id:test.id}).count({n:'id'}).first();
      expect(Number(count.n)).toBe(5);
    }
    const finalExam=await db('assessments').where({course_id:item.id,type:'final_exam',is_active:true}).first();
    expect(finalExam).toBeTruthy();
    const finalCount=await db('assessment_questions').where({assessment_id:finalExam.id}).count({n:'id'}).first();
    expect(Number(finalCount.n)).toBe(20);
  }
 });
 it('validates and processes an avatar upload',async()=>{await post('/auth/signup',{name:'Avatar Learner',email:`avatar-${Date.now()}@example.com`,password:'a-long-test-password'});const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/p7sAAAAASUVORK5CYII=','base64');const res=await agent.post('/api/v1/account/avatar').set('CSRF-Token',agent.csrf).attach('avatar',png,{filename:'avatar.png',contentType:'image/png'});expect(res.status).toBe(200);expect(res.body.avatarUrl).toContain('/uploads/avatar-');});
 it('requires a session for protected endpoints',async()=>{const anon=request.agent(app);const res=await anon.get('/api/v1/profile');expect(res.status).toBe(401)});

 it('checks health, tracks, course filters and missing-course handling',async()=>{
  const health=await agent.get('/health');expect(health.status).toBe(200);expect(health.body.status).toBe('ok');expect(health.body.database).toBe('connected');
  const tracks=await agent.get('/api/v1/tracks');expect(tracks.status).toBe(200);expect(Array.isArray(tracks.body.tracks)).toBe(true);
  const filtered=await agent.get('/api/v1/courses?track=web-development&q=HTML');expect(filtered.status).toBe(200);expect(Array.isArray(filtered.body.courses)).toBe(true);
  const missing=await agent.get('/api/v1/courses/not-a-real-course');expect(missing.status).toBe(404);
 });
 it('covers dashboard, profile, achievements and playground endpoints',async()=>{
  await post('/auth/signup',{name:'Dashboard Learner',email:`dashboard-${Date.now()}@example.com`,password:'a-long-test-password'});
  const dashboard=await agent.get('/api/v1/dashboard');expect(dashboard.status).toBe(200);expect(dashboard.body).toHaveProperty('courses');
  const profile=await agent.get('/api/v1/profile');expect(profile.status).toBe(200);expect(profile.body.user.name).toBe('Dashboard Learner');
  const achievements=await agent.get('/api/v1/achievements');expect(achievements.status).toBe(200);expect(Array.isArray(achievements.body.achievements)).toBe(true);
  const run=await post('/playground/run',{title:'API test snippet',html:'<h1>Test</h1>',css:'',javascript:'',react:'',tailwind:''});expect(run.status).toBe(201);expect(run.body.snippetId).toBeTruthy();
  const updated=await agent.patch('/api/v1/account/profile').set('CSRF-Token',agent.csrf).send({name:'Dashboard Builder',theme:'dark'});expect(updated.status).toBe(200);expect(updated.body.updated).toBe(true);
 });
 it('covers login, logout, forgot-password and password reset',async()=>{
  const email=`recovery-${Date.now()}@example.com`;
  await post('/auth/signup',{name:'Recovery Learner',email,password:'a-long-test-password'});
  const logout=await post('/auth/logout',{});expect(logout.status).toBe(204);
  const fresh=await agent.get('/api/v1/csrf');agent.csrf=fresh.body.csrfToken;
  const login=await post('/auth/login',{email,password:'a-long-test-password'});expect(login.status).toBe(200);
  const forgot=await post('/auth/forgot-password',{email});expect(forgot.status).toBe(200);expect(forgot.body.developmentResetToken).toBeTruthy();
  const reset=await post('/auth/reset-password',{token:forgot.body.developmentResetToken,password:'another-long-password'});expect(reset.status).toBe(200);
  const relogin=await post('/auth/login',{email,password:'another-long-password'});expect(relogin.status).toBe(200);
 });
 it('covers avatar removal and account email/password settings',async()=>{
  const email=`settings-${Date.now()}@example.com`;
  await post('/auth/signup',{name:'Settings Learner',email,password:'a-long-test-password'});
  const me=await agent.get('/api/v1/auth/me');expect(me.body.user.email).toBe(email);
  const profile=await agent.patch('/api/v1/account/profile').set('CSRF-Token',agent.csrf).send({theme:'light'});expect(profile.status).toBe(200);
  const password=await agent.patch('/api/v1/account/password').set('CSRF-Token',agent.csrf).send({currentPassword:'a-long-test-password',newPassword:'new-long-test-password'});expect(password.status,JSON.stringify(password.body)).toBe(200);
  const emailChange=await agent.patch('/api/v1/account/email').set('CSRF-Token',agent.csrf).send({email:`changed-${Date.now()}@example.com`,password:'new-long-test-password'});expect(emailChange.status).toBe(200);
  const avatarDelete=await agent.delete('/api/v1/account/avatar').set('CSRF-Token',agent.csrf);expect(avatarDelete.status).toBe(200);expect(avatarDelete.body.removed).toBe(true);
 });
 it('rejects invalid CSRF tokens on state-changing requests',async()=>{
  const res=await request(app).post('/api/v1/auth/signup').set('CSRF-Token','invalid-token').send({name:'No CSRF',email:`csrf-${Date.now()}@example.com`,password:'a-long-test-password'});
  expect(res.status).toBe(403);expect(res.body.error.code).toBe('CSRF_INVALID');
 });

});
