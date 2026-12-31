#!/usr/bin/env node
// Zero-dependency build step for HintWise Studio (https://hintwise.org),
// formerly the Daily Project Ideas site.
//
// Reads project ideas from ideas/YYYY-MM-DD.{json,md}, merges the curated
// implemented.json overlay, and emits dist/: the studio pages (home, apps,
// one page per app; see build-studio.js), the Next up pages that list the
// ideas (web/next-up.html, the topic map; browse.html; topics.html; with
// app.js, data.js and apps-data.js), and the owner's notes at /notes/
// (templates/notes.html).
//
// Data precedence per date: ideas/<date>.json (if present) overrides
// ideas/<date>.md. The daily routine may emit either format; markdown is the
// historical default and JSON is preferred going forward (see ideas/SCHEMA.md).

const fs = require('fs');
const path = require('path');
const { buildStudio, fillShell, hintwiseLinks, loadStudio, slugOf, appBlurbs, APP_FOR } = require('./build-studio');

const ROOT = __dirname;
const IDEAS_DIR = path.join(ROOT, 'ideas');
const WEB_DIR = path.join(ROOT, 'web');
const DIST_DIR = path.join(ROOT, 'dist');
const IMPLEMENTED_FILE = path.join(ROOT, 'implemented.json');
const TOPICS_FILE = path.join(IDEAS_DIR, 'topics.json');
const SHELF_FILE = path.join(IDEAS_DIR, 'shelf.json');

// One topic per idea, for topic browsing. The closed list lives in
// ideas/topics-taxonomy.json so that build.js, scripts/tag_topics.py and
// scripts/validate_ideas.py cannot drift apart.
const TAXONOMY_FILE = path.join(IDEAS_DIR, 'topics-taxonomy.json');
const TOPIC_NAMES = JSON.parse(fs.readFileSync(TAXONOMY_FILE, 'utf8')).topics;

