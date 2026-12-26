// HintWise Studio pages, written by build.js into dist/:
//   index.html             home: hero, featured apps, audiences, how it works, about
//   apps/index.html        every built app, with audience filters and a search box
//   apps/<slug>/index.html one page per app
//   ideas/<id>/index.html  one page per idea (since 2026-12-01; it used to
//                          open in a pop-up on the Next up pages)
//   topics/<slug>/index.html one page per topic: its apps, then its ideas
//   apps-data.js           the apps, for the topic map (web/next-up.html)
//   sitemap.xml, robots.txt every indexable public page (not the idea pages,
//                          which carry noindex since 2026-12-05), each app's
//                          own live address on hintwise.org (since
//                          2026-12-14), and where the sitemap is
//   contact/, privacy/, terms/  from site-info.js (since 2026-12-05)
// plus the shared navigation and footer that build.js also puts into the
// ideas pages (web/next-up.html, browse.html, topics.html). The menu calls
// /next-up.html "Ideas" (owner's default, 1 Dec 2026; it was "Next up"), and
// the address stays, so no link breaks.
//
// Inputs: the built apps (implemented.json merged into the ideas by build.js)
// and studio.json (public names, blurbs, audiences, featured order, and apps
// built outside the daily-ideas routine). Images come from web/media/, made by
// scripts/studio_media.js. Public pages carry no scores, evidence, competitor
// names, build times, tech stack or test counts: the fields read here are the
// customer-facing ones (publicNotes and an idea's `public` block).

const fs = require('fs');
const path = require('path');
const { INFO_PAGES, aboutInfo } = require('./site-info');

// The canonical address since the apex move (owner, "Step5 A", 6 Dec 2026):
// Studio is served at hintwise.org itself, and studio.hintwise.org answers
// 301 to it (netlify.toml). AdSense reviews the bare domain.
const SITE = 'https://hintwise.org';
const CONTACT = 'builder@hintwise.org';
const ACADEMIC_URL = 'https://pisanorg.github.io/yusuf/';
const NAME = 'HintWise Studio';
const OG_IMAGE = `${SITE}/og-image.png`;

