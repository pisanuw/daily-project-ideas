---
checked: 2026-12-06
---

## Three scans, three different scores

Paste a public address, press **Scan page**, and you get an overall score out of 100 plus a score for each of four groups: low vision, color blindness, keyboard only and screen reader. To see the range, here are three public pages scanned on the day this guide was checked.

The HintWise Studio home page, hintwise.org, scored 100 in every group. example.com scored 93, with one moderate issue: "No headings found on the page" under WCAG 1.3.1. That page is a single paragraph.

The interesting one is the W3C's [inaccessible demo home page](https://www.w3.org/WAI/demos/bad/before/home.html), which is built badly on purpose. It scored 0. The scanner found 45 issues: 33 images without alt text (serious), 8 links with no text at all (critical), 2 links that just say "Click here" (moderate), one form control without a label, and no page language. Low vision and screen reader both scored 0. Color blindness and keyboard only both scored 100, and the last section of this guide explains why that does not mean what it seems to.

![Screenshot: the scan of the W3C's inaccessible demo page](/media/guides/accessibility-lens-1.jpg "Scanning the W3C's deliberately inaccessible demo page: an overall score of 0, with 100 for color blindness and keyboard only")

Each issue card names the WCAG criterion and level, explains the impact, shows the offending HTML, and has a "Suggested fix" you can open. On the demo page, a 10-pixel border image with no alt attribute gets the advice to add a description, or `alt=""` if the image is only decoration.

## The screen-reader view

The Screen reader tab is the part to spend time on. It throws away the layout and lists the page as the stream of roles and text a screen reader would announce, top to bottom: 107 entries for the demo page. Right after "Demo starts here" come four "(undescribed image)" lines, an "(empty link)", three more undescribed images, and a form field that reads out a whole menu of city services as one line. Reading that list for a minute is a good way to understand why alt text matters.

![Screenshot: the screen-reader stream for the demo page](/media/guides/accessibility-lens-2.jpg "The screen-reader stream for the demo page: a row of undescribed images and an empty link")

Two quirks to know about. A paragraph that contains links shows up twice: once as a TEXT line, then each link again on its own line. On the studio page, "Open StepWise About this app" appears as text and then as two links. A screen reader reading straight through would hear it once. And every `section` element is listed as a region landmark, with no name shown, whether or not it has one.

## The other three tabs

The Low vision and Color blindness tabs do not show your page. Low vision blurs a fixed sample sentence ("Office hours are Tuesdays at 2pm...") with a zoom slider up to 250%. Color blindness filters four sample status colors (green, red, blue and amber) to show how deuteranopia, protanopia and tritanopia pull them together. Both are demonstrations, followed by the list of issues from your scan that affect that group. The Keyboard only tab lists keyboard issues, such as a positive `tabindex` or a button with no name, and otherwise tells you to tab through the real page yourself, which is good advice.

## How the scan works

The server fetches the page's HTML once, the way it comes from the server, and runs no JavaScript. It waits at most 12 seconds, reads no more than the first 4 MB, follows at most 5 redirects, and refuses local and private network addresses, so a staging site behind your office network cannot be scanned. Eleven rules then run over the HTML: alt text, page language, page title, form labels, heading order, link text, button names, zoom blocked by the viewport tag, duplicate ids, positive tabindex, and contrast.

The score starts at 100 and loses 3, 7, 12 or 20 points for each minor, moderate, serious or critical issue, never going below 0. A group's score only counts the issues tagged for that group. The project's own notes say these weights are a judgment call and not a WCAG metric, so use the score to compare two versions of your own page. The suggested fixes are written by rules. There is an optional AI rewrite when the server has an API key, and on the day of this check the live site reported it turned off.

## Where it gets things wrong

The 100 for color blindness on the demo page only means no failing colors were found in inline `style` attributes, because the contrast rule reads nothing else. Colors set in a stylesheet are never checked. The rule also applies 4.5 to 1 to all text, while [WCAG 2.1's Contrast (Minimum)](https://www.w3.org/TR/WCAG21/#contrast-minimum) allows 3 to 1 for large-scale text, so a big heading with an inline color between those two numbers is flagged even though it passes.

The 100 for keyboard only is just as hollow. The demo page's navigation links carry `onfocus="blur();"`, which pushes keyboard focus off each link the moment it arrives. None of the eleven rules looks for that.

Some findings are false alarms. The demo page's logo is a link around an image whose alt text describes the logo, and the scanner still reported it as a link with "no text at all" (critical), because its name check reads the link's own text and ignores the alt text of an image inside it. That is 1 of the 8 critical link issues. The example.com finding is debatable too: [1.3.1 Info and Relationships](https://www.w3.org/TR/WCAG21/#info-and-relationships) is about structure that is shown visually being available to software, and a one-paragraph page has little structure to show.

Duplicate ids are reported under 4.1.1 Parsing. The current WCAG 2.1 text says [4.1.1](https://www.w3.org/TR/WCAG21/#parsing) "should be considered as always satisfied for any content using HTML or XML", so do not count that finding as a WCAG failure. Treat a clean scan as a reason to do a real keyboard and screen-reader test.
