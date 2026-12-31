# Idea data formats

The website (`build.js` → `dist/`) reads project ideas from this `ideas/`
directory. Two formats are supported per day; **JSON takes precedence over
Markdown** when both exist for the same date.

- `ideas/YYYY-MM-DD.md` — the historical Markdown format (still fully supported).
- `ideas/YYYY-MM-DD.json` — the preferred format. Lets the routine
  supply a clean `summary` and avoid parsing ambiguity.

The routine writes JSON; the build reads both. Existing Markdown files do not
need to be converted; they are parsed automatically.

---

## Markdown format (`ideas/YYYY-MM-DD.md`)

Each day has three ideas. Each idea is one block:

```markdown
## 1. Project Title
**Category:** Side Project
**Complexity:** Weekend
**Inspired by:** short source note + link

### Description
One or more paragraphs describing the project.

### Key Features
- Feature one
- Feature two

### Suggested Tech Stack
React + Vite, Claude API, etc.

### Why It's Interesting
A paragraph on the value.
```

The card summary is auto-derived from the first 1–2 sentences of
`### Description`. `**Complexity:**` must contain one of: `Weekend`,
`1-2 Weeks`, `Multi-week` (matched case-insensitively).

---

## JSON format (`ideas/YYYY-MM-DD.json`) — preferred

```json
{
  "date": "2026-06-16",
  "ideas": [
    {
      "n": 1,
      "title": "Project Title",
      "category": "Side Project",
      "complexity": "Weekend",
      "summary": "One to two sentence card blurb. Optional: derived from description if omitted.",
      "description": "Full description paragraph(s).",
      "keyFeatures": ["Feature one", "Feature two"],
      "techStack": "React + Vite, Claude API, ...",
      "whyInteresting": "Why it is worth building.",
      "inspiredBy": "source note + link"
    }
  ]
}
```

A bare JSON array of idea objects is also accepted. `complexity` accepts the
same three values as Markdown. If `summary` is omitted it is derived from
`description` exactly like the Markdown path.

### Routine guidance

In this format an idea should have a hand-written 1–2 sentence `summary`. The
site picks up a new JSON file automatically on the next build.

---

## Commercial product ideas (schemaVersion 2 and 3)

From 2026-10-21 to 2026-12-25 the routine, then daily, wrote commercial product
ideas instead of the format above. `scripts/validate_ideas.py` holds the rules
for schemaVersion 3; the version history:

- **schemaVersion 2** (from 2026-10-21 until v3 replaced it): exactly 3 ideas per day,
  each with `problemStatement`, `targetCustomer`, `buyer`, `problemEvidence`,
  `competitors`, `pricing`, `scores` (six criteria, `total` out of 30), and so
  on. `complexity` is `Weekend MVP`, `Multi-week`, or `Multi-month`.
- **schemaVersion 3** (introduced 2026-10-30): 0 to 6 ideas per day, each of which
  cleared a quality gate (total at least 22, pain at least 4,
  willingnessToPay at least 3, 2 independent evidence items, one within 90
  days). Adds per idea `scoreRationale` (one cited line per score), `review`
  (adversarial review verdict and findings), and `author` on each evidence
  item. Adds at the top level `complete: true`, and in `runNotes`:
  `weekday`, `focusSources`, `unverifiedSignals`, and `watchlist` (near
  misses carried to the next run for up to 14 days).
