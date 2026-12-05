/**
 * Curates the uploaded Tendril source curricula in place.
 * Keeps the original three/five-module structure and lesson notes, removes
 * off-topic and duplicate source articles, and replaces wiki page titles
 * with readable topic titles. Run with: npm run curriculum:curate
 */
import fs from 'node:fs';
import path from 'node:path';

const root = path.join(process.cwd(), 'database', 'source-curriculum');
const rules = {
  html: [
    /html|hypertext|semantic|accessib|xhtml|microdata|audio|video|form|table|list|link|image|document structure|web page|markup/i
  ],
  css: [
    /css|cascading style|stylesheet|selector|color|font|typograph|box model|flexbox|flexible box|grid|position|responsive|web design|animation|transition|media quer|layout|inline style/i
  ],
  javascript: [
    /javascript|java.?script|ecmascript|variable|expression|control structure|condition|loop|function|array|object|dom|event|ajax|json|fetch|promise|async|regular expression|primitive data|web storage|script(?!ing for the java)/i
  ],
  react: [
    /react|jsx|virtual dom|document object model|single.page application|component|state|functional programming|pure function|closure|event.driven|callback|json|typescript|immutable|declarative|fetch|rest|http|promise|async|websocket|api|cross.origin|web storage|client.server|url|form|validation|regular expression|model.view.controller|separation of concerns|dependency injection|observer|design pattern|progressive web app|memoization|lazy loading|performance|testing|debugging|accessib|next.js|npm|browser|front.end/i
  ],
  'tailwind-css': [
    /tailwind|css|utility.first|box model|html|postcss|node.js|selector|flexbox|grid|layout|position|viewport|display|aspect ratio|whitespace|margin|typograph|font|typeface|color|rgb|hsl|opacity|gradient|design system|responsive|media quer|adaptive|dark mode|animation|transition|transform|svg|icon|user experience|interaction design|accessib|wcag|minification|tree shaking|cache|content delivery|cross.browser|web design/i
  ]
};

function cleanTitle(lesson) {
  const topic = String(lesson.topic || lesson.title || '').trim();
  const normalized = topic
    .replace(/^JavaScript\s*[/:-]\s*/i, '')
    .replace(/^Cascading Style Sheets\s*[/:-]\s*/i, '')
    .replace(/\s*\([^)]*\)\s*/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!normalized) return '';
  if (/^javascript$/i.test(normalized)) return 'JavaScript fundamentals';
  if (/^css$/i.test(normalized)) return 'CSS fundamentals';
  if (/^html$/i.test(normalized)) return 'HTML fundamentals';
  return normalized.charAt(0).toUpperCase() + normalized.slice(1);
}

function canonical(value) {
  return String(value || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

for (const slug of Object.keys(rules)) {
  const file = path.join(root, slug + '.json');
  if (!fs.existsSync(file)) throw new Error('Missing uploaded curriculum: ' + file);
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  let removed = 0;
  let duplicates = 0;
  for (const module of data.modules || []) {
    const seen = new Set();
    module.lessons = (module.lessons || []).filter(lesson => {
      const searchable = [lesson.topic, lesson.title, lesson.module_title].join(' ');
      if (!rules[slug].some(pattern => pattern.test(searchable))) {
        removed++;
        return false;
      }
      const title = cleanTitle(lesson);
      if (!title) {
        removed++;
        return false;
      }
      const key = canonical(lesson.topic || title);
      if (seen.has(key)) {
        duplicates++;
        return false;
      }
      seen.add(key);
      lesson.title = title;
      lesson.module_title = module.title;
      return true;
    });
  }
  data.modules = (data.modules || []).filter(module => module.lessons?.length);
  data.modules.forEach((module, index) => { module.number = index + 1; });
  data.status = 'curated-uploaded-source';
  fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
  console.log(JSON.stringify({ course: slug, modules: data.modules.length,
    lessons: data.modules.reduce((n, m) => n + m.lessons.length, 0), removed, duplicates }));
}
