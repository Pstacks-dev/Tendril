import fs from 'node:fs';
import assert from 'node:assert/strict';

const read=path=>fs.readFileSync(new URL('../'+path,import.meta.url),'utf8');
const app=read('client/js/app.js');
const html=read('client/index.html');
const css=read('client/css/technical-redesign.css');
const nav=read('client/js/components/nav.js');
const markdown=read('client/js/components/markdown.js');
const migrations=['007_curate_uploaded_curriculum.js','008_refine_subject_curricula.js','009_finalize_tailwind_scope.js']
  .map(name=>read('database/migrations/'+name));

assert.match(app,/function enableTechnicalDesign\(\)/,'technical stylesheet loader exists');
assert.match(app,/href='\/css\/technical-redesign\.css'/,'technical stylesheet is loaded by app shell');
assert.match(app,/async function dashboard\([\s\S]*?nextLesson[\s\S]*?\?lesson=/,'dashboard resumes the next incomplete lesson');
assert.match(app,/function coursePage\([\s\S]*?const progress=total\?/,'course progress safely handles empty modules');
assert.match(app,/course-module-card[\s\S]*?module-progress-meta/,'course modules expose individual progress');
assert.doesNotMatch(html,/technical-redesign\.css/,'public entry pages do not load authenticated app styles');
assert.match(css,/\.app-shell(?:,|\s*\{)/,'application tokens are scoped to authenticated app shell');
assert.match(css,/\.cs-shell/,'CodeSpace has a dedicated visual treatment');
assert.match(nav,/\.textbook-sidebar/,'mobile drawer supports the lesson outline');
assert.match(markdown,/function highlight\(/,'lesson code examples retain syntax highlighting');
assert.match(css,/\.tok-keyword/,'syntax token palette is styled');
for(const [index,migration] of migrations.entries()){
  assert.match(migration,/tailwind-css\.json',modules:5,lessons:42/,'curriculum migration '+(index+7)+' matches the curated Tailwind count');
}
console.log('Technical design contract passed: app shell, excluded routes, resume action, module progress, CodeSpace, mobile outline, code styling and migration counts.');