const esc = (s) => String(s == null ? '' : s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

const mailto = (subject) => `mailto:${CONTACT}?subject=${encodeURIComponent(subject)}`;

// Every app moved from <app>.pisan.me to <app>.hintwise.org on 2026-11-08, and
// this site from daily-project-ideas.pisan.me to studio.hintwise.org (and to
// hintwise.org on 2026-12-06). Older
// records still name the old hosts; links are rewritten on the way out.
function hintwiseLinks(text) {
  return String(text)
    .replace(/https?:\/\/daily-project-ideas\.pisan\.me/g, SITE)
    .replace(/https?:\/\/([a-z0-9-]+)\.pisan\.me/g, 'https://$1.hintwise.org');
}

const slugOf = (url) => String(url).replace(/^https?:\/\//, '').split(/[./]/)[0];

// The site's audience filters, and how an idea's own audience maps onto them
// when studio.json has no entry for a new app.
const IDEA_AUDIENCE = {
  'small-business': 'small-business', education: 'educators', teams: 'developers', more: 'learners',
};
// studio.json's app audiences in the words of "Who it is for", the one list
// apps and ideas share (build.js, FOR): developers are software teams.
const APP_FOR = { 'small-business': 'small-business', developers: 'teams', educators: 'educators', learners: 'learners' };

function firstSentences(text, n) {
  const parts = String(text || '').match(/[^.!?]+[.!?]+(\s|$)/g) || [String(text || '')];
  return parts.slice(0, n).join(' ').replace(/\s+/g, ' ').trim();
}

// publicNotes end with "Limitation: ..." (or "Limitations:"). The page shows
// that part separately, under "Good to know".
function splitNotes(notes) {
  const m = String(notes || '').match(/^(.*?)\s*\bLimitations?:\s*(.*)$/s);
  if (!m) return { what: String(notes || '').trim(), limits: '' };
  const limits = m[2].trim();
  return { what: m[1].trim(), limits: limits.charAt(0).toUpperCase() + limits.slice(1) };
}

// Each app's topic and kind are set by hand in studio.json (navigation
// redesign, 1 Dec 2026), not guessed at build time; the build only checks
// them. The topic places the app in a family (ideas/topic-families.json).
function topicIndex(structure) {
  const byName = new Map();
  for (const f of (structure && structure.families) || []) {
    for (const t of f.topics) byName.set(t.name, { name: t.name, slug: t.slug, family: f.key });
  }
  return byName;
}

function placeApps(apps, studio, structure) {
  const topics = topicIndex(structure);
  const kinds = new Set((studio.kinds || []).map((k) => k.key));
  const entries = studio.apps || {};
  const off = [];
  for (const a of apps) {
    const e = entries[a.slug] || {};
    const t = topics.get(e.topic);
    a.for = [...new Set(a.audiences.map((k) => APP_FOR[k]).filter(Boolean))];
    a.topic = t ? t.name : '';
    a.topicSlug = t ? t.slug : '';
    a.family = t ? t.family : '';
    a.kind = kinds.has(e.kind) ? e.kind : '';
    if (!t || !a.kind) off.push(`${a.slug} (${!t ? `topic "${e.topic || ''}"` : ''}${!t && !a.kind ? ', ' : ''}${!a.kind ? `kind "${e.kind || ''}"` : ''})`);
  }
  if (off.length) console.warn(`  warning: studio.json needs a topic and a kind for ${off.join('; ')}`);
  return apps;
}

// A JPEG's width in pixels, from its frame header (for an image's srcset
// entry), or 0. The build has no image library and needs none for this.
function jpegWidth(file) {
  const b = fs.readFileSync(file);
  let i = 2;
  while (i + 9 < b.length && b[i] === 0xff) {
    const m = b[i + 1];
    if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return b.readUInt16BE(i + 7);
    i += 2 + b.readUInt16BE(i + 2);
  }
  return 0;
}

// The small images (web/media/thumbs/<slug>.jpg, 400 x 250, made by
// scripts/studio_thumbs.py and committed): the topic map's tiles show them,
// and an app card offers them with the full image (srcset), so a browser
// takes the small one when the card is small enough. `sizes` is how wide a
// card is: on the Apps page (two to four across, one on a phone) and in the
// grids of the topic and app pages (one across below 648 px).
const THUMB_W = 400;
const CARD_SIZES = {
  catalog: '(max-width: 559px) calc(100vw - 32px), 360px',
  grid: '(max-width: 647px) calc(100vw - 32px), 400px',
};
const srcsetOf = (app) => (app.thumb && app.imageW > THUMB_W ? `${app.thumb} ${THUMB_W}w, ${app.image} ${app.imageW}w` : '');

function collectApps(ideas, studio, mediaDir) {
  const entries = studio.apps || {};
  const apps = [];
  const seen = new Set();
  for (const idea of ideas) {
    if (!idea.implemented || idea.placeholder || !idea.url) continue;
    const slug = slugOf(idea.url);
    if (seen.has(slug)) continue;
    seen.add(slug);
    const e = entries[slug] || {};
    const pub = idea.public || {};
    const notes = splitNotes(idea.publicNotes);
    apps.push({
      slug,
      title: e.title || idea.title,
      url: hintwiseLinks(e.url || idea.url),
      blurb: e.blurb || pub.summary || firstSentences(notes.what, 1) || idea.summary,
      featuredBlurb: e.featuredBlurb || '',
      audiences: e.audiences || [IDEA_AUDIENCE[idea.audience] || 'learners'],
      problem: pub.problem || '',
      forWhom: pub.forWhom || '',
      // studio.json may correct an idea's benefits for the app as built
      // (accuracy fixes, 6 Dec 2026); the idea's own record is unchanged.
      benefits: Array.isArray(e.benefits) ? e.benefits : Array.isArray(pub.benefits) ? pub.benefits : [],
      what: notes.what || idea.description || '',
      limits: notes.limits,
      date: idea.implementedOn || '',
    });
  }
  for (const [slug, e] of Object.entries(entries)) {
    if (seen.has(slug) || !e.url) continue;
    seen.add(slug);
    const notes = splitNotes(e.description);
    apps.push({
      slug, title: e.title, url: hintwiseLinks(e.url), blurb: e.blurb, featuredBlurb: e.featuredBlurb || '',
      audiences: e.audiences || ['learners'], problem: e.problem || '', forWhom: e.forWhom || '',
      benefits: e.benefits || [], what: notes.what, limits: notes.limits, date: e.date || '',
    });
  }
  for (const a of apps) {
    const jpg = path.join(mediaDir, `${a.slug}.jpg`);
    a.image = fs.existsSync(jpg) ? `/media/${a.slug}.jpg` : '';
    a.imageW = a.image ? jpegWidth(jpg) : 0;
    a.thumb = a.image && fs.existsSync(path.join(mediaDir, 'thumbs', `${a.slug}.jpg`)) ? `/media/thumbs/${a.slug}.jpg` : '';
    a.video = fs.existsSync(path.join(mediaDir, `${a.slug}.mp4`)) ? `/media/${a.slug}.mp4` : '';
  }
  // Featured first, in the owner's order; then newest first; undated last.
  const featured = studio.featured || [];
  const rank = (a) => (featured.includes(a.slug) ? featured.indexOf(a.slug) : featured.length);
  apps.sort((a, b) => rank(a) - rank(b)
    || (b.date || '').localeCompare(a.date || '')
    || a.title.localeCompare(b.title));
  return apps;
}

// ---- Page shell -------------------------------------------------------------

// The HintWise light and dark switch (claude-built-apps platform/src/theme,
// copied unchanged into web/: hw-theme.js and its head snippet, theme-init.js,
// as web/hw-theme-init.js). The snippet goes inline, first in <head>, so the
// page's first paint already has the visitor's theme; the button script loads
// deferred; <hw-theme-toggle> sits at the right of the header. claude-built-apps
// scripts/theme-audit.mjs hashes both on the live site, so neither is edited.
const THEME_INIT = fs.readFileSync(path.join(__dirname, 'web', 'hw-theme-init.js'), 'utf8');
const THEME_HEAD = `<script>${THEME_INIT}</script>`;
const THEME_SCRIPT = '<script defer src="/hw-theme.js"></script>';

// The icon is a file, web/favicon.svg (a data: address failed the HTML checker
// and left no icon file for search engines; 6 Dec 2026).
const FAVICON_LINK = '<link rel="icon" href="/favicon.svg" type="image/svg+xml" />';

// robots: a robots meta value, e.g. 'noindex, follow' (idea pages); none by default.
function head({ title, description, pathname, robots }) {
  const url = SITE + pathname;
  return `${THEME_HEAD}
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />${robots ? `\n  <meta name="robots" content="${esc(robots)}" />` : ''}
  <link rel="canonical" href="${url}" />
  <meta name="theme-color" content="#fcfbf8" media="(prefers-color-scheme: light)" />
  <meta name="theme-color" content="#12141a" media="(prefers-color-scheme: dark)" />
  <meta property="og:site_name" content="${NAME}" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:url" content="${url}" />
  <meta property="og:image" content="${OG_IMAGE}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="HintWise Studio: small, focused software for small businesses, startups and educators" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(description)}" />
  <meta name="twitter:image" content="${OG_IMAGE}" />
  ${FAVICON_LINK}
  <link rel="preload" href="/fonts/atkinson-next-latin-var.woff2" as="font" type="font/woff2" crossorigin />
  <link rel="preload" href="/fonts/nunito-latin-var.woff2" as="font" type="font/woff2" crossorigin />
  <link rel="stylesheet" href="/styles.css" />
  ${THEME_SCRIPT}`;
}

function nav(active) {
  const cur = (k) => (k === active ? ' aria-current="page"' : '');
  return `<a class="skip" href="#main">Skip to content</a>
  <header class="site-nav">
    <div class="wrap site-nav__inner">
      <a class="wordmark" href="/" aria-label="HintWise Studio, home">HintWise<span> Studio</span></a>
      <nav class="site-nav__links" aria-label="Main">
        <a href="/apps/"${cur('apps')}>Apps</a>
        <a href="/next-up.html"${cur('next-up')}>Ideas</a>
        <a class="nav-about" href="/about/"${cur('about')}>About</a>
        <a class="site-nav__cta" href="/contact/"${cur('contact')}>Contact</a>
      </nav>
      <hw-theme-toggle></hw-theme-toggle>
    </div>
  </header>`;
}

// The same words as the footer the claude-built-apps deploy adds to each app
// (claude-built-apps/scripts/site-footer.mjs), minus the "More apps" link,
// which would point at this site.
function footer() {
  return `<footer class="site-footer">
    <div class="wrap">
      <a class="wordmark" href="/">HintWise<span> Studio</span></a>
      <p>
        HintWise builds tools like these for small businesses, startups and educators.<br>
        Built with Claude, guided by experts.<br>
        Want something like this for your own work? <span class="nb">Email <a href="${esc(mailto('Project idea (via HintWise Studio)'))}">${CONTACT}</a>.</span><br>
        Paid projects welcome, <span class="nb">interesting ones may be done for free&nbsp;:-)</span><br>
        Academic page: <a href="${ACADEMIC_URL}">${ACADEMIC_URL}</a>
      </p>
      <p class="site-footer__name">Yusuf Pisan, Chief Education Officer, HintWise</p>
      <p class="site-footer__links"><a href="/apps/">All apps</a><a href="/next-up.html">Ideas</a><a href="/#how">How it works</a><a href="/about/">About</a><a href="/contact/">Contact</a><a href="/privacy/">Privacy</a><a href="/terms/">Terms</a></p>
    </div>
  </footer>`;
}

function page({ title, description, pathname, active, body, scripts = '', robots }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  ${head({ title, description, pathname, robots })}
</head>
<body data-page="studio-${active || 'page'}">
  ${nav(active)}
  <main id="main">
${body}
  </main>
  ${footer()}
  <script src="/studio.js" defer></script>${scripts}
</body>
</html>
`;
}

// ---- Pieces -----------------------------------------------------------------

function audienceLabel(studio, key) {
  const a = (studio.audiences || []).find((x) => x.key === key);
  return a ? a.label : key;
}

// Decorative media: the title link next to it is the accessible link, so the
// picture is hidden from assistive technology and skipped by the keyboard.
// A card (`sizes` set) also offers the small image, for the browser to take
// when the card does not need the full one.
function media(app, { video = false, eager = false, sizes = '' } = {}) {
  if (!app.image) return '';
  const set = sizes && srcsetOf(app);
  const inner = video && app.video
    ? `<video autoplay muted loop playsinline preload="metadata" poster="${app.image}" width="960" height="600"><source src="${app.video}" type="video/mp4"></video>`
    : `<img src="${app.image}"${set ? ` srcset="${set}" sizes="${sizes}"` : ''} alt="" width="960" height="600"${eager ? '' : ' loading="lazy"'} decoding="async">`;
  return `<a class="media" href="/apps/${app.slug}/" tabindex="-1" aria-hidden="true">${inner}</a>`;
}

function featureCard(app, studio) {
  return `      <article class="feature">
        ${media(app, { video: true })}
        <div class="feature__body">
          <p class="eyebrow">For ${esc(app.audiences.map((k) => audienceLabel(studio, k).toLowerCase()).join(' and '))}</p>
          <h3 class="feature__title"><a href="/apps/${app.slug}/">${esc(app.title)}</a></h3>
          <p class="feature__blurb">${esc(app.featuredBlurb || app.blurb)}</p>
          <p class="feature__actions">
            <a class="btn btn--small" href="${esc(app.url)}">Open ${esc(app.title)}</a>
            <a class="btn btn--quiet btn--small" href="/apps/${app.slug}/">About this app</a>
          </p>
        </div>
      </article>`;
}

// One app card: the picture, the title (the link), the blurb, its topic and
// kind, and Open. app.js draws the same markup on the Apps page as the
// filters change. `topic: false` leaves the topic out (on a topic's page);
// `sizes` says how wide the card is (CARD_SIZES).
function appCard(app, studio, level = 3, { topic = true, sizes = CARD_SIZES.grid } = {}) {
  const kind = (studio.kinds || []).find((k) => k.key === app.kind);
  const tags = [];
  if (topic && app.topic) tags.push(`<span class="tag">${esc(app.topic)}</span>`);
  if (kind) tags.push(`<span class="tag">${esc(kind.label)}</span>`);
  return `      <article class="app-card">
        ${media(app, { sizes })}
        <div class="app-card__body">
          <h${level} class="app-card__title"><a href="/apps/${app.slug}/">${esc(app.title)}</a></h${level}>
          <p class="app-card__blurb">${esc(app.blurb)}</p>
          <p class="app-card__meta">${tags.join('')}<a class="app-card__open" href="${esc(app.url)}" aria-label="Open ${esc(app.title)}">Open &#8599;</a></p>
        </div>
      </article>`;
}

// The Apps / Ideas tab pair at the top of /apps/ and of the browse page
// (web/browse.html has the same markup). app.js points the other tab at the
// other list with the filters both share: search, who it is for, topic.
function tabs(current) {
  const tab = (key, href, label) => (key === current
    ? `<a class="tabs__tab" href="${href}" aria-current="page">${label}</a>`
    : `<a class="tabs__tab" id="tab-other" href="${href}">${label}</a>`);
  return `<nav class="tabs" aria-label="Apps or ideas">${tab('apps', '/apps/', 'Apps')}${tab('ideas', '/browse.html', 'Ideas')}</nav>`;
}

// ---- Pages ------------------------------------------------------------------

function homePage(apps, studio) {
  const bySlug = new Map(apps.map((a) => [a.slug, a]));
  const featured = (studio.featured || []).map((s) => bySlug.get(s)).filter(Boolean);
  const tiles = (studio.audiences || []).map((a) => {
    const n = apps.filter((x) => x.audiences.includes(a.key)).length;
    return `      <a class="tile" href="/apps/?for=${APP_FOR[a.key] || a.key}">
        <span class="tile__label">${esc(a.label)}</span>
        <span class="tile__blurb">${esc(a.blurb)}</span>
        <span class="tile__count">${n} apps &rarr;</span>
      </a>`;
  }).join('\n');
  const tell = esc(mailto('Project idea (via HintWise Studio)'));
  const body = `    <section class="studio-hero wrap" aria-labelledby="hero-title">
      <h1 class="studio-hero__title" id="hero-title">Small, focused software that does one job well.</h1>
      <p class="studio-hero__lead">HintWise builds apps for small businesses, startups and educators. Tell us the problem; you get a working app in days.</p>
      <p class="studio-hero__cta">
        <a class="btn" href="${tell}">Tell us what you need</a>
        <a class="btn btn--quiet" href="/apps/">See the apps</a>
      </p>
      <p class="studio-hero__meta">${apps.length} apps built and live.</p>
    </section>

    <section class="band wrap" aria-labelledby="featured-title">
      <div class="band__head">
        <p class="eyebrow">Featured</p>
        <h2 class="band__title" id="featured-title">A few of the apps we have built</h2>
      </div>
      <div class="features">
${featured.map((a) => featureCard(a, studio)).join('\n')}
      </div>
      <p class="band__more"><a class="btn btn--quiet" href="/apps/">All ${apps.length} apps &rarr;</a></p>
    </section>

    <section class="band wrap" aria-labelledby="who-title">
      <div class="band__head">
        <p class="eyebrow">Who it's for</p>
        <h2 class="band__title" id="who-title">Find the apps made for you</h2>
      </div>
      <div class="tiles">
${tiles}
      </div>
    </section>

    <section class="band wrap" id="how" aria-labelledby="how-title">
      <div class="band__head">
        <p class="eyebrow">How it works</p>
        <h2 class="band__title" id="how-title">From a paragraph to a working app</h2>
      </div>
      <ol class="steps">
        <li><h3>Describe the problem</h3><p>Email a paragraph: who is stuck, what they do today and what it costs them. We will tell you honestly whether software is the right answer.</p></li>
        <li><h3>A working app in days</h3><p>A small first version that does the core job, ready for real people to try. Then improvements from what they say.</p></li>
        <li><h3>Use it or own it</h3><p>Use the app as it is, or take it and make it yours.</p></li>
      </ol>
      <div class="callout">
        <p>Paid projects welcome, interesting ones may be done for free :-)</p>
        <a class="btn" href="${tell}">Tell us what you need</a>
      </div>
    </section>

    <section class="band wrap" id="about" aria-labelledby="about-title">
      <div class="band__head">
        <p class="eyebrow">About</p>
        <h2 class="band__title" id="about-title">Built with Claude, guided by experts</h2>
      </div>
      <div class="about">
        <div>
          <p class="about__name">Yusuf Pisan</p>
          <p class="about__role">Chief Education Officer, HintWise</p>
        </div>
        <div class="about__text">
          <p>HintWise apps are built with Claude and guided by experts. Claude writes the code. I pick the problems, set the bar and decide what goes live.</p>
          <p>Want to see what might come next? <a href="/next-up.html">Ideas</a> lists problems we could solve, with new ones every morning.</p>
          <p class="about__links">
            <a class="btn btn--quiet btn--small" href="/about/">More about HintWise</a>
            <a class="btn btn--quiet btn--small" href="${ACADEMIC_URL}">Academic page</a>
            <a class="btn btn--quiet btn--small" href="/apps/">More apps</a>
          </p>
        </div>
      </div>
    </section>
`;
  // Links shared before the redesign (/?idea=<id>) open that idea on Next up.
  const redirect = `
  <script>(function(){var q=location.search;if(/[?&]idea=/.test(q))location.replace('/next-up.html'+q);})();</script>`;
  return page({
    title: 'HintWise Studio: small, focused software for small businesses, startups and educators',
    description: `HintWise builds small, focused apps for small businesses, startups and educators. See ${apps.length} apps already built, or tell us what you need.`,
    pathname: '/',
    active: 'home',
    body,
    scripts: redirect,
  });
}

// Every app, with the catalog of the browse page (app.js, from apps-data.js):
// search, who it is for, topic by family and kind, with live counts and
// removable pills, and the Filters button on a phone. The cards are in the
// page for visitors and crawlers without scripts; the filters then stay
// hidden. Links from before 1 Dec 2026 (/apps/?for=developers) still work.
function appsPage(apps, studio) {
  const body = `    <header class="studio-head wrap">
      <h1 class="studio-head__title">Apps</h1>
      <p class="studio-head__sub">Every app HintWise has built, all live. Open one and try it, or ask for one like it.</p>
    </header>
    <div class="wrap">${tabs('apps')}</div>
    <div class="wrap catalog">
      <aside class="facets" id="facets" data-open="false" aria-label="Search and filters" hidden>
        <div class="facet facet--search" role="search">
          <label class="facet__label" for="q">Search</label>
          <div class="search">
            <input type="search" id="q" class="search__input" placeholder="Search apps" autocomplete="off" />
            <button class="search__clear" id="q-clear" type="button" aria-label="Clear search" hidden>&times;</button>
          </div>
        </div>
        <div class="facets__body" id="facet-groups"></div>
      </aside>
      <section class="results" aria-label="Apps">
        <div class="toolbar">
          <button class="btn btn--quiet btn--small filterbtn" id="filterbtn" type="button" aria-expanded="false" aria-controls="facet-groups">Filters</button>
          <p class="toolbar__count" id="result-count" aria-live="polite" tabindex="-1">${apps.length} apps</p>
        </div>
        <div class="activebar" id="activebar"></div>
        <div class="appgrid" id="results">
${apps.map((a) => appCard(a, studio, 2, { sizes: CARD_SIZES.catalog })).join('\n')}
        </div>
        <p class="empty" id="no-results" hidden>No apps match. Remove a filter, try another word, or <a href="${esc(mailto('Project idea (via HintWise Studio)'))}">tell us what you need</a>.</p>
      </section>
    </div>
`;
  return page({
    title: 'Apps · HintWise Studio',
    description: `All ${apps.length} apps HintWise has built, for small businesses, software teams, educators and learners. Each one is live: open it and try it.`,
    pathname: '/apps/',
    active: 'apps',
    body,
    scripts: '\n  <script src="/apps-data.js"></script>\n  <script src="/app.js"></script>',
  });
}

// App guides (guides.js): rendered under the app's own sections.
const { loadGuides, guideSection } = require('./guides');

function appPage(app, apps, studio, forLabels = {}, guide = null) {
  const p = (text) => String(text).split(/\n{2,}/).map((t) => `<p>${esc(t.trim())}</p>`).join('\n          ');
  const sections = [];
  if (app.problem) sections.push(`<section><h2>The problem</h2>\n          ${p(app.problem)}</section>`);
  if (app.what) sections.push(`<section><h2>What it does</h2>\n          ${p(app.what)}</section>`);
  if (app.benefits.length) {
    sections.push(`<section><h2>What you get</h2>\n          <ul>${app.benefits.map((b) => `<li>${esc(b)}</li>`).join('')}</ul></section>`);
  }
  if (app.limits) sections.push(`<section><h2>Good to know</h2>\n          ${p(app.limits)}</section>`);
  const who = app.forWhom || `${app.audiences.map((k) => audienceLabel(studio, k)).join(' and ')}.`;
  const related = apps.filter((a) => a.slug !== app.slug && a.audiences.includes(app.audiences[0])).slice(0, 3);
  const like = esc(mailto(`Something like ${app.title} (via HintWise Studio)`));
  const kind = (studio.kinds || []).find((k) => k.key === app.kind);
  const body = `    <div class="wrap">
      <p class="crumbs"><a href="/apps/">Apps</a> / ${esc(app.title)}</p>
      <header class="app-hero">
        <h1 class="app-hero__title">${esc(app.title)}</h1>
        <p class="app-hero__lead">${esc(app.blurb)}</p>
        <p class="studio-hero__cta">
          <a class="btn" href="${esc(app.url)}">Open ${esc(app.title)} &#8599;</a>
          <a class="btn btn--quiet" href="${like}">Want one like this?</a>
        </p>
      </header>
      ${app.image ? `<figure class="app-shot">${media(app, { video: true, eager: true })}</figure>` : ''}
      <div class="app-cols">
        <div class="prose">
          ${sections.join('\n          ')}${guide ? `\n          ${guide.html}` : ''}
        </div>
        <aside class="side">
          <div class="side__box">
            <h2>Who it's for</h2>
            <p>${esc(who)}</p>
            <ul class="taglist">${app.for.map((k) => `<li><a href="/apps/?for=${k}">${esc(forLabels[k] || k)}</a></li>`).join('')}</ul>
          </div>
          ${app.topic || kind ? `<div class="side__box">
            <h2>About this app</h2>
            <dl class="labels">${app.topic ? `<dt>Topic</dt><dd><a href="${topicPath(app.topicSlug)}">${esc(app.topic)}</a></dd>` : ''}${kind ? `<dt>Kind</dt><dd><a href="/apps/?kind=${esc(kind.key)}">${esc(kind.label)}</a></dd>` : ''}</dl>
          </div>` : ''}
          <div class="side__box side__box--cta">
            <h2>Want one like this?</h2>
            <p>Email <a href="${like}">${CONTACT}</a> with a paragraph about your problem.</p>
            <p>Paid projects welcome, interesting ones may be done for free :-)</p>
          </div>
        </aside>
      </div>
${related.length ? `      <section class="band" aria-labelledby="more-title">
        <div class="band__head"><h2 class="band__title" id="more-title">More for ${esc(audienceLabel(studio, app.audiences[0]).toLowerCase())}</h2></div>
        <div class="appgrid">
${related.map((a) => appCard(a, studio)).join('\n')}
        </div>
      </section>` : ''}
    </div>
`;
  return page({
    title: `${app.title} · HintWise Studio`,
    description: app.blurb,
    pathname: `/apps/${app.slug}/`,
    active: 'apps',
    body,
  });
}

// ---- One page per idea ------------------------------------------------------------
// /ideas/<id>/ for every idea on the public site, so an idea can be found by
// search engines and shared as a plain link (it used to open in a pop-up).
// The fields are the customer-facing ones the pop-up showed: the summary, the
// problem, who it is for, what it would do and its features, plus the labels
// the browse page filters on. Nothing from the owner's notes.

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
function fmtDate(d) {
  const m = String(d || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
  return m ? `${MONTHS[+m[2] - 1]} ${+m[3]}, ${m[1]}` : '';
}

const ideaPath = (idea) => `/ideas/${encodeURIComponent(idea.id)}/`;
const topicPath = (slug) => `/topics/${encodeURIComponent(slug)}/`;
const browseHref = (key, value) => `/browse.html?${key}=${encodeURIComponent(value)}`;

function clip(text, max) {
  const s = String(text || '').replace(/\s+/g, ' ').trim();
  return s.length <= max ? s : `${s.slice(0, max - 1).replace(/\s+\S*$/, '')}…`;
}

const norm = (s) => String(s || '').replace(/\s+/g, ' ').trim();

// Where the sentences of a text end (offsets just past each one). A sentence
// ends at . ! or ? (with any closing quotes or brackets after it) followed by
// a space and a word that does not start in lower case, outside brackets and
// quotes, and not on an abbreviation: so not inside "(e.g., "Is it? Or")",
// not at "agreement vs. disagreement" or "(.apkg)", not after "e.g.".
const NOT_AN_END = /(?:^|[\s(])(?:vs|e\.g|i\.e|etc|cf|approx|incl|dr|mr|mrs|ms)\.$/i;
function sentenceEnds(text) {
  const ends = [];
  let depth = 0;
  let quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const c = text[i];
    if (c === '(' || c === '[') depth += 1;
    else if ((c === ')' || c === ']') && depth > 0) depth -= 1;
    else if (c === '\u201c') quoted = true;
    else if (c === '\u201d') quoted = false;
    else if (c === '"') quoted = !quoted;
    if (!/[.!?]/.test(c)) continue;
    let j = i + 1;
    while (j < text.length && /[.!?]/.test(text[j])) j += 1;
    // Closing quotes and brackets belong to the sentence they close.
    let d = depth;
    let q = quoted;
    while (j < text.length && /["\u201d')\]]/.test(text[j])) {
      if (text[j] === ')' || text[j] === ']') d = Math.max(0, d - 1);
      else if (text[j] === '"' || text[j] === '\u201d') q = false;
      j += 1;
    }
    const after = text.slice(j);
    const next = !after || /^\s+(?=[^\sa-z])/.test(after);
    if (next && d === 0 && !q && !NOT_AN_END.test(text.slice(0, i + 1))) ends.push(j);
    i = j - 1;
    depth = d;
    quoted = q;
  }
  return ends;
}

// A summary that build.js cut short ends in an ellipsis: keep its whole
// sentences, or all of it when it has none.
function wholeSentences(summary) {
  const s = norm(summary);
  if (!s.endsWith('\u2026')) return s;
  const ends = sentenceEnds(s);
  return ends.length ? s.slice(0, ends[ends.length - 1]) : s;
}

// The lead of an idea page and the rest of its description, so the page does
// not say the same thing twice, once cut off.
// - When the description holds the summary's last words, the lead runs from
//   the start of the description to the end of the sentence where the
//   summary stops, and the rest follows under "What it would do". This is
//   the usual case for the older ideas, whose summary is their description
//   cut down by build.js (its sentence split can start mid-sentence after
//   "Phaser.js" or "e.g.").
// - When it does not, a cut-down summary (`summaryDerived`) is a fragment:
//   build.js splits on any ". " and skips text without one, so a summary can
//   be `, "Did the AI hallucinate a fact? ").` or end in a stray "apkg)."
//   (review R2-2). The lead is then the description's own opening: two whole
//   sentences when they fit in 300 characters, else one.
// - A summary written for the idea and not found in its description leads as
//   it is, and the whole description follows.
function splitLead(summary, description, derived) {
  const s = norm(summary);
  const d = norm(description);
  if (!d) return { lead: wholeSentences(s), rest: '' };
  const ends = sentenceEnds(d);
  const cut = (end) => ({ lead: d.slice(0, end || d.length).trim(), rest: d.slice(end || d.length).trim() });
  const tail = s.replace(/\u2026$/, '').trim().slice(-30);
  const at = tail ? d.indexOf(tail) : -1;
  if (at >= 0) return cut(ends.find((e) => e >= at + tail.length));
  if (derived) return cut(ends[1] && ends[1] <= 300 ? ends[1] : ends[0]);
  return { lead: wholeSentences(s), rest: d === s ? '' : d };
}

// Newest first, as the browse page sorts by default.
function byNewest(a, b) {
  return (b.date || '').localeCompare(a.date || '') || (b.n || 0) - (a.n || 0) || a.id.localeCompare(b.id);
}

function labelsOf(structure) {
  const map = (list) => Object.fromEntries((list || []).map((x) => [x.key, x.label]));
  const fam = {};
  for (const f of structure.families || []) fam[f.key] = f;
  return { for: map(structure.for), kind: map(structure.kinds), size: map(structure.sizes), family: fam };
}

// One result row, the same markup app.js builds on the browse page. The
// title is the link; it stretches over the row so the whole row is a target.
function ideaRow(idea, L, level = 3) {
  const pub = idea.public || {};
  const tags = [];
  if (idea.implemented) tags.push('<span class="tag tag--built">Built</span>');
  if (idea.topic) tags.push(`<span class="tag">${esc(idea.topic)}</span>`);
  if (idea.kind) tags.push(`<span class="tag">${esc(L.kind[idea.kind] || idea.kind)}</span>`);
  if (idea.size) tags.push(`<span class="tag tag--size">${esc(L.size[idea.size] || idea.size)}</span>`);
  return `<article class="idea-row">
          <h${level} class="idea-row__title"><a href="${ideaPath(idea)}">${esc(idea.title)}</a></h${level}>
          <p class="idea-row__summary">${esc((idea.implemented && idea.appBlurb) || pub.summary || idea.summary)}</p>${!idea.implemented && idea.firstThirtySeconds ? `
          <p class="idea-row__first"><strong>First 30 seconds: </strong>${esc(idea.firstThirtySeconds)}</p>` : ''}
          <p class="idea-row__meta">${tags.join('')}<span class="idea-row__date">${esc(fmtDate(idea.date))}</span></p>
        </article>`;
}

function ideaPage(idea, ctx) {
  const { L, byTopic, appBySlug } = ctx;
  const pub = idea.public || {};
  const built = !!(idea.implemented && idea.url);
  const app = built ? appBySlug.get(slugOf(idea.url)) : null;
  const fam = L.family[idea.family];
  const p = (text) => String(text).split(/\n{2,}/).map((t) => `<p>${esc(t.trim())}</p>`).join('\n            ');
  const list = (items) => `<ul>${items.map((t) => `<li>${esc(typeof t === 'string' ? t : (t && (t.name || t.title)) || '')}</li>`).join('')}</ul>`;
  const benefits = Array.isArray(pub.benefits) && pub.benefits.length ? pub.benefits : null;

  const sections = [];
  let lead;
  if (built) {
    // A built idea shows what the public pop-up showed: the summary, the app's
    // public notes, and the idea's customer-facing copy if it has some. The
    // original write-up (description, key features) is the owner's notes: it
    // often names the tech stack.
    // A summary still cut off mid-sentence is left out; What it does leads.
    // The page says the idea is live as an app, so it describes the app as
    // built: the app's blurb leads and the app's benefits are listed, which
    // carry studio.json's corrections (accuracy fixes, 6 Dec 2026).
    lead = wholeSentences((app && app.blurb) || pub.summary || idea.summary);
    if (lead.endsWith('\u2026')) lead = '';
    if (idea.publicNotes) sections.push(`<section><h2>What it does</h2>\n            ${p(idea.publicNotes)}</section>`);
    if (pub.problem) sections.push(`<section><h2>The problem</h2>\n            ${p(pub.problem)}</section>`);
    if (pub.forWhom) sections.push(`<section><h2>Who it is for</h2>\n            ${p(pub.forWhom)}</section>`);
    const builtBenefits = app && app.benefits.length ? app.benefits : benefits;
    if (builtBenefits) sections.push(`<section><h2>What you get</h2>\n            ${list(builtBenefits)}</section>`);
  } else {
    // An older idea's summary is its description cut short; lead with the
    // description's opening sentences instead and go on with the rest, so
    // the page does not say the same thing twice, once cut off (splitLead).
    const split = pub.summary ? splitLead(pub.summary, '') : splitLead(idea.summary, idea.description, idea.summaryDerived);
    lead = split.lead;
    // A concept card (schemaVersion 4): the pitch leads, then the first 30
    // seconds of play.
    if (idea.firstThirtySeconds) sections.push(`<section><h2>The first 30 seconds</h2>\n            ${p(idea.firstThirtySeconds)}</section>`);
    const problem = pub.problem || idea.problemStatement;
    if (problem) sections.push(`<section><h2>The problem</h2>\n            ${p(problem)}</section>`);
    const forWhom = pub.forWhom || idea.targetCustomer;
    if (forWhom) sections.push(`<section><h2>Who it is for</h2>\n            ${p(forWhom)}</section>`);
    const what = benefits ? list(benefits) : split.rest ? p(split.rest) : '';
    if (what) sections.push(`<section><h2>What it would do</h2>\n            ${what}</section>`);
    const features = (idea.keyFeatures && idea.keyFeatures.length ? idea.keyFeatures
      : (idea.mvpScope && idea.mvpScope.features) || []).filter(Boolean);
    if (features.length) sections.push(`<section><h2>Key features</h2>\n            ${list(features)}</section>`);
  }
  const summary = lead || norm(idea.publicNotes) || idea.title;

  // Previous and next in the same topic, newest first; then up to four more,
  // the ones for the same people first, then the nearest in date. An idea
  // with no topic yet (tag_topics.py has not run) gets none of these.
  const same = idea.topic ? byTopic.get(idea.topic) || [idea] : [idea];
  const at = same.indexOf(idea);
  const prev = at > 0 ? same[at - 1] : null;
  const next = at >= 0 && at < same.length - 1 ? same[at + 1] : null;
  const who = (idea.for || [])[0];
  const more = same
    .filter((x) => x !== idea && x !== prev && x !== next)
    .map((x) => ({ x, near: Math.abs(same.indexOf(x) - at), mine: (x.for || []).includes(who) ? 0 : 1 }))
    .sort((a, b) => a.mine - b.mine || a.near - b.near)
    .slice(0, 4)
    .map((m) => m.x)
    .sort(byNewest);
  const step = (x, dir) => (x ? `<a class="prevnext__link prevnext__link--${dir}" href="${ideaPath(x)}" rel="${dir}">
            <span class="prevnext__dir">${dir === 'prev' ? `&larr; Previous in ${esc(idea.topic)}` : `Next in ${esc(idea.topic)} &rarr;`}</span>
            <span class="prevnext__title">${esc(x.title)}</span>
          </a>` : '<span></span>');

  const topicSlug = idea.topicSlug || '';
  // Ideas (the topic map) › the family on the map › the topic's own page.
  const crumbs = [`<a href="/next-up.html">Ideas</a>`];
  if (fam) crumbs.push(`<a href="/next-up.html#family-${esc(fam.key)}">${esc(fam.name)}</a>`);
  if (idea.topic) crumbs.push(`<a href="${topicPath(topicSlug)}">${esc(idea.topic)}</a>`);

  const dd = (pairs) => pairs.filter((x) => x[1]).map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
  const link = (key, value, label) => `<a href="${browseHref(key, value)}">${esc(label)}</a>`;
  const labels = dd([
    ['Topic', idea.topic ? link('topic', topicSlug, idea.topic) : ''],
    ['For', (idea.for || []).map((k) => link('for', k, L.for[k] || k)).join(', ')],
    ['Kind', idea.kind ? link('kind', idea.kind, L.kind[idea.kind] || idea.kind) : ''],
    ['Size', idea.size ? link('size', idea.size, L.size[idea.size] || idea.size) : ''],
    ['Proposed', esc(fmtDate(idea.date))],
    ['Built', built ? esc(fmtDate(idea.implementedOn) || 'Yes') : ''],
  ]);

  // The same email the pop-up offered, with the same subject.
  const subject = `${built ? 'Something like ' : 'Build this: '}${idea.title} (${idea.id})`;
  const ask = built ? 'Want something like this for your own work?' : 'Want this built, or something close to it?';
  const appTitle = app ? app.title : idea.title;
  const banner = built ? `<div class="built-banner">
          <span class="tag tag--built">Built</span>
          <p>This idea is live as <strong>${esc(appTitle)}</strong>.</p>
          <a class="btn btn--small" href="/apps/${esc(slugOf(idea.url))}/">See the app</a>
        </div>` : '';

  const body = `    <div class="wrap">
      <nav class="crumbs" aria-label="Breadcrumb">${crumbs.join(' <span aria-hidden="true">&rsaquo;</span> ')}</nav>
      <div class="ideapage">
        <article class="ideapage__main prose">
          <p class="eyebrow">${built ? 'Built idea' : 'Idea'} &middot; ${esc(fmtDate(idea.date))}</p>
          <h1 class="ideapage__title">${esc(idea.title)}</h1>
          ${banner}
          ${lead ? `<p class="ideapage__lead">${esc(lead)}</p>` : ''}
          ${sections.join('\n          ')}
          ${prev || next ? `<nav class="prevnext" aria-label="More in ${esc(idea.topic)}">
          ${step(prev, 'prev')}
          ${step(next, 'next')}
          </nav>` : ''}
        </article>
        <aside class="side">
          <div class="side__box">
            <h2>About this idea</h2>
            <dl class="labels">${labels}</dl>
          </div>
          <div class="side__box side__box--cta">
            <h2>${built ? 'Want one like this?' : 'Want this built?'}</h2>
            <p>${ask}</p>
            <p><a class="btn btn--small" href="${esc(mailto(subject))}">Email ${CONTACT}</a></p>
            <p class="side__note">Subject: ${esc(subject)}</p>
          </div>
        </aside>
      </div>
