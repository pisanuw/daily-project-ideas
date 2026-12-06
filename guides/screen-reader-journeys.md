---
checked: 2026-12-06
---

## What a journey is

A journey is a short script of what a keyboard and screen reader user does on a page: press Tab until the "Place hold" button has focus, press Enter, expect to hear "Hold placed". The tool runs it in a real Chromium browser with real key presses and writes a transcript of what a screen reader would say after each one. It also flags common problems on the way, and each journey can carry checks of its own.

The hosted service offers six journeys. Its public journey list showed one generic journey, "Home page: Tab order", and five written for the STEM Accessibility project's braille, tactile, math and sonification features. On your own site, the generic one is the one that applies. It Tabs through the page once and reports every stop.

There are two modes, and a run uses both unless you untick one:

- **Keyboard walker:** each Tab stop's role, name and states, read from Chromium's accessibility tree (the data a screen reader gets), plus live-region announcements.
- **Emulated screen reader:** Guidepup's Virtual Screen Reader running inside the page, with its own speech for each step.

## A sample page with four problems

Runs on the hosted service need a sign-in, so this example used the open-source command-line version from [the project's repository](https://github.com/pisan-labs/screen-reader-journeys). The hosted worker runs the same journey code in the same two modes, and its reports are the same files. The page was a made-up library page, "Maple Street Library (sample)", with four mistakes built in: an icon button with an empty `aria-label`, a `span` with `tabindex="0"` and no role, a link inside an `aria-hidden` block, and a focus outline removed with CSS.

"Home page: Tab order" found 7 stops. The walker heard "Skip to main content, link", "Catalog, link", "Events, link", "Place hold, button", then just "button", then "Fantasy, generic", then "Holiday hours, link". It reported 2 errors and 2 warnings.

![The walker report for the sample page: Result Pass, 0 of 0 checks, and four findings, no-name, no-role, focus-indicator and focus-in-aria-hidden, each with the element and the step](/media/guides/screen-reader-journeys-1.jpg)

The four findings map onto WCAG 2.1 criteria you may already know. `no-name` (the icon button) and `no-role` (the span) are [4.1.2 Name, Role, Value](https://www.w3.org/TR/WCAG21/#name-role-value). `focus-indicator` is a heuristic for [2.4.7 Focus Visible](https://www.w3.org/TR/WCAG21/#focus-visible). `focus-in-aria-hidden` is the nasty one: the "Holiday hours" link takes focus, but a screen reader has been told to ignore it. The tool also catches keyboard traps, [2.1.2 No Keyboard Trap](https://www.w3.org/TR/WCAG21/#no-keyboard-trap).

Look at the result line, though. **Pass**, with "0 of 0" checks. The Tab-order journey has no checks, so it passes unless something stops it, and the findings sit in their own column. Read the findings, not the badge.

Running both modes also writes a comparison, one row per step.

![The comparison for the sample page: walker and virtual agree on the first five stops, then the virtual screen reader is silent at steps 6, 7 and 8](/media/guides/screen-reader-journeys-2.jpg)

"3 of 9 steps differ." For the role-less span and the hidden link, the emulated screen reader said nothing at all, which is roughly what a real user would get. A second, custom journey (Tab to **Place hold**, press Enter, expect "hold placed") passed 2 of 2 checks. The walker heard "status: Hold placed for The Hobbit." and the emulated reader "polite: Hold placed for The Hobbit."

## Running it on the hosted service

From the dashboard's source, this is the flow once you have signed in with Google or an emailed code:

1. Give a public web address.
2. Pick journeys and modes. Both modes start ticked.
3. Press **Start run** and keep the page open. The worker sleeps after 15 minutes without visitors. Waking its health check from cold took 43 seconds, and the dashboard warns that if the server sleeps while nobody has the page open, the run goes back in the queue.
4. Read the results table: journey, mode, result, checks passed, findings, and a download link for each report. **Downloads** lists every file the run wrote.

Each person gets 10 runs a day and everyone together 40, a run stops at 15 minutes, finished runs are deleted after 30 days, and you keep your latest 20.

## What it cannot tell you

It reaches public sites only. The worker resolves every address the page connects to and allows only public ones on ports 80 and 443, so `localhost`, a staging server behind a VPN or a pull request preview behind a login will not work. The command-line version runs anywhere you can run Node and Chromium, and it is also where your own journeys live. The hosted service runs only the journeys in its own repository.

The emulated speech is an approximation. The walker reports a live region's whole text after each change, while real screen readers also apply `aria-atomic`, `aria-relevant` and their own timing. NVDA, VoiceOver and Orca also differ from each other. The focus-indicator check looks only for an outline or box shadow, so a focus style made with a border or a background color gets flagged anyway. Check it by eye.

The project says it plainly: the transcripts are evidence for a person reviewing a change, and they do not replace testing with real screen readers, or with the people who use them. Treat a clean run as "nothing obvious on the keyboard path", and then have someone listen.
