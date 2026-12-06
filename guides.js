// App guides (AdSense readiness plan, step 6; owner, 6 Dec 2026: "existing
// page", "write them all in a single pr"). Each guide is guides/<slug>.md and
// is shown on that app's page, /apps/<slug>/, under the app's own sections.
// Screenshots live in web/media/guides/<slug>-<n>.jpg.
//
// The build has no npm dependencies, so this reads a small, fixed subset of
// Markdown and nothing else:
//   a front-matter block between two "---" lines with "checked: YYYY-MM-DD"
//     (the day the guide was last checked against the live app);
//   "## Heading" and "### Heading";
//   paragraphs (lines joined until a blank line);
//   "- item" lists and "1. item" lists (one line per item);
//   ```fenced code``` blocks;
//   a line that is only ![alt text](/media/guides/<file>.jpg "caption"): a
//     figure, with short alt text and a caption that explains;
//   inline `code`, **bold**, and [text](https://... or /root-relative) links.
// Anything else is plain text, escaped. A guide's text is written in this
// repository and reviewed, so the subset only has to be predictable.

const fs = require('fs');
const path = require('path');

const esc = (s) => String(s == null ? '' : s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Width and height of a JPEG from its frame header, or null.
function jpegSize(file) {
  const b = fs.readFileSync(file);
  let i = 2;
  while (i + 9 < b.length && b[i] === 0xff) {
    const m = b[i + 1];
    if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) {
      return { h: b.readUInt16BE(i + 5), w: b.readUInt16BE(i + 7) };
    }
    i += 2 + b.readUInt16BE(i + 2);
  }
  return null;
}