${more.length ? `      <section class="band band--tight" aria-labelledby="more-title">
        <div class="band__head"><h2 class="band__title" id="more-title">More in ${esc(idea.topic)}</h2></div>
        <div class="idea-rows">
        ${more.map((x) => ideaRow(x, L)).join('\n        ')}
        </div>
        <p class="band__more"><a class="btn btn--quiet" href="${browseHref('topic', topicSlug)}">All ${same.length} ideas in ${esc(idea.topic)} &rarr;</a></p>
      </section>` : ''}
    </div>
`;
  return page({
    title: `${idea.title} · Ideas · ${NAME}`,
    description: clip(summary, 160),
    pathname: ideaPath(idea),
    active: 'next-up',
    body,
    // Ideas are proposals written by the daily routine, not built software:
    // kept for visitors, out of search indexes and the sitemap (AdSense
    // readiness plan, owner's yes of 5 Dec 2026). follow, so the app and
    // topic pages they link to are still found.
    robots: 'noindex, follow',
  });
}

function writeIdeaPages(dist, ideas, apps, structure) {
  const live = ideas.filter((i) => !i.placeholder);
  const byTopic = new Map();
  for (const i of live.slice().sort(byNewest)) {
    if (!byTopic.has(i.topic)) byTopic.set(i.topic, []);
    byTopic.get(i.topic).push(i);
  }
  const ctx = { L: labelsOf(structure), byTopic, appBySlug: new Map(apps.map((a) => [a.slug, a])) };
  for (const idea of live) {
    const dir = path.join(dist, 'ideas', idea.id);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), hintwiseLinks(ideaPage(idea, ctx)));
  }
  return live.length;
}

// ---- One page per topic ---------------------------------------------------------
// /topics/<slug>/ for each of the topics (navigation redesign, 1 Dec 2026):
// the topic's built apps first, then its newest ideas. The filters stay on
// the browse page: "Filter these ideas" opens it with ?topic= set, which is
// simpler than a second copy of the catalog here, and keeps this page static.

const TOPIC_ROWS = 24; // one browse page's worth

function topicPage(t, fam, ctx) {
  const { L, byTopic, apps, studio } = ctx;
  const mine = apps.filter((a) => a.topicSlug === t.slug);
  const ideas = byTopic.get(t.name) || [];
  const filter = browseHref('topic', t.slug);
  const word = (n, one, many) => `${n} ${n === 1 ? one : many}`;
  const lead = mine.length
    ? `${word(mine.length, 'app', 'apps')} built and live, and ${word(ideas.length, 'idea', 'ideas')} for what could come next.`
    : `${word(ideas.length, 'idea', 'ideas')} for what HintWise could build next. Nothing built here yet: want to be the first?`;
  const siblings = fam.topics.filter((x) => x.slug !== t.slug);
  const body = `    <div class="wrap">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="/next-up.html">Ideas</a> <span aria-hidden="true">&rsaquo;</span> <a href="/next-up.html#family-${esc(fam.key)}">${esc(fam.name)}</a> <span aria-hidden="true">&rsaquo;</span> <span aria-current="page">${esc(t.name)}</span></nav>
      <header class="topic-hero">
        <p class="eyebrow">Topic &middot; ${esc(fam.name)}</p>
        <h1 class="topic-hero__title">${esc(t.name)}</h1>
        <p class="topic-hero__lead">${esc(lead)}</p>
        <p class="studio-hero__cta">
          <a class="btn" href="${filter}">Filter these ideas</a>
          ${mine.length ? `<a class="btn btn--quiet" href="/apps/?topic=${esc(t.slug)}">${mine.length === 1 ? 'This app' : 'These apps'} on the Apps page</a>` : `<a class="btn btn--quiet" href="${esc(mailto(`Something in ${t.name} (via HintWise Studio)`))}">Tell us what you need</a>`}
        </p>
      </header>
