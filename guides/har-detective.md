---
checked: 2026-12-06
---

## Saving a HAR you can share

A HAR file is a recording of every request a page made, with headers, sizes and timings, saved as JSON. In Chrome, open DevTools, choose the **Network** panel, reload the page, then use **Export HAR (sanitized)** at the top of the panel, or right-click any request and choose **Copy**, then **Save all as HAR (sanitized)**. [Chrome's DevTools docs](https://developer.chrome.com/docs/devtools/network/reference) say the sanitized export leaves out the `Cookie`, `Set-Cookie` and `Authorization` headers, and that you have to turn on a setting before you can export with them. Keep the sanitized one. The [HAR format draft](https://w3c.github.io/web-performance/specs/HAR/Overview.html) itself warns that a HAR may contain privacy and security sensitive data, and HAR Detective does not need your cookies to find slow requests.

Then drop the file on the page, or click the drop zone to choose it. **Try the sample session** loads a made-up shop session that trips every detector (31 requests, 13 findings) if you want a tour first.

## This app's Studio page, as a HAR

For a worked example, here is this app's Studio page, recorded at studio.hintwise.org with Playwright's `recordHar` option before this guide was added. The narrative at the top said: "This session made 10 requests to 1 origin, transferring 187.3 KB over 934 ms. 2 issues were found, 2 of them high severity."

![Screenshot: HAR Detective's report for a recording of the Studio page](/media/guides/har-detective-1.jpg "HAR Detective's report for a recording of this app's Studio page, before this guide was added: 10 requests, 187.3 KB, and two high findings, the first about HTTP/1.x connections")

The first finding is "served 10 requests over HTTP/1.x with 10 new connections", worth about 1.39 s. It is wrong about the site. The recording went through an intercepting proxy (the HAR's certificate details name the proxy's own certificate authority), which answered over HTTP/1.1 with `Connection: close` on every response, so each request opened a new connection. The detector read the file correctly and blamed the wrong machine. If you record from an office network or through a debugging proxy, check the `httpVersion` and the connection headers before you send that finding to anyone.

The second finding is "9 static assets served without usable cache headers", about 184.0 KB, and "Problems seen: max-age=0 (9)". Open it and press **Show in waterfall** to light up the nine rows.

![Screenshot: the cache finding opened](/media/guides/har-detective-2.jpg "The cache finding opened, with the nine fonts, scripts and images highlighted in the waterfall")

This one is true, with a footnote. Every file had `Cache-Control: public,max-age=0,must-revalidate` and an `ETag`. Under [RFC 9111](https://www.rfc-editor.org/rfc/rfc9111.html#section-4.3), a browser holding such a file asks the server again with its validator, and an unchanged file comes back as a short 304 instead of the whole body. So a repeat visit pays nine round trips, not 184 KB. The report's "will be re-downloaded on every visit" overstates it. The fix it suggests, long `max-age` with `immutable` for fingerprinted files, still removes those round trips, but only for files whose names change when their content does.

A smaller recording of the W3C's HAR draft page made a second test. It found one low finding, a 301 from `w3c.github.io` to `webperfwg.org` costing about 670 ms. Even the HAR spec has moved.

## Ten detectors, no model

The app uses ten fixed detectors instead of asking a model, so the same file always gives the same report. Each one is a short rule you can reason about:

- **Repeated calls (N+1):** API calls grouped by endpoint shape, with numeric ids, UUIDs and long hex strings replaced by `{id}`. Three or more calls to different ids is a finding.
- **Sequential chain:** three or more API calls where each starts within 120 ms of the previous one ending.
- **Slow server:** a wait for the first byte over 500 ms that is also more than half the request's time.
- **Uncompressed:** a text response of 10 KB or more with no `Content-Encoding`, unless its wire size is already well below its decoded size.
- **Cache headers:** a script, style, image, font or media file with no `Cache-Control`, with `no-store` or `no-cache`, or with a `max-age` under an hour and no `immutable`. An `Expires` header counts as cached.
- **The rest:** failed requests (4xx, 5xx, no response), redirect chains rebuilt hop by hop, the same URL downloaded twice in full, responses over 1 MB or JSON over 250 KB, and HTTP/1.x origins that open new connections over and over.

Findings are ranked by severity, then by an impact score where 1 KB on the wire weighs the same as 1 ms of waiting. **Copy Markdown report** and **Download report.md** give you the narrative, a session table and every finding with up to six affected requests, ready for an issue.

The parser reads Chrome's extra fields where they exist. The HAR draft says custom fields start with an underscore and that timings use `-1` when a phase does not apply. HAR Detective takes the request type from `_resourceType` and the wire size from `_transferSize`, falls back to the MIME type and the spec's size fields when they are missing, and treats `-1` as zero. Malformed entries are skipped with a count shown above the stats. A JSON file that is not a HAR gets a plain error: "This JSON has no log.entries array, so it does not look like a HAR file."

## Before you act on a finding

A slow page whose time goes into JavaScript running after the downloads will look clean here, because a HAR records the network, not the main thread.

The format is older than it looks. The W3C page is a historical draft from 2012 marked "DO NOT USE", never published by the working group, and browsers and tools each add their own fields. A HAR from another tool can give slightly different types and sizes.

A HAR is one visit on one connection. Timings from your laptop on hotel Wi-Fi are not your users' timings, and a recording made with the cache warm hides the caching problems. Record with **Disable cache** checked when you want the first-visit picture, and record twice before you trust a slow-server finding. The waterfall draws at most 400 rows, though the report still counts every request.