function topicSlug(name) {
  return String(name)
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

// ideas/topics.json wins: it holds a topic for every idea up to 2026-11-25
// (the archive, which predates the field, and the November ideas, where it
// overrides the Finder's own pick) and Keeper's later overrides. Otherwise the
// idea's own `topic` field (the routine writes it) is shown.
function loadTopics() {
  if (!fs.existsSync(TOPICS_FILE)) return {};
  try {
    return JSON.parse(fs.readFileSync(TOPICS_FILE, 'utf8'));
  } catch (err) {
    console.warn(`  warning: ${TOPICS_FILE} is not valid JSON, ignoring it`);
    return {};
  }
}

function applyTopics(ideas) {
  const map = loadTopics();
  const known = new Set(TOPIC_NAMES);
  let off = 0;
  for (const idea of ideas) {
    const fromMap = map[idea.id];
    const topic = known.has(fromMap) ? fromMap
      : known.has(idea.topic) ? idea.topic : (fromMap || idea.topic);
    if (topic && known.has(topic)) {
      idea.topic = topic;
      idea.topicSlug = topicSlug(topic);
    } else {
      if (topic) off += 1;
      delete idea.topic;
    }
  }
  if (off) console.warn(`  warning: ${off} ideas name a topic outside the list`);
  return ideas;
}

// ---- One structure for every idea (navigation redesign, 1 Dec 2026) -------
// Old and new ideas get the same five labels, so the browse page can filter
// them together: topic (a tree: family, then topic), who it is for, kind,
// size and status (built or not). The old free-text category decides kind
// and, for the older ideas, who it is for; a built idea takes its app's
// audiences from studio.json.

// The family list lives in ideas/topic-families.json, beside the taxonomy,
// which stays the one list of topics the Python scripts read.
const FAMILIES_FILE = path.join(IDEAS_DIR, 'topic-families.json');

function loadFamilies() {
  const known = new Set(TOPIC_NAMES);
  const raw = JSON.parse(fs.readFileSync(FAMILIES_FILE, 'utf8')).families || [];
  const seen = new Set();
  const families = raw.map((f) => ({
    key: f.key,
    name: f.name,
    topics: (f.topics || []).filter((t) => {
      if (!known.has(t)) { console.warn(`  warning: ${FAMILIES_FILE} names "${t}", which is not in the taxonomy`); return false; }
      if (seen.has(t)) { console.warn(`  warning: "${t}" is in two families; the first keeps it`); return false; }
      seen.add(t);
      return true;
    }),
  }));
  const homeless = TOPIC_NAMES.filter((t) => !seen.has(t));
  if (homeless.length) {
    console.warn(`  warning: no family for ${homeless.join(', ')}; add them to ideas/topic-families.json`);
    families.push({ key: 'more', name: 'More topics', topics: homeless });
  }
  return families;
}

const FAMILIES = loadFamilies();
const FAMILY_OF = {};
for (const f of FAMILIES) for (const t of f.topics) FAMILY_OF[t] = f.key;

// Who it is for: one list for apps and ideas.
const FOR = [
  { key: 'small-business', label: 'Small businesses' },
  { key: 'teams', label: 'Software teams' },
  { key: 'educators', label: 'Educators' },
  { key: 'learners', label: 'Learners' },
  { key: 'researchers', label: 'Researchers' },
  { key: 'makers', label: 'Makers and hobbyists' },
];
// studio.json's app audiences map onto these words by APP_FOR (build-studio.js).

const KINDS = [
  { key: 'product', label: 'Product for a business' },
  { key: 'teaching', label: 'Teaching tool' },
  { key: 'assignment', label: 'Class assignment' },
  { key: 'side', label: 'Side project' },
  { key: 'research', label: 'Research direction' },
];

// The size of a first version, from the complexity tier. A built idea has none.
// Public pages say it in scope words, never as a duration (owner's default,
// 2026-12-01; confirmed "scope words good"): an effort label tells a possible
// client the work is quick and cheap. The keys are scope words too, since they
// show in data.js and in ?size= links; the tier stays in the owner's notes.
const SIZES = [
  { key: 'small', label: 'Small' },
  { key: 'medium', label: 'Medium' },
  { key: 'large', label: 'Large' },
  { key: 'research', label: 'Research' },
];
// The complexity tier each size comes from (build.js only).
const SIZE_OF_TIER = { weekend: 'small', '1-2-weeks': 'medium', 'multi-week': 'large', research: 'research' };

function kindOf(category) {
  const cat = String(category || '');
  if (/Classroom Assignment/.test(cat)) return 'assignment';
  if (/Research/.test(cat)) return 'research';
  if (/Side Project|Game Development/.test(cat)) return 'side';
  if (/Teaching Tool|CS Education|Student Resource/.test(cat)) return 'teaching';
  return 'product';
}

// Ideas with a commercial audience keep it; the older ones (audience "more")
// are placed by their kind, then by their category.
function forOfIdea(idea, kind) {
  if (idea.audience === 'small-business') return 'small-business';
  if (idea.audience === 'teams') return 'teams';
  if (idea.audience === 'education') return 'educators';
  if (kind === 'research') return 'researchers';
  if (kind === 'side') return 'makers';
  if (kind === 'assignment' || kind === 'teaching') return 'educators';
  const cat = idea.category || '';
  if (/Micro-SaaS|Developer Tool/.test(cat)) return 'teams';
  if (/Small Business|Creative|Civic/.test(cat)) return 'small-business';
  return 'educators';
}

function applyStructure(ideas, studio) {
  const apps = studio.apps || {};
  for (const idea of ideas) {
    const built = idea.implemented && !idea.placeholder;
    // A concept card has no category; it is something to play with or make,
    // so it files as a side project unless it names a category of its own.
    idea.kind = built ? 'product' : idea.pitch && !idea.category ? 'side' : kindOf(idea.category);
    const app = built && idea.url ? apps[slugOf(idea.url)] : null;
    const fromApp = app ? [...new Set((app.audiences || []).map((a) => APP_FOR[a]).filter(Boolean))] : [];
    idea.for = fromApp.length ? fromApp : [forOfIdea(idea, idea.kind)];
    if (built) delete idea.size;
    // A concept card (schemaVersion 4) names no complexity unless it chooses
    // to; it gets no size rather than the default "Large".
    else if (idea.pitch && !idea.complexity) delete idea.size;
    else idea.size = SIZE_OF_TIER[idea.tierKey] || 'large';
    if (idea.topic && FAMILY_OF[idea.topic]) idea.family = FAMILY_OF[idea.topic];
  }
  return ideas;
}

// The family tree with live topic counts, for the browse page and data.js.
function familyTree(live) {
  return FAMILIES.map((f) => ({
    key: f.key,
    name: f.name,
    topics: f.topics.map((name) => ({
      name, slug: topicSlug(name), count: live.filter((i) => i.topic === name).length,
    })),
  }));
}

// Complexity tiers shown on the landing page, in display order. The first
// three map to the chili-pepper difficulty scale; "implemented" is special.
const TIERS = [
  { key: 'weekend', label: 'Weekend', peppers: '🌶️', count: 1,
    blurb: 'Build it in a weekend. Small scope, fast payoff, one core idea.' },
  { key: '1-2-weeks', label: '1–2 Weeks', peppers: '🌶️🌶️', count: 2,
    blurb: 'A couple of weeks of evenings. Real features, a bit of polish.' },
  { key: 'multi-week', label: 'Multi-week', peppers: '🌶️🌶️🌶️', count: 3,
    blurb: 'A serious build. Multiple moving parts, good as a course project.' },
  { key: 'research', label: 'Research Ideas', peppers: '🔬', count: 0,
    blurb: 'Research directions grounded in recent CS education papers, each with a 3-6 month plan.' },
  { key: 'implemented', label: 'Implemented', peppers: '🚀', count: 0,
    blurb: 'Ideas that have actually been built. Try the live versions.' },
];

function complexityKey(complexity) {
  const s = String(complexity || '').toLowerCase();
  if (s.includes('implement')) return 'implemented';
  if (s.includes('research')) return 'research';
  if (s.includes('weekend')) return 'weekend';
  if (s.includes('multi')) return 'multi-week';
  if (s.includes('1-2') || s.includes('1–2') || s.includes('1 - 2') || s.includes('1 to 2')) return '1-2-weeks';
  return 'multi-week'; // safe default: treat unknowns as the largest backlog tier
}

// First 1-2 sentences of a longer description, for the card preview.
function summarize(text, maxSentences = 2, maxChars = 240) {
  if (!text) return '';
  const sentences = String(text).match(/[^.!?]+[.!?]+(\s|$)/g) || [String(text)];
  let out = sentences.slice(0, maxSentences).join(' ').replace(/\s+/g, ' ').trim();
  if (out.length > maxChars) out = out.slice(0, maxChars - 1).replace(/\s+\S*$/, '').trim() + '…';
  return out;
}

// ---- Markdown parsing -----------------------------------------------------

function parseIdeaBlock(lines) {
  const idea = {
    title: '', category: '', complexity: '', inspiredBy: '',
    description: '', keyFeatures: [], techStack: '', whyInteresting: '',
  };
  const buf = { description: [], tech: [], why: [] };
  let section = null;
  for (const raw of lines) {
    const line = raw.trim();
    if (/^---+$/.test(line)) continue;
    let m;
    if ((m = line.match(/^\*\*Category:\*\*\s*(.+)$/i))) { idea.category = m[1].trim(); continue; }
    if ((m = line.match(/^\*\*Complexity:\*\*\s*(.+)$/i))) { idea.complexity = m[1].trim(); continue; }
    if ((m = line.match(/^\*\*Inspired by:\*\*\s*(.+)$/i))) { idea.inspiredBy = m[1].trim(); continue; }
    if ((m = line.match(/^###\s+(.+)$/))) {
      const h = m[1].toLowerCase();
      if (h.startsWith('description')) section = 'description';
      else if (h.startsWith('key feature')) section = 'features';
      else if (h.includes('tech stack') || h.startsWith('suggested tech')) section = 'tech';
      else if (h.startsWith('why')) section = 'why';
      else section = null;
      continue;
    }
    if (!line) continue;
    if (section === 'features') {
      const fm = line.match(/^[-*]\s+(.+)$/);
      if (fm) idea.keyFeatures.push(fm[1].trim());
    } else if (section === 'description') buf.description.push(line);
    else if (section === 'tech') buf.tech.push(line);
    else if (section === 'why') buf.why.push(line);
  }
  idea.description = buf.description.join(' ').replace(/\s+/g, ' ').trim();
  idea.techStack = buf.tech.join(' ').replace(/\s+/g, ' ').trim();
  idea.whyInteresting = buf.why.join(' ').replace(/\s+/g, ' ').trim();
  return idea;
}

function parseMarkdown(text) {
  const lines = text.split(/\r?\n/);
  const ideas = [];
  let current = null;
  let n = 0;
  for (const raw of lines) {
    const m = raw.match(/^##\s+(?:(\d+)\.\s+)?(.+)$/);
    if (m) {
      if (current) ideas.push(current);
      n = m[1] ? parseInt(m[1], 10) : ideas.length + 1;
      current = { n, title: m[2].trim(), lines: [] };
    } else if (current) {
      current.lines.push(raw);
    }
  }
  if (current) ideas.push(current);
  return ideas.map((blk) => {
    const parsed = parseIdeaBlock(blk.lines);
    parsed.n = blk.n;
    if (!parsed.title) parsed.title = blk.title;
    else parsed.title = blk.title; // title comes from the ## heading
    return parsed;
  });
}

// ---- Normalisation --------------------------------------------------------

// Fields of the commercial idea schema that the detail modal renders.
const COMMERCIAL_KEYS = [
  'problemStatement', 'targetCustomer', 'buyer', 'whyNow', 'founderFit',
  'problemEvidence', 'competitors', 'mvpScope', 'pricing', 'revenueSketch',
  'distribution', 'validationTest', 'moat', 'compliance', 'risks',
  'scores', 'scoreRationale', 'review', 'confidence', 'gateGap',
  'smallBusiness', 'public', 'wildcard', 'wildcardReason',
];

// The concept card of schemaVersion 4 (ideas/SCHEMA.md): a v4 idea has a
// `name` in place of a title and a `pitch` in place of a summary, and none of
// the business case above. Only the pitch and the first 30 seconds reach the
// public site (PUBLIC_KEYS); the rest is the owner's notes.
const CONCEPT_KEYS = [
  'pitch', 'firstThirtySeconds', 'surprise', 'engine', 'ownerLine',
  'passedOnBy', 'dayOneSlice', 'nearest', 'demand',
];

function isConcept(raw) {
  return typeof raw.pitch === 'string' && raw.pitch.trim() !== '';
}

// ---- Audience -------------------------------------------------------------
// The public site groups ideas by who they are for, not by effort: an effort
// label tells a possible client the work is quick and cheap. Effort stays in
// the owner's notes view.
const AUDIENCES = [
  { key: 'implemented', label: 'Already built', icon: '\u2705',
    blurb: 'Ideas that are live now. Try one, or ask for one like it.' },
  { key: 'small-business', label: 'For small businesses', icon: '\ud83c\udfea',
    blurb: 'Tools for shops, trades, clinics, studios and solo professionals.' },
  { key: 'teams', label: 'For startups and software teams', icon: '\ud83e\uddf0',
    blurb: 'Products and internal tools for companies that build or sell software.' },
  { key: 'education', label: 'For educators and schools', icon: '\ud83c\udf93',
    blurb: 'Tools for teachers, departments, trainers and learners.' },
  { key: 'more', label: 'More ideas: teaching and side projects', icon: '\ud83d\udca1',
    blurb: 'Earlier ideas: classroom projects, side projects and research directions.' },
];

function audienceOf(idea) {
  if (idea.implemented && !idea.placeholder) return 'implemented';
  if (idea.pitch && !idea.category) return 'more';
  if (idea.public && AUDIENCES.some((a) => a.key === idea.public.audience)) return idea.public.audience;
  if (!(idea.scores || idea.problemStatement) || idea.category === 'Research') return 'more';
  const cat = idea.category || '';
  if (cat === 'Small Business Ops' || idea.smallBusiness === true) return 'small-business';
  if (cat.startsWith('EdTech') || cat === 'Research & Lab Tools') return 'education';
  return 'teams';
}

// What a visitor's browser receives. Everything else (scores, evidence,
// competitors, pricing, the review, effort) is the owner's working notes and
// ships only in dist/notes/, behind the password.
const PUBLIC_KEYS = [
  'id', 'date', 'n', 'title', 'category', 'audience', 'summary', 'description',
  'keyFeatures', 'implemented', 'implementedOn', 'placeholder', 'url', 'repo',
  'notes', 'topic', 'topicSlug', 'problemStatement', 'targetCustomer', 'public',
  'for', 'kind', 'size', 'family', 'appBlurb', 'pitch', 'firstThirtySeconds',
];

function publicIdea(idea) {
  const out = {};
  for (const k of PUBLIC_KEYS) if (idea[k] !== undefined && idea[k] !== '') out[k] = idea[k];
  if (idea.mvpScope && Array.isArray(idea.mvpScope.features)) out.mvpScope = { features: idea.mvpScope.features };
  if (idea.implemented) out.notes = idea.publicNotes || '';
  return out;
}

function normalizeIdea(raw, date, n) {
  const complexity = raw.complexity || '';
  const description = raw.description || '';
  const concept = isConcept(raw);
  // A concept card's pitch is its summary: one sentence written for the card.
  const written = (raw.summary && String(raw.summary).trim()) || (concept ? raw.pitch.trim() : '');
  const base = {
    id: `${date}-${n}`,
    date,
    n,
    title: raw.title || raw.name || `Untitled ${n}`,
    category: raw.category || '',
    complexity,
    tierKey: complexityKey(complexity),
    summary: written || summarize(description),
    // True when the summary above is the description cut down, not written
    // for the idea: the idea page then leads with the description itself.
    summaryDerived: !written,
    description,
    keyFeatures: Array.isArray(raw.keyFeatures) ? raw.keyFeatures : [],
    techStack: raw.techStack || '',
    whyInteresting: raw.whyInteresting || '',
    inspiredBy: raw.inspiredBy || '',
    implemented: false,
    url: raw.url || '',
    repo: raw.repo || '',
    notes: raw.notes || '',
  };
  // Preserve research-specific fields when present.
  if (raw.papers) base.papers = raw.papers;
  if (raw.additionalRefs) base.additionalRefs = raw.additionalRefs;
  if (raw.researchPlan) base.researchPlan = raw.researchPlan;
  // Preserve commercial-idea fields (schemaVersion 2 and 3, see ROUTINE.md).
  for (const key of COMMERCIAL_KEYS) {
    if (raw[key] !== undefined && raw[key] !== null && raw[key] !== '') base[key] = raw[key];
  }
  // Concept-card fields (schemaVersion 4).
  if (concept) {
    for (const key of CONCEPT_KEYS) {
      if (raw[key] !== undefined && raw[key] !== null && raw[key] !== '') base[key] = raw[key];
    }
  }
  // The idea's own topic; applyTopics lets ideas/topics.json override it.
  if (raw.topic) base.topic = raw.topic;
  return base;
}

function loadIdeas() {
  if (!fs.existsSync(IDEAS_DIR)) return [];
  const files = fs.readdirSync(IDEAS_DIR);
  const dates = new Set();
  for (const f of files) {
    const m = f.match(/^(\d{4}-\d{2}-\d{2})\.(md|json)$/);
    if (m) dates.add(m[1]);
  }
  const ideas = [];
  for (const date of [...dates].sort()) {
    const jsonPath = path.join(IDEAS_DIR, `${date}.json`);
    const mdPath = path.join(IDEAS_DIR, `${date}.md`);
    let dayIdeas = [];
    if (fs.existsSync(jsonPath)) {
      try {
        const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
        const list = Array.isArray(data) ? data : (data.ideas || []);
        dayIdeas = list.map((it, i) => normalizeIdea(it, date, it.n || i + 1));
      } catch (err) {
        console.error(`! Failed to parse ${jsonPath}: ${err.message}`);
      }
    } else if (fs.existsSync(mdPath)) {
      const parsed = parseMarkdown(fs.readFileSync(mdPath, 'utf8'));
      dayIdeas = parsed.map((it, i) => normalizeIdea(it, date, it.n || i + 1));
    }
    ideas.push(...dayIdeas);
  }
  return ideas;
}

// ---- Implemented overlay --------------------------------------------------

function applyImplemented(ideas) {
  if (!fs.existsSync(IMPLEMENTED_FILE)) return ideas;
  let data;
  try {
    data = JSON.parse(fs.readFileSync(IMPLEMENTED_FILE, 'utf8'));
  } catch (err) {
    console.error(`! Failed to parse implemented.json: ${err.message}`);
    return ideas;
  }
  const projects = Array.isArray(data) ? data : (data.projects || []);
  const byId = new Map(ideas.map((i) => [i.id, i]));
  const result = [...ideas];
  for (const proj of projects) {
    let base = null;
    if (proj.ref && proj.ref.date && proj.ref.n) {
      base = byId.get(`${proj.ref.date}-${proj.ref.n}`);
    } else if (proj.id) {
      base = byId.get(proj.id);
    }
    if (base) {
      // Promote an existing idea: move it into the Implemented tier.
      base.implemented = true;
      base.tierKey = 'implemented';
      if (proj.title) base.title = proj.title;
      if (proj.summary) base.summary = proj.summary;
      if (proj.description) base.description = proj.description;
      base.url = proj.url || base.url;
      base.repo = proj.repo || base.repo;
      base.notes = proj.notes || base.notes;
      base.publicNotes = proj.publicNotes || '';
      base.implementedOn = proj.implementedOn || '';
      base.placeholder = !!proj.placeholder;
    } else {
      // Standalone implemented project (no matching idea).
      const date = proj.date || proj.implementedOn || '0000-00-00';
      const idea = normalizeIdea(proj, date, proj.n || 0);
      idea.id = proj.id || `impl-${result.length}`;
      idea.implemented = true;
      idea.tierKey = 'implemented';
      idea.implementedOn = proj.implementedOn || '';
      idea.placeholder = !!proj.placeholder;
      idea.publicNotes = proj.publicNotes || '';
      result.push(idea);
    }
  }
  return result;
}

// ---- The shelf --------------------------------------------------------------
// ideas/shelf.json names the ideas browse.html opens with, in display order
// (ideas/SCHEMA.md, "The shelf"). It only selects: every idea keeps its page,
// and browse.html?all=1 lists them all. The Ideas front page (next-up.html)
// ends with its first six. Without the file, browse.html lists everything and
// the front page ends with the six newest, as before 30 Dec 2026.
//
// A mistake in the file never stops the build (the daily ideas publish from
// the same build) and never passes in silence: each one is returned in
// `problems`, which build() prints and scripts/smoke_pages.js fails on.
//   - no file: no shelf, no problem;
//   - not JSON, no `ideas` list, or nothing usable in it: no shelf;
//   - an entry with an unknown or repeated id: that entry is skipped;
//   - an idea that is built or being built: skipped, and reported in `left`,
//     which is no mistake (it moves to the Apps page by itself).
const SHELF_KEYS = ['id', 'pitch', 'firstThirtySeconds'];

function readShelf(text, ideas) {
  const problems = [];
  const left = [];
  const none = (problem) => ({ shelf: null, problems: problem ? [...problems, problem] : problems, left });
  if (text === null) return none();
  let data;
  try {
    data = JSON.parse(text);
  } catch (err) {
    return none(`not valid JSON (${err.message})`);
  }
  const list = data && data.ideas;
  if (!Array.isArray(list)) return none('no "ideas" list');
  // This repository is public, and so is the file: no notes in it, at the top
  // or in an entry (below). A field that is not used never reaches the site.
  const notUsed = (o, keys) => Object.keys(o).filter((k) => !keys.includes(k)).join(', ');
  if (notUsed(data, ['ideas'])) problems.push(`a field that is not used: ${notUsed(data, ['ideas'])}`);
  const byId = new Map(ideas.map((i) => [i.id, i]));
  const seen = new Set();
  const shelf = [];
  list.forEach((entry, at) => {
    const id = entry && entry.id;
    if (typeof id !== 'string') { problems.push(`entry ${at + 1} has no id`); return; }
    const idea = byId.get(id);
    if (!idea) { problems.push(`no idea has the id ${id}`); return; }
    if (seen.has(id)) { problems.push(`${id} is listed twice`); return; }
    seen.add(id);
    if (notUsed(entry, SHELF_KEYS)) problems.push(`${id} has a field that is not used: ${notUsed(entry, SHELF_KEYS)}`);
    if (idea.implemented) { left.push(id); return; }
    const out = { id };
    for (const k of ['pitch', 'firstThirtySeconds']) {
      if (entry[k] === undefined) continue;
      if (typeof entry[k] !== 'string' || !entry[k].trim()) { problems.push(`${id}: ${k} is not text`); continue; }
      // A concept card's own words win over the shelf's.
      if (!idea[k]) out[k] = entry[k].trim();
    }
    shelf.push(out);
  });
  return shelf.length ? { shelf, problems, left } : none('no idea on it can be shown');
}

function loadShelf(ideas) {
  const text = fs.existsSync(SHELF_FILE) ? fs.readFileSync(SHELF_FILE, 'utf8') : null;
  const { shelf, problems, left } = readShelf(text, ideas);
  for (const p of problems) console.error(`! ideas/shelf.json: ${p}`);
  if (left.length) console.log(`  Shelf: left out ${left.join(', ')} (built or being built)`);
  if (shelf) console.log(`  Shelf: browse.html opens with ${shelf.length} ideas`);
  else console.log(`  Shelf: none, browse.html lists every idea${text === null ? ' (no ideas/shelf.json)' : ''}`);
  return shelf;
}

// ---- Site metadata --------------------------------------------------------

const META = {
  title: 'Ideas',
  tagline: 'Software HintWise could build for you.',
  description:
    'We look for problems that small businesses, startups and educators complain about or already pay to solve, and write up the best as software we could build. See one you need, or something close to it? Email us and we can talk about building it. The ones already built are on the Apps page.',
};

// data.js for a page: the payload with old pisan.me app links rewritten.
function dataJs(payload) {
  return 'window.IDEAS_DATA = ' + hintwiseLinks(JSON.stringify(payload)) + ';\n';
}

// ---- Emit -----------------------------------------------------------------

// The owner's notes: the same page with every field, at /notes/, which the
// edge function netlify/edge-functions/notes-auth.js puts behind a password.
const NOTES_TEMPLATE = path.join(ROOT, 'templates', 'notes.html');
function writeNotes(payload) {
  const dir = path.join(DIST_DIR, 'notes');
  fs.mkdirSync(dir, { recursive: true });
  // The old Next up page (sections by audience, a pop-up per idea), which the
  // public site replaced with the topic map on 1 Dec 2026.
  let html = fillShell(fs.readFileSync(NOTES_TEMPLATE, 'utf8'));
  html = html
    .replace('<meta charset="UTF-8" />', '<meta charset="UTF-8" />\n  <meta name="robots" content="noindex, nofollow" />')
    .replace('href="styles.css"', 'href="../styles.css"')
    .replace('<script src="data.js"></script>', '<script>window.NOTES_MODE = true;</script>\n  <script src="data.js"></script>')
    .replace('<script src="app.js"></script>', '<script src="../app.js"></script>')
    .replace(/(href|action)="(next-up|browse|topics)\.html/g, '$1="../$2.html');
  if (!html.includes('window.NOTES_MODE')) throw new Error('notes page: script tags not found in templates/notes.html');
  fs.writeFileSync(path.join(dir, 'index.html'), html);
  fs.writeFileSync(path.join(dir, 'data.js'), dataJs(payload));
}

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

// Customer-facing copy for older ideas, keyed by id; a day file's own
// `public` block wins (the routine writes one for every new idea).
const PUBLIC_FILE = path.join(IDEAS_DIR, 'public.json');
function applyPublicCopy(ideas) {
  if (!fs.existsSync(PUBLIC_FILE)) return ideas;
  const copy = JSON.parse(fs.readFileSync(PUBLIC_FILE, 'utf8'));
  for (const i of ideas) if (!i.public && copy[i.id]) i.public = copy[i.id];
  return ideas;
}

function build() {
  let ideas = loadIdeas();
  ideas = applyPublicCopy(ideas);
  ideas = applyImplemented(ideas);
  ideas = applyTopics(ideas);

  const live = ideas.filter((i) => !i.placeholder);
  const topics = TOPIC_NAMES.map((name) => ({
    name,
    slug: topicSlug(name),
    count: live.filter((i) => i.topic === name).length,
  })).filter((t) => t.count > 0);

  for (const i of ideas) i.audience = audienceOf(i);
  applyStructure(ideas, loadStudio(ROOT));

  // The labels every idea now carries, for the browse page's facets.
  const structure = { families: familyTree(live), for: FOR, kinds: KINDS, sizes: SIZES };

  // A built idea carries its app's blurb, so the idea lists show what the app
  // does today (accuracy fixes, 6 Dec 2026).
  const blurbs = appBlurbs(ideas, ROOT);
  for (const i of ideas) if (blurbs.has(i.id)) i.appBlurb = blurbs.get(i.id);

  const payload = {
    generatedAt: new Date().toISOString(),
    meta: META,
    tiers: TIERS,
    audiences: AUDIENCES,
    topics,
    ...structure,
    total: live.length,
    ideas,
  };
  const publicPayload = {
    generatedAt: payload.generatedAt,
    meta: META,
    audiences: AUDIENCES,
    topics,
    ...structure,
    total: live.length,
    ideas: ideas.filter((i) => !i.placeholder).map(publicIdea),
  };
  const shelf = loadShelf(ideas);
  if (shelf) publicPayload.shelf = shelf;

  fs.rmSync(DIST_DIR, { recursive: true, force: true });
  copyDir(WEB_DIR, DIST_DIR);
  for (const f of fs.readdirSync(DIST_DIR)) {
    if (!f.endsWith('.html')) continue;
    const file = path.join(DIST_DIR, f);
    fs.writeFileSync(file, fillShell(fs.readFileSync(file, 'utf8')));
  }
  fs.writeFileSync(path.join(DIST_DIR, 'data.js'), dataJs(publicPayload));
  writeNotes(payload);
  buildStudio({ root: ROOT, dist: DIST_DIR, ideas, structure });

  const counts = {};
  for (const a of AUDIENCES) counts[a.key] = ideas.filter((i) => i.audience === a.key && !i.placeholder).length;
  console.log(`Built dist/ from ${ideas.length} ideas.`);
  console.log('  Per audience:', counts);
  const tally = (key) => {
    const m = {};
    for (const i of live) for (const v of [].concat(i[key] || 'none')) m[v] = (m[v] || 0) + 1;
    return Object.entries(m).map(([k, n]) => `${k} ${n}`).join(', ');
  };
  console.log(`  Structure: for (${tally('for')}); kind (${tally('kind')}); size (${tally('size')}); family (${tally('family')})`);
  const tagged = payload.ideas.filter((i) => i.topic && !i.placeholder).length;
  console.log(`  Topics: ${payload.topics.length} in use, ${tagged}/${payload.total} ideas tagged`);
  if (tagged < payload.total) {
    console.log(`    ${payload.total - tagged} untagged; run python3 scripts/tag_topics.py`);
  }
  console.log(`  data.js written, static files copied from web/.`);
}

// Run as a script it builds dist/; required (by the tests) it only exports.
if (require.main === module) build();

module.exports = { normalizeIdea, publicIdea, audienceOf, applyStructure, isConcept, CONCEPT_KEYS, readShelf };
