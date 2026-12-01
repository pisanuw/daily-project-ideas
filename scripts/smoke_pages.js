#!/usr/bin/env node
/**
 * Smoke-test the built site without a browser.
 *
 * Usage: node scripts/smoke_pages.js
 *
 * Runs dist/app.js against a minimal DOM stub once per page (next-up, browse,
 * topics), using the real dist/data.js, and reports what each page rendered.
 * It catches the failure this repo is most exposed to: app.js is one script
 * shared by three pages, so a selector that exists on only one of them throws
 * at load and the page comes up blank. A browser would show that immediately;
 * there is no browser here, so this stands in for one.
 *
 * It does not check layout or styling. It checks that each page's code path
 * runs to completion and produces the elements it is supposed to produce.
 *
 * Exits non-zero and prints the error if any page throws.
 */

const fs = require('fs');
const path = require('path');

const DIST = path.join(__dirname, '..', 'dist');

// ---- A DOM small enough to read, large enough to run app.js ---------------

function makeNode(tag) {
  const node = {
    tagName: String(tag).toUpperCase(),
    children: [],
    attrs: {},
    _text: '',
    _html: '',
    style: {},
    hidden: false,
    disabled: false,
    value: '',
    classList: {
      _set: new Set(),
      add(...c) { c.forEach((x) => this._set.add(x)); },
      remove(...c) { c.forEach((x) => this._set.delete(x)); },
      toggle(c, on) { if (on === undefined) on = !this._set.has(c); on ? this._set.add(c) : this._set.delete(c); },
      contains(c) { return this._set.has(c); },
    },
    _listeners: {},
    appendChild(child) { this.children.push(child); child.parentNode = this; return child; },
    insertBefore(child, ref) {
      const at = ref ? this.children.indexOf(ref) : -1;
      at >= 0 ? this.children.splice(at, 0, child) : this.children.push(child);
      child.parentNode = this;
      return child;
    },
    removeChild(child) {
      const at = this.children.indexOf(child);
      if (at >= 0) this.children.splice(at, 1);
      return child;
    },
    setAttribute(k, v) { this.attrs[k] = String(v); },
    getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; },
    hasAttribute(k) { return k in this.attrs; },
    removeAttribute(k) { delete this.attrs[k]; },
    addEventListener(type, fn) { (this._listeners[type] = this._listeners[type] || []).push(fn); },
    scrollIntoView() {},
    focus() {},
    // Depth-first walk, used by the query helpers and the counters below.
    walk(visit) {
      for (const c of this.children) { visit(c); c.walk(visit); }
    },
    querySelector(sel) { return this.querySelectorAll(sel)[0] || null; },
    querySelectorAll(sel) {
      const hits = [];
      const match = selectorMatcher(sel);
      this.walk((n) => { if (match(n)) hits.push(n); });
      hits.forEach = Array.prototype.forEach.bind(hits);
      return hits;
    },
  };
  // Real elements expose both; app.js uses childNodes to test "already filled".
  Object.defineProperty(node, 'childNodes', { get() { return node.children; } });
  Object.defineProperty(node, 'firstChild', { get() { return node.children[0] || null; } });
  Object.defineProperty(node, 'className', {
    get() { return [...node.classList._set].join(' '); },
    set(v) { node.classList._set = new Set(String(v).split(/\s+/).filter(Boolean)); },
  });
  Object.defineProperty(node, 'textContent', {
    get() { return node._text; },
    set(v) { node._text = String(v); node.children.length = 0; },
  });
  Object.defineProperty(node, 'innerHTML', {
    get() { return node._html; },
    set(v) { node._html = String(v); node.children.length = 0; },
  });
  return node;
}

