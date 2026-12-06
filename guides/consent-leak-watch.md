---
checked: 2026-12-06
---

## Start with the example shop

Before you record anything, click **Try the example shop**. It loads three files the app generates for a made-up candle shop called Fernhill Candles: a check saved last month, and two fresh recordings, one where the visitor ignores the banner and one where they click Reject all. The verdict is 3 trackers before choosing and 1 after Reject all.

![Screenshot: the made-up Fernhill Candles shop](/media/guides/consent-leak-watch-1.jpg "The made-up Fernhill Candles shop: 3 trackers before choosing, 1 after Reject all, and the plugin update the app blames")

The "Since your last check" box is the part to read first. Between the two checks, Meta for WooCommerce went from 3.7.5 to 3.7.6, and that plugin is the source named on the new Meta Pixel leak, so the app lists it as the likely cause. Recording 1 has the evidence: a request to `connect.facebook.net/en_US/fbevents.js`, one to `facebook.com/tr/`, and the `_fbp` cookie, all before any choice. After Reject all, `_fbp` and a `facebook.com/tr/` request still show up.

The other two leaks are traced differently. The TikTok Pixel fired too, but the app could not name its plugin, because Autoptimize had combined the file that loaded it, and it suggests turning combining off for one recording. A YouTube video pasted into the product page as an iframe set YouTube's `YSC` cookie as soon as the player loaded. Three more items sit under "worth knowing" (a Google Analytics hit sent with consent denied, Google Fonts, and the gtag.js loader), and a table lists the 4 plugins it saw, with version numbers.

![Screenshot: recording 1 of the example](/media/guides/consent-leak-watch-2.jpg "Recording 1 of the example: the Meta Pixel traced to Meta for WooCommerce 3.7.6, the TikTok Pixel hidden behind Autoptimize")

## Recording your own shop

The app's page walks you through the clicks. These are the steps that are easy to get wrong:

1. Use a fresh private window for each recording. If the first request already carries cookies, the app says this was not a fresh visit and leaves those cookies out of the count.
2. Once, turn on **Allow to generate HAR with sensitive data** (DevTools Settings, Preferences, Network). [Chrome's DevTools documentation](https://developer.chrome.com/docs/devtools/network/reference) says the default export is "sanitized" and leaves out the `Cookie` and `Set-Cookie` headers, which is exactly what this app reads. With the setting on, right-click the request list and use Copy, then Save all as HAR (with sensitive data).
3. In recording 2, click Reject all on the first page and open at least one more page afterwards. The app finds the click by reading your banner's own cookie (for Complianz, `cmplz_marketing` and `cmplz_statistics`) and warns you when it finds no rejection.
4. Save the check as JSON. After your next round of plugin updates, drop it in the third box with two new recordings.

A clean site gives a slightly confusing answer. A recording of two pages of hintwise.org, which made no requests to other sites, came back with 26 requests, no tracking found, and two warnings: no consent banner recognized, and "This recording has no cookies in it at all". That second warning is meant for sanitized exports, but a site that sets no cookies triggers it as well. If you know your export setting is right, you can ignore it.

## How it decides what leaked, and who did it

A HAR file is the browser's log of every request and cookie during the visit. The app compares cookie names and request addresses against a fixed list of about 25 advertising and analytics services, and anything before the first request that carries a decided banner choice counts as "before choosing". It recognizes six banners: Complianz, CookieYes, Cookiebot, OneTrust, Borlabs and Real Cookie Banner. With any other banner the findings still hold, but it cannot find the moment you clicked.

To name a plugin, it follows Chrome's note of which script caused each request back to the first file under `/wp-content/plugins/<folder>/`, and reads the `?ver=` number from that address. The comparison with your last check depends on that number. A plugin that changed version and is named on a new leak is the suspect.

Google Analytics gets special handling. [Google's consent mode page](https://developers.google.com/tag-platform/security/concepts/consent-mode) explains that the `gcs` parameter on each hit carries the visitor's `ad_storage` and `analytics_storage` choices. In basic consent mode the tags do not load until the visitor uses the banner; in advanced mode they load right away and, while consent is denied, "send measurements without cookies". The app reads `gcs=G100` as both choices denied and shows that hit as a note instead of a leak. Whether those cookieless hits are acceptable for your shop is a question for your adviser, and the app says so.

## Where to be careful

The UK regulator's [guidance on managing consent](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/how-do-we-manage-consent-in-practice/) includes a checklist line that reads "Our consent mechanism functions as intended", which is close to what this app tests. The same page also describes a statistical purposes exception, so in the UK some analytics may not need consent at all. The app still marks every analytics cookie before consent as a leak. Advertising is different: the ICO says you can't rely on that exception while also using the information "for other purposes like online advertising". Fix a `_fbp` before consent first. The analytics argument can wait.

A few more limits:

- It is built around WordPress. Shopify is out (its consent lives in checkout), and so are cart and checkout testing, IAB TCF consent strings and Global Privacy Control.
- Speed plugins that combine files, cookies set by your own server, and Firefox recordings (no script chain) all mean fewer leaks can be traced to a plugin. The app says "Cannot name the plugin" instead of guessing.
- It only sees the pages you visited while recording. A tracker that loads only on checkout will not show up if you never reached checkout.
- Nothing runs on a schedule. Re-record after each plugin update.
- The tracker list is fixed. Cookies it does not recognize are listed by name, but not explained.
