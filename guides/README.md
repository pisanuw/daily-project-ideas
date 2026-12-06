# App guides

One file per app, `guides/<slug>.md`, shown on that app's page at `/apps/<slug>/` (build-studio.js, guides.js). Screenshots go in `web/media/guides/<slug>-<n>.jpg`.

The Markdown is a small subset; guides.js lists exactly what it reads. Start every guide with:

```
---
checked: YYYY-MM-DD
---
```

`checked` is the day the guide was last compared with the live app. Change it when you check again.

Rules for the text (AdSense readiness plan, pisan-labs/hintwise-workflow projects/adsense-readiness):
- Written from real use of the app, with real inputs. No invented users, quotes, numbers or stories about the owner.
- Every fact about a law, a tax rule or a platform policy links its primary source.
- 600 to 1,000 words (the smoke test fails under 600). Say what the app cannot do.
- Figures: `![short alt text](/media/guides/<slug>-<n>.jpg "a caption that explains")`, on a line of their own. The alt text and the caption must differ.
- The owner's voice (the write-like-pisan skill). The page adds the line "Written with Claude from hands-on use of the app, and reviewed by Yusuf Pisan."