${mine.length ? `      <section class="band band--tight" aria-labelledby="apps-title">
        <div class="band__head"><h2 class="band__title" id="apps-title">Built and live</h2></div>
        <div class="appgrid">
${mine.map((a) => appCard(a, studio, 3, { topic: false })).join('\n')}
        </div>
      </section>
` : ''}      <section class="band band--tight" aria-labelledby="ideas-title">
        <div class="band__head topic-ideas__head">
          <h2 class="band__title" id="ideas-title">Ideas in ${esc(t.name)}</h2>
          <p class="band__sub">${ideas.length > TOPIC_ROWS ? `The newest ${TOPIC_ROWS} of ${ideas.length}, built or not.` : `${ideas.length === 1 ? 'The one idea' : `All ${ideas.length}`}, newest first, built or not.`} <a href="${filter}">Filter these ideas</a> by who they are for, kind and size.</p>
        </div>
${ideas.length ? `        <div class="idea-rows">
        ${ideas.slice(0, TOPIC_ROWS).map((x) => ideaRow(x, L)).join('\n        ')}
        </div>` : '        <p class="empty">No ideas in this topic yet.</p>'}
        ${ideas.length > TOPIC_ROWS ? `<p class="band__more"><a class="btn" href="${filter}">Filter all ${ideas.length} ideas in ${esc(t.name)} &rarr;</a></p>` : ''}
      </section>