function inline(text) {
  const codes = [];
  let s = String(text).replace(/`([^`]+)`/g, (_, c) => {
    codes.push(`<code>${esc(c)}</code>`);
    return `\u0000${codes.length - 1}\u0000`;
  });
  s = esc(s);
  s = s.replace(/\[([^\]]+)\]\(((?:https:\/\/|\/(?!\/))(?:[^()\s]|\([^()\s]*\))+)\)/g, (_, t, u) => `<a href="${u}">${t}</a>`);
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  return s.replace(/\u0000(\d+)\u0000/g, (_, n) => codes[Number(n)]);
}

// Markdown subset to HTML. `webDir` is where /media/... resolves on disk, for
// image sizes; `problems` collects anything the smoke test should fail on.
function renderGuide(md, { webDir, problems = [] } = {}) {
  let lines = String(md).replace(/\r\n/g, '\n').split('\n');
  const meta = {};
  if (lines[0] === '---') {
    const end = lines.indexOf('---', 1);
    if (end > 0) {
      for (const l of lines.slice(1, end)) {
        const m = l.match(/^([a-z]+):\s*(.*)$/);
        if (m) meta[m[1]] = m[2].trim();
      }
      lines = lines.slice(end + 1);
    }
  }
  const out = [];
  const images = [];
  let para = [];
  let list = null; // { tag, items }
  const flushPara = () => { if (para.length) { out.push(`<p>${inline(para.join(' '))}</p>`); para = []; } };
  const flushList = () => { if (list) { out.push(`<${list.tag}>${list.items.map((i) => `<li>${inline(i)}</li>`).join('')}</${list.tag}>`); list = null; } };
  const flush = () => { flushPara(); flushList(); };
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    if (/^```/.test(line)) {
      flush();
      const code = [];
      for (i += 1; i < lines.length && !/^```/.test(lines[i]); i += 1) code.push(lines[i]);
      out.push(`<pre><code>${esc(code.join('\n'))}</code></pre>`);
      continue;
    }
    if (!line.trim()) { flush(); continue; }
    let m;
    if ((m = line.match(/^(#{2,3})\s+(.*)$/))) {
      flush();
      // Inside the guide's own "Using <app>" h2: ## is h3, ### is h4.
      const tag = m[1].length === 2 ? 'h3' : 'h4';
      out.push(`<${tag}>${inline(m[2])}</${tag}>`);
    } else if ((m = line.match(/^!\[(.*)\]\((\/media\/guides\/[a-z0-9-]+\.jpg)(?:\s+"(.*)")?\)\s*$/))) {
      // ![short alt text](/media/guides/<file>.jpg "the caption, which explains")
      flush();
      const [, alt, src, caption = ''] = m;
      const file = webDir ? path.join(webDir, src) : '';
      const size = file && fs.existsSync(file) ? jpegSize(file) : null;
      if (webDir && !size) problems.push(`missing or unreadable image ${src}`);
      if (!alt.trim()) problems.push(`image without alt text ${src}`);
      if (!caption.trim()) problems.push(`image without a caption ${src}`);
      if (alt.trim() && alt.trim() === caption.trim()) problems.push(`alt text repeats the caption ${src}`);
      images.push(src);
      const dims = size ? ` width="${size.w}" height="${size.h}"` : '';
      out.push(`<figure class="guide-shot"><img src="${src}" alt="${esc(alt)}"${dims} loading="lazy" decoding="async"><figcaption>${inline(caption)}</figcaption></figure>`);
    } else if (/^!\[/.test(line)) {
      flush();
      problems.push(`a line starting with ![ is not a figure: ${line.slice(0, 60)}`);
      para.push(line.trim());
    } else if ((m = line.match(/^-\s+(.*)$/))) {
      flushPara();
      if (!list || list.tag !== 'ul') { flushList(); list = { tag: 'ul', items: [] }; }
      list.items.push(m[1]);
    } else if ((m = line.match(/^\d+\.\s+(.*)$/))) {
      flushPara();
      if (!list || list.tag !== 'ol') { flushList(); list = { tag: 'ol', items: [] }; }
      list.items.push(m[1]);
    } else {
      flushList();
      para.push(line.trim());
    }
  }
  flush();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(meta.checked || '')) problems.push('no "checked: YYYY-MM-DD" line');
  // Markdown that did not render (a broken link or figure, a stray ** or `).
  const text = out.join('\n').replace(/<pre><code>[\s\S]*?<\/code><\/pre>|<code>[\s\S]*?<\/code>/g, '').replace(/<[^>]+>/g, '');
  for (const leftover of ['](', '**', '`']) if (text.includes(leftover)) problems.push(`unrendered Markdown "${leftover}" in the text`);
  return { html: out.join('\n            '), meta, images, words: String(lines.join(' ')).replace(/!\[[^\]]*\]\([^)]*\)/g, '').split(/\s+/).filter(Boolean).length };
}

// Every guide in <root>/guides, keyed by app slug.
function loadGuides(root) {
  const dir = path.join(root, 'guides');
  const guides = new Map();
  if (!fs.existsSync(dir)) return guides;
  for (const f of fs.readdirSync(dir).sort()) {
    if (!f.endsWith('.md') || f === 'README.md') continue;
    guides.set(f.slice(0, -3), fs.readFileSync(path.join(dir, f), 'utf8'));
  }
  return guides;
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const longDate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
};

// The guide as a block for the app page's prose column.
function guideSection(md, { webDir, title }) {
  const problems = [];
  const g = renderGuide(md, { webDir, problems });
  const checked = g.meta.checked ? ` Checked against the live app on ${esc(longDate(g.meta.checked))}.` : '';
  return {
    problems,
    words: g.words,
    html: `<section class="guide" aria-labelledby="guide-title">
          <p class="eyebrow">Guide</p>
          <h2 id="guide-title" class="guide__title">Using ${esc(title)}</h2>
            ${g.html}
          <p class="guide__by">Written with Claude from hands-on use of the app, and reviewed by Yusuf Pisan.${checked}</p>
          </section>`,
  };
}

module.exports = { renderGuide, loadGuides, guideSection, jpegSize, inline };
