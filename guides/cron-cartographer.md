---
checked: 2026-12-06
---

## A 2:30 am job that skips a night

Say you have a sample backup job, `30 2 * * *`, on a server that runs on New York time. Type the line, set **Schedule runs in** to `America/New_York`, set **Show times in** to `UTC` and pick the 365-day window. The heatmap fills with green squares, one a day, except for one. The stats line says 364 firings in the next 365 days and "1 firing skipped (DST spring-forward gap in America/New_York)". Click the dark square and it reads Sun 2027-03-14, no firings. That morning the clocks jump from 2:00 to 3:00, so 2:30 never happens.

![Screenshot: a daily 2:30 am New York job over 365 days](/media/guides/cron-cartographer-1.jpg "A daily 2:30 am New York job over 365 days: 364 firings, and the empty square on 14 March 2027 when the clocks jump forward")

Change it to `30 1 * * *` and the count goes back to 365. On 7 November 2027, when 1:30 happens twice, the app fires the job once, at the earlier instant (05:30 UTC). An every-30-minutes job in the same zone shows 2 firings skipped in March and only 46 on that November day in UTC, because the repeated hour is counted once.

## Four ways in

You don't tell the app what you pasted. It guesses, and a badge above the result says which reading it picked, so check the badge first.

1. A five-field cron line such as `15 4 * * 1-5`. Month and day names, ranges, steps and the `@daily` shortcuts work.
2. A GitHub Actions snippet, the `on:` / `schedule:` / `- cron:` lines straight from your workflow file. The app pulls the cron string out of the YAML.
3. An RRULE, with or without the `RRULE:` prefix, such as `FREQ=MONTHLY;BYDAY=1MO;BYHOUR=9`.
4. Plain English. "every 15 minutes on weekdays" came back as `*/15 * * * 1-5`, which is 6,240 firings in 90 days, 96 a day.

Then pick the zone the schedule runs in and the zone you want to read it in. The next-firings table shows both side by side with a countdown, and **Copy share link** puts the input, both zones and the window into the URL. Nothing is saved anywhere else.

The English reader knows when cron is the wrong tool. "last friday of every month at 5pm" came back as `FREQ=MONTHLY;BYDAY=-1FR;BYHOUR=17;BYMINUTE=0`, with a note saying why. In [RFC 5545](https://www.rfc-editor.org/rfc/rfc5545), `-1FR` inside a monthly rule means the last Friday of the month. Cron can't say it because of a rule that is easy to forget: when both day-of-month and day-of-week are restricted, the [crontab(5) man page](https://man7.org/linux/man-pages/man5/crontab.5.html) says the job runs when either one matches. Have a look at `0 0 13 * 5`. The description reads "on day-of-month 13 or on Friday", and the second firing is Sunday 13 December 2026. That is 16 firings in 90 days, which is a lot of Friday the 13ths.

![Screenshot: an RRULE for the last Friday of every month](/media/guides/cron-cartographer-2.jpg "Typing "last friday of every month at 5pm" gives an RRULE, a note on why cron can't say it, and three firings in 90 days in Chicago and London time")

## Under the hood

Everything runs in your browser. The cron parser, the RRULE expander and the English reader are fixed rules in code, so the same input always gives the same answer, offline, with no AI call. For time zones the app asks the browser's own time-zone database (through `Intl`) where each zone's offset changes, to the minute. It then walks the preview window, matches wall-clock times in the schedule's zone, turns each match into an exact instant and counts the instants per day in the display zone. The day panel lists up to 24 fire times for a day and counts the rest.

## Where to be careful

The GitHub Actions reading is out of date. GitHub's [schedule event docs](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule) now allow an optional `timezone:` with an IANA zone name under each cron entry; without it, schedules run in UTC. The app ignores that line and still notes that "GitHub Actions schedules always run in UTC". If your workflow sets a time zone, set **Schedule runs in** to the same zone by hand and ignore the UTC warning in the stats line.

The same docs say the shortest interval is once every 5 minutes, that `@daily` and the other `@` shortcuts are not supported, and that runs can be delayed under load, especially at the start of every hour. The app accepted a snippet with `* * * * *` (1,440 a day) and one with `@daily` without a word. It also draws only the first `- cron:` entry; with two entries you get a note and half the picture.

DST gaps are handled differently by different schedulers. The app counts a firing in the missing hour as skipped. The [cron(8) man page](https://man7.org/linux/man-pages/man8/cron.8.html) for cronie says fixed-time jobs that would have run in the skipped interval run immediately after the change, and GitHub says a time-zone-aware schedule moves a 2:30 run to 3:00. So the 364 above is the app's answer. Your server may well run 365.

A few more things to watch:

- A pasted RRULE has no DTSTART, so it starts at the beginning of the preview window. `FREQ=WEEKLY;INTERVAL=2;BYDAY=MO,TH;BYHOUR=9;BYMINUTE=30;COUNT=10` started on Monday 14 December. RFC 5545 counts DTSTART as the first occurrence, so your real calendar entry may fall on the other week.
- `BYSETPOS`, `BYWEEKNO` and `BYYEARDAY` are refused with a clear error, and so are six-field cron lines with seconds.
- The English reader can drop words without telling you. "every other tuesday at 3pm" became `0 15 * * 2`, every Tuesday. "at noon on the 1st and 15th" became `0 12 1 * *`, the 1st only. Read the cron line it hands back before you copy it.