/** Supports the selector shapes app.js actually uses. */
function selectorMatcher(sel) {
  sel = sel.trim();
  let m;
  if ((m = sel.match(/^\[([\w-]+)="([^"]*)"\]$/))) return (n) => n.getAttribute(m[1]) === m[2];
  if ((m = sel.match(/^\.([\w-]+)$/))) return (n) => n.classList.contains(m[1]);
  if ((m = sel.match(/^#([\w-]+)$/))) return (n) => n.attrs.id === m[1];
  if (/^[a-zA-Z]+$/.test(sel)) return (n) => n.tagName === sel.toUpperCase();
  return () => false;
}

function makeDocument(html) {
  const root = makeNode('html');
  const body = makeNode('body');
  root.appendChild(body);

  // Create a stub for every id="..." in the page source, so getElementById
  // finds the same elements the real page would have.
  // Carry over the `hidden` attribute: the modal starts hidden in the markup,
  // and a test that ignored that would pass whether or not the modal opened.
  const byId = new Map();
  for (const m of html.matchAll(/<[^>]*\bid="([^"]+)"[^>]*>/g)) {
    const el = makeNode('div');
    el.setAttribute('id', m[1]);
    el.hidden = /\shidden(\s|>|=)/.test(m[0]);
    byId.set(m[1], el);
    body.appendChild(el);
  }
  const pageMatch = html.match(/<body data-page="([^"]+)"/);
  if (pageMatch) body.setAttribute('data-page', pageMatch[1]);

  // The nav links are real elements app.js looks up by [data-nav="..."].
  for (const [, nav] of html.matchAll(/data-nav="([^"]+)"/g)) {
    const a = makeNode('a');
    a.setAttribute('data-nav', nav);
    body.appendChild(a);
  }

  return {
    body,
    createElement: makeNode,
    createTextNode: (t) => { const n = makeNode('#text'); n.textContent = t; return n; },
    getElementById: (id) => byId.get(id) || null,
    querySelector: (s) => root.querySelector(s),
    querySelectorAll: (s) => root.querySelectorAll(s),
    addEventListener() {},
  };
}

// ---- Run one page ---------------------------------------------------------

function runPage(name, query, act) {
  const html = fs.readFileSync(path.join(DIST, `${name}.html`), 'utf8');
  const document = makeDocument(html);
  const url = `https://example.test/${name}.html${query || ''}`;
  let replaced = null;
  // pushState and replaceState move the address, as in a browser, so a
  // scenario can click twice and see the second click read the first.
  const location = { href: url, replace(u) { replaced = String(u); } };
  const go = (_s, _t, u) => { if (u != null) location.href = String(new URL(String(u), location.href)); };

  const sandbox = {
    document,
    window: {
      location,
      history: { pushState: go, replaceState: go, back() {} },
      addEventListener() {},
      scrollTo() {},
    },
    URL,
    URLSearchParams,
    setTimeout: (fn) => { fn(); return 0; },
    clearTimeout() {},
    console,
    Date,
    Math,
    encodeURIComponent,
    decodeURIComponent,
    parseInt,
    JSON,
    Number,
    String,
    Object,
    Array,
  };
  sandbox.window.window = sandbox.window;
  sandbox.window.document = document;

  // data.js assigns to window.IDEAS_DATA; app.js reads it.
  const dataSrc = fs.readFileSync(path.join(DIST, 'data.js'), 'utf8');
  const appSrc = fs.readFileSync(path.join(DIST, 'app.js'), 'utf8');

  const names = Object.keys(sandbox);
  const run = new Function(...names, `${dataSrc}\n;\n${appSrc}`);
  run(...names.map((k) => sandbox[k]));
  const log = act ? act(document, location) : undefined;

  // What did it build?
  const counts = { card: 0, row: 0, check: 0, chip: 0, pill: 0, topiccard: 0, section: 0, jumpbarLink: 0, pagerBtn: 0, ideaLink: 0 };
  document.body.walk((n) => {
    if (n.classList.contains('idea-row')) counts.row += 1;
    if (n.tagName === 'INPUT' && n.getAttribute('type') === 'checkbox') counts.check += 1;
    if (n.classList.contains('pill')) counts.pill += 1;
    if (n.tagName === 'A' && /^\/ideas\/[^/]+\/$/.test(n.getAttribute('href') || '')) counts.ideaLink += 1;
    if (n.classList.contains('card')) counts.card += 1;
    if (n.classList.contains('chip')) counts.chip += 1;
    if (n.classList.contains('topiccard')) counts.topiccard += 1;
    if (n.classList.contains('section')) counts.section += 1;
    if (n.classList.contains('jumpbar__link')) counts.jumpbarLink += 1;
    if (n.classList.contains('pager__btn')) counts.pagerBtn += 1;
  });
  const modal = document.getElementById('modal');
  counts.modalOpen = !!modal && modal.hidden === false;
  counts.replaced = replaced;
  counts.resultText = document.getElementById('result-count')
    ? document.getElementById('result-count').textContent : '';
  counts.title = document.getElementById('browse-title')
    ? document.getElementById('browse-title').textContent : '';
  counts.total = parseInt(counts.resultText, 10);
  counts.href = location.href;
  counts.log = log;
  return counts;
}

// Fire a stub element's listeners, as a click or a change would.
function fire(node, type) { (node._listeners[type] || []).forEach((fn) => fn({ target: node })); }
function find(document, pred) { let hit = null; document.body.walk((n) => { if (!hit && pred(n)) hit = n; }); return hit; }

// How many public ideas a filter should find, worked out here from data.js.
const expected = (fn) => built.ideas.filter((i) => !i.placeholder && fn(i)).length;
const page1 = (n) => Math.min(24, n);

// ---- Expectations --------------------------------------------------------

const EXPECT = {
  'next-up': (c) => c.section >= 3 && c.card > 0 && c.jumpbarLink > 0 && c.ideaLink === c.card,
  // Rows, the Built only chip, a box for every facet value, a pager.
  browse: (c) => c.row === 24 && c.chip === 1 && c.check === built.for.length + built.topics.length +
    built.kinds.length + built.sizes.length && c.pagerBtn > 0 && c.ideaLink === c.row && c.total === built.ideas.length,
  topics: (c) => c.topiccard > 0,
};

// Scenarios that exercise what was actually added: filtering from the query
// string, and the deep link that makes the back button and sharing work.
const SCENARIOS = [
  { name: 'browse ?topic=music-and-audio', page: 'browse', query: '?topic=music-and-audio',
    check: (c) => c.row === 9 && c.title === 'Music & Audio' && c.pill === 1,
    why: 'expected the 9 Music & Audio ideas, a topic heading and one pill' },
  { name: 'browse ?q=chess', page: 'browse', query: '?q=chess',
    check: (c) => c.row > 0 && c.row < 24, why: 'expected a narrowed set of search hits' },
  { name: 'browse ?q=zzzznomatch', page: 'browse', query: '?q=zzzznomatch',
    check: (c) => c.row === 0, why: 'expected no rows' },
  // Several values in one facet are any-of; facets combine.
  { name: 'browse ?for=small-business,teams', page: 'browse', query: '?for=small-business,teams',
    check: (c) => c.total === expected((i) => i.for.includes('small-business') || i.for.includes('teams')) && c.pill === 2,
    why: 'expected small businesses or software teams' },
  { name: 'browse ?built=1&topic=accessibility', page: 'browse', query: '?built=1&topic=accessibility',
    check: (c) => c.total === expected((i) => i.implemented && i.topicSlug === 'accessibility') && c.total > 0,
    why: 'expected the built accessibility ideas' },
  { name: 'browse ?kind=research&size=research', page: 'browse', query: '?kind=research&size=research',
    check: (c) => c.total === expected((i) => i.kind === 'research' && i.size === 'research') && c.total > 0,
    why: 'expected open-ended research directions' },
  { name: 'browse ?sort=az', page: 'browse', query: '?sort=az',
    check: (c) => c.total === built.ideas.length && c.log && c.log[0] <= c.log[1], why: 'expected A to Z',
    act: (doc) => { const t = []; doc.body.walk((n) => { if (n.classList.contains('idea-row__title')) t.push(n.children[0].textContent); }); return t; } },
  // Links from before 1 Dec 2026 keep working, rewritten to the new filters.
  { name: 'browse ?for=more&page=2 (old)', page: 'browse', query: '?for=more&page=2',
    check: (c) => c.row === 24 && /page 2 of/.test(c.resultText) && /kind=teaching,assignment,side,research/.test(c.href),
    why: 'expected a full second page of the older kinds' },
  { name: 'browse ?status=implemented (old)', page: 'browse', query: '?status=implemented',
    check: (c) => c.total === expected((i) => i.implemented) && /built=1/.test(c.href) && !/status=/.test(c.href),
    why: 'expected the built ideas and a rewritten address' },
  // The Built chip: a second click turns it off again (owner, 1 Dec 2026).
  { name: 'browse Built chip twice', page: 'browse', query: '',
    act: (doc, loc) => {
      const chip = find(doc, (n) => n.classList.contains('chip'));
      fire(chip, 'click');
      const on = [chip.getAttribute('aria-pressed'), loc.href];
      fire(chip, 'click');
      return [on, [chip.getAttribute('aria-pressed'), loc.href]];
    },
    check: (c) => c.log[0][0] === 'true' && /built=1/.test(c.log[0][1]) && c.log[1][0] === 'false' &&
      !/built=/.test(c.log[1][1]) && c.total === built.ideas.length,
    why: 'expected on after one click, off and every idea after two' },
  { name: 'browse tick and untick a topic', page: 'browse', query: '',
    act: (doc, loc) => {
      const box = find(doc, (n) => n.getAttribute('data-facet') === 'topic' && n.getAttribute('value') === 'music-and-audio');
      box.checked = true; fire(box, 'change');
      const on = loc.href;
      box.checked = false; fire(box, 'change');
      return [on, loc.href];
    },
    check: (c) => /topic=music-and-audio/.test(c.log[0]) && !/topic=/.test(c.log[1]), why: 'expected the topic in and out of the address' },
  // Links shared before each idea had its own page go to that page.
  { name: 'next-up ?idea=<first>', page: 'next-up', query: null, deepLink: true,
    check: (c, id) => c.replaced === `/ideas/${id}/` && !c.modalOpen, why: 'expected a redirect to the idea page' },
  { name: 'browse ?idea=<first>', page: 'browse', query: null, deepLink: true,
    check: (c, id) => c.replaced === `/ideas/${id}/`, why: 'expected a redirect to the idea page' },
  { name: 'topics ?idea=<first>', page: 'topics', query: null, deepLink: true,
    check: (c, id) => c.replaced === `/ideas/${id}/`, why: 'expected a redirect to the idea page' },
  { name: 'next-up ?idea=nosuchidea', page: 'next-up', query: '?idea=nosuchidea',
    check: (c) => c.replaced === null && c.card > 0, why: 'expected an unknown id to stay on the page' },
];

// The built data: the expected counts and the deep-link scenarios read it.
const built = JSON.parse((() => {
  const raw = fs.readFileSync(path.join(DIST, 'data.js'), 'utf8');
  return raw.slice(raw.indexOf('{'), raw.lastIndexOf('}') + 1);
})());
const firstId = built.ideas.filter((i) => !i.placeholder)[0].id;

let failures = 0;
for (const page of ['next-up', 'browse', 'topics']) {
  try {
    const counts = runPage(page);
    const ok = EXPECT[page](counts);
    if (!ok) failures += 1;
    const detail = Object.entries(counts)
      .filter(([, v]) => v > 0)
      .map(([k, v]) => `${k} ${v}`)
      .join(', ') || 'nothing rendered';
    console.log(`${ok ? 'PASS' : 'FAIL'}  ${page.padEnd(7)} ${detail}`);
  } catch (err) {
    failures += 1;
    console.log(`FAIL  ${page.padEnd(7)} threw: ${err.message}`);
    if (process.env.VERBOSE) console.log(err.stack);
  }
}


// The public data must carry no working notes: those ship only in
// dist/notes/data.js, behind the password (netlify/edge-functions/notes-auth.js).
const PRIVATE_KEYS = ['scores', 'scoreRationale', 'problemEvidence', 'competitors', 'pricing',
  'revenueSketch', 'distribution', 'validationTest', 'moat', 'review', 'gateGap', 'confidence',
  'whyNow', 'founderFit', 'buyer', 'risks', 'complexity', 'tierKey'];
const leaked = built.ideas.filter((i) => PRIVATE_KEYS.some((k) => k in i) ||
  (i.mvpScope && ('buildEstimate' in i.mvpScope || 'outOfScope' in i.mvpScope)));
const notesRaw = fs.readFileSync(path.join(DIST, 'notes', 'data.js'), 'utf8');
const leakOk = leaked.length === 0 && notesRaw.includes('"scores"');
if (!leakOk) failures += 1;
console.log(`${leakOk ? 'PASS' : 'FAIL'}  public data has no working notes (${leaked.length} leaking), notes data keeps them`);

// One structure for every idea: who it is for, kind, size (unless built) and
// a topic family, and every topic in exactly one family.
const keysOf = (list) => new Set((list || []).map((x) => x.key));
const forKeys = keysOf(built.for), kindKeys = keysOf(built.kinds), sizeKeys = keysOf(built.sizes);
const famKeys = keysOf(built.families);
const famTopics = (built.families || []).flatMap((f) => f.topics.map((t) => t.name));
const unlabelled = built.ideas.filter((i) => !Array.isArray(i.for) || !i.for.length ||
  !i.for.every((f) => forKeys.has(f)) || !kindKeys.has(i.kind) || !famKeys.has(i.family) ||
  (i.implemented ? 'size' in i : !sizeKeys.has(i.size)));
const structureOk = unlabelled.length === 0 && famKeys.size >= 4 && !famKeys.has('more') &&
  famTopics.length === new Set(famTopics).size && (built.topics || []).every((t) => famTopics.includes(t.name));
if (!structureOk) failures += 1;
console.log(`${structureOk ? 'PASS' : 'FAIL'}  structure: ${famKeys.size} families, every idea has for, kind, family and size (${unlabelled.length} missing)` +
  (unlabelled.length ? `: ${unlabelled.slice(0, 3).map((i) => i.id).join(', ')}` : ''));

// One static page per public idea, with the shell, the breadcrumb, the
// canonical address and the build-this email, and none of the working notes.
const ideaDirs = fs.readdirSync(path.join(DIST, 'ideas'), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
const notesData = JSON.parse(notesRaw.slice(notesRaw.indexOf('{'), notesRaw.lastIndexOf('}') + 1));
const pageProblems = [];
let builtPages = 0;
let leadsChecked = 0;
const plain = (html) => html.replace(/<[^>]+>/g, ' ').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<')
  .replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
// Pages whose lead was a fragment or stopped at "vs." (review R2-2), and how
// their description starts.
const LEAD_CASES = {
  '2026-05-25-2': 'An instructor creates structured "AI experiments" in a dashboard',
  '2026-05-16-1': 'A web app where you paste or upload a lecture transcript',
  '2026-06-14-1': 'A web app where you write a short snippet of code',
  '2026-06-03-2': 'A web tool where professors upload 10-20 sample student submissions',
  '2026-06-05-2': 'A classroom tool where students complete paired programming tasks',
};
if (ideaDirs.length !== built.ideas.length) pageProblems.push(`${ideaDirs.length} pages for ${built.ideas.length} ideas`);
for (const idea of built.ideas) {
  const file = path.join(DIST, 'ideas', idea.id, 'index.html');
  if (!fs.existsSync(file)) { pageProblems.push(`no page for ${idea.id}`); continue; }
  const h = fs.readFileSync(file, 'utf8');
  const subject = encodeURIComponent(`${idea.implemented ? 'Something like ' : 'Build this: '}${idea.title} (${idea.id})`);
  const need = [
    [`<link rel="canonical" href="https://studio.hintwise.org/ideas/${idea.id}/" />`, 'canonical'],
    ['class="site-nav"', 'nav'], ['class="site-footer"', 'footer'], ['aria-label="Breadcrumb"', 'breadcrumb'],
    [`mailto:builder@hintwise.org?subject=${subject}`.replace(/'/g, '&#39;'), 'build-this email'],
    ['<meta name="description" content="', 'meta description'],
  ];
  if (idea.implemented && idea.url) need.push([`href="/apps/${idea.url.replace(/^https?:\/\//, '').split(/[./]/)[0]}/"`, 'app link']);
  for (const [text, what] of need) if (!h.includes(text)) pageProblems.push(`${idea.id}: no ${what}`);
  const full = notesData.ideas.find((x) => x.id === idea.id) || {};
  const secret = [].concat((full.competitors || []).map((c) => c.url), (full.problemEvidence || []).map((e) => e.url)).filter(Boolean);
  for (const u of secret) if (h.includes(u)) pageProblems.push(`${idea.id}: shows a working-notes link ${u}`);
  // A built idea's original write-up (description, key features) is the
  // owner's notes, as in the public pop-up: it often names the tech stack.
  // Its page shows the summary, the app's public notes and the public copy.
  if (idea.implemented) {
    builtPages += 1;
    const text = h.replace(/<[^>]+>/g, ' ').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ');
    const flat = (x) => String(x || '').replace(/\s+/g, ' ').trim();
    const desc = flat(full.description);
    const shownAnyway = [flat(full.summary), flat(full.public && full.public.summary), flat(full.publicNotes)];
    if (desc.length > 40 && text.includes(desc) && !shownAnyway.some((x) => x.includes(desc))) pageProblems.push(`${idea.id}: built page shows the description`);
    for (const f of full.keyFeatures || []) {
      const ft = flat(typeof f === 'string' ? f : (f && (f.name || f.title)));
      if (ft.length > 20 && text.includes(ft) && !shownAnyway.some((x) => x.includes(ft))) pageProblems.push(`${idea.id}: built page shows a key feature`);
    }
    if (/What the idea asked for|The features it asked for/.test(h)) pageProblems.push(`${idea.id}: built page has the write-up headings`);
  }
  // The lead is whole sentences (review R1-2, R2-2): it starts like a
  // sentence, ends on . ! or ?, not on "vs." or "e.g.", and no section
  // repeats it or starts mid-sentence. The five pages of round 2 by name.
  const lm = h.match(/<p class="ideapage__lead">([\s\S]*?)<\/p>/);
  const lead = lm ? plain(lm[1]) : '';
  if (lead) {
    leadsChecked += 1;
    if (!/^["“'(A-Z0-9]/.test(lead)) pageProblems.push(`${idea.id}: lead starts mid-sentence: ${lead.slice(0, 20)}`);
    if (!/[.!?]["”')\]]*$/.test(lead) || /\b(vs|e\.g|i\.e|etc)\.$/.test(lead)) pageProblems.push(`${idea.id}: lead stops mid-sentence: ${lead.slice(-20)}`);
    for (const [, head, body] of h.matchAll(/<section><h2>([^<]*)<\/h2>([\s\S]*?)<\/section>/g)) {
      const text = plain(body);
      if (lead.length > 40 && text.includes(lead)) pageProblems.push(`${idea.id}: ${head} repeats the lead`);
      if (/^(The problem|Who it is for|What it would do|What it does)$/.test(head) && /^[a-z]/.test(text)) pageProblems.push(`${idea.id}: ${head} starts mid-sentence`);
    }
  }
  // A cut-down summary leads with the description's own opening, and the
  // rest of the description follows once, not the whole of it again.
  const desc = plain(String(full.description || ''));
  if (lead && full.summaryDerived && !idea.implemented && !(idea.public && idea.public.summary) && desc) {
    if (!desc.startsWith(lead)) pageProblems.push(`${idea.id}: lead is not the start of the description`);
    const what = (h.match(/<section><h2>What it would do<\/h2>([\s\S]*?)<\/section>/) || [])[1];
    if (what && plain(what).includes(desc.slice(0, 60))) pageProblems.push(`${idea.id}: What it would do repeats the description`);
  }
  const named = LEAD_CASES[idea.id];
  if (named && !(lead.startsWith(named) && lead.length > named.length + 40)) pageProblems.push(`${idea.id}: lead is not the description's opening (${lead.slice(0, 40)})`);
}
for (const id of Object.keys(LEAD_CASES)) if (!built.ideas.some((i) => i.id === id)) pageProblems.push(`${id}: no such idea any more`);
const pagesOk = pageProblems.length === 0;
if (!pagesOk) failures += 1;
console.log(`${pagesOk ? 'PASS' : 'FAIL'}  idea pages: ${ideaDirs.length} written (${builtPages} built: no original write-up allowed), ${leadsChecked} whole leads, ${pageProblems.length} problems` +
  (pageProblems.length ? `: ${pageProblems.slice(0, 4).join('; ')}` : ''));

// The HintWise light and dark switch, copied unchanged from claude-built-apps
// platform/src/theme (README, "The values"; scripts/theme-audit.mjs there
// checks the live site against the same two values). On every page: the head
// snippet first in <head>, before any stylesheet; hw-theme.js; the button in
// the header. And the stylesheet's two dark blocks are the same.
const crypto = require('crypto');
const HW_THEME_SHA256 = '8e78682bb6c0f0a30c20687122363ec3a5bf020df14faaa5235a99d065d71d9c';
const THEME_INIT_CSP = "'sha256-GhyjaPQKUCt6Zif2GMbTG7M6cUY6iW77/obk7CBvquk='";
const sha = (buf, enc) => crypto.createHash('sha256').update(buf).digest(enc);
const themeProblems = [];
if (sha(fs.readFileSync(path.join(DIST, 'hw-theme.js')), 'hex') !== HW_THEME_SHA256) themeProblems.push('hw-theme.js differs from the platform copy');
const htmlFiles = [];
(function walk(dir) {
  for (const d of fs.readdirSync(dir, { withFileTypes: true })) {
    const f = path.join(dir, d.name);
    if (d.isDirectory()) walk(f); else if (d.name.endsWith('.html')) htmlFiles.push(f);
  }
})(DIST);
for (const f of htmlFiles) {
  const h = fs.readFileSync(f, 'utf8');
  const head = h.slice(0, h.indexOf('</head>'));
  const m = head.match(/<script>([^<]*'hw-theme'[^<]*)<\/script>/);
  const rel = path.relative(DIST, f);
  if (!m || `'sha256-${sha(m[1], 'base64')}'` !== THEME_INIT_CSP) { themeProblems.push(`${rel}: head snippet missing or changed`); continue; }
  const sheet = head.search(/<link[^>]+stylesheet|<style/);
  if (sheet !== -1 && head.indexOf(m[0]) > sheet) themeProblems.push(`${rel}: head snippet after a stylesheet`);
  if (!head.includes('<script defer src="/hw-theme.js"></script>')) themeProblems.push(`${rel}: no hw-theme.js`);
  if (!/<header class="site-nav">[\s\S]*?<hw-theme-toggle><\/hw-theme-toggle>[\s\S]*?<\/header>/.test(h)) themeProblems.push(`${rel}: no switch in the header`);
}
const cssSrc = fs.readFileSync(path.join(DIST, 'styles.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const darkBlock = (re) => (cssSrc.match(re) || [])[1];
const attrDark = darkBlock(/@media screen \{\s*:root\[data-theme="dark"\]\s*\{([^}]*)\}/);
const deviceDark = darkBlock(/@media screen and \(prefers-color-scheme: dark\) \{\s*:root:not\(\[data-theme="light"\]\)\s*\{([^}]*)\}/);
if (!attrDark || attrDark.replace(/\s+/g, ' ') !== (deviceDark || '').replace(/\s+/g, ' ')) themeProblems.push('styles.css: the two dark blocks differ or are missing');
const themeOk = themeProblems.length === 0;
if (!themeOk) failures += 1;
console.log(`${themeOk ? 'PASS' : 'FAIL'}  theme switch on ${htmlFiles.length} pages, ${themeProblems.length} problems` +
  (themeProblems.length ? `: ${themeProblems.slice(0, 4).join('; ')}` : ''));

// Sizes are scope words on public pages, never a duration (owner's default,
// 2026-12-01): the facet, the row tags and the labels box take their words
// from data.js, and none of them may say "A weekend", "One to two weeks" or
// "Several weeks". The owner's notes keep the effort tiers.
const SIZE_WORDS = ['Small', 'Medium', 'Large', 'Research'];
const DURATIONS = ['A weekend', 'One to two weeks', 'Several weeks'];
const sizeProblems = [];
for (const s of built.sizes || []) if (!SIZE_WORDS.includes(s.label)) sizeProblems.push(`data.js size label "${s.label}"`);
const publicJs = fs.readFileSync(path.join(DIST, 'app.js'), 'utf8');
for (const d of DURATIONS) if (publicJs.includes(d)) sizeProblems.push(`app.js says "${d}"`);
let sizeLabels = 0;
for (const f of htmlFiles.filter((x) => !path.relative(DIST, x).startsWith('notes'))) {
  const h = fs.readFileSync(f, 'utf8');
  for (const m of h.matchAll(/class="tag tag--size">([^<]*)<|href="\/browse\.html\?size=[^"]*">([^<]*)</g)) {
    sizeLabels += 1;
    const word = m[1] || m[2];
    if (!SIZE_WORDS.includes(word) || DURATIONS.includes(word)) sizeProblems.push(`${path.relative(DIST, f)}: size "${word}"`);
  }
}
// The keys too (review R2-1): the effort tier (weekend, 1-2-weeks,
// multi-week) is the owner's notes, so no public file outside dist/notes/
// carries it as a size value or in a link.
const TIER_KEYS = /"size"\s*:\s*"(weekend|1-2-weeks|multi-week)"|[?&]size=[^"'&\s]*\b(weekend|1-2-weeks|multi-week)\b|"key"\s*:\s*"(weekend|1-2-weeks|multi-week)"/;
let tierFiles = 0;
(function walkPublic(dir) {
  for (const d of fs.readdirSync(dir, { withFileTypes: true })) {
    const f = path.join(dir, d.name);
    if (d.isDirectory()) { if (path.relative(DIST, f) !== 'notes') walkPublic(f); continue; }
    if (!/\.(html|js|json|xml|txt)$/.test(d.name)) continue;
    tierFiles += 1;
    const m = fs.readFileSync(f, 'utf8').match(TIER_KEYS);
    if (m) sizeProblems.push(`${path.relative(DIST, f)}: tier key ${m[0]}`);
  }
})(DIST);
for (const s of built.sizes || []) if (!['small', 'medium', 'large', 'research'].includes(s.key)) sizeProblems.push(`data.js size key "${s.key}"`);
const sizeOk = sizeProblems.length === 0 && sizeLabels > 0;
if (!sizeOk) failures += 1;
console.log(`${sizeOk ? 'PASS' : 'FAIL'}  sizes in scope words: ${sizeLabels} size labels on public pages, ${tierFiles} public files without tier keys, ${sizeProblems.length} problems` +
  (sizeProblems.length ? `: ${sizeProblems.slice(0, 4).join('; ')}` : ''));

// The HintWise Studio pages are static HTML written by build-studio.js.
const home = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
const appsHtml = fs.readFileSync(path.join(DIST, 'apps', 'index.html'), 'utf8');
const appCards = (appsHtml.match(/class="app-card"/g) || []).length;
const appPages = fs.readdirSync(path.join(DIST, 'apps'), { withFileTypes: true }).filter((d) => d.isDirectory()).length;
const features = (home.match(/class="feature"/g) || []).length;
const studioOk = features === 6 && appCards >= built.ideas.filter((i) => i.implemented).length && appPages === appCards;
if (!studioOk) failures += 1;
console.log(`${studioOk ? 'PASS' : 'FAIL'}  studio: ${features} featured on home, ${appCards} app cards, ${appPages} app pages`);
const oldLinks = [home, appsHtml, fs.readFileSync(path.join(DIST, 'data.js'), 'utf8')]
  .join('\n').match(/https?:\/\/[a-z0-9-]+\.pisan\.me/g) || [];
if (oldLinks.length) failures += 1;
console.log(`${oldLinks.length ? 'FAIL' : 'PASS'}  no pisan.me app links on public pages (${oldLinks.length} found)`);

console.log('');
for (const s of SCENARIOS) {
  const query = s.deepLink ? `?idea=${encodeURIComponent(firstId)}` : s.query;
  try {
    const counts = runPage(s.page, query, s.act);
    const ok = s.check(counts, firstId);
    if (!ok) failures += 1;
    const shown = (c) => (s.page === 'browse' ? `${c.total} ideas, ${c.row} rows` : `card ${c.card}`);
    const detail = ok ? (counts.replaced ? `to ${counts.replaced}` : shown(counts)) : `${s.why}; got ${shown(counts)}, ` +
      `title ${JSON.stringify(counts.title)}, modal ${counts.modalOpen}, redirect ${counts.replaced}, address ${counts.href}, log ${JSON.stringify(counts.log)}`;
    console.log(`${ok ? 'PASS' : 'FAIL'}  ${s.name.padEnd(30)} ${detail}`);
  } catch (err) {
    failures += 1;
    console.log(`FAIL  ${s.name.padEnd(30)} threw: ${err.message}`);
    if (process.env.VERBOSE) console.log(err.stack);
  }
}

if (failures) {
  console.log(`\n${failures} page(s) failed. Run with VERBOSE=1 for stack traces.`);
  process.exit(1);
}
console.log('\nOK: all pages rendered and all scenarios passed.');