- **schemaVersion 3, revised 2026-11-01.** The first five v3 runs produced zero
  ideas between them, so v3 gained a second tier instead of an all-or-nothing
  gate. The version number did not change: the fields below are additions, and
  older v3 files stay valid. Changes:
  - Since 2026-11-04 a day carries 3 to 10 ideas: validated ones first, then
    provisional ones (at most 4 per first run, 3 per extra run) to make up at
    least 3. Fewer than 3 needs a
    `runNotes.caveats` line saying why.
  - `confidence` (required, `"validated"` or `"provisional"`). A validated idea
    cleared the gate, whose numbers are unchanged. A provisional idea is the
    run's best reviewed candidate when nothing cleared it, and it must still
    pass every rejection rule, carry one fetched evidence item dated within 180
    days, and have been researched and adversarially reviewed.
  - `gateGap` (required on provisional ideas, forbidden on validated ones):
    `missing`, a list naming every gate condition the idea misses, and
    `closedBy`, what result would promote it. The site renders this as a panel
    directly under the scores, so a provisional idea announces its own weakness.
  - `kind` on each `problemEvidence` item: `"complaint"` (a named person
    describing a problem), `"spend"` (a price, sales count, or install count on
    something paid), or `"mandate"` (a rule, deadline, standard, or job posting
    that forces work). `pain` above 3 now requires at least one complaint item,
    which stops a market-size number from standing in for suffering.
  - `runNotes.floorFailure` (optional, and only when `ideas` is empty): the
    floor condition that stopped every candidate. The validator refuses an
    empty `ideas` array without it, because every run is supposed to produce at
    least one idea and a zero-idea day is a defect report.
  - `category` gained five non-education values: `Accessibility & Compliance`,
    `Research & Lab Tools`, `Small Business Ops`, `Civic & Public Sector`, and
    `Creative & Prosumer`. At most 2 ideas in a day may share a category, and
    at least one must still be `EdTech:` something. Since 2026-11-02 that floor
    is a small-business buyer instead (see `smallBusiness`).
  - `public` (object, required from 2026-11-03): the customer-facing copy the
    public site shows: `summary`, `problem`, `forWhom`, `benefits` (3 to 5),
    optional `audience` (small-business, teams, education). Ideas written
    before then get theirs from `ideas/public.json`, keyed by idea id. Every
    other field is the owner's notes, served only at /notes/ behind a password.
  - `smallBusiness` (optional boolean, added 2026-11-02): `true` when the buyer
    is a small business but the `category` is not `Small Business Ops`. A day
    needs at least one idea that is `Small Business Ops` or `smallBusiness:
    true`, or a `runNotes.caveats` line saying why none qualified.

  - `topic` (required): exactly one topic from the closed list in
    `ideas/topics-taxonomy.json`, chosen by what the product is about rather
    than who buys it or what it is built with. It drives topic browsing on the
    site. `scripts/validate_ideas.py` rejects anything off the list.
  - `shape`, `substantial`, `platformNeeds` and `buildPlan` (added
    2026-11-09, required on ideas dated 2026-11-10 or later). `shape` is an
    object with five booleans, `stateful`, `connected`, `unattended`,
    `engine`, `shared` (the shape rubric in ROUTINE.md Step 4), plus `notes`,
    one line per true mark saying what in the idea earns it. `substantial` is
    true exactly when two or more marks are true. `platformNeeds` lists the
    parts of the HintWise platform the build would use, drawn from `accounts`,
    `database`, `llm`, `email`, `scheduled`, `backend`; it may be empty.
    `buildPlan`, required when `substantial` is true and `complexity` is
    `Multi-week` or `Multi-month`, is 5 to 7 milestones `{n, title, delivers,
    acceptance}`: the first a vertical slice deployable on day 1, each about
    one day for an autonomous coding agent, the last one or two polish. They
    exist because the daily builds had become single-session paste-a-file
    tools: since 2026-11-09 claude-built-apps builds one substantial project a
    week on the shared platform, and `claude-built-apps/BUILD_ROUTINE.md`
    reads `substantial` and `buildPlan` to pick and plan that build. Older
    ideas without `shape` are judged by the build routine against the same
    rubric. The fields change no score and no gate;
    `scripts/validate_ideas.py` checks them on files from 2026-11-10.
  - `wildcard` and `wildcardReason` (optional, added 2026-11-25, owner's
    decision). A first run may ship one extra idea chosen for how interesting
    it is and how well it fits the owner, even when a free tool partly covers
    the job: `wildcard: true`, and `wildcardReason`, one or two sentences on
    why. It is scored, reviewed and gated like any other idea (`confidence` is
    still validated or provisional), counts outside the day's 3 to 5 and its
    small-business and build-plan floors, and still counts toward the caps of
    10 ideas and 2 per category. At most one a day. Other ideas omit both
    fields. The notes view labels it.

### Topic files added 2026-11-01

Topic browsing needed one topic per idea, and `category` could not supply it:
566 of the 601 archived ideas carry one of four legacy *format* labels (Side
Project, Teaching Tool, Classroom Assignment, Research), and the topical v3
categories covered only 29. A keyword tagger was tried first and averaged 3.4
matches per idea, too loose to browse by.

