#!/usr/bin/env node
/**
 * Collect attributed Wikipedia research for Tendril course drafts.
 *
 * Usage:
 *   npm run wikipedia:import -- "HTML"
 *   npm run wikipedia:import -- --limit=5 "JavaScript" "CSS selectors"
 *   npm run wikipedia:import -- --delay=1500 --limit=3 "HTTP"
 *
 * Source articles are research material, never published as lessons automatically.
 * Keep the recorded attribution and licence with any reused material.
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const API = 'https://en.wikipedia.org/w/rest.php/v1';
const ACTION_API = 'https://en.wikipedia.org/w/api.php';
const USER_AGENT = process.env.WIKIPEDIA_USER_AGENT
  || 'TendrilLearningResearchBot/1.1 (educational content research; set WIKIPEDIA_USER_AGENT to a contact URL or email)';
const DEFAULT_OUTPUT_DIR = join(process.cwd(), 'data', 'wikipedia-sources');
const sleep = ms => new Promise(resolveSleep => setTimeout(resolveSleep, ms));

export function parseArgs(args) {
  let limit = 5;
  let delay = 1500;
  let outputDir = DEFAULT_OUTPUT_DIR;
  const queries = [];
  for (const arg of args) {
    if (arg.startsWith('--limit=')) {
      limit = Number(arg.slice(8));
      if (!Number.isInteger(limit) || limit < 1 || limit > 10) {
        throw new Error('--limit must be an integer from 1 to 10');
      }
    } else if (arg.startsWith('--delay=')) {
      delay = Number(arg.slice(8));
      if (!Number.isInteger(delay) || delay < 1000 || delay > 30000) {
        throw new Error('--delay must be an integer from 1000 to 30000 milliseconds');
      }
    } else if (arg.startsWith('--output=')) {
      const value = arg.slice(9).trim();
      if (!value) throw new Error('--output needs a directory path');
      outputDir = resolve(value);
    } else if (arg.startsWith('--')) {
      throw new Error(`Unknown option: ${arg}`);
    } else {
      queries.push(arg.trim());
    }
  }
  if (!queries.length || queries.some(q => !q)) {
    throw new Error('Provide at least one search topic, e.g. "HTML"');
  }
  return { limit, delay, outputDir, queries };
}

function retryAfterMs(response, attempt) {
  const value = response.headers.get('retry-after');
  if (value) {
    const seconds = Number(value);
    if (Number.isFinite(seconds)) return Math.min(seconds * 1000, 60000);
    const date = Date.parse(value);
    if (Number.isFinite(date)) return Math.min(Math.max(0, date - Date.now()), 60000);
  }
  return Math.min(1500 * (2 ** attempt), 20000);
}

export async function fetchResponse(url, { retries = 4, fetchImpl = fetch } = {}) {
  let lastError;
  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try {
      const response = await fetchImpl(url, {
        headers: { accept: 'application/json', 'user-agent': USER_AGENT },
        signal: AbortSignal.timeout(25000)
      });
      if (response.ok) return response;
      const retryable = [429, 500, 502, 503, 504].includes(response.status);
      const detail = await response.text().catch(() => '');
      const error = new Error(`Wikipedia API returned HTTP ${response.status}: ${detail.slice(0, 240)}`);
      if (!retryable || attempt === retries) throw error;
      const wait = retryAfterMs(response, attempt);
      console.warn(`Wikipedia returned HTTP ${response.status}; retrying in ${wait}ms (attempt ${attempt + 1}/${retries})`);
      await sleep(wait);
      lastError = error;
    } catch (error) {
      lastError = error;
      const isHttpFinal = /^Wikipedia API returned HTTP/.test(error.message);
      if (isHttpFinal || attempt === retries) throw error;
      const wait = Math.min(1500 * (2 ** attempt), 20000);
      console.warn(`Wikipedia request failed; retrying in ${wait}ms: ${error.message}`);
      await sleep(wait);
    }
  }
  throw lastError || new Error('Wikipedia request failed');
}

async function getJson(url) {
  const response = await fetchResponse(url);
  return response.json();
}

export function decodeEntities(value) {
  return value
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([\da-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)));
}

export function htmlToText(html) {
  return decodeEntities(
    String(html || '')
      .replace(/<(script|style|sup|nav|table|figure|footer)[\s\S]*?<\/\1>/gi, ' ')
      .replace(/<br\s*\/?\s*>/gi, '\n')
      .replace(/<\/(p|h[1-6]|li|blockquote|pre|section|div)>/gi, '\n\n')
      .replace(/<[^>]+>/g, ' ')
  )
    .replace(/[\t\f\r ]+/g, ' ')
    .replace(/ *\n */g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function extractSections(html) {
  const cleaned = String(html || '')
    .replace(/<(script|style|sup|nav|table|figure|footer)[\s\S]*?<\/\1>/gi, ' ');
  const headings = [];
  const headingPattern = /<h([2-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi;
  let match;
  while ((match = headingPattern.exec(cleaned)) !== null) {
    headings.push({
      level: Number(match[1]),
      title: htmlToText(match[2]).replace(/\s+/g, ' ').trim(),
      start: match.index,
      end: headingPattern.lastIndex
    });
  }

  const sections = [];
  const introEnd = headings[0]?.start ?? cleaned.length;
  const intro = htmlToText(cleaned.slice(0, introEnd));
  if (intro.length >= 80) {
    sections.push({ heading: 'Introduction', level: 1, content: intro });
  }

  headings.forEach((heading, index) => {
    const end = headings[index + 1]?.start ?? cleaned.length;
    const body = htmlToText(cleaned.slice(heading.end, end));
    if (heading.title && body.length >= 80 && !/^(references|external links|further reading|see also|notes|bibliography)$/i.test(heading.title)) {
      sections.push({ heading: heading.title, level: heading.level, content: body });
    }
  });
  return sections;
}

async function searchArticles(query, limit) {
  const url = new URL(ACTION_API);
  url.searchParams.set('action', 'query');
  url.searchParams.set('list', 'search');
  url.searchParams.set('srsearch', query);
  url.searchParams.set('srlimit', String(limit));
  url.searchParams.set('srnamespace', '0');
  url.searchParams.set('format', 'json');
  url.searchParams.set('formatversion', '2');
  const data = await getJson(url);
  return (data.query?.search || []).map(page => ({
    id: page.pageid,
    key: page.title.replace(/ /g, '_'),
    title: page.title,
    description: '',
    excerpt: htmlToText(page.snippet || ''),
    pageUrl: `https://en.wikipedia.org/wiki/${encodeURIComponent(page.title.replace(/ /g, '_'))}`
  }));
}

async function fetchArticle(page) {
  const url = `${API}/page/${encodeURIComponent(page.key)}/with_html`;
  const data = await getJson(url);
  const sections = extractSections(data.html || '');
  return {
    source: 'Wikipedia',
    title: data.title || page.title,
    pageId: data.id || page.id,
    revisionId: data.latest?.id ?? null,
    revisionTimestamp: data.latest?.timestamp ?? null,
    pageUrl: page.pageUrl,
    apiUrl: url,
    description: page.description,
    excerpt: page.excerpt,
    sections,
    content: sections.map(section => `## ${section.heading}\n\n${section.content}`).join('\n\n'),
    license: {
      title: data.license?.title || 'See source page for current licence',
      url: data.license?.url
        ? new URL(data.license.url, 'https://en.wikipedia.org').toString()
        : 'https://en.wikipedia.org/wiki/Wikipedia:Copyrights'
    },
    attribution: `Source: Wikipedia, “${data.title || page.title}” — ${page.pageUrl}. Reuse under the licence recorded above; retain attribution and comply with its terms.`,
    importedAt: new Date().toISOString(),
    reviewStatus: 'needs-review',
    publishingStatus: 'draft-only'
  };
}

export async function importArticles({ queries, limit = 5, delay = 1500, outputDir = DEFAULT_OUTPUT_DIR }) {
  await mkdir(outputDir, { recursive: true });
  const seen = new Set();
  const imported = [];
  const failed = [];

  for (const query of queries) {
    console.log(`Searching Wikipedia: ${query}`);
    let pages;
    try {
      pages = await searchArticles(query, limit);
    } catch (error) {
      failed.push({ query, error: error.message });
      console.error(`Search failed for "${query}": ${error.message}`);
      continue;
    }

    for (const page of pages) {
      if (seen.has(page.key)) continue;
      seen.add(page.key);
      await sleep(delay);
      try {
        const article = await fetchArticle(page);
        if (!article.content || !article.sections.length) {
          console.warn(`Skipped article without usable sections: ${page.title}`);
          continue;
        }
        const filename = `${String(article.pageId).padStart(8, '0')}.json`;
        await writeFile(join(outputDir, filename), JSON.stringify(article, null, 2) + '\n', 'utf8');
        imported.push({
          title: article.title,
          file: filename,
          sections: article.sections.length,
          characters: article.content.length,
          revisionId: article.revisionId,
          license: article.license.title,
          pageUrl: article.pageUrl
        });
        console.log(`Imported research source: ${article.title} (${article.sections.length} sections)`);
      } catch (error) {
        failed.push({ title: page.title, error: error.message });
        console.error(`Failed to import ${page.title}: ${error.message}`);
      }
      await sleep(delay);
    }
  }

  const manifest = {
    generatedAt: new Date().toISOString(),
    source: 'Wikipedia / MediaWiki APIs',
    note: 'Research drafts only. Verify accuracy, write original lessons, review licence and attribution, and approve manually before publishing.',
    imported,
    failed
  };
  await writeFile(join(outputDir, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n', 'utf8');
  return { imported, failed, outputDir };
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  const result = await importArticles(options);
  console.log(`\nFinished: ${result.imported.length} article(s) saved in ${result.outputDir}; ${result.failed.length} failure(s).`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main().catch(error => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
