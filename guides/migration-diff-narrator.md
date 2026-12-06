---
checked: 2026-12-06
---

## A sample garden schema, version 1 to version 2

Say you look after the database for a small community garden (a made-up one). Version 1 has a `gardeners` table and a `plots` table. In version 2 someone renamed two columns, widened `email` from `VARCHAR(100)` to `VARCHAR(255)`, added a required `joined_on DATE NOT NULL`, changed `gardener_id` from `INT` to `BIGINT`, added a `season SMALLINT NOT NULL DEFAULT 2027` and an index, and edited the `plot_size` enum. Paste version 1 into **Before** and version 2 into **After**. The result updates as you type.

![Screenshot: the two versions of the sample garden schema](/media/guides/migration-diff-narrator-1.jpg "The two versions of the sample garden schema side by side, and the first four of the seven changes: two renames, a breaking NOT NULL column and a safe VARCHAR widening")

The summary line said "7 changes", with 1 breaking, 3 caution and 3 safe, and "read as SQL DDL" on the right. The breaking one is `joined_on`: "A NOT NULL column without a DEFAULT fails on any existing row; add a DEFAULT or backfill in a separate step." The two renames, `display_name` to `name` and `phone` to `phone_number`, came out as renames, each with the `ALTER TABLE gardeners RENAME COLUMN ...` line to use. A drop-and-add would run without an error and leave the new column empty, so the renames are worth reading first.

Now look at the enum. `plot_size` lost `'medium'` and gained `'raised_bed'`, and the `size` column still has `DEFAULT 'medium'`. None of that appears in the list. More on that below.

## The steps

1. Paste the old schema into **Before** and the new one into **After**. Postgres or MySQL `CREATE TABLE`, `CREATE INDEX` and `ALTER TABLE ... ADD/DROP COLUMN` all work, and so do TypeScript `interface` and object-shape `type` declarations. **SQL example** and **TypeScript example** load ready-made pairs.
2. Check the label at the right of the summary ("read as SQL DDL" or "read as TypeScript"). If the guess is wrong, set **Format** by hand.
3. Read the cards. They are grouped by table, and each table's heading carries its worst badge, so a table marked breaking needs a look even if most of its cards are green.
4. Press **Copy Markdown checklist**. You get a `- [ ]` list grouped breaking, caution, safe, with each card's note under it, ready for a pull request. If the browser blocks the clipboard, it downloads `migration-diff.md` instead.

A second sample, MySQL this time, renamed the table `plots` to `allotments`, dropped `'medium'` from an inline `ENUM(...)`, shrank `DECIMAL(6,2)` to `DECIMAL(5,2)` and turned `notes TEXT` into `VARCHAR(500)`. It found all of it: 5 changes, 3 breaking, and the removed enum value named in the note.

![Screenshot: the MySQL sample](/media/guides/migration-diff-narrator-2.jpg "The MySQL sample: the plots table recognized as renamed to allotments, the removed 'medium' enum value, a narrower DECIMAL and a new 500-character limit, all marked")

## How it decides

There is no model call. Both texts are parsed into a small description of tables, columns, keys and indexes, and a fixed rule set compares them, so the same pair always gets the same verdicts. A removed column and an added column count as a rename only when they share a type family and either have nearly the same name or sit in the same position with the same type. Tables pair up when at least two column names, and 60% of the smaller table, overlap. Type changes are judged by family. A wider integer or a longer `VARCHAR` is safe, a narrower one is breaking, and a change across families, such as text to integer, is breaking unless it is one of a few known promotions (integer to decimal is safe, a number to text is caution).

For TypeScript the rules think about the code that reads and builds the objects. On a sample `Gardener` interface, a new required `joinedOn: Date` was breaking, removing `'medium'` from a union type was breaking, and `displayName` to `name` was a rename. That rename's badge says caution while its note says "Renames are breaking for every reader of the old field name", so trust the note.

## What it did not catch

The garden enum is the big one. A Postgres `CREATE TYPE plot_size AS ENUM (...)` is read, but the column only says `plot_size` in both versions, so the tool sees the same type and reports nothing. Inline MySQL `ENUM(...)` lists and TypeScript unions are compared member by member. Postgres named enums are not. Diff those lines yourself.

It is also quiet about anything outside its subset. A `CHECK (rent_cents >= 0)` added to a column did not show up. Appending `ALTER TABLE plots ALTER COLUMN label SET NOT NULL` and an `ADD CONSTRAINT ... CHECK` to an otherwise identical schema gave "No structural changes detected", with no warning that anything was skipped. The [PostgreSQL ALTER TABLE docs](https://www.postgresql.org/docs/current/sql-altertable.html) say `SET NOT NULL` scans the whole table and fails if any row holds a NULL, so that one matters.

"Safe" means no data is lost. It does not mean the migration is quick. The same Postgres docs say changing a column's type normally rewrites the whole table and its indexes, so `INT` to `BIGINT` on a big table can still hold a lock for a long time. The reverse also happens. The `season` column was marked caution, with the note "rewriting a large table can lock it". On current Postgres the docs say a column added with a non-volatile default, such as `2027`, only stores the value in the table's metadata, which is fast even on large tables. Read the verdicts as a checklist of what to think about, not as a timing estimate.

Whether any row actually has a `'medium'` plot, or a note longer than 500 characters, is a question for a `SELECT` against a copy of production, run before the migration.