| File | Written by | Purpose |
|---|---|---|
| `ideas/topics-taxonomy.json` | by hand | The closed list of 16 topics, in display order (13 from 2026-11-01; Small Business Operations and Nonprofit Operations added 2026-11-26; Tax & Compliance added 2026-12-10, with 24 ideas moved into it by hand, each read, and no tagger run). `build.js`, `scripts/tag_topics.py` and `scripts/validate_ideas.py` all read it, so the list cannot drift between them. When the list grows, tag only the ideas without a topic (a plain run of the tagger), preview the rest with `--retag --sample 1000` (it writes nothing) and copy into `topics.json` only the ideas the preview moves into the new topic. Ideas that carry their own topic (every idea from 2026-11-01) are never previewed: read them and write the moves into `topics.json` by hand. Do not keep a full `--retag`: on 26 Nov 2026 it moved 91 of the 601 archived ideas between old topics, because the tagger answers differently on a second run. Renaming a topic means renaming it in `topics.json` too. |
| `ideas/topics.json` | `scripts/tag_topics.py` | `{"<idea id>": "<topic>"}`, where the id is `YYYY-MM-DD-N`. It holds a topic for every idea up to 2026-11-25: the archive, and the November ideas, where it overrides the Finder's own pick. Generated with the local `claude` CLI in batches of 40, which never tags an idea that carries its own topic on the list; later entries for such ideas are overrides written by hand. |

These topics live in `topics.json` rather than being written back into the
daily files, because those files are an append-only record and a taxonomy that
turns out wrong should be fixable without rewriting them. `build.js` shows an
idea's `topics.json` entry when it has one on the list, and otherwise the
idea's own `topic` field (since 2026-11-26; before that, build.js dropped the
own field, so the ideas of 1 to 25 November showed no topic).

### Operational files added 2026-11-01

These are not idea data. The daily routine read and wrote them every run, until
2026-12-25. The weekly runs, from 2027-01-08, only append to the run log.

| File | Written by | Purpose |
|---|---|---|
| `ideas/sources.json` | by hand | The source catalog. Each entry has an `id` (A1 to A14, B1 to B10, C1 to C11), the evidence `kind` it yields, a `status` (`ok`, `ok-curl`, `partial`, `blocked`, `unknown`), and `paths`: concrete URL templates with the client that was verified to work. Blocked IDs stay in the catalog so historical `focusSources` entries remain readable. |
| `ideas/run-log.jsonl` | `scripts/log_run.py` | Append-only, one record per run: sources used with their search and fetch counts, every fetch with its outcome, the candidate funnel, where candidates died at the gate, and `floorFailure` if the run shipped nothing. |
| `ideas/source-health.json` and `.md` | `scripts/source_health.py` | Derived from the run log. The avoid list, the reachable sources with their last working access path, the per-host outcome history, and the gate condition killing the most candidates. The daily routine read this before it searched, until 2026-12-25. |

The point of the run log is that a failed search costs something only once. An
earlier run recorded Reddit as unreachable in prose, inside one day's caveats,
and a later run the same day spent a quarter of its budget rediscovering it.

Validate a v3 file with `python3 scripts/validate_ideas.py ideas/YYYY-MM-DD.json`.

The website renders these ideas with a commercial detail layout: score
breakdown (with rationales and review verdict for v3), problem, customer and
buyer, demand evidence, competitors, MVP scope, business model, validation
test, compliance, risks, and review findings. Cards show the score out of 30,
and a provisional idea also carries a "Provisional" chip on its card and a
gap panel in its detail view.
`build.js` passes the fields through via its `COMMERCIAL_KEYS` list. `Weekend MVP` maps to
the Weekend tier and `Multi-week` and `Multi-month` to the Multi-week tier.

## Concept cards (schemaVersion 4)

Introduced 2026-12-26. A v4 file holds concept cards in place of business
cases: what a person sees and does, not a market. Older files keep their
version and stay valid under the rules they were written for;
`scripts/validate_ideas.py` checks each file by its own `schemaVersion`.

Top level: `date`, `schemaVersion: 4`, `complete: true`, `ideas` (1 to 10
cards), and optional `runNotes`. Each card:

