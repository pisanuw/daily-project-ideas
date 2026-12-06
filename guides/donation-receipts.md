---
checked: 2026-12-06
---

## A year of gifts, start to finish

Say you are the treasurer of a small community garden. The example here uses a made-up one, Wattle Creek Community Garden Inc., and a made-up bank export with 25 lines from July 2025 to July 2026: a monthly $30 Osko transfer, a quarterly $75 transfer, two cash deposits marked with envelope number 017, a $250 Christmas gift from a local bakery, a $1.40 round-up, a $1,500 council grant, $86.50 from a seedling stall, 87 cents of interest and one $45 payment out.

1. On **Organisation**, type the legal name, ABN and DGR status. Set the receipt prefix and the next number. The example used `WCG-` and 41, as if the paper receipt book stopped at 40.
2. On **Donors**, add the people you already know. Five here.
3. On **Import**, drop in the file. This one had no header row, only date, amount, description and balance. The app guessed column A as the date, B as the amount and C as the description, read 05/07/2025 as 5 July, and reported 24 gifts worth $2,583.77, with 1 line of money out skipped.
4. On **Gifts**, tick "Not a donation" for the grant, the stall and the interest. That left 21 gifts needing a donor.
5. Press **Link 19 clear matches**, then deal with the 2 that are left.
6. On **Receipts**, press **Issue 21 receipts**. They came out as WCG-00041 to WCG-00061, in date order, $996.40 in total.
7. On **Statements**, pick 2025-26.

![Screenshot: the Gifts tab after importing a sample bank file](/media/guides/donation-receipts-1.jpg "The Gifts tab after importing a sample bank file: 19 of 21 gifts have a clear donor match, and the cash deposit only gets a weak one")

The statements page said 5 donors gave $966.40 in 2025-26. That is $30 less than the receipts, which is right: the last Osko payment landed on 5 July 2026 and belongs to 2026-27. Importing the same file a second time gave "Imported 0 gifts; 24 were already here and were skipped", so overlapping exports are safe.

![Screenshot: the 2025-26 statement for one sample donor](/media/guides/donation-receipts-2.jpg "The 2025-26 statement for one sample donor: four $75 gifts, each with its receipt number, totalling $300")

## How it guesses the donor

Bank text is messy, so the app strips the words banks add (OSKO, TRANSFER, FROM, DIRECT CREDIT and a long list of others) and compares what is left with your donor names. A full name scores highest, then an initial plus surname ("B OKAFOR" for Bola Okafor), then a surname or first name on its own. Only the strong matches go through the clear-match button.

The weak ones are worth a look. The two "CASH DEPOSIT ENV 017" lines only got "Surname in the bank text" for a donor called Envelope 017, because the app treated 017 as a surname. Clicking **Use Envelope 017** once taught it that "ENV 017" means that donor, and the second deposit became a clear match. The council grant was offered Wattle Creek Bakery, since both contain the word WATTLE. That is why it stays a suggestion.

If you skip step 2 and build donors with the **New donor** button instead, expect to rename some. With a one-column bank description the extra words come along, so the sample produced "Priya Nguyen Garden", "Wattle Creek Bakery Xmas", "Round Up S Alvarez" and "Env". Fix them on the Donors tab before you issue receipts, so the receipts and the register agree.

All of this happens in your browser. The app reads .xlsx files with its own small reader, writes PDFs with the standard Helvetica font, and keeps your records in this browser's storage. There is no server and no account.

## What the receipt says, and the $2 problem

The law asks for less than you might expect. If a deductible gift recipient (DGR) issues a receipt, [section 30-228 of the Income Tax Assessment Act 1997](https://www.legislation.gov.au/C2004A05138/latest/text) says it must state the organization's name, its ABN (if it has one) and the fact that the receipt is for a gift. The [ATO's receipts page](https://www.ato.gov.au/businesses-and-organisations/not-for-profit-organisations/gifts-and-fundraising/receiving-tax-deductible-gifts/receipts) says the same. The app's DGR receipts add the donor, the date, the amount in figures and in words, and a line saying no goods or services were given in return.

Here is where to be careful. The app still uses the old $2 rule. The $1.40 round-up got a receipt saying "Gifts of less than $2 are not tax deductible", and that donor's statement put their deductible total at $0.00. The current text of [section 30-15](https://www.legislation.gov.au/C2004A05138/latest/text) has no $2 minimum for gifts of money. The [Treasury Laws Amendment (Delivering an Efficient and Trusted Tax System) Act 2026](https://www.legislation.gov.au/C2026A00058/asmade/text) removed it (Schedule 1, items 1 to 6), and item 7 applies the change to gifts made on or after 1 July 2024, as the [ATO](https://www.ato.gov.au/individuals-and-families/income-deductions-offsets-and-records/deductions-you-can-claim/gifts-and-donations) also says. The old rule is in the wording of every document, too: receipts say "Gifts of $2 or more are tax deductible", statements total "Your gifts of $2 or more", and the setup screen says the same. Until the app catches up, I suggest you hold back any receipt or statement that includes a gift under $2, and read the "$2 or more" line on the others before you send them.

## Before you send the first batch

- The ABN check is a typo check. It uses the [ABR's check digit rule](https://abr.business.gov.au/Help/AbnFormat), so 91 999 000 112 was rejected and 91 999 000 111 passed. But [ABN Lookup](https://abr.business.gov.au/) says 91 999 000 111 does not exist. Look up your own ABN there, which also shows your DGR status.
- A mistake is voided, never deleted. Voiding WCG-00049 with a reason put the gift back in the queue, and it was issued again as WCG-00062. The register keeps both, so your auditor sees the gap explained.
- The **Email** button opens your mail program with the receipt text in the message. You attach the PDF yourself, one donor at a time.
- It only knows Australian wording. If you are not a DGR, donors get a thank-you receipt that says the gift is not tax deductible.
- Your records live in one browser. Download a backup from the Backup tab after each session.
