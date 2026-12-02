#!/usr/bin/env node
/**
 * Import Wikipedia articles as attributed research sources for Tendril lessons.
 *
 * Usage:
 *   npm run wikipedia:import -- "HTML"
 *   npm run wikipedia:import -- "JavaScript" "CSS selectors"
 *   npm run wikipedia:import -- --limit=3 "HTTP"
 *
 * This imports reference material; it does NOT publish articles as lessons.
 * Keep attribution and the source licence with every imported article.
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const API = 'https://en.wikipedia.org/w/rest.php/v1';
const USER_AGENT = process.env.WIKIPEDIA_USER_AGENT
  || 'TendrilLearningResearchBot/1.0 (educational content research; configure WIKIPEDIA_USER_AGENT with a contact URL or email)';
const OUTPUT_DIR = join(process.cwd(), 'data', 'wikipedia-sources');
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

function parseArgs(args) {
  let limit = 5;
  const queries = [];
  for (const arg of args) {
    if (arg.startsWith('--limit=')) {
      limit = Number(arg.slice('--limit='.length));
      if (!Number.isInteger(limit) || limit < 1 || limit > 10) {
        throw new Error('--limit must be an integer from 1 to 10');
      }
    } else if (arg.startsWith('--')) {
      throw new Error(`Unknown option: ${arg}`);
    } else {
      queries.push(arg.trim());
    }
  }
  if (!queries.length || queries.some(q => !q)) {
    throw new Error('Provide at least one search topic, e.g. "HTML"');
  }
  return { limit, queries };
}

async function getJson(url) {
  const response = await fetch(url, {
    headers: {
      'accept': 'application/json',
      'user-agent': USER_AGENT
    },
    signal: AbortSignal.timeout(20000)
  });
  if (!response.ok) {
    const detail = await response.text().catch(() => '');
    throw new Error(`Wikipedia API returned HTTP ${response.status}: ${detail.slice(0, 240)}`);
  }
  return response.json();
}

function decodeEntities(value) {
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

function htmlToText(html) {
  return decodeEntities(
    html
      .replace(/<(script|style|sup|nav|table)[\s\S]*?<\/\1>/gi, ' ')
      .replace(/<\/(p|h[1-6]|li|blockquote|pre|section|div)>/gi, '\n\n')
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<[^>]+>/g, ' ')
  )
    .replace(/[\t\f\r ]+/g, ' ')
    .replace(/ *\n */g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

async function searchArticles(query, limit) {
  const url = new URL(`${API}/search/page`);
  url.searchParams.set('q', query);
  url.searchParams.set('limit', String(limit));
  const data = await getJson(url);
  return (data.pages || []).map(page => ({
    id: page.id,
    key: page.key,
    title: page.title,
    description: page.description || '',
    excerpt: htmlToText(page.excerpt || ''),
    pageUrl: `https://en.wikipedia.org/wiki/${encodeURIComponent(page.key).replace(/%2F/g, '/')}`
  }));
}

async function fetchArticle(page) {
  const url = `${API}/page/${encodeURIComponent(page.key)}/with_html`;
  const data = await getJson(url);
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
    content: htmlToText(data.html || ''),
    license: {
      title: data.license?.title || 'See source page for current licence',
      url: data.license?.url
        ? new URL(data.license.url, 'https://en.wikipedia.org').toString()
        : 'https://en.wikipedia.org/wiki/Wikipedia:Copyrights'
    },
    attribution: `Source: Wikipedia, “${data.title || page.title}” — ${page.pageUrl}. Reuse under the licence recorded above; retain attribution and comply with its terms.`,
    importedAt: new Date().toISOString()
  };
}

async function main() {
  const { limit, queries } = parseArgs(process.argv.slice(2));
  await mkdir(OUTPUT_DIR, { recursive: true });
  const seen = new Set();
  const imported = [];

  for (const query of queries) {
    console.log(`Searching Wikipedia: ${query}`);
    const pages = await searchArticles(query, limit);
    for (const page of pages) {
      if (seen.has(page.key)) continue;
      seen.add(page.key);
      await sleep(1000);
      try {
        const article = await fetchArticle(page);
        if (!article.content) {
          console.warn(`Skipped empty article: ${page.title}`);
          continue;
        }
        const filename = `${String(article.pageId).padStart(8, '0')}.json`;
        await writeFile(join(OUTPUT_DIR, filename), JSON.stringify(article, null, 2) + '\n', 'utf8');
        imported.push({ title: article.title, file: filename, characters: article.content.length, license: article.license.title });
        console.log(`Imported: ${article.title} -> ${filename}`);
      } catch (error) {
        console.error(`Failed to import ${page.title}: ${error.message}`);
      }
      await sleep(1000);
    }
  }

  const manifest = {
    generatedAt: new Date().toISOString(),
    source: 'Wikipedia / MediaWiki REST API',
    note: 'Research sources only. Review, fact-check, rewrite into original lessons, and preserve attribution/licensing before publishing.',
    imported
  };
  await writeFile(join(OUTPUT_DIR, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n', 'utf8');
  console.log(`\nFinished: ${imported.length} article(s) saved in ${OUTPUT_DIR}`);
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
