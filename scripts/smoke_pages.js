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

// Each page: its file in dist/, the data scripts it loads before app.js, and
// what runs first (the notes page sets NOTES_MODE inline).
const PAGES = {
  'next-up': { file: 'next-up.html', data: ['data.js', 'apps-data.js'] },
  browse: { file: 'browse.html', data: ['data.js'] },
  topics: { file: 'topics.html', data: ['data.js'] },
  notes: { file: 'notes/index.html', data: ['notes/data.js'], pre: 'window.NOTES_MODE = true;' },
  apps: { file: 'apps/index.html', data: ['apps-data.js'] },
};

// `shelf` puts another shelf in data.js than the built one, null for none.
function runPage(name, query, act, shelf) {
  const spec = PAGES[name];
  const html = fs.readFileSync(path.join(DIST, spec.file), 'utf8');
  const document = makeDocument(html);
  let cur = new URL(`https://example.test/${spec.file}${query || ''}`);
  let replaced = null;
  // pushState and replaceState move the address, as in a browser, so a
  // scenario can click twice and see the second click read the first.
  const location = {
    get href() { return cur.href; },
    set href(v) { cur = new URL(String(v), cur.href); },
    get pathname() { return cur.pathname; },
    get search() { return cur.search; },
    get hash() { return cur.hash; },
    replace(u) { replaced = String(u); },
  };
  const go = (_s, _t, u) => { if (u != null) cur = new URL(String(u), cur.href); };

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

  // data.js assigns to window.IDEAS_DATA, apps-data.js to window.APPS_DATA;
  // app.js reads them.
  const dataSrc = spec.data.map((f) => fs.readFileSync(path.join(DIST, f), 'utf8')).join('\n;\n') +
    (shelf === undefined ? '' : `\n;\nwindow.IDEAS_DATA.shelf = ${JSON.stringify(shelf || undefined)};`);
  const appSrc = fs.readFileSync(path.join(DIST, 'app.js'), 'utf8');

  const names = Object.keys(sandbox);
  const run = new Function(...names, `${spec.pre || ''}\n${dataSrc}\n;\n${appSrc}`);
  run(...names.map((k) => sandbox[k]));
  const log = act ? act(document, location) : undefined;

  // What did it build?
  const counts = { card: 0, row: 0, check: 0, chip: 0, pill: 0, topiccard: 0, section: 0, jumpbarLink: 0, pagerBtn: 0, ideaLink: 0,
    ttile: 0, whoBtn: 0, whoOn: 0, fam: 0, topicLink: 0, appCard: 0, shownChecks: 0 };
  document.body.walk((n) => {
    if (n.classList.contains('app-card')) counts.appCard += 1;
    if (n.classList.contains('check') && !n.hidden) counts.shownChecks += 1;
    if (n.classList.contains('ttile')) counts.ttile += 1;
    if (n.classList.contains('who__btn')) { counts.whoBtn += 1; if (n.getAttribute('aria-pressed') === 'true') counts.whoOn += 1; }
    if (n.classList.contains('fam')) counts.fam += 1;
    if (n.tagName === 'A' && /^\/topics\/[^/]+\/$/.test(n.getAttribute('href') || '')) counts.topicLink += 1;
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
  counts.meta = document.getElementById('map-meta') ? document.getElementById('map-meta').textContent : '';
  counts.tab = document.getElementById('tab-other') ? document.getElementById('tab-other').getAttribute('href') : '';
  counts.doc = document;
  counts.href = location.href;
  counts.log = log;
  return counts;
}

// The shelf (ideas/shelf.json): the ideas a bare browse.html opens with. Null
// when the file is gone, and then browse.html lists every idea.
const shelfIds = () => (built.shelf ? built.shelf.map((s) => s.id) : null);
const homeTotal = () => (built.shelf || built.ideas).length;
// The ideas the page's rows link to, in order.
const rowIds = (c) => {
  const ids = [];
  c.doc.body.walk((n) => {
    const m = n.tagName === 'A' && n.parentNode && n.parentNode.classList.contains('idea-row__title') && /^\/ideas\/([^/]+)\/$/.exec(n.getAttribute('href') || '');
    if (m) ids.push(m[1]);
  });
  return ids;
};
// What an element shows: its own text and its children's.
const textOf = (n) => (n ? (n._text || '') + n.children.map(textOf).join('') : '');
// The title, summary and first 30 seconds each row shows, in order.
const rowTexts = (c) => {
  const rows = [];
  c.doc.body.walk((n) => {
    if (n.classList.contains('idea-row')) rows.push(['.idea-row__title', '.idea-row__summary', '.idea-row__first'].map((s) => textOf(n.querySelector(s))));
  });
  return rows;
};
// What a row of the full list shows for an idea, and what its card on the
// shelf shows: the shelf's pitch and first 30 seconds where it has them.
const listRow = (i) => [i.title, (i.implemented && i.appBlurb) || (i.public && i.public.summary) || i.summary || '',
  !i.implemented && i.firstThirtySeconds ? `First 30 seconds: ${i.firstThirtySeconds}` : ''];
const shelfRow = (s) => {
  const i = built.ideas.find((x) => x.id === s.id);
  const first = i.firstThirtySeconds || s.firstThirtySeconds;
  return [i.title, s.pitch || listRow(i)[1], first ? `First 30 seconds: ${first}` : ''];
};
// Whether an idea's own words, without the shelf's, hold every word of a query.
const ownHas = (i, q) => {
  const text = [i.title, i.summary, i.public && i.public.summary, i.appBlurb, i.description, i.firstThirtySeconds, i.topic].join(' ').toLowerCase();
  return q.toLowerCase().split(/\s+/).every((w) => text.includes(w));
};
const saidHas = (i, q) => { const s = (built.shelf || []).find((x) => x.id === i.id); return !!s && ownHas({ title: `${s.pitch || ''} ${s.firstThirtySeconds || ''}` }, q); };
const foundRow = (i, q) => (ownHas(i, q) ? listRow(i) : shelfRow(built.shelf.find((s) => s.id === i.id)));
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const TAB = { shelf: 'Ideas to start with \u00b7 HintWise Studio', all: 'Browse all ideas \u00b7 HintWise Studio' };
// The full list as browse.html showed it before the shelf: every idea,
// newest first, 24 rows a page.
const newestFirst = () => built.ideas.slice().sort((a, b) => b.date.localeCompare(a.date) || (b.n || 0) - (a.n || 0)).map((i) => i.id);
const isFullList = (c, page = 1, ids = newestFirst()) => c.total === built.ideas.length && c.title === 'Browse all ideas' &&
  c.pagerBtn > 0 && rowIds(c).join() === ids.slice((page - 1) * 24, page * 24).join() &&
  c.doc.getElementById('sort-box').hidden === false && (!built.shelf || c.doc.title === TAB.all) &&
  same(rowTexts(c), ids.slice((page - 1) * 24, page * 24).map((id) => listRow(built.ideas.find((i) => i.id === id))));
const isShelf = (c) => rowIds(c).join() === shelfIds().join() && c.pagerBtn === 0 && c.title === 'Ideas to start with' &&
  c.doc.title === TAB.shelf && same(rowTexts(c), built.shelf.map(shelfRow));
// The last section of the map for the people picked: the first six ideas of
// the shelf for them, in the shelf's words and uncut; without one, the newest.
// The heading and the link say which, and the link goes there.
const isMapEnd = (c, sel = [], shelf = built.shelf) => {
  const ideaOf = (id) => built.ideas.find((i) => i.id === id);
  const isFor = (id) => !sel.length || ideaOf(id).for.some((f) => sel.includes(f));
  const start = (shelf || []).filter((s) => isFor(s.id)).slice(0, 6);
  const who = sel.length ? ` for ${sel.map((k) => built.for.find((f) => f.key === k).label.toLowerCase()).join(' or ')}` : '';
  const ids = start.length ? start.map((s) => s.id) : newestFirst().filter(isFor).slice(0, 6);
  const link = c.doc.getElementById('newest-all');
  return ids.length > 0 && rowIds(c).join() === ids.join() && c.row === ids.length &&
    same(rowTexts(c), start.length ? start.map(shelfRow) : ids.map((id) => listRow(ideaOf(id)))) &&
    c.doc.getElementById('newest-box').hidden === false &&
    c.doc.getElementById('newest').classList.contains('idea-rows--shelf') === start.length > 0 &&
    c.doc.getElementById('newest-title').textContent === (start.length ? 'Ideas to start with' : 'Newest ideas') + who &&
    `${link.getAttribute('href')} ${link.textContent}` === (sel.length ? `browse.html?for=${sel.join(',')} All ideas${who}, newest first \u2192`
      : shelf ? `browse.html All ${shelf.length} ideas to start with \u2192` : 'browse.html?all=1 All ideas, newest first \u2192');
};
const isHome = (c) => (built.shelf ? isShelf(c) : isFullList(c));
// Tick a filter, then act on the page.
const tick = (doc, value, on = true) => {
  const box = find(doc, (n) => n.getAttribute('data-facet') && n.getAttribute('value') === value);
  box.checked = on; fire(box, 'change');
};
const sortBy = (doc, how) => { const s = doc.getElementById('sort'); s.value = how; fire(s, 'change'); };
const clearAll = (doc) => fire(doc.getElementById('activebar').children.slice(-1)[0], 'click');

// Fire a stub element's listeners, as a click or a change would.
function fire(node, type) { (node._listeners[type] || []).forEach((fn) => fn({ target: node })); }
function find(document, pred) { let hit = null; document.body.walk((n) => { if (!hit && pred(n)) hit = n; }); return hit; }

// How many public ideas a filter should find, worked out here from data.js.
const expected = (fn) => built.ideas.filter((i) => !i.placeholder && fn(i)).length;
const page1 = (n) => Math.min(24, n);

// Which apps a search should find, worked out here from apps-data.js with a
// matcher of our own that reads the fields the Apps page's search is written
// to read (web/app.js, appsCatalog().hay, since review R3-2):
//   a.title + ' ' + a.blurb + ' ' + (a.forWhom || '') + ' ' + a.topic + ' ' +
//   labelOf('kind', a.kind) + ' ' + (a.for || []).map(labelOf('for', f)).join(' ')
// and keeps an app when every word of the query is in it, case aside
// (matches()). The counts follow the catalog as apps join it.
const appLabel = (list, key) => ((apps[list] || []).find((x) => x.key === key) || {}).label || key;
const appsFound = (q) => {
  const ws = q.toLowerCase().split(/\s+/).filter(Boolean);
  return apps.apps.filter((a) => {
    const hay = [a.title, a.blurb, a.forWhom || '', a.topic, appLabel('kinds', a.kind),
      ...(a.for || []).map((f) => appLabel('for', f))].join(' ').toLowerCase();
    return ws.every((w) => hay.includes(w));
  }).map((a) => a.slug).sort();
};
// The apps the page shows: the slugs its cards link to (/apps/<slug>/).
const appsShown = (c) => {
  const slugs = new Set();
  c.doc.body.walk((n) => {
    const m = n.tagName === 'A' && /^\/apps\/([^/]+)\/$/.exec(n.getAttribute('href') || '');
    if (m) slugs.add(m[1]);
  });
  return [...slugs].sort();
};
// A search shows exactly the apps the matcher finds, and at least one.
const searchFinds = (c, q) => {
  const want = appsFound(q);
  return want.length > 0 && c.total === want.length && c.appCard === want.length &&
    JSON.stringify(appsShown(c)) === JSON.stringify(want);
};

// ---- Expectations --------------------------------------------------------

const EXPECT = {
  // The topic map: six who buttons, four families, a tile and a page link
  // per topic, the first six ideas of the shelf.
  'next-up': (c) => c.whoBtn === built.for.length && c.fam === built.families.length && c.ttile === built.topics.length &&
    c.topicLink === built.topics.length && isMapEnd(c) && c.ideaLink === c.row && c.whoOn === 0 &&
    c.meta === `${apps.apps.length} apps and ${built.ideas.length} ideas, in ${built.topics.length} topics`,
  // The Apps page: every app as a card, a box for each facet value, the
  // ones no app carries (researchers, makers, a topic with no app) hidden.
  apps: (c) => c.appCard === apps.apps.length && c.total === apps.apps.length && c.pagerBtn === 0 && c.chip === 0 &&
    c.check === apps.for.length + built.topics.length + apps.kinds.length &&
    c.shownChecks === new Set(apps.apps.flatMap((a) => a.for)).size + new Set(apps.apps.map((a) => a.topicSlug)).size + new Set(apps.apps.map((a) => a.kind)).size &&
    c.tab === '/browse.html',
  // The owner's notes keep the old Next up page: sections by audience.
  notes: (c) => c.section >= 3 && c.card > 0 && c.jumpbarLink > 0,
  // Rows (the shelf, or every idea with a pager when there is none), the
  // Built only chip, a box for every facet value.
  browse: (c) => isHome(c) && c.chip === 1 && c.check === built.for.length + built.topics.length +
    built.kinds.length + built.sizes.length && c.ideaLink === c.row && c.total === homeTotal(),
  topics: (c) => c.topiccard === built.topics.length && c.topicLink === built.topics.length,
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
      !/built=/.test(c.log[1][1]) && isHome(c),
    why: 'expected on after one click, off and the page it started from after two' },
  { name: 'browse tick and untick a topic', page: 'browse', query: '',
    act: (doc, loc) => {
      const box = find(doc, (n) => n.getAttribute('data-facet') === 'topic' && n.getAttribute('value') === 'music-and-audio');
      box.checked = true; fire(box, 'change');
      const on = loc.href;
      box.checked = false; fire(box, 'change');
      return [on, loc.href];
    },
    check: (c) => /topic=music-and-audio/.test(c.log[0]) && !/topic=/.test(c.log[1]), why: 'expected the topic in and out of the address' },
  // The shelf: every address that worked before it shows what it showed.
  { name: 'browse ?all=1', page: 'browse', query: '?all=1',
    check: (c) => isFullList(c), why: 'expected every idea, newest first, 24 a page' },
  { name: 'browse ?page=2 (before the shelf)', page: 'browse', query: '?page=2',
    check: (c) => isFullList(c, 2), why: 'expected the second page of every idea' },
  { name: 'browse ?page=2, then page 1', page: 'browse', query: '?page=2',
    act: (doc) => fire(find(doc, (n) => n.classList.contains('pager__btn') && n.textContent === '1'), 'click'),
    check: (c) => isFullList(c), why: 'expected the first page of every idea, not the shelf' },
  { name: 'browse ?sort=old (before the shelf)', page: 'browse', query: '?sort=old',
    check: (c) => isFullList(c, 1, newestFirst().reverse()), why: 'expected every idea, oldest first' },
  { name: 'browse ?sort=new', page: 'browse', query: '?sort=new', check: (c) => isFullList(c), why: 'expected every idea' },
  { name: 'browse ?q= (an empty search)', page: 'browse', query: '?q=', check: (c) => isFullList(c), why: 'expected every idea' },
  { name: 'browse ?topic=nosuchtopic', page: 'browse', query: '?topic=nosuchtopic', check: (c) => isFullList(c), why: 'expected every idea' },
  { name: 'browse ?idea=nosuchidea (before the shelf)', page: 'browse', query: '?idea=nosuchidea',
    check: (c) => c.replaced === null && isFullList(c), why: 'expected every idea' },
  { name: 'browse ?idea= (empty)', page: 'browse', query: '?idea=', check: (c) => isFullList(c), why: 'expected every idea' },
  { name: 'browse ?utm_source=x', page: 'browse', query: '?utm_source=x', check: (c) => isHome(c), why: 'expected the page as without a query' },
  // A search typed on the shelf looks through every idea, and clearing it
  // brings the shelf back.
  { name: 'browse search from the shelf', page: 'browse', query: '',
    act: (doc, loc) => {
      const off = built.ideas.find((i) => !(shelfIds() || []).includes(i.id) && !i.implemented);
      const box = doc.getElementById('q');
      box.value = off.title; fire(box, 'input');
      const hits = []; doc.body.walk((n) => { if (n.tagName === 'A') hits.push(n.getAttribute('href')); });
      const found = [hits.includes(`/ideas/${off.id}/`), doc.getElementById('no-results').hidden, /[?&]q=/.test(loc.href), doc.getElementById('q-hint').textContent];
      fire(doc.getElementById('q-clear'), 'click');
      return found;
    },
    check: (c) => c.log.slice(0, 3).every(Boolean) && isHome(c) && !/\?/.test(c.href) &&
      (!built.shelf || c.log[3] === `Search and filters look through all ${built.ideas.length} ideas.`),
    why: 'expected an idea that is not on the shelf to be found, then the first view back' },
  { name: 'browse ?all=1 with a filter, then Clear all', page: 'browse', query: '?all=1&topic=music-and-audio',
    act: clearAll,
    check: (c) => isFullList(c) && (!built.shelf || /\?all=1$/.test(c.href)), why: 'expected every idea again' },
  // Clearing goes back to where the visitor started, sorted or not (review
  // RSH.1-2): the shelf from the shelf, the full list from the full list.
  { name: 'browse filter, then Clear all', page: 'browse', query: '',
    act: (doc) => { tick(doc, 'educators'); clearAll(doc); },
    check: (c) => isHome(c) && !/\?/.test(c.href), why: 'expected the first view back' },
  ...(() => {
    // Without a shelf the sort order stays, as it did before the shelf.
    const back = (c) => (built.shelf ? isShelf(c) && !/\?/.test(c.href) : isFullList(c, 1, newestFirst().reverse()));
    const why = 'expected the first view back';
    return [
      { name: 'browse filter, sort, then Clear all', page: 'browse', query: '',
        act: (doc) => { tick(doc, 'educators'); sortBy(doc, 'old'); clearAll(doc); }, check: back, why },
      { name: 'browse filter, sort, then untick', page: 'browse', query: '',
        act: (doc) => { tick(doc, 'educators'); sortBy(doc, 'old'); tick(doc, 'educators', false); }, check: back, why },
      { name: 'browse search, sort, then clear it', page: 'browse', query: '?q=quiz',
        act: (doc) => { sortBy(doc, 'old'); fire(doc.getElementById('q-clear'), 'click'); }, check: back, why },
    ];
  })(),
  { name: 'browse ?all=1, filter, sort, Clear all', page: 'browse', query: '?all=1',
    act: (doc) => { tick(doc, 'educators'); sortBy(doc, 'old'); clearAll(doc); },
    check: (c) => isFullList(c, 1, newestFirst().reverse()), why: 'expected every idea, still oldest first' },
  // The search reads the shelf's own words too (review RSH.1-6, RSH.F1-2): the
  // whole pitch of each card, and its whole first 30 seconds, finds its idea,
  // shown with those words unless its own hold them all. Every other idea and
  // row is as without them.
  { name: 'browse search for a card\'s texts', page: 'browse', query: '',
    act: () => (built.shelf || []).flatMap((s) => [s.pitch, s.firstThirtySeconds].filter(Boolean).map((text) => {
      const c = runPage('browse', `?q=${encodeURIComponent(text)}`);
      return [s.id, text, rowTexts(c)[rowIds(c).indexOf(s.id)] || null, c.doc.title];
    })),
    check: (c) => c.log.every(([id, text, row, title]) => title === TAB.all && same(row, foundRow(built.ideas.find((i) => i.id === id), text))),
    why: 'expected each card found by its pitch and by its first 30 seconds, with its words in the row' },
  ...['quiz', 'question', 'korean', 'picture'].map((q) => ({
    name: `browse ?q=${q}, own words and shelf's`, page: 'browse', query: `?q=${q}`,
    check: (c) => {
      const want = newestFirst().map((id) => built.ideas.find((i) => i.id === id)).filter((i) => ownHas(i, q) || saidHas(i, q));
      return c.total === want.length && same(rowTexts(c), want.slice(0, 24).map((i) => foundRow(i, q)));
    },
    why: 'expected the ideas whose own words match as before, and those the shelf describes in these words' })),
  { name: 'browse links between shelf and list', page: 'browse', query: '',
    act: (doc) => ['shelf-switch', 'shelf-more', 'shelf-all', 'sort-box', 'q-hint', 'browse-sub'].map((id) => {
      const n = doc.getElementById(id); return [n.hidden, n.getAttribute('href'), n.textContent];
    }),
    check: (c) => {
      const [sw, more, all, sort, hint, sub] = c.log;
      if (!built.shelf) return sw[0] && more[0] && hint[0] && !sort[0];
      // "since May 2026" is the month of the oldest idea.
      const since = new Date(`${built.ideas.map((i) => i.date).sort()[0]}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
      return !sw[0] && sw[1] === 'browse.html?all=1' && sw[2] === `All ideas since ${since} \u2192` && !more[0] &&
        all[2] === `All ${built.ideas.length} ideas since ${since}` && sort[0] && !hint[0] &&
        sub[2] === `${built.shelf.length} of our ${built.ideas.length} ideas, none of them built yet. Each card says what the idea is and what your first 30 seconds with it could look like.`;
    },
    why: 'expected the counts, and the way to every idea above and below the shelf, or no sign of it without one' },
  { name: 'next-up links to the shelf and to all', page: 'next-up', query: '',
    act: (doc) => [...['browse-all', 'browse-all-2', 'newest-all'].map((id) => doc.getElementById(id).getAttribute('href')), doc.getElementById('browse-all').textContent],
    // The stub does not carry a page's own text, so without a shelf, when
    // app.js leaves the button as it is in the page, there is none.
    check: (c) => c.log.join() === (built.shelf ? `browse.html,browse.html?all=1,browse.html,See ${built.shelf.length} ideas to start with`
      : 'browse.html?all=1,browse.html?all=1,browse.html?all=1,'),
    why: 'expected the first button and the last section to open the shelf, and "all ideas" every idea' },
  // The Apps page: the same catalog on the apps.
  { name: 'apps ?for=developers (old)', page: 'apps', query: '?for=developers',
    check: (c) => c.total === apps.apps.filter((a) => a.for.includes('teams')).length && c.total > 0 && c.appCard === c.total &&
      /\/apps\/index\.html\?for=teams$/.test(c.href) && c.pill === 1 && c.tab === '/browse.html?for=teams',
    why: 'expected the apps for software teams and a rewritten address' },
  { name: 'apps ?topic=accessibility&kind=check', page: 'apps', query: '?topic=accessibility&kind=check',
    check: (c) => c.total === apps.apps.filter((a) => a.topicSlug === 'accessibility' && a.kind === 'check').length && c.total > 0 &&
      c.pill === 2 && c.tab === '/browse.html?topic=accessibility',
    why: 'expected the accessibility checkers, and the tab to carry the topic but not the kind' },
  // The search reads each app's "who it is for" sentence too, as on main
  // before the redesign (review R3-2). The expected apps come from
  // appsFound() above, not fixed counts: at c9b9d37 they were 5, 4 and 1,
  // as on main 0751611.
  { name: 'apps ?q=shop', page: 'apps', query: '?q=shop',
    check: (c) => searchFinds(c, 'shop'), get why() { return `expected exactly the apps whose text has "shop": ${appsFound('shop').join(', ')}`; } },
  { name: 'apps ?q=students', page: 'apps', query: '?q=students',
    check: (c) => searchFinds(c, 'students'), get why() { return `expected exactly the apps whose text has "students": ${appsFound('students').join(', ')}`; } },
  { name: 'apps ?q=teachers', page: 'apps', query: '?q=teachers',
    check: (c) => searchFinds(c, 'teachers'), get why() { return `expected exactly the apps whose text has "teachers": ${appsFound('teachers').join(', ')}`; } },
  { name: 'apps ?q=chess', page: 'apps', query: '?q=chess',
    check: (c) => c.total > 0 && c.total < apps.apps.length && c.tab === '/browse.html?q=chess', why: 'expected a few chess apps' },
  { name: 'apps ?for=researchers (from ideas)', page: 'apps', query: '?for=researchers',
    check: (c) => c.total === 0 && c.pill === 1 && c.shownChecks > 0 && /for=researchers/.test(c.href),
    why: 'expected no apps, the filter kept and shown so it can be removed' },
  { name: 'apps ?built=1&size=small&sort=az (ideas only)', page: 'apps', query: '?built=1&size=small&sort=az&for=learners',
    check: (c) => /\/apps\/index\.html\?for=learners$/.test(c.href) && c.total === apps.apps.filter((a) => a.for.includes('learners')).length,
    why: 'expected the ideas-only filters dropped from the address' },
  { name: 'apps tick and untick a kind', page: 'apps', query: '',
    act: (doc, loc) => {
      const box = find(doc, (n) => n.getAttribute('data-facet') === 'kind' && n.getAttribute('value') === 'game');
      box.checked = true; fire(box, 'change');
      const on = [loc.href, doc.getElementById('result-count').textContent];
      box.checked = false; fire(box, 'change');
      return [on, loc.href];
    },
    check: (c) => /kind=game$/.test(c.log[0][0]) && c.log[0][1] === `${apps.apps.filter((a) => a.kind === 'game').length} apps` &&
      !/kind=/.test(c.log[1]) && c.total === apps.apps.length,
    why: 'expected the games, then every app' },
  { name: 'browse tab carries search, for, topic', page: 'browse', query: '?q=quiz&for=educators&topic=assessment-and-grading&size=small&built=1',
    check: (c) => c.tab === '/apps/?q=quiz&for=educators&topic=assessment-and-grading', why: 'expected the shared filters on the Apps tab' },
  // The topic map: who it is for narrows every count and every link.
  { name: 'next-up ?for=small-business', page: 'next-up', query: '?for=small-business',
    act: (doc) => {
      const hrefs = [];
      doc.body.walk((n) => { if (n.tagName === 'A' && n.parentNode && n.parentNode.classList.contains('ttile__nums')) hrefs.push(n.getAttribute('href')); });
      return { hrefs, hidden: [doc.getElementById('hero-for').value, doc.getElementById('hero-for').disabled], all: doc.getElementById('browse-all').getAttribute('href') };
    },
    check: (c) => c.whoOn === 1 && isMapEnd(c, ['small-business']) &&
      c.meta === `${apps.apps.filter((a) => a.for.includes('small-business')).length} apps and ${expected((i) => i.for.includes('small-business'))} ideas for small businesses` &&
      c.log.hrefs.length > 0 && c.log.hrefs.every((h) => /[?&]topic=[a-z-]+&for=small-business$/.test(h)) &&
      c.log.hidden[0] === 'small-business' && c.log.hidden[1] === false && c.log.all === 'browse.html?for=small-business',
    why: 'expected the counts and every link narrowed to small businesses' },
  { name: 'next-up two who buttons, then off', page: 'next-up', query: '',
    act: (doc, loc) => {
      const btns = []; doc.body.walk((n) => { if (n.classList.contains('who__btn')) btns.push(n); });
      fire(btns[2], 'click'); fire(btns[0], 'click');
      const two = [loc.href, doc.getElementById('map-meta').textContent, doc.getElementById('newest-title').textContent];
      fire(btns[2], 'click'); fire(btns[0], 'click');
      return [two, loc.href];
    },
    check: (c) => /\?for=small-business,educators$/.test(c.log[0][0]) && / for small businesses or educators$/.test(c.log[0][1]) &&
      / for small businesses or educators$/.test(c.log[0][2]) && !/for=/.test(c.log[1]) && c.whoOn === 0 && isMapEnd(c),
    why: 'expected two groups in the address in list order, then none and the first view back' },
  // Links to the old page's sections (before 1 Dec 2026).
  { name: 'next-up #tier-small-business (old)', page: 'next-up', query: '#tier-small-business',
    check: (c) => /\/next-up\.html\?for=small-business$/.test(c.href) && c.whoOn === 1, why: 'expected the map for small businesses' },
  { name: 'next-up #tier-more (old)', page: 'next-up', query: '#tier-more',
    check: (c) => c.replaced === 'browse.html?kind=teaching,assignment,side,research', why: 'expected the older kinds on browse' },
  { name: 'notes ?idea=<first>', page: 'notes', query: null, deepLink: true,
    check: (c) => c.modalOpen && c.replaced === null, why: 'expected the notes pop-up to open' },
  // Links shared before each idea had its own page go to that page.
  { name: 'next-up ?idea=<first>', page: 'next-up', query: null, deepLink: true,
    check: (c, id) => c.replaced === `/ideas/${id}/` && !c.modalOpen, why: 'expected a redirect to the idea page' },
  { name: 'browse ?idea=<first>', page: 'browse', query: null, deepLink: true,
    check: (c, id) => c.replaced === `/ideas/${id}/`, why: 'expected a redirect to the idea page' },
  // Old links that name a topic on the topics page go to its own page.
  { name: 'topics ?topic=accessibility (old)', page: 'topics', query: '?topic=accessibility',
    check: (c) => c.replaced === '/topics/accessibility/', why: 'expected the topic page' },
  { name: 'topics ?topic=<name> (old)', page: 'topics', query: '?topic=Music%20%26%20Audio',
    check: (c) => c.replaced === '/topics/music-and-audio/', why: 'expected the topic page' },
  { name: 'topics ?topic=nosuchtopic', page: 'topics', query: '?topic=nosuchtopic',
    check: (c) => c.replaced === null && c.topiccard === built.topics.length, why: 'expected the topics page' },
  { name: 'topics ?idea=<first>', page: 'topics', query: null, deepLink: true,
    check: (c, id) => c.replaced === `/ideas/${id}/`, why: 'expected a redirect to the idea page' },
  { name: 'next-up ?idea=nosuchidea', page: 'next-up', query: '?idea=nosuchidea',
    check: (c) => c.replaced === null && c.ttile > 0, why: 'expected an unknown id to stay on the page' },
];

// The built data: the expected counts and the deep-link scenarios read it.
const readData = (f) => {
  const raw = fs.readFileSync(path.join(DIST, f), 'utf8');
  return JSON.parse(raw.slice(raw.indexOf('{'), raw.lastIndexOf('}') + 1));
};
const notesDataOf = (raw) => JSON.parse(raw.slice(raw.indexOf('{'), raw.lastIndexOf('}') + 1));
const built = readData('data.js');
// The map's last section for each group and for two at once, on the built
// shelf; then without a shelf, and with one that has nothing for the group.
for (const sel of [...built.for.map((f) => [f.key]), ['small-business', 'teams']]) {
  SCENARIOS.push({ name: `next-up last rows, ${sel.join(',')}`, page: 'next-up', query: `?for=${sel.join(',')}`,
    check: (c) => isMapEnd(c, sel), why: 'expected the ideas to start with for them, or their newest when there are none' });
}
for (const sel of [[], ['teams']]) {
  SCENARIOS.push({ name: `next-up without a shelf ${sel}`.trim(), page: 'next-up', query: sel.length ? `?for=${sel}` : '', shelf: null,
    check: (c) => isMapEnd(c, sel, null), why: 'expected the newest ideas under the old heading' });
}
{
  const shelf = [{ id: built.ideas.find((i) => !i.implemented && !i.for.includes('teams')).id, pitch: 'P.', firstThirtySeconds: 'F.' }];
  SCENARIOS.push({ name: 'next-up shelf with none for teams', page: 'next-up', query: '?for=teams', shelf,
    check: (c) => isMapEnd(c, ['teams'], shelf) && /^Newest ideas for /.test(c.doc.getElementById('newest-title').textContent),
    why: 'expected the newest ideas for software teams under the old heading' });
}
const apps = readData('apps-data.js');
const firstId = built.ideas.filter((i) => !i.placeholder)[0].id;

let failures = 0;
for (const page of ['next-up', 'browse', 'topics', 'notes', 'apps']) {
  try {
    const counts = runPage(page);
    const ok = EXPECT[page](counts);
    if (!ok) failures += 1;
    const detail = Object.entries(counts)
      .filter(([k, v]) => v > 0 && typeof v !== 'object')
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
// apps-data.js carries the app cards' public fields and nothing else.
const APP_KEYS = ['slug', 'title', 'blurb', 'url', 'image', 'thumb', 'srcset', 'for', 'topic', 'topicSlug', 'family', 'kind', 'forWhom'];
for (const a of apps.apps) if (Object.keys(a).some((k) => !APP_KEYS.includes(k)) || !a.topic || !a.kind || !a.for.length) leaked.push(a);
const leakOk = leaked.length === 0 && notesRaw.includes('"scores"');
if (!leakOk) failures += 1;
console.log(`${leakOk ? 'PASS' : 'FAIL'}  public data has no working notes (${leaked.length} leaking), notes data keeps them; ${apps.apps.length} apps with a topic, kind and audience`);

// The shelf: ideas/shelf.json holds no mistake (build.js prints them and goes
// on; this check fails on them), and what reaches the public data is ids of
// public, unbuilt ideas in the file's order and the two card texts, never a
// note. Every card on it has a pitch or summary and a first 30 seconds.
{
  const { readShelf } = require('../build.js');
  const file = path.join(__dirname, '..', 'ideas', 'shelf.json');
  const { shelf, problems } = readShelf(fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : null, notesDataOf(notesRaw).ideas);
  const bad = problems.slice();
  if (JSON.stringify(built.shelf || null) !== JSON.stringify(shelf)) bad.push('data.js has another shelf than ideas/shelf.json; run node build.js');
  for (const s of built.shelf || []) {
    const idea = built.ideas.find((i) => i.id === s.id);
    if (!idea || idea.implemented) bad.push(`${s.id}: not a public, unbuilt idea`);
    else if (!(s.pitch || idea.pitch || idea.summary) || !(s.firstThirtySeconds || idea.firstThirtySeconds)) bad.push(`${s.id}: no pitch or no first 30 seconds`);
    if (Object.keys(s).some((k) => !['id', 'pitch', 'firstThirtySeconds'].includes(k))) bad.push(`${s.id}: a field that is not public`);
  }
  if (bad.length) failures += 1;
  console.log(`${bad.length ? 'FAIL' : 'PASS'}  shelf: ${built.shelf ? `${built.shelf.length} ideas with a pitch and first 30 seconds` : 'none, browse.html lists every idea'}, ${bad.length} problems` +
    (bad.length ? `: ${bad.slice(0, 4).join('; ')}` : ''));
}

// One structure for every idea: who it is for, kind, size (unless built) and
// a topic family, and every topic in exactly one family.
const keysOf = (list) => new Set((list || []).map((x) => x.key));
const forKeys = keysOf(built.for), kindKeys = keysOf(built.kinds), sizeKeys = keysOf(built.sizes);
const famKeys = keysOf(built.families);
const famTopics = (built.families || []).flatMap((f) => f.topics.map((t) => t.name));
const unlabelled = built.ideas.filter((i) => !Array.isArray(i.for) || !i.for.length ||
  !i.for.every((f) => forKeys.has(f)) || !kindKeys.has(i.kind) || !famKeys.has(i.family) ||
  (i.implemented ? 'size' in i
    // A concept card (schemaVersion 4) without a complexity has no size.
    : i.pitch ? 'size' in i && !sizeKeys.has(i.size) : !sizeKeys.has(i.size)));
const structureOk = unlabelled.length === 0 && famKeys.size >= 4 && !famKeys.has('more') &&
  famTopics.length === new Set(famTopics).size && (built.topics || []).every((t) => famTopics.includes(t.name));
if (!structureOk) failures += 1;
console.log(`${structureOk ? 'PASS' : 'FAIL'}  structure: ${famKeys.size} families, every idea has for, kind, family and size (${unlabelled.length} missing)` +
  (unlabelled.length ? `: ${unlabelled.slice(0, 3).map((i) => i.id).join(', ')}` : ''));

// One static page per public idea, with the shell, the breadcrumb, the
// canonical address and the build-this email, and none of the working notes.
const ideaDirs = fs.readdirSync(path.join(DIST, 'ideas'), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
const notesData = notesDataOf(notesRaw);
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
    [`<link rel="canonical" href="https://hintwise.org/ideas/${idea.id}/" />`, 'canonical'],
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

// One static page per topic (/topics/<slug>/): the shell, the breadcrumb
// (Ideas, the family on the map, the topic), the topic's apps first, as cards
// linking to their pages, then its newest ideas and the way into the catalog
// with ?topic= set. Nothing from the working notes.
const topicProblems = [];
const topicDirs = fs.existsSync(path.join(DIST, 'topics')) ? fs.readdirSync(path.join(DIST, 'topics')) : [];
if (topicDirs.length !== built.topics.length) topicProblems.push(`${topicDirs.length} pages for ${built.topics.length} topics`);
const liveIdeas = built.ideas.filter((i) => !i.placeholder);
for (const f of built.families) {
  for (const t of f.topics) {
    const file = path.join(DIST, 'topics', t.slug, 'index.html');
    if (!fs.existsSync(file)) { topicProblems.push(`no page for ${t.slug}`); continue; }
    const h = fs.readFileSync(file, 'utf8');
    const crumbs = (h.match(/<nav class="crumbs" aria-label="Breadcrumb">([\s\S]*?)<\/nav>/) || [])[1] || '';
    const need = [
      [`<link rel="canonical" href="https://hintwise.org/topics/${t.slug}/" />`, 'canonical'],
      ['class="site-nav"', 'nav'], ['class="site-footer"', 'footer'],
      [`href="/browse.html?topic=${t.slug}"`, 'filter link'],
    ];
    for (const [text, what] of need) if (!h.includes(text)) topicProblems.push(`${t.slug}: no ${what}`);
    if (!(crumbs.includes('href="/next-up.html">Ideas</a>') && crumbs.includes(`href="/next-up.html#family-${f.key}"`) &&
      crumbs.includes(`<span aria-current="page">${t.name.replace(/&/g, '&amp;')}</span>`))) topicProblems.push(`${t.slug}: breadcrumb`);
    const wantApps = apps.apps.filter((a) => a.topicSlug === t.slug).map((a) => a.slug);
    const gotApps = [...h.matchAll(/<h3 class="app-card__title"><a href="\/apps\/([^/]+)\/">/g)].map((m) => m[1]);
    if (gotApps.join() !== wantApps.join()) topicProblems.push(`${t.slug}: apps ${gotApps.length}, expected ${wantApps.length}`);
    const ideasIn = liveIdeas.filter((i) => i.topicSlug === t.slug);
    const rows = [...h.matchAll(/<h3 class="idea-row__title"><a href="\/ideas\/([^/]+)\/">/g)].map((m) => m[1]);
    const newest = ideasIn.slice().sort((a, b) => b.date.localeCompare(a.date) || (b.n || 0) - (a.n || 0) || a.id.localeCompare(b.id)).slice(0, 24).map((i) => i.id);
    if (rows.join() !== newest.join()) topicProblems.push(`${t.slug}: ${rows.length} idea rows, expected the newest ${newest.length}`);
    if (wantApps.length && h.indexOf('id="apps-title"') > h.indexOf('id="ideas-title"')) topicProblems.push(`${t.slug}: ideas before apps`);
    for (const i of ideasIn) {
      const full = notesData.ideas.find((x) => x.id === i.id) || {};
      for (const u of [].concat((full.competitors || []).map((c) => c.url), (full.problemEvidence || []).map((e) => e.url)).filter(Boolean)) {
        if (h.includes(u)) topicProblems.push(`${t.slug}: shows a working-notes link`);
      }
    }
  }
}
const topicsOk = topicProblems.length === 0;
if (!topicsOk) failures += 1;
console.log(`${topicsOk ? 'PASS' : 'FAIL'}  topic pages: ${topicDirs.length} written, apps first, newest ideas, filter link, ${topicProblems.length} problems` +
  (topicProblems.length ? `: ${topicProblems.slice(0, 4).join('; ')}` : ''));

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

// The icon is a file, /favicon.svg (6 Dec 2026): every page links it in its
// head, none keeps the old data: address, and dist/favicon.svg is an SVG.
const iconProblems = [];
const iconFile = path.join(DIST, 'favicon.svg');
if (!fs.existsSync(iconFile)) iconProblems.push('no dist/favicon.svg');
else if (!/^<svg xmlns='http:\/\/www\.w3\.org\/2000\/svg'[\s\S]*<\/svg>$/.test(fs.readFileSync(iconFile, 'utf8'))) iconProblems.push('dist/favicon.svg is not an SVG');
for (const f of htmlFiles) {
  const h = fs.readFileSync(f, 'utf8');
  const head = h.slice(0, h.indexOf('</head>'));
  const rel = path.relative(DIST, f);
  const icons = head.match(/<link rel="icon"[^>]*>/g) || [];
  if (icons.length !== 1 || icons[0] !== '<link rel="icon" href="/favicon.svg" type="image/svg+xml" />') iconProblems.push(`${rel}: icon link ${icons.length ? icons.join(' ') : 'missing'}`);
  if (h.includes('data:image/svg+xml')) iconProblems.push(`${rel}: a data: SVG address`);
}
const iconOk = iconProblems.length === 0;
if (!iconOk) failures += 1;
console.log(`${iconOk ? 'PASS' : 'FAIL'}  icon /favicon.svg in dist/ and linked on ${htmlFiles.length} pages, ${iconProblems.length} problems` +
  (iconProblems.length ? `: ${iconProblems.slice(0, 4).join('; ')}` : ''));

// The menu calls the topic map "Ideas" (owner's default, 1 Dec 2026; it was
// "Next up"), at the same address: the header and footer link on every page,
// the eyebrows back to it, and its own title and heading. No page shows the
// old name (comments and scripts aside).
const navProblems = [];
for (const f of htmlFiles) {
  const h = fs.readFileSync(f, 'utf8');
  const rel = path.relative(DIST, f);
  const header = (h.match(/<header class="site-nav">([\s\S]*?)<\/header>/) || [])[1] || '';
  const foot = (h.match(/<p class="site-footer__links">([\s\S]*?)<\/p>/) || [])[1] || '';
  if (!/<a href="\/next-up\.html"( aria-current="page")?>Ideas<\/a>/.test(header)) navProblems.push(`${rel}: no Ideas in the menu`);
  if (!foot.includes('<a href="/next-up.html">Ideas</a>')) navProblems.push(`${rel}: no Ideas in the footer`);
  // The About link opens the About page (6 Dec 2026), not the home page's band.
  if (!/<a class="nav-about" href="\/about\/"( aria-current="page")?>About<\/a>/.test(header)) navProblems.push(`${rel}: menu About does not open /about/`);
  if (!foot.includes('<a href="/about/">About</a>')) navProblems.push(`${rel}: no About in the footer`);
  const shown = h.replace(/<!--[\s\S]*?-->/g, '').replace(/<script[\s\S]*?<\/script>/g, '');
  if (/Next up/i.test(shown) || /Next%20up/.test(shown)) navProblems.push(`${rel}: still says Next up`);
}
const mapHtml = fs.readFileSync(path.join(DIST, 'next-up.html'), 'utf8');
if (!mapHtml.includes('<title>Ideas · HintWise Studio</title>') || !mapHtml.includes('<h1 class="hero__title">Ideas</h1>')) navProblems.push('next-up.html: title or heading is not Ideas');
for (const f of ['browse.html', 'topics.html']) {
  if (!fs.readFileSync(path.join(DIST, f), 'utf8').includes('<p class="eyebrow"><a href="next-up.html">Ideas</a></p>')) navProblems.push(`${f}: eyebrow is not Ideas`);
}
const navOk = navProblems.length === 0;
if (!navOk) failures += 1;
console.log(`${navOk ? 'PASS' : 'FAIL'}  menu says Ideas (at /next-up.html) on ${htmlFiles.length} pages, no Next up, ${navProblems.length} problems` +
  (navProblems.length ? `: ${navProblems.slice(0, 4).join('; ')}` : ''));

// sitemap.xml names every indexable public page once, each one a file in dist/, and
// never the owner's notes; robots.txt points at it and does not name them.
// Since 14 Dec 2026 it also names each app's own live root address
// (https://<app>.hintwise.org/), once, for every app on the Apps page whose
// address is https on a hintwise.org subdomain, and no other off-site address.
const siteProblems = [];
const sitemap = fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8');
// Valid XML in the shape the sitemap protocol asks for: the declaration, one
// urlset in the protocol's namespace, and only <url><loc>...</loc></url>
// entries whose text has every &, <, >, " and ' escaped.
const XML_TEXT = String.raw`(?:[^<>&"']|&(?:amp|lt|gt|quot|apos|#39);)+`;
const SITEMAP_SHAPE = new RegExp(String.raw`^<\?xml version="1\.0" encoding="UTF-8"\?>\n<urlset xmlns="http://www\.sitemaps\.org/schemas/sitemap/0\.9">\n(?:  <url><loc>${XML_TEXT}</loc></url>\n)*</urlset>\n$`);
if (!SITEMAP_SHAPE.test(sitemap)) siteProblems.push('not a well-formed sitemap');
const locs = [...sitemap.matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1]
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&amp;/g, '&'));
if (locs.length > 50000 || Buffer.byteLength(sitemap) > 50 * 1024 * 1024) siteProblems.push('over the protocol limits (50,000 addresses, 50 MB)');
for (const u of locs) {
  try { if (new URL(u).href !== u) siteProblems.push(`not a normalised address: ${u}`); } catch { siteProblems.push(`not an address: ${u}`); }
}
const wantAppLocs = [...new Set(apps.apps.map((a) => {
  try {
    const u = new URL(a.url);
    return u.protocol === 'https:' && u.hostname.endsWith('.hintwise.org') ? `${u.origin}/` : null;
  } catch { return null; }
}).filter(Boolean))];
const appLocs = locs.filter((u) => !u.startsWith('https://hintwise.org/'));
for (const u of wantAppLocs) if (!appLocs.includes(u)) siteProblems.push(`no live address for ${u}`);
for (const u of appLocs) if (!wantAppLocs.includes(u)) siteProblems.push(`off-site ${u}`);
if (!locs.includes('https://code-review-gauntlet.hintwise.org/')) siteProblems.push('no https://code-review-gauntlet.hintwise.org/');
const pageLocs = locs.filter((u) => u.startsWith('https://hintwise.org/'));
const fileOf = (u) => {
  const p = decodeURIComponent(u.replace('https://hintwise.org', ''));
  return path.join(DIST, p.endsWith('/') ? `${p}index.html` : p);
};
for (const u of pageLocs) {
  if (/\/notes(\/|$)/.test(u)) siteProblems.push(`names the notes: ${u}`);
  if (!fs.existsSync(fileOf(u))) siteProblems.push(`no page for ${u}`);
}
if (new Set(locs).size !== locs.length) siteProblems.push('a page twice');
// Idea pages carry noindex and stay out of the sitemap (AdSense readiness,
// 5 Dec 2026); a page marked noindex must not be in it, every other must.
const publicPages = htmlFiles.filter((f) => !path.relative(DIST, f).startsWith('notes'));
const isNoindex = (f) => /<meta name="robots" content="[^"]*noindex/.test(fs.readFileSync(f, 'utf8'));
const mappedFiles = new Set(pageLocs.map(fileOf));
for (const f of publicPages) {
  const rel = path.relative(DIST, f);
  const hidden = isNoindex(f);
  if (rel.startsWith('ideas/') && !hidden) siteProblems.push(`idea page without noindex: ${rel}`);
  if (hidden && mappedFiles.has(f)) siteProblems.push(`noindex page in the sitemap: ${rel}`);
  if (!hidden && !mappedFiles.has(f)) siteProblems.push(`not in the sitemap: ${rel}`);
}
for (const p of ['about', 'contact', 'privacy', 'terms']) if (!fs.existsSync(path.join(DIST, p, 'index.html'))) siteProblems.push(`no /${p}/ page`);
const wantPages = 1 + 1 + apps.apps.length + 3 + built.topics.length + 4;
if (pageLocs.length !== wantPages) siteProblems.push(`${pageLocs.length} pages, expected ${wantPages}`);
const robots = fs.readFileSync(path.join(DIST, 'robots.txt'), 'utf8');
if (!/^Sitemap: https:\/\/hintwise\.org\/sitemap\.xml$/m.test(robots)) siteProblems.push('robots.txt has no Sitemap line');
if (/notes/i.test(robots) || /^Disallow: \/$/m.test(robots)) siteProblems.push('robots.txt names the notes or blocks the site');
const siteOk = siteProblems.length === 0;
if (!siteOk) failures += 1;
console.log(`${siteOk ? 'PASS' : 'FAIL'}  sitemap.xml: well-formed, ${pageLocs.length} pages (${publicPages.length} public HTML files) and ${appLocs.length} apps' live addresses, robots.txt points at it, ${siteProblems.length} problems` +
  (siteProblems.length ? `: ${siteProblems.slice(0, 4).join('; ')}` : ''));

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
// The home page's audience tiles use the catalogs' words (owner's default,
// 1 Dec 2026): Software teams, not Developers, still linking to ?for=teams.
const tiles = [...home.matchAll(/<a class="tile" href="([^"]*)">\s*<span class="tile__label">([^<]*)<\/span>/g)].map((m) => [m[1], m[2]]);
const teamsTile = tiles.find((t) => t[1] === 'Software teams');
const tilesOk = tiles.length === 4 && !!teamsTile && teamsTile[0] === '/apps/?for=teams' && !tiles.some((t) => t[1] === 'Developers');
const studioOk = features === 6 && appCards >= built.ideas.filter((i) => i.implemented).length && appPages === appCards && tilesOk;
if (!studioOk) failures += 1;
console.log(`${studioOk ? 'PASS' : 'FAIL'}  studio: ${features} featured on home, ${appCards} app cards, ${appPages} app pages, audience tiles ${tiles.map((t) => t[1]).join(', ')}`);
// The small images (web/media/thumbs/, made by scripts/studio_thumbs.py):
// one per app image, the topic map's tiles show them, and every app card on
// the Apps, topic and app pages offers them with the full image (srcset).
const thumbProblems = [];
for (const a of apps.apps) {
  if (!a.image) continue;
  if (a.thumb !== `/media/thumbs/${a.slug}.jpg` || !fs.existsSync(path.join(DIST, a.thumb))) thumbProblems.push(`${a.slug}: no small image`);
  if (!a.srcset.startsWith(`${a.thumb} 400w, ${a.image} `)) thumbProblems.push(`${a.slug}: srcset`);
}
const tileImgs = [];
runPage('next-up').doc.body.walk((n) => { if (n.tagName === 'IMG' && n.parentNode && n.parentNode.classList.contains('ttile__thumbs')) tileImgs.push(n.getAttribute('src')); });
if (!tileImgs.length || !tileImgs.every((s) => /^\/media\/thumbs\/[a-z0-9-]+\.jpg$/.test(s))) thumbProblems.push(`map tiles: ${tileImgs.filter((s) => !s.startsWith('/media/thumbs/')).length} full images`);
let cardImgs = 0;
for (const f of htmlFiles.filter((x) => /^(apps|topics)\//.test(path.relative(DIST, x)))) {
  for (const m of fs.readFileSync(f, 'utf8').matchAll(/<article class="app-card">\s*<a class="media"[^>]*>(<img [^>]*>)/g)) {
    cardImgs += 1;
    if (!/ srcset="\/media\/thumbs\/[a-z0-9-]+\.jpg 400w, \/media\/[a-z0-9-]+\.jpg \d+w" sizes="[^"]+"/.test(m[1])) thumbProblems.push(`${path.relative(DIST, f)}: a card without the small image`);
  }
}
const thumbsOk = thumbProblems.length === 0 && cardImgs > 0;
if (!thumbsOk) failures += 1;
console.log(`${thumbsOk ? 'PASS' : 'FAIL'}  small images: ${apps.apps.filter((a) => a.thumb).length} apps, ${tileImgs.length} on the map's tiles, ${cardImgs} app cards with srcset, ${thumbProblems.length} problems` +
  (thumbProblems.length ? `: ${thumbProblems.slice(0, 4).join('; ')}` : ''));

const oldLinks = [home, appsHtml, fs.readFileSync(path.join(DIST, 'data.js'), 'utf8')]
  .join('\n').match(/https?:\/\/[a-z0-9-]+\.pisan\.me/g) || [];
if (oldLinks.length) failures += 1;
console.log(`${oldLinks.length ? 'FAIL' : 'PASS'}  no pisan.me app links on public pages (${oldLinks.length} found)`);

console.log('');
for (const s of SCENARIOS) {
  const query = s.deepLink ? `?idea=${encodeURIComponent(firstId)}` : s.query;
  try {
    const counts = runPage(s.page, query, s.act, s.shelf);
    const ok = s.check(counts, firstId);
    if (!ok) failures += 1;
    const shown = (c) => (s.page === 'browse' ? `${c.total} ideas, ${c.row} rows` : s.page === 'next-up' ? `${c.ttile} tiles, ${c.meta}`
      : s.page === 'apps' ? `${c.total} apps, ${c.appCard} cards, tab ${c.tab}` : `card ${c.card}`);
    const detail = ok ? (counts.replaced ? `to ${counts.replaced}` : shown(counts)) : `${s.why}; got ${shown(counts)}, ` +
      `title ${JSON.stringify(counts.title)}, modal ${counts.modalOpen}, redirect ${counts.replaced}, address ${counts.href}, log ${JSON.stringify(counts.log)}`;
    console.log(`${ok ? 'PASS' : 'FAIL'}  ${s.name.padEnd(30)} ${detail}`);
  } catch (err) {
    failures += 1;
    console.log(`FAIL  ${s.name.padEnd(30)} threw: ${err.message}`);
    if (process.env.VERBOSE) console.log(err.stack);
  }
}

// App guides (guides/<slug>.md, 6 Dec 2026): each one is on its app's page,
// every screenshot it names exists in dist/ with alt text and a different
// caption, every line starting with ![ is a figure, no Markdown is left
// unrendered, it has a checked date and 600 words or more, and every file in
// web/media/guides is used.
{
  const { renderGuide, loadGuides } = require('../guides');
  const guides = loadGuides(path.join(__dirname, '..'));
  const problems = [];
  const used = new Set();
  for (const [slug, md] of guides) {
    const pageFile = path.join(DIST, 'apps', slug, 'index.html');
    if (!fs.existsSync(pageFile)) { problems.push(`${slug}: no app page`); continue; }
    if (!fs.readFileSync(pageFile, 'utf8').includes('class="guide"')) problems.push(`${slug}: guide not on the page`);
    const p = [];
    const g = renderGuide(md, { webDir: DIST, problems: p });
    for (const x of p) problems.push(`${slug}: ${x}`);
    if (g.words < 600) problems.push(`${slug}: ${g.words} words (guides/README.md asks for 600 to 1,000)`);
    for (const src of g.images) used.add(path.basename(src));
  }
  // Every screenshot in web/media/guides is used by a guide.
  const mediaDir = path.join(__dirname, '..', 'web', 'media', 'guides');
  if (fs.existsSync(mediaDir)) for (const f of fs.readdirSync(mediaDir)) if (!used.has(f)) problems.push(`web/media/guides/${f} is not used by any guide`);
  const ok = problems.length === 0;
  if (!ok) failures += 1;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${guides.size} app guides on their pages, images present, ${problems.length} problems` +
    (problems.length ? `: ${problems.slice(0, 4).join('; ')}` : ''));
}

if (failures) {
  console.log(`\n${failures} page(s) failed. Run with VERBOSE=1 for stack traces.`);
  process.exit(1);
}
console.log('\nOK: all pages rendered and all scenarios passed.');
