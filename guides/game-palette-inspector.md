---
checked: 2026-12-06
---

## A sample HUD palette, from first look to fixes

Say you are making a dungeon game whose HUD sits on a dark slate background. The palette has six colors: the background `#1e2230`, a health red `#c8423b`, a poison green `#4e9a3f`, a mana blue `#3a6ea5`, a gold `#d9a441` for coins, and an off-white `#e8e4d8` for text. You can type them into the Bench, or put them straight into the address, which is also how the share link works:

```
https://game-palette-inspector.hintwise.org/#p=1e2230.c8423b.4e9a3f.3a6ea5.d9a441.e8e4d8&bg=0&t=4.5
```

`bg=0` marks the first color as the background and `t=4.5` sets the contrast target. The Vision lab shows the palette through eight kinds of color vision, one row each.

![Screenshot: the six-color sample HUD palette in the Vision lab](/media/guides/game-palette-inspector-1.jpg "The six-color sample HUD palette in the Vision lab, from typical vision down to achromatopsia")

Against the background, at 4.5 to 1, the text passes at 12.45, gold at 7.04 and green just scrapes through at 4.54. Red reads 3.24 and blue 2.98, so both fail. The Confusion report flags 2 critical pairs and 2 warnings. Red and blue become nearly identical under achromatopsia, with the perceptual distance dropping from 0.26 to 0.02, and red and green become nearly identical under deuteranopia (0.27 to 0.04). Green and gold get hard to tell apart under protanopia, and green and blue under tritanopia.

The Fix studio offers nothing yet. For both red and blue it says no lightness of that hue reaches 4.5 to 1 without a new clash, because the nearest one becomes nearly identical to the green under achromatopsia, and it suggests changing the hue or adjusting the other color first.

## Following the advice

So adjust the other color. Change the green to a lighter `#7bc96f` and the report changes on the spot. The red and green deuteranopia pair is gone. A new critical pair appears, green and gold under achromatopsia (0.14 to 0.03), and the Fix studio now offers two replacements: red nudged lighter to `#e55c53` at 4.51 to 1, and blue nudged lighter to `#588cc5` at 4.50 to 1.

![Screenshot: the palette after the green is changed](/media/guides/game-palette-inspector-2.jpg "After the green is changed: two critical pairs, and the Fix studio offering lighter red and blue")

Press **Apply all 2 fixes** and only the red changes. The button re-checks each fix against the palette as already edited, and the lighter blue would now be nearly identical to the new red under achromatopsia, so blue drops back to "no safe fix". The label promised two fixes and you get one. The end state is one critical pair (green and gold, achromatopsia), blue still at 2.98, and red at 4.51. That is a fair answer. Some pairs cannot be rescued by lightness alone, and the Confusion report says what to do then: give the pair a second channel, such as a shape, icon, outline or lightness step. That lines up with WCAG's [Use of Color](https://www.w3.org/TR/WCAG22/#use-of-color), which says color should not be the only visual means of conveying information or distinguishing a visual element.

## Where the numbers come from

Contrast uses the WCAG [contrast ratio](https://www.w3.org/TR/WCAG22/#dfn-contrast-ratio), (L1 + 0.05) / (L2 + 0.05) on the relative luminance of the lighter and darker color, which runs from 1 to 21. The three targets in the menu match WCAG thresholds. 4.5 to 1 is [Contrast (Minimum)](https://www.w3.org/TR/WCAG22/#contrast-minimum) for normal text, and that criterion allows 3 to 1 for large text. 3 to 1 is also the figure in [Non-text Contrast](https://www.w3.org/TR/WCAG22/#non-text-contrast) for user interface components and the parts of graphics needed to understand the content, which is the one to think about for health bars and icons. 7 to 1 is [Contrast (Enhanced)](https://www.w3.org/TR/WCAG22/#contrast-enhanced), the AAA level. WCAG is written for web content, so in a game these are borrowed yardsticks, but they are good ones.

The red, green and blue rows of the Vision lab use the Machado, Oliveira and Fernandes (2009) matrices, applied in linear sRGB, at a moderate strength for the "-anomaly" types and full strength for the "-anopia" types. The two achromat rows blend toward gray, halfway for achromatomaly and all the way for achromatopsia. Distance is measured in OKLab, where black to white is 1.00. Under 0.10 counts as confusable and under 0.04 as near identical. A pair that is already under 0.10 with typical vision is left out of the Confusion report, since it is a problem for everyone and the contrast table already shows it. A suggested fix keeps the hue, searches lightness for the smallest change that reaches the target, and is only offered if it pushes no other pair into a worse band under typical vision or any of the eight types, and drops no passing contrast pair below the target.

## Screenshots, sharing, and what to watch for

You can also drop a game screenshot. The app shrinks it, picks its 8 dominant colors, and runs the whole frame through each vision type in the Vision lab. A 640 by 360 mock HUD with 7 flat colors produced 8 swatches, and the eighth, `#733235`, was not in the picture. It is an in-between shade from the edges of the red shapes, created when the image is shrunk for sampling, and it caused a critical pair of its own (with the dark gray bar track, under achromatopsia). When a screenshot has few colors, remove swatches you do not recognize before you read the report.

A few more things to keep in mind:

- The palette holds up to 12 colors, and only one can be the background. A HUD element that sits over grass or sky needs its pair checked in the contrast table, not only against the background.
- Swatches are flat colors. Lighting, gradients, outlines and post-processing in the real game can help or hurt.
- Copy share link, Print / PDF and Export PNG report all work from the current palette, so finish your edits before you export.
