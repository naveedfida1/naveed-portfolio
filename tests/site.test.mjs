import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync('dist/index.html', 'utf8');
test('page has a title', () => {
  assert.match(html, /<title>[^<]+<\/title>/);
});
test('portfolio sections remain available', () => {
  for (const id of ['about', 'skills', 'projects', 'contact']) {
    assert.ok(html.includes(`id="${id}"`), `Missing section: ${id}`);
  }
});
