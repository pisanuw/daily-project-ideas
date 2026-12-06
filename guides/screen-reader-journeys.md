---
checked: 2026-12-06
---

## What a journey is

A journey is a short script of what a keyboard and screen reader user does on a page: press Tab until the "Place hold" button has focus, press Enter, expect to hear "Hold placed". The tool runs it in a real Chromium browser with real key presses and writes a transcript of what a screen reader would say after each one. It also flags common problems on the way, and each journey can carry checks of its own.

The hosted service's public journey list had six entries on the day of this check. Five were written for the STEM Accessibility frontend (braille and tactile downloads, math, sonification and its Summary view). The sixth, "Home page: Tab order", works anywhere. It Tabs through a page once and reports every stop.

There are two modes, and a run uses both unless you uncheck one:

- **Keyboard walker:** each Tab stop's role, name and states, read from Chromium's accessibility tree (the data a screen reader gets), plus live-region announcements.
- **Emulated screen reader:** Guidepup's Virtual Screen Reader running inside the page, with its own speech for each step.

## A sample page with four problems

Runs on the hosted service need a sign-in, so this example used the open-source command-line version from [the project's repository](https://github.com/pisan-labs/screen-reader-journeys). The hosted worker runs the same journey code in the same two modes, and its reports are the same files. The page was a made-up one, "Maple Street Library (sample)", with four mistakes built in. An icon button has an empty `aria-label`, a `span` has `tabindex="0"` and no role, CSS removes that span's focus outline, and a link sits inside an `aria-hidden` block.

"Home page: Tab order" found 7 stops. The walker heard "Skip to main content, link", "Catalog, link", "Events, link", "Place hold, button", then just "button", then "Fantasy, generic", then "Holiday hours, link". It reported 2 errors and 2 warnings.

![Screenshot: the walker report for the sample page](/media/guides/screen-reader-journeys-1.jpg "The walker report for the sample page: Result Pass, 0 of 0 checks, and four findings, no-name, no-role, focus-indicator and focus-in-aria-hidden, each with the element and the step")

The four findings map onto WCAG 2.1 criteria you may already know. `no-name` (the icon button) and `no-role` (the span) are [4.1.2 Name, Role, Value](https://www.w3.org/TR/WCAG21/#name-role-value). `focus-indicator` is a heuristic for [2.4.7 Focus Visible](https://www.w3.org/TR/WCAG21/#focus-visible). `focus-in-aria-hidden` is the nasty one: the "Holiday hours" link takes focus, but a screen reader has been told to ignore it. The tool also catches keyboard traps, [2.1.2 No Keyboard Trap](https://www.w3.org/TR/WCAG21/#no-keyboard-trap).

Look at the result line, though. **Pass**, with "0 of 0" checks. The Tab-order journey has no checks, so it passes unless something stops it, and the findings sit in their own column. Read the findings, not the badge.

Running both modes also writes a comparison, one row per step.

![Screenshot: the comparison for the sample page](/media/guides/screen-reader-journeys-2.jpg "The comparison for the sample page: walker and virtual agree on the first five stops, then the virtual screen reader is silent at steps 6, 7 and 8")

"3 of 9 steps differ." For the role-less span and the hidden link, the emulated screen reader said nothing at all. The project's notes say silence after Tab is sometimes right (focus went into `aria-hidden`) and often a missing name or role. A second, custom journey (Tab to **Place hold**, press Enter, expect "hold placed") passed 2 of 2 checks. The walker heard "status: Hold placed for The Hobbit." and the emulated reader "polite: Hold placed for The Hobbit."

## Running it on the hosted service

From the dashboard's source, this is the flow once you have signed in with Google or an emailed code:

1. Give a public web address.
2. Pick journeys and modes. Both modes start checked.
3. Press **Start run** and keep the page open. The worker sleeps after 15 minutes without visitors. The first request to the sleeping worker took 43 seconds to answer, and the dashboard warns that if the server sleeps while nobody has the page open, the run goes back in the queue.
4. Read the results table: journey, mode, result, checks passed, findings, and a download link for each report. **Downloads** lists every file the run wrote.

Finished runs are deleted after 30 days, and you keep your latest 20, so download the reports you want to keep.

## What it cannot tell you

It reaches public sites only. The worker resolves every address the page connects to and allows only public ones on ports 80 and 443, so `localhost` or a staging server on a private network will not work. The command-line version runs anywhere you can run Node and Chromium, and it is also where your own journeys live. The hosted service runs only the journeys in its own repository.

It walks the home page, whatever address you give. The Tab-order journey starts at `/`, and the code resolves that against your address, so `https://example.org/courses/intro/` is walked as `https://example.org/`. To test a deeper page you need a journey of your own, which means the command line.

Announcements are an approximation. The walker reports a live region's whole text after each change, while real screen readers also apply `aria-atomic`, `aria-relevant` and their own timing. NVDA, VoiceOver and Orca also differ from each other. The focus-indicator check looks only for an outline or box shadow, so a focus style made with a border or a background color gets flagged anyway. Check it by eye.

So treat a clean run as "nothing obvious on the keyboard path". Then have someone listen.
