---
checked: 2026-12-06
---

## One request, start to finish

The quickest way to see the whole loop is the demo. **Load demo** gives you Prof. Jordan Rivera, an invented professor, with six invented students and seven open letters, one of them overdue. Sam Whitfield has two notes from class and office hours but no request yet. Follow him.

Under **Your request link**, press **Preview as a student**. The form opens with Rivera's rules at the top: 21 days' notice, up to 8 programs, one course at B+ or better, and a CV and statement required. Say Sam asks for two letters, an MS due 15 January 2027 (40 days away) and a fictional summer research program due 18 December 2026 (12 days away). He attaches two small text files and presses **Create my request file** without signing. Two errors block the file, and a warning says the summer program is under the 21-day notice. Sign, press again, read the warning, press a third time, and the browser downloads `letter-request-sam-whitfield-2026-12-06.ledger`. It is 1,730 bytes.

![Screenshot: the student form's FERPA release](/media/guides/letter-ledger-1.jpg "The student form's FERPA release: what the letter may discuss, the waiver choice, the generated release text and the typed signature")

Back on the professor side, pick that file under **Dashboard**. The app says "Filed Sam Whitfield (2 programs, first due Dec 18, 2026)" and opens the request with the short-notice warning on top, a green "FERPA release signed" badge and a button for **Notes on Sam (2)**. It found his earlier notes by email address. **Fact outline** builds Markdown from the release terms, your two dated notes and both programs, with a five-paragraph structure where paragraph 4 changes per program. Its "Before you write" checklist pointed out that nothing yet says why Sam fits the summer program.

![Screenshot: the imported request](/media/guides/letter-ledger-2.jpg "The imported request: the short-notice warning, the signed release, both programs with their deadlines, and the two documents Sam attached")

## Setting up your own link

1. Open **Your request link** and fill in your name, institution and the email address students should send files to.
2. Set the notice period (21 days by default), the most programs per request and, if you want one, a minimum grade and how many courses must meet it.
3. Tick the documents you require, write your conditions and add questions one per line. End a line with "(optional)" to make it optional.
4. Press **Save policy and update link** and put the link on your web page or syllabus. Links you shared before an edit keep their old wording.
5. When files arrive, drop them on the dashboard and set each program's status from the table.
6. **Email status** writes the update ("yes, I will write this letter" for an accepted program) and **Open in your mail app** hands it to your own mail program as a draft. The app never sends anything itself.
7. **Calendar reminders (.ics)** gave 7 events for the demo's 7 open letters, with alarms at 9am seven days, two days and one day before.

## What the release covers

FERPA's consent rule, [34 CFR 99.30](https://studentprivacy.ed.gov/ferpa#0.1_se34.1.99_130), asks for signed and dated written consent that specifies the records, states the purpose and identifies who the records go to. The release the app generates follows that shape. Sam's listed three kinds of records (grades, course performance, and conduct and character; a fourth, the transcript, is unticked by default), the purpose (a letter for the two named programs) and the parties (those programs, their selection committees and the services they use to collect letters). The text is stored word for word with a SHA-256 hash. On import the app checks the consent box, that the signature matches the name, that every program is named and that the text has not changed since signing.

The waiver line follows [34 CFR 99.12](https://studentprivacy.ed.gov/ferpa#0.1_se34.1.99_112), which says a waiver of the right to read a confidential letter must be in writing and signed, and cannot be required as a condition of admission or of receiving a service. The app's text says the waiver is voluntary and not a condition of the letter being written. If the student keeps the right, the request says so in bold.

The release is a template, not legal advice, and your institution may have its own form. Compare the wording with your registrar's before you rely on it.

## How the file stays private

There is no server. The policy and your public key ride in the link after `#ask=`, the part of a URL that browsers do not send to a server (Rivera's demo link is 764 characters). Your browser makes an ECDH P-256 key pair the first time you open the app. The student's browser seals the request with a one-off key, HKDF-SHA-256 and AES-256-GCM, and both sides show the same key fingerprint so you can compare them. Opened in a fresh browser without the key, Sam's file was refused with "This packet was sealed to a different key, or it was altered in transit."

## Things to watch

- A typed name is easy to type. The same section of the rule says an electronic signature must identify and authenticate the person it comes from ([34 CFR 99.30(d)](https://studentprivacy.ed.gov/ferpa#0.1_se34.1.99_130)), and typing "Sam Whitfield" into a form authenticates nobody. When it matters, confirm the request from the student's university email.
- Everything lives in one browser. Clear site data and it is gone; lose the private key and every file sent to your old link is unreadable. **Data and backup** makes one file with the ledger, policy, key and documents (optionally encrypted with a passphrase), and restoring it moves your link to another browser.
- Browsers cannot attach a file to a mailto draft, so students attach the `.ledger` file themselves and can forget to.
- The outline merges courses from your roster and from requests and keeps the first copy. Sam's roster entry for CS 143 had no grade, so the A- he reported did not appear in the outline, even though his release covered grades. The request view still shows it.
- Short notice and a missed grade rule are warnings. The student sees them once and can send anyway, so the decision stays with you.