- `n` (1, 2, ...), `slug` (unique in the file), and `topic` from
  `ideas/topics-taxonomy.json`, as in v3.
- `name`: at most 4 words. `pitch`: one sentence, at most 20 words.
- `firstThirtySeconds`: what you see, what you do, what happens.
- `surprise`: what you did not expect.
- `engine`: the existing engine it reuses, or `"new"`.
- `ownerLine`: the line of the owner's profile it draws on. This repository
  is public: quote only a public or professional line of the profile, never a
  rating, a private quote or a personal detail.
- `passedOnBy`: who sends it to whom, and what they say.
- `dayOneSlice`: the smallest version worth playing.
- `nearest`: `{name, url, difference}`, the closest existing thing, its http(s)
  URL, and how this differs, in one sentence.
- `demand`: exactly one of `"asked for"`, `"neighbors are popular"`, `"unproven"`.
- Optional: `complexity` (one of the v3 values) and any other notes.

What v4 drops: scores and totals (ideas are compared, not scored), the
evidence gate, `public`, `problemStatement`, `targetCustomer`, the small-business count, the minimum of 3 ideas a
file, and `buildPlan`, which is written after an idea is picked, not for every
idea. A card that carries `scores`, `buildPlan`, `public`, `problemStatement`
or `targetCustomer` fails.

A card fails when its `name` or `pitch` says it is "for" someone else's
product ("Fee Ledger for Xero", "a checker for small Shopify shops"): a v4 idea
has to stand on its own. The product list is `HOST_PRODUCTS` in
`scripts/validate_ideas.py`; add to it when a new host turns up. The check is
case-sensitive, so "for square rooms" passes, but a Title Case name such as
"Music for Square Dancers" is refused: rephrase it.

"One sentence" means no `.`, `!` or `?` followed by a space and another word,
whatever its case, except after an abbreviation such as "e.g." or "Fig." or an
initial such as "J.".

The site shows the name as the title and the pitch as the summary, with the
first 30 seconds under it on the idea rows and on the idea's own page. Only
those two reach the site's public data; the rest shows only in the notes view
(the JSON files themselves are public, so every card field is public). A card
with no `category` is filed as a side project, and one with no `complexity`
gets no size label.

## The shelf (`ideas/shelf.json`)

Introduced 2026-12-30. The ideas `browse.html` opens with, in display order.
Since 2026-12-31 the Ideas front page (`next-up.html`) ends with the first six,
so the order of the file decides what a visitor sees there:

```json
{
  "ideas": [
    { "id": "2026-10-04-1", "pitch": "One sentence.", "firstThirtySeconds": "What you see, what you do, what happens." },
    { "id": "2027-01-08-1" }
  ]
}
```

- `id`: an idea's id, `YYYY-MM-DD-n`, as in its address `/ideas/<id>/`.
- `pitch` and `firstThirtySeconds`: optional, for ideas older than
  schemaVersion 4, which have neither field. Write them only from the idea's
  own published text; without `pitch` the card shows the idea's summary. A
  concept card needs only its `id`: its own two fields always win.
- No other field. This repository is public, so no notes and no reasons here.

The file only chooses those cards. Every idea keeps its page, its
place in the topics and in `browse.html?all=1`, and search and filters look
through every idea. To take an idea off, delete its line; to go back to the
pages without a shelf (the front page then ends with the six newest ideas),
delete the file.

`build.js` never stops on this file and never hides a mistake in it. It prints
each one to stderr as `! ideas/shelf.json: ...`, and `scripts/smoke_pages.js`
fails on it:

- no file: no shelf, and no mistake;
- not JSON, no `ideas` list, or no idea on it that can be shown: no shelf;
- an unknown id, a repeated id or an entry without one: that entry is skipped;
- a field that is not used, or a text that is not a string: that field is dropped.

An idea that is built or being built leaves the shelf by itself; the build
prints its id, and that is no mistake.

Run the smoke test before every push that changes this file:

```bash
node build.js && node scripts/smoke_pages.js
```

Nothing else runs it: this repository has no CI, and Netlify runs only the
build, which goes on after a mistake. The repository is public, so a private
field is public from the push on, even though the site never shows it. No test
can see a private remark written inside a `pitch` or a `firstThirtySeconds`:
read the two texts before you push.

## Idea index (`ideas/index.jsonl`)