${siblings.length ? `      <section class="band band--tight" aria-labelledby="near-title">
        <div class="band__head"><h2 class="band__title" id="near-title">More in ${esc(fam.name)}</h2></div>
        <ul class="taglist">${siblings.map((x) => `<li><a href="${topicPath(x.slug)}">${esc(x.name)}</a></li>`).join('')}</ul>
        <p class="band__more"><a class="btn btn--quiet" href="/next-up.html">Every topic &rarr;</a></p>
      </section>
` : ''}    </div>
`;
  return page({
    title: `${t.name} · Ideas · ${NAME}`,
    description: clip(`${t.name}: ${lead} Software HintWise could build for you.`, 160),
    pathname: topicPath(t.slug),
    active: 'next-up',
    body,
  });
}

function writeTopicPages(dist, ideas, apps, structure, studio) {
  const byTopic = new Map();
  for (const i of ideas.filter((x) => !x.placeholder).sort(byNewest)) {
    if (!byTopic.has(i.topic)) byTopic.set(i.topic, []);
    byTopic.get(i.topic).push(i);
  }
  const ctx = { L: labelsOf(structure), byTopic, apps, studio };
  let n = 0;
  for (const fam of structure.families || []) {
    for (const t of fam.topics) {
      const dir = path.join(dist, 'topics', t.slug);
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, 'index.html'), hintwiseLinks(topicPage(t, fam, ctx)));
      n += 1;
    }
  }
  return n;
}

// ---- Contact, privacy and terms ------------------------------------------------------
// The pages Google's publisher policies ask for (a privacy policy) and that a
// visitor looks for before trusting a site (AdSense readiness plan, owner's
// yes of 5 Dec 2026). The text is in site-info.js; the owner reviews the
// privacy and terms wording before release.


function infoPage(info) {
  const body = `    <div class="wrap">
      <p class="crumbs"><a href="/">Home</a> / ${esc(info.crumb || info.title)}</p>
      <header class="app-hero">
        <h1 class="app-hero__title">${esc(info.heading)}</h1>
        <p class="app-hero__lead">${esc(info.lead)}</p>
      </header>
      <div class="prose info">
        ${info.sections.map((s) => (s.heading ? `<section><h2>${esc(s.heading)}</h2>\n          ${s.html}</section>` : s.html)).join('\n        ')}
        ${info.updated ? `<p class="side__note">Last updated ${esc(info.updated)}.</p>` : ''}
      </div>
    </div>
