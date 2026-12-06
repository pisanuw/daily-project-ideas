---
checked: 2026-12-06
---

## Checking a made-up landscaping crew

Say you do the books for a small landscaping company with four hourly staff. The test file here is invented: Green Hollow Landscaping, one row per person per day for every 2026 workweek, 1,086 rows in all, with a check date on each row and an SSN column of masked values. Payday is the Friday after each Sunday-to-Saturday workweek.

1. Under **1. Employer**, type the name. Tax year 2026, a Sunday workweek and the bonus settings were already right, so nothing else changed.
2. Under **2. Hours worked**, choose the CSV. Every column was guessed correctly ("Emp #", "Work Date", "Earning", "Check Date", even "Earned From" and "Earned To"), so it imported straight away: 1,086 of 1,086 rows, 4 employees, and "Dropped as Social Security numbers, never read or kept: SSN."
3. Under **3. Your payroll's TT figures**, type what payroll would put in Box 12. For the test those were $900.00, $600.00, $721.50 and $0.00, with a mistake built into the first three.
4. Read **4. Results**.

![Screenshot: results for the sample crew](/media/guides/qualified-overtime-checker-1.jpg "Results for the sample crew: three of four Box 12 code TT figures are off, each with the likely cause")

The checker caught all three mistakes and named each one. Alex's $900.00 included a week worked from 27 December 2026 to 2 January 2027 but paid on 8 January 2027, so $60 of it belongs on the 2027 W-2. Casey works two jobs, $20 an hour on the crew and $27 on the equipment, and the $600.00 had used $20 for all 60 overtime hours. Jordan's $721.50 left out a $650 season bonus. The **W-2c list** download held exactly those three rows, with the reported figure, the correct one and the cause.

An earlier version of the test file had no Amount column, so the bonus row carried no figure, and the import said "1 rows not used". Opening that list showed why: "Line 801: Season bonus: no amount to add to the regular rate." Adding the column fixed it. Read the skipped rows every time.

## The arithmetic, one week at a time

The IRS fact sheet [FS-2026-13](https://www.irs.gov/pub/taxpros/fs-2026-13.pdf) gives the formula in Q12: for each workweek, hours over 40 times one-half times the regular rate. A workweek is a fixed seven-day block that starts whenever the employer says, and hours are never averaged across weeks (Q13). The regular rate is the week's pay divided by the hours actually worked (Q15). The checker does exactly that and shows its work.

Casey's busy weeks had 30 hours at $20 and 14 at $27. That is $978.00 for 44 hours, a regular rate of $22.2273, and 4 × ½ × $22.2273 = $44.45 for the week. Fifteen such weeks make $666.75. Payroll's single-rate version gives $40 a week, which is where the $66.75 went.

Bonuses are the fiddly part. Under [29 CFR 778.209](https://www.ecfr.gov/current/title-29/section-778.209), a promised bonus is spread back over the weeks it was earned in, and each overtime week gets half the bonus's hourly share for each overtime hour. Jordan's $650 was earned from 1 June to 31 August, so $49.46 landed in each full week. That raised the regular rate from $18.50 to $19.5752 and added $3.23 of premium to each 46-hour week. The week that ran into September got $14.13, for its two days in August.

![Screenshot: week-by-week detail for one sample employee](/media/guides/qualified-overtime-checker-2.jpg "Week-by-week detail for one sample employee: the season bonus raises the regular rate and adds $3.23 of qualified overtime to each summer week")

Paid time off is not time worked. Alex had an 8-hour holiday on 3 July, so a week that paid 45 hours counted 37 worked and no overtime. And a week goes on the W-2 for the year of its check, since the fact sheet ties timing to when wages count as paid (Q3). That is how the January 2027 check moved Alex's last $60 out of 2026.

## Why one figure matters so much

For tax years after 2025, your staff can deduct only what you report in Box 12 code TT (FS-2026-13, Q20). If you report too little, the employee needs a W-2c from you to claim the rest (Q22), and an employer who finds an error has to file a W-2c with the SSA and give a copy to the employee as soon as possible (Q11). The box shows the full qualified amount, even above the $12,500 deduction limit (Q10). The limit is applied later, on the employee's own return. Better to find an error before filing, when the fix is one number in your payroll software.

## What it will not catch

- It checks the arithmetic, not who is eligible. Leave out exempt staff, and owners of 20% or more who help run the business (Q5).
- It trusts your export. A shift missing from the file is missing from the figure.
- It needs dated days or weekly totals. Pay-period totals are refused, with a message saying why.
- Without signing in, client files stay in this browser. Signing in (Google or an emailed link) keeps them in an account instead.
- It is a worksheet, and the PDF footer says so: "Worksheet, not tax advice."
