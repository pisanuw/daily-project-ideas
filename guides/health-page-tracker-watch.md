---
checked: 2026-12-06
---

## A worked example: Harborview Counseling

Click **Try the example practice** to see a full report without recording anything. It sets the profile to a practice covered by HIPAA that serves people in Washington, loads last month's saved check, and adds this month's recording of a made-up counseling practice, Harborview Counseling, with 5 pages. The result is 5 tools to review now and 6 to confirm, and 3 of the 5 pages count as health pages.

![Screenshot: the example practice](/media/guides/health-page-tracker-watch-1.jpg "The example practice: 5 tools to review, and what changed since last month's check")

The box headed "Since your check of 2026-10-06" is the monthly news. Hotjar is new, on /services/anxiety-therapy, /book and /new-client-forms, and the Meta Pixel has spread onto /book. Google Analytics runs on 3 health pages and received the full page address, for example /services/anxiety-therapy, so Google can tell which service the visitor was reading about. Because the profile says Washington, the card adds a line about that state's consent rules. Jane, the practice-management system, lands under "Signs a BAA", and Google Maps, which only appears on /about, sits under "Not on health pages".

## Recording versus pasting page source

The app takes either a browser recording (a HAR file) or a page's source. Recording finds more. Say a practice called Maple Street Counseling has a booking page with a Google Analytics 4 tag, a Meta Pixel snippet, a Calendly widget and Google Fonts. Pasting that page's source with the address https://maple-street-counseling.example/book-appointment (sample data, not a real site) gives 2 tools to review now, Calendly and the Meta Pixel, and 2 to confirm, Google Fonts and "Google Tag Manager / Google tag".

![Screenshot: a made-up booking page pasted as source](/media/guides/health-page-tracker-watch-2.jpg "A made-up booking page pasted as source: Calendly and the Meta Pixel to review, and the page-source warning")

Google Analytics is missing from that list. The page source only contains the `gtag.js` loader from googletagmanager.com; the hits to google-analytics.com happen later, in the browser, so the app files the tag as a loader to confirm instead of analytics to review. Page source also cannot tell whether a tool received the page address, so the "full page address" line only appears for recordings. Treat a pasted-source check as a quick first look and record the booking and intake pages properly.

The monthly routine, then:

1. Answer the two questions about your practice: covered by HIPAA or not, and whether you serve people in Washington, Nevada or Connecticut.
2. Record your booking, intake and two or three service pages in a private window, without submitting any real forms. Several recordings can go in at once, from one site only.
3. Fix any page kind the app guessed wrong in the Pages table.
4. Save the check, download the summary for your web person, and add the monthly reminder.
5. Next month, drop the saved file in beside a fresh recording to see only what changed.

## How the report is built

The app guesses each page's kind from words in its address and title. `/book-appointment` becomes Booking, `/new-client-forms` becomes Intake, and words like anxiety, fertility or weight-loss make a Service page.

Each outside address is matched against a hand-kept table of 82 tools, last reviewed in November 2026, and the date is printed on every report. Ad pixels, analytics, session recording, chat, accessibility widgets, booking and forms count as tools that see what visitors do or type. One of those on a health page, from a maker that does not sign a Business Associate Agreement or that the table could not confirm, is marked Review now. On a health page, file servers such as Google Fonts are marked Confirm, and so is any company the table does not know, listed by its domain so nothing is hidden. In a recording, "received the full page address" means the page's site and path turned up in the request address, its body or its Referer header. In the monthly comparison, a tool only counts as gone if the same pages were checked again, and pages you skipped are listed under "Not checked this time".

## The rules behind the report

Under HIPAA, a covered practice may let a business associate receive protected health information on its behalf only with "satisfactory assurance" that it will safeguard it, documented in a written agreement ([45 CFR 164.502(e)](https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-E/section-164.502)). That written agreement is the BAA the report keeps asking about.

Whether a page visit counts as health information is less settled. On June 20, 2024, a federal court in Texas declared unlawful, and vacated, one part of the US health department's bulletin on online tracking: the part treating an IP address combined with a visit to a public page about specific health conditions or providers as individually identifiable health information ([the court's opinion on GovInfo](https://www.govinfo.gov/app/details/USCOURTS-txnd-4_23-cv-01110)). A footnote says the vacatur should not be read as limiting the rest of that guidance. So the ruling narrowed the bulletin; it did not withdraw it.

HIPAA is also not the only rule in play. In 2023 the FTC [finalized an order against BetterHelp](https://www.ftc.gov/news-events/news/press-releases/2023/07/ftc-gives-final-approval-order-banning-betterhelp-sharing-sensitive-health-data-advertising), an online counseling service, after charging that it disclosed email addresses, IP addresses and health questionnaire information to Facebook, Snapchat, Criteo and Pinterest for advertising. The order required $7.8 million and banned sharing health data for advertising. In Washington, [RCW 19.373.030](https://app.leg.wa.gov/RCW/default.aspx?cite=19.373.030) says consumer health data may be shared only with consent that is "separate and distinct" from the consent to collect it, or where sharing is needed to provide what the consumer asked for.

## What it will not do

It sees which companies your pages contacted, not how each tool is set up, so it cannot tell whether a session recorder masks what people type. It does not look inside forms or chat conversations, and it does not scan on its own: the "Add a monthly reminder" button downloads a calendar file that reminds you each month, and you do the rest. Vendors change their plans, so where the table says "Ask the vendor", ask in writing and keep the answer with your privacy records.
