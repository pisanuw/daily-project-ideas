---
checked: 2026-12-06
---

## A dry run on the sample shop

The checker is meant for a store you own, or one whose owner said yes, and it asks you to tick a box saying so. The run below used the app's built-in sample, Fernhill Candle Co., a made-up candle shop that lives inside the page and never touches the network. A real store goes through the same comparison, with its pages fetched by the checker's server.

1. Type your store's address. For a real check, add your product feed (in Merchant Center: Products, All products, Download) and open **What you told Merchant Center** to copy in your business name, phone, email, postcode, return window, and handling and transit times.
2. Tick the box. Without it you get "Tick the box to confirm the store is yours (or that you have permission)." and nothing is fetched.
3. Press **Check my store**, or **Try the sample store** to see it without one.

The sample run read 13 pages and a 5-product feed, and came back with "9 to fix first, 5 to fix soon, 0 worth a look."

![Screenshot: the first findings for the sample candle shop](/media/guides/misrepresentation-preflight-1.jpg "The first findings for the sample candle shop: a 30-day return window on the policy against 14 days in the FAQ, and two different handling times")

Each finding quotes both sides. The refund policy said "We offer a 30-day return policy" (as did 4 other pages), while the FAQ said "You have 14 days to return an unused candle." The shipping policy promised processing in 1-2 business days and the FAQ said 3-5. The feed's transit time of 6-9 business days disagreed with the store's 3-5. One product page showed $28.00 while its hidden product data still said $24.00, and another page carried two sets of product data, at $30.00 and $32.00. The "fix soon" group had two phone numbers, a Gmail address next to the store's own, a "Clinically proven to reduce stress" line, and two free-shipping minimums ($50 in the announcement bar, $75 in the policy).

Then **Check the sample store again, after fixes** runs the same shop after its owner has worked through most of the list. The second run said "13 fixed, 0 new, 1 still open." The one left was the old brand name, Wick & Wonder, still sitting in the site name tag. The sample leaves it there on purpose: an old name in the theme settings is easy to miss.

![Screenshot: the re-check after fixes](/media/guides/misrepresentation-preflight-2.jpg "The re-check after fixes: 13 findings fixed, nothing new, one still open")

The re-check log keeps both runs with their counts, and **Download the log (CSV)** gives one row per check with its findings listed. That, plus the Markdown file from **Download the report**, is a dated record to have in hand before you press the review button.

## How it reads a store

For a real store, your browser asks the checker's server for one page per request, two requests at a time with a pause between them, since a web page cannot read another website directly. It reads the home page, contact, about, shipping, returns, terms, FAQ and up to 15 product pages, at most 50 pages in all. The server sends back only what it found (contact details, shipping and return sentences, prices) and keeps nothing. Your feed file and Merchant Center details stay in your browser.

From each page it pulls out emails, phone numbers and business names, the sentences about handling, delivery and returns, and the product data: JSON-LD, microdata, price meta tags, the visible price and the cart button. Then it compares page against page, and against your feed and settings. Express and international delivery times are only compared with each other. The wording check is a short list of patterns, such as "official retailer", "clinically proven", "lowest price guaranteed" and discounts of 80% or more.

## What Google's policy says

Google's [Misrepresentation policy](https://support.google.com/merchants/answer/6150127) gives "Present a false identity, business name, or contact information" as an example of an unacceptable business practice. Under dishonest transaction conditions it lists "Claiming a delivery time in conspicuous text while hiding a longer order processing or handling delays in less visible secondary text." Those line up closely with the contact and shipping checks. For stock, Google has a separate help page on [availability that differs between your product data and the landing page](https://support.google.com/merchants/answer/9773127).

The same policy page says Google "may review information from multiple sources including your listing, website, accounts, and third-party sources." So a clean report covers the website and nothing else. The app says as much at the bottom of every report.

## Where to be careful

- It reads each page as the server sends it, without running scripts. An announcement bar or review widget that an app adds after the page loads is invisible to it.
- Patterns are not understanding. "Ships in 3-5 days" is easy; an unusual sentence may be missed or misread. Check each finding on the page before you change anything.
- It never opens the checkout, so shipping costs and taxes there are not compared.
- Stores behind strong bot protection may refuse it. The report lists the pages it could not read; the sample had 2.
- Your contact and policy pages are read even if robots.txt asks search engines to skip them, because those are the pages reviewers read. The report names them, so you can see exactly what was fetched.
