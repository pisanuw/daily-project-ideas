# Source health

Generated 2026-12-25 from the last 45 days of `ideas/run-log.jsonl` (51 runs). Do not edit by hand: regenerate with `python3 scripts/source_health.py`.

## Do not spend searches here

| Source | Why |
|---|---|
| A7 Higher ed Reddit | no usable fetch in the window |
| A9 Direct-pay buyers | Reddit half blocked with A7; the Well-Trained Mind forum 403s; the keyed API path is dormant (no keys). |
| B3 Indie Hackers and Starter Story | indiehackers.com returns HTTP 403. |
| B4 Founder subreddits | No usable fetch in the 45-day window: both Reddit archives failed on every call on 2026-12-24 and 2026-12-25 (Arctic Shift HTTP 301 or 500, PullPush HTTP 429 or timeouts past the caller's limit). The archive path stays in paths; a run whose scripts/forum_search.py call returns usable B4 hits sets the status back to ok-curl. |
| B7 Product Hunt | producthunt.com returns HTTP 403 without an API key; the keyed API path waits for the token and for Product Hunt's written permission for commercial use. |
| C3 Procurement and RFP portals | RFP portals sit behind Cloudflare, and an RFP buyer fails the no-procurement rule anyway. |

## Reachable sources, best first

`selected` counts ideas chosen in the window that came from this source.

| Source | Yields | Status | selected | Access path |
|---|---|---|---|---|
| A16 Vendor feature-request boards | complaint | ok-curl | 68 | `curl: https://productideas.xero.com/search?query={q}` |
| A13 Discourse forums, any niche | complaint | ok | 36 | `webfetch: https://{host}/search.json?q={q}+after%3A{YYYY-MM-DD}` |
| C5 Policy and regulation trackers | mandate | ok | 22 | `webfetch: https://www.federalregister.gov/api/v1/documents.json?per_page=10&order=newest&conditions[term]={q}` |
| B11 Freelance job boards | spend | ok | 16 | `webfetch: https://www.freelancer.com/api/projects/0.1/projects/active/?query={q}&limit=20&full_description=true` |
| B12 Paid app marketplaces | spend | ok | 13 | `curl: https://apps.shopify.com/{slug}/reviews?ratings%5B%5D=1&ratings%5B%5D=2&sort_by=newest` |
| A12 Ask HN and HN comments | complaint | ok | 11 | `webfetch: https://hn.algolia.com/api/v1/search_by_date?query={q}&tags=comment&hitsPerPage=20` |
| C10 Change events: shutdowns, price rises, removed free tiers | mandate | ok | 10 | no verified path |
| A3 Open-source teaching tools | complaint | ok | 9 | `curl: https://api.github.com/search/issues?q={q}+is%3Aissue+state%3Aopen+sort%3Areactions&per_page=10` |
| A19 GitHub Discussions on popular repos | complaint | ok | 6 | `webfetch: https://github.com/{owner}/{repo}/discussions?discussions_q={q}+sort%3Adate_created` |
| A11 Accessibility practitioners | complaint | ok-curl | 5 | `webfetch: https://webaim.org/discussion/archives` |
| C8 Trade news | mandate | ok-curl | 5 | `curl: https://www.edsurge.com/news` |
| A17 Lobsters | complaint | ok | 4 | `both: https://lobste.rs/t/{tag}.json?page={N}` |
| A20 Apple App Store customer reviews | complaint | ok | 4 | `both: https://itunes.apple.com/{country}/rss/customerreviews/page={1-10}/id={trackId}/sortby=mostrecent/json` |
| A14 Plugin and add-on support forums | complaint | ok | 3 | `webfetch: https://wordpress.org/support/plugin/{slug}/` |
| B1 Teachers Pay Teachers and Etsy | spend | ok | 3 | `webfetch: https://www.teacherspayteachers.com/Browse/Search:{q}` |
| A15 No-code automation communities | complaint | ok | 2 | `webfetch: https://community.make.com/search.json?q={q}+after%3A{YYYY-MM-DD}` |
| A18 Stack Exchange sites for work, software and trades | complaint | ok-curl | 1 | `curl: https://api.stackexchange.com/2.3/search/advanced?site={site}&q={q}&order=desc&sort=creation&pagesize=20&filter=withbody` |
| A2 Other LMS and classroom forums | complaint | ok | 1 | `webfetch: https://discuss.openedx.org/latest.json` |
| A5 Educator Stack Exchanges | complaint | ok-curl | 1 | `curl: https://api.stackexchange.com/2.3/questions?site={cseducators|academia|matheducators}&order=desc&sort=creation&pagesize=20&filter=withbody` |
| A6 Edtech app and extension reviews | complaint | ok-curl | 1 | `webfetch: https://chromewebstore.google.com/detail/{slug}/{id}/reviews` |
| A8 K-12 and learner Reddit | complaint | ok-curl | 1 | `curl: https://arctic-shift.photon-reddit.com/api/posts/search?subreddit={sub}&after={YYYY-MM-DD}&limit=100` |
| B9 Freelance build requests | spend | ok-curl | 1 | `curl: https://www.freelancer.com/api/projects/0.1/projects/active/?query={q}&limit=20&full_description=true` |
| A1 LMS idea boards | complaint | ok-curl | 0 | `curl: https://community.instructure.com/en/instructure/discussion/{id}/{slug}` |
| A10 Incumbent review sites | complaint | ok | 0 | `webfetch: https://www.trustpilot.com/review/{domain}?page={N}` |
| B10 WordPress plugin market data | spend | ok | 0 | `webfetch: https://api.wordpress.org/plugins/info/1.2/?action=query_plugins&request[search]={q}&request[per_page]=10` |
| B13 Work-app and IDE marketplaces | spend | ok | 0 | `curl: https://workspace.google.com/marketplace/search/{q}` |
| B2 AppSumo | spend | ok | 0 | `webfetch: https://appsumo.com/software/{category}/` |
| B6 Verified revenue dashboards | spend | ok-curl | 0 | `curl: https://trustmrr.com/` |
| B8 Install counts for paid add-ons | spend | ok-curl | 0 | `curl: https://chromewebstore.google.com/detail/{id}` |
| C11 Federal award and grant data | mandate | ok | 0 | `webfetch: https://api.nsf.gov/services/v1/awards.json?keyword={q}&printFields=title,date,awardeeName,fundsObligatedAmt&rpp=10` |
| C2 Education and computing research | mandate | ok | 0 | `webfetch: https://api.openalex.org/works?search={q}&per-page=10&sort=publication_date%3Adesc` |
| C4 Job postings that describe manual work | mandate | ok-curl | 0 | `webfetch: https://www.higheredjobs.com/search/advanced_action.cfm?JobCat={id}` |
| C6 Accreditation and standards changes | mandate | ok-curl | 0 | no verified path |
| C9 Y Combinator requests and directory | mandate | ok | 0 | no verified path |

## Reachable sources with a failing path

These sources are not on the avoid list, because at least one of their paths works. The paths below are the ones that did not. If the failing path is the vein you came for, use the fallback or pick another source.

| Source | Status | Failing path | Outcome | Working paths left |
|---|---|---|---|---|
| A1 LMS idea boards | ok-curl | `https://community.instructure.com/t5/forums/searchpage/tab/message?q=gradebook` | http_403 (236353B) | 1 |
| A1 LMS idea boards | ok-curl | `https://moodle.atlassian.net/rest/api/2/search?jql=project%3DMDL&maxResults=3` | http_410 (218B) | 1 |
| A4 GitHub Education and Classroom discussions | unknown | `https://api.github.com/search/issues?q=repo%3Acommunity%2Fcommunity+classroom&per_page=5` | http_422 (177B (twice, first was http_422)) | 0 |
| A7 Higher ed Reddit | ok-curl | `https://www.reddit.com/r/Professors/top.json?t=month&limit=5` | http_403 (189907B) | 0 |
| A7 Higher ed Reddit | ok-curl | `https://old.reddit.com/r/Professors/top/.json?t=month&limit=5` | http_403 (189907B) | 0 |
| A8 K-12 and learner Reddit | ok-curl | `https://old.reddit.com/r/Teachers/top/.json?t=month&limit=5` | http_403 (189907B) | 0 |
| A10 Incumbent review sites | ok | `https://www.g2.com/products/gradescope/reviews` | http_403 (1881B) | 0 |
| A10 Incumbent review sites | ok | `https://www.capterra.com/p/165473/Gradescope/reviews/` | http_404 (104947B) | 0 |
| A16 Vendor feature-request boards | ok-curl | `https://forums.wildapricot.com/ (wishlist and suggestion pages)` | timeout (no status (curl exit 3) (twice, first was timeout)) | 1 |
| C2 Education and computing research | ok | `https://api.openalex.org/works?search=computing%20education&per-page=5&sort=publication_date:desc` | http_429 (827B (twice, first was http_429)) | 1 |

## Hosts, as actually observed

| Host | usable/tried | Outcomes | Last usable |
|---|---|---|---|
| www.freelancer.com | 1470/1555 | empty 82, http_404 2, ok 1470, redirect 1 | 2026-12-25 |
| api.github.com | 885/1033 | empty 64, environment 19, http_403 25, http_404 37, http_429 3, ok 885 | 2026-12-25 |
| hn.algolia.com | 919/1007 | empty 79, http_404 4, http_5xx 4, ok 919, redirect 1 | 2026-12-25 |
| community.squareup.com | 709/865 | empty 128, http_403 8, http_404 17, http_5xx 3, ok 709 | 2026-12-25 |
| apps.shopify.com | 675/782 | allowlist 1, empty 55, http_404 36, http_429 14, ok 675, redirect 1 | 2026-12-25 |
| github.com | 677/709 | allowlist 2, empty 10, environment 4, http_403 11, http_404 4, http_5xx 1, ok 677 | 2026-12-25 |
| community.shopify.com | 542/646 | empty 28, http_404 1, http_429 74, ok 542, redirect 1 | 2026-12-25 |
| productideas.xero.com | 530/561 | empty 23, http_404 3, http_5xx 3, ok 530, redirect 2 | 2026-12-24 |
| itunes.apple.com | 242/428 | empty 184, http_403 2, ok 242 | 2026-12-25 |
| squareup.com | 296/383 | empty 22, http_429 59, ok 296, redirect 6 | 2026-12-25 |
| api.stackexchange.com | 295/353 | allowlist 21, empty 35, http_404 1, ok 295, redirect 1 | 2026-12-25 |
| wordpress.org | 330/335 | empty 2, http_404 3, ok 330 | 2026-12-25 |
| developer.squareup.com | 247/276 | empty 5, http_404 21, ok 247, redirect 3 | 2026-12-25 |
| community.blackbaud.com | 163/197 | empty 27, http_403 7, ok 163 | 2026-12-19 |
| www.federalregister.gov | 134/173 | empty 11, http_429 3, ok 134, redirect 25 | 2026-12-25 |
| intfiction.org | 161/167 | empty 5, http_404 1, ok 161 | 2026-12-25 |
| community.myob.com | 133/159 | empty 21, http_403 1, http_404 1, ok 133, redirect 3 | 2026-12-24 |
| forum.manager.io | 122/142 | allowlist 1, empty 18, http_404 1, ok 122 | 2026-12-23 |
| workspace.google.com | 123/128 | empty 1, http_404 4, ok 123 | 2026-12-25 |
| talk.folksy.com | 105/111 | empty 6, ok 105 | 2026-12-20 |
| community.n8n.io | 108/109 | empty 1, ok 108 | 2026-12-18 |
| developer.apple.com | 99/107 | empty 7, http_429 1, ok 99 | 2026-12-16 |
| quickbooks.intuit.com | 94/107 | empty 6, http_404 3, http_5xx 1, ok 94, timeout 3 | 2026-12-24 |
| ideas.gohighlevel.com | 95/101 | empty 2, http_403 3, http_429 1, ok 95 | 2026-12-25 |
| apps.apple.com | 93/100 | http_404 6, http_429 1, ok 93 | 2026-12-24 |
| shopify.dev | 100/100 | ok 100 | 2026-12-25 |
| zapier.com | 79/98 | empty 2, http_404 16, http_5xx 1, ok 79 | 2026-12-25 |
| apps.xero.com | 69/94 | empty 19, http_404 6, ok 69 | 2026-12-24 |
| forum.invoiceninja.com | 89/92 | empty 3, ok 89 | 2026-12-24 |
| developer.xero.com | 40/85 | empty 43, environment 1, http_404 1, ok 40 | 2026-12-21 |
| feedback.zeffy.com | 76/81 | http_404 5, ok 76 | 2026-12-23 |
| news.ycombinator.com | 80/81 | http_429 1, ok 80 | 2026-12-25 |
| raw.githubusercontent.com | 77/81 | empty 1, http_404 3, ok 77 | 2026-12-23 |
| community.calendly.com | 74/80 | empty 4, http_404 1, ok 74, timeout 1 | 2026-12-24 |
| boulevard.uservoice.com | 77/78 | http_404 1, ok 77 | 2026-12-25 |
| community.quickfile.co.uk | 76/77 | ok 76, redirect 1 | 2026-12-24 |
| forum.snap.berkeley.edu | 75/77 | empty 2, ok 75 | 2026-12-25 |
| forum.ghost.org | 74/76 | empty 2, ok 74 | 2026-12-25 |
| workiz.canny.io | 74/76 | empty 1, http_404 1, ok 74 | 2026-12-25 |
| forum.posit.co | 71/75 | empty 4, ok 71 | 2026-12-22 |
| help.shopify.com | 75/75 | ok 75 | 2026-12-25 |
| community.make.com | 62/74 | empty 6, http_404 5, http_429 1, ok 62 | 2026-12-18 |
| itch.io | 65/74 | empty 4, http_403 4, http_429 1, ok 65 | 2026-12-23 |
| www.gov.uk | 71/73 | http_404 2, ok 71 | 2026-12-24 |
| community.shopify.dev | 71/71 | ok 71 | 2026-12-25 |
| community.thumbtack.com | 67/68 | empty 1, ok 67 | 2026-12-25 |
| forum.code.org | 63/66 | empty 3, ok 63 | 2026-12-25 |
| community.glowforge.com | 60/65 | empty 5, ok 60 | 2026-12-20 |
| docs.github.com | 61/62 | http_404 1, ok 61 | 2026-12-18 |
| highlevel.canny.io | 60/62 | empty 2, ok 60 | 2026-12-24 |
| lobste.rs | 62/62 | ok 62 | 2026-12-25 |
| forum.cursor.com | 60/61 | empty 1, ok 60 | 2026-12-25 |
| plugins.jetbrains.com | 54/59 | empty 5, ok 54 | 2026-12-23 |
| arctic-shift.photon-reddit.com | 20/53 | http_5xx 10, ok 20, redirect 13, timeout 10 | 2026-12-21 |
| developer.myob.com | 46/52 | http_403 1, http_404 5, ok 46 | 2026-12-24 |
| phorest.canny.io | 50/52 | empty 1, ok 50, redirect 1 | 2026-12-25 |
| www.peopleperhour.com | 24/52 | empty 28, ok 24 | 2026-12-24 |
| www.reddit.com | 1/51 | allowlist 18, empty 5, http_403 27, ok 1 | 2026-12-20 |
| help.workiz.com | 47/50 | empty 1, http_403 2, ok 47 | 2026-12-25 |
| www.xero.com | 49/50 | http_404 1, ok 49 | 2026-12-24 |
| www.myob.com | 45/49 | empty 4, ok 45 | 2026-12-24 |
| forum.bambulab.com | 47/48 | empty 1, ok 47 | 2026-12-20 |
| support.google.com | 43/48 | empty 1, ok 43, redirect 4 | 2026-12-23 |
| appsumo.com | 47/47 | ok 47 | 2026-12-15 |
| arxiv.org | 45/47 | empty 2, ok 45 | 2026-12-22 |
| discourse.jupyter.org | 36/47 | empty 10, ok 36, redirect 1 | 2026-12-23 |
| api.regulations.gov | 29/46 | empty 7, environment 2, http_429 8, ok 29 | 2026-12-22 |
| community.instructure.com | 35/46 | empty 11, ok 35 | 2026-12-19 |
| docs.stripe.com | 44/45 | ok 44, redirect 1 | 2026-12-25 |
| intercom.help | 37/45 | http_404 8, ok 37 | 2026-12-25 |
| community.fly.io | 42/42 | ok 42 | 2026-12-09 |
| developers.google.com | 41/41 | ok 41 | 2026-12-25 |
| groups.google.com | 41/41 | ok 41 | 2026-12-23 |
| www.irs.gov | 38/41 | empty 1, http_404 1, ok 38, redirect 1 | 2026-12-24 |
| forum.intervals.icu | 40/40 | ok 40 | 2026-12-08 |
| help.kajabi.com | 31/40 | http_404 9, ok 31 | 2026-12-22 |
| localsearchforum.com | 39/40 | http_404 1, ok 39 | 2026-12-18 |
| help.gohighlevel.com | 35/39 | http_404 2, http_429 1, ok 35, redirect 1 | 2026-12-22 |
| marketplace.gohighlevel.com | 33/39 | empty 6, ok 33 | 2026-12-22 |
| www.govinfo.gov | 39/39 | ok 39 | 2026-12-24 |
| www.teacherspayteachers.com | 38/39 | http_404 1, ok 38 | 2026-12-22 |
| www.zeffy.com | 30/39 | empty 3, http_403 6, ok 30 | 2026-12-19 |
| lemmy.world | 38/38 | ok 38 | 2026-12-25 |
| supabase.com | 37/37 | ok 37 | 2026-12-25 |
| www.browserstack.com | 35/37 | empty 1, ok 35, redirect 1 | 2026-12-19 |
| www.wix.com | 36/37 | http_404 1, ok 36 | 2026-12-25 |
| api.wordpress.org | 36/36 | ok 36 | 2026-12-25 |
| forum.makecode.com | 36/36 | ok 36 | 2026-12-25 |
| www.jotform.com | 34/36 | empty 2, ok 34 | 2026-12-23 |
| chromewebstore.google.com | 32/35 | empty 3, ok 32 | 2026-12-22 |
| community.adobe.com | 34/35 | empty 1, ok 34 | 2026-12-20 |
| marketplace.atlassian.com | 34/35 | empty 1, ok 34 | 2026-12-24 |
| zenler.canny.io | 34/34 | ok 34 | 2026-12-22 |
| community.toggl.com | 33/33 | ok 33 | 2026-12-10 |
| givebutter.canny.io | 32/32 | ok 32 | 2026-12-19 |
| trustmrr.com | 31/32 | empty 1, ok 31 | 2026-12-18 |
| docs.lovable.dev | 30/30 | ok 30 | 2026-12-17 |
| forum.bubble.io | 30/30 | ok 30 | 2026-12-25 |
| community.etsy.com | 16/29 | empty 9, http_404 4, ok 16 | 2026-12-20 |
| developer.calendly.com | 29/29 | ok 29 | 2026-11-20 |
| blackbaudk12.ideas.aha.io | 28/28 | ok 28 | 2026-12-19 |
| support.zeffy.com | 25/28 | http_404 3, ok 25 | 2026-12-01 |
| webfiles-sc1.blackbaud.com | 28/28 | ok 28 | 2026-12-19 |
| www.chiefdelphi.com | 28/28 | ok 28 | 2026-12-22 |
| www.gov.wales | 28/28 | ok 28 | 2026-11-23 |
| blog.xero.com | 26/26 | ok 26 | 2026-12-24 |
| www.capterra.com | 3/26 | http_403 23, ok 3 | 2026-11-16 |
| sellersasksellers.com | 23/23 | ok 23 | 2026-11-30 |
| support.boulevard.io | 23/23 | ok 23 | 2026-12-25 |
| support.zenler.com | 23/23 | ok 23 | 2026-12-22 |
| changelog.shopify.com | 22/22 | ok 22 | 2026-12-21 |
| discuss.frappe.io | 21/22 | empty 1, ok 21 | 2026-12-19 |
| docs.softr.io | 22/22 | ok 22 | 2026-12-23 |
| pypi.org | 10/22 | empty 11, http_404 1, ok 10 | 2026-12-16 |
| webaim.org | 18/22 | empty 4, ok 18 | 2026-12-21 |
| community.honeybook.com | 20/21 | http_403 1, ok 20 | 2026-12-24 |
| export.arxiv.org | 14/21 | empty 3, http_403 4, ok 14 | 2026-11-25 |
| forum.shopware.com | 21/21 | ok 21 | 2026-12-25 |
| forums.wildapricot.com | 20/21 | http_5xx 1, ok 20 | 2026-12-19 |
| github.blog | 12/21 | ok 12, redirect 9 | 2026-12-09 |
| transparentclassroom.uservoice.com | 21/21 | ok 21 | 2026-12-19 |
| registry.npmjs.org | 20/20 | ok 20 | 2026-12-18 |
| storyfall.com | 20/20 | ok 20 | 2026-12-02 |
| accountants.intuit.com | 17/19 | empty 1, http_404 1, ok 17 | 2026-12-24 |
| airhostsforum.com | 15/19 | allowlist 1, empty 3, ok 15 | 2026-12-18 |
| answers.netlify.com | 17/19 | empty 1, http_404 1, ok 17 | 2026-12-17 |
| buttondown.com | 18/19 | http_404 1, ok 18 | 2026-12-18 |
| developer.wordpress.org | 19/19 | ok 19 | 2026-12-24 |
| discuss.openedx.org | 19/19 | ok 19 | 2026-12-23 |
| support.withodyssey.com | 17/19 | http_404 2, ok 17 | 2026-12-01 |
| www.workiz.com | 18/19 | http_404 1, ok 18 | 2026-12-25 |
| assets.publishing.service.gov.uk | 15/18 | empty 1, http_404 2, ok 15 | 2026-12-25 |
| calendly.com | 15/18 | empty 3, ok 15 | 2026-11-25 |
| forum.notarycafe.com | 18/18 | ok 18 | 2026-12-17 |
| helpx.adobe.com | 0/18 | http_403 18 | never |
| support.taxjar.com | 14/18 | http_404 4, ok 14 | 2026-12-14 |
| www.accountingweb.co.uk | 1/18 | http_403 17, ok 1 | 2026-12-24 |
| www.mumsnet.com | 17/18 | http_403 1, ok 17 | 2026-12-19 |
| ask.gibbonedu.org | 17/17 | ok 17 | 2026-12-19 |
| docs.posit.co | 17/17 | ok 17 | 2026-12-20 |
| help.zoho.com | 7/17 | empty 10, ok 7 | 2026-12-25 |
| learn.microsoft.com | 14/17 | empty 2, http_404 1, ok 14 | 2026-12-19 |
| www.manager.io | 12/17 | empty 2, http_404 3, ok 12 | 2026-12-12 |
| www.valueaddedresource.net | 17/17 | ok 17 | 2026-12-20 |
| clickfunnels.canny.io | 14/16 | empty 2, ok 14 | 2026-12-22 |
| community.hubspot.com | 14/16 | http_403 2, ok 14 | 2026-12-24 |
| dev.to | 15/16 | http_404 1, ok 15 | 2026-12-18 |
| discuss.pixls.us | 16/16 | ok 16 | 2026-12-20 |
| forum.arduino.cc | 14/16 | empty 1, http_429 1, ok 14 | 2026-12-17 |
| ico.org.uk | 12/16 | http_403 3, http_404 1, ok 12 | 2026-12-13 |
| mri.uservoice.com | 16/16 | ok 16 | 2026-12-05 |
| sellercommunity.com | 2/16 | empty 3, ok 2, redirect 11 | 2026-12-04 |
| tutorlms.com | 15/16 | http_404 1, ok 15 | 2026-12-22 |
| www.articulatesupport.com | 16/16 | ok 16 | 2026-12-22 |
| developer.intuit.com | 1/15 | empty 14, ok 1 | 2026-11-28 |
| developers.hubspot.com | 15/15 | ok 15 | 2026-12-24 |
| www.achrnews.com | 13/15 | empty 1, http_404 1, ok 13 | 2026-12-04 |
| www.ato.gov.au | 0/15 | http_403 15 | never |
| www.deque.com | 15/15 | ok 15 | 2026-12-25 |
| www.nsw.gov.au | 15/15 | ok 15 | 2026-12-12 |
| www.pingassistant.com | 15/15 | ok 15 | 2026-12-01 |
| accessible.org | 14/14 | ok 14 | 2026-12-12 |
| afb.org | 14/14 | ok 14 | 2026-12-21 |
| blog.github.com | 14/14 | ok 14 | 2026-12-16 |
| community.zapier.com | 8/14 | empty 4, http_404 1, http_429 1, ok 8 | 2026-12-25 |
| communityhub.sage.com | 14/14 | ok 14 | 2026-11-26 |
| cursor.com | 11/14 | http_404 1, ok 11, redirect 2 | 2026-12-06 |
| joinblvd.com | 14/14 | ok 14 | 2026-12-24 |
| lists.w3.org | 13/14 | http_404 1, ok 13 | 2026-12-19 |
| safeexambrowser.org | 12/14 | empty 2, ok 12 | 2026-12-01 |
| tildes.net | 14/14 | ok 14 | 2026-12-25 |
| www.trustpilot.com | 14/14 | ok 14 | 2026-12-20 |
| zaparoo.org | 14/14 | ok 14 | 2026-12-13 |
| feedback.qbo.intuit.com | 6/13 | empty 7, ok 6 | 2026-12-24 |
| forum.godotengine.org | 12/13 | http_5xx 1, ok 12 | 2026-12-25 |
| forum.lightburnsoftware.com | 12/13 | empty 1, ok 12 | 2026-12-20 |
| pub.dev | 13/13 | ok 13 | 2026-12-11 |
| www.ada.gov | 13/13 | ok 13 | 2026-12-24 |
| www.avalara.com | 12/13 | http_404 1, ok 12 | 2026-12-18 |
| www.faire.com | 8/13 | http_403 5, ok 8 | 2026-12-13 |
| www.producthunt.com | 12/13 | http_404 1, ok 12 | 2026-12-17 |
| www.property118.com | 13/13 | ok 13 | 2026-12-24 |
| cdn.jsdelivr.net | 12/12 | ok 12 | 2026-12-24 |
| community.getjobber.com | 0/12 | http_403 12 | never |
| community.zoom.com | 7/12 | empty 5, ok 7 | 2026-11-24 |
| developer.etsy.com | 9/12 | empty 2, http_404 1, ok 9 | 2026-12-01 |
| docs.fly.io | 12/12 | ok 12 | 2026-11-18 |
| forum.inaturalist.org | 12/12 | ok 12 | 2026-12-17 |
| gumroad.com | 8/12 | empty 4, ok 8 | 2026-11-29 |
| h5p.org | 11/12 | http_5xx 1, ok 11 | 2026-12-18 |
| karbonhq.com | 12/12 | ok 12 | 2026-12-01 |
| support.wix.com | 10/12 | http_404 2, ok 10 | 2026-12-20 |
| teachngo.frill.co | 12/12 | ok 12 | 2026-12-12 |
| wooninjas.com | 11/12 | empty 1, ok 11 | 2026-12-22 |
| www.3playmedia.com | 11/12 | http_404 1, ok 11 | 2026-12-17 |
| www.ctvnews.ca | 3/12 | empty 9, ok 3 | 2026-12-20 |
| www.hhs.gov | 0/12 | http_403 12 | never |
| www.nrn.com | 9/12 | empty 3, ok 9 | 2026-12-25 |
| www.zenler.com | 12/12 | ok 12 | 2026-12-22 |
| clover.uservoice.com | 11/11 | ok 11 | 2026-12-24 |
| community.aarp.org | 10/11 | empty 1, ok 10 | 2026-12-24 |
| community.ebay.com | 9/11 | empty 1, http_404 1, ok 9 | 2026-11-30 |
| community.softr.io | 11/11 | ok 11 | 2026-12-23 |
| craftybase.com | 7/11 | ok 7, redirect 4 | 2026-12-18 |
| developer.phorest.com | 11/11 | ok 11 | 2026-12-24 |
| developer.shopware.com | 9/11 | http_404 2, ok 9 | 2026-12-25 |
| developer.workiz.com | 6/11 | empty 3, http_404 2, ok 6 | 2026-12-25 |
| digital-strategy.ec.europa.eu | 11/11 | ok 11 | 2026-12-19 |
| docs.lemonsqueezy.com | 11/11 | ok 11 | 2026-12-16 |
| docs.n8n.io | 10/11 | empty 1, ok 10 | 2026-12-16 |
| eet.gov.cz | 10/11 | http_404 1, ok 10 | 2026-12-14 |
| employmenthero.com | 11/11 | ok 11 | 2026-12-12 |
| flippa.com | 5/11 | empty 3, http_403 3, ok 5 | 2026-12-12 |
| flodesk.frill.co | 11/11 | ok 11 | 2026-12-21 |
| forum.squarespace.com | 0/11 | http_403 11 | never |
| forum.wixstudio.com | 9/11 | empty 2, ok 9 | 2026-12-25 |
| help.getjobber.com | 10/11 | http_403 1, ok 10 | 2026-12-25 |
| moodle.org | 0/11 | http_403 11 | never |
| printify.com | 11/11 | ok 11 | 2026-12-18 |
| support.quickfile.co.uk | 11/11 | ok 11 | 2026-12-24 |
| www.apideck.com | 11/11 | ok 11 | 2026-12-24 |
| www.etsy.com | 0/11 | http_403 11 | never |
| www.ftc.gov | 11/11 | ok 11 | 2026-12-18 |
| www.governmentjobs.com | 11/11 | ok 11 | 2026-12-05 |
| www.icaew.com | 9/11 | empty 2, ok 9 | 2026-12-24 |
| www.quotientapp.com | 9/11 | empty 1, http_404 1, ok 9 | 2026-12-04 |
| www.shopify.com | 11/11 | ok 11 | 2026-12-14 |
| www.ukbusinessforums.co.uk | 9/11 | empty 2, ok 9 | 2026-11-28 |
| cdtfa.ca.gov | 10/10 | ok 10 | 2026-12-18 |
| code.claude.com | 10/10 | ok 10 | 2026-12-23 |
| colorblindgames.com | 10/10 | ok 10 | 2026-12-11 |
| community.articulate.com | 0/10 | http_403 10 | never |
| community.vercel.com | 3/10 | empty 7, ok 3 | 2026-12-16 |
| dancestudio-pro.ideas.aha.io | 10/10 | ok 10 | 2026-12-19 |
| developers.thumbtack.com | 8/10 | empty 1, http_404 1, ok 8 | 2026-12-11 |
| docs.prairielearn.com | 9/10 | http_404 1, ok 9 | 2026-12-09 |
| forum.nachi.org | 10/10 | ok 10 | 2026-12-24 |
| grants.nih.gov | 9/10 | ok 9, redirect 1 | 2026-11-25 |
| help.etsy.com | 9/10 | empty 1, ok 9 | 2026-12-01 |
| kb.rockend.com | 8/10 | http_404 2, ok 8 | 2026-12-05 |
| payhip.com | 10/10 | ok 10 | 2026-12-18 |
| square.com | 1/10 | ok 1, redirect 9 | 2026-11-19 |
| support.pirateship.com | 9/10 | http_404 1, ok 9 | 2026-12-18 |
| support.stripe.com | 9/10 | empty 1, ok 9 | 2026-12-25 |
| trustpilot.com | 5/10 | empty 5, ok 5 | 2026-12-18 |
| www.canada.ca | 7/10 | http_404 3, ok 7 | 2026-12-21 |
| www.nyc.gov | 10/10 | ok 10 | 2026-12-12 |
| www.w3.org | 10/10 | ok 10 | 2026-12-22 |
| alternativeto.net | 8/9 | http_403 1, ok 8 | 2026-12-25 |
| api.pullpush.io | 1/9 | empty 2, http_429 6, ok 1 | 2026-12-25 |
| apps.make.com | 9/9 | ok 9 | 2026-12-24 |
| assistant.posit.co | 9/9 | ok 9 | 2026-12-20 |
| community.d2l.com | 7/9 | empty 2, ok 7 | 2026-12-02 |
| community.givebutter.com | 9/9 | ok 9 | 2026-12-16 |
| community.zeffy.com | 9/9 | ok 9 | 2026-12-01 |
| cseducators.stackexchange.com | 5/9 | allowlist 2, http_403 2, ok 5 | 2026-12-01 |
| developers.printify.com | 9/9 | ok 9 | 2026-11-29 |
| forum.audiogames.net | 0/9 | http_403 9 | never |
| kahoot.com | 8/9 | ok 8, redirect 1 | 2026-12-22 |
| logic-puzzles-online.com | 9/9 | ok 9 | 2026-12-18 |
| play.google.com | 4/9 | empty 5, ok 4 | 2026-12-22 |
| posit.co | 8/9 | http_404 1, ok 8 | 2026-12-20 |
| ppc.land | 9/9 | ok 9 | 2026-12-25 |
| rarepike.com | 8/9 | empty 1, ok 8 | 2026-12-18 |
| reddotblog.com | 9/9 | ok 9 | 2026-12-18 |
| sigcse.org | 9/9 | ok 9 | 2026-12-17 |
| submit.shutterstock.com | 7/9 | empty 1, http_404 1, ok 7 | 2026-12-13 |
| support.phorest.com | 9/9 | ok 9 | 2026-12-24 |
| techcommunity.microsoft.com | 9/9 | ok 9 | 2026-12-17 |
| unpkg.com | 9/9 | ok 9 | 2026-12-25 |
| uwaterloo.ca | 8/9 | http_404 1, ok 8 | 2026-11-25 |
| www.adobe.com | 7/9 | http_404 2, ok 7 | 2026-12-19 |
| www.articulate.com | 9/9 | ok 9 | 2026-12-15 |
| www.bookeo.com | 9/9 | ok 9 | 2026-11-28 |
| www.equigrant.com | 9/9 | ok 9 | 2026-12-19 |
| www.getapp.com | 1/9 | http_403 8, ok 1 | 2026-12-22 |
| www.github.com | 9/9 | ok 9 | 2026-12-23 |
| www.higheredjobs.com | 0/9 | empty 9 | never |
| www.law.cornell.edu | 9/9 | ok 9 | 2026-12-25 |
| www.tes.com | 9/9 | ok 9 | 2026-12-24 |
| acuityscheduling.com | 8/8 | ok 8 | 2026-12-20 |
| ahaslides.com | 7/8 | empty 1, ok 7 | 2026-12-22 |
| cartmango.com | 8/8 | ok 8 | 2026-12-20 |
| community.atlassian.com | 8/8 | ok 8 | 2026-12-16 |
| community.slido.com | 6/8 | empty 2, ok 6 | 2026-12-22 |
| developers.joinblvd.com | 3/8 | empty 5, ok 3 | 2026-12-18 |
| discourse.processing.org | 7/8 | empty 1, ok 7 | 2026-12-25 |
| docs.givebutter.com | 6/8 | http_404 2, ok 6 | 2026-12-16 |
| help.employmenthero.com | 0/8 | http_403 8 | never |
| help.givebutter.com | 8/8 | ok 8 | 2026-12-16 |
| help.systeme.io | 7/8 | empty 1, ok 7 | 2026-12-08 |
| help.vimeo.com | 8/8 | ok 8 | 2026-12-15 |
| myspeedpuzzling.com | 5/8 | http_403 3, ok 5 | 2026-12-18 |
| pdfa.org | 0/8 | http_403 8 | never |
| pricingsaas.com | 8/8 | ok 8 | 2026-12-25 |
| tax.colorado.gov | 8/8 | ok 8 | 2026-12-18 |
| teachworks.featureupvote.com | 0/8 | http_403 8 | never |
| vercel.com | 8/8 | ok 8 | 2026-12-17 |
| www.atomm.com | 8/8 | ok 8 | 2026-12-06 |
| www.chartrequest.com | 7/8 | http_404 1, ok 7 | 2026-11-28 |
| www.cs.cmu.edu | 8/8 | ok 8 | 2026-12-16 |
| www.education.gov.au | 0/8 | http_5xx 8 | never |
| www.fairwork.gov.au | 0/8 | empty 2, http_5xx 4, timeout 2 | never |
| www.legislation.gov.uk | 6/8 | empty 2, ok 6 | 2026-12-14 |
| www.prairielearn.com | 8/8 | ok 8 | 2026-12-01 |
| www.tax990.com | 7/8 | http_404 1, ok 7 | 2026-12-05 |
| accessibilityinsights.io | 7/7 | ok 7 | 2026-12-19 |
| api.npmjs.org | 7/7 | ok 7 | 2026-12-16 |
| apify.com | 4/7 | empty 1, http_404 2, ok 4 | 2026-12-23 |
| applevis.com | 0/7 | http_403 7 | never |
| assistivlabs.com | 7/7 | ok 7 | 2026-12-04 |
| central.xero.com | 0/7 | empty 7 | never |
| code.visualstudio.com | 7/7 | ok 7 | 2026-12-22 |
| community.letsencrypt.org | 7/7 | ok 7 | 2026-12-09 |
| community.monzo.com | 6/7 | empty 1, ok 6 | 2026-12-24 |
| community.open-emr.org | 7/7 | ok 7 | 2026-12-25 |
| customkrillion.com | 6/7 | empty 1, ok 6 | 2026-12-21 |
| developer.mozilla.org | 7/7 | ok 7 | 2026-12-20 |
| developers.acuityscheduling.com | 7/7 | ok 7 | 2026-12-20 |
| discourse.webflow.com | 0/7 | empty 1, redirect 6 | never |
| docs.masteriyo.com | 7/7 | ok 7 | 2026-12-22 |
| docs.teachable.com | 7/7 | ok 7 | 2026-12-20 |
| easyaftercare.greenrope.com | 7/7 | ok 7 | 2026-12-18 |
| elearning.adobe.com | 5/7 | empty 1, http_403 1, ok 5 | 2026-12-08 |
| feedback.zenmaid.com | 7/7 | ok 7 | 2026-12-25 |
| fly.io | 5/7 | ok 5, redirect 2 | 2026-11-18 |
| ghost.org | 7/7 | ok 7 | 2026-12-13 |
| help.klaviyo.com | 7/7 | ok 7 | 2026-12-18 |
| localgiving.org | 7/7 | ok 7 | 2026-11-28 |
| makeitfable.com | 5/7 | empty 2, ok 5 | 2026-12-10 |
| pac.pdf-accessibility.org | 7/7 | ok 7 | 2026-12-19 |
| practiceq.canny.io | 0/7 | http_404 7 | never |
| privacy.a4l.org | 5/7 | empty 1, http_404 1, ok 5 | 2026-12-22 |
| puzzling.stackexchange.com | 2/7 | allowlist 5, ok 2 | 2026-12-22 |
| quarto.org | 5/7 | ok 5, redirect 2 | 2026-12-22 |
| sites.google.com | 7/7 | ok 7 | 2026-12-20 |
| support.teachable.com | 5/7 | http_404 2, ok 5 | 2026-12-20 |
| support.toasttab.com | 7/7 | ok 7 | 2026-12-25 |
| theranest.uservoice.com | 0/7 | http_404 7 | never |
| thesector.com.au | 4/7 | empty 3, ok 4 | 2026-12-12 |
| uptimerobot.com | 7/7 | ok 7 | 2026-12-16 |
| www.acas.org.uk | 7/7 | ok 7 | 2026-12-01 |
| www.blackbaud.com | 4/7 | ok 4, redirect 3 | 2026-12-19 |
| www.classmarker.com | 6/7 | empty 1, ok 6 | 2026-12-22 |
| www.flexiquiz.com | 7/7 | ok 7 | 2026-12-22 |
| www.freightwaves.com | 7/7 | ok 7 | 2026-12-21 |
| www.grants.nih.gov | 6/7 | http_404 1, ok 6 | 2026-11-25 |
| www.joinblvd.com | 6/7 | ok 6, redirect 1 | 2026-12-25 |
| www.myreins.com | 7/7 | ok 7 | 2026-12-19 |
| www.phorest.com | 7/7 | ok 7 | 2026-12-24 |
| www.photosymbols.com | 7/7 | ok 7 | 2026-12-14 |
| www.quickfile.co.uk | 7/7 | ok 7 | 2026-12-24 |
| www.upwork.com | 0/7 | http_403 7 | never |
| www.vagaro.com | 7/7 | ok 7 | 2026-12-12 |
| www.wordfence.com | 0/7 | empty 7 | never |
| www.wrkr.com.au | 7/7 | ok 7 | 2026-12-10 |
| www.wsib.ca | 6/7 | empty 1, ok 6 | 2026-11-24 |
| academia.stackexchange.com | 3/6 | allowlist 2, http_403 1, ok 3 | 2026-11-25 |
| advocacy.sba.gov | 0/6 | http_403 6 | never |
| apcentral.collegeboard.org | 6/6 | ok 6 | 2026-12-02 |
| apis.io | 4/6 | http_404 2, ok 4 | 2026-12-20 |
| arstechnica.com | 3/6 | allowlist 3, ok 3 | 2026-12-18 |
| artfairinsiders.com | 6/6 | ok 6 | 2026-12-18 |
| blog.bambulab.com | 6/6 | ok 6 | 2026-12-06 |
| boardgamegeek.com | 0/6 | http_403 6 | never |
| community.mainwp.com | 6/6 | ok 6 | 2026-11-25 |
| community.openfoodnetwork.org | 5/6 | empty 1, ok 5 | 2026-12-12 |
| community.servicem8.com | 6/6 | ok 6 | 2026-12-24 |
| content.govdelivery.com | 6/6 | ok 6 | 2026-12-24 |
| docs.moodle.org | 4/6 | http_5xx 2, ok 4 | 2026-12-08 |
| docs.netlify.com | 6/6 | ok 6 | 2026-12-06 |
| docs.themeum.com | 0/6 | allowlist 1, environment 2, http_5xx 1, timeout 2 | never |
| eqvista.com | 6/6 | ok 6 | 2026-12-19 |
| etsy.com | 1/6 | http_403 5, ok 1 | 2026-11-29 |
| formswrite.com | 6/6 | ok 6 | 2026-12-15 |
| forum.freecodecamp.org | 4/6 | empty 1, ok 4, redirect 1 | 2026-12-17 |
| forum.typst.app | 6/6 | ok 6 | 2026-12-20 |
| forums.ankiweb.net | 6/6 | ok 6 | 2026-12-17 |
| givebutter.com | 6/6 | ok 6 | 2026-12-16 |
| gov.wales | 6/6 | ok 6 | 2026-11-23 |
| help.classbank.com | 6/6 | ok 6 | 2026-12-22 |
| help.codehs.com | 5/6 | ok 5, redirect 1 | 2026-12-22 |
| hopscotchsupport.zendesk.com | 0/6 | http_403 6 | never |
| instarenewal.com | 6/6 | ok 6 | 2026-12-16 |
| knowledge.workspace.google.com | 6/6 | ok 6 | 2026-12-18 |
| makerworld.com | 0/6 | http_403 6 | never |
| marketplace.stripe.com | 2/6 | empty 4, ok 2 | 2026-11-22 |
| mentimeter.canny.io | 6/6 | ok 6 | 2026-12-22 |
| moodle.atlassian.net | 5/6 | http_404 1, ok 5 | 2026-12-22 |
| myob.lithium.com | 0/6 | http_403 6 | never |
| outpost.pub | 6/6 | ok 6 | 2026-12-13 |
| paidleave.maryland.gov | 6/6 | ok 6 | 2026-12-17 |
| petapixel.com | 2/6 | http_403 4, ok 2 | 2026-11-24 |
| polar.sh | 4/6 | http_404 2, ok 4 | 2026-12-01 |
| pricebook.vet | 6/6 | ok 6 | 2026-12-11 |
| puzzlehub.com | 4/6 | empty 2, ok 4 | 2026-12-18 |
| qcsalon.net | 3/6 | http_403 2, ok 3, timeout 1 | 2026-12-18 |
| recon.systemoverload.org | 4/6 | empty 2, ok 4 | 2026-12-15 |
| render.com | 6/6 | ok 6 | 2026-12-21 |
| stacker.com | 6/6 | ok 6 | 2026-12-04 |
| stocksmith.io | 6/6 | ok 6 | 2026-11-29 |
| store.shopware.com | 4/6 | http_404 2, ok 4 | 2026-12-25 |
| support.thinkific.com | 2/6 | http_403 4, ok 2 | 2026-12-01 |
| talonvoice.com | 5/6 | ok 5, redirect 1 | 2026-12-11 |
| tithely.canny.io | 0/6 | http_404 6 | never |
| vimeo.com | 4/6 | empty 2, ok 4 | 2026-12-15 |
| woocommerce.com | 6/6 | ok 6 | 2026-12-25 |
| www.accessibilitychecker.org | 6/6 | ok 6 | 2026-12-06 |
| www.aph.org | 4/6 | http_404 2, ok 4 | 2026-12-23 |
| www.applevis.com | 0/6 | http_403 6 | never |
| www.audioeye.com | 6/6 | ok 6 | 2026-12-04 |
| www.ce-go.com | 6/6 | ok 6 | 2026-11-24 |
| www.dpreview.com | 1/6 | http_404 5, ok 1 | 2026-12-20 |
| www.edsurge.com | 5/6 | empty 1, ok 5 | 2026-12-15 |
| www.fresha.com | 6/6 | ok 6 | 2026-12-20 |
| www.getjobber.com | 6/6 | ok 6 | 2026-12-17 |
| www.gohighlevel.com | 6/6 | ok 6 | 2026-12-17 |
| www.instructure.com | 6/6 | ok 6 | 2026-12-01 |
| www.jdsupra.com | 2/6 | empty 3, http_404 1, ok 2 | 2026-12-04 |
| www.kelleydrye.com | 6/6 | ok 6 | 2026-12-18 |
| www.landlordstudio.com | 6/6 | ok 6 | 2026-12-24 |
| www.lemonsqueezy.com | 6/6 | ok 6 | 2026-12-16 |
| www.lookupstrata.com.au | 6/6 | ok 6 | 2026-12-05 |
| www.myflfamilies.com | 3/6 | empty 2, http_404 1, ok 3 | 2026-12-15 |
| www.nysenate.gov | 6/6 | ok 6 | 2026-12-04 |
| www.plinth.org.uk | 6/6 | ok 6 | 2026-11-28 |
| www.restaurantbusinessonline.com | 4/6 | empty 1, http_403 1, ok 4 | 2026-12-25 |
| www.seroundtable.com | 6/6 | ok 6 | 2026-12-04 |
| www.signupgenius.com | 4/6 | empty 2, ok 4 | 2026-11-25 |
| www.simplepractice.com | 6/6 | ok 6 | 2026-12-25 |
| www.thinkific.com | 6/6 | ok 6 | 2026-12-15 |
| www.thumbtack.com | 6/6 | ok 6 | 2026-12-11 |
| www.toriihq.com | 6/6 | ok 6 | 2026-12-17 |
| www.uscis.gov | 4/6 | http_404 2, ok 4 | 2026-12-14 |
| www.worksafe.vic.gov.au | 6/6 | ok 6 | 2026-12-21 |
| addonstore.nvaccess.org | 5/5 | ok 5 | 2026-12-10 |
| answers.atlassian.syr.edu | 0/5 | empty 4, http_404 1 | never |
| api-beta.quickfile.co.uk | 5/5 | ok 5 | 2026-12-24 |
| api.flutter.dev | 5/5 | ok 5 | 2026-12-11 |
| api.nsf.gov | 5/5 | ok 5 | 2026-11-25 |
| apibreaks.com | 5/5 | ok 5 | 2026-11-18 |
| barberly.com | 5/5 | ok 5 | 2026-12-12 |
| birdeye.com | 5/5 | ok 5 | 2026-12-23 |
| booqable.com | 4/5 | http_404 1, ok 4 | 2026-12-01 |
| business.gov.au | 4/5 | http_404 1, ok 4 | 2026-12-25 |
| certifier.io | 5/5 | ok 5 | 2026-12-08 |
| certpilot.app | 4/5 | http_404 1, ok 4 | 2026-12-16 |
| community.toasttab.com | 0/5 | http_403 5 | never |
| community.withairbnb.com | 0/5 | redirect 5 | never |
| compute-it.toxicode.fr | 2/5 | empty 2, http_404 1, ok 2 | 2026-12-24 |
| ctec.org | 4/5 | empty 1, ok 4 | 2026-12-15 |
| deduktus.com | 5/5 | ok 5 | 2026-12-18 |
| despatch.blog.gov.uk | 5/5 | ok 5 | 2026-11-17 |
| developer.getjobber.com | 0/5 | http_403 5 | never |
| developers.kajabi.com | 4/5 | http_404 1, ok 4 | 2026-12-01 |
| developers.karbonhq.com | 5/5 | ok 5 | 2026-12-01 |
| developers.openai.com | 5/5 | ok 5 | 2026-12-24 |
| dext.com | 4/5 | http_404 1, ok 4 | 2026-12-18 |
| discuss.huggingface.co | 5/5 | ok 5 | 2026-12-16 |
| docs.coderabbit.ai | 5/5 | ok 5 | 2026-12-09 |
| docs.deque.com | 4/5 | http_404 1, ok 4 | 2026-12-11 |
| docs.flutter.dev | 5/5 | ok 5 | 2026-12-11 |
| docs.gitlab.com | 5/5 | ok 5 | 2026-12-16 |
| docs.gocardless.com | 5/5 | ok 5 | 2026-12-25 |
| docs.mathjax.org | 5/5 | ok 5 | 2026-12-15 |
| download.nvaccess.org | 5/5 | ok 5 | 2026-12-10 |
| downloads.wordpress.org | 5/5 | ok 5 | 2026-11-18 |
| educationfreedom.texas.gov | 5/5 | ok 5 | 2026-12-01 |
| engineering.toggl.com | 5/5 | ok 5 | 2026-11-19 |
| eur-lex.europa.eu | 0/5 | empty 5 | never |
| everybody.codes | 2/5 | empty 3, ok 2 | 2026-12-01 |
| forum.acuityscheduling.com | 0/5 | http_403 5 | never |
| forum.omeka.org | 5/5 | ok 5 | 2026-11-28 |
| forum.webflow.com | 0/5 | empty 1, redirect 4 | never |
| forums.whirlpool.net.au | 0/5 | http_403 5 | never |
| foscos.fssai.gov.in | 0/5 | empty 5 | never |
| fpf.org | 3/5 | empty 2, ok 3 | 2026-12-09 |
| get.nicejob.com | 4/5 | http_404 1, ok 4 | 2026-12-18 |
| glossgenius.com | 5/5 | ok 5 | 2026-12-20 |
| gotenberg.dev | 4/5 | http_404 1, ok 4 | 2026-12-24 |
| grantsights.com | 5/5 | ok 5 | 2026-11-28 |
| h5p.com | 5/5 | ok 5 | 2026-12-15 |
| hackceleration.com | 5/5 | ok 5 | 2026-12-01 |
| help.artworkarchive.com | 5/5 | ok 5 | 2026-12-18 |
| help.portal.io | 5/5 | ok 5 | 2026-12-04 |
| help.trackitforward.com | 5/5 | ok 5 | 2026-11-24 |
| help.wayground.com | 2/5 | http_403 1, http_404 2, ok 2 | 2026-12-22 |
| innovations.xero.com | 2/5 | empty 3, ok 2 | 2026-11-20 |
| invoiceninja.com | 5/5 | ok 5 | 2026-11-19 |
| kb.wisc.edu | 5/5 | ok 5 | 2026-12-17 |
| keyt.com | 5/5 | ok 5 | 2026-12-20 |
| lcwlegal.com | 5/5 | ok 5 | 2026-12-19 |
| letx.app | 5/5 | ok 5 | 2026-12-01 |
| ministrysafe.com | 0/5 | http_403 5 | never |
| mydataxport.com | 4/5 | empty 1, ok 4 | 2026-12-19 |
| nsw.gov.au | 5/5 | ok 5 | 2026-12-12 |
| nventory.io | 5/5 | ok 5 | 2026-12-18 |
| open-vsx.org | 5/5 | ok 5 | 2026-12-18 |
| par.nsf.gov | 4/5 | environment 1, ok 4 | 2026-12-01 |
| passportage.com | 3/5 | empty 2, ok 3 | 2026-12-04 |
| pipedream.com | 4/5 | http_404 1, ok 4 | 2026-12-20 |
| polypane.app | 4/5 | empty 1, ok 4 | 2026-12-19 |
| pressprimer.com | 4/5 | empty 1, ok 4 | 2026-12-22 |
| public-inspection.federalregister.gov | 5/5 | ok 5 | 2026-12-21 |
| ramp.com | 5/5 | ok 5 | 2026-11-29 |
| reddit.com | 0/5 | allowlist 5 | never |
| roadmap.systeme.io | 4/5 | empty 1, ok 4 | 2026-12-08 |
| simplyk.canny.io | 5/5 | ok 5 | 2026-12-19 |
| socket.dev | 0/5 | http_403 5 | never |
| sourceforge.net | 4/5 | http_403 1, ok 4 | 2026-12-18 |
| standardcompute.com | 5/5 | ok 5 | 2026-12-01 |
| store.steampowered.com | 5/5 | ok 5 | 2026-12-23 |
| summitshield.io | 5/5 | ok 5 | 2026-12-20 |
| sunpeak.ai | 5/5 | ok 5 | 2026-12-24 |
| support.atlassian.com | 5/5 | ok 5 | 2026-12-17 |
| support.gusto.com | 3/5 | http_403 2, ok 3 | 2026-12-21 |
| support.microsoft.com | 5/5 | ok 5 | 2026-12-14 |
| support.tax990.com | 1/5 | empty 2, ok 1, redirect 2 | 2026-12-05 |
| taxcloud.com | 5/5 | ok 5 | 2026-11-23 |
| tex.stackexchange.com | 3/5 | allowlist 1, http_403 1, ok 3 | 2026-12-17 |
| thelatexlab.com | 5/5 | ok 5 | 2026-12-01 |
| toggl.com | 5/5 | ok 5 | 2026-11-19 |
| trykintsugi.com | 5/5 | ok 5 | 2026-11-23 |
| turbocheck.com | 5/5 | ok 5 | 2026-12-19 |
| twinery.org | 4/5 | http_404 1, ok 4 | 2026-12-10 |
| worldjigsawpuzzle.org | 5/5 | ok 5 | 2026-12-18 |
| www.360giving.org | 1/5 | http_404 4, ok 1 | 2026-11-28 |
| www.aapc.com | 5/5 | ok 5 | 2026-11-28 |
| www.airbnb.com | 5/5 | ok 5 | 2026-11-23 |
| www.alura.io | 5/5 | ok 5 | 2026-12-20 |
| www.bgdf.com | 5/5 | ok 5 | 2026-12-24 |
| www.breathehr.com | 4/5 | http_404 1, ok 4 | 2026-11-21 |
| www.canva.com | 0/5 | http_403 5 | never |
| www.cbp.gov | 5/5 | ok 5 | 2026-12-07 |
| www.change.org | 5/5 | ok 5 | 2026-12-24 |
| www.claconnect.com | 5/5 | ok 5 | 2026-12-05 |
| www.claytonutz.com | 5/5 | ok 5 | 2026-12-25 |
| www.consentmo.com | 5/5 | ok 5 | 2026-12-21 |
| www.ecfr.gov | 2/5 | ok 2, redirect 3 | 2026-11-24 |
| www.ecommercebytes.com | 2/5 | empty 3, ok 2 | 2026-12-20 |
| www.edutopia.org | 3/5 | empty 2, ok 3 | 2026-12-18 |
| www.fakturoid.cz | 5/5 | ok 5 | 2026-12-14 |
| www.goosechase.com | 5/5 | ok 5 | 2026-12-17 |
| www.inventora.com | 4/5 | http_404 1, ok 4 | 2026-11-22 |
| www.keragon.com | 5/5 | ok 5 | 2026-12-18 |
| www.learningrevolution.net | 5/5 | ok 5 | 2026-12-20 |
| www.modernretail.co | 5/5 | ok 5 | 2026-12-24 |
| www.mymusicstaff.com | 5/5 | ok 5 | 2026-11-24 |
| www.nrla.org.uk | 5/5 | ok 5 | 2026-12-24 |
| www.pa.gov | 4/5 | http_404 1, ok 4 | 2026-12-12 |
| www.paidmembershipspro.com | 5/5 | ok 5 | 2026-12-01 |
| www.paidnice.com | 5/5 | ok 5 | 2026-12-10 |
| www.rosterelf.com | 4/5 | http_404 1, ok 4 | 2026-11-17 |
| www.sebi.gov.in | 5/5 | ok 5 | 2026-12-07 |
| www.simprogroup.com | 0/5 | http_403 5 | never |
| www.squarespace.com | 4/5 | ok 4, redirect 1 | 2026-12-24 |
| www.taxcalc.com | 5/5 | ok 5 | 2026-11-26 |
| www.televerify.org | 5/5 | ok 5 | 2026-12-05 |
| www.testmuai.com | 5/5 | ok 5 | 2026-12-18 |
| www.thomsonreuters.com | 5/5 | ok 5 | 2026-12-10 |
| www.tutorbird.com | 5/5 | ok 5 | 2026-12-01 |
| www.twilio.com | 5/5 | ok 5 | 2026-12-18 |
| www.usecarly.com | 3/5 | http_429 2, ok 3 | 2026-12-01 |
| www.vetstoria.com | 5/5 | ok 5 | 2026-12-11 |
| www.xictron.com | 5/5 | ok 5 | 2026-12-25 |
| xero.com | 5/5 | ok 5 | 2026-12-19 |
| zeffy.hc.ferndesk.com | 1/5 | ok 1, redirect 4 | 2026-12-01 |
| access.articulate.com | 0/4 | redirect 4 | never |
| accessibe.com | 4/4 | ok 4 | 2026-12-04 |
| accessibility.huit.harvard.edu | 0/4 | http_403 4 | never |
| addons.nvda-project.org | 0/4 | redirect 4 | never |
| alicekeeler.com | 4/4 | ok 4 | 2026-12-18 |
| api.openalex.org | 1/4 | http_429 3, ok 1 | 2026-11-25 |
| appconnect.labs.ringcentral.com | 4/4 | ok 4 | 2026-12-01 |
| approvalmax.com | 4/4 | ok 4 | 2026-12-10 |
| artplacer.com | 4/4 | ok 4 | 2026-12-18 |
| artworkarchive.com | 0/4 | http_403 4 | never |
| astalty.com.au | 4/4 | ok 4 | 2026-11-21 |
| blackbaud.com | 4/4 | ok 4 | 2026-12-19 |
| blog.insightfulaccountant.com | 4/4 | ok 4 | 2026-11-19 |
| blog.usablenet.com | 4/4 | ok 4 | 2026-11-29 |
| bugzilla.mozilla.org | 4/4 | ok 4 | 2026-12-19 |
| cleanupowl.com | 3/4 | http_404 1, ok 3 | 2026-11-26 |
| clockify.me | 4/4 | ok 4 | 2026-11-19 |
| cloudbridal.com | 4/4 | ok 4 | 2026-12-04 |
| cloutly.com | 4/4 | ok 4 | 2026-12-23 |
| codedamn.com | 4/4 | ok 4 | 2026-12-23 |
| community.airtable.com | 4/4 | ok 4 | 2026-12-23 |
| community.appinventor.mit.edu | 4/4 | ok 4 | 2026-12-02 |
| community.cloudflare.com | 0/4 | http_403 4 | never |
| community.glideapps.com | 3/4 | empty 1, ok 3 | 2026-11-28 |
| community.openai.com | 4/4 | ok 4 | 2026-12-24 |
| community.spiceworks.com | 2/4 | empty 2, ok 2 | 2026-11-11 |
| cowboystatedaily.com | 4/4 | ok 4 | 2026-12-01 |
| cs.brown.edu | 4/4 | ok 4 | 2026-12-23 |
| developer.service.hmrc.gov.uk | 4/4 | ok 4 | 2026-11-26 |
| devforum.zoom.us | 4/4 | ok 4 | 2026-11-10 |
| devops-actions.github.io | 0/4 | http_404 4 | never |
| dext.uservoice.com | 4/4 | ok 4 | 2026-12-24 |
| digitalinspiration.com | 4/4 | ok 4 | 2026-12-01 |
| discuss.google.dev | 4/4 | ok 4 | 2026-11-29 |
| discussions.unity.com | 4/4 | ok 4 | 2026-11-30 |
| docs.ghost.org | 4/4 | ok 4 | 2026-12-13 |
| docs.google.com | 3/4 | ok 3, redirect 1 | 2026-12-24 |
| docs.nexcess.com | 4/4 | ok 4 | 2026-12-22 |
| docs.vagaro.com | 3/4 | http_404 1, ok 3 | 2026-12-04 |
| documentation.outpost.pub | 4/4 | ok 4 | 2026-12-13 |
| dwfgroup.com | 4/4 | ok 4 | 2026-12-25 |
| ec.europa.eu | 4/4 | ok 4 | 2026-12-10 |
| education.apple.com | 4/4 | ok 4 | 2026-12-24 |
| elearningindustry.com | 3/4 | ok 3, redirect 1 | 2026-12-15 |
| expenseplus.co.uk | 4/4 | ok 4 | 2026-11-21 |
| federalregister.gov | 4/4 | ok 4 | 2026-12-12 |
| feedback.kajabi.com | 0/4 | empty 4 | never |
| feedback.render.com | 2/4 | empty 2, ok 2 | 2026-11-25 |
| files.a4l.org | 4/4 | ok 4 | 2026-12-22 |
| forum.gdevelop.io | 4/4 | ok 4 | 2026-12-18 |
| forum.obsidian.md | 4/4 | ok 4 | 2026-12-15 |
| getjobber.com | 4/4 | ok 4 | 2026-12-25 |
| grad.tamu.edu | 0/4 | http_404 4 | never |
| grantnav.threesixtygiving.org | 4/4 | ok 4 | 2026-11-28 |
| heartbeat.featurebase.app | 4/4 | ok 4 | 2026-12-15 |
| help.acuityscheduling.com | 0/4 | http_403 4 | never |
| help.dext.com | 3/4 | http_404 1, ok 3 | 2026-12-18 |
| help.flodesk.com | 4/4 | ok 4 | 2026-12-20 |
| help.getharvest.com | 4/4 | ok 4 | 2026-11-18 |
| help.giftup.com | 4/4 | ok 4 | 2026-12-20 |
| help.housecallpro.com | 4/4 | ok 4 | 2026-12-25 |
| help.openfiskal.com | 4/4 | ok 4 | 2026-12-14 |
| help.printify.com | 0/4 | http_403 4 | never |
| help.servicetitan.com | 4/4 | ok 4 | 2026-12-18 |
| help.sparkloop.app | 4/4 | ok 4 | 2026-12-21 |
| help.thumbtack.com | 1/4 | empty 3, ok 1 | 2026-12-11 |
| helpcenter.boomlearning.com | 4/4 | ok 4 | 2026-12-03 |
| iclasspro.com | 4/4 | ok 4 | 2026-11-24 |
| idealab.foundant.com | 1/4 | http_404 3, ok 1 | 2026-11-24 |
| isn.canny.io | 4/4 | ok 4 | 2026-12-10 |
| itbrief.com.au | 4/4 | ok 4 | 2026-12-05 |
| jotform.com | 1/4 | empty 3, ok 1 | 2026-12-23 |
| katv.com | 4/4 | ok 4 | 2026-12-01 |
| kb.drakesoftware.com | 3/4 | empty 1, ok 3 | 2026-12-17 |
| krillion.me | 4/4 | ok 4 | 2026-12-21 |
| landline.media | 4/4 | ok 4 | 2026-12-21 |
| le.utah.gov | 4/4 | ok 4 | 2026-12-04 |
| livid.com | 3/4 | http_404 1, ok 3 | 2026-11-24 |
| localmarket.us | 1/4 | empty 3, ok 1 | 2026-12-20 |
| mainwp.com | 4/4 | ok 4 | 2026-12-16 |
| marketplace.visualstudio.com | 1/4 | empty 2, http_404 1, ok 1 | 2026-12-02 |
| matheducators.stackexchange.com | 2/4 | allowlist 2, ok 2 | 2026-12-08 |
| militaryphs.org | 4/4 | ok 4 | 2026-11-24 |
| mljar.com | 4/4 | ok 4 | 2026-12-20 |
| moneyminder.com | 4/4 | ok 4 | 2026-11-24 |
| my.ptg.org | 4/4 | ok 4 | 2026-12-24 |
| mykidreports.com | 4/4 | ok 4 | 2026-12-05 |
| myob.com | 4/4 | ok 4 | 2026-12-24 |
| n8n.io | 4/4 | ok 4 | 2026-11-20 |
| nachi.org | 3/4 | http_5xx 1, ok 3 | 2026-12-24 |
| oasesonline.com | 3/4 | http_404 1, ok 3 | 2026-12-22 |
| odatalink.com | 4/4 | ok 4 | 2026-12-24 |
| pensions.gov.scot | 4/4 | ok 4 | 2026-12-12 |
| phorest.com | 3/4 | http_403 1, ok 3 | 2026-12-24 |
| playwright.dev | 4/4 | ok 4 | 2026-12-24 |
| positron.posit.co | 4/4 | ok 4 | 2026-12-20 |
| poweredbyrkd.com | 0/4 | environment 3, timeout 1 | never |
| public.viperscout.com | 2/4 | empty 2, ok 2 | 2026-12-15 |
| punchpass.com | 4/4 | ok 4 | 2026-12-01 |
| recruiting.paylocity.com | 0/4 | empty 4 | never |
| releasebot.io | 4/4 | ok 4 | 2026-12-24 |
| runestone.academy | 0/4 | http_403 4 | never |
| snap.berkeley.edu | 4/4 | ok 4 | 2026-12-12 |
| spectrumlocalnews.com | 4/4 | ok 4 | 2026-12-25 |
| spiromedia.featurebase.app | 4/4 | ok 4 | 2026-12-20 |
| subdoc.io | 4/4 | ok 4 | 2026-11-23 |
| support.claude.com | 4/4 | ok 4 | 2026-12-18 |
| support.kahoot.com | 0/4 | http_403 4 | never |
| support.simplepractice.com | 0/4 | http_403 4 | never |
| support.xtool.com | 4/4 | ok 4 | 2026-12-06 |
| tally.so | 4/4 | ok 4 | 2026-12-04 |
| teamdynamix.umich.edu | 4/4 | ok 4 | 2026-12-02 |
| uk.trustpilot.com | 4/4 | ok 4 | 2026-12-24 |
| updates.flodesk.com | 3/4 | empty 1, ok 3 | 2026-12-20 |
| verifent.com | 3/4 | http_404 1, ok 3 | 2026-12-19 |
| wijigsaw.org | 4/4 | ok 4 | 2026-12-18 |
| workspaceupdates.googleblog.com | 4/4 | ok 4 | 2026-12-18 |
| wp-umbrella.com | 4/4 | ok 4 | 2026-12-16 |
| wpamelia.com | 4/4 | ok 4 | 2026-11-28 |
| www.accaglobal.com | 4/4 | ok 4 | 2026-11-23 |
| www.anthropic.com | 4/4 | ok 4 | 2026-12-20 |
| www.appointmentreminders.com | 2/4 | empty 1, http_404 1, ok 2 | 2026-12-04 |
| www.artworkarchive.com | 0/4 | http_403 4 | never |
| www.biggerpockets.com | 4/4 | ok 4 | 2026-11-26 |
| www.capterra.co.uk | 0/4 | http_403 4 | never |
| www.cdtfa.ca.gov | 4/4 | ok 4 | 2026-11-23 |
| www.chargeflow.io | 4/4 | ok 4 | 2026-12-13 |
| www.civicplus.com | 4/4 | ok 4 | 2026-11-28 |
| www.digitalphotomentor.com | 4/4 | ok 4 | 2026-12-20 |
| www.england.nhs.uk | 2/4 | empty 2, ok 2 | 2026-12-11 |
| www.flatchat.com.au | 4/4 | ok 4 | 2026-12-05 |
| www.flrules.org | 4/4 | ok 4 | 2026-12-15 |
| www.framer.com | 3/4 | empty 1, ok 3 | 2026-11-29 |
| www.fssai.gov.in | 3/4 | empty 1, ok 3 | 2026-11-23 |
| www.g2.com | 0/4 | http_403 4 | never |
| www.getbcs.com | 4/4 | ok 4 | 2026-11-23 |
| www.getharvest.com | 3/4 | http_404 1, ok 3 | 2026-11-25 |
| www.hotplate.com | 4/4 | ok 4 | 2026-11-27 |
| www.icare.nsw.gov.au | 4/4 | ok 4 | 2026-12-21 |
| www.ihk.de | 3/4 | http_403 1, ok 3 | 2026-12-25 |
| www.indiehackers.com | 0/4 | http_403 4 | never |
| www.inflatableoffice.com | 3/4 | ok 3, redirect 1 | 2026-11-18 |
| www.iras.gov.sg | 4/4 | ok 4 | 2026-12-07 |
| www.iubenda.com | 3/4 | empty 1, ok 3 | 2026-11-25 |
| www.lightyear.cloud | 4/4 | ok 4 | 2026-12-18 |
| www.liquidweb.com | 2/4 | ok 2, redirect 2 | 2026-12-15 |
| www.mrisoftware.com | 4/4 | ok 4 | 2026-12-05 |
| www.openfiskal.com | 4/4 | ok 4 | 2026-12-14 |
| www.overdriveonline.com | 0/4 | http_403 4 | never |
| www.patreon.com | 0/4 | http_403 4 | never |
| www.paymentsdive.com | 3/4 | http_404 1, ok 3 | 2026-12-11 |
| www.paytraqer.com | 2/4 | http_404 2, ok 2 | 2026-11-19 |
| www.pinsentmasons.com | 4/4 | ok 4 | 2026-11-25 |
| www.printful.com | 4/4 | ok 4 | 2026-11-29 |
| www.renewaltracker.com | 4/4 | ok 4 | 2026-12-05 |
| www.restaurantdive.com | 3/4 | http_404 1, ok 3 | 2026-12-11 |
| www.reviewflowz.com | 4/4 | ok 4 | 2026-12-18 |
| www.royalmail.com | 0/4 | http_403 4 | never |
| www.salontoday.com | 4/4 | ok 4 | 2026-12-25 |
| www.sculptok.com | 1/4 | empty 3, ok 1 | 2026-12-05 |
| www.sendowl.com | 4/4 | ok 4 | 2026-11-29 |
| www.tabflows.com | 4/4 | ok 4 | 2026-11-28 |
| www.taskade.com | 4/4 | ok 4 | 2026-12-21 |
| www.tax.service.gov.uk | 1/4 | empty 2, http_404 1, ok 1 | 2026-12-24 |
| www.tax1099.com | 3/4 | http_404 1, ok 3 | 2026-12-24 |
| www.taxbandits.com | 4/4 | ok 4 | 2026-12-24 |
| www.teachfloor.com | 4/4 | ok 4 | 2026-12-19 |
| www.thenotarynext.com | 4/4 | ok 4 | 2026-12-17 |
| www.tn.gov | 4/4 | ok 4 | 2026-12-01 |
| www.twinkl.com | 0/4 | empty 4 | never |
| www.volunteershiftmanager.com | 3/4 | http_404 1, ok 3 | 2026-12-12 |
| www.vxt.ai | 4/4 | ok 4 | 2026-12-01 |
| www.xtool.com | 2/4 | empty 2, ok 2 | 2026-12-01 |
| www.zoho.com | 4/4 | ok 4 | 2026-12-19 |
| zenmaid.com | 4/4 | ok 4 | 2026-12-25 |
| aalrr.com | 3/3 | ok 3 | 2026-12-19 |
| about.usps.com | 2/3 | empty 1, ok 2 | 2026-11-29 |
| adanews.ada.org | 3/3 | ok 3 | 2026-11-27 |
| adventofcode.com | 2/3 | empty 1, ok 2 | 2026-12-01 |
| ag.purdue.edu | 3/3 | ok 3 | 2026-12-17 |
| ai-act-service-desk.ec.europa.eu | 3/3 | ok 3 | 2026-12-09 |
| airtable.com | 3/3 | ok 3 | 2026-12-23 |
| all3dp.com | 0/3 | http_403 3 | never |
| allattached.com | 3/3 | ok 3 | 2026-12-03 |
| allyant.com | 2/3 | http_404 1, ok 2 | 2026-11-30 |
| anna.money | 3/3 | ok 3 | 2026-12-17 |
| appfoundation.io | 3/3 | ok 3 | 2026-12-16 |
| apply.workable.com | 0/3 | http_404 3 | never |
| archdesk.com | 3/3 | ok 3 | 2026-11-23 |
| betterstack.com | 3/3 | ok 3 | 2026-12-04 |
| biz.booksy.com | 3/3 | ok 3 | 2026-12-24 |
| blenderartists.org | 3/3 | ok 3 | 2026-11-22 |
| blog.jetbrains.com | 0/3 | http_403 3 | never |
| blog.pythonanywhere.com | 3/3 | ok 3 | 2026-12-16 |
| boardgamewire.com | 3/3 | ok 3 | 2026-12-21 |
| boothinventory.com | 3/3 | ok 3 | 2026-12-18 |
| brailleblaster.org | 3/3 | ok 3 | 2026-12-23 |
| cal.com | 3/3 | ok 3 | 2026-11-20 |
| capacanada.ca | 2/3 | http_404 1, ok 2 | 2026-12-20 |
| capterra.com | 0/3 | http_403 3 | never |
| carveco.com | 2/3 | http_404 1, ok 2 | 2026-12-05 |
| case.edu | 3/3 | ok 3 | 2026-12-20 |
| cde.ca.gov | 3/3 | ok 3 | 2026-12-19 |
| chairslay.pages.dev | 3/3 | ok 3 | 2026-12-12 |
| checkoutpage.com | 3/3 | ok 3 | 2026-11-29 |
| chromatic.com | 3/3 | ok 3 | 2026-12-20 |
| classwallet.com | 3/3 | ok 3 | 2026-12-22 |
| cloudlab.newvisions.org | 2/3 | http_404 1, ok 2 | 2026-12-18 |
| community.ahaslides.com | 3/3 | ok 3 | 2026-12-22 |
| community.karbonhq.com | 0/3 | redirect 3 | never |
| community.panopto.com | 3/3 | ok 3 | 2026-12-17 |
| community.udemy.com | 2/3 | empty 1, ok 2 | 2026-12-13 |
| community.xero.com | 0/3 | environment 3 | never |
| communitycenter.airbnb.com | 1/3 | empty 2, ok 1 | 2026-11-30 |
| conductatlas.com | 3/3 | ok 3 | 2026-12-18 |
| connect.oeglobal.org | 3/3 | ok 3 | 2026-12-15 |
| control-c.com | 2/3 | empty 1, ok 2 | 2026-12-10 |
| creativepro.com | 0/3 | http_403 3 | never |
| dataforseo.com | 3/3 | ok 3 | 2026-12-23 |
| de.wordpress.org | 3/3 | ok 3 | 2026-12-25 |
| dequeuniversity.com | 1/3 | http_404 1, http_5xx 1, ok 1 | 2026-12-01 |
| dev.wix.com | 3/3 | ok 3 | 2026-12-04 |
| developer.android.com | 3/3 | ok 3 | 2026-12-18 |
| developers.apideck.com | 3/3 | ok 3 | 2026-12-20 |
| developers.ringcentral.com | 3/3 | ok 3 | 2026-12-01 |
| docs.chromatic.com | 2/3 | http_404 1, ok 2 | 2026-12-19 |
| docs.codio.com | 3/3 | ok 3 | 2026-12-01 |
| docs.grok.com | 2/3 | ok 2, redirect 1 | 2026-12-16 |
| docs.semgrep.dev | 3/3 | ok 3 | 2026-12-05 |
| docs.vapi.ai | 3/3 | ok 3 | 2026-12-03 |
| docs.warp.dev | 3/3 | ok 3 | 2026-12-11 |
| docs.zeffy.com | 3/3 | ok 3 | 2026-11-24 |
| domainnotifications.com | 3/3 | ok 3 | 2026-11-18 |
| doublehq.com | 3/3 | ok 3 | 2026-11-26 |
| downtownflagstaff.org | 3/3 | ok 3 | 2026-12-04 |
| downtownyonge.com | 3/3 | ok 3 | 2026-12-04 |
| duxburysystems.com | 3/3 | ok 3 | 2026-12-23 |
| edsurge.com | 3/3 | ok 3 | 2026-12-22 |
| elearning.lcc.edu | 3/3 | ok 3 | 2026-12-17 |
| elfsight.com | 3/3 | ok 3 | 2026-11-27 |
| emitrr.com | 3/3 | ok 3 | 2026-12-24 |
| en.freetobook.com | 3/3 | ok 3 | 2026-11-23 |
| entrogames.substack.com | 3/3 | ok 3 | 2026-12-21 |
| equalizedigital.com | 3/3 | ok 3 | 2026-12-04 |
| estimate.vet | 3/3 | ok 3 | 2026-12-11 |
| eventective.com | 3/3 | ok 3 | 2026-12-01 |
| factsmgt.com | 1/3 | http_404 2, ok 1 | 2026-12-19 |
| faso.helpjuice.com | 3/3 | ok 3 | 2026-12-18 |
| fedex.com | 0/3 | http_403 3 | never |
| feedback.hoa-express.com | 3/3 | ok 3 | 2026-12-12 |
| feedback.tithe.ly | 0/3 | empty 1, http_404 2 | never |
| feedback.zenler.com | 3/3 | ok 3 | 2026-12-22 |
| financial-cents.canny.io | 2/3 | http_403 1, ok 2 | 2026-12-10 |
| forum.edu.delightex.com | 3/3 | ok 3 | 2026-12-18 |
| get.popmenu.com | 0/3 | http_403 3 | never |
| get.zenmaid.com | 3/3 | ok 3 | 2026-12-25 |
| givelively.canny.io | 3/3 | ok 3 | 2026-12-19 |
| glowforge.com | 3/3 | ok 3 | 2026-12-05 |
| governmentjobs.com | 1/3 | http_5xx 2, ok 1 | 2026-12-19 |
| graphy.nolt.io | 0/3 | http_403 3 | never |
| helloaudio.fm | 3/3 | ok 3 | 2026-12-08 |
| help.aesthetixcrm.com | 3/3 | ok 3 | 2026-12-18 |
| help.buildxact.com | 3/3 | ok 3 | 2026-11-23 |
| help.prenda.com | 3/3 | ok 3 | 2026-12-01 |
| help.printful.com | 0/3 | http_403 3 | never |
| help.teacherspayteachers.com | 2/3 | http_403 1, ok 2 | 2026-11-10 |
| help.triplog.net | 3/3 | ok 3 | 2026-12-06 |
| help.zapier.com | 3/3 | ok 3 | 2026-12-25 |
| herotime1.com | 3/3 | ok 3 | 2026-12-21 |
| holidaypay.co.uk | 3/3 | ok 3 | 2026-12-12 |
| horstmann.com | 3/3 | ok 3 | 2026-11-25 |
| hourofai.org | 2/3 | empty 1, ok 2 | 2026-12-24 |
| housecallpro-roadmap.monterey.ai | 2/3 | empty 1, ok 2 | 2026-11-27 |
| in-thread.sonic-pi.net | 2/3 | empty 1, ok 2 | 2026-12-18 |
| integrately.com | 3/3 | ok 3 | 2026-12-15 |
| invoiceninja.github.io | 1/3 | empty 2, ok 1 | 2026-11-20 |
| iris.co.uk | 3/3 | ok 3 | 2026-12-12 |
| job-boards.greenhouse.io | 0/3 | empty 3 | never |
| jobs.landscapeindustrycareers.org | 0/3 | http_404 3 | never |
| journals.plos.org | 3/3 | ok 3 | 2026-11-25 |
| kajabi.com | 3/3 | ok 3 | 2026-12-01 |
| krdo.com | 0/3 | http_403 3 | never |
| lichess.org | 0/3 | http_403 3 | never |
| lifterlms.com | 3/3 | ok 3 | 2026-12-20 |
| litcommerce.com | 3/3 | ok 3 | 2026-11-29 |
| lumi.education | 3/3 | ok 3 | 2026-12-01 |
| managewp.com | 3/3 | ok 3 | 2026-11-25 |
| marketing-website-3vj.pages.dev | 3/3 | ok 3 | 2026-11-18 |
| meetings.ctc.ca.gov | 3/3 | ok 3 | 2026-12-19 |
| meta.discourse.org | 3/3 | ok 3 | 2026-12-20 |
| mf.gov.cz | 3/3 | ok 3 | 2026-12-14 |
| mybrightwheel.com | 3/3 | ok 3 | 2026-12-05 |
| nanonets.com | 2/3 | empty 1, ok 2 | 2026-11-26 |
| news.bloomberglaw.com | 3/3 | ok 3 | 2026-12-25 |
| ocerra.freshdesk.com | 3/3 | ok 3 | 2026-12-18 |
| oia.pmc.gov.au | 2/3 | http_404 1, ok 2 | 2026-11-28 |
| openrouter.ai | 3/3 | ok 3 | 2026-12-01 |
| partner.steamgames.com | 3/3 | ok 3 | 2026-12-18 |
| patents.google.com | 3/3 | ok 3 | 2026-12-18 |
| patient-protect.com | 3/3 | ok 3 | 2026-11-28 |
| payroller.com.au | 3/3 | ok 3 | 2026-12-21 |
| pdfix.net | 3/3 | ok 3 | 2026-12-08 |
| pe.usps.com | 3/3 | ok 3 | 2026-11-29 |
| pickyourapp.com | 3/3 | ok 3 | 2026-12-25 |
| pmhnphiring.com | 0/3 | http_429 3 | never |
| pointapp.org | 1/3 | empty 1, ok 1, timeout 1 | 2026-11-24 |
| pope.tech | 3/3 | ok 3 | 2026-12-04 |
| poshmark.com | 3/3 | ok 3 | 2026-12-20 |
| powerchurch.com | 3/3 | ok 3 | 2026-12-19 |
| producthunt.com | 3/3 | ok 3 | 2026-11-25 |
| productupdates.getjobber.com | 0/3 | http_403 3 | never |
| profittree.io | 3/3 | ok 3 | 2026-11-29 |
| proxi.co | 3/3 | ok 3 | 2026-12-04 |
| ptc.wpml.org | 3/3 | ok 3 | 2026-12-20 |
| public.api.bsky.app | 0/3 | http_403 3 | never |
| reservety.com | 3/3 | ok 3 | 2026-12-01 |
| rewind.com | 3/3 | ok 3 | 2026-11-19 |
| saga-compliance.com | 3/3 | ok 3 | 2026-11-25 |
| sagebusinesscloudaccounting.ideas.aha.io | 0/3 | redirect 3 | never |
| schooljobs.com | 3/3 | ok 3 | 2026-12-12 |
| scratch.mit.edu | 1/3 | http_429 2, ok 1 | 2026-12-23 |
| screen-reader-journeys.hintwise.org | 3/3 | ok 3 | 2026-11-30 |
| shopify.com | 3/3 | ok 3 | 2026-12-24 |
| sigcse2026.sigcse.org | 3/3 | ok 3 | 2026-12-22 |
| silentteacher.toxicode.fr | 2/3 | empty 1, ok 2 | 2026-12-24 |
| skyvia.com | 1/3 | http_404 2, ok 1 | 2026-11-19 |
| slack.com | 2/3 | empty 1, ok 2 | 2026-12-23 |
| slashdot.org | 3/3 | ok 3 | 2026-12-18 |
| smtply.pages.dev | 2/3 | http_404 1, ok 2 | 2026-11-11 |
| square-appointment-wp.com | 3/3 | ok 3 | 2026-12-04 |
| statewage.vercel.app | 3/3 | ok 3 | 2026-12-21 |
| static.developer.intuit.com | 3/3 | ok 3 | 2026-11-28 |
| storybook.js.org | 3/3 | ok 3 | 2026-12-19 |
| strack.com.au | 2/3 | http_403 1, ok 2 | 2026-12-12 |
| stratabody.com.au | 3/3 | ok 3 | 2026-12-12 |
| stripe-fee-auditor.vercel.app | 3/3 | ok 3 | 2026-12-13 |
| stripe.com | 3/3 | ok 3 | 2026-12-25 |
| studentprivacy.ed.gov | 2/3 | http_404 1, ok 2 | 2026-12-09 |
| subtracker.io | 3/3 | ok 3 | 2026-12-25 |
| support.approvalmax.com | 3/3 | ok 3 | 2026-12-10 |
| support.bookeo.com | 0/3 | http_403 3 | never |
| support.code.org | 2/3 | ok 2, redirect 1 | 2026-12-23 |
| support.cohart.com | 3/3 | ok 3 | 2026-12-18 |
| support.expenseplus.co.uk | 3/3 | ok 3 | 2026-11-21 |
| support.getharvest.com | 0/3 | http_403 3 | never |
| support.gocardless.com | 2/3 | http_404 1, ok 2 | 2026-12-25 |
| support.printful.com | 0/3 | environment 3 | never |
| support.servicem8.com | 3/3 | ok 3 | 2026-12-10 |
| support.toggl.com | 3/3 | ok 3 | 2026-11-19 |
| support.waveapps.com | 1/3 | http_403 2, ok 1 | 2026-12-24 |
| support.work.fleetmatics.com | 0/3 | http_403 3 | never |
| support.zapiet.com | 3/3 | ok 3 | 2026-11-21 |
| tax.thomsonreuters.com | 3/3 | ok 3 | 2026-11-26 |
| teachable.com | 2/3 | http_404 1, ok 2 | 2026-12-20 |
| termly.io | 3/3 | ok 3 | 2026-11-24 |
| testparty.ai | 3/3 | ok 3 | 2026-11-26 |
| thecraftmap.com | 3/3 | ok 3 | 2026-12-18 |
| thesewingloftblog.com | 3/3 | ok 3 | 2026-12-20 |
| threesixtygiving.org | 0/3 | redirect 3 | never |
| toolradar.com | 3/3 | ok 3 | 2026-11-29 |
| totaldrive.co.uk | 2/3 | http_404 1, ok 2 | 2026-11-17 |
| totready.com | 0/3 | http_5xx 3 | never |
| tritontesting.ucsd.edu | 2/3 | http_404 1, ok 2 | 2026-11-25 |
| turnitin.gradescope.com | 3/3 | ok 3 | 2026-12-02 |
| tutorcruncher.com | 1/3 | empty 2, ok 1 | 2026-11-24 |
| twominutereports.com | 3/3 | ok 3 | 2026-12-16 |
| txcourts.gov | 3/3 | ok 3 | 2026-12-15 |
| unreview.com | 1/3 | empty 2, ok 1 | 2026-12-18 |
| unscriptedphotographers.com | 3/3 | ok 3 | 2026-11-29 |
| versionly.dev | 2/3 | http_404 1, ok 2 | 2026-11-18 |
| vibeappscanner.com | 3/3 | ok 3 | 2026-12-02 |
| visitorlevyapp.com | 3/3 | ok 3 | 2026-11-23 |
| vispero.com | 3/3 | ok 3 | 2026-12-13 |
| wbcomdesigns.com | 3/3 | ok 3 | 2026-12-22 |
| wcagrepair.com | 3/3 | ok 3 | 2026-12-02 |
| webfiles.blackbaud.com | 0/3 | redirect 3 | never |
| whito.co.uk | 3/3 | ok 3 | 2026-12-11 |
| wonderschool.canny.io | 3/3 | ok 3 | 2026-12-22 |
| wppluginsforyou.com | 3/3 | ok 3 | 2026-12-01 |
| www.accc.gov.au | 0/3 | http_403 3 | never |
| www.applytosupply.digitalmarketplace.service.gov.uk | 1/3 | http_404 2, ok 1 | 2026-12-14 |
| www.arcmutate.com | 2/3 | empty 1, ok 2 | 2026-12-09 |
| www.augustapp.com | 3/3 | ok 3 | 2026-12-24 |
| www.azed.gov | 0/3 | http_403 3 | never |
| www.beneschlaw.com | 3/3 | ok 3 | 2026-12-21 |
| www.brighthr.com | 3/3 | ok 3 | 2026-11-21 |
| www.brightlocal.com | 3/3 | ok 3 | 2026-12-23 |
| www.buildpass.ai | 3/3 | ok 3 | 2026-11-23 |
| www.buzzsprout.com | 3/3 | ok 3 | 2026-11-30 |
| www.cardyard.ai | 3/3 | ok 3 | 2026-12-18 |
| www.ccpc.ie | 3/3 | ok 3 | 2026-12-15 |
| www.cdph.ca.gov | 0/3 | http_5xx 2, timeout 1 | never |
| www.chalkbeat.org | 3/3 | ok 3 | 2026-12-01 |
| www.chandleraz.gov | 3/3 | ok 3 | 2026-12-04 |
| www.charityjob.co.uk | 0/3 | http_403 3 | never |
| www.checklyhq.com | 3/3 | ok 3 | 2026-12-04 |
| www.chiark.greenend.org.uk | 3/3 | ok 3 | 2026-12-18 |
| www.chromatic.com | 3/3 | ok 3 | 2026-12-02 |
| www.codegrade.com | 3/3 | ok 3 | 2026-11-25 |
| www.coderabbit.ai | 3/3 | ok 3 | 2026-12-09 |
| www.codio.com | 3/3 | ok 3 | 2026-12-09 |
| www.coupler.io | 3/3 | ok 3 | 2026-12-16 |
| www.cpapracticeadvisor.com | 3/3 | ok 3 | 2026-12-10 |
| www.digismoothie.com | 3/3 | ok 3 | 2026-12-14 |
| www.digitalocean.com | 3/3 | ok 3 | 2026-12-09 |
| www.djeventplanner.com | 3/3 | ok 3 | 2026-12-01 |
| www.dolibarr.org | 3/3 | ok 3 | 2026-11-28 |
| www.donorschoose.org | 3/3 | ok 3 | 2026-12-21 |
| www.dwt.com | 2/3 | http_403 1, ok 2 | 2026-12-04 |
| www.euronews.com | 3/3 | ok 3 | 2026-12-21 |
| www.eventeny.com | 2/3 | ok 2, redirect 1 | 2026-12-20 |
| www.faegredrinker.com | 3/3 | ok 3 | 2026-12-14 |
| www.fda.gov | 3/3 | ok 3 | 2026-12-18 |
| www.file990.org | 3/3 | ok 3 | 2026-12-05 |
| www.foundu.com.au | 3/3 | ok 3 | 2026-11-28 |
| www.freelancer.com.au | 3/3 | ok 3 | 2026-12-22 |
| www.freelancer.de | 3/3 | ok 3 | 2026-12-19 |
| www.freshbooks.com | 3/3 | ok 3 | 2026-12-13 |
| www.gamesradar.com | 3/3 | ok 3 | 2026-12-18 |
| www.gla.ac.uk | 3/3 | ok 3 | 2026-11-25 |
| www.haendlerbund.de | 3/3 | ok 3 | 2026-12-25 |
| www.hcamag.com | 3/3 | ok 3 | 2026-11-28 |
| www.health.gov.au | 0/3 | http_5xx 3 | never |
| www.healthcaredive.com | 3/3 | ok 3 | 2026-12-05 |
| www.honeybook.com | 3/3 | ok 3 | 2026-12-13 |
| www.intervals.icu | 3/3 | ok 3 | 2026-12-08 |
| www.itechguides.com | 3/3 | ok 3 | 2026-12-16 |
| www.legislation.gov.au | 3/3 | ok 3 | 2026-11-21 |
| www.leohr.co.uk | 3/3 | ok 3 | 2026-11-21 |
| www.listadum.com | 3/3 | ok 3 | 2026-11-29 |
| www.litrg.org.uk | 0/3 | http_403 3 | never |
| www.littler.com | 3/3 | ok 3 | 2026-12-04 |
| www.make.com | 1/3 | http_403 1, ok 1, redirect 1 | 2026-12-11 |
| www.mass.gov | 0/3 | http_403 3 | never |
| www.mintlify.com | 1/3 | http_404 2, ok 1 | 2026-11-25 |
| www.myfoodprogram.com | 3/3 | ok 3 | 2026-12-05 |
| www.nalc.gov.uk | 3/3 | ok 3 | 2026-12-05 |
| www.nfib.com | 0/3 | http_403 3 | never |
| www.npmjs.com | 0/3 | http_403 3 | never |
| www.nuget.org | 3/3 | ok 3 | 2026-12-18 |
| www.panopto.com | 2/3 | ok 2, redirect 1 | 2026-11-30 |
| www.paubox.com | 3/3 | ok 3 | 2026-11-28 |
| www.payapps.com | 3/3 | ok 3 | 2026-11-23 |
| www.plsa.vic.gov.au | 3/3 | ok 3 | 2026-11-30 |
| www.pocketloopsapp.com | 3/3 | ok 3 | 2026-12-18 |
| www.powermapper.com | 3/3 | ok 3 | 2026-12-07 |
| www.proxi.co | 2/3 | http_404 1, ok 2 | 2026-12-04 |
| www.rba.gov.au | 3/3 | ok 3 | 2026-12-25 |
| www.resourcecentre.org.uk | 3/3 | ok 3 | 2026-11-28 |
| www.ruzuku.com | 3/3 | ok 3 | 2026-12-20 |
| www.safeexambrowser.org | 3/3 | ok 3 | 2026-11-25 |
| www.servicem8.com | 3/3 | ok 3 | 2026-12-10 |
| www.shipday.com | 3/3 | ok 3 | 2026-12-09 |
| www.skadden.com | 3/3 | ok 3 | 2026-12-01 |
| www.skynettechnologies.com | 3/3 | ok 3 | 2026-12-07 |
| www.softr.io | 3/3 | ok 3 | 2026-12-23 |
| www.softwareadvice.com | 0/3 | http_403 3 | never |
| www.squareup.com | 2/3 | http_429 1, ok 2 | 2026-11-27 |
| www.taxwire.com | 3/3 | ok 3 | 2026-11-23 |
| www.teachable.com | 2/3 | http_404 1, ok 2 | 2026-12-20 |
| www.testinvite.com | 2/3 | http_404 1, ok 2 | 2026-12-22 |
| www.the74million.org | 3/3 | ok 3 | 2026-12-01 |
| www.theregister.com | 1/3 | ok 1, redirect 2 | 2026-11-25 |
| www.tincompliance.com | 3/3 | ok 3 | 2026-12-24 |
| www.trustlayer.io | 3/3 | ok 3 | 2026-11-23 |
| www.typeform.com | 3/3 | ok 3 | 2026-12-23 |
| www.vexforum.com | 0/3 | http_403 3 | never |
| www.wcagrepair.com | 2/3 | http_404 1, ok 2 | 2026-12-02 |
| www.whatconverts.com | 3/3 | ok 3 | 2026-11-28 |
| www.xbert.io | 2/3 | http_404 1, ok 2 | 2026-11-19 |
| www.xenonconnect.com | 3/3 | ok 3 | 2026-12-17 |
| www.xictraq.com | 3/3 | ok 3 | 2026-12-25 |
| www.yahoo.com | 3/3 | ok 3 | 2026-12-25 |
| www.yuja.com | 3/3 | ok 3 | 2026-12-17 |
| xbert.io | 3/3 | ok 3 | 2026-12-21 |
| xeroapi.github.io | 3/3 | ok 3 | 2026-12-21 |
| 2i2c.org | 1/2 | http_404 1, ok 1 | 2026-12-16 |
| 80.lv | 2/2 | ok 2 | 2026-12-06 |
| a11yphant.vercel.app | 2/2 | ok 2 | 2026-12-01 |
| aapc.com | 2/2 | ok 2 | 2026-11-28 |
| about.gitlab.com | 2/2 | ok 2 | 2026-12-16 |
| accessmods.github.io | 2/2 | ok 2 | 2026-12-18 |
| accountsadvantage.com.au | 2/2 | ok 2 | 2026-11-28 |
| acie.wildapricot.org | 2/2 | ok 2 | 2026-11-21 |
| acuity.co | 2/2 | ok 2 | 2026-11-26 |
| adacomputerscience.org | 1/2 | empty 1, ok 1 | 2026-12-24 |
| add-to-calendar-pro.com | 2/2 | ok 2 | 2026-12-20 |
| addons.mozilla.org | 1/2 | empty 1, ok 1 | 2026-12-02 |
| administrate.dev | 2/2 | ok 2 | 2026-11-18 |
| adobe.com | 2/2 | ok 2 | 2026-12-08 |
| adrianroselli.com | 2/2 | ok 2 | 2026-12-18 |
| aedn.assembly.ca.gov | 2/2 | ok 2 | 2026-12-19 |
| agentive.au | 2/2 | ok 2 | 2026-11-30 |
| ainora.lt | 2/2 | ok 2 | 2026-12-23 |
| akaunting.com | 2/2 | ok 2 | 2026-12-24 |
| all.rit.edu | 1/2 | empty 1, ok 1 | 2026-12-01 |
| alttester.com | 2/2 | ok 2 | 2026-12-18 |
| ampcode.com | 2/2 | ok 2 | 2026-12-07 |
| aphtech.github.io | 2/2 | ok 2 | 2026-12-23 |
| aphyr.com | 2/2 | ok 2 | 2026-11-18 |
| api-discuss.freeagent.com | 2/2 | ok 2 | 2026-12-24 |
| api.n8n.io | 2/2 | ok 2 | 2026-11-20 |
| api.squareup.com | 1/2 | ok 1, redirect 1 | 2026-11-20 |
| app.acquire.com | 1/2 | http_404 1, ok 1 | 2026-12-05 |
| app.mydataxport.com | 1/2 | empty 1, ok 1 | 2026-12-19 |
| app.semanticdiff.com | 0/2 | http_429 2 | never |
| app.squareup.com | 1/2 | ok 1, redirect 1 | 2026-11-30 |
| apps.odoo.com | 1/2 | http_403 1, ok 1 | 2026-11-12 |
| arcade.makecode.com | 2/2 | ok 2 | 2026-12-13 |
| arta.io | 2/2 | ok 2 | 2026-12-18 |
| artcalcs.pages.dev | 0/2 | redirect 2 | never |
| artcalcs.uk | 0/2 | http_403 2 | never |
| articulate.com | 0/2 | redirect 2 | never |
| artlogic.net | 2/2 | ok 2 | 2026-12-18 |
| asbfeo.gov.au | 1/2 | http_5xx 1, ok 1 | 2026-11-20 |
| ast-grep.github.io | 2/2 | ok 2 | 2026-12-05 |
| atg.wa.gov | 2/2 | ok 2 | 2026-11-20 |
| ato.gov.au | 0/2 | http_403 2 | never |
| audemy.org | 0/2 | empty 2 | never |
| aws.amazon.com | 2/2 | ok 2 | 2026-12-14 |
| batchmakes.com | 2/2 | ok 2 | 2026-11-22 |
| beancount.io | 2/2 | ok 2 | 2026-12-18 |
| beyonk.com | 2/2 | ok 2 | 2026-11-28 |
| billable.to | 2/2 | ok 2 | 2026-11-18 |
| blog.blackbaud.com | 2/2 | ok 2 | 2026-12-19 |
| blog.promise.legal | 2/2 | ok 2 | 2026-12-22 |
| blog.taxbandits.com | 2/2 | ok 2 | 2026-12-05 |
| blog.therapynotes.com | 2/2 | ok 2 | 2026-12-10 |
| blogs.intuit.com | 0/2 | http_403 2 | never |
| bloomerang.com | 1/2 | http_404 1, ok 1 | 2026-11-24 |
| bloomerang.ideas.aha.io | 2/2 | ok 2 | 2026-12-19 |
| boardgames.stackexchange.com | 0/2 | allowlist 1, http_403 1 | never |
| boards.straightdope.com | 2/2 | ok 2 | 2026-12-06 |
| brailleauthority.org | 2/2 | ok 2 | 2026-12-23 |
| braincert.nolt.io | 0/2 | http_403 2 | never |
| breakpoint.games | 2/2 | ok 2 | 2026-12-01 |
| buildpass.ai | 2/2 | ok 2 | 2026-11-23 |
| bundesnetzagentur.de | 2/2 | ok 2 | 2026-11-25 |
| buyersroad.atlassian.net | 2/2 | ok 2 | 2026-12-18 |
| buzzonk.com | 2/2 | ok 2 | 2026-12-01 |
| cafekit-laravel-production-oixkkr.laravel.cloud | 2/2 | ok 2 | 2026-11-27 |
| calmatters.digitaldemocracy.org | 0/2 | http_403 2 | never |
| cancelflow.dev | 2/2 | ok 2 | 2026-11-25 |
| caniuse.com | 2/2 | ok 2 | 2026-12-18 |
| caplaw.org | 2/2 | ok 2 | 2026-11-28 |
| cardiff.gov.uk | 0/2 | http_403 2 | never |
| cardstock.studio | 1/2 | empty 1, ok 1 | 2026-12-21 |
| careers-page.com | 0/2 | http_404 2 | never |
| cbtf.ubc.ca | 2/2 | ok 2 | 2026-11-25 |
| cebroker.com | 0/2 | empty 2 | never |
| certifytheweb.com | 1/2 | http_404 1, ok 1 | 2026-11-25 |
| cfjctoday.com | 1/2 | ok 1, redirect 1 | 2026-12-20 |
| cgsnet.org | 2/2 | ok 2 | 2026-12-01 |
| ch.trustpilot.com | 1/2 | http_403 1, ok 1 | 2026-11-18 |
| checkyourvibe.dev | 2/2 | ok 2 | 2026-12-02 |
| citizenportal.ai | 0/2 | http_403 2 | never |
| clarivate.com | 2/2 | ok 2 | 2026-12-01 |
| classmarker.com | 1/2 | empty 1, ok 1 | 2026-12-22 |
| classroom-games.net | 2/2 | ok 2 | 2026-12-01 |
| claude.com | 2/2 | ok 2 | 2026-12-24 |
| clientmeter.pages.dev | 2/2 | ok 2 | 2026-11-11 |
| cloud.google.com | 1/2 | empty 1, ok 1 | 2026-11-24 |
| cloud.r-project.org | 2/2 | ok 2 | 2026-11-25 |
| club.tidalcycles.org | 0/2 | redirect 2 | never |
| cms.law | 2/2 | ok 2 | 2026-12-12 |
| coassemble.com | 2/2 | ok 2 | 2026-12-08 |
| codeboard.io | 2/2 | ok 2 | 2026-12-16 |
| codingace.net | 2/2 | ok 2 | 2026-12-05 |
| codingquest.io | 0/2 | timeout 2 | never |
| color.adobe.com | 2/2 | ok 2 | 2026-12-11 |
| colorsym.com | 1/2 | empty 1, ok 1 | 2026-12-11 |
| common-cartridge-viewer.netlify.app | 0/2 | empty 2 | never |
| commons.libretexts.org | 0/2 | empty 2 | never |
| community.ato.gov.au | 0/2 | empty 1, http_403 1 | never |
| community.canvaslms.com | 0/2 | http_5xx 1, redirect 1 | never |
| community.ceramicartsdaily.org | 0/2 | http_403 2 | never |
| community.claris.com | 1/2 | empty 1, ok 1 | 2026-12-24 |
| community.cliniko.com | 0/2 | redirect 2 | never |
| community.coda.io | 0/2 | redirect 2 | never |
| community.flutterflow.io | 2/2 | ok 2 | 2026-12-02 |
| community.learningequality.org | 2/2 | ok 2 | 2026-11-28 |
| community.reckon.com | 1/2 | empty 1, ok 1 | 2026-12-10 |
| community.retellai.com | 2/2 | ok 2 | 2026-12-03 |
| community.simplifimoney.com | 1/2 | empty 1, ok 1 | 2026-12-24 |
| community.tiller.com | 2/2 | ok 2 | 2026-12-10 |
| community.typeform.com | 2/2 | ok 2 | 2026-12-23 |
| community.vanta.com | 2/2 | ok 2 | 2026-12-07 |
| community.weweb.io | 2/2 | ok 2 | 2026-12-06 |
| complaintsdesk.pages.dev | 2/2 | ok 2 | 2026-11-23 |
| component.studio | 0/2 | empty 2 | never |
| comptroller.texas.gov | 0/2 | redirect 2 | never |
| compuphase.com | 2/2 | ok 2 | 2026-12-01 |
| connect.posit.cloud | 1/2 | empty 1, ok 1 | 2026-11-25 |
| connectedprof.iu.edu | 2/2 | ok 2 | 2026-12-02 |
| consentik.com | 2/2 | ok 2 | 2026-11-23 |
| consentmodemonitor.com | 2/2 | ok 2 | 2026-12-21 |
| consult.education.gov.uk | 2/2 | ok 2 | 2026-12-08 |
| context7.com | 2/2 | ok 2 | 2026-11-25 |
| continuityintelligence.com | 2/2 | ok 2 | 2026-12-15 |
| costbench.com | 2/2 | ok 2 | 2026-12-21 |
| costops.dev | 2/2 | ok 2 | 2026-12-16 |
| covlens.com | 2/2 | ok 2 | 2026-12-24 |
| craevidence.com | 2/2 | ok 2 | 2026-11-11 |
| cran.r-universe.dev | 0/2 | http_403 2 | never |
| cratehq.ai | 2/2 | ok 2 | 2026-12-03 |
| creativebloq.com | 2/2 | ok 2 | 2026-12-18 |
| crowdedfinance.com | 2/2 | ok 2 | 2026-12-05 |
| crtc.gc.ca | 0/2 | http_403 2 | never |
| cs-activities-capstone.vercel.app | 2/2 | ok 2 | 2026-12-24 |
| cside.com | 2/2 | ok 2 | 2026-12-16 |
| csper.io | 0/2 | empty 2 | never |
| csteachers.org | 2/2 | ok 2 | 2026-12-02 |
| ctars.com.au | 2/2 | ok 2 | 2026-11-21 |
| ctfd.io | 2/2 | ok 2 | 2026-12-01 |
| cultshield.pages.dev | 2/2 | ok 2 | 2026-12-06 |
| dailygrid.app | 2/2 | ok 2 | 2026-12-18 |
| daisy.github.io | 2/2 | ok 2 | 2026-12-23 |
| dashboard.gelato.com | 0/2 | http_403 2 | never |
| data.iana.org | 2/2 | ok 2 | 2026-12-16 |
| dcyf.mn.gov | 0/2 | redirect 2 | never |
| ddiy.co | 2/2 | ok 2 | 2026-11-24 |
| deck.toys | 2/2 | ok 2 | 2026-12-01 |
| dev.classmethod.jp | 2/2 | ok 2 | 2026-12-24 |
| developer.blackbaud.com | 0/2 | http_403 2 | never |
| developer.spotify.com | 2/2 | ok 2 | 2026-12-19 |
| developer.vimeo.com | 0/2 | empty 2 | never |
| developers.cloudflare.com | 2/2 | ok 2 | 2026-12-16 |
| developers.etsy.com | 2/2 | ok 2 | 2026-12-06 |
| developers.flodesk.com | 2/2 | ok 2 | 2026-12-20 |
| developers.printful.com | 2/2 | ok 2 | 2026-11-29 |
| developers.taxjar.com | 2/2 | ok 2 | 2026-12-14 |
| digit.business | 2/2 | ok 2 | 2026-12-21 |
| digitalaccessibility.uoregon.edu | 2/2 | ok 2 | 2026-12-18 |
| digitalpolicyalert.org | 2/2 | ok 2 | 2026-12-09 |
| djintelligence.com | 0/2 | http_5xx 2 | never |
| doc.toasttab.com | 2/2 | ok 2 | 2026-12-25 |
| docaccess.com | 2/2 | ok 2 | 2026-11-28 |
| docraptor.com | 2/2 | ok 2 | 2026-12-24 |
| docs.2i2c.org | 2/2 | ok 2 | 2026-12-16 |
| docs.aigateway.umn.edu | 0/2 | environment 2 | never |
| docs.dingdoong.io | 1/2 | empty 1, ok 1 | 2026-11-13 |
| docs.gimp.org | 1/2 | ok 1, redirect 1 | 2026-12-11 |
| docs.machines.dev | 0/2 | http_404 2 | never |
| docs.mainwp.com | 2/2 | ok 2 | 2026-12-16 |
| docs.mindpal.space | 2/2 | ok 2 | 2026-12-22 |
| docs.ordering.co | 2/2 | ok 2 | 2026-12-04 |
| docs.railway.com | 2/2 | ok 2 | 2026-12-09 |
| docs.rs | 2/2 | ok 2 | 2026-12-16 |
| docs.spotlightr.com | 2/2 | ok 2 | 2026-12-15 |
| docs.taxcloud.com | 2/2 | ok 2 | 2026-12-14 |
| docs.toggl.com | 2/2 | ok 2 | 2026-11-19 |
| dodona.be | 2/2 | ok 2 | 2026-11-25 |
| dominknow.com | 2/2 | ok 2 | 2026-12-15 |
| downtowncs.com | 2/2 | ok 2 | 2026-12-04 |
| dreamlit.ai | 2/2 | ok 2 | 2026-12-09 |
| dvoorhees.com | 2/2 | ok 2 | 2026-11-18 |
| dyzz9obi78pm5.cloudfront.net | 2/2 | ok 2 | 2026-12-05 |
| dzone.com | 0/2 | http_403 2 | never |
| earthly.dev | 2/2 | ok 2 | 2026-12-05 |
| easyship.com | 2/2 | ok 2 | 2026-12-18 |
| easyteegolf.com | 2/2 | ok 2 | 2026-11-28 |
| ecampus.oregonstate.edu | 2/2 | ok 2 | 2026-12-17 |
| edtech.vccs.edu | 2/2 | ok 2 | 2026-12-02 |
| edublocks.org | 2/2 | ok 2 | 2026-12-02 |
| edubracket.com | 2/2 | ok 2 | 2026-12-01 |
| eedi.com | 1/2 | http_404 1, ok 1 | 2026-12-08 |
| elearn.soton.ac.uk | 0/2 | redirect 2 | never |
| elevenlabs.io | 2/2 | ok 2 | 2026-12-20 |
| emergent.sh | 2/2 | ok 2 | 2026-12-23 |
| en.actionbound.com | 2/2 | ok 2 | 2026-12-17 |
| en.wikipedia.org | 2/2 | ok 2 | 2026-12-08 |
| europeanpurpose.com | 2/2 | ok 2 | 2026-11-27 |
| euverify.com | 2/2 | ok 2 | 2026-11-23 |
| eventrentalsystems.com | 2/2 | ok 2 | 2026-12-01 |
| explore.ndla.no | 2/2 | ok 2 | 2026-12-15 |
| expo.dev | 2/2 | ok 2 | 2026-12-16 |
| faire.github.io | 2/2 | ok 2 | 2026-12-13 |
| faq-en.exam.net | 0/2 | http_403 2 | never |
| fareharbor.com | 2/2 | ok 2 | 2026-11-28 |
| fathom.info | 2/2 | ok 2 | 2026-12-23 |
| feedback.lovable.dev | 0/2 | environment 2 | never |
| feedback.sked.life | 2/2 | ok 2 | 2026-12-04 |
| fieldtask.io | 2/2 | ok 2 | 2026-12-17 |
| findhomegrown.com | 2/2 | ok 2 | 2026-11-27 |
| fisherphillips.com | 2/2 | ok 2 | 2026-12-19 |
| fiveable.me | 2/2 | ok 2 | 2026-11-25 |
| flatchat.com.au | 1/2 | http_403 1, ok 1 | 2026-12-05 |
| flaviocopes.com | 2/2 | ok 2 | 2026-12-13 |
| fleksa.com | 2/2 | ok 2 | 2026-12-04 |
| flodesk.com | 2/2 | ok 2 | 2026-12-20 |
| flsenate.gov | 2/2 | ok 2 | 2026-12-04 |
| folio.procreate.com | 0/2 | http_404 2 | never |
| form.jotform.com | 1/2 | empty 1, ok 1 | 2026-12-07 |
| formreceipt.com | 2/2 | ok 2 | 2026-12-04 |
| formtester365.com | 2/2 | ok 2 | 2026-12-04 |
| fortune.com | 2/2 | ok 2 | 2026-12-18 |
| forum.boardgamearena.com | 1/2 | empty 1, ok 1 | 2026-12-18 |
| forum.dolibarr.org | 0/2 | environment 1, timeout 1 | never |
| forum.figma.com | 2/2 | ok 2 | 2026-11-29 |
| forum.image.sc | 1/2 | http_403 1, ok 1 | 2026-11-11 |
| forum.juce.com | 2/2 | ok 2 | 2026-11-25 |
| forum.svslearn.com | 0/2 | http_5xx 2 | never |
| forum.vassalengine.org | 2/2 | ok 2 | 2026-12-18 |
| forums.ea.com | 0/2 | http_403 2 | never |
| forums.online-go.com | 1/2 | empty 1, ok 1 | 2026-12-18 |
| forums.swift.org | 2/2 | ok 2 | 2026-11-29 |
| forums.unrealengine.com | 2/2 | ok 2 | 2026-11-22 |
| fourweekmba.com | 0/2 | http_403 2 | never |
| frac.org | 2/2 | ok 2 | 2026-12-12 |
| francedigitale.org | 2/2 | ok 2 | 2026-11-25 |
| frc-events.firstinspires.org | 2/2 | ok 2 | 2026-12-15 |
| freelancer.com | 2/2 | ok 2 | 2026-12-02 |
| fresha.com | 2/2 | ok 2 | 2026-12-20 |
| fssai.gov.in | 2/2 | ok 2 | 2026-11-23 |
| ftc.gov | 2/2 | ok 2 | 2026-12-11 |
| gamesradar.com | 0/2 | empty 2 | never |
| gbppromote.com | 1/2 | empty 1, ok 1 | 2026-11-27 |
| geminicli.com | 2/2 | ok 2 | 2026-12-18 |
| genially.com | 2/2 | ok 2 | 2026-12-19 |
| get.resova.com | 2/2 | ok 2 | 2026-11-28 |
| gethelp.wildapricot.com | 0/2 | empty 2 | never |
| getknit.dev | 2/2 | ok 2 | 2026-12-13 |
| ghostinspector.com | 2/2 | ok 2 | 2026-12-04 |
| gingercontrol.com | 2/2 | ok 2 | 2026-12-07 |
| gist.github.com | 2/2 | ok 2 | 2026-12-02 |
| github.github.com | 2/2 | ok 2 | 2026-11-25 |
| gitlab.com | 2/2 | ok 2 | 2026-12-16 |
| gitlab.ewi.tudelft.nl | 2/2 | ok 2 | 2026-11-25 |
| gloriafood.foodamigos.io | 2/2 | ok 2 | 2026-12-04 |
| gofreight.com | 2/2 | ok 2 | 2026-12-07 |
| goldenvolunteer.com | 2/2 | ok 2 | 2026-12-12 |
| gov.uk | 2/2 | ok 2 | 2026-12-18 |
| grad.uic.edu | 2/2 | ok 2 | 2026-12-01 |
| grad.unm.edu | 2/2 | ok 2 | 2026-12-01 |
| graduate.baylor.edu | 2/2 | ok 2 | 2026-12-01 |
| grantedai.com | 2/2 | ok 2 | 2026-11-11 |
| grantfinder.co.uk | 2/2 | ok 2 | 2026-11-28 |
| grantlink.app | 2/2 | ok 2 | 2026-11-24 |
| grantnav.readthedocs.io | 0/2 | redirect 2 | never |
| hashnode.com | 0/2 | empty 2 | never |
| heartbeat.canny.io | 0/2 | http_404 2 | never |
| help.anthology.com | 2/2 | ok 2 | 2026-12-12 |
| help.arketa.com | 2/2 | ok 2 | 2026-11-23 |
| help.artstation.com | 2/2 | ok 2 | 2026-11-22 |
| help.cebroker.com | 0/2 | http_403 2 | never |
| help.classdojo.com | 0/2 | http_403 2 | never |
| help.cloudbridal.com | 2/2 | ok 2 | 2026-12-04 |
| help.deputy.com | 0/2 | http_403 2 | never |
| help.everbee.io | 2/2 | ok 2 | 2026-11-29 |
| help.famly.co | 0/2 | http_404 1, redirect 1 | never |
| help.getslick.com | 1/2 | http_404 1, ok 1 | 2026-11-28 |
| help.grantnav.threesixtygiving.org | 0/2 | redirect 2 | never |
| help.h5p.com | 0/2 | http_403 2 | never |
| help.helloaudio.fm | 2/2 | ok 2 | 2026-12-08 |
| help.instagram.com | 0/2 | empty 1, http_404 1 | never |
| help.inventora.com | 2/2 | ok 2 | 2026-11-22 |
| help.karbonhq.com | 0/2 | http_404 2 | never |
| help.magicschool.ai | 0/2 | http_404 2 | never |
| help.momence.com | 2/2 | ok 2 | 2026-11-23 |
| help.openai.com | 2/2 | ok 2 | 2026-12-15 |
| help.shipstation.com | 0/2 | http_403 2 | never |
| help.shootproof.com | 0/2 | http_403 2 | never |
| help.stoqapp.com | 1/2 | empty 1, ok 1 | 2026-12-20 |
| help.trunkinventory.com | 2/2 | ok 2 | 2026-11-29 |
| help.trykintsugi.com | 0/2 | empty 2 | never |
| help.twilio.com | 0/2 | empty 2 | never |
| help.vanta.com | 2/2 | ok 2 | 2026-12-07 |
| help.vidalytics.com | 1/2 | http_404 1, ok 1 | 2026-12-15 |
| heronixedu.com | 1/2 | http_404 1, ok 1 | 2026-12-05 |
| hexapipes.vercel.app | 2/2 | ok 2 | 2026-12-18 |
| hint.canny.io | 2/2 | ok 2 | 2026-12-24 |
| histre.com | 2/2 | ok 2 | 2026-12-22 |
| hoplagames.com | 2/2 | ok 2 | 2026-12-25 |
| housecallpro.com | 2/2 | ok 2 | 2026-12-19 |
| hse.gov.uk | 2/2 | ok 2 | 2026-11-23 |
| huggingface.co | 2/2 | ok 2 | 2026-12-16 |
| hunted.space | 2/2 | ok 2 | 2026-12-18 |
| ibooker.online | 2/2 | ok 2 | 2026-12-12 |
| icare.nsw.gov.au | 2/2 | ok 2 | 2026-12-21 |
| ideas.smartalbums.com | 0/2 | empty 2 | never |
| ideasctkindersystems.ideas.aha.io | 2/2 | ok 2 | 2026-12-19 |
| ifttt.ai | 2/2 | ok 2 | 2026-12-06 |
| ilga.gov | 0/2 | http_5xx 2 | never |
| illumine.app | 2/2 | ok 2 | 2026-12-05 |
| imagelibrary.aph.org | 1/2 | empty 1, ok 1 | 2026-12-05 |
| inflatableoffice.com | 2/2 | ok 2 | 2026-12-01 |
| infoq.com | 2/2 | ok 2 | 2026-12-23 |
| input.franklintn.gov | 0/2 | empty 2 | never |
| insideretail.com.au | 2/2 | ok 2 | 2026-12-25 |
| insightscpa.ca | 2/2 | ok 2 | 2026-12-21 |
| instructables.com | 1/2 | empty 1, ok 1 | 2026-12-06 |
| instrumentl.com | 2/2 | ok 2 | 2026-12-12 |
| irs.gov | 2/2 | ok 2 | 2026-12-24 |
| issuu.com | 0/2 | empty 2 | never |
| it-u.at | 2/2 | ok 2 | 2026-12-01 |
| itbrief.co.uk | 2/2 | ok 2 | 2026-11-21 |
| itg.thebash.com | 2/2 | ok 2 | 2026-12-01 |
| itsaccessibility.syr.edu | 1/2 | http_403 1, ok 1 | 2026-11-27 |
| ja.wordpress.org | 2/2 | ok 2 | 2026-11-28 |
| jane.app | 1/2 | empty 1, ok 1 | 2026-11-28 |
| jobs.406ventures.com | 2/2 | ok 2 | 2026-11-28 |
| joinit.com | 2/2 | ok 2 | 2026-11-21 |
| kahoot360.com | 1/2 | http_404 1, ok 1 | 2026-12-22 |
| karbonhq.github.io | 2/2 | ok 2 | 2026-12-01 |
| kashflow.com | 2/2 | ok 2 | 2026-12-12 |
| keepthescore.com | 0/2 | redirect 2 | never |
| kfgo.com | 2/2 | ok 2 | 2026-12-18 |
| kings-scroll.netlify.app | 1/2 | empty 1, ok 1 | 2026-12-24 |
| kokbstratamax.knowledgeowl.com | 2/2 | ok 2 | 2026-12-05 |
| konzertmeister.app | 2/2 | ok 2 | 2026-12-01 |
| kostenlose-erechnung.de | 2/2 | ok 2 | 2026-11-11 |
| kotaku.com | 2/2 | ok 2 | 2026-12-23 |
| krillion.io | 2/2 | ok 2 | 2026-12-21 |
| krita-artists.org | 2/2 | ok 2 | 2026-12-18 |
| lancashire.gov.uk | 0/2 | http_403 2 | never |
| leaderboarded.com | 2/2 | ok 2 | 2026-12-01 |
| learn.givepulse.com | 2/2 | ok 2 | 2026-12-12 |
| learn.thryv.com | 0/2 | http_403 2 | never |
| learn.tiphaus.com | 0/2 | http_404 2 | never |
| learndash.com | 1/2 | ok 1, redirect 1 | 2026-12-15 |
| leaveplus.com.au | 2/2 | ok 2 | 2026-11-30 |
| legiscan.com | 0/2 | http_403 2 | never |
| legislation.gov.au | 2/2 | ok 2 | 2026-11-21 |
| legislation.gov.uk | 2/2 | ok 2 | 2026-12-08 |
| letsencrypt.org | 2/2 | ok 2 | 2026-11-25 |
| links.zenler.com | 1/2 | empty 1, ok 1 | 2026-12-20 |
| llllllll.co | 0/2 | http_403 2 | never |
| localmarketplace.ai | 0/2 | redirect 2 | never |
| lootlocker.com | 2/2 | ok 2 | 2026-12-16 |
| madegooddesigns.com | 2/2 | ok 2 | 2026-12-18 |
| magazine.artstation.com | 0/2 | http_403 2 | never |
| make.wordpress.org | 2/2 | ok 2 | 2026-12-01 |
| makerstack.co | 2/2 | ok 2 | 2026-12-16 |
| marketing.fareharbor.com | 2/2 | ok 2 | 2026-11-28 |
| marqii.com | 2/2 | ok 2 | 2026-11-27 |
| masteriyo.com | 2/2 | ok 2 | 2026-12-22 |
| mc.merill.net | 2/2 | ok 2 | 2026-12-22 |
| meet.ribblr.com | 2/2 | ok 2 | 2026-12-20 |
| melio.com | 2/2 | ok 2 | 2026-11-26 |
| mermaidlint.com | 2/2 | ok 2 | 2026-12-16 |
| midcolumbialibraries.org | 2/2 | ok 2 | 2026-12-18 |
| mikla.ai | 2/2 | ok 2 | 2026-12-01 |
| mileagewise.com | 2/2 | ok 2 | 2026-12-06 |
| ministers.treasury.gov.au | 2/2 | ok 2 | 2026-12-25 |
| mn.gov | 2/2 | ok 2 | 2026-12-19 |
| mng.quest | 2/2 | ok 2 | 2026-12-16 |
| modernretail.co.uk | 1/2 | empty 1, ok 1 | 2026-12-14 |
| momaa.org | 1/2 | http_404 1, ok 1 | 2026-12-18 |
| money.stackexchange.com | 0/2 | allowlist 1, http_403 1 | never |
| mrcvs.co.uk | 2/2 | ok 2 | 2026-12-11 |
| mydesigns.io | 2/2 | ok 2 | 2026-11-29 |
| myvendorshow.com | 0/2 | http_429 2 | never |
| nation.cymru | 2/2 | ok 2 | 2026-11-23 |
| nceo.org | 1/2 | http_404 1, ok 1 | 2026-12-19 |
| ndiscommission.gov.au | 0/2 | http_5xx 2 | never |
| nds.org.au | 0/2 | empty 2 | never |
| netlify.com | 2/2 | ok 2 | 2026-12-06 |
| netpartners.marketing | 2/2 | ok 2 | 2026-12-17 |
| neztio.com | 2/2 | ok 2 | 2026-12-05 |
| nonogram-solver-c9a.pages.dev | 2/2 | ok 2 | 2026-12-18 |
| nvda.groups.io | 0/2 | http_403 2 | never |
| ohdear.app | 2/2 | ok 2 | 2026-11-25 |
| ohn.haendlerbund.de | 2/2 | ok 2 | 2026-12-25 |
| omr.com | 2/2 | ok 2 | 2026-12-21 |
| onlineornot.com | 2/2 | ok 2 | 2026-11-18 |
| openedx.org | 1/2 | empty 1, ok 1 | 2026-12-23 |
| orders.co | 2/2 | ok 2 | 2026-12-04 |
| osiaffiliate.freshdesk.com | 0/2 | redirect 2 | never |
| pagecrawl.io | 2/2 | ok 2 | 2026-12-05 |
| pages.charlotte.edu | 0/2 | http_5xx 2 | never |
| paizo.com | 0/2 | http_403 2 | never |
| pathstoliteracy.org | 1/2 | empty 1, ok 1 | 2026-12-21 |
| pay.com.au | 1/2 | empty 1, ok 1 | 2026-12-18 |
| peerlist.io | 0/2 | http_403 2 | never |
| phorest.helpjuice.com | 1/2 | http_403 1, ok 1 | 2026-12-24 |
| pikespeakbulletin.org | 2/2 | ok 2 | 2026-12-04 |
| platform.claude.com | 0/2 | redirect 2 | never |
| play.lakera.ai | 0/2 | empty 2 | never |
| playkyper.com | 2/2 | ok 2 | 2026-12-18 |
| playtestable.com | 2/2 | ok 2 | 2026-12-21 |
| pmc.ncbi.nlm.nih.gov | 2/2 | ok 2 | 2026-12-18 |
| pocketcasts.com | 0/2 | http_403 2 | never |
| podcastaddict.com | 0/2 | http_403 2 | never |
| portal.io | 2/2 | ok 2 | 2026-12-04 |
| pretextbook.org | 2/2 | ok 2 | 2026-12-23 |
| printondemandbusiness.com | 2/2 | ok 2 | 2026-12-18 |
| procaresoftwareportal.ideas.aha.io | 0/2 | empty 2 | never |
| productplan.timetopet.com | 0/2 | empty 2 | never |
| proposia.ai | 2/2 | ok 2 | 2026-11-24 |
| propublica.org | 2/2 | ok 2 | 2026-12-19 |
| pros.weddingpro.com | 2/2 | ok 2 | 2026-12-01 |
| pullminder.com | 2/2 | ok 2 | 2026-11-25 |
| queue.tudelft.nl | 0/2 | http_5xx 2 | never |
| readabletown.com | 2/2 | ok 2 | 2026-11-28 |
| recensa.ai | 2/2 | ok 2 | 2026-11-24 |
| redact.dev | 2/2 | ok 2 | 2026-12-19 |
| redacted.github.io | 1/2 | http_404 1, ok 1 | 2026-12-18 |
| redsift.com | 2/2 | ok 2 | 2026-11-25 |
| regulations.justia.com | 0/2 | http_403 2 | never |
| report-uri.com | 1/2 | http_403 1, ok 1 | 2026-12-16 |
| requests.lingapos.com | 0/2 | http_404 2 | never |
| resy.com | 2/2 | ok 2 | 2026-12-25 |
| retailtimes.co.uk | 1/2 | empty 1, ok 1 | 2026-12-14 |
| reviewpace.com | 0/2 | environment 1, timeout 1 | never |
| roundtriplabs.helpscoutdocs.com | 0/2 | redirect 2 | never |
| runsignup.com | 2/2 | ok 2 | 2026-12-18 |
| safetyculture.com | 0/2 | redirect 2 | never |
| satvasolutions.com | 2/2 | ok 2 | 2026-11-26 |
| scholarsapp.com | 0/2 | empty 2 | never |
| scormx.com | 2/2 | ok 2 | 2026-12-15 |
| searchenginejournal.com | 2/2 | ok 2 | 2026-12-23 |
| seeker.io | 2/2 | ok 2 | 2026-12-04 |
| selar.com | 2/2 | ok 2 | 2026-12-17 |
| semgrep.dev | 1/2 | ok 1, redirect 1 | 2026-12-05 |
| sendowl.knowledgeowl.com | 1/2 | ok 1, redirect 1 | 2026-12-20 |
| serpapi.com | 2/2 | ok 2 | 2026-12-23 |
| sherpa-online.com | 1/2 | http_403 1, ok 1 | 2026-12-15 |
| shiftcare.com | 2/2 | ok 2 | 2026-11-21 |
| shipandinsure.com | 2/2 | ok 2 | 2026-12-18 |
| shootproof.community | 0/2 | environment 2 | never |
| shop.joehandpromotions.com | 0/2 | empty 2 | never |
| site-kit-dev.appspot.com | 2/2 | ok 2 | 2026-11-28 |
| skoolprep.com | 2/2 | ok 2 | 2026-12-08 |
| smhelp.stratamax.com | 2/2 | ok 2 | 2026-12-05 |
| softr.io | 1/2 | empty 1, ok 1 | 2026-12-23 |
| softwaredevelopers.ato.gov.au | 0/2 | empty 1, http_5xx 1 | never |
| splose.com | 2/2 | ok 2 | 2026-11-21 |
| spotlightr.com | 2/2 | ok 2 | 2026-12-15 |
| stackoverflow.com | 2/2 | ok 2 | 2026-11-30 |
| stayleet.com | 1/2 | empty 1, ok 1 | 2026-12-23 |
| store.humanware.com | 2/2 | ok 2 | 2026-12-05 |
| strapi.io | 2/2 | ok 2 | 2026-11-25 |
| streamlinedsalestax.org | 1/2 | http_404 1, ok 1 | 2026-11-23 |
| studiohelper.uservoice.com | 2/2 | ok 2 | 2026-12-19 |
| subbly.canny.io | 2/2 | ok 2 | 2026-12-20 |
| subletmanager.com | 2/2 | ok 2 | 2026-11-23 |
| superdupr.com | 2/2 | ok 2 | 2026-12-20 |
| support.allyant.com | 2/2 | ok 2 | 2026-12-12 |
| support.apple.com | 2/2 | ok 2 | 2026-12-13 |
| support.bolt.new | 2/2 | ok 2 | 2026-12-04 |
| support.dnsimple.com | 2/2 | ok 2 | 2026-11-25 |
| support.easyroutes.app | 2/2 | ok 2 | 2026-11-18 |
| support.freshbooks.com | 2/2 | ok 2 | 2026-12-13 |
| support.glofox.com | 0/2 | http_403 2 | never |
| support.iclasspro.com | 0/2 | http_403 2 | never |
| support.marianatek.com | 2/2 | ok 2 | 2026-11-23 |
| support.pointapp.org | 2/2 | ok 2 | 2026-11-24 |
| support.profittree.io | 2/2 | ok 2 | 2026-11-29 |
| support.respondus.com | 1/2 | http_403 1, ok 1 | 2026-11-25 |
| support.vagaro.com | 0/2 | http_403 2 | never |
| support.xbert.io | 1/2 | http_404 1, ok 1 | 2026-12-17 |
| synder.com | 2/2 | ok 2 | 2026-11-19 |
| tacktoolspro.com | 2/2 | ok 2 | 2026-12-11 |
| tailride.so | 2/2 | ok 2 | 2026-11-11 |
| tax.nv.gov | 2/2 | ok 2 | 2026-11-23 |
| taxbandits.com | 2/2 | ok 2 | 2026-11-26 |
| taxguru.in | 2/2 | ok 2 | 2026-11-23 |
| taxnews.ey.com | 2/2 | ok 2 | 2026-12-05 |
| tdx.umsystem.edu | 2/2 | ok 2 | 2026-11-25 |
| tes.com | 1/2 | empty 1, ok 1 | 2026-12-08 |
| thebluealliance.com | 0/2 | http_403 2 | never |
| thehackernews.com | 2/2 | ok 2 | 2026-12-16 |
| theornamentgirl.com | 2/2 | ok 2 | 2026-12-20 |
| thewoollythistle.com | 0/2 | http_404 2 | never |
| tlc.sols.asu.edu | 2/2 | ok 2 | 2026-12-02 |
| toasttables.canny.io | 0/2 | http_404 2 | never |
| trackitforward.com | 0/2 | http_403 2 | never |
| triviamaker.com | 2/2 | ok 2 | 2026-12-19 |
| truto.one | 2/2 | ok 2 | 2026-12-19 |
| ttlc.intuit.com | 2/2 | ok 2 | 2026-11-28 |
| tutorial.math.lamar.edu | 1/2 | empty 1, ok 1 | 2026-12-08 |
| tympanus.net | 2/2 | ok 2 | 2026-12-23 |
| typeof.net | 2/2 | ok 2 | 2026-12-18 |
| ukbusinessforums.co.uk | 1/2 | empty 1, ok 1 | 2026-11-28 |
| uncracked.city | 2/2 | ok 2 | 2026-12-19 |
| unicit.atlassian.net | 0/2 | empty 2 | never |
| university.hurdlr.com | 2/2 | ok 2 | 2026-12-06 |
| updates.shootproof.com | 0/2 | redirect 2 | never |
| venngage.com | 2/2 | ok 2 | 2026-12-19 |
| vgtimes.com | 2/2 | ok 2 | 2026-12-18 |
| viral-loops.com | 0/2 | http_403 2 | never |
| visitwidget.com | 2/2 | ok 2 | 2026-12-04 |
| volunteerhub.com | 2/2 | ok 2 | 2026-12-12 |
| w3.org | 2/2 | ok 2 | 2026-12-06 |
| waitwhile.com | 2/2 | ok 2 | 2026-12-11 |
| wayground.com | 2/2 | ok 2 | 2026-12-08 |
| web.archive.org | 0/2 | allowlist 1, environment 1 | never |
| web.dev | 2/2 | ok 2 | 2026-12-01 |
| webhosting.today | 2/2 | ok 2 | 2026-12-16 |
| welshrevenueauthority.blog.gov.wales | 2/2 | ok 2 | 2026-11-23 |
| whoisaccessible.com | 2/2 | ok 2 | 2026-12-25 |
| wisdmlabs.com | 1/2 | http_403 1, ok 1 | 2026-11-10 |
| wistia.com | 2/2 | ok 2 | 2026-12-15 |
| withmoxie.com | 2/2 | ok 2 | 2026-11-25 |
| worker755.com | 0/2 | empty 2 | never |
| workfloor.com.au | 2/2 | ok 2 | 2026-11-16 |
| workforce.equifax.com | 2/2 | ok 2 | 2026-12-14 |
| wow.boomlearning.com | 0/2 | empty 2 | never |
| wu30.org | 2/2 | ok 2 | 2026-11-24 |
| www.achecks.org | 2/2 | ok 2 | 2026-12-19 |
| www.actinsurance.com | 2/2 | ok 2 | 2026-12-20 |
| www.agg.com | 2/2 | ok 2 | 2026-12-18 |
| www.ala.org | 2/2 | ok 2 | 2026-11-28 |
| www.alignable.com | 2/2 | ok 2 | 2026-12-24 |
| www.alltageinesfotoproduzenten.de | 2/2 | ok 2 | 2026-12-13 |
| www.americorpsoig.gov | 2/2 | ok 2 | 2026-11-24 |
| www.aol.com | 0/2 | http_404 2 | never |
| www.artstation.com | 0/2 | http_403 2 | never |
| www.atlassian.com | 2/2 | ok 2 | 2026-12-17 |
| www.avail.co | 1/2 | allowlist 1, ok 1 | 2026-11-13 |
| www.avatarfleet.com | 1/2 | http_5xx 1, ok 1 | 2026-11-17 |
| www.awardspring.com | 2/2 | ok 2 | 2026-11-24 |
| www.axes4.com | 2/2 | ok 2 | 2026-12-19 |
| www.azets.com | 2/2 | ok 2 | 2026-11-12 |
| www.beyonk.com | 2/2 | ok 2 | 2026-11-28 |
| www.boisestate.edu | 2/2 | ok 2 | 2026-12-19 |
| www.br.freelancer.com | 2/2 | ok 2 | 2026-12-24 |
| www.branchtrack.com | 2/2 | ok 2 | 2026-12-02 |
| www.bridallive.com | 2/2 | ok 2 | 2026-12-04 |
| www.brownejacobson.com | 2/2 | ok 2 | 2026-11-21 |
| www.buffalo.edu | 1/2 | http_403 1, ok 1 | 2026-11-25 |
| www.business.gov.uk | 2/2 | ok 2 | 2026-12-01 |
| www.bva.co.uk | 2/2 | ok 2 | 2026-12-11 |
| www.calconic.com | 2/2 | ok 2 | 2026-11-23 |
| www.canberratimes.com.au | 0/2 | http_403 2 | never |
| www.carepatron.com | 2/2 | ok 2 | 2026-12-25 |
| www.cdlpowersuite.com | 2/2 | ok 2 | 2026-12-22 |
| www.cdss.ca.gov | 2/2 | ok 2 | 2026-12-05 |
| www.cekura.ai | 2/2 | ok 2 | 2026-12-03 |
| www.centroassist.com.au | 1/2 | empty 1, ok 1 | 2026-11-21 |
| www.charityexcellence.co.uk | 2/2 | ok 2 | 2026-11-28 |
| www.checkfront.com | 2/2 | ok 2 | 2026-11-28 |
| www.choiceofgames.com | 2/2 | ok 2 | 2026-12-02 |
| www.churchofengland.org | 0/2 | http_404 2 | never |
| www.civilsociety.co.uk | 2/2 | ok 2 | 2026-11-28 |
| www.classbank.com | 2/2 | ok 2 | 2026-12-22 |
| www.classdojo.com | 2/2 | ok 2 | 2026-12-01 |
| www.clym.io | 2/2 | ok 2 | 2026-12-04 |
| www.cmu.edu | 2/2 | ok 2 | 2026-12-01 |
| www.codedex.io | 0/2 | empty 2 | never |
| www.codingfont.com | 2/2 | ok 2 | 2026-12-18 |
| www.cognitoforms.com | 2/2 | ok 2 | 2026-11-24 |
| www.commonsensemedia.org | 1/2 | empty 1, ok 1 | 2026-12-24 |
| www.contractortalk.com | 0/2 | redirect 2 | never |
| www.cp24.com | 2/2 | ok 2 | 2026-12-20 |
| www.crowe.com | 1/2 | http_403 1, ok 1 | 2026-12-21 |
| www.ctas.tennessee.edu | 2/2 | ok 2 | 2026-11-28 |
| www.cuanschutz.edu | 2/2 | ok 2 | 2026-12-19 |
| www.dash0.com | 2/2 | ok 2 | 2026-12-07 |
| www.deadiversion.usdoj.gov | 2/2 | ok 2 | 2026-12-05 |
| www.deputy.com | 2/2 | ok 2 | 2026-11-16 |
| www.destinationtoronto.com | 2/2 | ok 2 | 2026-12-04 |
| www.dextrous.com.au | 0/2 | empty 2 | never |
| www.digicert.com | 2/2 | ok 2 | 2026-11-25 |
| www.diligent.com | 2/2 | ok 2 | 2026-11-28 |
| www.directv.com | 2/2 | ok 2 | 2026-12-25 |
| www.diyphotography.net | 0/2 | empty 2 | never |
| www.dndbeyond.com | 2/2 | ok 2 | 2026-12-18 |
| www.downtowncs.com | 2/2 | ok 2 | 2026-12-04 |
| www.downtowngreensboro.org | 2/2 | ok 2 | 2026-12-04 |
| www.drlinkcheck.com | 0/2 | http_5xx 2 | never |
| www.e-recht24.de | 2/2 | ok 2 | 2026-11-22 |
| www.easypromosapp.com | 2/2 | ok 2 | 2026-12-04 |
| www.ecwid.com | 2/2 | ok 2 | 2026-12-13 |
| www.educaplay.com | 2/2 | ok 2 | 2026-12-22 |
| www.edweek.org | 2/2 | ok 2 | 2026-12-22 |
| www.enisa.europa.eu | 2/2 | ok 2 | 2026-11-25 |
| www.epa.gov | 2/2 | ok 2 | 2026-11-27 |
| www.expirationreminder.com | 2/2 | ok 2 | 2026-11-23 |
| www.exploretock.com | 0/2 | http_403 2 | never |
| www.find-government-grants.service.gov.uk | 2/2 | ok 2 | 2026-11-28 |
| www.firstinspires.org | 2/2 | ok 2 | 2026-12-15 |
| www.fiverr.com | 0/2 | http_403 2 | never |
| www.fixflo.com | 2/2 | ok 2 | 2026-12-24 |
| www.flexport.com | 2/2 | ok 2 | 2026-12-07 |
| www.flsenate.gov | 1/2 | empty 1, ok 1 | 2026-11-10 |
| www.fmhero.com | 2/2 | ok 2 | 2026-11-27 |
| www.freeagent.com | 2/2 | ok 2 | 2026-11-26 |
| www.frontendmentor.io | 2/2 | ok 2 | 2026-12-23 |
| www.fully-kiosk.com | 2/2 | ok 2 | 2026-12-13 |
| www.get.pelcro.com | 2/2 | ok 2 | 2026-11-29 |
| www.getapp.co.uk | 0/2 | http_403 2 | never |
| www.getapp.com.au | 0/2 | http_403 2 | never |
| www.getly.store | 2/2 | ok 2 | 2026-12-20 |
| www.giftup.com | 2/2 | ok 2 | 2026-12-20 |
| www.gloriafood.com | 2/2 | ok 2 | 2026-12-04 |
| www.goldencarers.com | 0/2 | http_403 2 | never |
| www.goodshuffle.com | 0/2 | empty 2 | never |
| www.goodwinlaw.com | 2/2 | ok 2 | 2026-11-25 |
| www.govtech.com | 2/2 | ok 2 | 2026-11-28 |
| www.grant-genie.ai | 2/2 | ok 2 | 2026-11-28 |
| www.grant-tracker.org | 0/2 | http_5xx 2 | never |
| www.gtlaw.com | 2/2 | ok 2 | 2026-11-25 |
| www.harborcompliance.com | 1/2 | http_404 1, ok 1 | 2026-12-05 |
| www.healthclubmanagement.co.uk | 2/2 | ok 2 | 2026-12-25 |
| www.helperhelper.com | 1/2 | http_404 1, ok 1 | 2026-12-12 |
| www.hklaw.com | 2/2 | ok 2 | 2026-12-18 |
| www.housecallpro.com | 2/2 | ok 2 | 2026-12-11 |
| www.hpso.com | 2/2 | ok 2 | 2026-12-18 |
| www.hubspot.com | 2/2 | ok 2 | 2026-12-23 |
| www.ibtimes.co.uk | 2/2 | ok 2 | 2026-12-20 |
| www.icpsr.umich.edu | 0/2 | http_403 2 | never |
| www.in.gov | 2/2 | ok 2 | 2026-12-24 |
| www.inkstudio.tattoo | 0/2 | empty 2 | never |
| www.inquirer.com | 2/2 | ok 2 | 2026-12-25 |
| www.instructables.com | 1/2 | empty 1, ok 1 | 2026-12-06 |
| www.instrumentl.com | 2/2 | ok 2 | 2026-11-28 |
| www.ird.govt.nz | 1/2 | empty 1, ok 1 | 2026-11-16 |
| www.iris.co.uk | 2/2 | ok 2 | 2026-12-24 |
| www.ispringsolutions.com | 2/2 | ok 2 | 2026-11-24 |
| www.joehandpromotions.com | 2/2 | ok 2 | 2026-12-25 |
| www.kashflow.com | 2/2 | ok 2 | 2026-12-12 |
| www.kidkare.com | 2/2 | ok 2 | 2026-12-05 |
| www.lbc.co.uk | 2/2 | ok 2 | 2026-12-11 |
| www.lcwlegal.com | 1/2 | empty 1, ok 1 | 2026-12-05 |
| www.learndash.com | 0/2 | redirect 2 | never |
| www.lewissilkin.com | 2/2 | ok 2 | 2026-12-25 |
| www.lightspeedhq.com | 2/2 | ok 2 | 2026-12-04 |
| www.llcr.uk | 2/2 | ok 2 | 2026-12-24 |
| www.locable.com | 0/2 | http_403 2 | never |
| www.mclib.info | 2/2 | ok 2 | 2026-12-18 |
| www.meetergo.com | 2/2 | ok 2 | 2026-11-20 |
| www.menaiholidays.co.uk | 1/2 | empty 1, ok 1 | 2026-11-23 |
| www.mettle.co.uk | 1/2 | ok 1, redirect 1 | 2026-12-10 |
| www.microsoft.com | 1/2 | http_5xx 1, ok 1 | 2026-12-22 |
| www.mindbodyonline.com | 1/2 | empty 1, ok 1 | 2026-12-01 |
| www.mofo.com | 2/2 | ok 2 | 2026-12-03 |
| www.momoyoga.com | 2/2 | ok 2 | 2026-11-18 |
| www.moneysense.ca | 2/2 | ok 2 | 2026-12-21 |
| www.mysterymaker.ai | 1/2 | empty 1, ok 1 | 2026-12-19 |
| www.naggingpanda.com | 2/2 | ok 2 | 2026-12-10 |
| www.namecheap.com | 1/2 | ok 1, redirect 1 | 2026-11-25 |
| www.napa.lafco.ca.gov | 2/2 | ok 2 | 2026-11-28 |
| www.nasbaregistry.org | 2/2 | ok 2 | 2026-11-10 |
| www.ndis.gov.au | 0/2 | http_403 2 | never |
| www.ndiscommission.gov.au | 0/2 | http_5xx 2 | never |
| www.netlify.com | 2/2 | ok 2 | 2026-11-25 |
| www.newzenler.com | 1/2 | ok 1, redirect 1 | 2026-12-20 |
| www.notarygadget.com | 2/2 | ok 2 | 2026-12-17 |
| www.notion.com | 2/2 | ok 2 | 2026-11-25 |
| www.nudgesecurity.com | 2/2 | ok 2 | 2026-12-17 |
| www.ocerra.com | 2/2 | ok 2 | 2026-12-18 |
| www.ooida.com | 2/2 | ok 2 | 2026-12-21 |
| www.oracle.com | 1/2 | http_403 1, ok 1 | 2026-12-04 |
| www.painters-online.co.uk | 0/2 | http_403 2 | never |
| www.pandadoc.com | 1/2 | http_404 1, ok 1 | 2026-12-04 |
| www.patma.co.uk | 2/2 | ok 2 | 2026-12-24 |
| www.pdx.edu | 2/2 | ok 2 | 2026-12-02 |
| www.photrio.com | 0/2 | http_403 2 | never |
| www.pkgstats.com | 1/2 | http_5xx 1, ok 1 | 2026-11-29 |
| www.platinumprostudies.com | 1/2 | empty 1, ok 1 | 2026-12-15 |
| www.plugixa.com | 2/2 | ok 2 | 2026-12-22 |
| www.podnikatel.cz | 2/2 | ok 2 | 2026-12-14 |
| www.printables.com | 0/2 | http_403 2 | never |
| www.profileward.com | 1/2 | http_404 1, ok 1 | 2026-11-18 |
| www.programmingfonts.org | 2/2 | ok 2 | 2026-12-18 |
| www.proofofage.org.uk | 2/2 | ok 2 | 2026-12-14 |
| www.ptbocanada.com | 2/2 | ok 2 | 2026-12-04 |
| www.qodo.ai | 2/2 | ok 2 | 2026-12-09 |
| www.reginfo.gov | 1/2 | empty 1, ok 1 | 2026-12-02 |
| www.remindax.com | 2/2 | ok 2 | 2026-12-05 |
| www.reportpundit.com | 2/2 | ok 2 | 2026-11-29 |
| www.retailgazette.co.uk | 1/2 | http_429 1, ok 1 | 2026-11-12 |
| www.reviewcow.com | 0/2 | environment 1, timeout 1 | never |
| www.ringcentral.com | 2/2 | ok 2 | 2026-12-01 |
| www.rosysalonsoftware.com | 2/2 | ok 2 | 2026-12-12 |
| www.rta.qld.gov.au | 1/2 | http_404 1, ok 1 | 2026-12-05 |
| www.rubydoc.info | 0/2 | http_5xx 2 | never |
| www.ruvna.com | 2/2 | ok 2 | 2026-12-05 |
| www.saasant.com | 0/2 | http_404 2 | never |
| www.scholarsapp.com | 0/2 | http_404 2 | never |
| www.securemailmerge.com | 2/2 | ok 2 | 2026-12-01 |
| www.setmore.com | 2/2 | ok 2 | 2026-11-20 |
| www.shopping-cart-migration.com | 0/2 | http_403 2 | never |
| www.shopuploader.com | 2/2 | ok 2 | 2026-11-15 |
| www.shrm.org | 2/2 | ok 2 | 2026-12-14 |
| www.siteground.com | 2/2 | ok 2 | 2026-12-16 |
| www.skool.com | 2/2 | ok 2 | 2026-12-15 |
| www.smartcompany.com.au | 2/2 | ok 2 | 2026-12-25 |
| www.smarterselect.com | 1/2 | http_404 1, ok 1 | 2026-11-24 |
| www.smtp2go.com | 2/2 | ok 2 | 2026-11-11 |
| www.soapmakingforum.com | 0/2 | http_403 2 | never |
| www.softwareadvice.co.uk | 0/2 | http_403 2 | never |
| www.spond.com | 2/2 | ok 2 | 2026-12-01 |
| www.staples.ca | 2/2 | ok 2 | 2026-12-01 |
| www.statefarm.com | 0/2 | empty 1, http_403 1 | never |
| www.stockperformer.com | 2/2 | ok 2 | 2026-12-13 |
| www.strataview.com.au | 2/2 | ok 2 | 2026-12-05 |
| www.subtracker.agency | 1/2 | empty 1, ok 1 | 2026-11-29 |
| www.switchops.ai | 0/2 | empty 2 | never |
| www.talkingretail.com | 2/2 | ok 2 | 2026-12-14 |
| www.tanda.co | 2/2 | ok 2 | 2026-11-16 |
| www.taxjar.com | 2/2 | ok 2 | 2026-12-18 |
| www.teacharcade.com | 2/2 | ok 2 | 2026-12-01 |
| www.teachngo.com | 2/2 | ok 2 | 2026-11-24 |
| www.thecraftmap.com | 2/2 | ok 2 | 2026-12-18 |
| www.theguardian.com | 1/2 | allowlist 1, ok 1 | 2026-12-25 |
| www.theprintspace.co.uk | 2/2 | ok 2 | 2026-11-22 |
| www.therepository.email | 0/2 | http_403 2 | never |
| www.thestar.com.my | 2/2 | ok 2 | 2026-12-25 |
| www.thetruckersreport.com | 2/2 | ok 2 | 2026-12-21 |
| www.tide.co | 1/2 | empty 1, ok 1 | 2026-12-10 |
| www.tiphaus.com | 2/2 | ok 2 | 2026-11-27 |
| www.tpgi.com | 0/2 | redirect 2 | never |
| www.tradifyhq.com | 2/2 | ok 2 | 2026-11-20 |
| www.trainingpeaks.com | 2/2 | ok 2 | 2026-12-08 |
| www.travelers.com | 2/2 | ok 2 | 2026-11-23 |
| www.truckinginfo.com | 2/2 | ok 2 | 2026-12-21 |
| www.trunkinventory.com | 1/2 | ok 1, redirect 1 | 2026-11-29 |
| www.trustradius.com | 0/2 | http_403 2 | never |
| www.tsl.texas.gov | 2/2 | ok 2 | 2026-11-28 |
| www.umaryland.edu | 2/2 | ok 2 | 2026-12-17 |
| www.umkc.edu | 2/2 | ok 2 | 2026-12-17 |
| www.uncannyowl.com | 2/2 | ok 2 | 2026-11-21 |
| www.uniquephoto.com | 2/2 | ok 2 | 2026-12-20 |
| www.uptimia.com | 2/2 | ok 2 | 2026-11-25 |
| www.usehammock.com | 2/2 | ok 2 | 2026-11-26 |
| www.uvm.edu | 2/2 | ok 2 | 2026-12-02 |
| www.vantage.sh | 2/2 | ok 2 | 2026-11-18 |
| www.vidalytics.com | 0/2 | http_429 2 | never |
| www.vinetur.com | 2/2 | ok 2 | 2026-12-18 |
| www.volunteerbadge.com | 2/2 | ok 2 | 2026-11-24 |
| www.waveapps.com | 1/2 | http_404 1, ok 1 | 2026-12-13 |
| www.wawsome.com | 2/2 | ok 2 | 2026-12-04 |
| www.wayground.com | 1/2 | empty 1, ok 1 | 2026-12-22 |
| www.wellnessliving.com | 2/2 | ok 2 | 2026-12-15 |
| www.wetcanvas.com | 0/2 | http_403 2 | never |
| www.widewail.com | 2/2 | ok 2 | 2026-12-18 |
| www.withassured.com | 2/2 | ok 2 | 2026-12-05 |
| www.wlrn.org | 2/2 | ok 2 | 2026-12-22 |
| www.wsbtv.com | 2/2 | ok 2 | 2026-12-04 |
| www.youtube.com | 0/2 | empty 1, redirect 1 | never |
| www.zillow.com | 0/2 | http_403 2 | never |
| yarnspinner.dev | 2/2 | ok 2 | 2026-12-05 |
| youcanbook.me | 1/2 | empty 1, ok 1 | 2026-11-25 |
| zebu.work | 2/2 | ok 2 | 2026-11-18 |
| zeffy.com | 2/2 | ok 2 | 2026-11-24 |
| zenodo.org | 2/2 | ok 2 | 2026-12-02 |
| zonos.com | 2/2 | ok 2 | 2026-12-20 |
| zoom.us | 2/2 | ok 2 | 2026-11-24 |
| 1000freetools.pages.dev | 0/1 | http_404 1 | never |
| 1password.com | 0/1 | empty 1 | never |
| 2027.sigcse-ts.acm.org | 1/1 | ok 1 | 2026-11-25 |
| 2702rebels.github.io | 1/1 | ok 1 | 2026-12-15 |
| 2ndcircuit.leoncountyfl.gov | 1/1 | ok 1 | 2026-12-15 |
| 4163.cupe.ca | 1/1 | ok 1 | 2026-11-25 |
| <store domain withheld: the sold-out product page cited in square community topic 845776> | 1/1 | ok 1 | 2026-11-20 |
| a088b577.hugo-blog-796.pages.dev | 1/1 | ok 1 | 2026-12-18 |
| a11y-checker-guide.datahub.berkeley.edu | 1/1 | ok 1 | 2026-12-02 |
| a11y.quest | 1/1 | ok 1 | 2026-12-01 |
| a11y4developers.uic.edu | 1/1 | ok 1 | 2026-12-01 |
| a11yledger.com | 1/1 | ok 1 | 2026-12-02 |
| a11yproof.pages.dev | 0/1 | environment 1 | never |
| a11ypulse.com | 1/1 | ok 1 | 2026-12-13 |
| a11yship.web.app | 1/1 | ok 1 | 2026-12-11 |
| a2z.tools | 1/1 | ok 1 | 2026-12-12 |
| a4l.org | 1/1 | ok 1 | 2026-12-22 |
| aaif.io | 1/1 | ok 1 | 2026-12-24 |
| aailab.kaist.ac.kr | 1/1 | ok 1 | 2026-12-14 |
| abilitynet.org.uk | 1/1 | ok 1 | 2026-11-29 |
| about.proquest.com | 0/1 | http_403 1 | never |
| about.rdap.org | 1/1 | ok 1 | 2026-12-16 |
| about.readthedocs.com | 1/1 | ok 1 | 2026-11-25 |
| abra-electronics.com | 1/1 | ok 1 | 2026-12-01 |
| abusepreventionsystems.com | 0/1 | http_403 1 | never |
| academylms.net | 1/1 | ok 1 | 2026-12-01 |
| acadle.frill.co | 1/1 | ok 1 | 2026-12-15 |
| acatudy.com | 1/1 | ok 1 | 2026-12-01 |
| accesscomputing.uw.edu | 1/1 | ok 1 | 2026-12-01 |
| accessibility-manual.dwp.gov.uk | 0/1 | http_5xx 1 | never |
| accessibility.arizona.edu | 1/1 | ok 1 | 2026-11-25 |
| accessibility.ecu.edu | 1/1 | ok 1 | 2026-12-19 |
| accessibility.github.com | 1/1 | ok 1 | 2026-12-22 |
| accessibility.iftechfoundation.org | 1/1 | ok 1 | 2026-12-07 |
| accessinghigherground.org | 0/1 | http_403 1 | never |
| accountably.com | 1/1 | ok 1 | 2026-12-05 |
| acquire.com | 0/1 | http_404 1 | never |
| acrobatusers.com | 1/1 | ok 1 | 2026-12-12 |
| acs.org.uk | 0/1 | http_403 1 | never |
| actonline.org | 1/1 | ok 1 | 2026-11-18 |
| adaptive.build | 1/1 | ok 1 | 2026-11-23 |
| adapty.io | 1/1 | ok 1 | 2026-12-01 |
| add-to-calendar-button.com | 1/1 | ok 1 | 2026-12-20 |
| additioapp.com | 1/1 | ok 1 | 2026-11-24 |
| administrator.de | 1/1 | ok 1 | 2026-11-11 |
| adobe.design | 1/1 | ok 1 | 2026-12-11 |
| adventofpuzzles.io | 1/1 | ok 1 | 2026-12-18 |
| adventure-voter.github.io | 1/1 | ok 1 | 2026-12-10 |
| advertisinglaw.fkks.com | 0/1 | redirect 1 | never |
| advertisingweek.com | 1/1 | ok 1 | 2026-12-25 |
| affinity.help | 1/1 | ok 1 | 2026-11-29 |
| afterbuildlabs.com | 1/1 | ok 1 | 2026-12-02 |
| agentclientprotocol.com | 1/1 | ok 1 | 2026-12-18 |
| agentdeals.dev | 1/1 | ok 1 | 2026-11-18 |
| ai-launch-risk-check-public.vercel.app | 1/1 | ok 1 | 2026-12-09 |
| ai-resources.umd.edu | 1/1 | ok 1 | 2026-12-01 |
| ai.google.dev | 0/1 | redirect 1 | never |
| ai.slater.app | 0/1 | http_5xx 1 | never |
| ai.utah.edu | 1/1 | ok 1 | 2026-11-25 |
| airbtics.com | 1/1 | ok 1 | 2026-11-23 |
| airdiff.modernstack.io | 1/1 | ok 1 | 2026-12-23 |
| airroi.com | 1/1 | ok 1 | 2026-11-23 |
| airworthywp.com | 1/1 | ok 1 | 2026-12-16 |
| aistatements.com | 1/1 | ok 1 | 2026-11-26 |
| aiweekly.co | 1/1 | ok 1 | 2026-12-14 |
| allaccessible.org | 1/1 | ok 1 | 2026-12-06 |
| alldokus.com | 0/1 | http_403 1 | never |
| allenstraining.com.au | 1/1 | ok 1 | 2026-11-24 |
| allitservices.com.au | 1/1 | ok 1 | 2026-11-11 |
| allnurses.com | 0/1 | http_403 1 | never |
| allwork.space | 1/1 | ok 1 | 2026-11-25 |
| americanlibrariesmagazine.org | 1/1 | ok 1 | 2026-12-18 |
| americanmedspa.org | 1/1 | ok 1 | 2026-12-18 |
| amilia.com | 1/1 | ok 1 | 2026-12-01 |
| amuselabs.com | 1/1 | ok 1 | 2026-12-04 |
| answers.justia.com | 0/1 | http_403 1 | never |
| api-docs.invoicing.co | 1/1 | ok 1 | 2026-11-19 |
| api.educaplay.com | 1/1 | ok 1 | 2026-12-22 |
| api.geekdo.com | 0/1 | http_404 1 | never |
| api.jotform.com | 1/1 | ok 1 | 2026-12-23 |
| api.parliament.uk | 1/1 | ok 1 | 2026-11-30 |
| api.quickfile.co.uk | 1/1 | ok 1 | 2026-12-17 |
| api.tosdr.org | 0/1 | http_5xx 1 | never |
| app.breezechms.com | 1/1 | ok 1 | 2026-11-28 |
| app.fs.gov.cz | 1/1 | ok 1 | 2026-12-14 |
| app.gohighlevel.com | 0/1 | redirect 1 | never |
| app.gumroad.com | 0/1 | redirect 1 | never |
| app.photosymbols.com | 1/1 | ok 1 | 2026-12-14 |
| app.proxi.co | 1/1 | ok 1 | 2026-12-04 |
| app.smartsheet.com | 0/1 | empty 1 | never |
| app.summitshield.io | 0/1 | empty 1 | never |
| app.unpkg.com | 1/1 | ok 1 | 2026-12-11 |
| app2.boardontrack.com | 1/1 | ok 1 | 2026-11-25 |
| appadvice.com | 0/1 | timeout 1 | never |
| applitools.com | 0/1 | empty 1 | never |
| apps.extensions.modelcontextprotocol.io | 1/1 | ok 1 | 2026-12-24 |
| apps.intuit.com | 0/1 | redirect 1 | never |
| apps.myob.com | 0/1 | allowlist 1 | never |
| appsource.microsoft.com | 0/1 | empty 1 | never |
| appwrite.io | 1/1 | ok 1 | 2026-12-16 |
| archive.bridgesmathart.org | 1/1 | ok 1 | 2026-12-06 |
| ark.sudovanilla.org | 0/1 | http_5xx 1 | never |
| arketa.com | 1/1 | ok 1 | 2026-11-23 |
| arrivy.com | 1/1 | ok 1 | 2026-11-13 |
| artcloud.com | 0/1 | redirect 1 | never |
| ary.wordpress.org | 1/1 | ok 1 | 2026-12-01 |
| aryeo.canny.io | 1/1 | ok 1 | 2026-12-20 |
| ash.org.uk | 1/1 | ok 1 | 2026-12-14 |
| askmycoach-5c0.pages.dev | 1/1 | ok 1 | 2026-12-08 |
| assets.cambridge.org | 1/1 | ok 1 | 2026-12-22 |
| assets.joinblvd.com | 1/1 | ok 1 | 2026-12-18 |
| athenahealth.com | 0/1 | http_403 1 | never |
| athenpro.org | 1/1 | ok 1 | 2026-12-12 |
| athletechnews.com | 1/1 | ok 1 | 2026-11-23 |
| ati.gmu.edu | 1/1 | ok 1 | 2026-11-30 |
| attensi.com | 1/1 | ok 1 | 2026-12-14 |
| aussiechildcarenetwork.com.au | 1/1 | ok 1 | 2026-11-28 |
| austlii.edu.au | 0/1 | http_403 1 | never |
| australiansuper.com | 0/1 | http_403 1 | never |
| authorguide.learnosity.com | 0/1 | http_403 1 | never |
| awesome-table.com | 0/1 | empty 1 | never |
| aws.try.ndx.digital.cabinet-office.gov.uk | 0/1 | timeout 1 | never |
| axes4.com | 1/1 | ok 1 | 2026-12-08 |
| axesslab.com | 1/1 | ok 1 | 2026-12-04 |
| axonbuild.com | 1/1 | ok 1 | 2026-12-06 |
| azed.gov | 0/1 | http_403 1 | never |
| bambuhub.net | 0/1 | http_403 1 | never |
| bandwango.com | 1/1 | ok 1 | 2026-12-04 |
| bankingcrowded.com | 0/1 | redirect 1 | never |
| bankingday.com | 1/1 | ok 1 | 2026-12-25 |
| baptist.org.uk | 0/1 | http_404 1 | never |
| barbercosmo.ca.gov | 0/1 | empty 1 | never |
| base.com | 1/1 | ok 1 | 2026-12-14 |
| bblsystems.github.io | 1/1 | ok 1 | 2026-12-04 |
| bcpcouncil.gov.uk | 1/1 | ok 1 | 2026-11-28 |
| becker.wustl.edu | 0/1 | timeout 1 | never |
| betterimpact.com | 0/1 | http_404 1 | never |
| betterretailing.com | 0/1 | http_403 1 | never |
| bg.wordpress.org | 1/1 | ok 1 | 2026-11-27 |
| bgdf.com | 1/1 | ok 1 | 2026-12-11 |
| bgsu.edu | 1/1 | ok 1 | 2026-12-01 |
| bigideasdb.com | 0/1 | http_429 1 | never |
| bigredconsulting.com | 1/1 | ok 1 | 2026-11-28 |
| billdrpro.featurebase.app | 1/1 | ok 1 | 2026-11-23 |
| billtexts.s3.amazonaws.com | 0/1 | empty 1 | never |
| bitbucket.org | 0/1 | http_404 1 | never |
| bitwarden.com | 1/1 | ok 1 | 2026-11-18 |
| blackbaud.vanillacommunities.com | 0/1 | redirect 1 | never |
| blob.userflow.com | 0/1 | redirect 1 | never |
| blog.accessify.app | 1/1 | ok 1 | 2026-12-04 |
| blog.adobe.com | 1/1 | ok 1 | 2026-12-11 |
| blog.boomlearning.com | 0/1 | redirect 1 | never |
| blog.coupler.io | 1/1 | ok 1 | 2026-11-18 |
| blog.depositphotos.com | 1/1 | ok 1 | 2026-12-13 |
| blog.faire.com | 1/1 | ok 1 | 2026-12-13 |
| blog.gimkit.com | 0/1 | http_404 1 | never |
| blog.goosechase.com | 1/1 | ok 1 | 2026-12-17 |
| blog.n8n.io | 1/1 | ok 1 | 2026-12-16 |
| blog.openreplay.com | 1/1 | ok 1 | 2026-12-15 |
| blog.petpooja.com | 1/1 | ok 1 | 2026-11-23 |
| blog.protrainings.com | 1/1 | ok 1 | 2026-11-24 |
| blog.resy.com | 0/1 | redirect 1 | never |
| blog.squarespace.com | 0/1 | redirect 1 | never |
| blog.sucuri.net | 1/1 | ok 1 | 2026-12-16 |
| blog.symquest.com | 1/1 | ok 1 | 2026-11-11 |
| blog.thebluealliance.com | 1/1 | ok 1 | 2026-12-15 |
| blog.uplisting.io | 0/1 | redirect 1 | never |
| blog.whatsapp.com | 1/1 | ok 1 | 2026-12-19 |
| blog.zenodo.org | 1/1 | ok 1 | 2026-11-25 |
| blogs.chapman.edu | 1/1 | ok 1 | 2026-11-25 |
| blogs.sussex.ac.uk | 1/1 | ok 1 | 2026-12-02 |
| blogs.windows.com | 1/1 | ok 1 | 2026-12-19 |
| bloomberg.nursing.utoronto.ca | 1/1 | ok 1 | 2026-11-25 |
| bluehillslive.azurewebsites.net | 1/1 | ok 1 | 2026-11-24 |
| blvdco-origin.prod.joinblvd.com | 0/1 | environment 1 | never |
| boardgamedesignlab.com | 1/1 | ok 1 | 2026-12-21 |
| boe.gob.es | 0/1 | empty 1 | never |
| boingboing.net | 0/1 | http_403 1 | never |
| bolt.new | 1/1 | ok 1 | 2026-11-25 |
| bookcreator.com | 1/1 | ok 1 | 2026-12-24 |
| booke.ai | 1/1 | ok 1 | 2026-11-26 |
| bookipi-invoice.nolt.io | 0/1 | http_403 1 | never |
| booksautomator.pages.dev | 1/1 | ok 1 | 2026-11-26 |
| booksbackup.com | 1/1 | ok 1 | 2026-11-19 |
| bookschecker.com | 1/1 | ok 1 | 2026-11-26 |
| boomlearning.com | 1/1 | ok 1 | 2026-12-03 |
| breww.com | 1/1 | ok 1 | 2026-11-12 |
| briefglance.com | 1/1 | ok 1 | 2026-12-01 |
| brightsg.com | 1/1 | ok 1 | 2026-11-12 |
| brixx.com | 1/1 | ok 1 | 2026-12-24 |
| bronson.docaccess.com | 0/1 | environment 1 | never |
| broomstargames.itch.io | 1/1 | ok 1 | 2026-12-16 |
| browserstack.com | 1/1 | ok 1 | 2026-12-02 |
| brutallyhonestmicrostock.com | 1/1 | ok 1 | 2026-12-13 |
| btcsoftware.co.uk | 1/1 | ok 1 | 2026-11-21 |
| btcson66-rgb.github.io | 1/1 | ok 1 | 2026-11-25 |
| buffer.com | 1/1 | ok 1 | 2026-11-18 |
| buildmacourse.com | 1/1 | ok 1 | 2026-12-15 |
| buildr-sh.pages.dev | 1/1 | ok 1 | 2026-12-06 |
| bunny.net | 1/1 | ok 1 | 2026-11-24 |
| burrtools.sourceforge.net | 1/1 | ok 1 | 2026-12-06 |
| business.yelp.com | 1/1 | ok 1 | 2026-12-11 |
| businesscenter.podnikatel.cz | 1/1 | ok 1 | 2026-12-14 |
| businesscloud.co.uk | 1/1 | ok 1 | 2026-11-21 |
| busybusy.com | 1/1 | ok 1 | 2026-12-03 |
| buunto.helpscoutdocs.com | 1/1 | ok 1 | 2026-11-22 |
| buy.polar.sh | 0/1 | redirect 1 | never |
| ca.news.yahoo.com | 1/1 | ok 1 | 2026-12-05 |
| ca.trustpilot.com | 1/1 | ok 1 | 2026-12-01 |
| caen.engin.umich.edu | 1/1 | ok 1 | 2026-12-22 |
| cakeequity.com | 1/1 | ok 1 | 2026-12-19 |
| calculus.nipissingu.ca | 0/1 | http_5xx 1 | never |
| calendly.stoplight.io | 1/1 | ok 1 | 2026-11-20 |
| california.public.law | 1/1 | ok 1 | 2026-12-05 |
| candid.org | 1/1 | ok 1 | 2026-11-28 |
| canny-assets.io | 1/1 | ok 1 | 2026-12-04 |
| canva.com | 0/1 | http_403 1 | never |
| canvas.rutgers.edu | 1/1 | ok 1 | 2026-12-16 |
| canvas.ubc.ca | 1/1 | ok 1 | 2026-11-25 |
| capawesome.io | 1/1 | ok 1 | 2026-11-30 |
| capitol.texas.gov | 1/1 | ok 1 | 2026-12-01 |
| capsulecrm.com | 1/1 | ok 1 | 2026-12-13 |
| cardgames.io | 1/1 | ok 1 | 2026-12-18 |
| cardinalatwork.stanford.edu | 1/1 | ok 1 | 2026-11-28 |
| cardioid-lettuce-dkpp.squarespace.com | 0/1 | http_404 1 | never |
| caredence.com | 1/1 | ok 1 | 2026-11-28 |
| careerbridge.wa.gov | 1/1 | ok 1 | 2026-11-21 |
| careers-centralnm-ymca.icims.com | 0/1 | http_404 1 | never |
| careers-mrocorp.icims.com | 0/1 | http_404 1 | never |
| carey.jhu.edu | 1/1 | ok 1 | 2026-11-25 |
| carleton.ca | 1/1 | ok 1 | 2026-11-25 |
| carrd.co | 0/1 | redirect 1 | never |
| carrd.com | 1/1 | ok 1 | 2026-12-13 |
| carta.com | 0/1 | http_403 1 | never |
| caselaw.nationalarchives.gov.uk | 1/1 | ok 1 | 2026-12-07 |
| cashflow-budget.smalldesktools.co.uk | 1/1 | ok 1 | 2026-12-24 |
| cashflowfrog.com | 1/1 | ok 1 | 2026-12-24 |
| casocomply.com | 1/1 | ok 1 | 2026-11-28 |
| casrai.org | 1/1 | ok 1 | 2026-11-28 |
| castos.com | 1/1 | ok 1 | 2026-12-08 |
| catchingnumbers.com | 1/1 | ok 1 | 2026-11-18 |
| catholicjobs.com | 0/1 | http_404 1 | never |
| cc-publicdocs.santa-ana.org | 0/1 | empty 1 | never |
| cchs-it.freshdesk.com | 1/1 | ok 1 | 2026-12-19 |
| cdapress.com | 0/1 | http_403 1 | never |
| cdlpowersuite.com | 1/1 | ok 1 | 2026-11-17 |
| cdn.articulate.com | 1/1 | ok 1 | 2026-11-30 |
| cdn.cdata.com | 1/1 | ok 1 | 2026-11-14 |
| cdn.lawlytics.com | 1/1 | ok 1 | 2026-12-25 |
| cdn.mos.cms.futurecdn.net | 1/1 | ok 1 | 2026-12-12 |
| ce-go.com | 0/1 | empty 1 | never |
| celt.iastate.edu | 0/1 | http_404 1 | never |
| centroassist.com.au | 1/1 | ok 1 | 2026-11-21 |
| changedetection.io | 1/1 | ok 1 | 2026-12-20 |
| changelog.zapiet.com | 1/1 | ok 1 | 2026-12-25 |
| changestoukcompanylaw.campaign.gov.uk | 1/1 | ok 1 | 2026-11-19 |
| chatclash.app | 1/1 | ok 1 | 2026-12-19 |
| chatgate.ai | 1/1 | ok 1 | 2026-11-18 |
| chatthing.ai | 1/1 | ok 1 | 2026-12-15 |
| check.axes4.com | 1/1 | ok 1 | 2026-11-26 |
| chiefdelphi.com | 1/1 | ok 1 | 2026-12-15 |
| choicepaid.com | 1/1 | ok 1 | 2026-11-10 |
| chromium.googlesource.com | 1/1 | ok 1 | 2026-12-01 |
| chuaandleeassociates.com | 1/1 | ok 1 | 2026-12-07 |
| churchhrnetwork.com | 1/1 | ok 1 | 2026-12-19 |
| churchmanagement.ideas.aha.io | 0/1 | empty 1 | never |
| ci-governor-c3ke.onrender.com | 0/1 | http_5xx 1 | never |
| cipp.org.uk | 0/1 | http_403 1 | never |
| circle.so | 1/1 | ok 1 | 2026-11-24 |
| circleci.canny.io | 1/1 | ok 1 | 2026-12-16 |
| citl.indiana.edu | 1/1 | ok 1 | 2026-11-25 |
| civium.com.au | 1/1 | ok 1 | 2026-12-05 |
| clarity.eco | 1/1 | ok 1 | 2026-11-12 |
| classario.featurebase.app | 0/1 | empty 1 | never |
| classbank-feedback.netlify.app | 0/1 | empty 1 | never |
| classbank.com | 1/1 | ok 1 | 2026-12-22 |
| classdojo.com | 1/1 | ok 1 | 2026-12-01 |
| classic.austlii.edu.au | 0/1 | http_403 1 | never |
| classic.drupal.org | 1/1 | ok 1 | 2026-12-24 |
| classic.ptotoday.com | 0/1 | redirect 1 | never |
| classic.skagitcountywa.gov | 1/1 | ok 1 | 2026-11-13 |
| classroomscreen.com | 1/1 | ok 1 | 2026-12-18 |
| cleanupledger.com | 1/1 | ok 1 | 2026-11-26 |
| clearbooks.co.uk | 1/1 | ok 1 | 2026-11-26 |
| clearit.com | 0/1 | empty 1 | never |
| clearitusa.com | 0/1 | redirect 1 | never |
| clearlycomply.org | 1/1 | ok 1 | 2026-11-23 |
| clerk.chat | 1/1 | ok 1 | 2026-12-25 |
| click2houston.com | 1/1 | ok 1 | 2026-11-10 |
| clickorlando.com | 1/1 | ok 1 | 2026-12-22 |
| client.levelaccess.com | 0/1 | http_403 1 | never |
| cloud.info.geotab.com | 1/1 | ok 1 | 2026-12-11 |
| cloud.wikis.utexas.edu | 0/1 | empty 1 | never |
| clueup.fun | 0/1 | empty 1 | never |
| cmotech.uk | 1/1 | ok 1 | 2026-12-23 |
| cms.gov | 1/1 | ok 1 | 2026-12-22 |
| co.wordpress.org | 1/1 | ok 1 | 2026-11-29 |
| coach-welly.canny.io | 1/1 | ok 1 | 2026-12-15 |
| coddy.tech | 0/1 | http_403 1 | never |
| code.golf | 1/1 | ok 1 | 2026-12-12 |
| code.org | 1/1 | ok 1 | 2026-12-02 |
| codeforamerica.org | 1/1 | ok 1 | 2026-11-28 |
| codeforces.com | 0/1 | http_403 1 | never |
| codequiry.com | 1/1 | ok 1 | 2026-11-25 |
| codeteach.featurebase.app | 1/1 | ok 1 | 2026-11-25 |
| codio.com | 0/1 | empty 1 | never |
| coefficient.io | 1/1 | ok 1 | 2026-11-24 |
| cohart.com | 1/1 | ok 1 | 2026-12-18 |
| colorado.edu | 1/1 | ok 1 | 2026-12-01 |
| colororacle.org | 1/1 | ok 1 | 2026-12-11 |
| columbianewsservice.com | 1/1 | ok 1 | 2026-12-25 |
| commercial.stoke.gov.uk | 0/1 | empty 1 | never |
| commission.europa.eu | 1/1 | ok 1 | 2026-12-25 |
| communities.sas.com | 0/1 | http_403 1 | never |
| community.activepieces.com | 1/1 | ok 1 | 2026-12-03 |
| community.airbnb.com | 0/1 | redirect 1 | never |
| community.breww.com | 1/1 | ok 1 | 2026-11-12 |
| community.canva.com | 0/1 | timeout 1 | never |
| community.confessionsofahomeschooler.com | 1/1 | ok 1 | 2026-12-08 |
| community.csteachers.org | 1/1 | ok 1 | 2026-12-01 |
| community.dentally.com | 1/1 | ok 1 | 2026-12-18 |
| community.docusign.com | 1/1 | ok 1 | 2026-12-24 |
| community.ecwid.com | 0/1 | http_404 1 | never |
| community.esri.com | 1/1 | ok 1 | 2026-11-30 |
| community.fabric.microsoft.com | 0/1 | http_403 1 | never |
| community.fiverr.com | 0/1 | empty 1 | never |
| community.foundant.com | 1/1 | ok 1 | 2026-11-24 |
| community.graphisoft.com | 0/1 | http_403 1 | never |
| community.h5p.org | 1/1 | ok 1 | 2026-12-08 |
| community.hmrc.gov.uk | 0/1 | http_5xx 1 | never |
| community.jane.app | 0/1 | redirect 1 | never |
| community.kajabi.com | 0/1 | http_404 1 | never |
| community.lightspeedhq.com | 0/1 | redirect 1 | never |
| community.lodgify.com | 0/1 | http_403 1 | never |
| community.loyverse.com | 0/1 | timeout 1 | never |
| community.podia.com | 0/1 | http_404 1 | never |
| community.render.com | 0/1 | redirect 1 | never |
| community.revenuecat.com | 1/1 | ok 1 | 2026-12-16 |
| community.ringcentral.com | 1/1 | ok 1 | 2026-12-01 |
| community.shipstation.com | 1/1 | ok 1 | 2026-11-30 |
| community.smokeball.com | 1/1 | ok 1 | 2026-12-17 |
| community.spotify.com | 1/1 | ok 1 | 2026-12-17 |
| community.td.org | 1/1 | ok 1 | 2026-11-30 |
| community.teachable.com | 0/1 | http_404 1 | never |
| community.thinkific.com | 0/1 | timeout 1 | never |
| community.tillerhq.com | 0/1 | redirect 1 | never |
| community.usa.canon.com | 0/1 | redirect 1 | never |
| community.vcvrack.com | 1/1 | ok 1 | 2026-12-18 |
| community.webflow.com | 1/1 | ok 1 | 2026-12-23 |
| community.zazzle.com | 1/1 | ok 1 | 2026-12-18 |
| companycam.com | 1/1 | ok 1 | 2026-12-13 |
| conalyz.com | 0/1 | empty 1 | never |
| connect.baiesukkel.co.za | 1/1 | ok 1 | 2026-12-08 |
| connecteam.com | 1/1 | ok 1 | 2026-12-03 |
| consent.studio | 0/1 | http_403 1 | never |
| consultevo.com | 1/1 | ok 1 | 2026-12-15 |
| continue.dev | 0/1 | http_404 1 | never |
| contra.com | 1/1 | ok 1 | 2026-12-10 |
| controlchelp.freshdesk.com | 0/1 | redirect 1 | never |
| conventuslaw.com | 1/1 | ok 1 | 2026-11-25 |
| convertcalculator.com | 1/1 | ok 1 | 2026-11-23 |
| convurter.pages.dev | 1/1 | ok 1 | 2026-12-12 |
| cookie-script.com | 1/1 | ok 1 | 2026-12-21 |
| copilot-crm.canny.io | 0/1 | http_404 1 | never |
| copyright.universityofcalifornia.edu | 1/1 | ok 1 | 2026-11-25 |
| corporate.televisaunivision.com | 1/1 | ok 1 | 2026-12-25 |
| corporate.visa.com | 1/1 | ok 1 | 2026-12-18 |
| counselingcompact.gov | 1/1 | ok 1 | 2026-12-25 |
| coursecheck.com | 1/1 | ok 1 | 2026-11-24 |
| courseengine.ai | 1/1 | ok 1 | 2026-12-08 |
| courses.cs.washington.edu | 0/1 | empty 1 | never |
| cpapracticeadvisor.com | 1/1 | ok 1 | 2026-12-24 |
| cpllearning.com | 1/1 | ok 1 | 2026-12-14 |
| cprenroll.com | 1/1 | ok 1 | 2026-11-24 |
| cpsc.gov | 1/1 | ok 1 | 2026-11-30 |
| cpw.state.co.us:443 | 0/1 | http_404 1 | never |
| cran.r-project.org | 1/1 | ok 1 | 2026-12-20 |
| craready.pages.dev | 1/1 | ok 1 | 2026-11-11 |
| creativecampus.unm.edu | 1/1 | ok 1 | 2026-12-01 |
| creativehub.io | 1/1 | ok 1 | 2026-11-22 |
| creativeresources.threadless.com | 1/1 | ok 1 | 2026-11-22 |
| creativeworkplaces.gov.au | 1/1 | ok 1 | 2026-12-10 |
| crisp.chat | 1/1 | ok 1 | 2026-12-04 |
| croner.co.uk | 1/1 | ok 1 | 2026-11-21 |
| crowdpurr.com | 1/1 | ok 1 | 2026-12-22 |
| cs.thomsonreuters.com | 0/1 | redirect 1 | never |
| cs.uteach.utexas.edu | 1/1 | ok 1 | 2026-11-25 |
| cs.wordpress.org | 1/1 | ok 1 | 2026-12-24 |
| cs50.harvard.edu | 1/1 | ok 1 | 2026-12-01 |
| cse29spring2026.github.io | 1/1 | ok 1 | 2026-11-25 |
| csforall.org | 0/1 | redirect 1 | never |
| ctan.org | 1/1 | ok 1 | 2026-12-22 |
| ctecstorage.blob.core.windows.net | 1/1 | ok 1 | 2026-12-15 |
| ctmirror.org | 1/1 | ok 1 | 2026-12-22 |
| cupe3906.org | 1/1 | ok 1 | 2026-11-25 |
| cushionapp.com | 1/1 | ok 1 | 2026-11-18 |
| customscity.com | 1/1 | ok 1 | 2026-12-07 |
| cutler.portfolio.arts.ubc.ca | 1/1 | ok 1 | 2026-11-25 |
| cuttingforbusiness.com | 0/1 | redirect 1 | never |
| cvdportal.com | 1/1 | ok 1 | 2026-11-11 |
| cyberstock.lol | 1/1 | ok 1 | 2026-12-13 |
| d2itechnology.com | 1/1 | ok 1 | 2026-11-30 |
| dailybruin.com | 1/1 | ok 1 | 2026-11-25 |
| danger.systems | 1/1 | ok 1 | 2026-11-25 |
| danville.ca.gov | 1/1 | ok 1 | 2026-11-28 |
| das.osu.edu | 0/1 | redirect 1 | never |
| dash.uga.edu | 1/1 | ok 1 | 2026-11-30 |
| dash0.com | 1/1 | ok 1 | 2026-12-07 |
| datacram.com | 1/1 | ok 1 | 2026-12-23 |
| datadryad.org | 1/1 | ok 1 | 2026-11-11 |
| dbservices.com | 1/1 | ok 1 | 2026-12-24 |
| dcw.ideas.aha.io | 0/1 | empty 1 | never |
| deck-dive.vercel.app | 1/1 | ok 1 | 2026-12-21 |
| deepmind.google | 1/1 | ok 1 | 2026-12-14 |
| deepnote.com | 1/1 | ok 1 | 2026-12-20 |
| demo.cvdportal.com | 0/1 | redirect 1 | never |
| depositphotos.com | 1/1 | ok 1 | 2026-12-13 |
| deque.com | 0/1 | http_404 1 | never |
| designwithmighty.com | 1/1 | ok 1 | 2026-12-15 |
| dev.freeagent.com | 1/1 | ok 1 | 2026-12-17 |
| dev.math4u.vsb.cz | 0/1 | http_5xx 1 | never |
| devblogs.microsoft.com | 1/1 | ok 1 | 2026-12-23 |
| developer-specs.company-information.service.gov.uk | 1/1 | ok 1 | 2026-12-10 |
| developer.atlassian.com | 1/1 | ok 1 | 2026-12-16 |
| developer.avalara.com | 0/1 | empty 1 | never |
| developer.chrome.com | 1/1 | ok 1 | 2026-12-13 |
| developer.evinced.com | 1/1 | ok 1 | 2026-12-11 |
| developer.nylas.com | 1/1 | ok 1 | 2026-11-18 |
| developer.systeme.io | 1/1 | ok 1 | 2026-12-08 |
| developer.waveapps.com | 0/1 | http_403 1 | never |
| developers.facebook.com | 1/1 | ok 1 | 2026-12-01 |
| developers.faire.com | 0/1 | http_403 1 | never |
| developers.gelato.com | 0/1 | redirect 1 | never |
| developers.intuit.com | 0/1 | http_404 1 | never |
| developers.learndash.com | 1/1 | ok 1 | 2026-12-22 |
| developers.make.com | 1/1 | ok 1 | 2026-11-18 |
| developers.mindbodyonline.com | 1/1 | ok 1 | 2026-11-23 |
| developers.redhat.com | 1/1 | ok 1 | 2026-11-25 |
| developers.zenodo.org | 1/1 | ok 1 | 2026-11-25 |
| devtoolpicks.com | 1/1 | ok 1 | 2026-12-11 |
| df.uzh.ch | 1/1 | ok 1 | 2026-12-09 |
| dhs.maryland.gov | 1/1 | ok 1 | 2026-12-12 |
| dig.cmu.edu | 1/1 | ok 1 | 2026-12-16 |
| digg.com | 1/1 | ok 1 | 2026-12-14 |
| digital-client-solutions.hlc.com | 1/1 | ok 1 | 2026-11-25 |
| digital-client-solutions.hoganlovells.com | 0/1 | redirect 1 | never |
| digital.maryland.gov | 1/1 | ok 1 | 2026-11-28 |
| digital.utah.edu | 0/1 | http_5xx 1 | never |
| digital.va.gov | 1/1 | ok 1 | 2026-12-19 |
| digitaladaption.co.uk | 1/1 | ok 1 | 2026-12-17 |
| digitalpractice.vet | 1/1 | ok 1 | 2026-12-11 |
| digitalpromise.org | 0/1 | http_404 1 | never |
| digitalsynopsis.com | 1/1 | ok 1 | 2026-12-23 |
| digitaltrends.com | 1/1 | ok 1 | 2026-12-25 |
| dinogame.gg | 1/1 | ok 1 | 2026-12-18 |
| disability.tamu.edu | 1/1 | ok 1 | 2026-11-25 |
| disabilityequality.scot | 1/1 | ok 1 | 2026-12-14 |
| disclo.eu | 1/1 | ok 1 | 2026-11-25 |
| discourse.codecombat.com | 0/1 | redirect 1 | never |
| discourse.datamethods.org | 0/1 | empty 1 | never |
| discover-nz.canny.io | 1/1 | ok 1 | 2026-12-19 |
| discover.circle.so | 1/1 | ok 1 | 2026-12-20 |
| discuss.h5p.org | 0/1 | timeout 1 | never |
| distill.io | 1/1 | ok 1 | 2026-12-20 |
| dized.com | 1/1 | ok 1 | 2026-12-21 |
| dk.trustpilot.com | 1/1 | ok 1 | 2026-11-29 |
| dmarc.postmarkapp.com | 1/1 | ok 1 | 2026-11-25 |
| dmarcian.com | 1/1 | ok 1 | 2026-11-25 |
| dngrep.github.io | 1/1 | ok 1 | 2026-12-15 |
| dnyuz.com | 1/1 | ok 1 | 2026-12-21 |
| doc-0s-bg-docstext.googleusercontent.com | 1/1 | ok 1 | 2026-12-23 |
| docaccessible.com | 1/1 | ok 1 | 2026-11-28 |
| dockaccess.org | 1/1 | ok 1 | 2026-11-28 |
| dockets.justia.com | 0/1 | http_403 1 | never |
| docparser.com | 1/1 | ok 1 | 2026-11-19 |
| docs-shpf.bsscommerce.com | 1/1 | ok 1 | 2026-11-20 |
| docs.acquia.com | 1/1 | ok 1 | 2026-12-13 |
| docs.ahaslides.com | 1/1 | ok 1 | 2026-12-22 |
| docs.alpic.ai | 1/1 | ok 1 | 2026-12-24 |
| docs.ams.report-uri.com | 1/1 | ok 1 | 2026-12-02 |
| docs.anthropic.com | 0/1 | redirect 1 | never |
| docs.appetize.io | 1/1 | ok 1 | 2026-12-18 |
| docs.appjetty.com | 1/1 | ok 1 | 2026-11-27 |
| docs.bepinex.dev | 1/1 | ok 1 | 2026-12-18 |
| docs.celigo.com | 0/1 | http_403 1 | never |
| docs.codegra.de | 0/1 | environment 1 | never |
| docs.composio.dev | 1/1 | ok 1 | 2026-12-25 |
| docs.coval.ai | 1/1 | ok 1 | 2026-12-03 |
| docs.cronofy.com | 0/1 | http_404 1 | never |
| docs.cypress.io | 1/1 | ok 1 | 2026-12-08 |
| docs.darktable.org | 1/1 | ok 1 | 2026-12-20 |
| docs.entire.com | 1/1 | ok 1 | 2026-12-07 |
| docs.entire.io | 0/1 | redirect 1 | never |
| docs.expo.dev | 1/1 | ok 1 | 2026-11-30 |
| docs.gumlet.com | 1/1 | ok 1 | 2026-11-24 |
| docs.k-id.com | 1/1 | ok 1 | 2026-11-24 |
| docs.kajabi.com | 0/1 | redirect 1 | never |
| docs.lightburnsoftware.com | 1/1 | ok 1 | 2026-12-01 |
| docs.litellm.ai | 1/1 | ok 1 | 2026-12-01 |
| docs.nextgen.com | 0/1 | http_403 1 | never |
| docs.numbas.org.uk | 1/1 | ok 1 | 2026-11-25 |
| docs.oracle.com | 1/1 | ok 1 | 2026-12-07 |
| docs.overleaf.com | 1/1 | ok 1 | 2026-12-01 |
| docs.patchstack.com | 1/1 | ok 1 | 2026-11-25 |
| docs.patreon.com | 1/1 | ok 1 | 2026-12-06 |
| docs.pawtograder.com | 1/1 | ok 1 | 2026-12-02 |
| docs.port.io | 1/1 | ok 1 | 2026-12-17 |
| docs.qodo.ai | 1/1 | ok 1 | 2026-12-05 |
| docs.renovatebot.com | 1/1 | ok 1 | 2026-12-16 |
| docs.replit.com | 1/1 | ok 1 | 2026-11-25 |
| docs.retellai.com | 1/1 | ok 1 | 2026-12-03 |
| docs.rocket.new | 1/1 | ok 1 | 2026-12-04 |
| docs.runalloy.com | 1/1 | ok 1 | 2026-12-13 |
| docs.saucelabs.com | 1/1 | ok 1 | 2026-12-18 |
| docs.sku.io | 1/1 | ok 1 | 2026-12-13 |
| docs.solidtime.io | 1/1 | ok 1 | 2026-11-18 |
| docs.studiobase.org | 1/1 | ok 1 | 2026-11-18 |
| docs.trykintsugi.com | 1/1 | ok 1 | 2026-12-14 |
| docs.trytalo.com | 1/1 | ok 1 | 2026-12-16 |
| docs.turbowarp.org | 1/1 | ok 1 | 2026-12-13 |
| docs.typingmind.com | 1/1 | ok 1 | 2026-12-15 |
| docs.userflow.com | 0/1 | http_403 1 | never |
| docs.verapdf.org | 1/1 | ok 1 | 2026-11-28 |
| docs.waydev.co | 1/1 | ok 1 | 2026-12-07 |
| docs.weblate.org | 1/1 | ok 1 | 2026-12-02 |
| docs.wistia.com | 1/1 | ok 1 | 2026-12-15 |
| docs.withampersand.com | 1/1 | ok 1 | 2026-11-19 |
| docs.zapier.com | 1/1 | ok 1 | 2026-12-18 |
| docsio.co | 1/1 | ok 1 | 2026-11-25 |
| doculearnapp.com | 0/1 | environment 1 | never |
| dodopayments.com | 1/1 | ok 1 | 2026-11-29 |
| doi.org | 0/1 | redirect 1 | never |
| doit.illinois.gov | 1/1 | ok 1 | 2026-11-28 |
| domainmod.org | 1/1 | ok 1 | 2026-11-18 |
| domino.ai | 1/1 | ok 1 | 2026-12-20 |
| donarus.com | 1/1 | ok 1 | 2026-12-17 |
| dor.mo.gov | 1/1 | ok 1 | 2026-11-26 |
| dor.wa.gov | 1/1 | ok 1 | 2026-12-18 |
| dotcombot.com | 1/1 | ok 1 | 2026-12-13 |
| doublehq.canny.io | 1/1 | ok 1 | 2026-12-24 |
| downloads.nbcc.org | 0/1 | http_5xx 1 | never |
| doyleclayton.co.uk | 1/1 | ok 1 | 2026-11-21 |
| drata.com | 1/1 | ok 1 | 2026-12-07 |
| dredyson.com | 1/1 | ok 1 | 2026-12-01 |
| dres.illinois.edu | 1/1 | ok 1 | 2026-11-30 |
| drexel.edu | 1/1 | ok 1 | 2026-11-25 |
| dribbble.com | 0/1 | http_5xx 1 | never |
| dtei.uci.edu | 0/1 | http_5xx 1 | never |
| easi.its.utoronto.ca | 1/1 | ok 1 | 2026-11-25 |
| easyappsecom.com | 1/1 | ok 1 | 2026-12-04 |
| easydmarc.com | 1/1 | ok 1 | 2026-11-25 |
| easypractice.net | 1/1 | ok 1 | 2026-12-04 |
| easyreadstandard.org | 1/1 | ok 1 | 2026-12-14 |
| ebrotech-web.pages.dev | 1/1 | ok 1 | 2026-12-24 |
| ecampusontario.pressbooks.pub | 0/1 | http_403 1 | never |
| ecoevorxiv.org | 0/1 | empty 1 | never |
| ecom-tools.de | 1/1 | ok 1 | 2026-11-22 |
| ecomm.design | 1/1 | ok 1 | 2026-12-18 |
| ecommerceceo.com | 1/1 | ok 1 | 2026-11-29 |
| ecommercefastlane.com | 1/1 | ok 1 | 2026-12-21 |
| economie.gouv.fr | 0/1 | http_403 1 | never |
| ecosio.com | 0/1 | http_403 1 | never |
| ecosystem.hubspot.com | 1/1 | ok 1 | 2026-11-23 |
| edcal.acsa.org | 1/1 | ok 1 | 2026-12-19 |
| edd.ca.gov | 1/1 | ok 1 | 2026-11-21 |
| edithly.com | 1/1 | ok 1 | 2026-12-18 |
| edjoin.org | 0/1 | http_404 1 | never |
| edtech.uconn.edu | 1/1 | ok 1 | 2026-11-25 |
| edtechimpact.com | 1/1 | ok 1 | 2026-11-24 |
| edtechtools.eee.uci.edu | 1/1 | ok 1 | 2026-11-25 |
| educateme.featurebase.app | 1/1 | ok 1 | 2026-12-01 |
| education.gov.au | 0/1 | http_5xx 1 | never |
| educationexpress.uts.edu.au | 1/1 | ok 1 | 2026-12-15 |
| educationhub.blog.gov.uk | 1/1 | ok 1 | 2026-11-24 |
| edunewsletter.openai.com | 1/1 | ok 1 | 2026-12-14 |
| edutopia.org | 0/1 | empty 1 | never |
| edweek.org | 1/1 | ok 1 | 2026-12-22 |
| eedi.substack.com | 1/1 | ok 1 | 2026-12-08 |
| egazette.gov.in | 0/1 | http_5xx 1 | never |
| elabftw.net | 1/1 | ok 1 | 2026-11-25 |
| elektormagazine.com | 0/1 | redirect 1 | never |
| elementor.com | 1/1 | ok 1 | 2026-12-16 |
| elgl.org | 0/1 | http_403 1 | never |
| employers.org | 0/1 | redirect 1 | never |
| ems.slzusd.org | 1/1 | ok 1 | 2026-12-05 |
| englandkorfball.co.uk | 1/1 | ok 1 | 2026-11-14 |
| entreprendre.service-public.gouv.fr | 1/1 | ok 1 | 2026-11-19 |
| epi.pgcps.org | 1/1 | ok 1 | 2026-11-24 |
| equalentry.com | 1/1 | ok 1 | 2026-12-02 |
| equity.vcu.edu | 1/1 | ok 1 | 2026-12-01 |
| equitymatrix.io | 1/1 | ok 1 | 2026-12-19 |
| er.educause.edu | 0/1 | http_403 1 | never |
| erank.com | 1/1 | ok 1 | 2026-11-29 |
| eseospace.com | 1/1 | ok 1 | 2026-12-02 |
| esl-buzzer-game-systems.com | 1/1 | ok 1 | 2026-12-01 |
| esremedia.co.uk | 1/1 | ok 1 | 2026-12-11 |
| ethyca.github.io | 1/1 | ok 1 | 2026-11-25 |
| etsy-printify-profit-scanner.vercel.app | 1/1 | ok 1 | 2026-11-29 |
| eureka.md | 1/1 | ok 1 | 2026-12-05 |
| evalato.com | 1/1 | ok 1 | 2026-11-24 |
| evalmee.com | 1/1 | ok 1 | 2026-12-08 |
| events.aarp.org | 1/1 | ok 1 | 2026-12-18 |
| everfit.canny.io | 1/1 | ok 1 | 2026-12-20 |
| everpass.com | 1/1 | ok 1 | 2026-12-25 |
| evidence.nihr.ac.uk | 1/1 | ok 1 | 2026-12-19 |
| evidenttrail.com | 0/1 | empty 1 | never |
| evilmartians.com | 1/1 | ok 1 | 2026-12-05 |
| evinced.com | 1/1 | ok 1 | 2026-12-11 |
| evolutionplatform.poolwerx.com.au | 0/1 | redirect 1 | never |
| exam.net | 1/1 | ok 1 | 2026-11-25 |
| example.com | 1/1 | ok 1 | 2026-11-26 |
| experienceleague.adobe.com | 1/1 | ok 1 | 2026-12-12 |
| expirity.io | 1/1 | ok 1 | 2026-12-16 |
| explore.gocanvas.com | 1/1 | ok 1 | 2026-12-11 |
| explorers.toxicode.fr | 1/1 | ok 1 | 2026-12-24 |
| exploretock.com | 0/1 | http_403 1 | never |
| exponentphilanthropy.org | 1/1 | ok 1 | 2026-11-24 |
| export-community.ebay.com | 1/1 | ok 1 | 2026-12-20 |
| exportfeed.helpscoutdocs.com | 0/1 | redirect 1 | never |
| extendedforms.io | 1/1 | ok 1 | 2026-12-22 |
| exul-deus.itch.io | 0/1 | http_404 1 | never |
| eyesightsimulator.com | 1/1 | ok 1 | 2026-12-18 |
| eyfs.info | 1/1 | ok 1 | 2026-11-28 |
| factorial.it | 1/1 | ok 1 | 2026-12-01 |
| faq.saloniq.com | 1/1 | ok 1 | 2026-12-24 |
| fata.dev | 1/1 | ok 1 | 2026-12-23 |
| fatchickenstudios.gitbook.io | 1/1 | ok 1 | 2026-12-20 |
| fazier.com | 1/1 | ok 1 | 2026-11-18 |
| fda.gov | 0/1 | http_404 1 | never |
| features.wpamelia.com | 0/1 | http_403 1 | never |
| feedback.beacons.ai | 0/1 | http_403 1 | never |
| feedback.benchapp.com | 1/1 | ok 1 | 2026-12-12 |
| feedback.donorbox.org | 0/1 | timeout 1 | never |
| feedback.getweave.com | 0/1 | http_403 1 | never |
| feedback.givebutter.com | 0/1 | timeout 1 | never |
| feedback.heartbeat.chat | 0/1 | http_404 1 | never |
| feedback.pixellu.com | 0/1 | redirect 1 | never |
| feedback.plausible.io | 0/1 | http_403 1 | never |
| feedback.rehabguru.com | 1/1 | ok 1 | 2026-12-04 |
| feedback.vagaro.com | 0/1 | redirect 1 | never |
| feedback.vendasta.com | 1/1 | ok 1 | 2026-12-18 |
| feedback.weareindy.com | 0/1 | http_404 1 | never |
| feedback.withmoxie.com | 0/1 | http_404 1 | never |
| feedbagel.com | 1/1 | ok 1 | 2026-12-01 |
| fightspam-combattrelepourriel.ised-isde.canada.ca | 1/1 | ok 1 | 2026-11-24 |
| figsflow.com | 1/1 | ok 1 | 2026-12-10 |
| fileinfo.com | 1/1 | ok 1 | 2026-12-08 |
| filexfer.ups.com | 1/1 | ok 1 | 2026-12-18 |
| financial-cents.com | 1/1 | ok 1 | 2026-12-03 |
| financnisprava.gov.cz | 1/1 | ok 1 | 2026-12-14 |
| findstack.com | 0/1 | http_403 1 | never |
| finitestate.io | 0/1 | timeout 1 | never |
| fitsmallbusiness.com | 0/1 | http_403 1 | never |
| fiveoak.com | 1/1 | ok 1 | 2026-12-18 |
| fiverr.com | 0/1 | http_403 1 | never |
| fivestarping.com | 1/1 | ok 1 | 2026-12-18 |
| fleximize.com | 1/1 | ok 1 | 2026-12-24 |
| flowingdata.com | 0/1 | http_403 1 | never |
| fmforums.com | 1/1 | ok 1 | 2026-12-24 |
| folksy.uservoice.com | 1/1 | ok 1 | 2026-12-20 |
| fontalternatives.com | 1/1 | ok 1 | 2026-12-12 |
| foodbanknews.org | 1/1 | ok 1 | 2026-12-12 |
| forecourttrader.co.uk | 0/1 | http_404 1 | never |
| forge.apps.education.fr | 1/1 | ok 1 | 2026-12-24 |
| form-990-prep.pages.dev | 0/1 | allowlist 1 | never |
| form.collegeboard.org | 1/1 | ok 1 | 2026-11-25 |
| formsite.com | 1/1 | ok 1 | 2026-12-23 |
| formspree.io | 1/1 | ok 1 | 2026-11-25 |
| formwatch.app | 1/1 | ok 1 | 2026-11-25 |
| forum.babylonjs.com | 1/1 | ok 1 | 2026-12-01 |
| forum.blocsapp.com | 1/1 | ok 1 | 2026-11-18 |
| forum.codingame.com | 1/1 | ok 1 | 2026-12-01 |
| forum.companieshouse.gov.uk | 1/1 | ok 1 | 2026-12-24 |
| forum.devontechnologies.com | 0/1 | redirect 1 | never |
| forum.elektronauts.com | 0/1 | environment 1 | never |
| forum.exercism.org | 0/1 | redirect 1 | never |
| forum.gitlab.com | 1/1 | ok 1 | 2026-12-16 |
| forum.gnucash.org | 0/1 | empty 1 | never |
| forum.heatinghelp.com | 1/1 | ok 1 | 2026-11-13 |
| forum.howtoforge.com | 0/1 | http_403 1 | never |
| forum.moodle.org | 0/1 | timeout 1 | never |
| forum.odrive.com | 1/1 | ok 1 | 2026-11-18 |
| forum.openwrt.org | 0/1 | http_429 1 | never |
| forum.pkp.sfu.ca | 0/1 | empty 1 | never |
| forum.ratatui.rs | 1/1 | ok 1 | 2026-11-28 |
| forum.sambapos.com | 1/1 | ok 1 | 2026-12-04 |
| forum.thirtybees.com | 1/1 | ok 1 | 2026-11-22 |
| forum.threesixtygiving.org | 1/1 | ok 1 | 2026-11-28 |
| forum.tutorcruncher.com | 0/1 | timeout 1 | never |
| forum.vcvrack.com | 0/1 | http_5xx 1 | never |
| forums.foundryvtt.com | 0/1 | environment 1 | never |
| forums.landlordzone.co.uk | 0/1 | http_404 1 | never |
| forums.moneysavingexpert.com | 1/1 | ok 1 | 2026-11-26 |
| forums.opendental.com | 0/1 | environment 1 | never |
| forums.raspberrypi.com | 1/1 | ok 1 | 2026-12-01 |
| forums.redflagdeals.com | 0/1 | redirect 1 | never |
| forums.studentdoctor.net | 0/1 | empty 1 | never |
| forums.submit.shutterstock.com | 0/1 | redirect 1 | never |
| foss.heptapod.net | 0/1 | empty 1 | never |
| fotoowl.ai | 1/1 | ok 1 | 2026-12-20 |
| foundryvtt.com | 1/1 | ok 1 | 2026-12-12 |
| fourthwall.com | 1/1 | ok 1 | 2026-12-20 |
| framer.com | 1/1 | ok 1 | 2026-12-23 |
| franklinoit.atlassian.net | 0/1 | empty 1 | never |
| freedom251.com | 1/1 | ok 1 | 2026-12-12 |
| freetier-sentinel.dev | 1/1 | ok 1 | 2026-11-18 |
| freshlearn.com | 1/1 | ok 1 | 2026-11-24 |
| frontdeskreview.com | 1/1 | ok 1 | 2026-11-18 |
| frontendmasters.com | 0/1 | redirect 1 | never |
| fsm.workiz.com | 1/1 | ok 1 | 2026-12-10 |
| ftp.fau.de | 1/1 | ok 1 | 2026-12-24 |
| fuhrmanator.github.io | 0/1 | http_404 1 | never |
| funding.scot | 1/1 | ok 1 | 2026-11-28 |
| fundingeye.substack.com | 1/1 | ok 1 | 2026-11-28 |
| fusionwebclinic.uservoice.com | 0/1 | http_404 1 | never |
| fynesite.com | 1/1 | ok 1 | 2026-12-11 |
| gaad.foundation | 1/1 | ok 1 | 2026-12-07 |
| gamedeveloper.com | 1/1 | ok 1 | 2026-12-25 |
| gamelab.freeflarum.com | 0/1 | empty 1 | never |
| gamingonlinux.com | 1/1 | ok 1 | 2026-11-29 |
| gamiotics.com | 1/1 | ok 1 | 2026-12-10 |
| gandalf.lakera.ai | 0/1 | redirect 1 | never |
| gatherup.com | 1/1 | ok 1 | 2026-12-18 |
| gdpr-info.eu | 1/1 | ok 1 | 2026-12-18 |
| geekbot.com | 1/1 | ok 1 | 2026-11-25 |
| generalistprogrammer.com | 1/1 | ok 1 | 2026-12-18 |
| get.menufy.com | 1/1 | ok 1 | 2026-12-04 |
| getapp.com | 0/1 | http_403 1 | never |
| getbcs.com | 1/1 | ok 1 | 2026-11-12 |
| getesapaid.com | 1/1 | ok 1 | 2026-11-10 |
| getprecheck.io | 1/1 | ok 1 | 2026-12-16 |
| getsquire.com | 1/1 | ok 1 | 2026-11-12 |
| getstreamline.com | 1/1 | ok 1 | 2026-11-28 |
| gettingstarted.tutorbird.com | 0/1 | http_5xx 1 | never |
| getvela.com | 1/1 | ok 1 | 2026-11-10 |
| getweeklyupdate.com | 0/1 | http_5xx 1 | never |
| gh.io | 0/1 | redirect 1 | never |
| ghlweekly.com | 1/1 | ok 1 | 2026-12-17 |
| gigbuilder.com | 1/1 | ok 1 | 2026-12-01 |
| ginkoflorist.pages.dev | 1/1 | ok 1 | 2026-11-13 |
| gitcode.com | 0/1 | http_403 1 | never |
| givingarc.com | 1/1 | ok 1 | 2026-12-05 |
| gloria-food.storekit.com | 0/1 | environment 1 | never |
| go.appsumo.com | 1/1 | ok 1 | 2026-11-18 |
| go.boarddocs.com | 0/1 | http_403 1 | never |
| go.canvas.duke.edu | 1/1 | ok 1 | 2026-11-25 |
| go.dat.com | 1/1 | ok 1 | 2026-12-21 |
| go.ressiosoftware.com | 0/1 | http_404 1 | never |
| go.stepupforstudents.org | 1/1 | ok 1 | 2026-12-22 |
| go.trunkinventory.com | 0/1 | redirect 1 | never |
| gofile.co.uk | 0/1 | http_403 1 | never |
| goldencarers.com | 0/1 | http_403 1 | never |
| goodrag.design | 1/1 | ok 1 | 2026-12-23 |
| goodstrata.com.au | 1/1 | ok 1 | 2026-12-12 |
| googleapis.github.io | 1/1 | ok 1 | 2026-11-27 |
| googlesamples.github.io | 1/1 | ok 1 | 2026-12-11 |
| goshippo.com | 1/1 | ok 1 | 2026-12-18 |
| gosnappy.io | 1/1 | ok 1 | 2026-12-04 |
| gotranscript.com | 1/1 | ok 1 | 2026-11-10 |
| govably.com | 1/1 | ok 1 | 2026-11-28 |
| governancedocs.com | 1/1 | ok 1 | 2026-11-23 |
| grabreceipts.com | 1/1 | ok 1 | 2026-12-03 |
| grad.illinois.edu | 1/1 | ok 1 | 2026-12-01 |
| grad.ncsu.edu | 1/1 | ok 1 | 2026-12-01 |
| grad.uw.edu | 1/1 | ok 1 | 2026-11-25 |
| grad.uwo.ca | 1/1 | ok 1 | 2026-11-25 |
| grade.us | 1/1 | ok 1 | 2026-11-27 |
| gradescope-autograders.readthedocs.io | 1/1 | ok 1 | 2026-12-02 |
| gradsch.osu.edu | 1/1 | ok 1 | 2026-12-01 |
| gradschool.cornell.edu | 0/1 | http_404 1 | never |
| gradschool.utah.edu | 1/1 | ok 1 | 2026-12-01 |
| grafana.com | 1/1 | ok 1 | 2026-12-16 |
| grantpipe-site.pages.dev | 0/1 | environment 1 | never |
| grantwatch.com | 0/1 | http_403 1 | never |
| graphene-edu.com | 1/1 | ok 1 | 2026-11-10 |
| grcsolutions.io | 1/1 | ok 1 | 2026-11-23 |
| greatwordhouse.com | 1/1 | ok 1 | 2026-12-15 |
| greptile.com | 1/1 | ok 1 | 2026-11-25 |
| groundcrew.pricepilot.cloud | 1/1 | ok 1 | 2026-12-02 |
| guide.runestone.academy | 1/1 | ok 1 | 2026-11-25 |
| guidepup.github.io | 0/1 | http_404 1 | never |
| guides.gradescope.com | 0/1 | http_403 1 | never |
| gymdesk.com | 1/1 | ok 1 | 2026-11-23 |
| h10y.github.io | 1/1 | ok 1 | 2026-11-25 |
| h30434.www3.hp.com | 0/1 | http_403 1 | never |
| hacker-news.firebaseio.com | 1/1 | ok 1 | 2026-11-24 |
| hackernoon.com | 1/1 | ok 1 | 2026-12-09 |
| haflarental.com | 1/1 | ok 1 | 2026-11-18 |
| hallmaster.co.uk | 1/1 | ok 1 | 2026-12-19 |
| hamming.ai | 1/1 | ok 1 | 2026-12-03 |
| handbook.la-archdiocese.org | 0/1 | redirect 1 | never |
| hbkcpa.com | 0/1 | redirect 1 | never |
| hbkgroup.com | 1/1 | ok 1 | 2026-11-23 |
| health.hawaii.gov | 1/1 | ok 1 | 2026-11-20 |
| healthchecks.io | 1/1 | ok 1 | 2026-11-25 |
| heardbysevenrooms.substack.com | 1/1 | ok 1 | 2026-12-25 |
| hello.showmojo.com | 1/1 | ok 1 | 2026-11-13 |
| hellobonsai.com | 1/1 | ok 1 | 2026-11-25 |
| hellobooks.ai | 1/1 | ok 1 | 2026-12-07 |
| help-cpllearning.theaccessgroup.com | 0/1 | http_404 1 | never |
| help-donorfy.theaccessgroup.com | 1/1 | ok 1 | 2026-11-14 |
| help-iris.co.uk | 1/1 | ok 1 | 2026-12-17 |
| help-lightyear.theaccessgroup.com | 0/1 | http_404 1 | never |
| help.amilia.com | 1/1 | ok 1 | 2026-11-28 |
| help.apprenticeships.education.gov.uk | 0/1 | http_403 1 | never |
| help.archive.org | 1/1 | ok 1 | 2026-11-24 |
| help.artgalleria.com | 1/1 | ok 1 | 2026-12-18 |
| help.artplacer.com | 1/1 | ok 1 | 2026-12-18 |
| help.athenahealth.com | 1/1 | ok 1 | 2026-11-28 |
| help.bookingkoala.com | 1/1 | ok 1 | 2026-12-25 |
| help.buildern.com | 1/1 | ok 1 | 2026-11-23 |
| help.buildpass.ai | 1/1 | ok 1 | 2026-11-12 |
| help.cakeequity.com | 1/1 | ok 1 | 2026-12-19 |
| help.claris.com | 1/1 | ok 1 | 2026-12-24 |
| help.doublehq.com | 1/1 | ok 1 | 2026-11-26 |
| help.dreamhost.com | 1/1 | ok 1 | 2026-12-16 |
| help.elearningindustry.com | 1/1 | ok 1 | 2026-11-24 |
| help.eventeny.com | 1/1 | ok 1 | 2026-12-20 |
| help.everpass.com | 0/1 | http_403 1 | never |
| help.exportfeed.com | 1/1 | ok 1 | 2026-12-13 |
| help.fareharbor.com | 0/1 | http_403 1 | never |
| help.fergus.com | 1/1 | ok 1 | 2026-11-12 |
| help.formspree.io | 1/1 | ok 1 | 2026-11-25 |
| help.geekbot.com | 1/1 | ok 1 | 2026-11-25 |
| help.getbento.com | 1/1 | ok 1 | 2026-12-04 |
| help.gigsalad.com | 1/1 | ok 1 | 2026-12-01 |
| help.gitkraken.com | 1/1 | ok 1 | 2026-12-16 |
| help.gradescope.com | 1/1 | ok 1 | 2026-12-09 |
| help.headway.co | 0/1 | http_403 1 | never |
| help.instrumentl.com | 1/1 | ok 1 | 2026-11-24 |
| help.jackrabbitclass.com | 0/1 | empty 1 | never |
| help.joinzipper.com | 1/1 | ok 1 | 2026-11-18 |
| help.landlordstudio.com | 1/1 | ok 1 | 2026-11-12 |
| help.latchel.com | 1/1 | ok 1 | 2026-11-19 |
| help.litlab.ai | 1/1 | ok 1 | 2026-12-15 |
| help.livexp.com | 1/1 | ok 1 | 2026-12-15 |
| help.marconet.com | 1/1 | ok 1 | 2026-11-11 |
| help.metricool.com | 1/1 | ok 1 | 2026-11-27 |
| help.mytime.com | 1/1 | ok 1 | 2026-12-04 |
| help.nostressaccounting.com | 1/1 | ok 1 | 2026-12-07 |
| help.onpay.com | 0/1 | http_403 1 | never |
| help.orderingplus.com | 1/1 | ok 1 | 2026-12-04 |
| help.parcel.royalmail.com | 0/1 | http_403 1 | never |
| help.patriotsoftware.com | 1/1 | ok 1 | 2026-12-17 |
| help.pay.com.au | 0/1 | http_403 1 | never |
| help.planningcenter.com | 1/1 | ok 1 | 2026-12-12 |
| help.podia.com | 0/1 | http_404 1 | never |
| help.powerschool.com | 0/1 | redirect 1 | never |
| help.productive.io | 1/1 | ok 1 | 2026-11-18 |
| help.projectworks.com | 1/1 | ok 1 | 2026-11-18 |
| help.propertymeld.com | 0/1 | http_403 1 | never |
| help.referralcandy.com | 1/1 | ok 1 | 2026-11-27 |
| help.reviewflowz.com | 1/1 | ok 1 | 2026-12-18 |
| help.rocketmoney.com | 1/1 | ok 1 | 2026-11-29 |
| help.safetyculture.com | 0/1 | redirect 1 | never |
| help.salonized.com | 1/1 | ok 1 | 2026-12-24 |
| help.sendowl.com | 1/1 | ok 1 | 2026-12-20 |
| help.spond.com | 1/1 | ok 1 | 2026-12-01 |
| help.staffology.co.uk | 0/1 | http_5xx 1 | never |
| help.surveymonkey.com | 1/1 | ok 1 | 2026-12-23 |
| help.taxdome.com | 0/1 | http_403 1 | never |
| help.timetopet.com | 1/1 | ok 1 | 2026-12-25 |
| help.triplogmileage.com | 0/1 | redirect 1 | never |
| help.tripworks.com | 0/1 | http_404 1 | never |
| help.tryinteract.com | 1/1 | ok 1 | 2026-12-22 |
| help.typeform.com | 0/1 | http_403 1 | never |
| help.wpamelia.com | 0/1 | http_404 1 | never |
| help.zenamu.com | 1/1 | ok 1 | 2026-11-24 |
| helpcenter.websitex5.com | 0/1 | http_403 1 | never |
| helperhelper.com | 1/1 | ok 1 | 2026-12-12 |
| helpsupport.redcross.ca | 0/1 | http_403 1 | never |
| heronixedu.netlify.app | 0/1 | redirect 1 | never |
| hexapole.com | 1/1 | ok 1 | 2026-12-15 |
| hia.com.au | 1/1 | ok 1 | 2026-11-23 |
| hiddenbooks.nationalbooktokens.com | 1/1 | ok 1 | 2026-12-25 |
| higheredav.com | 1/1 | ok 1 | 2026-11-25 |
| hilucy.com | 1/1 | ok 1 | 2026-12-20 |
| hireaniner.charlotte.edu | 0/1 | empty 1 | never |
| hitconsultant.net | 1/1 | ok 1 | 2026-12-25 |
| hlgrowthpartner.com | 1/1 | ok 1 | 2026-12-15 |
| home.treasury.gov | 1/1 | ok 1 | 2026-12-22 |
| honesttaskers.com | 1/1 | ok 1 | 2026-11-28 |
| hookdeck.com | 1/1 | ok 1 | 2026-12-10 |
| hovn.app | 1/1 | ok 1 | 2026-11-24 |
| hr.fcoe.org | 1/1 | ok 1 | 2026-12-19 |
| hub.jupyter.org | 1/1 | ok 1 | 2026-12-23 |
| hubbardswim.helpjuice.com | 0/1 | redirect 1 | never |
| hundred.org | 0/1 | http_404 1 | never |
| hvacaudit.pages.dev | 1/1 | ok 1 | 2026-11-27 |
| hyperaudio.github.io | 1/1 | ok 1 | 2026-12-15 |
| i9everywhere.com | 1/1 | ok 1 | 2026-12-14 |
| ibo.wordpress.org | 1/1 | ok 1 | 2026-12-01 |
| ice.gov | 1/1 | ok 1 | 2026-12-14 |
| iceb.org | 1/1 | ok 1 | 2026-12-23 |
| icer2026.acm.org | 1/1 | ok 1 | 2026-11-25 |
| ideas.ringcentral.com | 1/1 | ok 1 | 2026-12-01 |
| ideas.webpt.com | 0/1 | http_404 1 | never |
| ie.trustpilot.com | 1/1 | ok 1 | 2026-12-01 |
| ielts.org | 1/1 | ok 1 | 2026-12-22 |
| ies.ed.gov | 1/1 | ok 1 | 2026-12-01 |
| ifttt.com | 0/1 | redirect 1 | never |
| ikhya.com | 1/1 | ok 1 | 2026-12-08 |
| impostergame.ai | 1/1 | ok 1 | 2026-12-18 |
| impostergame.itch.io | 1/1 | ok 1 | 2026-12-18 |
| impostergame.net | 1/1 | ok 1 | 2026-12-18 |
| imposterwords.com | 1/1 | ok 1 | 2026-12-18 |
| imse.com | 1/1 | ok 1 | 2026-12-15 |
| inboxreads.co | 1/1 | ok 1 | 2026-12-20 |
| inclunet.github.io | 0/1 | empty 1 | never |
| indesign.uservoice.com | 1/1 | ok 1 | 2026-11-30 |
| indexbraille.com | 1/1 | ok 1 | 2026-12-05 |
| indiehackers.com | 0/1 | http_403 1 | never |
| info.nookal.com | 1/1 | ok 1 | 2026-11-21 |
| info.usablenet.com | 1/1 | ok 1 | 2026-11-26 |
| infocanvas.upenn.edu | 1/1 | ok 1 | 2026-11-25 |
| informationsecurity.iu.edu | 1/1 | ok 1 | 2026-11-25 |
| inpublishing.co.uk | 1/1 | ok 1 | 2026-11-30 |
| insightfulaccountant.com | 1/1 | ok 1 | 2026-11-19 |
| internal.lowercolumbia.edu | 0/1 | http_5xx 1 | never |
| intopia.digital | 1/1 | ok 1 | 2026-11-30 |
| intuitdeveloper.github.io | 0/1 | http_404 1 | never |
| investors.intuit.com | 1/1 | ok 1 | 2026-11-26 |
| invoicequickly.com | 1/1 | ok 1 | 2026-11-18 |
| invoicesherpa.com | 1/1 | ok 1 | 2026-11-19 |
| iofm.com | 0/1 | http_403 1 | never |
| iosdevweekly.com | 1/1 | ok 1 | 2026-11-29 |
| is.wordpress.org | 1/1 | ok 1 | 2026-11-21 |
| isolution.org | 1/1 | ok 1 | 2026-12-16 |
| it.nc.gov | 1/1 | ok 1 | 2026-11-30 |
| it.osu.edu | 1/1 | ok 1 | 2026-11-26 |
| it.wordpress.org | 1/1 | ok 1 | 2026-12-01 |
| itali.uq.edu.au | 1/1 | ok 1 | 2026-11-25 |
| itbrief.co.nz | 1/1 | ok 1 | 2026-11-20 |
| iterm2.com | 1/1 | ok 1 | 2026-12-11 |
| its.umich.edu | 0/1 | http_403 1 | never |
| jackrabbittech.com | 1/1 | ok 1 | 2026-12-08 |
| javascript.plainenglish.io | 0/1 | http_5xx 1 | never |
| jcetf.org | 1/1 | ok 1 | 2026-11-24 |
| jentic.com | 1/1 | ok 1 | 2026-11-22 |
| jeopardylabs.com | 1/1 | ok 1 | 2026-12-19 |
| jetformbuilder.com | 1/1 | ok 1 | 2026-12-23 |
| jira.atlassian.com | 1/1 | ok 1 | 2026-12-16 |
| jobadder.com | 1/1 | ok 1 | 2026-12-03 |
| jobs.hireheroesusa.org | 0/1 | http_403 1 | never |
| jobs.lever.co | 0/1 | http_404 1 | never |
| jobs.workable.com | 0/1 | http_404 1 | never |
| joinmya.com | 1/1 | ok 1 | 2026-12-24 |
| judge.me | 0/1 | http_403 1 | never |
| jules.google | 1/1 | ok 1 | 2026-11-18 |
| jupyterbook.org | 1/1 | ok 1 | 2026-12-02 |
| justia.com | 0/1 | http_403 1 | never |
| k-id.com | 1/1 | ok 1 | 2026-11-30 |
| k12.helperhelper.com | 1/1 | ok 1 | 2026-11-24 |
| k12.ncseaa.edu | 1/1 | ok 1 | 2026-12-01 |
| k1x.io | 1/1 | ok 1 | 2026-12-05 |
| kambium.net | 1/1 | ok 1 | 2026-12-23 |
| katanamrp.com | 1/1 | ok 1 | 2026-11-22 |
| kb.7shifts.com | 0/1 | http_403 1 | never |
| kb.astate.edu | 1/1 | ok 1 | 2026-11-25 |
| kb.blackbaud.com | 0/1 | http_403 1 | never |
| kb.yourdolphin.com | 0/1 | redirect 1 | never |
| keeperapp.canny.io | 0/1 | http_404 1 | never |
| keito.ai | 1/1 | ok 1 | 2026-11-18 |
| kevinmd.com | 1/1 | ok 1 | 2026-12-05 |
| keygen.sh | 1/1 | ok 1 | 2026-11-29 |
| kickofflabs.com | 1/1 | ok 1 | 2026-12-20 |
| kidsafe.com | 1/1 | ok 1 | 2026-11-24 |
| kidsontheyard.com | 1/1 | ok 1 | 2026-12-01 |
| kit.com | 1/1 | ok 1 | 2026-12-20 |
| kittl.com | 1/1 | ok 1 | 2026-12-18 |
| kiwix.lema.org | 0/1 | http_403 1 | never |
| knowki.app | 1/1 | ok 1 | 2026-12-17 |
| knowledge.kaltura.com | 1/1 | ok 1 | 2026-12-17 |
| knowledge.redcrossfirstaidtraining.co.uk | 1/1 | ok 1 | 2026-11-24 |
| kourses.com | 1/1 | ok 1 | 2026-12-08 |
| kpmg.com | 1/1 | ok 1 | 2026-12-21 |
| kqed.org | 1/1 | ok 1 | 2026-12-19 |
| krillion-endless.vercel.app | 1/1 | ok 1 | 2026-12-21 |
| kristineneildesign.squarespace.com | 1/1 | ok 1 | 2026-12-22 |
| ktslaw.com | 1/1 | ok 1 | 2026-12-01 |
| kulqiz.pages.dev | 1/1 | ok 1 | 2026-11-18 |
| kuriko.dev | 1/1 | ok 1 | 2026-12-17 |
| labarchives.com | 1/1 | ok 1 | 2026-11-25 |
| labor.delaware.gov | 1/1 | ok 1 | 2026-12-17 |
| labor.maryland.gov | 1/1 | ok 1 | 2026-12-24 |
| labquiz.readthedocs.io | 1/1 | ok 1 | 2026-11-25 |
| lamaquina.studio | 1/1 | ok 1 | 2026-11-20 |
| lampyra.dev | 1/1 | ok 1 | 2026-12-15 |
| lancaster.gov.uk | 1/1 | ok 1 | 2026-12-05 |
| landing-bwz.pages.dev | 1/1 | ok 1 | 2026-11-18 |
| landing-page.photobiz.com | 1/1 | ok 1 | 2026-12-20 |
| landolio.pages.dev | 1/1 | ok 1 | 2026-12-17 |
| lapaasvoice.com | 1/1 | ok 1 | 2026-11-19 |
| launchcodex.com | 1/1 | ok 1 | 2026-11-28 |
| law.gov.wales | 0/1 | redirect 1 | never |
| law.justia.com | 0/1 | http_403 1 | never |
| laws-lois.justice.gc.ca | 1/1 | ok 1 | 2026-12-04 |
| lawyerinfo.ca | 0/1 | http_403 1 | never |
| lbbonline.com | 0/1 | http_403 1 | never |
| leaderboard.goproso.com | 1/1 | ok 1 | 2026-12-16 |
| leadsie.com | 1/1 | ok 1 | 2026-11-18 |
| learn.aestheticrecord.com | 1/1 | ok 1 | 2026-12-18 |
| learnclash.com | 1/1 | ok 1 | 2026-12-08 |
| learndash.uservoice.com | 0/1 | http_404 1 | never |
| learning.candid.org | 0/1 | http_403 1 | never |
| learning.central.xero.com | 1/1 | ok 1 | 2026-11-11 |
| learningsense.featurebase.app | 1/1 | ok 1 | 2026-12-19 |
| learnosity.com | 1/1 | ok 1 | 2026-12-02 |
| learnprompting.org | 1/1 | ok 1 | 2026-12-14 |
| leave-provisions.netlify.app | 1/1 | ok 1 | 2026-11-30 |
| lectronz.com | 1/1 | ok 1 | 2026-11-11 |
| ledgermedic.com | 1/1 | ok 1 | 2026-11-26 |
| leg.colorado.gov | 1/1 | ok 1 | 2026-12-05 |
| legacy.cdocs.com | 1/1 | ok 1 | 2026-11-23 |
| legal.hubspot.com | 1/1 | ok 1 | 2026-12-24 |
| legaldocs.co.in | 0/1 | environment 1 | never |
| legalvision.com.au | 1/1 | ok 1 | 2026-12-25 |
| legislation.nsw.gov.au | 0/1 | http_403 1 | never |
| legislation.nysenate.gov | 1/1 | ok 1 | 2026-12-01 |
| legislature.vermont.gov | 1/1 | ok 1 | 2026-12-22 |
| lemmy.blahaj.zone | 0/1 | http_403 1 | never |
| lemonbooking.com | 1/1 | ok 1 | 2026-11-17 |
| lemonsqueezy.nolt.io | 0/1 | http_403 1 | never |
| lenscratch.com | 1/1 | ok 1 | 2026-11-22 |
| lessonbasket.com | 1/1 | ok 1 | 2026-12-22 |
| letsmetrix.com | 1/1 | ok 1 | 2026-11-22 |
| lib.rs | 0/1 | http_403 1 | never |
| libguides.ala.org | 0/1 | empty 1 | never |
| library.harvard.edu | 1/1 | ok 1 | 2026-11-25 |
| library.hkust.edu.hk | 1/1 | ok 1 | 2026-11-25 |
| licensemanager.dev | 1/1 | ok 1 | 2026-11-29 |
| listadum.com | 1/1 | ok 1 | 2026-11-29 |
| listicler.com | 1/1 | ok 1 | 2026-12-20 |
| listserv.acm.org | 0/1 | http_403 1 | never |
| lit-and-more.com | 1/1 | ok 1 | 2026-11-10 |
| liveinthefuture.org | 1/1 | ok 1 | 2026-11-27 |
| llmgame.scalex.dev | 0/1 | empty 1 | never |
| llmgateway.io | 1/1 | ok 1 | 2026-12-01 |
| llr.sc.gov | 1/1 | ok 1 | 2026-12-01 |
| lni.wa.gov | 1/1 | ok 1 | 2026-12-07 |
| lobehub.com | 1/1 | ok 1 | 2026-12-18 |
| localdominator.co | 0/1 | empty 1 | never |
| localgovernmentlawyer.co.uk | 1/1 | ok 1 | 2026-12-24 |
| localline.co | 1/1 | ok 1 | 2026-11-18 |
| lookup.icann.org | 1/1 | ok 1 | 2026-12-16 |
| lookupstrata.com.au | 1/1 | ok 1 | 2026-12-12 |
| loop.fans | 1/1 | ok 1 | 2026-12-04 |
| lovable.dev | 1/1 | ok 1 | 2026-11-25 |
| lowcountryfoodbank.org | 1/1 | ok 1 | 2026-11-24 |
| lr.sudovanilla.org | 0/1 | http_404 1 | never |
| luma.com | 1/1 | ok 1 | 2026-12-01 |
| lumevoice.com | 1/1 | ok 1 | 2026-12-11 |
| lupapets.com | 1/1 | ok 1 | 2026-12-11 |
| lv.wordpress.org | 1/1 | ok 1 | 2026-12-15 |
| mail.blindbargains.com | 0/1 | http_404 1 | never |
| mailchimp.com | 1/1 | ok 1 | 2026-11-20 |
| mailerlite.com | 1/1 | ok 1 | 2026-12-22 |
| mailosaur.com | 1/1 | ok 1 | 2026-12-04 |
| mailparser.io | 1/1 | ok 1 | 2026-11-19 |
| mailroute.net | 1/1 | ok 1 | 2026-11-22 |
| mailtrap.io | 1/1 | ok 1 | 2026-12-04 |
| mainfolk.com | 1/1 | ok 1 | 2026-11-28 |
| makandracards.com | 0/1 | http_404 1 | never |
| malato.us | 0/1 | environment 1 | never |
| mandatedreportertraining.com | 1/1 | ok 1 | 2026-12-19 |
| manufact.com | 1/1 | ok 1 | 2026-12-24 |
| marginedge.com | 1/1 | ok 1 | 2026-11-26 |
| marketplace.microsoft.com | 0/1 | http_403 1 | never |
| marketplace.simprogroup.com | 0/1 | http_403 1 | never |
| marketplace.zoom.us | 0/1 | empty 1 | never |
| marketspread.com | 1/1 | ok 1 | 2026-12-20 |
| markzware.com | 0/1 | environment 1 | never |
| martech.org | 1/1 | ok 1 | 2026-12-23 |
| marylandmatters.org | 0/1 | http_403 1 | never |
| master.dev | 1/1 | ok 1 | 2026-12-01 |
| mathsbot.com | 1/1 | ok 1 | 2026-12-08 |
| mathsgear.co.uk | 1/1 | ok 1 | 2026-12-06 |
| mazetec.org | 1/1 | ok 1 | 2026-12-10 |
| mchenrylibrary.org | 0/1 | http_5xx 1 | never |
| mclibrary.duke.edu | 1/1 | ok 1 | 2026-11-11 |
| mcpservers.org | 0/1 | http_403 1 | never |
| medallion.co | 1/1 | ok 1 | 2026-12-05 |
| medcurity.com | 1/1 | ok 1 | 2026-11-28 |
| median.co | 0/1 | http_403 1 | never |
| medium.com | 0/1 | http_403 1 | never |
| medrecords.ai | 1/1 | ok 1 | 2026-11-28 |
| mein-mmo.de | 1/1 | ok 1 | 2026-12-18 |
| meliopayments.com | 0/1 | redirect 1 | never |
| memphis.edu | 1/1 | ok 1 | 2026-12-01 |
| mencap.org.uk | 0/1 | http_403 1 | never |
| menssheds.org.uk | 1/1 | ok 1 | 2026-11-21 |
| merchtitans.com | 1/1 | ok 1 | 2026-11-29 |
| mergeshield.dev | 1/1 | ok 1 | 2026-12-07 |
| merlonix.com | 1/1 | ok 1 | 2026-12-16 |
| mermaid.ai | 1/1 | ok 1 | 2026-12-16 |
| mermaid.js.org | 1/1 | ok 1 | 2026-12-16 |
| metricool.com | 1/1 | ok 1 | 2026-11-27 |
| microbit.org | 1/1 | ok 1 | 2026-12-01 |
| microsoft.github.io | 1/1 | ok 1 | 2026-12-18 |
| microstockr.com | 1/1 | ok 1 | 2026-12-13 |
| mikellane.com | 1/1 | ok 1 | 2026-11-10 |
| mindstamp.com | 1/1 | ok 1 | 2026-12-17 |
| minionmade.com | 1/1 | ok 1 | 2026-12-02 |
| mintlify.wiki | 0/1 | http_404 1 | never |
| mirror.codeforces.com | 0/1 | http_5xx 1 | never |
| misprint.featurebase.app | 1/1 | ok 1 | 2026-12-20 |
| missoulafoodbank.org | 1/1 | ok 1 | 2026-12-12 |
| missouriindependent.com | 0/1 | http_403 1 | never |
| mitratech.com | 1/1 | ok 1 | 2026-12-14 |
| mitscratch.freshdesk.com | 1/1 | ok 1 | 2026-12-13 |
| mitti.com | 1/1 | ok 1 | 2026-11-21 |
| ml.wordpress.org | 1/1 | ok 1 | 2026-12-15 |
| mockupmaestro.com | 1/1 | ok 1 | 2026-11-29 |
| moclaw.ai | 0/1 | empty 1 | never |
| modelcontextprotocol.io | 1/1 | ok 1 | 2026-12-24 |
| moneysoft.co.uk | 0/1 | http_404 1 | never |
| monk.com | 1/1 | ok 1 | 2026-11-12 |
| monzo.com | 1/1 | ok 1 | 2026-12-10 |
| moodlexml.fly.dev | 1/1 | ok 1 | 2026-12-08 |
| moonbounce.ai | 1/1 | ok 1 | 2026-12-05 |
| moonlock.com | 1/1 | ok 1 | 2026-12-23 |
| motopress.com | 0/1 | http_403 1 | never |
| mr.wordpress.org | 1/1 | ok 1 | 2026-11-28 |
| mtc.gov | 1/1 | ok 1 | 2026-11-23 |
| mtviewschools.com | 1/1 | ok 1 | 2026-12-19 |
| murdermysterygameai.com | 0/1 | http_403 1 | never |
| museumsandcastles.wakefield.gov.uk | 1/1 | ok 1 | 2026-12-05 |
| mutants.rs | 1/1 | ok 1 | 2026-12-09 |
| my.squareup.com | 0/1 | redirect 1 | never |
| my.willamette.edu | 0/1 | redirect 1 | never |
| my80hours.com | 1/1 | ok 1 | 2026-12-12 |
| mychatwrap.com | 1/1 | ok 1 | 2026-12-19 |
| myflfamilies.com | 0/1 | http_404 1 | never |
| myinvoicetemplate.com | 1/1 | ok 1 | 2026-12-07 |
| mylifemychoice.org.uk | 1/1 | ok 1 | 2026-12-14 |
| mymanager.canny.io | 0/1 | http_404 1 | never |
| mymusicstaff.uservoice.com | 0/1 | http_404 1 | never |
| mypethq.io | 1/1 | ok 1 | 2026-12-11 |
| myquoteiq.com | 1/1 | ok 1 | 2026-12-25 |
| mysteryshaper.com | 1/1 | ok 1 | 2026-12-19 |
| mythulu.backerkit.com | 1/1 | ok 1 | 2026-12-11 |
| n-somerset.gov.uk | 0/1 | http_404 1 | never |
| n8nready.com | 1/1 | ok 1 | 2026-12-16 |
| nabp.pharmacy | 1/1 | ok 1 | 2026-12-05 |
| nango.dev | 1/1 | ok 1 | 2026-11-19 |
| nbcc.org | 1/1 | ok 1 | 2026-11-24 |
| ncbtmb.org | 0/1 | http_404 1 | never |
| ncoei.thinkific.com | 1/1 | ok 1 | 2026-12-15 |
| ncscale.com | 1/1 | ok 1 | 2026-12-23 |
| ndisregistrationsupport.ahpa.com.au | 0/1 | http_5xx 1 | never |
| nemo.asee.org | 1/1 | ok 1 | 2026-12-09 |
| network.crcna.org | 0/1 | http_403 1 | never |
| newreleases.io | 1/1 | ok 1 | 2026-12-23 |
| news.ballotpedia.org | 1/1 | ok 1 | 2026-12-18 |
| news.delaware.gov | 1/1 | ok 1 | 2026-11-23 |
| news.uark.edu | 1/1 | ok 1 | 2026-12-09 |
| newschannel9.com | 1/1 | ok 1 | 2026-12-01 |
| nextmeapp.com | 1/1 | ok 1 | 2026-11-12 |
| ngrok.com | 1/1 | ok 1 | 2026-12-01 |
| nonograms-katana.fandom.com | 0/1 | http_404 1 | never |
| nonprofit-compliance-tracker.pages.dev | 0/1 | allowlist 1 | never |
| notaryassist.com | 1/1 | ok 1 | 2026-12-17 |
| notbyai.fyi | 1/1 | ok 1 | 2026-11-10 |
| notudocs.com | 1/1 | ok 1 | 2026-11-28 |
| npmjs.com | 0/1 | http_403 1 | never |
| npoans.org.uk | 0/1 | redirect 1 | never |
| nrf.com | 1/1 | ok 1 | 2026-12-11 |
| nsearchives.nseindia.com | 0/1 | http_5xx 1 | never |
| numbas.mathcentre.ac.uk | 1/1 | ok 1 | 2026-11-25 |
| nursingworld.org | 1/1 | ok 1 | 2026-11-24 |
| nysenate.gov | 1/1 | ok 1 | 2026-11-23 |
| nz.trustpilot.com | 1/1 | ok 1 | 2026-11-24 |
| oag.ca.gov | 1/1 | ok 1 | 2026-11-30 |
| oag.prod.maryland.gov | 1/1 | ok 1 | 2026-12-17 |
| oakvanesoftware.com | 1/1 | ok 1 | 2026-12-06 |
| obsproject.com | 1/1 | ok 1 | 2026-12-10 |
| ockem.com | 1/1 | ok 1 | 2026-11-28 |
| ocrmypdf.readthedocs.io | 1/1 | ok 1 | 2026-12-12 |
| ocw.mit.edu | 1/1 | ok 1 | 2026-12-17 |
| oeweek.oeglobal.org | 1/1 | ok 1 | 2026-12-15 |
| ogforall.com | 1/1 | ok 1 | 2026-12-15 |
| ogs.ny.gov | 1/1 | ok 1 | 2026-12-18 |
| oit.duke.edu | 1/1 | ok 1 | 2026-11-24 |
| oklahoma.gov | 1/1 | ok 1 | 2026-12-25 |
| olaclick.com | 1/1 | ok 1 | 2026-12-04 |
| omb.report | 1/1 | ok 1 | 2026-11-17 |
| omnipractice.featurebase.app | 1/1 | ok 1 | 2026-12-24 |
| onedtech.philhillaa.com | 1/1 | ok 1 | 2026-11-30 |
| oneshop.com | 1/1 | ok 1 | 2026-12-20 |
| online.uky.edu | 1/1 | ok 1 | 2026-12-02 |
| onvolunteers.com | 1/1 | ok 1 | 2026-11-24 |
| open.kattis.com | 1/1 | ok 1 | 2026-12-01 |
| open.pluralpolicy.com | 0/1 | http_404 1 | never |
| openai.com | 1/1 | ok 1 | 2026-12-01 |
| openfontlicense.org | 1/1 | ok 1 | 2026-12-18 |
| opensource.org | 1/1 | ok 1 | 2026-12-12 |
| openstax.org | 1/1 | ok 1 | 2026-12-08 |
| opentermsarchive.org | 1/1 | ok 1 | 2026-12-18 |
| opfpd.specialdistrict.org | 0/1 | http_404 1 | never |
| ora.stanford.edu | 1/1 | ok 1 | 2026-11-11 |
| orchestra.quickschools.com | 1/1 | ok 1 | 2026-12-19 |
| originality.ai | 1/1 | ok 1 | 2026-11-10 |
| otl.du.edu | 0/1 | redirect 1 | never |
| ourvolts.uservoice.com | 0/1 | http_404 1 | never |
| ourxplor.com | 1/1 | ok 1 | 2026-11-28 |
| outbound-emails.netlify.com | 1/1 | ok 1 | 2026-11-25 |
| outschool.com | 1/1 | ok 1 | 2026-11-24 |
| overleaf.com | 1/1 | ok 1 | 2026-12-01 |
| owner.com | 1/1 | ok 1 | 2026-11-27 |
| oxpecker.dev | 1/1 | ok 1 | 2026-11-18 |
| pages.twilio.com | 1/1 | ok 1 | 2026-11-12 |
| paidnice.com | 1/1 | ok 1 | 2026-12-12 |
| paperform.co | 0/1 | redirect 1 | never |
| paperform.com | 1/1 | ok 1 | 2026-12-24 |
| parabola.io | 0/1 | redirect 1 | never |
| parcelpath.com | 1/1 | ok 1 | 2026-12-18 |
| parseur.com | 1/1 | ok 1 | 2026-11-19 |
| partners.employmenthero.com | 0/1 | http_403 1 | never |
| partners.nicejob.com | 1/1 | ok 1 | 2026-11-20 |
| pasqualepillitteri.it | 0/1 | empty 1 | never |
| passkit.com | 1/1 | ok 1 | 2026-11-21 |
| patch.com | 1/1 | ok 1 | 2026-11-23 |
| patentsgazette.uspto.gov | 0/1 | http_404 1 | never |
| pathlyhq.com | 1/1 | ok 1 | 2026-12-20 |
| pathtoship.com | 1/1 | ok 1 | 2026-11-25 |
| pave2.cloudlab.zhaw.ch | 0/1 | http_5xx 1 | never |
| paychex.com | 1/1 | ok 1 | 2026-12-17 |
| payoutpilot.pages.dev | 0/1 | empty 1 | never |
| payrequest.io | 1/1 | ok 1 | 2026-11-29 |
| payroll.org | 1/1 | ok 1 | 2026-12-24 |
| payroll.quickfile.co.uk | 1/1 | ok 1 | 2026-12-24 |
| pcse.england.nhs.uk | 1/1 | ok 1 | 2026-12-12 |
| pdfaccessibility.ai | 1/1 | ok 1 | 2026-12-08 |
| pedagogy.cs161.org | 1/1 | ok 1 | 2026-11-25 |
| pedal-edu.github.io | 1/1 | ok 1 | 2026-12-02 |
| peec.ai | 1/1 | ok 1 | 2026-12-23 |
| peerpush.com | 1/1 | ok 1 | 2026-11-18 |
| pentest-tools.com | 1/1 | ok 1 | 2026-11-25 |
| people.eecs.berkeley.edu | 1/1 | ok 1 | 2026-12-18 |
| peppol.org | 1/1 | ok 1 | 2026-11-21 |
| perfectbooking.co.uk | 1/1 | ok 1 | 2026-11-23 |
| perkinscoie.com | 0/1 | redirect 1 | never |
| pes.myflfamilies.com | 0/1 | http_5xx 1 | never |
| petsapp.com | 1/1 | ok 1 | 2026-12-11 |
| photoentry.uk | 1/1 | ok 1 | 2026-12-20 |
| photographylife.com | 1/1 | ok 1 | 2026-12-20 |
| physicstoday.aip.org | 1/1 | ok 1 | 2026-11-25 |
| pickalpaca.com | 1/1 | ok 1 | 2026-11-13 |
| pickaxe.co | 1/1 | ok 1 | 2026-12-15 |
| pillar.science | 1/1 | ok 1 | 2026-11-25 |
| pipelineon.com | 1/1 | ok 1 | 2026-12-11 |
| piraiai.com | 1/1 | ok 1 | 2026-12-08 |
| pitest.org | 1/1 | ok 1 | 2026-12-09 |
| pixify.featurebase.app | 1/1 | ok 1 | 2026-12-20 |
| pl.trustpilot.com | 1/1 | ok 1 | 2026-11-24 |
| pl.wordpress.org | 1/1 | ok 1 | 2026-12-15 |
| plaid.com | 1/1 | ok 1 | 2026-11-29 |
| planning.org | 1/1 | ok 1 | 2026-11-30 |
| planningcenter.com | 1/1 | ok 1 | 2026-12-19 |
| platform.openfiskal.com | 1/1 | ok 1 | 2026-12-14 |
| plausible.io | 1/1 | ok 1 | 2026-11-28 |
| play.gameonfamily.com | 1/1 | ok 1 | 2026-12-18 |
| plugins.trac.wordpress.org | 0/1 | http_403 1 | never |
| podia.com | 1/1 | ok 1 | 2026-11-24 |
| poklib.org | 1/1 | ok 1 | 2026-11-28 |
| policycommons.net | 0/1 | http_403 1 | never |
| polleverywhere.com | 1/1 | ok 1 | 2026-12-10 |
| pollunit.com | 1/1 | ok 1 | 2026-12-20 |
| polycount.com | 0/1 | http_403 1 | never |
| poolwerx.freshdesk.com | 0/1 | redirect 1 | never |
| portal.ct.gov | 1/1 | ok 1 | 2026-12-24 |
| pos.toasttab.com | 0/1 | http_403 1 | never |
| posit-dev.github.io | 0/1 | redirect 1 | never |
| postalpro.usps.com | 1/1 | ok 1 | 2026-11-29 |
| postcalc.usps.com | 1/1 | ok 1 | 2026-11-29 |
| postmarkapp.com | 1/1 | ok 1 | 2026-11-19 |
| prairielearn.com | 1/1 | ok 1 | 2026-11-25 |
| prairielearn.readthedocs.io | 0/1 | redirect 1 | never |
| prc.arkcase.com | 1/1 | ok 1 | 2026-11-29 |
| prcvi.org | 1/1 | ok 1 | 2026-12-23 |
| prerelease.quarto.org | 1/1 | ok 1 | 2026-12-02 |
| pressreleases.responsesource.com | 1/1 | ok 1 | 2026-11-28 |
| pricebook.digital | 1/1 | ok 1 | 2026-11-13 |
| priceyourpainting.substack.com | 1/1 | ok 1 | 2026-12-18 |
| primarycare.northeastlondon.icb.nhs.uk | 1/1 | ok 1 | 2026-12-03 |
| printavo.canny.io | 1/1 | ok 1 | 2026-11-30 |
| privacylawmap.com | 1/1 | ok 1 | 2026-11-24 |
| privacytools.uk | 1/1 | ok 1 | 2026-11-23 |
| privycdp.org | 1/1 | ok 1 | 2026-11-25 |
| prnewswire.com | 1/1 | ok 1 | 2026-11-28 |
| pro.goodshuffle.com | 1/1 | ok 1 | 2026-12-01 |
| pro.massagebook.com | 1/1 | ok 1 | 2026-12-04 |
| products.elblearning.com | 1/1 | ok 1 | 2026-12-08 |
| programming.dev | 0/1 | http_403 1 | never |
| projectoem.csumb.edu | 0/1 | http_5xx 1 | never |
| projectpythia.org | 1/1 | ok 1 | 2026-12-16 |
| projects.propublica.org | 1/1 | ok 1 | 2026-11-28 |
| projects.susielu.com | 0/1 | empty 1 | never |
| promptfoo.dev | 1/1 | ok 1 | 2026-12-23 |
| publications.csba.org | 1/1 | ok 1 | 2026-12-19 |
| publicea.be | 1/1 | ok 1 | 2026-11-25 |
| publichealthmdc.com | 1/1 | ok 1 | 2026-11-13 |
| puppetvendors.com | 1/1 | ok 1 | 2026-11-22 |
| pushnote-azure.vercel.app | 1/1 | ok 1 | 2026-11-18 |
| puzz.link | 0/1 | empty 1 | never |
| puzzlelair.com | 1/1 | ok 1 | 2026-12-18 |
| puzzler.sourceforge.net | 1/1 | ok 1 | 2026-12-06 |
| puzzles.twistymaze.com | 1/1 | ok 1 | 2026-12-18 |
| py.mit.edu | 1/1 | ok 1 | 2026-11-25 |
| pyodide.org | 1/1 | ok 1 | 2026-11-25 |
| pyodide.readthedocs.io | 0/1 | redirect 1 | never |
| pypistats.org | 1/1 | ok 1 | 2026-11-18 |
| python-coach.pages.dev | 0/1 | redirect 1 | never |
| pythoncoach.org | 1/1 | ok 1 | 2026-11-25 |
| qfassets.b-cdn.net | 1/1 | ok 1 | 2026-12-24 |
| qminder.com | 1/1 | ok 1 | 2026-11-12 |
| qodo-merge-docs.qodo.ai | 0/1 | redirect 1 | never |
| quickbookintegration.com | 0/1 | redirect 1 | never |
| quicksync.pro | 0/1 | http_404 1 | never |
| quizado.com | 1/1 | ok 1 | 2026-12-19 |
| raptortech.com | 0/1 | http_404 1 | never |
| rdap.org | 1/1 | ok 1 | 2026-11-18 |
| rdap.verisign.com | 1/1 | ok 1 | 2026-12-16 |
| reach.dog | 0/1 | http_404 1 | never |
| reachapp.uservoice.com | 1/1 | ok 1 | 2026-12-19 |
| readabilitymatters.org | 1/1 | ok 1 | 2026-12-18 |
| reading-mountain-site-cloudf.pages.dev | 1/1 | ok 1 | 2026-12-15 |
| readme.com | 1/1 | ok 1 | 2026-11-25 |
| rebookt.store | 1/1 | ok 1 | 2026-12-11 |
| reclaim.ai | 1/1 | ok 1 | 2026-12-04 |
| redirect.github.com | 0/1 | redirect 1 | never |
| region.com.au | 1/1 | ok 1 | 2026-11-20 |
| registry.threesixtygiving.org | 1/1 | ok 1 | 2026-11-28 |
| rekomi.com | 1/1 | ok 1 | 2026-12-20 |
| render.canny.io | 1/1 | ok 1 | 2026-12-16 |
| render.discourse.group | 0/1 | http_5xx 1 | never |
| renderlint.yitec.net | 1/1 | ok 1 | 2026-12-13 |
| renewful.co.uk | 1/1 | ok 1 | 2026-11-22 |
| rental.software | 0/1 | empty 1 | never |
| rentmy.co | 1/1 | ok 1 | 2026-11-18 |
| replit.com | 1/1 | ok 1 | 2026-12-17 |
| request.kidcheck.com | 0/1 | http_403 1 | never |
| requests.simplero.com | 0/1 | http_404 1 | never |
| res.cloudinary.com | 0/1 | empty 1 | never |
| research.luriechildrens.org | 1/1 | ok 1 | 2026-11-11 |
| research.ufl.edu | 0/1 | timeout 1 | never |
| resources.github.com | 0/1 | redirect 1 | never |
| resources.rework.com | 1/1 | ok 1 | 2026-12-19 |
| restrictcontentpro.com | 0/1 | redirect 1 | never |
| restrictedbooks.pages.dev | 0/1 | environment 1 | never |
| retool.com | 1/1 | ok 1 | 2026-12-17 |
| revealjs.com | 1/1 | ok 1 | 2026-12-22 |
| revieweraser.ai | 1/1 | ok 1 | 2026-12-18 |
| reviewnudger.com | 1/1 | ok 1 | 2026-12-18 |
| ribblr.com | 1/1 | ok 1 | 2026-11-29 |
| righttool.app | 1/1 | ok 1 | 2026-11-26 |
| rnid.org.uk | 1/1 | ok 1 | 2026-12-11 |
| roadmap.famly.co | 1/1 | ok 1 | 2026-11-28 |
| roadmap.vendasta.com | 0/1 | redirect 1 | never |
| roark.ai | 1/1 | ok 1 | 2026-12-03 |
| roastertools.com | 1/1 | ok 1 | 2026-11-20 |
| rolledup.redfordlabs.com | 0/1 | http_403 1 | never |
| roomescapeartist.com | 1/1 | ok 1 | 2026-12-18 |
| ropercenter.cornell.edu | 1/1 | ok 1 | 2026-12-20 |
| rsgames.org | 1/1 | ok 1 | 2026-12-18 |
| rsmus.com | 1/1 | ok 1 | 2026-12-19 |
| rtl.berkeley.edu | 1/1 | ok 1 | 2026-11-25 |
| rules.cityofnewyork.us | 1/1 | ok 1 | 2026-11-23 |
| rusticisoftware.com | 1/1 | ok 1 | 2026-11-24 |
| sa11y.netlify.app | 1/1 | ok 1 | 2026-12-13 |
| saasbrowser.com | 0/1 | http_403 1 | never |
| sage.hr | 0/1 | http_403 1 | never |
| salepager.com | 1/1 | ok 1 | 2026-11-10 |
| sales.2i2c.org | 1/1 | ok 1 | 2026-12-16 |
| salescookie.com | 1/1 | ok 1 | 2026-12-19 |
| salesmessage.com | 1/1 | ok 1 | 2026-11-20 |
| salisbury.anglican.org | 1/1 | ok 1 | 2026-11-14 |
| samsearch.co | 0/1 | empty 1 | never |
| sanangelolive.com | 1/1 | ok 1 | 2026-12-25 |
| sandtime.io | 1/1 | ok 1 | 2026-11-18 |
| sbirland.com | 1/1 | ok 1 | 2026-11-11 |
| sc-ctsi.org | 0/1 | http_404 1 | never |
| scalex.dev | 1/1 | ok 1 | 2026-12-14 |
| scchgs.org | 1/1 | ok 1 | 2026-11-24 |
| scd.org | 1/1 | ok 1 | 2026-12-19 |
| sce.cs.yale.edu | 1/1 | ok 1 | 2026-11-25 |
| schedulingkit.com | 1/1 | ok 1 | 2026-11-18 |
| schoolai.com | 0/1 | redirect 1 | never |
| schoolhelpcenter.zendesk.com | 1/1 | ok 1 | 2026-12-19 |
| schoolinks.com | 1/1 | ok 1 | 2026-11-24 |
| sciwiki.fredhutch.org | 1/1 | ok 1 | 2026-12-20 |
| scorezilla.dev | 1/1 | ok 1 | 2026-12-16 |
| scorm.com | 1/1 | ok 1 | 2026-11-24 |
| scouts.org.uk | 0/1 | http_403 1 | never |
| screenpal.com | 1/1 | ok 1 | 2026-12-17 |
| scu.edu | 0/1 | redirect 1 | never |
| sdpc.a4l.org | 1/1 | ok 1 | 2026-12-22 |
| seal.ics.uci.edu | 1/1 | ok 1 | 2026-12-11 |
| searchengineland.com | 0/1 | http_403 1 | never |
| secure-media.collegeboard.org | 1/1 | ok 1 | 2026-12-01 |
| secure.businesswire.com | 0/1 | http_403 1 | never |
| secure.clearbooks.co.uk | 0/1 | http_403 1 | never |
| seedfund.nsf.gov | 0/1 | http_404 1 | never |
| seeonwall.com | 1/1 | ok 1 | 2026-12-18 |
| sekrd.com | 1/1 | ok 1 | 2026-12-02 |
| sellercentral.amazon.com | 1/1 | ok 1 | 2026-11-30 |
| sellers.artfinder.com | 1/1 | ok 1 | 2026-12-18 |
| sellersquared.com | 1/1 | ok 1 | 2026-12-24 |
| senders.yahooinc.com | 1/1 | ok 1 | 2026-11-25 |
| senedd.wales | 1/1 | ok 1 | 2026-11-23 |
| sensei.tech | 1/1 | ok 1 | 2026-12-25 |
| serchen.com | 0/1 | http_403 1 | never |
| serenade.ai | 1/1 | ok 1 | 2026-12-11 |
| serve.love | 1/1 | ok 1 | 2026-12-12 |
| service.themeware.design | 1/1 | ok 1 | 2026-12-25 |
| servicem8.com | 1/1 | ok 1 | 2026-12-19 |
| services.maps.cdtfa.ca.gov | 1/1 | ok 1 | 2026-11-23 |
| services.northwestern.edu | 1/1 | ok 1 | 2026-12-16 |
| services.onetcenter.org | 1/1 | ok 1 | 2026-12-17 |
| setmore.canny.io | 0/1 | http_404 1 | never |
| sfstandard.com | 1/1 | ok 1 | 2026-12-11 |
| sfuhs.org | 0/1 | http_403 1 | never |
| shipday.com | 1/1 | ok 1 | 2026-12-09 |
| shipsurance.com | 1/1 | ok 1 | 2026-12-18 |
| shiptheory.com | 1/1 | ok 1 | 2026-11-22 |
| shop.app | 0/1 | redirect 1 | never |
| shop.com | 1/1 | ok 1 | 2026-11-27 |
| shop.zaparoo.com | 1/1 | ok 1 | 2026-12-13 |
| shopthiscity.squarespace.com | 0/1 | http_404 1 | never |
| shopware.com | 1/1 | ok 1 | 2026-12-25 |
| shutdownwatch.com | 1/1 | ok 1 | 2026-12-24 |
| sickgaming.net | 1/1 | ok 1 | 2026-11-22 |
| silktide.com | 1/1 | ok 1 | 2026-12-02 |
| simpleboards.dev | 0/1 | empty 1 | never |
| simplify.jobs | 1/1 | ok 1 | 2026-11-25 |
| simplitrain.com | 1/1 | ok 1 | 2026-11-24 |
| simply-docs.co.uk | 1/1 | ok 1 | 2026-11-23 |
| simply-readable.aws.try.ndx.digital.cabinet-office.gov.uk | 0/1 | timeout 1 | never |
| simplybook.canny.io | 0/1 | http_404 1 | never |
| simplybook.me | 1/1 | ok 1 | 2026-11-27 |
| simplymusic.com | 1/1 | ok 1 | 2026-12-01 |
| simplyscheduleappointments.com | 1/1 | ok 1 | 2026-11-27 |
| sitecheck.sucuri.net | 1/1 | ok 1 | 2026-12-16 |
| siteliner.com | 1/1 | ok 1 | 2026-12-06 |
| sites.leadconnectorhq.com | 0/1 | http_403 1 | never |
| sjud.senate.ca.gov | 1/1 | ok 1 | 2026-11-30 |
| skillmerc.com | 1/1 | ok 1 | 2026-12-02 |
| skills.sh | 1/1 | ok 1 | 2026-12-16 |
| slack-chats.kotlinlang.org | 0/1 | http_429 1 | never |
| smalldesktools.co.uk | 1/1 | ok 1 | 2026-12-24 |
| smartcare.com | 0/1 | redirect 1 | never |
| smarttuition.ideas.aha.io | 0/1 | http_404 1 | never |
| smartwaiver.com | 0/1 | http_403 1 | never |
| smythmyke.github.io | 1/1 | ok 1 | 2026-11-15 |
| soc2auditors.org | 1/1 | ok 1 | 2026-12-07 |
| software.idexx.co.uk | 1/1 | ok 1 | 2026-12-11 |
| software.psdschools.org | 1/1 | ok 1 | 2026-12-21 |
| soniox.com | 1/1 | ok 1 | 2026-12-15 |
| sotonac.sharepoint.com | 0/1 | http_403 1 | never |
| sp26.cs168.io | 1/1 | ok 1 | 2026-11-25 |
| sp26.datastructur.es | 1/1 | ok 1 | 2026-11-25 |
| spatie.be | 1/1 | ok 1 | 2026-12-24 |
| spectora.canny.io | 0/1 | empty 1 | never |
| speechpathologyaustralia.org.au | 1/1 | ok 1 | 2026-11-21 |
| spendnote.app | 1/1 | ok 1 | 2026-11-27 |
| spendwall.app | 1/1 | ok 1 | 2026-11-18 |
| sport.nspcc.org.uk | 1/1 | ok 1 | 2026-11-14 |
| sportscarnival.com | 0/1 | http_403 1 | never |
| sportsengine-wants-your-input.ideas.aha.io | 0/1 | http_404 1 | never |
| springernature.com | 1/1 | ok 1 | 2026-11-25 |
| sprintlaw.com.au | 1/1 | ok 1 | 2026-12-25 |
| sproutinvoices.com | 1/1 | ok 1 | 2026-11-18 |
| sqspthemes.squarespace.com | 1/1 | ok 1 | 2026-12-22 |
| square.github.io | 1/1 | ok 1 | 2026-12-13 |
| srv-lab-t-490.zhaw.ch | 0/1 | timeout 1 | never |
| ssaes.org | 1/1 | ok 1 | 2026-11-24 |
| sslmate.com | 1/1 | ok 1 | 2026-11-25 |
| stamma.org | 1/1 | ok 1 | 2026-12-03 |
| stamprise.com | 1/1 | ok 1 | 2026-12-04 |
| stamps.org | 1/1 | ok 1 | 2026-11-24 |
| standard.threesixtygiving.org | 1/1 | ok 1 | 2026-11-28 |
| stanford-cs221.github.io | 1/1 | ok 1 | 2026-11-25 |
| starlingbank.com | 1/1 | ok 1 | 2026-12-10 |
| startupstash.com | 1/1 | ok 1 | 2026-11-25 |
| stateline.org | 1/1 | ok 1 | 2026-12-22 |
| statutes.capitol.texas.gov | 0/1 | empty 1 | never |
| stayingsharp.aarp.org | 0/1 | http_403 1 | never |
| stayinscope.com | 1/1 | ok 1 | 2026-11-25 |
| steamcommunity.com | 1/1 | ok 1 | 2026-12-18 |
| steamdb.com | 1/1 | ok 1 | 2026-12-24 |
| stepupforstudents.org | 1/1 | ok 1 | 2026-12-01 |
| stocksubmitter.com | 1/1 | ok 1 | 2026-12-13 |
| stonemaiergames.com | 1/1 | ok 1 | 2026-12-11 |
| stoqapp.com | 1/1 | ok 1 | 2026-12-20 |
| stratabody.netlify.app | 0/1 | redirect 1 | never |
| strataview.com.au | 0/1 | http_403 1 | never |
| struckdunity.zendesk.com | 1/1 | ok 1 | 2026-12-18 |
| stryker-mutator.io | 1/1 | ok 1 | 2026-12-09 |
| studio.libretexts.org | 0/1 | redirect 1 | never |
| studioformakers.pages.dev | 1/1 | ok 1 | 2026-11-22 |
| subscriptrack.com | 1/1 | ok 1 | 2026-11-29 |
| sudoku.coach | 0/1 | empty 1 | never |
| sugarpay.pages.dev | 1/1 | ok 1 | 2026-12-03 |
| supatutor.in | 1/1 | ok 1 | 2026-12-20 |
| supergood.ai | 1/1 | ok 1 | 2026-12-13 |
| superwall.com | 1/1 | ok 1 | 2026-12-01 |
| supplygem.com | 1/1 | ok 1 | 2026-12-22 |
| support.360learning.com | 0/1 | http_403 1 | never |
| support.aha.io | 1/1 | ok 1 | 2026-12-19 |
| support.airtable.com | 1/1 | ok 1 | 2026-12-23 |
| support.anthropic.com | 0/1 | redirect 1 | never |
| support.aptem.co.uk | 0/1 | http_403 1 | never |
| support.banqup.com | 1/1 | ok 1 | 2026-11-20 |
| support.brizy.io | 0/1 | http_403 1 | never |
| support.bud.co.uk | 0/1 | http_403 1 | never |
| support.centroassist.com.au | 0/1 | http_403 1 | never |
| support.cezoom.com | 1/1 | ok 1 | 2026-11-24 |
| support.churchsuite.com | 0/1 | http_403 1 | never |
| support.cmts.jhu.edu | 0/1 | http_403 1 | never |
| support.ecwid.com | 0/1 | http_403 1 | never |
| support.edapp.com | 1/1 | ok 1 | 2026-12-01 |
| support.fivetran.com | 0/1 | http_403 1 | never |
| support.gelato.com | 1/1 | ok 1 | 2026-11-29 |
| support.gonoodle.com | 1/1 | ok 1 | 2026-12-25 |
| support.goosechase.com | 1/1 | ok 1 | 2026-12-10 |
| support.goshippo.com | 0/1 | http_403 1 | never |
| support.hubdoc.com | 0/1 | http_403 1 | never |
| support.lightyear.cloud | 0/1 | http_403 1 | never |
| support.miniclip.com | 0/1 | http_403 1 | never |
| support.moodle.com | 1/1 | ok 1 | 2026-12-08 |
| support.pandadoc.com | 1/1 | ok 1 | 2026-12-04 |
| support.patreon.com | 0/1 | http_403 1 | never |
| support.pipe17.com | 0/1 | http_403 1 | never |
| support.populiweb.com | 0/1 | http_403 1 | never |
| support.punchpass.com | 1/1 | ok 1 | 2026-11-18 |
| support.saatchiart.com | 0/1 | http_403 1 | never |
| support.schedulista.com | 1/1 | ok 1 | 2026-12-04 |
| support.smoobu.com | 0/1 | http_403 1 | never |
| support.spectora.com | 1/1 | ok 1 | 2026-12-07 |
| support.splose.com | 0/1 | http_404 1 | never |
| support.squarespace.com | 1/1 | ok 1 | 2026-11-22 |
| support.taxact.com | 1/1 | ok 1 | 2026-12-05 |
| support.taxcloud.com | 0/1 | http_404 1 | never |
| support.therapyappointment.com | 1/1 | ok 1 | 2026-11-28 |
| support.vxt.co.nz | 1/1 | ok 1 | 2026-12-01 |
| support.wistia.com | 1/1 | ok 1 | 2026-12-15 |
| support.wrkr.com.au | 0/1 | http_403 1 | never |
| support.zenodo.org | 0/1 | empty 1 | never |
| support.zoom.com | 1/1 | ok 1 | 2026-11-24 |
| supportcenter.lawpay.com | 1/1 | ok 1 | 2026-12-10 |
| swarmify.com | 1/1 | ok 1 | 2026-11-24 |
| swiftaid.co.uk | 1/1 | ok 1 | 2026-11-14 |
| sylvanassurance.pages.dev | 0/1 | http_404 1 | never |
| sync.powersave.pro | 0/1 | redirect 1 | never |
| synchrogen.app | 1/1 | ok 1 | 2026-12-17 |
| systeme.io | 1/1 | ok 1 | 2026-12-08 |
| systemforce.co.uk | 1/1 | ok 1 | 2026-11-23 |
| systems.eecs.tufts.edu | 1/1 | ok 1 | 2026-11-25 |
| tads.com | 1/1 | ok 1 | 2026-12-19 |
| tagging-doctor.hintwise.org | 1/1 | ok 1 | 2026-12-01 |
| tail.cc.gatech.edu | 0/1 | empty 1 | never |
| taketheleads.com | 1/1 | ok 1 | 2026-12-11 |
| talk.macpowerusers.com | 1/1 | ok 1 | 2026-12-24 |
| tanda.com.au | 0/1 | redirect 1 | never |
| tangleddata.com | 1/1 | ok 1 | 2026-12-10 |
| tasks.mechanic.dev | 1/1 | ok 1 | 2026-11-18 |
| tax.org.uk | 0/1 | http_403 1 | never |
| taxation-customs.ec.europa.eu | 1/1 | ok 1 | 2026-11-22 |
| taxdome.com | 0/1 | http_403 1 | never |
| taxformcalculator.com | 1/1 | ok 1 | 2026-12-05 |
| taxgenie.com.au | 1/1 | ok 1 | 2026-12-21 |
| taxjar.com | 1/1 | ok 1 | 2026-12-18 |
| taxscape.deloitte.com | 0/1 | http_404 1 | never |
| tcpdf.org | 1/1 | ok 1 | 2026-12-24 |
| td.usd.edu | 1/1 | ok 1 | 2026-12-01 |
| tdl.org | 1/1 | ok 1 | 2026-12-01 |
| te.wordpress.org | 1/1 | ok 1 | 2026-12-20 |
| teach.outschool.com | 0/1 | http_404 1 | never |
| teaching.utoronto.ca | 1/1 | ok 1 | 2026-11-25 |
| teachingkb.mcgill.ca | 1/1 | ok 1 | 2026-11-25 |
| teachshare.com | 0/1 | empty 1 | never |
| teachtools.co | 1/1 | ok 1 | 2026-12-18 |
| teachwell.auckland.ac.nz | 1/1 | ok 1 | 2026-11-25 |
| teachworks.com | 1/1 | ok 1 | 2026-11-19 |
| teamleaseregtech.com | 1/1 | ok 1 | 2026-12-07 |
| teamsuper.com | 1/1 | ok 1 | 2026-11-16 |
| techbloat.com | 1/1 | ok 1 | 2026-12-12 |
| techconcepts.org | 1/1 | ok 1 | 2026-12-16 |
| techcrunch.com | 1/1 | ok 1 | 2026-12-09 |
| techintelpro.com | 1/1 | ok 1 | 2026-11-19 |
| technode.global | 1/1 | ok 1 | 2026-12-01 |
| techradar.com | 1/1 | ok 1 | 2026-11-18 |
| techstartups.com | 1/1 | ok 1 | 2026-12-04 |
| techyorker.com | 1/1 | ok 1 | 2026-12-12 |
| tenantcloud.canny.io | 0/1 | http_404 1 | never |
| tensortrust.ai | 1/1 | ok 1 | 2026-12-14 |
| termsfeed.com | 0/1 | http_403 1 | never |
| tesseract-ocr.github.io | 1/1 | ok 1 | 2026-12-12 |
| testcenter.cs.ucr.edu | 1/1 | ok 1 | 2026-11-25 |
| testrigor.com | 1/1 | ok 1 | 2026-12-23 |
| texas.support.withodyssey.com | 0/1 | http_403 1 | never |
| texnique.xyz | 1/1 | ok 1 | 2026-12-23 |
| textellent.com | 1/1 | ok 1 | 2026-12-25 |
| thangs.com | 1/1 | ok 1 | 2026-12-06 |
| thebookseller.com | 1/1 | ok 1 | 2026-12-25 |
| thecut.co | 1/1 | ok 1 | 2026-11-12 |
| thedailyrecord.com | 1/1 | ok 1 | 2026-12-17 |
| thefiddler.substack.com | 1/1 | ok 1 | 2026-12-06 |
| theindependentlandlord.com | 1/1 | ok 1 | 2026-11-30 |
| theladders.com | 0/1 | http_403 1 | never |
| thelearningrooms.com | 1/1 | ok 1 | 2026-11-30 |
| thenewflatrate.com | 1/1 | ok 1 | 2026-11-13 |
| thepaypers.com | 1/1 | ok 1 | 2026-12-25 |
| theprintspace.co.uk | 1/1 | ok 1 | 2026-11-22 |
| theproducenews.com | 0/1 | http_403 1 | never |
| thequiltshow.com | 0/1 | empty 1 | never |
| theregister.com | 0/1 | redirect 1 | never |
| theseoteacher.com.au | 1/1 | ok 1 | 2026-11-10 |
| thinkific.com | 1/1 | ok 1 | 2026-11-24 |
| thirtyoneeight.org | 1/1 | ok 1 | 2026-11-14 |
| ticketspotapp.com | 1/1 | ok 1 | 2026-12-20 |
| tide-marketing-site-wip.tide.co | 0/1 | http_404 1 | never |
| tidyhq.com | 1/1 | ok 1 | 2026-11-14 |
| tiktok.devcloudsoftware.com | 0/1 | environment 1 | never |
| timetastic.co.uk | 1/1 | ok 1 | 2026-12-24 |
| tinyops-studio-site.ancient-field-1495.workers.dev | 1/1 | ok 1 | 2026-12-23 |
| titleii.org | 1/1 | ok 1 | 2026-11-28 |
| tl.wordpress.org | 1/1 | ok 1 | 2026-11-28 |
| todaysveterinarybusiness.com | 1/1 | ok 1 | 2026-11-20 |
| tonsofskills.com | 1/1 | ok 1 | 2026-11-18 |
| topaihubs.com | 1/1 | ok 1 | 2026-11-18 |
| toptechtidbits.com | 1/1 | ok 1 | 2026-12-18 |
| tosdr.org | 0/1 | http_404 1 | never |
| touch-mapper.org | 0/1 | empty 1 | never |
| touch-sight.vercel.app | 1/1 | ok 1 | 2026-12-05 |
| toxicode.fr | 0/1 | http_5xx 1 | never |
| tpgi.com | 0/1 | redirect 1 | never |
| trackbill.com | 0/1 | environment 1 | never |
| tracker.moodle.org | 0/1 | redirect 1 | never |
| trackjs.com | 1/1 | ok 1 | 2026-11-25 |
| trackssl.com | 1/1 | ok 1 | 2026-11-25 |
| trade.ec.europa.eu | 1/1 | ok 1 | 2026-11-30 |
| trainerswarehouse.com | 1/1 | ok 1 | 2026-12-01 |
| trainingindustry.com | 1/1 | ok 1 | 2026-11-24 |
| transistor.fm | 1/1 | ok 1 | 2026-12-08 |
| tray.ai | 1/1 | ok 1 | 2026-12-17 |
| triagecancer.org | 1/1 | ok 1 | 2026-11-28 |
| trinket.io | 1/1 | ok 1 | 2026-12-16 |
| triplogmileage.com | 0/1 | redirect 1 | never |
| trippz.com | 1/1 | ok 1 | 2026-11-23 |
| trust.kahoot.com | 1/1 | ok 1 | 2026-12-21 |
| trustradius.com | 0/1 | http_403 1 | never |
| turbotax.intuit.com | 1/1 | ok 1 | 2026-12-21 |
| turfnet.com | 0/1 | http_404 1 | never |
| turgorlabs.com | 1/1 | ok 1 | 2026-12-22 |
| tutordex.net | 1/1 | ok 1 | 2026-11-24 |
| typeform.com | 0/1 | redirect 1 | never |
| uaw4121.org | 1/1 | ok 1 | 2026-11-25 |
| uc3.cdlib.org | 1/1 | ok 1 | 2026-11-11 |
| ucop.edu | 1/1 | ok 1 | 2026-11-30 |
| uh.edu | 1/1 | ok 1 | 2026-12-01 |
| uk.grcsolutions.io | 0/1 | redirect 1 | never |
| ukqu.co.uk | 0/1 | http_5xx 1 | never |
| umaine.edu | 0/1 | http_5xx 1 | never |
| unpuzzld.com | 0/1 | empty 1 | never |
| updates.kickstarter.com | 1/1 | ok 1 | 2026-12-21 |
| updates.propetware.com | 1/1 | ok 1 | 2026-12-04 |
| updates.pushpress.com | 1/1 | ok 1 | 2026-11-23 |
| upflow.io | 1/1 | ok 1 | 2026-11-19 |
| upheadsgame.com | 1/1 | ok 1 | 2026-12-18 |
| ups.com | 0/1 | http_403 1 | never |
| us.prairietest.com:443 | 1/1 | ok 1 | 2026-11-25 |
| us.yotoplay.com | 1/1 | ok 1 | 2026-12-24 |
| usacustomsclearance.com | 1/1 | ok 1 | 2026-12-07 |
| useauteur.com | 1/1 | ok 1 | 2026-11-23 |
| usehammock.com | 1/1 | ok 1 | 2026-11-19 |
| useitlonger.com | 1/1 | ok 1 | 2026-11-11 |
| usemechanic.com | 0/1 | redirect 1 | never |
| userflow.com | 0/1 | redirect 1 | never |
| uship.com | 1/1 | ok 1 | 2026-12-18 |
| ustechautomations.com | 1/1 | ok 1 | 2026-12-18 |
| v0.app | 1/1 | ok 1 | 2026-12-04 |
| vagaro.com | 1/1 | ok 1 | 2026-11-12 |
| vakilsearch.com | 0/1 | http_403 1 | never |
| vanishingincmagic.com | 0/1 | http_403 1 | never |
| vapi.ai | 1/1 | ok 1 | 2026-12-03 |
| vatcalc.com | 0/1 | http_403 1 | never |
| vault.manticgames.com | 0/1 | http_404 1 | never |
| vendordirectory.shrm.org | 0/1 | http_403 1 | never |
| vendors.support.withodyssey.com | 0/1 | http_403 1 | never |
| ventured-solutions.canny.io | 1/1 | ok 1 | 2026-12-19 |
| verapdf.org | 1/1 | ok 1 | 2026-12-01 |
| vercel-prod.konicaminolta.eu | 0/1 | http_404 1 | never |
| veridiansoftware.com | 1/1 | ok 1 | 2026-11-24 |
| verifiedvendorevents.com | 1/1 | ok 1 | 2026-12-20 |
| verify.aviator.co | 0/1 | redirect 1 | never |
| verimu.com | 1/1 | ok 1 | 2026-11-11 |
| verix.io | 0/1 | http_404 1 | never |
| versich.com | 1/1 | ok 1 | 2026-12-16 |
| vetstoria.com | 1/1 | ok 1 | 2026-12-11 |
| vibecodingcost.pages.dev | 0/1 | timeout 1 | never |
| vic.gov.au | 1/1 | ok 1 | 2026-12-12 |
| vin-assetz.vercel.app | 1/1 | ok 1 | 2026-12-12 |
| vinci-26-website.pages.dev | 1/1 | ok 1 | 2026-12-04 |
| viperscout.com | 0/1 | empty 1 | never |
| virtualbadge.io | 1/1 | ok 1 | 2026-11-10 |
| vision-calibrator.pages.dev | 1/1 | ok 1 | 2026-12-18 |
| visualping.io | 1/1 | ok 1 | 2026-12-18 |
| vletools.com | 0/1 | empty 1 | never |
| voice-ai.canny.io | 0/1 | http_404 1 | never |
| volunteer.handsonnwnc.org | 0/1 | http_403 1 | never |
| volunteering.sfmfoodbank.org | 0/1 | http_403 1 | never |
| volunteerledger.com | 1/1 | ok 1 | 2026-11-24 |
| vxt.co.nz | 0/1 | redirect 1 | never |
| waamh.org.au | 1/1 | ok 1 | 2026-11-21 |
| waitlist.me | 1/1 | ok 1 | 2026-11-12 |
| waitlistping.com | 1/1 | ok 1 | 2026-11-20 |
| waiversign.com | 1/1 | ok 1 | 2026-11-24 |
| washingtonian.com | 1/1 | ok 1 | 2026-12-14 |
| waterdata.usgs.gov | 1/1 | ok 1 | 2026-12-16 |
| waveapps.vanillacommunities.com | 0/1 | environment 1 | never |
| wavespeed.ai | 1/1 | ok 1 | 2026-12-01 |
| web3forms.com | 0/1 | http_403 1 | never |
| webcf.waybackmachine.org | 0/1 | http_5xx 1 | never |
| weblearning.psu.edu | 1/1 | ok 1 | 2026-11-25 |
| webmasters.stackexchange.com | 0/1 | http_403 1 | never |
| webrun.ai | 1/1 | ok 1 | 2026-12-10 |
| webyes.com | 1/1 | ok 1 | 2026-12-01 |
| weddinghero.ca | 1/1 | ok 1 | 2026-12-01 |
| welda.app | 1/1 | ok 1 | 2026-12-23 |
| wetcanvas.com | 0/1 | http_403 1 | never |
| wezterm.org | 1/1 | ok 1 | 2026-12-11 |
| whitelabel.woobox.com | 1/1 | ok 1 | 2026-12-20 |
| wholingo.vercel.app | 1/1 | ok 1 | 2026-12-19 |
| wiesbadencommunityspousesclub.wildapricot.org | 0/1 | redirect 1 | never |
| wiki.team102.org | 1/1 | ok 1 | 2026-12-15 |
| wildwoodcanada.com | 1/1 | ok 1 | 2026-11-26 |
| wirestock.io | 1/1 | ok 1 | 2026-12-13 |
| wise.com | 1/1 | ok 1 | 2026-12-07 |
| wise.vub.ac.be | 0/1 | http_5xx 1 | never |
| wisernotify.com | 1/1 | ok 1 | 2026-12-13 |
| withhimanshu.com | 1/1 | ok 1 | 2026-12-20 |
| withodyssey.com | 1/1 | ok 1 | 2026-12-01 |
| wix.com | 1/1 | ok 1 | 2026-12-18 |
| wordstream.com | 0/1 | empty 1 | never |
| wordwall.net | 0/1 | http_403 1 | never |
| workbright.com | 1/1 | ok 1 | 2026-12-14 |
| workiz.com | 1/1 | ok 1 | 2026-12-10 |
| workpingapp.vercel.app | 1/1 | ok 1 | 2026-11-18 |
| worksafe.qld.gov.au | 0/1 | http_403 1 | never |
| worldbank.github.io | 1/1 | ok 1 | 2026-12-20 |
| wpamelia.nolt.io | 0/1 | http_403 1 | never |
| wpmudev.com | 1/1 | ok 1 | 2026-11-25 |
| wpnews.pro | 1/1 | ok 1 | 2026-12-12 |
| wpscan.com | 1/1 | ok 1 | 2026-11-25 |
| wpsec.com | 0/1 | http_403 1 | never |
| wpsheeteditor.com | 1/1 | ok 1 | 2026-12-15 |
| wtb.wa.gov | 1/1 | ok 1 | 2026-11-21 |
| www.1-fix.com | 1/1 | ok 1 | 2026-11-11 |
| www.1099online.com | 1/1 | ok 1 | 2026-11-14 |
| www.1edtech.org | 1/1 | ok 1 | 2026-12-22 |
| www.3dissue.com | 1/1 | ok 1 | 2026-11-24 |
| www.a11ypulse.com | 1/1 | ok 1 | 2026-12-13 |
| www.aam-us.org | 1/1 | ok 1 | 2026-12-05 |
| www.aarp.org | 0/1 | http_403 1 | never |
| www.abby.com | 1/1 | ok 1 | 2026-12-24 |
| www.accessible-email.org | 1/1 | ok 1 | 2026-12-21 |
| www.accessiway.com | 1/1 | ok 1 | 2026-12-17 |
| www.accesslint.com | 1/1 | ok 1 | 2026-12-02 |
| www.accessnewswire.com | 0/1 | http_403 1 | never |
| www.accessplanit.com | 1/1 | ok 1 | 2026-11-24 |
| www.accountable.de | 1/1 | ok 1 | 2026-11-11 |
| www.accountantsdaily.com.au | 1/1 | ok 1 | 2026-12-24 |
| www.accountingtoday.com | 1/1 | ok 1 | 2026-12-03 |
| www.acquia.com | 1/1 | ok 1 | 2026-11-28 |
| www.actionscost.com | 1/1 | ok 1 | 2026-12-16 |
| www.activepieces.com | 1/1 | ok 1 | 2026-12-01 |
| www.adacompliancepros.com | 1/1 | ok 1 | 2026-12-04 |
| www.adaptive.build | 1/1 | ok 1 | 2026-11-23 |
| www.adaptiveus.com | 1/1 | ok 1 | 2026-12-22 |
| www.adatitleiii.com | 1/1 | ok 1 | 2026-12-04 |
| www.adweek.com | 1/1 | ok 1 | 2026-11-28 |
| www.aedaf.es | 1/1 | ok 1 | 2026-12-10 |
| www.aestheticrecord.com | 1/1 | ok 1 | 2026-12-18 |
| www.afec.es | 1/1 | ok 1 | 2026-12-25 |
| www.affinity.studio | 1/1 | ok 1 | 2026-12-19 |
| www.afslaw.com | 1/1 | ok 1 | 2026-11-23 |
| www.aft.org | 1/1 | ok 1 | 2026-12-22 |
| www.agensi.io | 1/1 | ok 1 | 2026-11-22 |
| www.aiaworldwide.com | 1/1 | ok 1 | 2026-11-21 |
| www.airtable.com | 1/1 | ok 1 | 2026-12-23 |
| www.alchemer.com | 1/1 | ok 1 | 2026-12-18 |
| www.allisonhardy.com | 1/1 | ok 1 | 2026-12-15 |
| www.ambrite.ca | 1/1 | ok 1 | 2026-11-18 |
| www.americanmedspa.org | 1/1 | ok 1 | 2026-12-18 |
| www.americansalon.com | 0/1 | http_403 1 | never |
| www.americorps.gov | 1/1 | ok 1 | 2026-11-24 |
| www.androidauthority.com | 0/1 | http_403 1 | never |
| www.antidote.info | 1/1 | ok 1 | 2026-12-01 |
| www.aplos.com | 0/1 | http_403 1 | never |
| www.applause.com | 1/1 | ok 1 | 2026-12-19 |
| www.approvalmax.com | 1/1 | ok 1 | 2026-11-14 |
| www.appsubmitter.io | 1/1 | ok 1 | 2026-12-16 |
| www.appsumo.com | 1/1 | ok 1 | 2026-11-25 |
| www.apptoto.com | 1/1 | ok 1 | 2026-12-04 |
| www.appypie.com | 1/1 | ok 1 | 2026-12-18 |
| www.arbo.org | 1/1 | ok 1 | 2026-12-15 |
| www.archiveinabox.com | 1/1 | ok 1 | 2026-11-24 |
| www.arcual.com | 1/1 | ok 1 | 2026-11-22 |
| www.arkansasonline.com | 1/1 | ok 1 | 2026-11-10 |
| www.arketa.com | 1/1 | ok 1 | 2026-11-18 |
| www.arlo.co | 1/1 | ok 1 | 2026-11-24 |
| www.arnoldporter.com | 1/1 | ok 1 | 2026-11-28 |
| www.artstorefronts.com | 1/1 | ok 1 | 2026-12-18 |
| www.asbfeo.gov.au | 0/1 | http_5xx 1 | never |
| www.ashurstperkinscoie.com | 0/1 | http_404 1 | never |
| www.askvera.co.uk | 0/1 | environment 1 | never |
| www.asset.accountant | 0/1 | empty 1 | never |
| www.aswb.org | 1/1 | ok 1 | 2026-11-24 |
| www.atxcommunity.com | 1/1 | ok 1 | 2026-12-24 |
| www.australiansuper.com | 0/1 | http_403 1 | never |
| www.avaza.com | 1/1 | ok 1 | 2026-11-18 |
| www.aviator.co | 1/1 | ok 1 | 2026-12-09 |
| www.azleg.gov | 1/1 | ok 1 | 2026-12-04 |
| www.b2brouter.net | 1/1 | ok 1 | 2026-11-30 |
| www.backerkit.com | 0/1 | http_403 1 | never |
| www.bakerdonelson.com | 1/1 | ok 1 | 2026-11-28 |
| www.bakertilly.de | 0/1 | http_404 1 | never |
| www.bandwango.com | 1/1 | ok 1 | 2026-12-04 |
| www.banterspeech.com.au | 1/1 | ok 1 | 2026-11-21 |
| www.barandbench.com | 1/1 | ok 1 | 2026-12-11 |
| www.bathnes.gov.uk | 1/1 | ok 1 | 2026-11-28 |
| www.bayshorechristianschool.org | 1/1 | ok 1 | 2026-11-24 |
| www.bdo.ca | 0/1 | http_403 1 | never |
| www.beehiiv.com | 1/1 | ok 1 | 2026-12-20 |
| www.bestbuy.com | 0/1 | http_5xx 1 | never |
| www.betterimpact.com | 0/1 | http_404 1 | never |
| www.beveragedaily.com | 1/1 | ok 1 | 2026-11-12 |
| www.biaw.com | 1/1 | ok 1 | 2026-12-24 |
| www.bigcartel.com | 1/1 | ok 1 | 2026-11-22 |
| www.bigcommerce.com | 1/1 | ok 1 | 2026-11-22 |
| www.bitdefender.com | 1/1 | ok 1 | 2026-12-20 |
| www.blog.owna.com.au | 0/1 | redirect 1 | never |
| www.boe.es | 1/1 | ok 1 | 2026-12-11 |
| www.booker-app.com | 1/1 | ok 1 | 2026-11-23 |
| www.bookitlive.net | 1/1 | ok 1 | 2026-11-24 |
| www.boomlearning.com | 1/1 | ok 1 | 2026-12-03 |
| www.bostonglobe.com | 1/1 | ok 1 | 2026-12-25 |
| www.brailleauthority.org | 1/1 | ok 1 | 2026-12-05 |
| www.briegercreative.com | 1/1 | ok 1 | 2026-12-21 |
| www.brightpay.co.uk | 1/1 | ok 1 | 2026-12-12 |
| www.britishequestrian.org.uk | 0/1 | empty 1 | never |
| www.brown.edu | 1/1 | ok 1 | 2026-12-01 |
| www.buenaparklibrary.org | 1/1 | ok 1 | 2026-11-28 |
| www.builtbyfoundry.io | 1/1 | ok 1 | 2026-12-20 |
| www.business.com | 0/1 | http_404 1 | never |
| www.businessinfo.cz | 0/1 | http_403 1 | never |
| www.businesswire.com | 0/1 | http_403 1 | never |
| www.cacfp.org | 1/1 | ok 1 | 2026-12-05 |
| www.callrail.com | 1/1 | ok 1 | 2026-11-28 |
| www.calrest.org | 1/1 | ok 1 | 2026-11-27 |
| www.calxa.com | 1/1 | ok 1 | 2026-11-14 |
| www.campai.com | 1/1 | ok 1 | 2026-11-24 |
| www.canyou.com.au | 1/1 | ok 1 | 2026-11-17 |
| www.capitalone.com | 1/1 | ok 1 | 2026-11-29 |
| www.capium.com | 1/1 | ok 1 | 2026-11-21 |
| www.captaindns.com | 1/1 | ok 1 | 2026-11-11 |
| www.capterra.ca | 0/1 | http_403 1 | never |
| www.capterra.com.au | 0/1 | http_403 1 | never |
| www.castanet.net | 0/1 | http_403 1 | never |
| www.cbpp.org | 0/1 | http_403 1 | never |
| www.cbussuper.com.au | 1/1 | ok 1 | 2026-12-10 |
| www.ccjdigital.com | 0/1 | http_403 1 | never |
| www.cda.org | 1/1 | ok 1 | 2026-12-14 |
| www.cdata.com | 1/1 | ok 1 | 2026-12-24 |
| www.cdocs.com | 0/1 | redirect 1 | never |
| www.cebroker.com | 1/1 | ok 1 | 2026-12-24 |
| www.centralprivate.org | 1/1 | ok 1 | 2026-11-24 |
| www.cezoom.com | 0/1 | http_404 1 | never |
| www.chaponline.com | 1/1 | ok 1 | 2026-11-10 |
| www.charliehr.com | 1/1 | ok 1 | 2026-11-21 |
| www.chaserhq.com | 1/1 | ok 1 | 2026-11-19 |
| www.chcanys.org | 1/1 | ok 1 | 2026-11-28 |
| www.checkcherry.com | 1/1 | ok 1 | 2026-12-01 |
| www.cheddarup.com | 1/1 | ok 1 | 2026-11-24 |
| www.cheltenhamfestivals.org | 0/1 | http_403 1 | never |
| www.chestnut.so | 1/1 | ok 1 | 2026-12-23 |
| www.chift.eu | 1/1 | ok 1 | 2026-11-23 |
| www.choirgenius.com | 1/1 | ok 1 | 2026-12-01 |
| www.chorusaccess.org | 1/1 | ok 1 | 2026-11-25 |
| www.chrobinson.com | 1/1 | ok 1 | 2026-12-07 |
| www.chronicle.com | 0/1 | http_403 1 | never |
| www.cipp.org.uk | 1/1 | ok 1 | 2026-11-12 |
| www.cisa.gov | 1/1 | ok 1 | 2026-11-11 |
| www.cityofevanston.org | 1/1 | ok 1 | 2026-11-30 |
| www.civicchamps.com | 1/1 | ok 1 | 2026-11-24 |
| www.classcardapp.com | 1/1 | ok 1 | 2026-11-24 |
| www.classcentral.com | 0/1 | http_403 1 | never |
| www.classroom-currency.com | 1/1 | ok 1 | 2026-12-22 |
| www.cleanlink.com | 1/1 | ok 1 | 2026-11-20 |
| www.clearbooks.co.uk | 1/1 | ok 1 | 2026-11-12 |
| www.cledara.com | 1/1 | ok 1 | 2026-11-29 |
| www.clemson.edu | 1/1 | ok 1 | 2026-12-19 |
| www.cleveland19.com | 1/1 | ok 1 | 2026-12-20 |
| www.cliniko.com | 1/1 | ok 1 | 2026-11-21 |
| www.clockon.com.au | 1/1 | ok 1 | 2026-12-10 |
| www.closewise.com | 1/1 | ok 1 | 2026-12-17 |
| www.cmswire.com | 1/1 | ok 1 | 2026-12-25 |
| www.cnn.com | 0/1 | http_404 1 | never |
| www.cof.org | 1/1 | ok 1 | 2026-12-05 |
| www.collarcityconsulting.com | 1/1 | ok 1 | 2026-12-05 |
| www.collectorsclub.org | 1/1 | ok 1 | 2026-11-24 |
| www.color-blindness.com | 1/1 | ok 1 | 2026-12-11 |
| www.colorado.edu | 1/1 | ok 1 | 2026-12-21 |
| www.commoninja.com | 1/1 | ok 1 | 2026-12-13 |
| www.commonsense.org | 1/1 | ok 1 | 2026-12-15 |
| www.communityforce.com | 0/1 | http_404 1 | never |
| www.compliancecalendar.in | 0/1 | environment 1 | never |
| www.consumerfinance.gov | 1/1 | ok 1 | 2026-12-20 |
| www.continue.dev | 0/1 | http_404 1 | never |
| www.contractingbusiness.com | 1/1 | ok 1 | 2026-12-11 |
| www.contractormag.com | 1/1 | ok 1 | 2026-11-20 |
| www.contractsfinder.service.gov.uk | 1/1 | ok 1 | 2026-12-14 |
| www.controlc.com | 0/1 | http_5xx 1 | never |
| www.convertcalculator.com | 1/1 | ok 1 | 2026-11-20 |
| www.cookiehub.com | 1/1 | ok 1 | 2026-11-23 |
| www.cooley.com | 1/1 | ok 1 | 2026-12-21 |
| www.copytechnet.com | 1/1 | ok 1 | 2026-11-11 |
| www.cortex.io | 1/1 | ok 1 | 2026-12-17 |
| www.cov.com | 1/1 | ok 1 | 2026-12-05 |
| www.cps.edu | 1/1 | ok 1 | 2026-12-22 |
| www.crazypatterns.net | 1/1 | ok 1 | 2026-11-29 |
| www.credas.com | 0/1 | http_403 1 | never |
| www.crestlinevillagewaterca.gov | 1/1 | ok 1 | 2026-11-28 |
| www.cripps.co.uk | 1/1 | ok 1 | 2026-11-21 |
| www.cronista.com | 1/1 | ok 1 | 2026-12-18 |
| www.cs.purdue.edu | 1/1 | ok 1 | 2026-11-25 |
| www.cs.toronto.edu | 1/1 | ok 1 | 2026-11-25 |
| www.cs.umd.edu | 1/1 | ok 1 | 2026-11-25 |
| www.csc.gov.au | 0/1 | http_403 1 | never |
| www.csda.net | 1/1 | ok 1 | 2026-11-28 |
| www.csulb.edu | 1/1 | ok 1 | 2026-11-25 |
| www.cu.edu | 1/1 | ok 1 | 2026-11-25 |
| www.cubelelo.com | 1/1 | ok 1 | 2026-12-06 |
| www.cuit.columbia.edu | 0/1 | http_403 1 | never |
| www.cursorless.org | 1/1 | ok 1 | 2026-12-11 |
| www.cypress.io | 1/1 | ok 1 | 2026-12-08 |
| www.dat.com | 1/1 | ok 1 | 2026-12-21 |
| www.databuzz.com.au | 1/1 | ok 1 | 2026-12-03 |
| www.datavant.com | 1/1 | ok 1 | 2026-11-28 |
| www.dcjs.virginia.gov | 1/1 | ok 1 | 2026-11-24 |
| www.dea.gov | 0/1 | http_403 1 | never |
| www.deeplearning.ai | 1/1 | ok 1 | 2026-12-23 |
| www.deloitte.com | 1/1 | ok 1 | 2026-12-21 |
| www.dentaleconomics.com | 1/1 | ok 1 | 2026-11-20 |
| www.dentaltown.com | 1/1 | ok 1 | 2026-11-23 |
| www.desmos.com | 1/1 | ok 1 | 2026-12-22 |
| www.devonsomersettradingstandards.gov.uk | 0/1 | http_404 1 | never |
| www.dezeen.com | 1/1 | ok 1 | 2026-12-12 |
| www.dglaw.com | 1/1 | ok 1 | 2026-11-27 |
| www.digitala11y.com | 1/1 | ok 1 | 2026-11-30 |
| www.digitaltransactions.net | 1/1 | ok 1 | 2026-11-20 |
| www.digitaltrends.com | 1/1 | ok 1 | 2026-12-03 |
| www.dlapiper.com | 1/1 | ok 1 | 2026-11-25 |
| www.dli.pa.gov | 0/1 | redirect 1 | never |
| www.dmca.com | 1/1 | ok 1 | 2026-11-25 |
| www.donorfy.com | 1/1 | ok 1 | 2026-11-14 |
| www.dpi.nc.gov | 1/1 | ok 1 | 2026-12-01 |
| www.drakesoftware.com | 1/1 | ok 1 | 2026-12-05 |
| www.drbicuspid.com | 0/1 | http_403 1 | never |
| www.driversnote.com | 1/1 | ok 1 | 2026-12-06 |
| www.drupal.org | 0/1 | redirect 1 | never |
| www.dshs.texas.gov | 1/1 | ok 1 | 2026-12-12 |
| www.dvm360.com | 1/1 | ok 1 | 2026-12-25 |
| www.eastsuffolk.gov.uk | 0/1 | http_404 1 | never |
| www.easyship.com | 1/1 | ok 1 | 2026-12-18 |
| www.ebay.com | 0/1 | http_403 1 | never |
| www.ebglaw.com | 1/1 | ok 1 | 2026-12-05 |
| www.ebnerstolz.de | 1/1 | ok 1 | 2026-11-22 |
| www.ecclesiastical.com | 1/1 | ok 1 | 2026-11-17 |
| www.edisonos.com | 1/1 | ok 1 | 2026-12-01 |
| www.edmentum.com | 1/1 | ok 1 | 2026-12-08 |
| www.edtechinnovationhub.com | 1/1 | ok 1 | 2026-12-18 |
| www.edu-games.org | 1/1 | ok 1 | 2026-12-19 |
| www.educative.io | 1/1 | ok 1 | 2026-12-01 |
| www.educatorstechnology.com | 1/1 | ok 1 | 2026-12-08 |
| www.edugeek.net | 0/1 | http_403 1 | never |
| www.eff.org | 1/1 | ok 1 | 2026-11-30 |
| www.electriciantalk.com | 0/1 | redirect 1 | never |
| www.elektor.com | 0/1 | empty 1 | never |
| www.emptrust.com | 1/1 | ok 1 | 2026-12-14 |
| www.enrollware.com:443 | 0/1 | redirect 1 | never |
| www.enrollwaresolutions.com | 1/1 | ok 1 | 2026-11-24 |
| www.eoshd.com | 1/1 | ok 1 | 2026-12-13 |
| www.equalityhumanrights.com | 0/1 | http_403 1 | never |
| www.era.nih.gov | 1/1 | ok 1 | 2026-11-24 |
| www.eraofwe.com | 1/1 | ok 1 | 2026-11-30 |
| www.erp-recycling.org | 0/1 | empty 1 | never |
| www.ethyca.com | 0/1 | empty 1 | never |
| www.everpass.com | 0/1 | redirect 1 | never |
| www.evinced.com | 1/1 | ok 1 | 2026-12-19 |
| www.evri.com | 1/1 | ok 1 | 2026-11-22 |
| www.example.com | 1/1 | ok 1 | 2026-11-24 |
| www.expenseplus.co.uk | 1/1 | ok 1 | 2026-11-14 |
| www.exponentphilanthropy.org | 1/1 | ok 1 | 2026-11-24 |
| www.expresstaxexempt.com | 0/1 | http_404 1 | never |
| www.ezschoolapps.com | 0/1 | http_403 1 | never |
| www.famliclock.com | 1/1 | ok 1 | 2026-12-17 |
| www.faso.com | 0/1 | http_403 1 | never |
| www.featurebase.app | 1/1 | ok 1 | 2026-12-20 |
| www.feinberg.northwestern.edu | 1/1 | ok 1 | 2026-11-11 |
| www.fieldfisher.com | 0/1 | http_403 1 | never |
| www.fieldproxy.ai | 1/1 | ok 1 | 2026-12-11 |
| www.fiercehealthcare.com | 0/1 | http_403 1 | never |
| www.fightspam.gc.ca | 0/1 | redirect 1 | never |
| www.fillout.com | 1/1 | ok 1 | 2026-12-23 |
| www.financialwisdomforum.org | 1/1 | ok 1 | 2026-12-21 |
| www.finappie.com | 1/1 | ok 1 | 2026-12-24 |
| www.fingerlakes1.com | 1/1 | ok 1 | 2026-11-30 |
| www.fiscal-requirements.com | 1/1 | ok 1 | 2026-12-04 |
| www.fisherphillips.com | 1/1 | ok 1 | 2026-12-21 |
| www.fiskil.com | 1/1 | ok 1 | 2026-11-25 |
| www.fluxx.io | 1/1 | ok 1 | 2026-11-24 |
| www.fmcloud.fm | 1/1 | ok 1 | 2026-12-24 |
| www.fnbnews.com | 0/1 | http_5xx 1 | never |
| www.fooddocs.com | 1/1 | ok 1 | 2026-11-13 |
| www.fox13news.com | 1/1 | ok 1 | 2026-12-25 |
| www.fox35orlando.com | 1/1 | ok 1 | 2026-12-22 |
| www.foxbusiness.com | 1/1 | ok 1 | 2026-12-25 |
| www.frassaticatholicacademy.org | 1/1 | ok 1 | 2026-11-24 |
| www.freeformgames.com | 1/1 | ok 1 | 2026-12-19 |
| www.freelists.org | 0/1 | http_403 1 | never |
| www.freeonlinebooking.com | 1/1 | ok 1 | 2026-11-23 |
| www.freshfields.com | 1/1 | ok 1 | 2026-11-22 |
| www.freshplaza.com | 1/1 | ok 1 | 2026-12-07 |
| www.fresnocog.org | 1/1 | ok 1 | 2026-11-30 |
| www.future-ed.org | 1/1 | ok 1 | 2026-12-22 |
| www.fwc.gov.au | 0/1 | http_403 1 | never |
| www.gamedriver.io | 0/1 | http_403 1 | never |
| www.gardnermuseum.org | 1/1 | ok 1 | 2026-12-05 |
| www.gatherup.com | 1/1 | ok 1 | 2026-11-27 |
| www.gencon.com | 1/1 | ok 1 | 2026-11-29 |
| www.geographyrealm.com | 1/1 | ok 1 | 2026-12-11 |
| www.gesetze-im-internet.de | 1/1 | ok 1 | 2026-12-24 |
| www.getbento.com | 1/1 | ok 1 | 2026-11-27 |
| www.getclockwise.com | 1/1 | ok 1 | 2026-11-19 |
| www.gethealthie.com | 1/1 | ok 1 | 2026-12-25 |
| www.getnotra.com | 1/1 | ok 1 | 2026-12-17 |
| www.getservicify.com | 1/1 | ok 1 | 2026-11-26 |
| www.getsubly.com | 1/1 | ok 1 | 2026-11-30 |
| www.gettyimages.in | 0/1 | http_403 1 | never |
| www.getweave.com | 1/1 | ok 1 | 2026-12-18 |
| www.gitbook.com | 1/1 | ok 1 | 2026-11-25 |
| www.givepulse.com | 0/1 | redirect 1 | never |
| www.gma-cpa.com | 1/1 | ok 1 | 2026-12-19 |
| www.gmlaw.com | 1/1 | ok 1 | 2026-12-14 |
| www.gnu.org | 0/1 | http_429 1 | never |
| www.gocadmium.com | 1/1 | ok 1 | 2026-12-20 |
| www.goforma.com | 1/1 | ok 1 | 2026-12-17 |
| www.goldenvolunteer.com | 1/1 | ok 1 | 2026-11-24 |
| www.goodgrants.com | 1/1 | ok 1 | 2026-11-24 |
| www.gov.scot | 0/1 | empty 1 | never |
| www.govloop.com | 0/1 | http_403 1 | never |
| www.gradescope.com | 0/1 | redirect 1 | never |
| www.grammarly.com | 1/1 | ok 1 | 2026-11-10 |
| www.grandchallenges.gatech.edu | 1/1 | ok 1 | 2026-12-23 |
| www.grantable.co | 1/1 | ok 1 | 2026-11-24 |
| www.grantthornton.co.uk | 1/1 | ok 1 | 2026-12-07 |
| www.grantthornton.com.au | 1/1 | ok 1 | 2026-12-10 |
| www.gravityforms.com | 1/1 | ok 1 | 2026-11-24 |
| www.greengeeks.com | 1/1 | ok 1 | 2026-12-16 |
| www.greptile.com | 1/1 | ok 1 | 2026-12-05 |
| www.guardlayer.io | 1/1 | ok 1 | 2026-12-02 |
| www.guesty.com | 1/1 | ok 1 | 2026-12-18 |
| www.guidepup.dev | 1/1 | ok 1 | 2026-11-27 |
| www.gurully.com | 1/1 | ok 1 | 2026-12-22 |
| www.gwynedd.llyw.cymru | 1/1 | ok 1 | 2026-11-23 |
| www.hacienda.gob.es | 0/1 | redirect 1 | never |
| www.hackaprompt.com | 1/1 | ok 1 | 2026-12-14 |
| www.hallmaster.co.uk | 0/1 | timeout 1 | never |
| www.healthinfolaw.org | 1/1 | ok 1 | 2026-11-28 |
| www.helpnetsecurity.com | 1/1 | ok 1 | 2026-12-12 |
| www.hercampus.com | 1/1 | ok 1 | 2026-12-21 |
| www.heylistengames.org | 0/1 | http_404 1 | never |
| www.hiregaynell.com | 1/1 | ok 1 | 2026-11-28 |
| www.hisawyer.com | 1/1 | ok 1 | 2026-12-01 |
| www.hiveage.com | 1/1 | ok 1 | 2026-11-26 |
| www.homeroom.com | 1/1 | ok 1 | 2026-12-12 |
| www.hostaway.com | 1/1 | ok 1 | 2026-11-23 |
| www.housecomply.co.uk | 1/1 | ok 1 | 2026-12-24 |
| www.houstonmethodistcareers.org | 0/1 | http_404 1 | never |
| www.hse.gov.uk | 1/1 | ok 1 | 2026-11-24 |
| www.hsfkramer.com | 0/1 | http_403 1 | never |
| www.hudu.com | 1/1 | ok 1 | 2026-11-18 |
| www.humanware.com | 1/1 | ok 1 | 2026-12-21 |
| www.hvac-talk.com | 0/1 | redirect 1 | never |
| www.hvacrschool.com | 1/1 | ok 1 | 2026-11-20 |
| www.hygienetown.com | 1/1 | ok 1 | 2026-11-28 |
| www.ice.gov | 1/1 | ok 1 | 2026-12-14 |
| www.icompute-uk.com | 1/1 | ok 1 | 2026-12-13 |
| www.idoklad.cz | 1/1 | ok 1 | 2026-12-14 |
| www.ifpti.org | 1/1 | ok 1 | 2026-11-13 |
| www.inaturalist.org | 1/1 | ok 1 | 2026-12-17 |
| www.inca.ca | 1/1 | ok 1 | 2026-12-23 |
| www.indiafilings.com | 1/1 | ok 1 | 2026-11-23 |
| www.infoodle.com | 1/1 | ok 1 | 2026-11-14 |
| www.insightagent.app | 1/1 | ok 1 | 2026-11-15 |
| www.insperity.com | 0/1 | http_403 1 | never |
| www.instarenewal.com | 1/1 | ok 1 | 2026-11-18 |
| www.insurance-forums.com | 0/1 | http_403 1 | never |
| www.insurance.wa.gov | 1/1 | ok 1 | 2026-11-21 |
| www.investmentexecutive.com | 1/1 | ok 1 | 2026-12-21 |
| www.ionos.com | 1/1 | ok 1 | 2026-12-16 |
| www.ipswich.co.uk | 1/1 | ok 1 | 2026-12-20 |
| www.it-recht-kanzlei.de | 1/1 | ok 1 | 2026-11-22 |
| www.itgovernance.co.uk | 0/1 | redirect 1 | never |
| www.itpro.com | 1/1 | ok 1 | 2026-12-17 |
| www.itv.com | 0/1 | http_5xx 1 | never |
| www.jackrabbitclass.com | 1/1 | ok 1 | 2026-11-24 |
| www.jcls.org | 1/1 | ok 1 | 2026-12-18 |
| www.jeffbullas.com | 1/1 | ok 1 | 2026-12-04 |
| www.jenova.ai | 0/1 | http_404 1 | never |
| www.jetbrains.com | 1/1 | ok 1 | 2026-12-22 |
| www.jmu.edu | 1/1 | ok 1 | 2026-12-02 |
| www.joinzipper.com | 1/1 | ok 1 | 2026-12-01 |
| www.just-drinks.com | 1/1 | ok 1 | 2026-11-12 |
| www.justanswer.com | 0/1 | http_403 1 | never |
| www.justice.gov.uk | 1/1 | ok 1 | 2026-12-24 |
| www.k12jobspot.com | 0/1 | http_404 1 | never |
| www.kansasworks.com | 0/1 | http_403 1 | never |
| www.khaitanco.com | 1/1 | ok 1 | 2026-11-23 |
| www.khanmigo.ai | 1/1 | ok 1 | 2026-11-24 |
| www.kicktraq.com | 0/1 | empty 1 | never |
| www.kidcheck.com | 1/1 | ok 1 | 2026-11-28 |
| www.kimai.org | 1/1 | ok 1 | 2026-11-18 |
| www.klaviyo.com | 1/1 | ok 1 | 2026-11-20 |
| www.klgates.com | 1/1 | ok 1 | 2026-11-22 |
| www.kshb.com | 1/1 | ok 1 | 2026-12-20 |
| www.laborlawcenter.com | 1/1 | ok 1 | 2026-12-14 |
| www.lancaster.ac.uk | 1/1 | ok 1 | 2026-12-05 |
| www.landlordvision.co.uk | 1/1 | ok 1 | 2026-11-26 |
| www.lawcommentary.com | 1/1 | ok 1 | 2026-12-25 |
| www.lawnandlandscape.com | 0/1 | empty 1 | never |
| www.lawnsite.com | 0/1 | redirect 1 | never |
| www.ldi.la.gov | 0/1 | http_403 1 | never |
| www.leadsie.com | 1/1 | ok 1 | 2026-12-06 |
| www.learnworlds.com | 1/1 | ok 1 | 2026-12-01 |
| www.lefrancaisdesaffaires.fr | 1/1 | ok 1 | 2026-12-01 |
| www.leg.state.fl.us | 1/1 | ok 1 | 2026-12-04 |
| www.legalwiz.in | 1/1 | ok 1 | 2026-11-23 |
| www.legis.iowa.gov | 1/1 | ok 1 | 2026-11-23 |
| www.lethub.co | 1/1 | ok 1 | 2026-11-13 |
| www.letstalkshop.com | 1/1 | ok 1 | 2026-12-20 |
| www.levelaccess.com | 1/1 | ok 1 | 2026-12-01 |
| www.lexisnexis.co.uk | 1/1 | ok 1 | 2026-12-24 |
| www.lifesavingsociety.com | 1/1 | ok 1 | 2026-11-24 |
| www.lighthousehq.com | 1/1 | ok 1 | 2026-12-14 |
| www.lightspeedsystems.com | 1/1 | ok 1 | 2026-12-22 |
| www.lime-technologies.com | 1/1 | ok 1 | 2026-11-25 |
| www.liveimpact.org | 1/1 | ok 1 | 2026-11-24 |
| www.lmc.org | 1/1 | ok 1 | 2026-11-28 |
| www.localfalcon.com | 1/1 | ok 1 | 2026-12-23 |
| www.loffler.com | 1/1 | ok 1 | 2026-11-11 |
| www.london.ac.uk | 1/1 | ok 1 | 2026-11-30 |
| www.love2d.org | 0/1 | http_403 1 | never |
| www.lovingly.com | 0/1 | redirect 1 | never |
| www.ltcillinois.org | 1/1 | ok 1 | 2026-11-24 |
| www.lumalexlaw.com | 1/1 | ok 1 | 2026-12-05 |
| www.makeinfluence.com | 1/1 | ok 1 | 2026-11-15 |
| www.manager.cloud | 1/1 | ok 1 | 2026-12-03 |
| www.marginedge.com | 1/1 | ok 1 | 2026-12-25 |
| www.massachusetts.edu | 1/1 | ok 1 | 2026-11-28 |
| www.mayerbrown.com | 1/1 | ok 1 | 2026-12-10 |
| www.mckinneytexas.org | 0/1 | http_403 1 | never |
| www.mcpjam.com | 1/1 | ok 1 | 2026-12-24 |
| www.meevo.com | 1/1 | ok 1 | 2026-11-28 |
| www.mencap.org.uk | 0/1 | http_403 1 | never |
| www.mentimeter.com | 1/1 | ok 1 | 2026-12-10 |
| www.menutiger.com | 1/1 | ok 1 | 2026-12-04 |
| www.michigan.gov | 0/1 | http_403 1 | never |
| www.millerthomson.com | 1/1 | ok 1 | 2026-12-21 |
| www.minterellison.com | 0/1 | http_403 1 | never |
| www.mitti.com | 1/1 | ok 1 | 2026-11-13 |
| www.mnp.ca | 0/1 | http_403 1 | never |
| www.mobiletransaction.org | 1/1 | ok 1 | 2026-12-10 |
| www.modernsalon.com | 1/1 | ok 1 | 2026-11-20 |
| www.moego.pet | 1/1 | ok 1 | 2026-12-16 |
| www.mondaq.com | 0/1 | redirect 1 | never |
| www.moneysoft.co.uk | 1/1 | ok 1 | 2026-12-12 |
| www.monster.com | 0/1 | http_403 1 | never |
| www.monsterinsights.com | 1/1 | ok 1 | 2026-11-28 |
| www.montana.edu | 1/1 | ok 1 | 2026-11-25 |
| www.morganlewis.com | 1/1 | ok 1 | 2026-12-14 |
| www.mote.com | 1/1 | ok 1 | 2026-12-18 |
| www.motivenotes.ai | 1/1 | ok 1 | 2026-12-05 |
| www.motoslave.net | 1/1 | ok 1 | 2026-12-02 |
| www.mtas.tennessee.edu | 1/1 | ok 1 | 2026-12-17 |
| www.my.freelancer.com | 1/1 | ok 1 | 2026-12-24 |
| www.myaifrontdesk.com | 1/1 | ok 1 | 2026-11-19 |
| www.myhr.works | 1/1 | ok 1 | 2026-11-21 |
| www.mykaleidoscope.com | 1/1 | ok 1 | 2026-11-24 |
| www.myschoolyear.com | 0/1 | http_403 1 | never |
| www.nasaa.org | 1/1 | ok 1 | 2026-11-21 |
| www.nationalforests.org | 1/1 | ok 1 | 2026-11-24 |
| www.nationalnotary.org | 1/1 | ok 1 | 2026-12-17 |
| www.ncrla.org | 1/1 | ok 1 | 2026-11-13 |
| www.ncsl.org | 0/1 | http_403 1 | never |
| www.ncura.edu | 1/1 | ok 1 | 2026-11-24 |
| www.nds.org.au | 0/1 | http_404 1 | never |
| www.nerdwallet.com | 0/1 | http_403 1 | never |
| www.netflix.com | 0/1 | empty 1 | never |
| www.news4jax.com | 1/1 | ok 1 | 2026-12-20 |
| www.newser.com | 1/1 | ok 1 | 2026-12-18 |
| www.newstribune.com | 1/1 | ok 1 | 2026-12-01 |
| www.nextsoftwaresolutions.com | 1/1 | ok 1 | 2026-12-01 |
| www.nhpr.org | 1/1 | ok 1 | 2026-12-04 |
| www.niaid.nih.gov | 1/1 | ok 1 | 2026-11-11 |
| www.nickel.com | 1/1 | ok 1 | 2026-12-13 |
| www.nightofmystery.com | 1/1 | ok 1 | 2026-12-19 |
| www.nigms.nih.gov | 1/1 | ok 1 | 2026-11-11 |
| www.nlm.nih.gov | 1/1 | ok 1 | 2026-12-15 |
| www.northcarolinahealthnews.org | 1/1 | ok 1 | 2026-12-12 |
| www.northwestern.edu | 1/1 | ok 1 | 2026-11-25 |
| www.notaryproapp.com | 0/1 | empty 1 | never |
| www.novo.co | 1/1 | ok 1 | 2026-12-13 |
| www.nslookup.io | 1/1 | ok 1 | 2026-12-16 |
| www.nspra.org | 1/1 | ok 1 | 2026-11-24 |
| www.numbas.org.uk | 1/1 | ok 1 | 2026-11-25 |
| www.nutrient.io | 1/1 | ok 1 | 2026-12-24 |
| www.nvaccess.org | 0/1 | redirect 1 | never |
| www.nycservice.org | 1/1 | ok 1 | 2026-12-12 |
| www.odoo.com | 1/1 | ok 1 | 2026-11-26 |
| www.ombo.nsw.gov.au | 1/1 | ok 1 | 2026-12-21 |
| www.ombudsman.org.uk | 1/1 | ok 1 | 2026-12-14 |
| www.omeka.net | 1/1 | ok 1 | 2026-11-24 |
| www.on1.com | 1/1 | ok 1 | 2026-12-20 |
| www.onecal.io | 1/1 | ok 1 | 2026-12-04 |
| www.onefile.co.uk | 1/1 | ok 1 | 2026-11-24 |
| www.onetrust.com | 1/1 | ok 1 | 2026-12-21 |
| www.onlinejobs.ph | 1/1 | ok 1 | 2026-11-10 |
| www.ontario.ca | 0/1 | http_403 1 | never |
| www.openai.com | 1/1 | ok 1 | 2026-12-23 |
| www.opendental.com | 1/1 | ok 1 | 2026-11-28 |
| www.opslevel.com | 1/1 | ok 1 | 2026-12-17 |
| www.optumflex.live | 0/1 | environment 1 | never |
| www.ordermentum.com | 1/1 | ok 1 | 2026-11-20 |
| www.osiaffiliate.com | 0/1 | http_404 1 | never |
| www.osnews.com | 0/1 | http_403 1 | never |
| www.outbrick.site | 1/1 | ok 1 | 2026-12-18 |
| www.outintheboons.me | 1/1 | ok 1 | 2026-12-20 |
| www.paloalto.gov | 0/1 | http_404 1 | never |
| www.parentbooker.com | 1/1 | ok 1 | 2026-11-24 |
| www.parenttrack.io | 1/1 | ok 1 | 2026-11-24 |
| www.partnero.com | 1/1 | ok 1 | 2026-12-20 |
| www.passcreator.com | 1/1 | ok 1 | 2026-11-21 |
| www.pathstoliteracy.org | 1/1 | ok 1 | 2026-12-21 |
| www.patriotsoftware.com | 1/1 | ok 1 | 2026-11-12 |
| www.paycat.com.au | 1/1 | ok 1 | 2026-11-30 |
| www.paycom.com | 1/1 | ok 1 | 2026-12-14 |
| www.payhelm.com | 1/1 | ok 1 | 2026-11-15 |
| www.paylocity.com | 0/1 | empty 1 | never |
| www.paypalobjects.com | 1/1 | ok 1 | 2026-12-20 |
| www.pcgamer.com | 1/1 | ok 1 | 2026-12-13 |
| www.pdmpassist.org | 1/1 | ok 1 | 2026-12-05 |
| www.pearson.com | 1/1 | ok 1 | 2026-12-08 |
| www.peekpro.com | 1/1 | ok 1 | 2026-11-28 |
| www.pentaxforums.com | 0/1 | http_403 1 | never |
| www.perkins.org | 0/1 | http_403 1 | never |
| www.petbusinessworld.co.uk | 1/1 | ok 1 | 2026-12-11 |
| www.peterborough-diocese.org.uk | 0/1 | http_404 1 | never |
| www.pgcps.org | 1/1 | ok 1 | 2026-12-22 |
| www.phaa.org | 1/1 | ok 1 | 2026-11-10 |
| www.phila.gov | 1/1 | ok 1 | 2026-12-25 |
| www.photoworkout.com | 1/1 | ok 1 | 2026-12-13 |
| www.php.net | 1/1 | ok 1 | 2026-12-16 |
| www.pike13.com | 1/1 | ok 1 | 2026-11-24 |
| www.pirateship.com | 1/1 | ok 1 | 2026-12-13 |
| www.planning.org | 1/1 | ok 1 | 2026-11-30 |
| www.playmime.com | 1/1 | ok 1 | 2026-12-18 |
| www.plesk.com | 1/1 | ok 1 | 2026-12-16 |
| www.pmlawyers.com.au | 1/1 | ok 1 | 2026-11-21 |
| www.podatki.gov.pl | 1/1 | ok 1 | 2026-12-17 |
| www.podium.com | 1/1 | ok 1 | 2026-12-18 |
| www.port.io | 1/1 | ok 1 | 2026-12-17 |
| www.postgresql.org | 1/1 | ok 1 | 2026-11-25 |
| www.ppihx.com | 0/1 | http_5xx 1 | never |
| www.praxikon.com | 1/1 | ok 1 | 2026-11-17 |
| www.preparertraining.com | 1/1 | ok 1 | 2026-12-15 |
| www.preprints.org | 0/1 | empty 1 | never |
| www.presspadapp.com | 1/1 | ok 1 | 2026-11-24 |
| www.printondemandbusiness.com | 1/1 | ok 1 | 2026-12-20 |
| www.prismrisk.gov | 0/1 | http_403 1 | never |
| www.privacyon.com | 1/1 | ok 1 | 2026-12-23 |
| www.prnewswire.com | 1/1 | ok 1 | 2026-12-25 |
| www.procaresoftware.com | 1/1 | ok 1 | 2026-11-28 |
| www.promptfoo.dev | 1/1 | ok 1 | 2026-12-23 |
| www.propertyme.com.au | 1/1 | ok 1 | 2026-12-05 |
| www.proteacher.net | 0/1 | http_403 1 | never |
| www.protrainings.com | 0/1 | redirect 1 | never |
| www.provet.com | 1/1 | ok 1 | 2026-12-11 |
| www.psychiatrictimes.com | 1/1 | ok 1 | 2026-12-05 |
| www.psychiatry.org | 1/1 | ok 1 | 2026-12-05 |
| www.punchpass.com | 1/1 | ok 1 | 2026-11-18 |
| www.purdue.edu | 1/1 | ok 1 | 2026-12-16 |
| www.purlsoho.com | 0/1 | http_403 1 | never |
| www.pwc.com | 0/1 | http_403 1 | never |
| www.pythonanywhere.com | 1/1 | ok 1 | 2026-11-25 |
| www.queensjournal.ca | 1/1 | ok 1 | 2026-11-25 |
| www.questionpro.com | 0/1 | http_403 1 | never |
| www.quickbooks-payroll.org | 1/1 | ok 1 | 2026-11-28 |
| www.quiltingboard.com | 0/1 | http_403 1 | never |
| www.qwickbridge.com | 1/1 | ok 1 | 2026-12-12 |
| www.r-observatory.thecoatlessprofessor.com | 0/1 | http_5xx 1 | never |
| www.rainpos.com | 1/1 | ok 1 | 2026-12-20 |
| www.ramp.com | 1/1 | ok 1 | 2026-11-25 |
| www.raspberrypi.org | 1/1 | ok 1 | 2026-12-24 |
| www.reco.ai | 1/1 | ok 1 | 2026-12-17 |
| www.recordinglaw.com | 1/1 | ok 1 | 2026-11-27 |
| www.redcross.ca | 0/1 | http_403 1 | never |
| www.reportpilot.tax | 1/1 | ok 1 | 2026-12-21 |
| www.resna.org | 1/1 | ok 1 | 2026-12-22 |
| www.respira.press | 1/1 | ok 1 | 2026-11-11 |
| www.restaurantonline.co.uk | 1/1 | ok 1 | 2026-11-16 |
| www.restolabs.com | 1/1 | ok 1 | 2026-12-04 |
| www.resultsense.com | 1/1 | ok 1 | 2026-12-03 |
| www.retaildive.com | 0/1 | http_404 1 | never |
| www.revenue.wi.gov | 1/1 | ok 1 | 2026-11-26 |
| www.revenuecat.com | 1/1 | ok 1 | 2026-12-16 |
| www.revenuesa.sa.gov.au | 1/1 | ok 1 | 2026-11-30 |
| www.reviewr.com | 1/1 | ok 1 | 2026-11-24 |
| www.revtrak.com | 0/1 | redirect 1 | never |
| www.rippling.com | 1/1 | ok 1 | 2026-12-17 |
| www.rmit.edu.au | 1/1 | ok 1 | 2026-12-12 |
| www.rochester.edu | 1/1 | ok 1 | 2026-12-19 |
| www.rocketmoney.com | 1/1 | ok 1 | 2026-11-29 |
| www.roserocket.com | 1/1 | ok 1 | 2026-12-21 |
| www.route-fifty.com | 1/1 | ok 1 | 2026-11-28 |
| www.rrfc.net | 1/1 | ok 1 | 2026-11-28 |
| www.rtwsa.com | 1/1 | ok 1 | 2026-12-21 |
| www.saashub.com | 0/1 | http_403 1 | never |
| www.saaspricepulse.com | 0/1 | http_5xx 1 | never |
| www.saasrise.com | 1/1 | ok 1 | 2026-11-25 |
| www.saastr.com | 1/1 | ok 1 | 2026-11-23 |
| www.saasworthy.com | 0/1 | http_403 1 | never |
| www.sace.sa.edu.au | 1/1 | ok 1 | 2026-12-01 |
| www.sage.com | 0/1 | http_403 1 | never |
| www.sandiegocounty.gov | 0/1 | http_5xx 1 | never |
| www.sbs.com.au | 1/1 | ok 1 | 2026-12-25 |
| www.scavify.com | 1/1 | ok 1 | 2026-12-17 |
| www.schoolspring.com | 0/1 | empty 1 | never |
| www.scorm.learnkey.com | 1/1 | ok 1 | 2026-11-24 |
| www.scoutdns.com | 1/1 | ok 1 | 2026-12-16 |
| www.scribeaccounts.com | 1/1 | ok 1 | 2026-12-05 |
| www.scu.edu | 1/1 | ok 1 | 2026-12-01 |
| www.seatrade-maritime.com | 0/1 | http_403 1 | never |
| www.securityscientist.net | 1/1 | ok 1 | 2026-11-24 |
| www.selfemployed.com | 1/1 | ok 1 | 2026-11-29 |
| www.sellercommunity.com | 0/1 | redirect 1 | never |
| www.sellersasksellers.com | 1/1 | ok 1 | 2026-11-22 |
| www.serve.love | 1/1 | ok 1 | 2026-12-12 |
| www.sf.gov | 1/1 | ok 1 | 2026-12-05 |
| www.sfusd.edu | 1/1 | ok 1 | 2026-12-22 |
| www.sharp.net.nz | 1/1 | ok 1 | 2026-11-11 |
| www.sherwoodoregon.gov | 1/1 | ok 1 | 2026-11-28 |
| www.shipstation.com | 1/1 | ok 1 | 2026-11-29 |
| www.shopware.com | 1/1 | ok 1 | 2026-12-25 |
| www.silicon.co.uk | 1/1 | ok 1 | 2026-11-18 |
| www.simpletix.com | 1/1 | ok 1 | 2026-12-09 |
| www.singletouch.com.au | 1/1 | ok 1 | 2026-11-16 |
| www.siteimprove.com | 1/1 | ok 1 | 2026-12-19 |
| www.skedda.com | 1/1 | ok 1 | 2026-12-04 |
| www.ski.org | 1/1 | ok 1 | 2026-12-17 |
| www.skills.sh | 1/1 | ok 1 | 2026-12-09 |
| www.skwschwarz.de | 1/1 | ok 1 | 2026-11-25 |
| www.slrlounge.com | 1/1 | ok 1 | 2026-11-29 |
| www.slrmag.co.uk | 1/1 | ok 1 | 2026-12-14 |
| www.smartsense.co | 1/1 | ok 1 | 2026-11-13 |
| www.smartsheet.com | 1/1 | ok 1 | 2026-12-12 |
| www.smithsonianmag.com | 0/1 | http_403 1 | never |
| www.smoobu.com | 0/1 | http_404 1 | never |
| www.snapcon.org | 1/1 | ok 1 | 2026-12-02 |
| www.softwareadvice.com.au | 0/1 | http_403 1 | never |
| www.sog.unc.edu | 0/1 | http_403 1 | never |
| www.solidtime.io | 1/1 | ok 1 | 2026-11-18 |
| www.sopact.com | 1/1 | ok 1 | 2026-12-01 |
| www.sourcery.ai | 1/1 | ok 1 | 2026-12-05 |
| www.spectora.com | 1/1 | ok 1 | 2026-12-24 |
| www.spedfi.com | 1/1 | ok 1 | 2026-12-19 |
| www.speedquizzing.com | 1/1 | ok 1 | 2026-12-11 |
| www.sportsvideo.org | 0/1 | empty 1 | never |
| www.springlex.eu | 0/1 | empty 1 | never |
| www.square.com | 0/1 | redirect 1 | never |
| www.srainternational.org | 1/1 | ok 1 | 2026-11-24 |
| www.staffology.co.uk | 0/1 | redirect 1 | never |
| www.standoutdaycare.com | 1/1 | ok 1 | 2026-11-28 |
| www.startribune.com | 0/1 | http_429 1 | never |
| www.stattimes.com | 1/1 | ok 1 | 2026-12-07 |
| www.stlmag.com | 1/1 | ok 1 | 2026-12-04 |
| www.storyous.com | 1/1 | ok 1 | 2026-12-14 |
| www.strato.de | 1/1 | ok 1 | 2026-11-22 |
| www.strtrade.com | 1/1 | ok 1 | 2026-12-07 |
| www.studlife.com | 1/1 | ok 1 | 2026-11-25 |
| www.submittable.com | 0/1 | http_403 1 | never |
| www.subnotice.com | 1/1 | ok 1 | 2026-11-22 |
| www.subscriptioninsider.com | 1/1 | ok 1 | 2026-11-29 |
| www.sudokuwiki.org | 1/1 | ok 1 | 2026-12-18 |
| www.sumup.com | 1/1 | ok 1 | 2026-12-14 |
| www.support.google.com | 1/1 | ok 1 | 2026-11-27 |
| www.supportability.com.au | 1/1 | ok 1 | 2026-11-21 |
| www.swarmia.com | 1/1 | ok 1 | 2026-11-25 |
| www.swipesum.com | 1/1 | ok 1 | 2026-12-13 |
| www.tablesready.com | 1/1 | ok 1 | 2026-11-12 |
| www.talentify.io | 0/1 | empty 1 | never |
| www.talentlms.com | 1/1 | ok 1 | 2026-12-01 |
| www.talkphotography.co.uk | 1/1 | ok 1 | 2026-12-20 |
| www.tanda.com | 1/1 | ok 1 | 2026-11-28 |
| www.target.com | 1/1 | ok 1 | 2026-12-01 |
| www.tavrn.ai | 1/1 | ok 1 | 2026-11-28 |
| www.tawk.to | 1/1 | ok 1 | 2026-12-04 |
| www.taxprotalk.com | 0/1 | http_403 1 | never |
| www.taylorwessing.com | 0/1 | http_403 1 | never |
| www.tdlr.texas.gov | 1/1 | ok 1 | 2026-11-28 |
| www.teachworks.com | 1/1 | ok 1 | 2026-12-01 |
| www.tealhq.com | 0/1 | http_403 1 | never |
| www.techzine.eu | 1/1 | ok 1 | 2026-11-25 |
| www.tenantturner.com | 1/1 | ok 1 | 2026-11-13 |
| www.termsfeed.com | 0/1 | http_403 1 | never |
| www.thankyoupayroll.co.nz | 1/1 | ok 1 | 2026-11-14 |
| www.theanswerengine.ai | 1/1 | ok 1 | 2026-12-23 |
| www.thegrocer.co.uk | 0/1 | http_404 1 | never |
| www.themandatemonitor.com | 1/1 | ok 1 | 2026-12-17 |
| www.themarysue.com | 1/1 | ok 1 | 2026-11-23 |
| www.theoj.org | 1/1 | ok 1 | 2026-11-25 |
| www.theverge.com | 1/1 | ok 1 | 2026-11-25 |
| www.thinkdenali.com | 1/1 | ok 1 | 2026-12-15 |
| www.thirdway.org | 1/1 | ok 1 | 2026-12-22 |
| www.thoughtworks.com | 1/1 | ok 1 | 2026-12-01 |
| www.threads.com | 1/1 | ok 1 | 2026-11-22 |
| www.ticketfairy.com | 1/1 | ok 1 | 2026-12-20 |
| www.tickpick.com | 1/1 | ok 1 | 2026-12-25 |
| www.tidio.com | 1/1 | ok 1 | 2026-12-04 |
| www.tidyverse.org | 1/1 | ok 1 | 2026-11-25 |
| www.timecamp.com | 1/1 | ok 1 | 2026-11-18 |
| www.timeshighereducation.com | 1/1 | ok 1 | 2026-11-25 |
| www.tincomply.com | 1/1 | ok 1 | 2026-12-24 |
| www.tlt.com | 1/1 | ok 1 | 2026-11-22 |
| www.tomshardware.com | 1/1 | ok 1 | 2026-12-06 |
| www.torbay.gov.uk | 0/1 | http_5xx 1 | never |
| www.toxicode.fr | 1/1 | ok 1 | 2026-12-24 |
| www.trackingplan.com | 1/1 | ok 1 | 2026-12-21 |
| www.trackitforward.com | 0/1 | http_403 1 | never |
| www.tradingstandards.uk | 1/1 | ok 1 | 2026-12-14 |
| www.treeringdigital.com | 1/1 | ok 1 | 2026-12-12 |
| www.trendsight.com.au | 1/1 | ok 1 | 2026-11-28 |
| www.triadhq.com | 1/1 | ok 1 | 2026-12-25 |
| www.tropicapp.io | 1/1 | ok 1 | 2026-11-23 |
| www.troutcpa.com | 1/1 | ok 1 | 2026-12-17 |
| www.trymypost.com | 1/1 | ok 1 | 2026-12-19 |
| www.tryperdiem.com | 1/1 | ok 1 | 2026-12-06 |
| www.ttnews.com | 1/1 | ok 1 | 2026-12-22 |
| www.turbotenant.com | 1/1 | ok 1 | 2026-11-13 |
| www.tutkit.com | 1/1 | ok 1 | 2026-11-22 |
| www.tychelabs.net | 1/1 | ok 1 | 2026-12-16 |
| www.ucanr.edu | 0/1 | http_403 1 | never |
| www.ucl.ac.uk | 0/1 | http_403 1 | never |
| www.ufc.com | 1/1 | ok 1 | 2026-12-25 |
| www.uh.edu | 1/1 | ok 1 | 2026-12-01 |
| www.uiucgeo.org | 1/1 | ok 1 | 2026-11-25 |
| www.ukhospitality.org.uk | 1/1 | ok 1 | 2026-11-21 |
| www.umsystem.edu | 0/1 | http_404 1 | never |
| www.uplisting.io | 1/1 | ok 1 | 2026-11-23 |
| www.uptimerobot.com | 1/1 | ok 1 | 2026-11-18 |
| www.usagepricing.com | 1/1 | ok 1 | 2026-12-18 |
| www.uscreen.tv | 1/1 | ok 1 | 2026-12-20 |
| www.usps.com | 1/1 | ok 1 | 2026-11-22 |
| www.uvic.ca | 1/1 | ok 1 | 2026-11-21 |
| www.vancopayments.com | 0/1 | redirect 1 | never |
| www.vanta.com | 1/1 | ok 1 | 2026-11-25 |
| www.vatcalc.com | 0/1 | http_403 1 | never |
| www.verdictfoodservice.com | 1/1 | ok 1 | 2026-12-04 |
| www.verizon.com | 1/1 | ok 1 | 2026-12-11 |
| www.vetclick.com | 1/1 | ok 1 | 2026-12-11 |
| www.vetsurgeon.org | 0/1 | http_403 1 | never |
| www.vettimes.com | 0/1 | http_403 1 | never |
| www.viewsonic.com | 1/1 | ok 1 | 2026-12-20 |
| www.virtual-college.co.uk | 1/1 | ok 1 | 2026-12-14 |
| www.visionmonday.com | 1/1 | ok 1 | 2026-12-07 |
| www.visitchandler.com | 1/1 | ok 1 | 2026-12-04 |
| www.volunteerflorida.org | 1/1 | ok 1 | 2026-11-24 |
| www.vondranlegal.com | 0/1 | http_403 1 | never |
| www.wa.gov.au | 1/1 | ok 1 | 2026-12-25 |
| www.waitlist.me | 1/1 | ok 1 | 2026-12-11 |
| www.wakesys.com | 1/1 | ok 1 | 2026-11-28 |
| www.wales247.co.uk | 1/1 | ok 1 | 2026-11-23 |
| www.warp.dev | 1/1 | ok 1 | 2026-12-11 |
| www.washington.edu | 1/1 | ok 1 | 2026-12-15 |
| www.wcax.com | 1/1 | ok 1 | 2026-12-20 |
| www.wdbj7.com | 1/1 | ok 1 | 2026-11-29 |
| www.webfx.com | 0/1 | http_404 1 | never |
| www.webscorer.com | 0/1 | http_403 1 | never |
| www.webull.com | 1/1 | ok 1 | 2026-11-10 |
| www.weebly.com | 1/1 | ok 1 | 2026-12-13 |
| www.westernoverseas.com | 1/1 | ok 1 | 2026-12-07 |
| www.westernu.edu | 1/1 | ok 1 | 2026-11-24 |
| www.whatsapp.com | 1/1 | ok 1 | 2026-12-19 |
| www.which.co.uk | 1/1 | ok 1 | 2026-12-20 |
| www.whitecase.com | 0/1 | http_403 1 | never |
| www.whizzimo.com | 1/1 | ok 1 | 2026-12-15 |
| www.whodunnitai.com | 1/1 | ok 1 | 2026-12-19 |
| www.whoosh.io | 1/1 | ok 1 | 2026-11-28 |
| www.wildapricot.com | 1/1 | ok 1 | 2026-11-21 |
| www.wiley.law | 1/1 | ok 1 | 2026-11-30 |
| www.wisdfoundation.org | 1/1 | ok 1 | 2026-11-24 |
| www.wlu.ca | 1/1 | ok 1 | 2026-11-25 |
| www.workroom-productions.com | 1/1 | ok 1 | 2026-12-01 |
| www.worksafe.qld.gov.au | 0/1 | http_403 1 | never |
| www.workstream.us | 1/1 | ok 1 | 2026-12-14 |
| www.workstreet.com | 1/1 | ok 1 | 2026-11-25 |
| www.wpadacompliance.com | 1/1 | ok 1 | 2026-12-02 |
| www.wssb.wa.gov | 1/1 | ok 1 | 2026-12-23 |
| www.xenett.com | 1/1 | ok 1 | 2026-11-26 |
| www.xenia.team | 1/1 | ok 1 | 2026-11-13 |
| www.xpay.sh | 0/1 | http_403 1 | never |
| www.yarn-fun.com | 0/1 | http_404 1 | never |
| www.york.cuny.edu | 1/1 | ok 1 | 2026-11-25 |
| www.zapier.com | 1/1 | ok 1 | 2026-11-19 |
| www.zbrushcentral.com | 0/1 | empty 1 | never |
| www.zenoti.com | 1/1 | ok 1 | 2026-12-24 |
| www.zenstores.com | 1/1 | ok 1 | 2026-11-22 |
| www.zerobounce.net | 1/1 | ok 1 | 2026-12-16 |
| www.zoom.com | 1/1 | ok 1 | 2026-11-24 |
| www.zoomgrants.com | 1/1 | ok 1 | 2026-11-24 |
| www2.cortland.edu | 1/1 | ok 1 | 2026-12-01 |
| www2.gamedriver.io | 1/1 | ok 1 | 2026-12-18 |
| www2.gov.bc.ca | 1/1 | ok 1 | 2026-11-19 |
| xenett.com | 1/1 | ok 1 | 2026-11-26 |
| xero.uservoice.com | 1/1 | ok 1 | 2026-11-24 |
| xpiksapp.com | 1/1 | ok 1 | 2026-12-13 |
| xrnavigation.io | 1/1 | ok 1 | 2026-12-07 |
| xxyxyz.org | 0/1 | http_5xx 1 | never |
| yamm.com | 1/1 | ok 1 | 2026-12-01 |
| yorku.ca | 1/1 | ok 1 | 2026-11-25 |
| zaparoo.com | 1/1 | ok 1 | 2026-12-13 |
| zapiet.com | 1/1 | ok 1 | 2026-11-13 |
| zatcaextension.azurewebsites.net | 1/1 | ok 1 | 2026-12-12 |
| zazti.com | 1/1 | ok 1 | 2026-12-25 |
| zeltser.com | 1/1 | ok 1 | 2026-12-17 |
| zenplanner.com | 1/1 | ok 1 | 2026-11-23 |
| ziphaccp.com | 0/1 | http_404 1 | never |
| zmartly.co.uk | 1/1 | ok 1 | 2026-11-12 |
| zoho.com | 1/1 | ok 1 | 2026-12-10 |
| zohofinance.uservoice.com | 0/1 | http_404 1 | never |

## Where candidates die

| Gate condition | Candidates lost |
|---|---|
| totalBelowMin | 1040 |
| rejectRule | 113 |
| reviewKill | 37 |
| noRecentEvidence | 13 |
| evidenceCountBelow2 | 0 |
| noComplaintEvidence | 0 |
| painBelow4 | 0 |
| unverifiedEvidence | 0 |
| wtpBelow3 | 0 |

The largest row is the one to argue about before changing anything else.

## Funnel over the window

candidates 1204 -> passedRejectRules 1091 -> passedGate 5 -> reviewKilled 43 -> validated 1 -> provisional 201 -> watchlist 71

## Runs that produced nothing

- `2026-11-25#2`: No candidate met the floor: 3 of 15 failed the duplicate rule, 9 were ended or set aside in research because a free tool, an in-house university system or the platform itself already does the job, and all 3 that reached review were killed on the same ground, so none was both researched and left standing by review. To ship one, the run needed a CS-teaching problem with a dated complaint from the buyer and no free or in-house tool already doing it; the list of 15 was exhausted after 3 reviews.

A run producing nothing is a routine bug, not a quiet day. Each line above is one to fix.

