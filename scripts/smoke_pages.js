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

function runPage(name, query) {
  const html = fs.readFileSync(path.join(DIST, `${name}.html`), 'utf8');
  const document = makeDocument(html);
  const url = `https://example.test/${name}.html${query || ''}`;
  let replaced = null;

  const sandbox = {
    document,
    window: {
      location: { href: url, replace(u) { replaced = String(u); } },
      history: { pushState() {}, replaceState() {}, back() {} },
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

  // What did it build?
  const counts = { card: 0, chip: 0, topiccard: 0, section: 0, jumpbarLink: 0, pagerBtn: 0, ideaLink: 0 };
  document.body.walk((n) => {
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
  return counts;
}

// ---- Expectations --------------------------------------------------------

const EXPECT = {
  'next-up': (c) => c.section >= 3 && c.card > 0 && c.jumpbarLink > 0 && c.ideaLink === c.card,
  browse: (c) => c.card > 0 && c.chip > 0 && c.pagerBtn > 0,
  topics: (c) => c.topiccard > 0,
};

// Scenarios that exercise what was actually added: filtering from the query
// string, and the deep link that makes the back button and sharing work.
const SCENARIOS = [
  { name: 'browse ?topic=music-and-audio', page: 'browse', query: '?topic=music-and-audio',
    check: (c) => c.card === 9 && c.title === 'Music & Audio',
    why: 'expected the 9 Music & Audio ideas and a topic heading' },
  { name: 'browse ?q=chess', page: 'browse', query: '?q=chess',
    check: (c) => c.card > 0 && c.card < 24, why: 'expected a narrowed set of search hits' },
  { name: 'browse ?for=more&page=2', page: 'browse', query: '?for=more&page=2',
    check: (c) => c.card === 24 && /page 2 of/.test(c.resultText), why: 'expected a full second page' },
  { name: 'browse ?q=zzzznomatch', page: 'browse', query: '?q=zzzznomatch',
    check: (c) => c.card === 0, why: 'expected no cards' },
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

// The deep-link scenario needs a real idea id out of the built data.
const built = JSON.parse((() => {
  const raw = fs.readFileSync(path.join(DIST, 'data.js'), 'utf8');
  return raw.slice(raw.indexOf('{'), raw.lastIndexOf('}') + 1);
})());
const firstId = built.ideas.filter((i) => !i.placeholder)[0].id;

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
}
const pagesOk = pageProblems.length === 0;
if (!pagesOk) failures += 1;
console.log(`${pagesOk ? 'PASS' : 'FAIL'}  idea pages: ${ideaDirs.length} written, ${pageProblems.length} problems` +
  (pageProblems.length ? `: ${pageProblems.slice(0, 4).join('; ')}` : ''));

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
    const counts = runPage(s.page, query);
    const ok = s.check(counts, firstId);
    if (!ok) failures += 1;
    const detail = ok ? (counts.replaced ? `to ${counts.replaced}` : `card ${counts.card}`) : `${s.why}; got card ${counts.card}, ` +
      `title ${JSON.stringify(counts.title)}, modal ${counts.modalOpen}, redirect ${counts.replaced}`;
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
