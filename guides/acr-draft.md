---
checked: 2026-12-06
---

## What the buyer is asking for

The VPAT is a template from the Information Technology Industry Council. Once you fill it in for one product, the finished document is an Accessibility Conformance Report, or ACR. [ITI's VPAT page](https://www.itic.org/voluntary-product-accessibility-template-vpat/) is clear on two points worth knowing before you start. ITI does not review, approve or certify completed reports, and there is no pass or fail score. An ACR is your own statement, criterion by criterion. The current version is VPAT 2.5Rev (April 2025), in four editions: WCAG, Section 508, EN 301 549 and an International edition that holds all three.

Why universities ask now: the Department of Justice's [ADA Title II web rule](https://www.ada.gov/resources/2024-03-08-web-rule/) lists public universities and community colleges among the state and local governments it covers. It requires WCAG 2.1 Level AA, including for web content provided through "an arrangement with someone else". An interim rule published on April 20, 2026 moved the compliance dates to April 26, 2027 for governments with a population of 50,000 or more, and to April 26, 2028 for smaller ones and special districts.

## A sample report, start to finish

Say you sell RubricPal 1.3, a made-up web app for building grading rubrics. Here is what each step looked like with that sample.

1. **Product.** Name, version, description, contact, and the browsers and assistive technology you test with. Then 12 yes/no questions such as "Does anything have a time limit?". Three yes answers (forms, changing stored data, hover menus) and nine no answers set 12 criteria to Not Applicable with a plain reason. The **Guided review** tab already read 13 of 50, because 4.1.1 Parsing is settled by rule.
2. **Screens and scans.** Add each screen a buyer's users rely on and give it scan results. There are three ways in. A console snippet runs the free axe-core checker on a signed-in screen and copies its results. An `npx @axe-core/cli` command covers public pages. Or you can paste a page's HTML into **Scan page HTML**. The sample "Rubric editor" HTML, written with five mistakes in it, came back as "5 failed rules on 5 elements, 1 to check by hand, 10 passed" (axe-core 4.11.0).
3. **Guided review.** Each of the 50 WCAG 2.1 A and AA criteria gets a one-sentence explanation, the scan's findings, a short **How to test**, five answers (Passes, Partly, Fails, Doesn't apply, Not tested yet) and an **Evidence note**. The **Show** filter has "Needs attention" and "Automated failures", which is where to start.
4. **Report.** Download Word, HTML, or print to PDF, and **Save project file**.
5. **Compare releases.** Next release, open the old project file and see which criteria got better or worse and which scan failures are new.

The scan alone set four criteria to Does Not Support: 1.1.1 (an image with no `alt`), 1.4.3 (pale grey text), 3.1.1 (no `lang` on the page) and 4.1.2 (an icon button with no text and an unlabeled `select`). One mistake slipped through. A text field labeled only by its placeholder passed the scan, so 3.3.2 Labels or Instructions got a Partly with the note "The criterion name field has only placeholder text, which disappears once you type." A person has to look for that.

![The 1.1.1 card: marked Passes with an evidence note, but the report says Partially Supports and asks you to fix the conflict with the scan before sending](/media/guides/acr-draft-1.jpg)

Marking 1.1.1 as Passes, with a confident note about checking every image in NVDA, did not make it Supports. The level stayed at Partially Supports and a red "Fix before sending" box said the scan had found a failed rule on the Rubric editor. Marking 2.1.1 Keyboard as Passes with no note at all gave "Marked as passing with no evidence note."

![The report tab for the sample: 2 Supports, 2 Partially Supports, 3 Does Not Support, 12 Not Applicable, 31 Not Evaluated, and 33 issues to fix before sending](/media/guides/acr-draft-2.jpg)

The **Report** tab added it up: 2 Supports, 2 Partially Supports, 3 Does Not Support, 12 Not Applicable, 31 Not Evaluated, and "33 issues to fix before you send this to a buyer". The Word file still downloaded. Its first line under the title was "DRAFT: 33 issues must be resolved before this report is sent to a buyer." That stamp stays until every A and AA criterion has a backed answer.

## The rules behind the warnings

The levels come from fixed rules, not from a model. The ones that bite:

- A clean scan never makes a criterion Supports. It stays Not Evaluated until you test it. The [VPAT 2.5Rev WCAG template](https://www.itic.org/report/vpat-2-5rev-wcag-april-2025/) allows "Not Evaluated" only for Level AAA, so 31 of those keeps the report a draft.
- Passes plus a scan failure becomes Partially Supports, with a blocking warning.
- Every Passes, Partly, Fails and Doesn't apply needs a note, and the note becomes the remark. [Section508.gov](https://www.section508.gov/sell/how-to-create-acr-with-vpat/) says remarks are required for Partially Supports and Does Not Support and encouraged for Supports.
- 4.1.1 Parsing is always Supports, as the [WCAG 2.1 errata](https://www.w3.org/WAI/WCAG21/errata/) note that it "should be considered as always satisfied for any content using HTML or XML."

Nothing you type or scan leaves the tab. During the sample run every request went to `acr-draft.hintwise.org` itself, including the HTML scan, which uses a bundled copy of axe-core in a hidden frame with the page's scripts removed. Work is saved in the browser as you go, but clearing site data erases it, so keep the project file with each release.

## Before you send it

It writes one edition. If you sell to US federal agencies, Section508.gov says you must use the Revised Section 508 or the International edition, which ACR Draft does not produce. Native mobile apps and PDFs you ship are out of scope too.

The scan sees only the screens and states you give it. Pasted HTML is a snapshot: a dialog or menu that was closed when you copied it is not in it, and with the scripts removed nothing can open it. Run the console snippet with the dialog open, or add the open state as its own screen.

Not Applicable needs a second thought. The VPAT template notes that, under WCAG, a criterion with no content to apply to is satisfied, so a response "may use 'Supports'" where you might otherwise write Not Applicable. ACR Draft says Not Applicable. Either is allowed, but a buyer's reviewer may ask, and a one-line remark saves an email.

And the report is only as good as your notes. "Checked every image in NVDA" reads well. It is also the sentence the app just caught being wrong.
