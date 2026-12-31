/* global window, document */
(function () {
  'use strict';

  var DATA = window.IDEAS_DATA || { meta: {}, audiences: [], ideas: [] };
  // Set by the password-protected notes page (dist/notes/), which also loads
  // the full data; the public page gets customer-facing fields only.
  var NOTES_MODE = !!window.NOTES_MODE;
  var INITIAL = 3; // latest N shown per tier before the fold

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === 'class') node.className = attrs[k];
        else if (k === 'text') node.textContent = attrs[k];
        else if (k === 'html') node.innerHTML = attrs[k];
        else node.setAttribute(k, attrs[k]);
      });
    }
    (children || []).forEach(function (c) {
      if (c) node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return node;
  }

  function byDateDesc(a, b) {
    if (a.date === b.date) return (b.n || 0) - (a.n || 0);
    return a.date < b.date ? 1 : -1;
  }

  // Implemented projects sort by when they shipped, not when they were proposed.
  function byImplementedDesc(a, b) {
    var da = a.implementedOn || a.date;
    var db = b.implementedOn || b.date;
    if (da === db) return byDateDesc(a, b);
    return da < db ? 1 : -1;
  }

  function peppersFor(tierKey) {
    var t = (DATA.tiers || []).filter(function (x) { return x.key === tierKey; })[0];
    return t ? t.peppers : '';
  }

  // ---- Hero ----
  function renderHero() {
    var m = DATA.meta || {};
    document.getElementById('tagline').textContent = m.tagline || '';
    document.getElementById('description').textContent = m.description || '';
    var live = DATA.ideas.filter(function (i) { return !i.placeholder; }).length;
    var when = DATA.generatedAt ? new Date(DATA.generatedAt).toLocaleDateString(undefined, {
      year: 'numeric', month: 'long', day: 'numeric'
    }) : '';
    document.getElementById('hero-meta').textContent =
      live + ' ideas and counting \u00b7 last updated ' + when;
  }

  // Implemented projects carry two dates: when the idea was proposed and when
  // it was built. Everything else has just the proposal date.
  function dateTags(idea) {
    if (idea.implementedOn) {
      return [
        el('span', { class: 'tag tag--date', text: 'proposed ' + idea.date }),
        el('span', { class: 'tag tag--date', text: 'implemented ' + idea.implementedOn }),
      ];
    }
    return [el('span', { class: 'tag tag--date', text: idea.date })];
  }

  // ---- Card ----
  function card(idea) {
    var tags = dateTags(idea);
    if (idea.topic) tags.push(el('span', { class: 'tag tag--topic', text: idea.topic }));
    // Categories ("Micro-SaaS", "Teaching Tool") are the routine's filing labels,
    // not something a visitor needs; the topic tag says what the idea is about.
    if (idea.category && NOTES_MODE) tags.push(el('span', { class: 'tag', text: idea.category }));
    if (NOTES_MODE && idea.scores && idea.scores.total) tags.push(el('span', { class: 'tag tag--score', text: 'Score ' + idea.scores.total + '/30' }));
    if (NOTES_MODE && idea.confidence === 'provisional') tags.push(el('span', { class: 'tag tag--provisional', text: 'Provisional' }));
    if (NOTES_MODE && idea.wildcard === true) tags.push(el('span', { class: 'tag tag--wildcard', text: 'Wildcard' }));
    if (idea.implemented && idea.url) tags.push(el('span', { class: 'tag tag--live', text: 'Live ↗' }));

    // On the public pages a card is a link to the idea's own page (its title
    // link stretches over the card); the owner's notes view keeps the pop-up,
    // which shows the working notes the public pages leave out.
    var title = NOTES_MODE
      ? el('h3', { class: 'card__title', text: idea.title })
      : el('h3', { class: 'card__title' }, [el('a', { href: ideaHref(idea), text: idea.title })]);
    var node = el(NOTES_MODE ? 'button' : 'article', NOTES_MODE ? { class: 'card', type: 'button' } : { class: 'card' }, [
      el('div', { class: 'card__top' }, [
        title,
        NOTES_MODE ? el('span', { class: 'card__peppers', text: peppersFor(idea.tierKey) }) : null,
      ]),
      // A built idea shows its app's blurb on the public pages (build.js, appBlurb).
      el('p', { class: 'card__summary', text: (!NOTES_MODE && idea.implemented && idea.appBlurb) || (idea.public && idea.public.summary) || idea.summary || '' }),
      // A concept card (schemaVersion 4) shows its pitch above and what the
      // first 30 seconds of play look like here.
      !idea.implemented && idea.firstThirtySeconds
        ? el('p', { class: 'card__first' }, [el('strong', { text: 'First 30 seconds: ' }), String(idea.firstThirtySeconds)])
        : null,
      el('div', { class: 'card__foot' }, tags),
    ]);
    if (NOTES_MODE) node.addEventListener('click', function () { openModal(idea); });
    return node;
  }

  function ideaHref(idea) { return '/ideas/' + encodeURIComponent(idea.id) + '/'; }

  // ---- Section ----
  // Two problems with the old fold: the only collapse control sat below every
  // expanded card (167 of them in the Multi-week tier), and the jump was from 3
  // straight to all of them. Now the control lives in the section head, where it
  // is always reachable, and the list grows a page at a time.
  var PAGE_STEP = 24;

  function section(tier, ideas) {
    var sorted = ideas.slice().sort(tier.key === 'implemented' ? byImplementedDesc : byDateDesc);
    var countWord = sorted.length === 1 ? ' idea' : ' ideas';

    var toggle = el('button', { class: 'section__toggle', type: 'button' });
    var head = el('div', { class: 'section__head' }, [
      el('span', { class: 'section__peppers', text: tier.icon }),
      el('h2', { class: 'section__title', text: tier.label, id: 'tier-' + tier.key }),
      el('span', { class: 'section__count', text: sorted.length + countWord }),
      el('p', { class: 'section__blurb', text: tier.blurb }),
    ]);

    var grid = el('div', { class: 'grid' });
    var sec = el('section', { class: 'section', 'data-tier': tier.key }, [head, grid]);

    if (sorted.length === 0) {
      grid.appendChild(el('p', { class: 'empty', text: 'Nothing here yet. Check back soon.' }));
      return sec;
    }

    var shown = Math.min(INITIAL, sorted.length);
    var more = el('button', { class: 'fold-btn', type: 'button' });
    // The catalog holds the older ideas too, so its count can be larger.
    var target = browseLinkFor(tier.key);
    var browseLink = target ? el('a', {
      class: 'fold-link',
      href: target.href,
      text: 'Browse and filter all ' + target.count + ' ' + target.words + ' \u2192',
    }) : null;
    // The notes page has no browse view of its own; browse shows public data.
    var foot = el('div', { class: 'section__foot' }, NOTES_MODE ? [more] : [more, browseLink]);

    function paint() {
      grid.innerHTML = '';
      sorted.slice(0, shown).forEach(function (i) { grid.appendChild(card(i)); });
      var left = sorted.length - shown;
      more.hidden = left <= 0;
      more.textContent = left > 0
        ? '\u25bc Show ' + Math.min(PAGE_STEP, left) + ' more (' + left + ' left)'
        : '';
      toggle.hidden = shown <= INITIAL;
      toggle.textContent = '\u25b2 Collapse';
    }

    more.addEventListener('click', function () {
      shown = Math.min(shown + PAGE_STEP, sorted.length);
      paint();
    });
    toggle.addEventListener('click', function () {
      shown = Math.min(INITIAL, sorted.length);
      paint();
      // Put the reader back at the section head rather than halfway down the page.
      head.scrollIntoView({ block: 'start' });
    });

    head.insertBefore(toggle, head.querySelector('.section__blurb'));
    sec.appendChild(foot);
    paint();
    return sec;
  }

  // A bar of tier links, so a long page still lets you jump between sections.
  function renderJumpbar(present) {
    var bar = document.getElementById('jumpbar');
    var host = document.getElementById('jumpbar-links');
    if (!bar || !host) return;
    present.forEach(function (tier) {
      host.appendChild(el('a', {
        class: 'jumpbar__link',
        href: '#tier-' + tier.key,
        text: tier.icon + ' ' + tier.label,
      }));
    });
    host.appendChild(el('a', { class: 'jumpbar__link jumpbar__link--top', href: '#', text: '\u2191 Top' }));
    bar.hidden = false;
  }

  function renderSections() {
    var host = document.getElementById('sections');
    var present = [];
    DATA.audiences.forEach(function (aud) {
      // Built apps have their own pages (/apps/); Next up is what is not built yet.
      if (aud.key === 'implemented' && !NOTES_MODE) return;
      var ideas = DATA.ideas.filter(function (i) { return i.audience === aud.key && !i.placeholder; });
      if (ideas.length === 0) return;
      host.appendChild(section(aud, ideas));
      present.push(aud);
    });
    renderJumpbar(present);
  }

  // ---- Modal ----
  var modal = document.getElementById('modal');
  var modalBody = document.getElementById('modal-body');

  function detailSection(title, bodyNode) {
    if (!bodyNode) return null;
    return el('div', { class: 'detail-block' }, [el('h3', { text: title }), bodyNode]);
  }

  // ---- Commercial idea detail (schemaVersion 2 and 3) ----

  var SCORE_LABELS = [
    ['pain', 'Pain'],
    ['willingnessToPay', 'Willingness to pay'],
    ['reachability', 'Reachability'],
    ['competitiveGap', 'Competitive gap'],
    ['feasibility', 'Feasibility'],
    ['complianceBurden', 'Compliance ease'],
  ];

  function isCommercial(idea) {
    return !!(idea.scores || idea.problemStatement);
  }

  // ---- Concept card detail (schemaVersion 4) ----
  // The public view is the pitch and the first 30 seconds; the notes view
  // adds the rest of the card.
  function isConcept(idea) {
    return !!idea.pitch && !isCommercial(idea);
  }

  function renderConcept(idea, frag) {
    var near = idea.nearest || {};
    var blocks = [
      para(idea.pitch, 'detail__lead'),
      detailSection('The first 30 seconds', para(idea.firstThirtySeconds)),
    ];
    if (NOTES_MODE) {
      blocks = blocks.concat([
        detailSection('The surprise', para(idea.surprise)),
        detailSection('Day-1 slice', para(idea.dayOneSlice)),
        detailSection('Passed on by', para(idea.passedOnBy)),
        detailSection('Nearest', near.name || near.url ? el('div', {}, [
          el('p', {}, [extLink(near.url, near.name)]),
          para(near.difference),
        ]) : null),
        detailSection('About the card', defList([
          ['Demand', idea.demand],
          ['Engine', idea.engine],
          ['Owner line', idea.ownerLine],
        ])),
      ]);
    }
    blocks.forEach(function (b) { if (b) frag.appendChild(b); });
  }

  // Only http(s) links leave the page; anything else renders as plain text.
  function safeUrl(u) {
    var s = String(u || '').trim();
    return /^https?:\/\/\S+$/i.test(s) ? s : '';
  }

  function hostOf(u) {
    try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return u; }
  }

  function extLink(u, text) {
    var href = safeUrl(u);
    if (!href) return text ? document.createTextNode(text) : null;
    return el('a', { href: href, target: '_blank', rel: 'noopener noreferrer', text: (text || hostOf(href)) + ' ↗' });
  }

  // Text with any bare URLs turned into short links (used for rationales and sources).
  function linkified(text, cls) {
    if (!text) return null;
    var p = el('p', cls ? { class: cls } : {});
    String(text).split(/(https?:\/\/[^\s,;)]+)/g).forEach(function (part) {
      if (!part) return;
      p.appendChild(safeUrl(part) ? extLink(part.replace(/[.]+$/, '')) : document.createTextNode(part));
    });
    return p;
  }

  function para(text, cls) {
    return text ? el('p', cls ? { class: cls, text: text } : { text: text }) : null;
  }

  function defList(pairs) {
    var rows = [];
    pairs.forEach(function (pair) {
      if (!pair[1]) return;
      rows.push(el('dt', { text: pair[0] }));
      rows.push(el('dd', { text: pair[1] }));
    });
    return rows.length ? el('dl', { class: 'deflist' }, rows) : null;
  }

  function list(items, cls) {
    if (!items || !items.length) return null;
    return el('ul', cls ? { class: cls } : {}, items.map(function (t) { return el('li', { text: t }); }));
  }

  function scorePanel(idea) {
    var s = idea.scores;
    if (!s) return null;
    var why = idea.scoreRationale || {};
    var rows = SCORE_LABELS.map(function (pair) {
      var v = Math.max(0, Math.min(5, Number(s[pair[0]]) || 0));
      var item = el('div', { class: 'score-item' }, [
        el('div', { class: 'score-row' }, [
          el('span', { class: 'score-row__label', text: pair[1] }),
          el('span', { class: 'score-row__bar', 'aria-hidden': 'true' }, [
            el('span', { class: 'score-row__fill', style: 'width:' + (v * 20) + '%' }),
          ]),
          el('span', { class: 'score-row__val', text: v + '/5' }),
        ]),
      ]);
      var reason = linkified(why[pair[0]], 'score-item__why');
      if (reason) item.appendChild(reason);
      return item;
    });

    var head = [el('div', { class: 'score-total' }, [
      el('span', { class: 'score-total__num', text: String(s.total) }),
      el('span', { class: 'score-total__of', text: 'of 30' }),
    ])];
    if (idea.review && idea.review.verdict) {
      head.push(el('span', {
        class: 'tag tag--review',
        text: idea.review.verdict === 'pass' ? 'Passed review' : 'Rescored in review',
      }));
    }
    return el('div', { class: 'score-panel' }, [
      el('div', { class: 'score-panel__head' }, head),
      el('div', { class: 'score-panel__rows' }, rows),
    ]);
  }

  function evidenceList(items) {
    if (!items || !items.length) return null;
    return el('div', { class: 'stack' }, items.map(function (e) {
      var meta = [extLink(e.url, e.source || null)];
      if (e.date && e.date !== 'unknown') meta.push(el('span', { text: e.date }));
      if (e.author && e.author !== 'unknown') meta.push(el('span', { text: e.author }));
      if (e.kind) meta.push(el('span', { class: 'tag tag--kind', text: e.kind }));
      return el('div', { class: 'item' }, [
        el('div', { class: 'item__meta' }, meta),
        para(e.summary, 'item__body'),
      ]);
    }));
  }

  function competitorList(items) {
    if (!items || !items.length) return null;
    return el('div', { class: 'stack' }, items.map(function (c) {
      return el('div', { class: 'item' }, [
        el('div', { class: 'item__head' }, [
          el('span', { class: 'item__title' }, [extLink(c.url, c.name)]),
          c.price ? el('span', { class: 'tag', text: c.price }) : null,
        ]),
        para(c.gap ? 'Gap: ' + c.gap : '', 'item__body'),
      ]);
    }));
  }

  function mvpBlock(m) {
    if (!m) return null;
    var box = el('div', { class: 'stack' });
    if (m.buildEstimate) box.appendChild(el('p', {}, [el('strong', { text: 'Build estimate: ' }), m.buildEstimate]));
    if (m.features && m.features.length) {
      box.appendChild(el('p', { class: 'sublabel', text: 'In the MVP' }));
      box.appendChild(list(m.features));
    }
    if (m.outOfScope && m.outOfScope.length) {
      box.appendChild(el('p', { class: 'sublabel', text: 'Deferred' }));
      box.appendChild(list(m.outOfScope, 'dim'));
    }
    return box.childNodes.length ? box : null;
  }

  function businessBlock(idea) {
    var p = idea.pricing || {};
    var box = el('div', { class: 'stack' }, [
      defList([
        ['Pricing model', p.model],
        ['Price point', p.pricePoint],
        ['Why this price', p.rationale],
        ['Revenue sketch', idea.revenueSketch],
        ['First 10 customers', idea.distribution],
        ['Moat', idea.moat],
      ]),
    ]);
    return box.childNodes.length ? box : null;
  }

  function riskList(items) {
    if (!items || !items.length) return null;
    return el('ul', {}, items.map(function (r) {
      return el('li', {}, [r.risk || '', r.mitigation ? el('span', { class: 'dim', text: ' Mitigation: ' + r.mitigation }) : null]);
    }));
  }

  // A provisional idea is a lead that did not clear the quality gate. Say so
  // plainly, and say what would change that.
  function gapBlock(idea) {
    if (idea.confidence !== 'provisional') return null;
    var g = idea.gateGap || {};
    var box = el('div', { class: 'gap-panel' }, [
      el('p', { class: 'gap-panel__head', text: 'This one did not clear the quality gate.' }),
    ]);
    if (g.missing && g.missing.length) {
      box.appendChild(el('p', { class: 'sublabel', text: 'What is missing' }));
      box.appendChild(list(g.missing));
    }
    if (g.closedBy) {
      box.appendChild(el('p', { class: 'sublabel', text: 'What would promote it' }));
      box.appendChild(para(g.closedBy));
    }
    return box;
  }

  // The public page is written for a possible customer: what the problem is,
  // who it is for, and what the software would do. Scores, evidence,
  // competitors, pricing and the review are Yusuf's working notes; they show
  // only on the password-protected notes view (NOTES_MODE).
  function renderPublic(idea, frag) {
    var m = idea.mvpScope || {};
    var pub = idea.public || {};
    var built = !!idea.url;
    var blocks = [
      para(pub.summary || idea.summary, 'detail__lead'),
      built ? detailSection('What it does', para(idea.notes)) : null,
      detailSection('The problem', para(pub.problem || idea.problemStatement, 'problem')),
      detailSection('Who it is for', para(pub.forWhom || idea.targetCustomer)),
      detailSection(built ? 'What the idea asked for' : 'What it would do',
        list(pub.benefits) || list(idea.keyFeatures) || para(idea.description)),
      pub.benefits || built ? null : detailSection('A first version would include', list(m.features)),
    ];
    blocks.forEach(function (b) { if (b) frag.appendChild(b); });
  }

  function renderCommercial(idea, frag) {
    if (!NOTES_MODE) return renderPublic(idea, frag);
    var v = idea.validationTest || {};
    var blocks = [
      scorePanel(idea),
      gapBlock(idea),
      idea.wildcard === true ? detailSection('Wildcard: why it is here', para(idea.wildcardReason)) : null,
      detailSection('Problem', para(idea.problemStatement, 'problem')),
      detailSection('What it is', para(idea.description)),
      detailSection('Who it is for', defList([
        ['Target customer', idea.targetCustomer],
        ['Buyer', idea.buyer],
        ['Why now', idea.whyNow],
        ['Founder fit', idea.founderFit],
      ])),
      detailSection('Demand evidence', evidenceList(idea.problemEvidence)),
      detailSection('Competitors', competitorList(idea.competitors)),
      detailSection('Key features', list(idea.keyFeatures)),
      detailSection('MVP scope', mvpBlock(idea.mvpScope)),
      detailSection('Business model', businessBlock(idea)),
      detailSection('Validation test', defList([
        ['Method', v.method],
        ['Go if', v.successCriteria],
        ['Cost', v.cost],
      ])),
      detailSection('Compliance', list(idea.compliance)),
      detailSection('Risks', riskList(idea.risks)),
      detailSection('Adversarial review', para(idea.review && idea.review.findings)),
      detailSection('Notes', para(idea.notes)),
      detailSection('Tech stack', para(idea.techStack)),
      detailSection('Inspired by', linkified(idea.inspiredBy, 'inspired')),
    ];
    blocks.forEach(function (b) { if (b) frag.appendChild(b); });
  }

  // The site had no URL state at all, so the back button could not close a
  // modal or undo anything, and no idea was linkable. Opening a card now pushes
  // ?idea=<id>; Back pops it and closes the modal.
  function openModal(idea, fromHistory) {
    if (!fromHistory) {
      var url = new URL(window.location.href);
      url.searchParams.set('idea', idea.id);
      window.history.pushState({ idea: idea.id }, '', url);
    }
    modalBody.innerHTML = '';
    var tags = [];
    if (idea.complexity && NOTES_MODE) tags.push(el('span', { class: 'tag', text: idea.complexity }));
    if (idea.category && NOTES_MODE) tags.push(el('span', { class: 'tag', text: idea.category }));
    dateTags(idea).forEach(function (t) { tags.push(t); });

    var extraClass = idea.tierKey === 'research' ? 'detail detail--research' : 'detail';
    var frag = el('div', { class: extraClass }, [
      NOTES_MODE ? el('div', { class: 'detail__peppers', text: peppersFor(idea.tierKey) }) : null,
      el('h2', { class: 'detail__title', id: 'modal-title', text: idea.title }),
      el('div', { class: 'detail__tags' }, tags),
    ]);

    if (!NOTES_MODE && idea.url) {
      // A built app: what it does and a way to try it. The original idea's
      // technical write-up is the owner's notes.
      [para(idea.appBlurb || (idea.public && idea.public.summary) || idea.summary, 'detail__lead'),
       detailSection('What it does', para(idea.notes))]
        .forEach(function (b) { if (b) frag.appendChild(b); });
    } else if (isCommercial(idea)) {
      renderCommercial(idea, frag);
    } else if (isConcept(idea)) {
      renderConcept(idea, frag);
    } else {
      renderLegacy(idea, frag);
    }

    var links = [];
    if (idea.url) links.push(el('a', { class: 'btn-link', href: idea.url, target: '_blank', rel: 'noopener', text: 'View live project ↗' }));
    if (idea.repo) links.push(el('a', { class: 'btn-link btn-link--ghost', href: idea.repo, target: '_blank', rel: 'noopener', text: 'Source code ↗' }));
    if (links.length) frag.appendChild(el('div', { class: 'detail__links' }, links));
    frag.appendChild(buildThisCta(idea));

    modalBody.appendChild(frag);
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  // Every idea ends with a way to ask for it. Implemented ones ask for
  // "one like this"; the rest ask for the idea itself. The subject names the
  // idea so the email says which card it came from.
  var CONTACT_EMAIL = 'builder@hintwise.org';
  function buildThisCta(idea) {
    var built = !!idea.url;
    var subject = (built ? 'Something like ' : 'Build this: ') + idea.title + ' (' + idea.id + ')';
    var href = 'mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent(subject);
    return el('div', { class: 'detail__cta' }, [
      el('p', { text: built
        ? 'Want something like this for your own work?'
        : 'Want this built, or something close to it?' }),
      el('a', { class: 'btn-link', href: href, text: 'Email ' + CONTACT_EMAIL }),
    ]);
  }

  // Side projects, classroom assignments, and research ideas (pre-2026-10-21).
  function renderLegacy(idea, frag) {
    if (idea.description) frag.appendChild(detailSection('Description', el('p', { text: idea.description })));
    if (idea.notes) frag.appendChild(detailSection(NOTES_MODE ? 'Notes' : 'What it does', el('p', { text: idea.notes })));

    if (idea.keyFeatures && idea.keyFeatures.length) {
      var ul = el('ul', {}, idea.keyFeatures.map(function (f) { return el('li', { text: f }); }));
      frag.appendChild(detailSection('Key Features', ul));
    }
    if (idea.techStack) frag.appendChild(detailSection('Suggested Tech Stack', el('p', { text: idea.techStack })));
    if (idea.whyInteresting) frag.appendChild(detailSection("Why It's Interesting", el('p', { text: idea.whyInteresting })));
    if (idea.inspiredBy) frag.appendChild(detailSection('Inspired By', el('p', { class: 'inspired', text: idea.inspiredBy })));

    // Research-specific sections
    if (idea.papers && idea.papers.length) {
      var papersDiv = el('div', { class: 'research-papers' });
      idea.papers.forEach(function (p) {
        var paperEl = el('div', { class: 'research-paper' }, [
          el('div', { class: 'research-paper__title', text: p.title }),
          el('div', { class: 'research-paper__meta', text: p.authors + ', ' + p.venue + ' ' + p.year }),
        ]);
        if (p.abstract) paperEl.appendChild(el('p', { class: 'research-paper__abstract', text: p.abstract }));
        if (p.relevance) paperEl.appendChild(el('p', { class: 'research-paper__relevance', text: 'Relevance: ' + p.relevance }));
        if (p.url) {
          var doiLink = el('a', { class: 'research-paper__doi', href: p.url, target: '_blank', rel: 'noopener', text: 'ACM DL ↗' });
          paperEl.appendChild(doiLink);
        }
        papersDiv.appendChild(paperEl);
      });
      frag.appendChild(detailSection('Source Paper(s)', papersDiv));
    }

    if (idea.additionalRefs && idea.additionalRefs.length) {
      var refsDiv = el('div', { class: 'research-refs' });
      idea.additionalRefs.forEach(function (r) {
        var refEl = el('div', { class: 'research-ref' });
        var meta = r.authors ? r.authors + ', ' + r.venue : r.venue;
        refEl.appendChild(el('div', { class: 'research-ref__title', text: r.title }));
        refEl.appendChild(el('div', { class: 'research-ref__meta', text: meta }));
        if (r.relevance) refEl.appendChild(el('p', { class: 'research-ref__relevance', text: r.relevance }));
        if (r.url) refEl.appendChild(el('a', { class: 'research-paper__doi', href: r.url, target: '_blank', rel: 'noopener', text: 'View ↗' }));
        refsDiv.appendChild(refEl);
      });
      frag.appendChild(detailSection('Additional References', refsDiv));
    }

    if (idea.researchPlan) {
      var plan = idea.researchPlan;
      var planDiv = el('div', { class: 'research-plan' });
      if (plan.overview) planDiv.appendChild(el('p', { class: 'research-plan__overview', text: plan.overview }));

      if (plan.milestones && plan.milestones.length) {
        var milestoneList = el('ol', { class: 'research-plan__milestones' });
        plan.milestones.forEach(function (m) {
          var liText = 'Month ' + m.month + ': ' + m.goal;
          var li = el('li', {}, [
            el('strong', { text: liText }),
          ]);
          if (m.deliverable) li.appendChild(document.createTextNode(': ' + m.deliverable));
          milestoneList.appendChild(li);
        });
        planDiv.appendChild(milestoneList);
      }

      if (plan.targetVenues && plan.targetVenues.length) {
        planDiv.appendChild(el('p', { class: 'research-plan__venues', text: 'Target venues: ' + plan.targetVenues.join(', ') }));
      }
      if (plan.resources) planDiv.appendChild(el('p', { class: 'research-plan__resources', text: 'Resources needed: ' + plan.resources }));

      if (plan.risks && plan.risks.length) {
        var riskList = el('ul', { class: 'research-plan__risks' });
        plan.risks.forEach(function (r) {
          riskList.appendChild(el('li', { text: r.risk + ' Mitigation: ' + r.mitigation }));
        });
        planDiv.appendChild(el('div', {}, [el('strong', { text: 'Risks:' }), riskList]));
      }

      if (typeof plan.humanSubjects === 'boolean') {
        var hsText = plan.humanSubjects ? 'Requires IRB approval (human subjects involved).' : 'No human subjects, so no IRB required.';
        planDiv.appendChild(el('p', { class: 'research-plan__irb', text: hsText }));
      }

      frag.appendChild(detailSection('3-6 Month Research Plan', planDiv));
    }
  }

  function closeModal(fromHistory) {
    modal.hidden = true;
    document.body.style.overflow = '';
    if (!fromHistory && new URL(window.location.href).searchParams.has('idea')) {
      window.history.back();
    }
  }

  function ideaById(id) {
    return DATA.ideas.filter(function (i) { return i.id === id; })[0];
  }

  // One listener for every page. In the notes view the modal follows the
  // ?idea= parameter; the browse page re-reads its filters.
  window.addEventListener('popstate', function () {
    if (NOTES_MODE && modal) {
      var id = new URL(window.location.href).searchParams.get('idea');
      var idea = id && ideaById(id);
      if (idea) {
        openModal(idea, true);
      } else if (!modal.hidden) {
        closeModal(true);
      }
    }
    var page = document.body.getAttribute('data-page');
    if (page === 'browse' || page === 'studio-apps') syncFromUrl();
    if (page === 'map') drawMap();
  });

  // A shared link that names an idea opens straight into it: the notes view
  // opens its pop-up. Public links shared before each idea had its own page
  // (?idea=<id> on Next up, browse or topics) go to that page; see
  // redirectOldLink, which runs before anything is drawn.
  function openFromUrl() {
    if (!NOTES_MODE || !modal) return;
    var id = new URL(window.location.href).searchParams.get('idea');
    var idea = id && ideaById(id);
    if (idea) openModal(idea, true);
  }

  function redirectOldLink() {
    if (NOTES_MODE) return false;
    var id = new URL(window.location.href).searchParams.get('idea');
    var idea = id && ideaById(id);
    if (!idea) return false;
    window.location.replace(ideaHref(idea));
    return true;
  }

  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target.hasAttribute('data-close')) closeModal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !modal.hidden) closeModal();
    });
  }

  // ---- The catalog: the browse page (ideas) and the Apps page (apps) ----
  // Search and every filter sit in one sidebar, with live counts. Filters
  // combine: any of the values ticked within a facet, and every facet.
  // State lives in the query string (each change is a history entry, so the
  // back button works and any view is a shareable link), with several values
  // per facet as a comma list: ?for=small-business,teams&topic=accessibility.
  // Both pages run the same code on their own list (CAT, below); the
  // Apps / Ideas tabs carry the filters they share (search, who it is for,
  // topic) from one to the other.
  var MULTI = ['for', 'topic', 'kind', 'size'];
  var SHARED = ['for', 'topic'];
  var SORTS = { new: true, old: true, az: true };
  // What the Next up sections link to, and what the old ?for=<audience>
  // links (before 1 Dec 2026) mean now.
  var AUDIENCE_QUERY = {
    'small-business': { for: ['small-business'], words: 'ideas for small businesses, old and new' },
    teams: { for: ['teams'], words: 'ideas for software teams, old and new' },
    education: { for: ['educators'], words: 'ideas for educators, old and new' },
    more: { kind: ['teaching', 'assignment', 'side', 'research'], words: 'teaching tools, class assignments, side projects and research directions' },
    implemented: { built: true, words: 'built ideas' },
  };

  function ideasCatalog() {
    // The shelf's pitch and first 30 seconds, by idea: the search reads them
    // too, so a phrase from a card finds its idea.
    var said = {};
    (DATA.shelf || []).forEach(function (e) { said[e.id] = e; });
    function own(i) {
      var pub = i.public || {};
      return i.title + ' ' + (i.summary || '') + ' ' + (pub.summary || '') + ' ' + (i.appBlurb || '') + ' ' + (i.description || '') + ' ' + (i.firstThirtySeconds || '') + ' ' + (i.topic || '');
    }
    return {
      what: 'ideas', one: 'idea', many: 'ideas', items: DATA.ideas, multi: MULTI, built: true, sorts: true, perPage: 24,
      lists: { for: DATA.for || [], kind: DATA.kinds || [], size: DATA.sizes || [] },
      families: DATA.families || [], legacy: AUDIENCE_QUERY, other: '/apps/',
      hay: function (i) {
        var s = said[i.id];
        return own(i) + (s ? ' ' + (s.pitch || '') + ' ' + (s.firstThirtySeconds || '') : '');
      },
      // An idea found only by the shelf's words shows them; every other row
      // is as it always was.
      row: function (i, qWords) { return ideaRow(i, 2, hasWords(own(i), qWords) ? null : said[i.id]); },
      shelf: shelfOf(DATA.shelf),
    };
  }

  // The shelf (ideas/shelf.json, 30 Dec 2026): the ideas browse.html opens
  // with, in the file's order. Search and the filters always look through
  // every idea, so the shelf shows only while nothing narrows the list, and
  // ?all=1 is the full list. Null without the file: then the page lists
  // everything, and ?all=1 changes nothing.
  function shelfOf(entries) {
    var rows = (entries || []).map(function (e) { return { idea: ideaById(e.id), words: e }; })
      .filter(function (r) { return r.idea; });
    return rows.length ? rows : null;
  }

  // " since May 2026": the month of the oldest idea.
  function sinceWhen() {
    var first = DATA.ideas.reduce(function (a, i) { return i.date && (!a || i.date < a) ? i.date : a; }, '');
    var m = /^(\d{4})-(\d{2})/.exec(first);
    return m ? ' since ' + MONTH_NAMES[+m[2] - 1] + ' ' + m[1] : '';
  }

  // Apps: who it is for, topic and kind (their own kinds), and search; no
  // status, size, sort or pages. /apps/?for=developers (the Apps page's word
  // before 1 Dec 2026) means software teams.
  function appsCatalog() {
    var A = window.APPS_DATA || { apps: [], families: [], for: [], kinds: [] };
    return {
      what: 'apps', one: 'app', many: 'apps', items: A.apps, multi: ['for', 'topic', 'kind'], built: false, sorts: false, perPage: 0,
      lists: { for: A.for || [], kind: A.kinds || [] },
      families: A.families || [], legacy: { developers: { for: ['teams'] } }, other: '/browse.html',
      // As before 1 Dec 2026, the search also reads the "who it is for"
      // sentence on each app's page (review R3-2).
      hay: function (a) {
        return a.title + ' ' + a.blurb + ' ' + (a.forWhom || '') + ' ' + a.topic + ' ' + labelOf('kind', a.kind) + ' ' +
          (a.for || []).map(function (f) { return labelOf('for', f); }).join(' ');
      },
      row: appCard,
    };
  }

  var CAT = ideasCatalog();

  function params() { return new URL(window.location.href).searchParams; }

  function topicList() {
    var out = [];
    CAT.families.forEach(function (f) { f.topics.forEach(function (t) { out.push(t); }); });
    return out;
  }

  function facetValues(key) {
    if (key === 'topic') return topicList().map(function (t) { return t.slug; });
    return (CAT.lists[key] || []).map(function (x) { return x.key; });
  }

  function blankState() { return { q: '', built: false, for: [], topic: [], kind: [], size: [], sort: 'new', page: 1, all: false }; }

  var LIST_PARAMS = ['q', 'built', 'status', 'sort', 'page', 'idea'].concat(MULTI);
  function narrowed(st) { return !!st.q || st.built || MULTI.some(function (k) { return st[k].length > 0; }); }

  // The state the URL describes, with unknown values dropped and the old
  // parameters (?status=implemented, ?for=more and the other audiences) read
  // as their new equivalents. `legacy` says the URL needs rewriting.
  function readState() {
    var p = params();
    var st = blankState();
    st.q = (p.get('q') || '').trim();
    st.built = CAT.built && (p.get('built') === '1' || p.get('status') === 'implemented');
    st.legacy = p.has('status') || (!CAT.built && p.has('built')) || (!CAT.sorts && p.has('sort')) || (!CAT.perPage && p.has('page'));
    MULTI.forEach(function (key) {
      if (CAT.multi.indexOf(key) === -1) { if (p.has(key)) st.legacy = true; return; }
      var ok = facetValues(key);
      (p.get(key) || '').split(',').forEach(function (v) {
        v = v.trim();
        if (!v) return;
        if (key === 'for' && CAT.legacy[v] && ok.indexOf(v) === -1) {
          var q = CAT.legacy[v];
          st.legacy = true;
          if (q.built && CAT.built) st.built = true;
          CAT.multi.forEach(function (k) { (q[k] || []).forEach(function (x) { if (st[k].indexOf(x) === -1) st[k].push(x); }); });
          return;
        }
        if (ok.indexOf(v) > -1 && st[key].indexOf(v) === -1) st[key].push(v);
        else st.legacy = true;
      });
    });
    st.sort = CAT.sorts && SORTS[p.get('sort')] ? p.get('sort') : 'new';
    st.page = CAT.perPage ? Math.max(1, parseInt(p.get('page'), 10) || 1) : 1;
    if (CAT.shelf) {
      // Any address that named a filter, a sort order or a page meant the
      // full list before the shelf came, and still does.
      st.all = p.get('all') === '1';
      if (!st.all && !narrowed(st) && LIST_PARAMS.some(function (k) { return p.has(k); })) st.all = st.legacy = true;
    }
    return st;
  }

  // Commas stay literal, so a shared link reads ?for=small-business,teams.
  function queryOf(st, only) {
    var parts = [];
    if (st.all && !only) parts.push('all=1');
    if (st.q) parts.push('q=' + encodeURIComponent(st.q));
    if (st.built && !only) parts.push('built=1');
    MULTI.forEach(function (key) {
      if (only ? only.indexOf(key) === -1 : CAT.multi.indexOf(key) === -1) return;
      if (st[key].length) parts.push(key + '=' + st[key].map(encodeURIComponent).join(','));
    });
    if (!only && st.sort !== 'new') parts.push('sort=' + st.sort);
    if (!only && st.page > 1) parts.push('page=' + st.page);
    return parts.length ? '?' + parts.join('&') : '';
  }

  function writeState(st, replace) {
    // Nothing narrows the list any more, and the visitor did not come from
    // the full list: back to the shelf, which has an order of its own.
    if (CAT.shelf && !st.all && !narrowed(st)) { st.sort = 'new'; st.page = 1; }
    var url = new URL(window.location.href);
    var next = url.pathname + queryOf(st) + url.hash;
    window.history[replace ? 'replaceState' : 'pushState']({}, '', next);
  }

  function hasWords(text, qWords) {
    var hay = text.toLowerCase();
    return qWords.every(function (w) { return hay.indexOf(w) > -1; });
  }

  function words(q) { return q.toLowerCase().split(/\s+/).filter(Boolean); }

  function matches(item, st, skip, qWords) {
    if (item.placeholder) return false;
    if (CAT.built && skip !== 'built' && st.built && !item.implemented) return false;
    for (var k = 0; k < CAT.multi.length; k++) {
      var key = CAT.multi[k];
      if (skip === key || !st[key].length) continue;
      if (key === 'for') { if (!(item.for || []).some(function (f) { return st.for.indexOf(f) > -1; })) return false; }
      else if (st[key].indexOf(key === 'topic' ? item.topicSlug : item[key]) === -1) return false;
    }
    return !qWords.length || hasWords(CAT.hay(item), qWords);
  }

  function tally(list, fn) {
    var m = {};
    list.forEach(function (x) { [].concat(fn(x)).forEach(function (v) { if (v != null) m[v] = (m[v] || 0) + 1; }); });
    return m;
  }

  function labelOf(key, value) {
    if (key === 'topic') {
      var t = topicList().filter(function (x) { return x.slug === value; })[0];
      return t ? t.name : value;
    }
    var hit = (CAT.lists[key] || []).filter(function (x) { return x.key === value; })[0];
    return hit ? hit.label : value;
  }

  var MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function fmtDate(d) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d || '');
    return m ? MONTHS[+m[2] - 1] + ' ' + (+m[3]) + ', ' + m[1] : '';
  }

  // One result row; build-studio.js writes the same markup on the idea pages.
  // `words`, on the shelf and for a search that only they match: the shelf's
  // pitch and first 30 seconds, for an idea that has none of its own.
  function ideaRow(idea, level, words) {
    var pitch = words && words.pitch;
    var first = idea.firstThirtySeconds || (words && words.firstThirtySeconds);
    var tags = [];
    if (idea.implemented) tags.push(el('span', { class: 'tag tag--built', text: 'Built' }));
    if (idea.topic) tags.push(el('span', { class: 'tag', text: idea.topic }));
    if (idea.kind) tags.push(el('span', { class: 'tag', text: ideaLabel('kinds', idea.kind) }));
    if (idea.size) tags.push(el('span', { class: 'tag tag--size', text: ideaLabel('sizes', idea.size) }));
    tags.push(el('span', { class: 'idea-row__date', text: fmtDate(idea.date) }));
    return el('article', { class: 'idea-row' }, [
      el('h' + (level || 2), { class: 'idea-row__title' }, [el('a', { href: ideaHref(idea), text: idea.title })]),
      el('p', { class: 'idea-row__summary', text: pitch || (!NOTES_MODE && idea.implemented && idea.appBlurb) || (idea.public && idea.public.summary) || idea.summary || '' }),
      // A concept card (schemaVersion 4): the pitch above, the first 30 seconds here.
      !idea.implemented && first
        ? el('p', { class: 'idea-row__first' }, [el('strong', { text: 'First 30 seconds: ' }), String(first)])
        : null,
      el('p', { class: 'idea-row__meta' }, tags),
    ]);
  }

  function ideaLabel(list, key) {
    var hit = (DATA[list] || []).filter(function (x) { return x.key === key; })[0];
    return hit ? hit.label : key;
  }

  // One app card; build-studio.js writes the same markup on the Apps page
  // (before this script runs, and for visitors without scripts) and on the
  // topic and app pages. The picture is decorative: the title is the link.
  // The same markup as build-studio.js appCard, the small image (srcset) too.
  function appCard(app) {
    var img = { src: app.image };
    if (app.srcset) { img.srcset = app.srcset; img.sizes = (window.APPS_DATA || {}).cardSizes || '100vw'; }
    img.alt = ''; img.width = '960'; img.height = '600'; img.loading = 'lazy'; img.decoding = 'async';
    var media = app.image ? el('a', { class: 'media', href: '/apps/' + app.slug + '/', tabindex: '-1', 'aria-hidden': 'true' }, [
      el('img', img),
    ]) : null;
    var tags = [];
    if (app.topic) tags.push(el('span', { class: 'tag', text: app.topic }));
    if (app.kind) tags.push(el('span', { class: 'tag', text: labelOf('kind', app.kind) }));
    tags.push(el('a', { class: 'app-card__open', href: app.url, 'aria-label': 'Open ' + app.title, text: 'Open ↗' }));
    return el('article', { class: 'app-card' }, [
      media,
      el('div', { class: 'app-card__body' }, [
        el('h2', { class: 'app-card__title' }, [el('a', { href: '/apps/' + app.slug + '/', text: app.title })]),
        el('p', { class: 'app-card__blurb', text: app.blurb || '' }),
        el('p', { class: 'app-card__meta' }, tags),
      ]),
    ]);
  }

  // The facets are drawn once; each change updates their ticks and counts in
  // place, so focus, scroll and the open topic groups stay where they are.
  var UI = { checks: [], builtChip: null, builtN: null, families: [], pillXs: [] };

  // The pills and the pager are redrawn after each change, so the button that
  // was pressed is gone: put focus somewhere sensible instead of on <body>.
  function focusCount() {
    var c = document.getElementById('result-count');
    if (c) c.focus();
  }

  function check(key, value, label) {
    var box = el('input', { type: 'checkbox', 'data-facet': key, value: value });
    var n = el('span', { class: 'check__n', text: '0' });
    var row = el('label', { class: 'check' }, [box, el('span', { class: 'check__label', text: label }), n]);
    box.addEventListener('change', function () {
      var st = readState();
      var at = st[key].indexOf(value);
      if (box.checked && at === -1) st[key].push(value);
      if (!box.checked && at > -1) st[key].splice(at, 1);
      st.page = 1;
      writeState(st);
      syncFromUrl();
    });
    // A value nothing carries (no app is for researchers) is left out unless
    // a shared link ticked it, so it can be unticked.
    var empty = !CAT.items.some(function (i) {
      return !i.placeholder && (key === 'for' ? (i.for || []).indexOf(value) > -1 : (key === 'topic' ? i.topicSlug : i[key]) === value);
    });
    UI.checks.push({ key: key, value: value, box: box, n: n, row: row, empty: empty });
    return row;
  }

  function group(title, children, cls) {
    return el('fieldset', { class: 'facet' + (cls ? ' ' + cls : '') }, [el('legend', { class: 'facet__label', text: title })].concat(children));
  }

  function renderFacets() {
    var host = document.getElementById('facet-groups');
    if (!host || host.childNodes.length) return;

    if (CAT.built) {
      UI.builtN = el('span', { class: 'chip__n', text: '0' });
      UI.builtChip = el('button', { class: 'chip', type: 'button', 'aria-pressed': 'false' }, ['Built only ', UI.builtN]);
      UI.builtChip.addEventListener('click', function () {
        var st = readState();
        st.built = !st.built;
        st.page = 1;
        writeState(st);
        syncFromUrl();
      });
      host.appendChild(group('Status', [el('div', { class: 'chips' }, [UI.builtChip])]));
    }

    host.appendChild(group('Who it is for', (CAT.lists.for || []).map(function (f) { return check('for', f.key, f.label); })));

    var families = CAT.families.map(function (f) {
      var n = el('span', { class: 'family__n', text: '0' });
      var start = UI.checks.length;
      var topics = f.topics.map(function (t) { return check('topic', t.slug, t.name); });
      var box = el('details', { class: 'family' }, [
        el('summary', { class: 'family__name' }, [el('span', { text: f.name }), n]),
        el('div', { class: 'family__topics' }, topics),
      ]);
      UI.families.push({ slugs: f.topics.map(function (t) { return t.slug; }), node: box, n: n, checks: UI.checks.slice(start) });
      return box;
    });
    host.appendChild(group('Topic', families, 'facet--topic'));

    host.appendChild(group('Kind', (CAT.lists.kind || []).map(function (k) { return check('kind', k.key, k.label); })));
    if (CAT.multi.indexOf('size') > -1) {
      host.appendChild(group('Size of a first version', (CAT.lists.size || []).map(function (s) { return check('size', s.key, s.label); })));
    }

    var done = el('button', { class: 'btn btn--small facets__done', type: 'button', id: 'facets-done', text: 'Show results' });
    done.addEventListener('click', function () { setFiltersOpen(false); });
    host.appendChild(done);
  }

  // On a narrow screen the filters open above the Filters button, which they
  // push far down the page: opening moves focus to the first filter, and
  // closing with "Show N ideas" brings it back to the button.
  function setFiltersOpen(open) {
    var aside = document.getElementById('facets');
    var btn = document.getElementById('filterbtn');
    if (aside) aside.setAttribute('data-open', open ? 'true' : 'false');
    if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    var first = UI.builtChip || (UI.checks.filter(function (c) { return !c.row.hidden; })[0] || {}).box;
    if (open && first) first.focus();
    else if (!open && btn) btn.focus();
  }

  function renderActive(st) {
    var host = document.getElementById('activebar');
    host.innerHTML = '';
    UI.pillXs = [];
    var pills = [];
    if (st.q) pills.push(['q', '', 'Search: “' + st.q + '”']);
    if (st.built) pills.push(['built', '', 'Built only']);
    CAT.multi.forEach(function (key) { st[key].forEach(function (v) { pills.push([key, v, labelOf(key, v)]); }); });
    if (!pills.length) return;
    pills.forEach(function (p, at) {
      var x = el('button', { type: 'button', class: 'pill__x', 'aria-label': 'Remove ' + p[2], text: '×' });
      x.addEventListener('click', function () {
        var s = readState();
        if (p[0] === 'q') s.q = '';
        else if (p[0] === 'built') s.built = false;
        else s[p[0]] = s[p[0]].filter(function (v) { return v !== p[1]; });
        s.page = 1;
        writeState(s);
        syncFromUrl();
        // The pill that took its place, else the one before, else the count.
        if (UI.pillXs.length) UI.pillXs[Math.min(at, UI.pillXs.length - 1)].focus();
        else focusCount();
      });
      UI.pillXs.push(x);
      host.appendChild(el('span', { class: 'pill' }, [el('span', { text: p[2] }), x]));
    });
    var clear = el('button', { class: 'link-btn', type: 'button', id: 'reset', text: 'Clear all' });
    clear.addEventListener('click', function () {
      var s = blankState();
      var was = readState();
      s.sort = was.sort;
      s.all = was.all;
      writeState(s);
      syncFromUrl();
      focusCount();
    });
    host.appendChild(clear);
  }

  function renderPager(total, page) {
    var host = document.getElementById('pager');
    if (!host) return;
    host.innerHTML = '';
    var pages = CAT.perPage ? Math.ceil(total / CAT.perPage) : 1;
    if (pages <= 1) return;
    function pageBtn(n, label, disabled) {
      var b = el('button', { class: 'pager__btn' + (n === page ? ' is-current' : ''), type: 'button', text: label || String(n) });
      if (n === page && !label) b.setAttribute('aria-current', 'page');
      if (disabled) b.disabled = true;
      else b.addEventListener('click', function () {
        var st = readState();
        st.page = n;
        writeState(st);
        syncFromUrl();
        var top = document.getElementById('result-count');
        if (top) top.scrollIntoView({ block: 'start' });
        focusCount();
      });
      return b;
    }
    host.appendChild(pageBtn(page - 1, '← Prev', page === 1));
    var from = Math.max(1, page - 2), to = Math.min(pages, page + 2);
    if (from > 1) host.appendChild(pageBtn(1, '1'));
    if (from > 2) host.appendChild(el('span', { class: 'pager__gap', text: '…' }));
    for (var n = from; n <= to; n++) host.appendChild(pageBtn(n));
    if (to < pages - 1) host.appendChild(el('span', { class: 'pager__gap', text: '…' }));
    if (to < pages) host.appendChild(pageBtn(pages, String(pages)));
    host.appendChild(pageBtn(page + 1, 'Next →', page === pages));
  }

  function sortIdeas(list, how) {
    if (how === 'az') return list.sort(function (a, b) { return a.title.localeCompare(b.title); });
    list.sort(byDateDesc);
    return how === 'old' ? list.reverse() : list;
  }

  function syncFromUrl() {
    var st = readState();
    if (st.legacy) writeState(st, true);
    var qWords = words(st.q);
    var items = CAT.items;

    var box = document.getElementById('q');
    if (box && box.value.trim() !== st.q) box.value = st.q;
    var clearQ = document.getElementById('q-clear');
    if (clearQ) clearQ.hidden = !st.q;
    var sort = document.getElementById('sort');
    if (sort && sort.value !== st.sort) sort.value = st.sort;

    // Live counts: each facet counts what its values would show with every
    // other filter in place.
    var counts = {};
    CAT.multi.forEach(function (key) {
      counts[key] = tally(items.filter(function (i) { return matches(i, st, key, qWords); }), function (i) {
        return key === 'topic' ? i.topicSlug : i[key];
      });
    });
    UI.checks.forEach(function (c) {
      var on = st[c.key].indexOf(c.value) > -1;
      var n = counts[c.key][c.value] || 0;
      c.box.checked = on;
      c.n.textContent = String(n);
      c.row.classList.toggle('is-zero', n === 0 && !on);
      c.row.hidden = c.empty && !on;
    });
    UI.families.forEach(function (f) {
      var sum = 0, any = false;
      f.slugs.forEach(function (s) { sum += counts.topic[s] || 0; if (st.topic.indexOf(s) > -1) any = true; });
      f.n.textContent = String(sum);
      if (any) f.node.open = true;
      f.node.hidden = f.checks.every(function (c) { return c.row.hidden; });
    });
    if (UI.builtChip) {
      UI.builtChip.setAttribute('aria-pressed', st.built ? 'true' : 'false');
      UI.builtN.textContent = String(items.filter(function (i) { return i.implemented && matches(i, st, 'built', qWords); }).length);
    }
    var nFilters = (st.built ? 1 : 0) + CAT.multi.reduce(function (a, k) { return a + st[k].length; }, 0);
    var fbtn = document.getElementById('filterbtn');
    if (fbtn) fbtn.textContent = 'Filters' + (nFilters ? ' (' + nFilters + ')' : '');

    var shelf = CAT.shelf && !st.all && !narrowed(st) ? CAT.shelf : null;
    var hits = shelf ? shelf.map(function (r) { return r.idea; }) : items.filter(function (i) { return matches(i, st, null, qWords); });
    if (CAT.sorts && !shelf) sortIdeas(hits, st.sort);
    var per = (!shelf && CAT.perPage) || hits.length || 1;
    var pages = Math.max(1, Math.ceil(hits.length / per));
    var page = Math.min(st.page, pages);
    var noun = function (n) { return n + ' ' + (n === 1 ? CAT.one : CAT.many); };

    var grid = document.getElementById('results');
    grid.innerHTML = '';
    if (shelf) shelf.forEach(function (r) { grid.appendChild(ideaRow(r.idea, 2, r.words)); });
    else hits.slice((page - 1) * per, page * per).forEach(function (i) { grid.appendChild(CAT.row(i, qWords)); });
    if (CAT.shelf) grid.classList.toggle('idea-rows--shelf', !!shelf);
    document.getElementById('no-results').hidden = hits.length > 0;
    document.getElementById('result-count').textContent = noun(hits.length) + (shelf ? ' to start with' : '') + (pages > 1 ? ' · page ' + page + ' of ' + pages : '');
    var done = document.getElementById('facets-done');
    if (done) done.textContent = 'Show ' + noun(hits.length);
    renderActive(st);

    // The other tab keeps the filters both lists have.
    var other = document.getElementById('tab-other');
    if (other) other.setAttribute('href', CAT.other + queryOf(st, SHARED));

    var title = document.getElementById('browse-title');
    if (title) {
      var named = st.topic.length === 1 && topicList().filter(function (t) { return t.slug === st.topic[0]; })[0];
      title.textContent = named ? named.name : shelf ? 'Ideas to start with' : 'Browse all ideas';
      document.getElementById('browse-sub').textContent = named
        ? 'Every idea filed under ' + named.name + ', built or not. Narrow it further with the filters.'
        : shelf ? shelfWords(shelf)
        : 'Every idea, new and old, in one list. Search, then narrow by status, who it is for, topic, kind and size.';
    }
    if (CAT.shelf) {
      renderShelfLinks(!!shelf);
      // The tab says which of the two this is, also after back and forward.
      document.title = (shelf ? 'Ideas to start with' : 'Browse all ideas') + ' \u00b7 HintWise Studio';
    }

    renderPager(shelf ? 0 : hits.length, page);
  }

  function ideaCount() { return CAT.items.filter(function (i) { return !i.placeholder; }).length; }

  function shelfWords(shelf) {
    var each = shelf.every(function (r) { return r.idea.firstThirtySeconds || r.words.firstThirtySeconds; });
    return shelf.length + ' of our ' + ideaCount() + ' ideas, none of them built yet. Each card says what the idea is' +
      (each ? ' and what your first 30 seconds with it could look like.' : '.');
  }

  // The way from the shelf to every idea (above and below the cards) and
  // back, and what search covers. All of it stays hidden without a shelf.
  function renderShelfLinks(onShelf) {
    var link = document.getElementById('shelf-switch');
    link.setAttribute('href', onShelf ? 'browse.html?all=1' : 'browse.html');
    link.textContent = onShelf ? 'All ideas' + sinceWhen() + ' \u2192' : '\u2190 Back to the ' + CAT.shelf.length + ' ideas to start with';
    link.hidden = false;
    document.getElementById('shelf-more').hidden = !onShelf;
    document.getElementById('shelf-all').textContent = 'All ' + ideaCount() + ' ideas' + sinceWhen();
    var hint = document.getElementById('q-hint');
    hint.textContent = 'Search and filters look through all ' + ideaCount() + ' ideas.';
    hint.hidden = false;
    // The shelf has its own order; sorting is for the full list.
    document.getElementById('sort-box').hidden = onShelf;
  }

  function initCatalog() {
    renderFacets();
    var aside = document.getElementById('facets');
    if (aside) aside.hidden = false;
    var box = document.getElementById('q');
    var timer = null;
    box.addEventListener('input', function () {
      clearTimeout(timer);
      timer = setTimeout(function () {
        var st = readState();
        st.q = box.value.trim();
        st.page = 1;
        writeState(st, true);
        syncFromUrl();
      }, 180);
    });
    document.getElementById('q-clear').addEventListener('click', function () {
      box.value = '';
      var st = readState();
      st.q = '';
      st.page = 1;
      writeState(st);
      syncFromUrl();
      box.focus();
    });
    var sort = document.getElementById('sort');
    if (sort) sort.addEventListener('change', function (e) {
      var st = readState();
      st.sort = SORTS[e.target.value] ? e.target.value : 'new';
      st.page = 1;
      writeState(st);
      syncFromUrl();
    });
    document.getElementById('filterbtn').addEventListener('click', function () {
      setFiltersOpen(document.getElementById('facets').getAttribute('data-open') !== 'true');
    });
    syncFromUrl();
  }

  function initBrowse() { CAT = ideasCatalog(); initCatalog(); }
  function initApps() { CAT = appsCatalog(); initCatalog(); }

  // Where a Next up section's "all of these" link points, and how many it finds.
  function browseLinkFor(audienceKey) {
    var q = AUDIENCE_QUERY[audienceKey];
    if (!q) return null;
    var st = blankState();
    st.built = !!q.built;
    MULTI.forEach(function (k) { st[k] = (q[k] || []).slice(); });
    var n = DATA.ideas.filter(function (i) { return matches(i, st, null, []); }).length;
    return { href: 'browse.html' + queryOf(st), count: n, words: q.words };
  }

  // ---- Topics page ----
  // Every topic, linking to its own page (/topics/<slug>/, since 1 Dec 2026).
  // An old link that names a topic (?topic=<slug or name>) goes to that page.
  function redirectOldTopic() {
    var want = (params().get('topic') || '').trim().toLowerCase();
    if (!want) return false;
    var hit = (DATA.topics || []).filter(function (t) { return t.slug === want || t.name.toLowerCase() === want; })[0];
    if (!hit) return false;
    window.location.replace('/topics/' + hit.slug + '/');
    return true;
  }

  function initTopics() {
    if (redirectOldTopic()) return;
    var host = document.getElementById('topicgrid');
    var topics = DATA.topics || [];
    var total = topics.reduce(function (a, t) { return a + t.count; }, 0);
    document.getElementById('topics-sub').textContent = topics.length
      ? total + ' ideas across ' + topics.length + ' topics. Each idea has exactly one topic, so the counts add up.'
      : 'Topics have not been assigned yet.';
    topics.forEach(function (t) {
      host.appendChild(el('a', { class: 'topiccard', href: '/topics/' + encodeURIComponent(t.slug) + '/' }, [
        el('span', { class: 'topiccard__count', text: String(t.count) }),
        el('span', { class: 'topiccard__name', text: t.name }),
      ]));
    });
  }

  // ---- The topic map: the Ideas front page (Next up, since 1 Dec 2026) ----
  // Who it is for narrows every count on the page, as ?for= in the address
  // (any of several: ?for=small-business,teams), so the back button and a
  // shared link keep the view. A topic's name opens its page; its counts
  // open the Apps page and the browse page filtered to that topic and those
  // people. The apps come from apps-data.js.
  var APPS = window.APPS_DATA || { apps: [], families: [], for: [], kinds: [] };
  var MAP = { buttons: [] };

  function plural(n, one, many) { return n + ' ' + (n === 1 ? one : many); }

  function mapFor() {
    var asked = (params().get('for') || '').split(',').map(function (v) { return v.trim(); });
    return (DATA.for || []).map(function (f) { return f.key; }).filter(function (k) { return asked.indexOf(k) > -1; });
  }

  function forMatch(item, sel) {
    return !sel.length || (item.for || []).some(function (f) { return sel.indexOf(f) > -1; });
  }

  // "small businesses", "small businesses or software teams", ...
  function forWords(sel) {
    var w = sel.map(function (k) {
      var f = (DATA.for || []).filter(function (x) { return x.key === k; })[0];
      return (f ? f.label : k).toLowerCase();
    });
    return w.length > 1 ? w.slice(0, -1).join(', ') + ' or ' + w[w.length - 1] : (w[0] || '');
  }

  function withFor(base, sel, first) {
    var parts = [];
    if (first) parts.push(first);
    if (sel.length) parts.push('for=' + sel.join(','));
    return base + (parts.length ? '?' + parts.join('&') : '');
  }

  // Links to the old page's sections (#tier-small-business and the rest,
  // before 1 Dec 2026) open the same ideas here or on the browse page.
  function redirectOldSection() {
    var m = /^#tier-([\w-]+)$/.exec(window.location.hash || '');
    var q = m && AUDIENCE_QUERY[m[1]];
    if (!q) return false;
    if (q.built) { window.location.replace('/apps/'); return true; }
    if (!q.for) {
      var st = blankState();
      MULTI.forEach(function (k) { st[k] = (q[k] || []).slice(); });
      window.location.replace('browse.html' + queryOf(st));
      return true;
    }
    window.history.replaceState({}, '', withFor(window.location.pathname, q.for));
    return false;
  }

  function initMap() {
    if (redirectOldSection()) return;
    var box = document.getElementById('who');
    var live = DATA.ideas.filter(function (i) { return !i.placeholder; });
    (DATA.for || []).forEach(function (f) {
      var na = APPS.apps.filter(function (a) { return forMatch(a, [f.key]); }).length;
      var ni = live.filter(function (i) { return forMatch(i, [f.key]); }).length;
      var b = el('button', { type: 'button', class: 'who__btn', 'aria-pressed': 'false' }, [
        el('span', { class: 'who__label', text: f.label }),
        el('span', { class: 'who__n', text: plural(na, 'app', 'apps') + ' \u00b7 ' + plural(ni, 'idea', 'ideas') }),
      ]);
      b.addEventListener('click', function () {
        var sel = mapFor();
        var at = sel.indexOf(f.key);
        if (at > -1) sel.splice(at, 1); else sel.push(f.key);
        sel = (DATA.for || []).map(function (x) { return x.key; }).filter(function (k) { return sel.indexOf(k) > -1; });
        window.history.pushState({}, '', withFor(window.location.pathname, sel));
        drawMap();
      });
      MAP.buttons.push({ key: f.key, node: b });
      box.appendChild(b);
    });
    document.getElementById('who-box').hidden = false;
    document.getElementById('newest-box').hidden = false;
    drawMap();
    jumpToFamily();
  }

  // Every breadcrumb links to a family here (#family-<key>). The browser
  // jumps there while the page loads, before the buttons above the map show
  // and the map is drawn, so the family ends up off its mark: jump again once
  // the page has drawn. scroll-margin-top on .fam (styles.css) keeps its
  // heading below the sticky header.
  function jumpToFamily() {
    var m = /^#(family-[\w-]+)$/.exec(window.location.hash || '');
    if (!m) return;
    var go = function () {
      var t = document.getElementById(m[1]);
      if (!t) return;
      try { t.scrollIntoView({ block: 'start', behavior: 'instant' }); } catch (e) { t.scrollIntoView(true); }
    };
    if (window.requestAnimationFrame) window.requestAnimationFrame(function () { window.requestAnimationFrame(go); });
    else go();
  }

  function topicTile(t, apps, ni, sel) {
    var mine = apps.filter(function (a) { return a.topicSlug === t.slug; });
    var na = mine.length;
    var thumbs = mine.filter(function (a) { return a.image; }).slice(0, 3);
    // The small images (web/media/thumbs/, 400 px wide) are plenty for a
    // picture a third of a tile wide.
    var nums = el('p', { class: 'ttile__nums' }, [
      na ? el('a', { href: withFor('/apps/', sel, 'topic=' + t.slug), text: plural(na, 'app', 'apps') }) : el('span', { text: '0 apps' }),
      ni ? el('a', { href: withFor('browse.html', sel, 'topic=' + t.slug), text: plural(ni, 'idea', 'ideas') }) : el('span', { text: '0 ideas' }),
    ]);
    return el('article', { class: 'ttile' + (na || ni ? '' : ' is-zero') }, [
      el('h3', { class: 'ttile__name' }, [el('a', { href: '/topics/' + t.slug + '/', text: t.name })]),
      nums,
      thumbs.length ? el('div', { class: 'ttile__thumbs', 'aria-hidden': 'true' }, thumbs.map(function (a) {
        return el('img', { src: a.thumb || a.image, alt: '', width: '160', height: '100', loading: 'lazy', decoding: 'async' });
      })) : null,
    ]);
  }

  // The last section (31 Dec 2026): the first six ideas of the shelf for the
  // people picked, in the shelf's order and words. Fewer than six when fewer
  // are for them. Without a shelf, or with none on it for them, the six newest
  // ideas, as before. The shelf cannot be filtered on the browse page, so with
  // people picked the link opens every idea for them.
  function drawLastRows(sel, ideas) {
    var who = sel.length ? ' for ' + forWords(sel) : '';
    var shelf = shelfOf(DATA.shelf) || [];
    var start = shelf.filter(function (r) { return forMatch(r.idea, sel); }).slice(0, 6);
    var rows = document.getElementById('newest');
    rows.innerHTML = '';
    rows.classList.toggle('idea-rows--shelf', !!start.length);
    if (start.length) start.forEach(function (r) { rows.appendChild(ideaRow(r.idea, 3, r.words)); });
    else ideas.slice().sort(byDateDesc).slice(0, 6).forEach(function (i) { rows.appendChild(ideaRow(i, 3)); });
    document.getElementById('newest-title').textContent = (start.length ? 'Ideas to start with' : 'Newest ideas') + who;
    document.getElementById('newest-all').textContent = (shelf.length && !sel.length
      ? 'All ' + shelf.length + ' ideas to start with' : 'All ideas' + who + ', newest first') + ' \u2192';
  }

  function drawMap() {
    var sel = mapFor();
    var ideas = DATA.ideas.filter(function (i) { return !i.placeholder && forMatch(i, sel); });
    var apps = APPS.apps.filter(function (a) { return forMatch(a, sel); });
    var ti = tally(ideas, function (i) { return i.topicSlug; });
    MAP.buttons.forEach(function (b) { b.node.setAttribute('aria-pressed', sel.indexOf(b.key) > -1 ? 'true' : 'false'); });

    var nTopics = (DATA.families || []).reduce(function (a, f) { return a + f.topics.length; }, 0);
    document.getElementById('map-meta').textContent = plural(apps.length, 'app', 'apps') + ' and ' + plural(ideas.length, 'idea', 'ideas') +
      (sel.length ? ' for ' + forWords(sel) : ', in ' + nTopics + ' topics');

    var host = document.getElementById('topicmap');
    host.innerHTML = '';
    (DATA.families || []).forEach(function (f) {
      var fa = 0, fi = 0;
      f.topics.forEach(function (t) {
        fa += apps.filter(function (a) { return a.topicSlug === t.slug; }).length;
        fi += ti[t.slug] || 0;
      });
      host.appendChild(el('section', { class: 'fam', id: 'family-' + f.key, 'aria-labelledby': 'fam-' + f.key }, [
        el('div', { class: 'fam__head' }, [
          el('h2', { class: 'fam__title', id: 'fam-' + f.key, text: f.name }),
          el('p', { class: 'fam__n', text: plural(fa, 'app', 'apps') + ' \u00b7 ' + plural(fi, 'idea', 'ideas') }),
        ]),
        el('div', { class: 'fam__topics' }, f.topics.map(function (t) { return topicTile(t, apps, ti[t.slug] || 0, sel); })),
      ]));
    });

    drawLastRows(sel, ideas);

    var all = withFor('browse.html', sel, sel.length ? '' : 'all=1');
    ['browse-all', 'browse-all-2', 'newest-all'].forEach(function (id) {
      var a = document.getElementById(id);
      if (a) a.setAttribute('href', all);
    });
    // With a shelf (ideas/shelf.json), the first button and the link beside
    // the last rows open it.
    var start = document.getElementById('browse-all');
    if (start && (DATA.shelf || []).length) {
      if (!sel.length) {
        start.setAttribute('href', 'browse.html');
        document.getElementById('newest-all').setAttribute('href', 'browse.html');
      }
      start.textContent = sel.length ? 'Browse and filter all ideas' : 'See ' + DATA.shelf.length + ' ideas to start with';
    }
    var hidden = document.getElementById('hero-for');
    if (hidden) { hidden.value = sel.join(','); hidden.disabled = !sel.length; }
  }

  function markNav() {
    var page = document.body.getAttribute('data-page');
    var link = document.querySelector('[data-nav="' + page + '"]');
    if (link) link.classList.add('is-current');
  }

  // ---- Go ----
  if (redirectOldLink()) return;
  markNav();
  var PAGE = document.body.getAttribute('data-page');
  if (PAGE === 'browse') {
    initBrowse();
  } else if (PAGE === 'studio-apps') {
    initApps();
  } else if (PAGE === 'map') {
    initMap();
  } else if (PAGE === 'topics') {
    initTopics();
  } else {
    renderHero();
    renderSections();
    openFromUrl();
  }
})();
