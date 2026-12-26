// node --test scripts/build_v4.test.mjs
// build.js reads schemaVersion 4 concept cards beside the older ideas.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { normalizeIdea, publicIdea, audienceOf, applyStructure } = require('../build.js');

const CARD = {
  n: 1,
  name: 'Pendulum Relay',
  slug: 'pendulum-relay',
  topic: 'Graphics & Simulation',
  pitch: 'Line up five pendulums so the last one swings exactly when the bell rings.',
  firstThirtySeconds: 'Five pendulums hang still. I drag the first one, let go, and the swing arrives a beat late.',
  surprise: 'The longest pendulum is not the slowest to hand on the swing.',
  engine: 'new',
  ownerLine: 'Likes physics toys that settle a bet.',
  passedOnBy: 'A physics teacher sends it to a class.',
  dayOneSlice: 'Three levels, a timer, and a share link.',
  nearest: { name: 'A pendulum wave simulator', url: 'https://example.org/wave', difference: 'It shows a fixed pattern.' },
  demand: 'unproven',
};

test('a concept card takes its title from name and its summary from pitch', () => {
  const idea = normalizeIdea(CARD, '2027-01-04', 1);
  assert.equal(idea.id, '2027-01-04-1');
  assert.equal(idea.title, 'Pendulum Relay');
  assert.equal(idea.summary, CARD.pitch);
  assert.equal(idea.summaryDerived, false);
  for (const k of ['pitch', 'firstThirtySeconds', 'surprise', 'engine', 'ownerLine', 'passedOnBy', 'dayOneSlice', 'demand']) {
    assert.equal(idea[k], CARD[k], k);
  }
  assert.deepEqual(idea.nearest, CARD.nearest);
});

test('the public site gets the pitch and the first 30 seconds, not the notes', () => {
  const pub = publicIdea(normalizeIdea(CARD, '2027-01-04', 1));
  assert.equal(pub.pitch, CARD.pitch);
  assert.equal(pub.firstThirtySeconds, CARD.firstThirtySeconds);
  assert.equal(pub.summary, CARD.pitch);
  for (const k of ['ownerLine', 'demand', 'nearest', 'engine', 'surprise', 'passedOnBy', 'dayOneSlice']) {
    assert.equal(pub[k], undefined, k);
  }
});

test('a concept card files as a side project for makers', () => {
  const idea = normalizeIdea(CARD, '2027-01-04', 1);
  idea.audience = audienceOf(idea);
  assert.equal(idea.audience, 'more');
  applyStructure([idea], { apps: {} });
  assert.equal(idea.kind, 'side');
  assert.deepEqual(idea.for, ['makers']);
});

test('a concept card without a complexity gets no size; with one, its size', () => {
  const bare = normalizeIdea(CARD, '2027-01-04', 1);
  applyStructure([bare], { apps: {} });
  assert.equal('size' in bare, false);
  assert.equal(publicIdea(bare).size, undefined);
  const sized = normalizeIdea({ ...CARD, complexity: 'Weekend MVP' }, '2027-01-04', 2);
  applyStructure([sized], { apps: {} });
  assert.equal(sized.size, 'small');
});

test('older ideas read as before', () => {
  const v3 = normalizeIdea({ title: 'Old', summary: 'An old idea.', problemStatement: 'A problem.', category: 'Small Business Ops' }, '2026-12-01', 2);
  assert.equal(v3.title, 'Old');
  assert.equal(v3.summary, 'An old idea.');
  assert.equal(v3.pitch, undefined);
  assert.equal(v3.firstThirtySeconds, undefined);
  assert.equal(audienceOf(v3), 'small-business');
  applyStructure([v3], { apps: {} });
  assert.equal(v3.kind, 'product');
  assert.equal(v3.size, 'large');

  const legacy = normalizeIdea({ title: 'Older', description: 'First sentence. Second one. Third one.' }, '2026-06-01', 1);
  assert.equal(legacy.summary, 'First sentence. Second one.');
  assert.equal(legacy.summaryDerived, true);
});

test('a pitch-shaped field on an old idea without a pitch changes nothing', () => {
  const idea = normalizeIdea({ title: 'X', summary: 'S.', firstThirtySeconds: 'ignored' }, '2026-12-01', 1);
  assert.equal(idea.firstThirtySeconds, undefined);
});
