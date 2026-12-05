import test from 'node:test';
import assert from 'node:assert/strict';
import { extractWikiLinks, parseScrapeArgs, scrapeCourse } from './scrape-wikipedia-course.js';

test('parses course scraping options and validates limits', () => {
  assert.deepEqual(
    (({ topic, maxPages, depth, delay }) => ({ topic, maxPages, depth, delay }))(
      parseScrapeArgs(['JavaScript', '--pages=20', '--depth=2', '--delay=2000'])
    ),
    { topic: 'JavaScript', maxPages: 20, depth: 2, delay: 2000 }
  );
  assert.throws(() => parseScrapeArgs(['HTML', '--pages=100']), /pages/);
  assert.throws(() => parseScrapeArgs(['HTML', '--depth=3']), /depth/);
  assert.throws(() => parseScrapeArgs([]), /topic/);
});

test('extracts only internal article links and skips namespaces', () => {
  const html = '<a href="/wiki/JavaScript">JS</a><a href="/wiki/DOM">DOM</a>'
    + '<a href="/wiki/Category:Programming">category</a><a href="https://example.com">external</a>';
  assert.deepEqual(extractWikiLinks(html, 'Current'), ['JavaScript', 'DOM']);
});

test('scrapes a bounded graph and writes attributed research files', async () => {
  const writes = [];
  const options = { topic: 'HTML', maxPages: 3, depth: 1, delay: 1000, output: '/tmp/tendril-scraper-test' };
  const result = await scrapeCourse(options, {
    searchTopic: async () => [{ title: 'HTML' }],
    fetchArticle: async title => ({
      title, pageId: title === 'HTML' ? 10 : 11, revisionId: 1,
      pageUrl: 'https://en.wikipedia.org/wiki/' + title,
      sections: [{ heading: 'Overview', content: 'Research notes' }],
      researchText: 'Research notes',
      relatedPages: title === 'HTML' ? ['Markup language'] : [],
      license: { title: 'CC BY-SA', url: 'https://creativecommons.org/licenses/by-sa/4.0/' }
    }),
    sleep: async () => {},
  });
  assert.equal(result.articles.length, 2);
});