`;
  return page({ title: `${info.title} · ${NAME}`, description: info.description, pathname: info.pathname, active: info.key, body });
}

// Every info page: contact, privacy, terms and about. One list, used for the
// pages themselves and for the sitemap.
const infoPages = (apps) => [...INFO_PAGES, aboutInfo(apps.length)];

function writeInfoPages(dist, apps) {
  for (const info of infoPages(apps)) {
    const dir = path.join(dist, info.pathname.replace(/^\/|\/$/g, ''));
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), infoPage(info));
  }
}

// ---- Sitemap and robots.txt --------------------------------------------------------
// Every public page, so search engines find the idea, topic and app pages
// (most are reached only through the catalog's scripts): home, the Apps page
// and each app, Next up (the topic map), browse, topics and each topic, each
// idea until 5 Dec 2026 (now noindex, see sitemapPaths). Never the owner's notes (/notes/, behind a password and noindex),
// which robots.txt does not name either.
//
// Since 14 Dec 2026 it also names each listed app's own live address
// (https://<app>.hintwise.org/): Search Console found them with "No referring
// sitemaps detected" and left some unindexed. The owner's Search Console
// property covers hintwise.org and its subdomains, so a sitemap here may name
// them; an app on another domain (digital-student-assistant.com,
// mychessmaster.net) may not, and is left out. No <lastmod>: the data holds
// only the date an app was first built, not when it last changed.

function sitemapPaths(apps, ideas, structure) {
  const paths = ['/', '/apps/', ...apps.map((a) => `/apps/${a.slug}/`), '/next-up.html', '/browse.html', '/topics.html'];
  for (const f of (structure && structure.families) || []) for (const t of f.topics) paths.push(topicPath(t.slug));
  paths.push(...infoPages(apps).map((p) => p.pathname));
  // The idea pages are left out on purpose: they carry noindex (ideaPage).
  return paths;
}

const SITE_HOST = new URL(SITE).hostname;

// The root address of each listed app (the apps that have a page under
// /apps/), once each, in the Apps page's order: https only, on a subdomain
// of hintwise.org (never Studio itself, which the paths above cover).
function sitemapAppUrls(apps) {
  const out = [];
  for (const a of apps) {
    let u;
    try { u = new URL(hintwiseLinks(a.url)); } catch { continue; }
    if (u.protocol !== 'https:' || !u.hostname.endsWith(`.${SITE_HOST}`)) continue;
    const root = `${u.origin}/`;
    if (!out.includes(root)) out.push(root);
  }
  return out;
}

function writeSitemap(dist, paths, appUrls = []) {
  const locs = [...new Set([...paths.map((p) => SITE + p), ...appUrls])];
  const urls = locs.map((u) => `  <url><loc>${esc(u)}</loc></url>`).join('\n');
  fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`);
  fs.writeFileSync(path.join(dist, 'robots.txt'), `# ${NAME}
User-agent: *
Allow: /

Sitemap: ${SITE}/sitemap.xml
`);
  return locs.length;
}

