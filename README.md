# Daily Project Ideas

**Live site: https://hintwise.org/** (HintWise Studio; the ideas are on its [Ideas](https://hintwise.org/next-up.html) page)

Automated product ideas, written by a Claude Code scheduled routine. It ran
every day until 25 December 2026; from 8 January 2027 it runs once a week.

Since 26 December 2026 the format for a new idea is a concept card
(`ideas/SCHEMA.md`, schemaVersion 4): a name, a one-sentence pitch, what the
first 30 seconds are like, and the closest thing that already exists.

The ideas from late October to 25 December 2026 are business cases. The
routine gathered demand signals (instructor complaints, feature requests, proof
that people pay for similar tools, policy changes, funding solicitations, and CS
education research) and turned them into commercially viable software ideas, in
education, accessibility and compliance, small business operations, developer
and research tooling, institutional back-office work, and creative and prosumer
tools. From November on, ideas that cleared a quality gate are marked
`validated`, and the others `provisional`, with the gate conditions they miss.
Older ideas are class projects, teaching tools, side projects and research
directions.

The full routine is in `roles/finder/ROUTINE.md` in the private repository
pisan-labs/hintwise-workflow (moved there on 2026-11-18; [ROUTINE.md](ROUTINE.md) here is a
pointer). Each run appends what
it tried to `ideas/run-log.jsonl`, including every fetch that failed. Until
25 December 2026 `scripts/source_health.py` turned that log into a briefing that
the next run read before it spent a search.

## Website

Since 2026-11-08 the site is **HintWise Studio**, at **https://hintwise.org/** since
6 December 2026 (before that https://studio.hintwise.org/, which now answers 301
to the same path on hintwise.org; netlify.toml). Netlify site `hintwise`,
auto-deployed from `main`; the showcase of the apps HintWise has built. Every
page declares its hintwise.org address as canonical and carries Open Graph and Twitter card tags with `web/og-image.png`.

- **Home** (`/`): hero, the featured apps with demo videos, who it is for, how
  it works, about.
- **Apps** (`/apps/`): every built app, filtered by audience (`?for=`) and
  searched (`?q=`), and one page per app at `/apps/<slug>/`.
- **Next up** (`/next-up.html`, `browse.html`, `topics.html`): the ideas,
  grouped by who they are for, and by topic. Since 2026-12-01 `browse.html` is a
  catalog: search and filters with live counts (built, who it is for, topic by
  family, kind, size), several values per filter in the query string
  (`?for=small-business,teams&topic=accessibility`). Since 2026-12-30 it opens
  with a shelf of about 40 unbuilt ideas (`ideas/shelf.json`), each with its
  pitch and first 30 seconds; `browse.html?all=1` lists every idea, search and
  filters always look through every idea, and every older address with a query
  shows what it did. Since 2026-12-31 `/next-up.html` ends with the first six
  ideas of that shelf, for the people picked above them (the newest ideas when
  none on it is for them). Remove the file to go back to the full list, and to
  the newest ideas on `/next-up.html`.
- **Idea pages** (`/ideas/<id>/`, since 2026-12-01): one page per idea; cards
  link there, and old `?idea=<id>` links redirect there.
- **Notes** (`/notes/`): the owner's view of the ideas, behind `NOTES_PASSWORD`.

