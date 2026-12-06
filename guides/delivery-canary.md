---
checked: 2026-12-06
---

## Two checks that need no account

The scheduled canary needs a sign-in, a connected shop and a Gmail account kept for test orders. Two of its five checks need none of that, and they are a good way to see what the tool looks for. The examples below use a made-up preset shop, Bramble & Byte, on the reserved `.example` domain.

**One delivery email.** The test email was made to fail in several ways at once. It was order #2217's download email, filed in Spam, with a failed DKIM signature, a DMARC failure, an SPF softfail, 47 minutes between its first and last mail server, and a plain `http` download link under a "40% off" banner.

1. In Gmail, open the download email, choose More (the three dots), then "Download message".
2. Drop the .eml file into **Check a delivery email**, or paste the message source.
3. Say where it landed (Inbox, Promotions, Spam, Other folder or Not sure) and press **Check this email**.

![Screenshot: the email check on a sample download email](/media/guides/delivery-canary-1.jpg "The email check on a sample download email: Spam, failed DKIM and DMARC, an SPF softfail, a 47-minute delay and an http link")

It said "Buyers may not get their download", with 6 things to fix: 3 problems (Spam, DKIM, DMARC) and 3 warnings (the softfail, the slow arrival, the `http` link). The link itself was not tested, because a signed-out page cannot open another site's file. Signed in, the server downloads it once and compares its size and fingerprint with a baseline file you saved earlier.

The built-in sample is a useful contrast. Its email reached the Promotions tab and passed SPF and DKIM, but it was signed by `shopifyemail.com` rather than the shop's own domain, and the shop had no DMARC record. Verdict: "Works, with problems to fix."

**Late download orders.** The test export had 8 orders: one delivered, three paid but unfulfilled for between 7 hours and 2 days, one paid 15 minutes earlier, one unpaid, one refunded, and one with only a printed item.

![Screenshot: the orders scan on a sample Shopify export](/media/guides/delivery-canary-2.jpg "The orders scan on a sample Shopify export: three paid download orders still unfulfilled after the one-hour grace period")

With the default 1-hour grace period it flagged #2211, #2213 and #2215, oldest first, said #2213 was partly delivered, and counted the recent, unpaid and refunded orders separately instead of flagging them. The parcel-only order was not checked at all. It also listed the columns it threw away as it read the file: Email, Billing Name, Billing City, Shipping Name, Notes and Tags.

The rule underneath is simple. Delivery apps mark a download fulfilled when they send its email, so a paid line item that needs no shipping and is still unfulfilled after the grace period probably never reached the buyer. Shopify's [order export](https://help.shopify.com/en/manual/fulfillment/managing-orders/exporting-orders) has a "Lineitem requires shipping" column, which is how the app tells a download from a parcel. An export of more than 50 orders is emailed to you rather than downloaded, so expect to wait for it.

## What a canary order does

Canary orders were not run for this guide, since each one is a real order in a real shop. This part comes from the source and the setup steps on the page.

1. You create a small app in Shopify's Dev Dashboard with the scopes `read_orders`, `write_draft_orders` and `read_products`, install it on your store, and paste its client ID and secret. An app with more access than that is refused.
2. The server makes a draft order for your chosen download product, 100% off, addressed to your seed inbox and tagged `delivery-canary`.
3. If the total is not zero, or the item needs shipping, the draft is deleted and nothing is placed. Otherwise the draft becomes an order.
4. The page looks in the seed inbox six times over nine minutes. That check signs in to Gmail's IMAP server with an app password, opens the folders read-only, and notes which tab or folder Gmail used.

On a schedule, you get an email for Spam, a failed check, no email within 40 minutes, or an order Shopify refused. Promotions shows up in the weekly table and digest but does not send an alert. The "See a sample schedule" button fills in 8 weeks of made-up canaries, so you can see that table before connecting anything.

## What the sender checks mean

Google's [sender guidelines](https://support.google.com/a/answer/81126) ask everyone who sends to Gmail to set up SPF or DKIM, and senders of more than 5,000 messages a day to set up SPF, DKIM and DMARC. DMARC passes only when SPF or DKIM passes for the same domain as the From address. A shop on Shopify's shared signature passes DKIM for `shopifyemail.com`, not for its own name, which is what the "Signed by someone else's domain" warning is about. Google's own advice on the same page is to set up all three, whatever your volume.

## Before you connect a shop

- The seed inbox needs an [app password](https://support.google.com/accounts/answer/185833), which needs 2-Step Verification, and Google revokes app passwords when the account password changes. Change the seed account's password and the canaries stop finding mail until you make a new one.
- Some delivery apps may not send their email for an order made from a draft. If a canary finds no email, place one real 100%-off order by hand to tell the two cases apart.
- Each canary is a real order, counted at zero in your reports, and uses one of your file's downloads. There is a cap of 5 a day per account.
