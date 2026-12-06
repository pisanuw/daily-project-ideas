---
checked: 2026-12-06
---

## What the rule asks for

The Department of Justice's [ADA Title II web rule](https://www.ada.gov/resources/2024-03-08-web-rule/) covers public universities and community colleges, and its technical standard is WCAG 2.1 Level AA. PDF files are in scope. A PDF posted before your compliance date is excepted only if nobody is using it now to apply for, access or take part in a program, and problem sets in a course that is running are in use. The fact sheet's own example also says a document updated after that date loses the exception. The dates were moved by an [interim rule of April 20, 2026](https://www.federalregister.gov/documents/2026/04/20/2026-07663/extension-of-compliance-dates-for-nondiscrimination-on-the-basis-of-disability-accessibility-of-web), to April 26, 2027 for governments with 50,000 people or more and April 26, 2028 for smaller ones. So the problem sets your students use after your date have to meet WCAG 2.1 AA, old ones included.

For LaTeX, the route to an accessible PDF is tagging. The LaTeX Project's [usage instructions](https://latex3.github.io/tagging-project/documentation/usage-instructions) put a `\DocumentMetadata` line before `\documentclass` with the language, `pdfstandard=ua-2` and `tagging=on`, prefer LuaLaTeX for new documents, and strongly recommend a current LaTeX release, since `tagging=on` did not exist in older ones. The catch is the packages. On December 6, 2026 the LaTeX Project's list marked 585 of its 2,273 packages and classes as incompatible or unsupported. Tagging Doctor tells you which of yours are among them.

## A sample course zip

Say you teach STAT 210 (a made-up course) and zip a folder with two documents, `ps3.tex` (an `article` problem set) and `quiz2.tex` (written with the `exam` class), a shared `course.sty` and one PNG figure. Dropped on the page, the zip showed "This zip holds 2 documents", with **Scan all** and one button per document. **Scan all** gave one row each, and both rows said "2 blockers found": `ps3.tex` with 8 warnings, `quiz2.tex` with 3.

![Screenshot: the scan of ps3.tex](/media/guides/tagging-doctor-1.jpg "The scan of ps3.tex: 2 blockers, 8 warnings, the figure count, and the caption and wrapfig blockers with their file, line and the LaTeX Project's comment")

For `ps3.tex` the blockers were `caption` (line 6) and `wrapfig`, which the problem set never loads itself. The scan followed `\usepackage{course}` into `course.sty` and found `\RequirePackage{wrapfig}` on line 5. So one shared style file blocks every document in the course. The eight warnings were `inputenc` and `fontenc` (not needed with LuaLaTeX), four packages that work only in part (`amsmath`, `amssymb`, `tikz`, `hyperref`), no `\DocumentMetadata`, and no document language. The figures line read "1 image (1 without alt text), 1 TikZ picture (1 without alt text)."

`quiz2.tex` had `wrapfig` too, and the `exam` class itself, which the LaTeX Project's [tagging status list](https://latex3.github.io/tagging-project/tagging-status/) marks currently-incompatible. That list uses currently-incompatible for something it expects to be updated eventually, and no-support for something it does not expect ever to work. A one-slide Beamer file came back as no-support, with the advice to keep the slides untagged and offer a text version, or move them by hand to `ltx-talk`, the class the list recommends. "Beamer migration is not covered by this version."

Each result names its data ("Package data as of 2026-11-19") and the list's commit. The list changes as packages are fixed, so a blocker this term may be fine next term.

## Fixing a copy

**Suggest fixes** works on a copy, and your own files are never changed. The problem set got three cards.

![Screenshot: the Add \DocumentMetadata card](/media/guides/tagging-doctor-2.jpg "The Add \DocumentMetadata card: what changes, why, the language field set to en-US, and the line before and after")

1. **Add \DocumentMetadata**, accepted by default, with `en-US` because the document set no language. Change it in the field if you need to.
2. **Remove inputenc and fontenc**, accepted by default, because the copy is meant for LuaLaTeX.
3. **Load unicode-math**, skipped by default. The card warns that it can change how some symbols look.

Under them, "Needs your attention (6)" listed what the patch cannot fix, such as `caption` and `wrapfig` with "No tested replacement".

**Alt text for figures** lists each figure with its caption and the text around it. A description typed by hand for the histogram, then **Approve**, went into the copy. The same for the TikZ tree diagram got "approved; copy the text and place it yourself", because the patch does not change TikZ pictures. The usage instructions say the same `alt` key works on `tikzpicture`, so that one is a quick edit. **Download patched zip** said "Downloaded the copy with 2 fixes and 1 alt text", and the zip held a `tagging-doctor.diff` with exactly three changes: the new first line, two removed lines, and `alt={...}` added to the `\includegraphics`.

**Draft** asks a language model for a first description, using your own Anthropic key (kept in your browser) or, once you sign in, HintWise's key within a daily allowance. A draft sends the image, its caption and the nearby text, and only when you press the button. Check every draft. A model can describe a bar chart and still miss the point you wanted the chart to make.

## What it leaves to you

The scan is a lookup, not a compile. "No known blockers" means none of your packages is listed as a problem. The tagged PDF can still fail.

Signed in, **Compile and check** compiles the project with LuaLaTeX on HintWise's server and checks the PDF against PDF/UA-2 with veraPDF, and **Compile patched and compare** shows each failed clause side by side, fixed, unchanged or new. The files are deleted within 30 minutes, a person gets five checks an hour, and each stops after two minutes. HintWise's own 22-page test document, patched with the default fixes, went from 4,785 failed checks in 9 rules to 181 in one, according to the app's notes, all from TikZ pictures and the partly supported `titlesec`. Even a pass has limits. The [veraPDF docs](https://docs.verapdf.org/validation/) say that for PDF/UA only machine-verifiable checks are performed, so no checker can say whether an alt text is any good.

A few more gaps. The usage instructions say data tables need their header rows marked (`\tagpdfsetup{table/header-rows=...}`) or every cell is a data cell, and the scan does not check tables. Equations are tagged as MathML, but how `f'` is spoken is not checked. Files named like student records (`grades`, `roster`, `students`) are skipped and never read, so a course zip with a `grades/` folder of handouts will look smaller than it is. Rename the folder and drop it again.