Derived file, one JSON object per line for every idea ever written (JSON and
Markdown days): `date`, `n`, `slug`, `title`, `category`, `complexity`,
`targetCustomer`, `problemStatement`. Regenerate it with
`python3 scripts/build_index.py`; never edit it by hand. The routine uses it
to deduplicate new ideas against the full history. `build.js` ignores it.

---

## Research idea format (legacy, n=4)

Through 2026-10-18 each daily JSON file included a fourth entry with
`"complexity": "Research"`. The commercial routine no longer generates these;
the format is kept because older files and occasional manual additions use it.
Research ideas are grounded in one or more conference papers and include a
detailed research plan. They appear in a separate **Research Ideas** section
on the website.

```json
{
  "n": 4,
  "title": "Research Idea Title",
  "category": "Research",
  "complexity": "Research",
  "summary": "One to two sentence card blurb for the website card.",
  "description": "Full description of the research idea and how it extends the source paper(s).",
  "papers": [
    {
      "title": "Source Paper Title",
      "authors": "Author One, Author Two",
      "venue": "SIGCSE TS 2026",
      "year": 2026,
      "doi": "10.1145/XXXXXXX.YYYYYYY",
      "url": "https://doi.org/10.1145/XXXXXXX.YYYYYYY",
      "abstract": "Paper abstract (first 2-3 sentences).",
      "relevance": "How this paper connects to the research idea."
    }
  ],
  "additionalRefs": [
    {
      "title": "Related Work Title",
      "authors": "Author(s)",
      "venue": "Conference or Journal, Year",
      "year": 2024,
      "url": "https://...",
      "relevance": "How this reference supports or contextualizes the idea."
    }
  ],
  "researchPlan": {
    "overview": "2-3 sentence summary of the research agenda.",
    "milestones": [
      { "month": 1, "goal": "Literature review and problem scoping", "deliverable": "Annotated bibliography + refined research questions" },
      { "month": 2, "goal": "...", "deliverable": "..." },
      { "month": 3, "goal": "...", "deliverable": "..." },
      { "month": 4, "goal": "...", "deliverable": "..." },
      { "month": 5, "goal": "...", "deliverable": "..." },
      { "month": 6, "goal": "...", "deliverable": "Draft paper ready for submission" }
    ],
    "targetVenues": ["SIGCSE", "ICER", "EDM", "ITiCSE"],
    "resources": "What data, compute, APIs, student collaborators, or infrastructure would be needed.",
    "risks": [
      { "risk": "Description of a risk", "mitigation": "How to address it" }
    ],
    "humanSubjects": false
  }
}
```

### Paper index

`research-papers/papers-index.json` contains metadata for all papers from the
local proceedings (SIGCSE TS 2026 v1/v2, ITiCSE 2025 v1/v2): title, authors,
abstract, DOI, venue, year. Through 2026-10-18 the daily routine read this index
to pick a paper not yet used, then did additional web research to enrich the
idea.

Used-paper tracking: it checked existing `ideas/*.json` files and read the
`papers[].doi` arrays to know which papers had already generated ideas.

---

## Implemented projects (`implemented.json`, repo root)

Hand-curated. The routine does **not** change this file. An idea becomes
"implemented" only when a human decides it has been built. Implemented projects
are moved out of their complexity tier into the dedicated **Implemented**
section, with optional live-URL and repo links.

Two entry shapes:

```jsonc
{
  "projects": [
    // (1) Promote an existing idea by reference:
    {
      "ref": { "date": "2026-05-12", "n": 1 },
      "url": "https://live-demo.example.com",
      "repo": "https://github.com/you/project",
      "summary": "Optional override of the card blurb.",
      "notes": "Optional extra paragraph shown in the detail modal.",
      "implementedOn": "2026-06-01"
    },
    // (2) Standalone implemented project (no matching idea):
    {
      "title": "Standalone Project",
      "summary": "Short blurb.",
      "description": "Full description.",
      "category": "Implemented",
      "complexity": "Implemented",
      "url": "https://...",
      "repo": "https://...",
      "implementedOn": "2026-06-01"
    }
  ]
}
```

Set `"placeholder": true` on an entry to mark it as a not-yet-real seed (it is
excluded from idea counts). Remove the placeholder entry once you add a real one.