Every page has the HintWise light and dark switch in its header: `web/hw-theme.js`
and `web/hw-theme-init.js` (inlined first in each page's `<head>`) are copies of
claude-built-apps `platform/src/theme/`, kept unchanged (the smoke test pins their
hashes; claude-built-apps `scripts/theme-audit.mjs` checks the live site).
Colours are tokens in `web/styles.css`, with the dark set under
`:root[data-theme="dark"]`.

`node build.js` (zero dependencies) writes all of it to `dist/`. The app pages
come from `implemented.json` plus `studio.json` (public names, one-line blurbs,
audiences, the featured order, and apps built outside the routine);
`build-studio.js` renders them. Images live in `web/media/` and are made by
`node scripts/studio_media.js <claude-built-apps dir>` (ffmpeg, plus Playwright
for apps without a demo GIF); after it, `python3 scripts/studio_thumbs.py <slug>`
makes the small copy in `web/media/thumbs/` (Pillow) that the topic map and the
small app cards show. `node scripts/smoke_pages.js` checks the build.
See [DEPLOY.md](DEPLOY.md) for Netlify setup.

## Structure

- `ROUTINE.md` - A pointer: since 2026-11-18 the routine's procedure lives in
  pisan-labs/hintwise-workflow, `roles/finder/ROUTINE.md`, and the scheduled task's prompt
  points there. Before that, the scheduled routine cloned this repo and followed this file. Verified
  2026-11-01 against trigger `trig_01QcyJzAmLr3wVsQZwhoBkHK` ("Gather ideas"), whose
  own prompt is only: fetch main, then read ROUTINE.md and follow it exactly.
- `ideas/YYYY-MM-DD.json` - Idea files, one for each day that has ideas (older days may be `.md`; see `ideas/SCHEMA.md`)
- `ideas/topics-taxonomy.json` - The closed list of 16 idea topics (Small Business Operations and Nonprofit Operations added 2026-11-26, Tax & Compliance 2026-12-10); build.js and both topic scripts read it, so the list cannot drift
- `ideas/topic-families.json` - The topic tree's top level (since 2026-12-01): four families, each holding some of the 16 topics; only build.js reads it. A new topic goes into a family here too (build.js warns and shows it under More topics until then). build.js also gives every idea `for`, `kind`, `size` and `family` from its audience, old category and complexity, for the browse page's filters
- `ideas/topics.json` - A topic for every idea up to 2026-11-25, generated by `scripts/tag_topics.py`, and overrides written by hand for later ideas (the Tax & Compliance moves of 2026-12-10; deleting one sends that idea back to its own topic); build.js shows it, and otherwise an idea's own `topic` field. When the topic list grows, tag only the untagged ideas and copy in the moves into the new topics (ideas from 2026-11-01 carry their own topic and are moved by hand): a full `--retag` moved 91 of 601 archived ideas between old topics on 26 Nov 2026 (`ideas/SCHEMA.md`)
- `ideas/shelf.json` - The ideas `browse.html` opens with, in display order; `/next-up.html` ends with the first six (`ideas/SCHEMA.md`, "The shelf"). Edited by hand; every idea keeps its page whether it is listed or not
- `ideas/index.jsonl` - Derived index of every idea, used for deduplication (`scripts/build_index.py`)
- `IDEAS.md` - Running table of all ideas with scores, confidence, and a Rating column for feedback
- `ideas/sources.json` - Source catalog: each source's access path, the client that works, and whether it is reachable
- `ideas/run-log.jsonl` - Append-only record of what each run tried: sources, every fetch and its outcome, the candidate funnel, and why a run shipped nothing
- `ideas/source-health.md` - Generated briefing the daily routine read before spending a search (until 2026-12-25): what to avoid, what works, and where candidates die
- `scripts/validate_ideas.py` - Validates an idea file: schemaVersion 3 against the schema, the quality gate, and the provisional floor; schemaVersion 4 (concept cards) against the card rules in `ideas/SCHEMA.md`. Tests: `python3 scripts/test_validate_ideas.py`
- `scripts/log_run.py` - Appends one run record to `ideas/run-log.jsonl`
- `scripts/source_health.py` - Rebuilds `ideas/source-health.{json,md}` from the run log
- `scripts/probe_sources.py` - Re-measures every catalog source with curl; run with `--write` after the run environment changes
- `scripts/fetch_url.py` - The routine's curl fetch: takes the URL as one argument (never through a shell string), does not follow a redirect to another host, and logs every fetch to `/tmp/finder-fetches.jsonl`. Tests: `python3 scripts/test_fetch_url.py`
- `scripts/build_index.py` - Regenerates `ideas/index.jsonl`. Tests: `python3 scripts/test_build_index.py`
- `scripts/tag_topics.py` - Assigns one topic to each idea that has none of its own, via the local `claude` CLI. Tests: `python3 scripts/test_tag_topics.py`
- `scripts/smoke_pages.js` - Runs the built pages against a tiny DOM stub; the repo's one automated check
- `scripts/notify-implemented.mjs` - Daily email digest of newly implemented projects
- `build.js` - Zero-dependency build: parses `ideas/` into `dist/`. Tests for reading schemaVersion 4: `node --test scripts/build_v4.test.mjs`; for the shelf: `node --test scripts/build_shelf.test.mjs`
- `web/` - Static site source (HTML/CSS/JS), copied into `dist/` at build time
- `implemented.json` - Hand-curated list of ideas that have been built
- `research-papers/papers-index.json` - Paper metadata used by the older research-idea format
- `DEPLOY.md` - How to preview locally and deploy to Netlify
