// node --test scripts/build_shelf.test.mjs
// ideas/shelf.json, the ideas browse.html opens with: what build.js does with
// a good file, a bad one and none at all.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { readShelf } = require('../build.js');
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');

const IDEAS = [
  { id: 'a-1', title: 'A' },
  { id: 'a-2', title: 'B', pitch: 'Its own pitch.', firstThirtySeconds: 'Its own first half minute.' },
  { id: 'a-3', title: 'C', implemented: true },
  { id: 'a-4', title: 'D', implemented: true, placeholder: true },
];
const read = (data) => readShelf(typeof data === 'string' ? data : JSON.stringify(data), IDEAS);

test('no file: no shelf and no complaint', () => {
  assert.deepEqual(readShelf(null, IDEAS), { shelf: null, problems: [], left: [] });
});

test('the shelf keeps the order of the file and its two texts', () => {
  const { shelf, problems } = read({ ideas: [{ id: 'a-2' }, { id: 'a-1', pitch: ' P. ', firstThirtySeconds: 'F.' }] });
  assert.deepEqual(problems, []);
  assert.deepEqual(shelf, [{ id: 'a-2' }, { id: 'a-1', pitch: 'P.', firstThirtySeconds: 'F.' }]);
});

test("a concept card's own words win over the file's", () => {
  assert.deepEqual(read({ ideas: [{ id: 'a-2', pitch: 'Other.', firstThirtySeconds: 'Other.' }] }).shelf, [{ id: 'a-2' }]);
});

test('a malformed or empty file: no shelf, and it says why', () => {
  for (const [data, why] of [['{"ideas": [', /not valid JSON/], ['', /not valid JSON/], ['null', /no "ideas" list/],
    [[], /no "ideas" list/], [{ ideas: 'a-1' }, /no "ideas" list/], [{ ideas: [] }, /no idea on it/]]) {
    const { shelf, problems } = read(data);
    assert.equal(shelf, null, JSON.stringify(data));
    assert.match(problems.join('\n'), why);
  }
});

test('a wrong entry is skipped and named, and the rest of the shelf stands', () => {
  const { shelf, problems } = read({ ideas: [{ id: 'gone-9' }, 'a-1', null, { pitch: 'No id.' }, { id: 'a-1', pitch: 7 }, { id: 'a-1' }] });
  assert.deepEqual(shelf, [{ id: 'a-1' }]);
  assert.deepEqual(problems, ['no idea has the id gone-9', 'entry 2 has no id', 'entry 3 has no id', 'entry 4 has no id', 'a-1: pitch is not text', 'a-1 is listed twice']);
});

test('only unknown ids: no shelf, and both reasons', () => {
  const { shelf, problems } = read({ ideas: [{ id: 'gone-9' }] });
  assert.equal(shelf, null);
  assert.deepEqual(problems, ['no idea has the id gone-9', 'no idea on it can be shown']);
});

test('an idea that is built or being built leaves the shelf, and that is no mistake', () => {
  const { shelf, problems, left } = read({ ideas: [{ id: 'a-3' }, { id: 'a-1' }, { id: 'a-4' }] });
  assert.deepEqual(shelf, [{ id: 'a-1' }]);
  assert.deepEqual(problems, []);
  assert.deepEqual(left, ['a-3', 'a-4']);
});

test('a note in the file never reaches the site, and is a mistake', () => {
  const { shelf, problems } = read({ note: 'TOP', ideas: [{ id: 'a-1', why: 'SECRET', scores: { total: 1 } }] });
  assert.deepEqual(shelf, [{ id: 'a-1' }]);
  assert.deepEqual(problems, ['a field that is not used: note', 'a-1 has a field that is not used: why, scores']);
});

// The whole build, in a copy of the repository, so this one stays as it is.
let copy;
const shelfFile = () => path.join(copy, 'ideas', 'shelf.json');
const node = (...args) => spawnSync(process.execPath, args, { cwd: copy, encoding: 'utf8', maxBuffer: 1 << 26 });
const publicData = () => {
  const raw = fs.readFileSync(path.join(copy, 'dist', 'data.js'), 'utf8');
  return { raw, data: JSON.parse(raw.slice(raw.indexOf('{'), raw.lastIndexOf('}') + 1)) };
};
before(() => {
  copy = fs.mkdtempSync(path.join(os.tmpdir(), 'shelf-'));
  fs.cpSync(ROOT, copy, { recursive: true, filter: (f) => !['.git', 'dist', 'node_modules'].includes(path.relative(ROOT, f)) });
});
after(() => fs.rmSync(copy, { recursive: true, force: true }));

test('build: with the file removed, the site is the one without a shelf', () => {
  fs.rmSync(shelfFile(), { force: true });
  const b = node('build.js');
  assert.equal(b.status, 0, b.stderr);
  assert.match(b.stdout, /Shelf: none, browse\.html lists every idea \(no ideas\/shelf\.json\)/);
  assert.equal('shelf' in publicData().data, false);
  const s = node('scripts/smoke_pages.js');
  assert.equal(s.status, 0, s.stdout);
});

test('build: a malformed file does not stop it, says so on stderr, and fails the smoke test', () => {
  fs.writeFileSync(shelfFile(), '{"ideas": [{"id": ');
  const b = node('build.js');
  assert.equal(b.status, 0);
  assert.match(b.stderr, /! ideas\/shelf\.json: not valid JSON/);
  assert.equal('shelf' in publicData().data, false);
  const s = node('scripts/smoke_pages.js');
  assert.equal(s.status, 1);
  assert.match(s.stdout, /FAIL {2}shelf: none.*not valid JSON/);
});

test('build: an unknown id and a private note: the rest shows, both are named, neither is published', () => {
  const id = publicData().data.ideas.find((i) => !i.implemented).id;
  fs.writeFileSync(shelfFile(), JSON.stringify({ ideas: [{ id: 'gone-9' }, { id, pitch: 'P.', firstThirtySeconds: 'F.', why: 'SHELF-SECRET' }] }));
  const b = node('build.js');
  assert.equal(b.status, 0);
  assert.match(b.stderr, /no idea has the id gone-9/);
  assert.match(b.stderr, /field that is not used: why/);
  const { raw, data } = publicData();
  assert.deepEqual(data.shelf, [{ id, pitch: 'P.', firstThirtySeconds: 'F.' }]);
  assert.equal(/SHELF-SECRET|gone-9/.test(raw), false);
  const s = node('scripts/smoke_pages.js');
  assert.equal(s.status, 1);
  assert.match(s.stdout, /FAIL {2}shelf: .*field that is not used: why/);
});

test('ideas/SCHEMA.md tells whoever edits the file to run that check before the push', () => {
  const schema = fs.readFileSync(path.join(ROOT, 'ideas', 'SCHEMA.md'), 'utf8');
  const shelf = schema.slice(schema.indexOf('## The shelf'), schema.indexOf('## Idea index'));
  assert.match(shelf, /before every push/);
  assert.match(shelf, /node build\.js && node scripts\/smoke_pages\.js/);
});
