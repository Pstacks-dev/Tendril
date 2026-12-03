#!/usr/bin/env node
/**
 * Build a connected, attributed research bundle from Wikipedia for a Tendril course.
 * This is a research collector, not an automatic lesson publisher.
 *
 * Usage:
 *   npm run wikipedia:scrape -- "JavaScript" --pages=20 --depth=2
 *   npm run wikipedia:scrape -- "HTML" --pages=12 --depth=1
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { extractSections, htmlToText } from './import-wikipedia.js';

const ACTION_API = 'https://en.wikipedia.org/w/api.php';
const REST_API = 'https://en.wikipedia.org/w/rest.php/v1';
const USER_AGENT = process.env.WIKIPEDIA_USER_AGENT
  || 'TendrilLearningResearchBot/1.2 (educational research; configure WIKIPEDIA_USER_AGENT)';
const sleep = ms => new Promise(resolveSleep => setTimeout(resolveSleep, ms));
const defaultOutput = join(process.cwd(), 'data', 'wikipedia-course-research');

export function parseScrapeArgs(args) {
  const options = { topic: '', maxPages: 12, depth: 1, delay: 1500, output: defaultOutput };
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg.startsWith('--pages=')) options.maxPages = Number(arg.slice(8));
    else if (arg.startsWith('--depth=')) options.depth = Number(arg.slice(8));
    else if (arg.startsWith('--delay=')) options.delay = Number(arg.slice(8));
    else if (arg.startsWith('--output=')) options.output = resolve(arg.slice(9));
    else if (arg.startsWith('--')) throw new Error(`Unknown option: ${arg}`);
    else options.topic = options.topic ? `${options.topic} ${arg}` : arg;
  }
  if (!options.topic.trim()) throw new Error('Provide a course topic, e.g. "JavaScript"');
  if (!Number.isInteger(options.maxPages) || options.maxPages < 1 || options.maxPages > 50) {
    throw new Error('--pages must be an integer from 1 to 50');
  }
  if (!Number.isInteger(options.depth) || options.depth < 0 || options.depth > 2) {
    throw new Error('--depth must be an integer from 0 to 2');
  }
  if (!Number.isInteger(options.delay) || options.delay < 1000 || options.delay > 30000) {
    throw new Error('--delay must be an integer from 1000 to 30000 milliseconds');
  }
  return options;
}

async function requestJson(url) {
  let lastError;
  for (let attempt = 0; attempt < 5; attempt += 1) {
    try {
      const response = await fetch(url, {
        headers: { accept: 'application/json', 'user-agent': USER_AGENT },
        signal: AbortSignal.timeout(25000)
      });
      if (response.ok) return response.json();
      const retryable = [429, 500, 502, 503, 504].includes(response.status);
      const error = new Error(`Wikipedia API HTTP ${response.status}`);
      if (!retryable || attempt === 4) throw error;
      const retryAfter = Number(response.headers.get('retry-after'));
      const wait = Number.isFinite(retryAfter) && retryAfter > 0
        ? Math.min(retryAfter * 1000, 60000)
        : Math.min(1500 * (2 ** attempt), 20000);
      console.warn(`${error.message}; retrying after ${wait}ms`);
      await sleep(wait);
      lastError = error;
    } catch (error) {
      lastError = error;
      if (/Wikipedia API HTTP/.test(error.message) || attempt === 4) throw error;
      await sleep(Math.min(1500 * (2 ** attempt), 20000));
    }
  }
  throw lastError || new Error('Wikipedia request failed');
}

export function extractWikiLinks(html, currentTitle = '') {
  const links = new Set();
  const pattern = /<a\\b[^>]*href=["']\\/wiki\\/([^"'#?]+)(?:#[^"']*)?["'][^>]*>/gi;
  let match;
  while ((match = pattern.exec(String(html || ''))) !== null) {
    const title = decodeURIComponent(match[1]).replace(/_/g, ' ').trim();
    if (!title || title === currentTitle || title.includes(':')) continue;
    links.add(title);
  }
  return [...links];
}

async function searchTopic(topic, limit) {
  const url = new URL(ACTION_API);
  for (const [key, value] of Object.entries({
    action: 'query', list: 'search', srsearch: topic, srlimit: String(Math.min(limit, 10)),
    srnamespace: '0', format: 'json', formatversion: '2'
  })) url.searchParams.set(key, value);
  const data = await requestJson(url);
  return (data.query?.search || []).map(item => ({
    title: item.title,
    pageId: item.pageid,
    pageUrl: `https://en.wikipedia.org/wiki/${encodeURIComponent(item.title.replace(/ /g, '_'))}`
  }));
}

async function fetchArticle(title) {
  const key = title.replace(/ /g, '_');
  const apiUrl = `${REST_API}/page/${encodeURIComponent(key)}/with_html`;
  const data = await requestJson(apiUrl);
  const sections = extractSections(data.html || '');
  return {
    source: 'Wikipedia',
    title: data.title || title,
    pageId: data.id,
    revisionId: data.latest?.id ?? null,
    revisionTimestamp: data.latest?.timestamp ?? null,
    pageUrl: `https://en.wikipedia.org/wiki/${encodeURIComponent(key)}`,
    apiUrl,
    sections,
    researchText: sections.map(s => `## ${s.heading}\\n\\n${s.content}`).join('\\n\\n'),
    relatedPages: extractWikiLinks(data.html || '', data.title || title),
    license: {
      title: data.license?.title || 'See source page for applicable licence',
      url: data.license?.url
        ? new URL(data.license.url, 'https://en.wikipedia.org').toString()
        : 'https://en.wikipedia.org/wiki/Wikipedia:Copyrights'
    },
    attribution: `Wikipedia, “${data.title || title}”, ${`https://en.wikipedia.org/wiki/${encodeURIComponent(key)}`}. Verify the current licence and retain required attribution before reuse.`,
    importedAt: new Date().toISOString(),
    reviewStatus: 'needs-human-review',
    publishingStatus: 'research-only'
  };
}

export async function scrapeCourse(options, dependencies = {}) {
  const fetchSearch = dependencies.searchTopic || searchTopic;
  const fetchPage = dependencies.fetchArticle || fetchArticle;
  const wait = dependencies.sleep || sleep;
  await mkdir(options.output, { recursive: true });
  const seeds = await fetchSearch(options.topic, Math.min(options.maxPages, 10));
  const queue = seeds.map(item => ({ title: item.title, depth: 0 }));
  const seen = new Set();
  const articles = [];
  const failures = [];

  while (queue.length && articles.length < options.maxPages) {
    const item = queue.shift();
    const normalized = item.title.trim().replace(/_/g, ' ');
    const key = normalized.toLocaleLowerCase();
    if (!normalized || seen.has(key) || item.depth > options.depth || normalized.includes(':')) continue;
    seen.add(key);
    if (articles.length) await wait(options.delay);
    try {
      const article = await fetchPage(normalized);
      if (!article.sections?.length || !article.researchText?.trim()) {
        failures.push({ title: normalized, reason: 'No usable article sections' });
        continue;
      }
      const filename = `${String(article.pageId || articles.length + 1).padStart(8, '0')}.json`;
      await writeFile(join(options.output, filename), JSON.stringify(article, null, 2) + '\\n', 'utf8');
      articles.push({
        title: article.title, file: filename, depth: item.depth,
        sections: article.sections.length, sourceUrl: article.pageUrl,
        revisionId: article.revisionId, license: article.license.title
      });
      console.log(`Saved ${article.title} (${article.sections.length} sections)`);
      if (item.depth < options.depth) {
        for (const related of article.relatedPages) {
          if (!seen.has(related.toLocaleLowerCase()) && queue.length + articles.length < options.maxPages * 3) {
            queue.push({ title: related, depth: item.depth + 1 });
          }
        }
      }
    } catch (error) {
      failures.push({ title: normalized, reason: error.message });
      console.warn(`Skipped ${normalized}: ${error.message}`);
    }
  }

  const manifest = {
    topic: options.topic,
    generatedAt: new Date().toISOString(),
    source: 'Wikipedia / MediaWiki APIs',
    totalArticles: articles.length,
    articles,
    failures,
    usage: 'Research bundle only. Check accuracy and current licence, write original teaching explanations, and approve manually before publishing.',
    attributionPolicy: 'Keep each article JSON attribution, source URL, revision ID and licence with any reused excerpts.'
  };
  await writeFile(join(options.output, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\\n', 'utf8');
  const outline = [
    `# Research outline: ${options.topic}`,
    '',
    '> Research discovery only. This is not a finished course or lesson text.',
    '',
    ...articles.flatMap(article => [
      `## ${article.title}`,
      `Source: ${article.sourceUrl}`,
      `Sections collected: ${article.sections}`,
      ''
    ])
  ].join('\\n');
  await writeFile(join(options.output, 'course-outline.md'), outline + '\\n', 'utf8');
  return { articles, failures, output: options.output };
}

async function main() {
  const options = parseScrapeArgs(process.argv.slice(2));
  const result = await scrapeCourse(options);
  console.log(`\\nFinished: ${result.articles.length} source articles saved to ${result.output}; ${result.failures.length} skipped.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main().catch(error => { console.error(error.message); process.exitCode = 1; });
}