// ---- Entry points -------------------------------------------------------------

// The blurb of each built app, by idea id, for the idea lists (build.js puts
// it on each built idea as appBlurb): a built idea is shown with what the app
// does today, not with the Finder's summary of what it might do.
function appBlurbs(ideas, root) {
  const apps = collectApps(ideas, loadStudio(root), path.join(root, 'web', 'media'));
  const bySlug = new Map(apps.map((a) => [a.slug, a.blurb]));
  const out = new Map();
  for (const i of ideas) if (i.implemented && i.url && bySlug.has(slugOf(i.url))) out.set(i.id, bySlug.get(slugOf(i.url)));
  return out;
}

function loadStudio(root) {
  const file = path.join(root, 'studio.json');
  return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : { apps: {}, featured: [], audiences: [] };
}

// Fill the <!-- @theme -->, <!-- @nav:<page> --> and <!-- @footer --> markers
// in the pages copied from web/.
function fillShell(html) {
  return html
    .replace('<!-- @theme -->', THEME_HEAD)
    .replace('<!-- @theme-script -->', THEME_SCRIPT)
    .replace(/<!-- @nav:([a-z-]+) -->/, (_, k) => nav(k))
    .replace('<!-- @footer -->', footer())
    .replace('<!-- @favicon -->', FAVICON_LINK);
}

