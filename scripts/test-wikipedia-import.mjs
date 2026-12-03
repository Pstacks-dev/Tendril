import test from 'node:test';
import assert from 'node:assert/strict';
import { extractSections, htmlToText, parseArgs } from './import-wikipedia.js';

test('parseArgs accepts multiple topics and bounded options', () => {
  const parsed = parseArgs(['--limit=3', '--delay=2000', 'HTML', 'CSS selectors']);
  assert.equal(parsed.limit, 3);
  assert.equal(parsed.delay, 2000);
  assert.deepEqual(parsed.queries, ['HTML', 'CSS selectors']);
});

test('parseArgs rejects unsafe or invalid limits and short delays', () => {
  assert.throws(() => parseArgs(['--limit=11', 'HTML']), /limit/);
  assert.throws(() => parseArgs(['--delay=10', 'HTML']), /delay/);
  assert.throws(() => parseArgs([]), /search topic/);
});

test('htmlToText decodes entities and removes navigation noise', () => {
  assert.equal(htmlToText('<p>HTML &amp; CSS</p><nav>Menu</nav>'), 'HTML & CSS');
});

test('extractSections separates useful article sections and skips references', () => {
  const html = '<p>This introduction explains the topic with enough detail to be useful for a learner reading the imported research source.</p>'
    + '<h2>Overview</h2><p>This overview section contains a sufficiently long explanation of the subject and gives learners context for the material.</p>'
    + '<h2>References</h2><p>This references section should not be imported as lesson material and should be skipped by the parser.</p>'
    + '<h2>Examples</h2><p>This examples section describes several ideas in enough detail to be retained as a useful research section for later review.</p>';
  const sections = extractSections(html);
  assert.deepEqual(sections.map(section => section.heading), ['Introduction', 'Overview', 'Examples']);
  assert.equal(sections.length, 3);
});
