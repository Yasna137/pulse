import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

let html = '';
try {
  html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
} catch {}

test('the page exposes the approved Pulse agency sections', () => {
  for (const id of ['home', 'services', 'projects', 'approach', 'contacts']) {
    assert.match(html, new RegExp(`id=["']${id}["']`));
  }
  assert.match(html, /МАРКЕТИНГ,(?:\s|<br\s*\/?>)*КОТОРЫЙ(?:\s|<br\s*\/?>)*ДВИГАЕТ/);
  assert.match(html, /ПУЛЬС/);
  assert.match(html, /aria-label=["']Основная навигация["']/);
});

test('the page retains the approved palette and motion safety rules', () => {
  for (const token of ['#F5F2EF', '#111111', '#A990F8', '#DFFF00', '#101010']) {
    assert.match(html, new RegExp(token, 'i'));
  }
  assert.match(html, /@media\s*\(max-width:\s*900px\)/);
  assert.match(html, /prefers-reduced-motion:\s*reduce/);
  assert.match(html, /class=["'][^"']*orb-stage/);
  assert.match(html, /class=["'][^"']*skip-link/);
});

test('the page includes the agreed progressive interactions', () => {
  assert.match(html, /new IntersectionObserver/);
  assert.match(html, /matchMedia\(['"]\(prefers-reduced-motion: reduce\)['"]\)/);
  assert.match(html, /orbStage\.addEventListener\(['"]pointermove['"]/);
  assert.match(html, /setProperty\(['"]--shift-x['"]/);
});