// What the browser needs to know about the apps, for the topic map and the
// Apps page catalog (/apps-data.js; the ideas are in /data.js): the public
// fields only, as on the app cards, and the "who it is for" sentence from
// each app's page, which the Apps search looks in as it did before 1 Dec 2026.
function appsData(apps, studio, structure) {
  return {
    families: ((structure && structure.families) || []).map((f) => ({
      key: f.key, name: f.name, topics: f.topics.map((t) => ({ name: t.name, slug: t.slug })),
    })),
    for: (structure && structure.for) || [],
    kinds: studio.kinds || [],
    cardSizes: CARD_SIZES.catalog,
    apps: apps.map((a) => ({
      slug: a.slug, title: a.title, blurb: a.blurb, url: a.url, image: a.image, thumb: a.thumb, srcset: srcsetOf(a),
      for: a.for, topic: a.topic, topicSlug: a.topicSlug, family: a.family, kind: a.kind, forWhom: a.forWhom || '',
    })),
  };
}

// The topic map (web/next-up.html) is drawn by app.js; until then, and for a
// visitor or a crawler without scripts, it is a plain list of the topics.
function topicLinks(structure) {
  return ((structure && structure.families) || []).map((f) => `<section class="fam" id="family-${esc(f.key)}">
      <h2 class="fam__title">${esc(f.name)}</h2>
      <ul class="fam__list">${f.topics.map((t) => `<li><a href="/topics/${esc(t.slug)}/">${esc(t.name)}</a></li>`).join('')}</ul>
    </section>`).join('\n    ');
}

function buildStudio({ root, dist, ideas, structure }) {
  const studio = loadStudio(root);
  const apps = placeApps(collectApps(ideas, studio, path.join(root, 'web', 'media')), studio, structure);
  fs.writeFileSync(path.join(dist, 'apps-data.js'), `window.APPS_DATA = ${hintwiseLinks(JSON.stringify(appsData(apps, studio, structure)))};\n`);
  const mapFile = path.join(dist, 'next-up.html');
  const map = fs.readFileSync(mapFile, 'utf8');
  if (!map.includes('<!-- @topiclinks -->')) throw new Error('web/next-up.html: no <!-- @topiclinks --> marker');
  fs.writeFileSync(mapFile, map.replace('<!-- @topiclinks -->', topicLinks(structure)));
  fs.writeFileSync(path.join(dist, 'index.html'), homePage(apps, studio));
  fs.mkdirSync(path.join(dist, 'apps'), { recursive: true });
  fs.writeFileSync(path.join(dist, 'apps', 'index.html'), appsPage(apps, studio));
  // Guides (guides/<slug>.md) go on their app's page; a guide for an app
  // that does not exist is a build error, so a renamed app cannot lose it.
  const guides = loadGuides(root);
  const slugs = new Set(apps.map((a) => a.slug));
  for (const slug of guides.keys()) if (!slugs.has(slug)) throw new Error(`guides/${slug}.md: no app with that slug`);
  let guideWords = 0;
  for (const app of apps) {
    const dir = path.join(dist, 'apps', app.slug);
    fs.mkdirSync(dir, { recursive: true });
    let guide = null;
    if (guides.has(app.slug)) {
      guide = guideSection(guides.get(app.slug), { webDir: path.join(root, 'web'), title: app.title });
      for (const p of guide.problems) console.warn(`  warning: guides/${app.slug}.md: ${p}`);
      guideWords += guide.words;
    }
    fs.writeFileSync(path.join(dir, 'index.html'), appPage(app, apps, studio, labelsOf(structure || {}).for, guide));
  }
  const ideaPages = writeIdeaPages(dist, ideas, apps, structure || {});
  writeInfoPages(dist, apps);
  const topicPages = writeTopicPages(dist, ideas, apps, structure || {}, studio);
  const appUrls = sitemapAppUrls(apps);
  const mapped = writeSitemap(dist, sitemapPaths(apps, ideas, structure), appUrls);
  const missing = apps.filter((a) => !a.image).map((a) => a.slug);
  const noThumb = apps.filter((a) => a.image && !a.thumb).map((a) => a.slug);
  console.log(`  Studio: home, apps page and ${apps.length} app pages (${(studio.featured || []).length} featured, ${guides.size} with a guide, ${guideWords} guide words), ${ideaPages} idea pages, ${topicPages} topic pages; sitemap.xml with ${mapped} addresses (${appUrls.length} of them the apps' own)`);
  if (missing.length) console.log(`    no image for ${missing.join(', ')}; run node scripts/studio_media.js <claude-built-apps>`);
  if (noThumb.length) console.log(`    no small image for ${noThumb.join(', ')} (the full one is used); run python3 scripts/studio_thumbs.py`);
  return apps;
}

module.exports = { buildStudio, fillShell, hintwiseLinks, sitemapAppUrls, splitNotes, loadStudio, slugOf, appBlurbs, SITE, APP_FOR };
