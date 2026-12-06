---
checked: 2026-12-06
---

## Try the practice shop first

The practice shop is a fake store called Fern & Field Goods with five sample popups. Open one and the check runs on it a moment later, as if you had clicked the bookmark. Start with "Discount popup, badly built", which is broken on purpose.

On its own, the panel reports 8 problems, 2 worth a look, 0 passed and 1 not tested yet. Focus stayed on the button that opened the popup, so a keyboard user's first Tab would land on the page behind it. The × is a plain `span`: it has no name a screen reader can read, the keyboard cannot reach it, and it measures 12 × 27 pixels. Nothing marks the box as a dialog, the email field has only gray placeholder text for a label, the image has no alt text, and "Get my code" is a `div` dressed up as a button. The small print, "No spam. Unsubscribe any time.", comes out at 2.05 to 1 against white (it needs 4.5).

Escape is the "not tested yet" item, because pressing Escape might close the popup, so it waits until you ask. Press **Guided keyboard test**, press Tab ten times and Escape once, then press Done. The result changes to 9 problems: your first Tab press went to the "Back to Popup Check" link behind the popup, and Escape did not close it.

![Screenshot: the badly built sample popup with the panel open after the guided test](/media/guides/popup-check-1.jpg "The badly built sample popup with the panel open after the guided test: focus left the popup on the first Tab, and Escape did nothing")

For comparison, the well-built discount popup gets 11 passed and 0 problems, and the age gate gets 8 passed. The cookie banner has one hidden problem: "Manage choices" is a `span` the keyboard cannot reach. The chat button is a round icon with no name, so a screen reader says only "button".

## Checking your own store

1. Drag the Popup Check button onto your bookmarks bar on a computer. Bookmarks like this do not work on phones.
2. Open your store in a private window, so popups that show once per visitor appear again.
3. Wait for the popup, scroll, or click whatever opens it. Then click the bookmark.
4. Run the guided keyboard test for each popup. Leave the mouse alone while you press Tab.
5. Press **Open full report**. It opens on the Popup Check site with the date, a fix line under every problem, and a "Whose fix is this?" section. For the practice popup, which belongs to no known app, it says to send the message to whoever built your site; for a known app it writes to that app's support.
6. After you change a setting or swap apps, run it again. The new report lists what is fixed, new and still failing since the last report for the same site. On the practice site, a report for the well-built popup listed 9 checks as fixed compared with the badly built one.

If no popup is open you get "No open popup found on this page". That is what the bookmark said on hintwise.org and on example.com, neither of which has a popup.

![Screenshot: the full report](/media/guides/popup-check-2.jpg "The full report: date, page, counts, and a Fix line under each problem")

## What the bookmark does

The bookmark runs a script inside the page you are looking at. It finds open overlays (anything marked as a dialog, plus boxes pinned on top of the page) and sorts them into email popups, age gates, cookie banners and chat buttons by their text, size and the marks that about 35 known apps leave behind. Then it reads names, roles, labels, sizes and text colors. The automatic Tab and Escape tests send the key events a popup's own code listens for and work out where focus would go, because a web page is not allowed to press real keys. The guided test records where focus actually went while you pressed them.

When you open the report, it travels inside the page address after the `#`, which browsers do not send to the server. Past reports stay in your own browser's storage.

## What the checks are based on

The keyboard checks line up with the W3C's [modal dialog pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/). When a dialog opens, focus moves to an element inside it; Tab and Shift+Tab cycle through the dialog's own controls; Escape closes it; and when it closes, focus normally returns to whatever opened it. Keeping Tab inside the popup is allowed as long as the keyboard can get out again: [WCAG 2.2's No Keyboard Trap](https://www.w3.org/TR/WCAG22/#no-keyboard-trap) asks that focus can be moved away using only the keyboard.

The other checks map to WCAG too. [Name, Role, Value](https://www.w3.org/TR/WCAG22/#name-role-value) (4.1.2) says the name and role of a control can be programmatically determined, which is why a bare × fails. [Contrast (Minimum)](https://www.w3.org/TR/WCAG22/#contrast-minimum) (1.4.3) asks for 4.5 to 1, or 3 to 1 for large text, which WCAG defines as at least 18 point, or 14 point bold. The close button size check uses the 24 by 24 CSS pixels from [Target Size (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html), a Level AA rule added in WCAG 2.2. That rule has a spacing exception the bookmark does not measure, and a small × is marked "worth a look" instead of a problem.

## Where to be careful

Nothing is checked on a schedule. A popup that appears on the third page view is missed unless you get it on screen first, and when part of a chat window sits in another company's frame, the report says so and that part is yours to test with the keyboard.

Trust the guided result over the simulated one. The simulated Tab test is a good guess; your own key presses are the real thing.

The report is worded as test results for one day and one page, never as "meets the ADA" or "WCAG compliant". A clean report on your discount popup says nothing about your product pages or checkout.
