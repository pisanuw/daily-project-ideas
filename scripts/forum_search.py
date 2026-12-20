#!/usr/bin/env python3
"""Search forums for what people say: Reddit (through public archives),
Hacker News and Stack Exchange. Standard library only.

Usage:
  python3 scripts/forum_search.py reddit --sub boardgames --sub tabletopgamedesign \
      --query "wish there was" [--days 30] [--limit 20] [--kind posts|comments|both] [--json]
  python3 scripts/forum_search.py hn --query "board game app" [--days 30] [--kind posts|comments|both]
  python3 scripts/forum_search.py se --site boardgames --query "app" [--days 90]

Each hit prints its source, date (UTC), title, link and the first 600 characters
of its text. No author names are printed or kept (roles/finder/ROUTINE.md: no
handle-bearing URLs or names in what the Finder writes). With --json the hits are
one JSON object per line, and the last line is a status object per source.

Reddit (owner, 20 Dec 2026): Reddit's own API needs keys the owner cannot get, and
reddit.com refuses this environment. The script reads Arctic Shift
(arctic-shift.photon-reddit.com), and PullPush (api.pullpush.io) as a fallback.
Both are unofficial archives that could disappear or lag; every Reddit hit is
labelled "archive" and counts as a lead, not as the evidence that settles an idea
(ROUTINE.md, Reddit through the archives).

How Reddit is searched:
  * comments: the archive's own full-text search on the comment body, in date
    windows that halve when the archive answers "Timeout" (down to one day);
  * posts: the archive's full-text post search times out, so the script lists the
    subreddit's posts in the window (newest first, 100 at a time, up to
    --scan posts) and keeps those whose title or text contains every word of the
    query as whole words (case-insensitive; a plural "s" or "es" also counts), or
    the exact phrase when the query is in quotes.

Requests are paced (at least 1.5 s apart per host) and retried on 429, 5xx,
"Timeout" and network errors, waiting 2, 4 and 8 s. A generic user agent is sent;
never put a name or an email address in it.

Exit status: 0 when at least one source answered (with or without hits), 2 when
every source asked for failed, 1 on bad arguments.
"""

import argparse
import datetime as dt
import gzip
import html
import json
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

USER_AGENT = "forum-search/1.0 (research script)"
ARCTIC = os.environ.get("FORUM_SEARCH_ARCTIC", "https://arctic-shift.photon-reddit.com")
PULLPUSH = os.environ.get("FORUM_SEARCH_PULLPUSH", "https://api.pullpush.io")
HN = os.environ.get("FORUM_SEARCH_HN", "https://hn.algolia.com")
SE = os.environ.get("FORUM_SEARCH_SE", "https://api.stackexchange.com")
PACE = float(os.environ.get("FORUM_SEARCH_PACE", "1.5"))
BACKOFF = [float(x) for x in os.environ.get("FORUM_SEARCH_BACKOFF", "2,4,8").split(",") if x]
TIMEOUT = float(os.environ.get("FORUM_SEARCH_TIMEOUT", "40"))
SNIPPET = 600

_last_call = {}


class SourceError(Exception):
    pass


class ArchiveTimeout(SourceError):
    """The archive answered that the query took too long."""


def _pace(host):
    wait = PACE - (time.monotonic() - _last_call.get(host, -1e9))
    if wait > 0:
        time.sleep(wait)
    _last_call[host] = time.monotonic()


def get_json(url):
    """GET a URL and return parsed JSON, with pacing and retries."""
    host = urllib.parse.urlsplit(url).netloc
    last = None
    for attempt in range(len(BACKOFF) + 1):
        _pace(host)
        req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT, "Accept-Encoding": "gzip"})
        try:
            with urllib.request.urlopen(req, timeout=TIMEOUT) as resp:
                raw = resp.read()
                if resp.headers.get("Content-Encoding") == "gzip":
                    raw = gzip.decompress(raw)
                body = json.loads(raw.decode("utf-8"))
        except urllib.error.HTTPError as err:
            raw = err.read()
            try:
                if err.headers.get("Content-Encoding") == "gzip":
                    raw = gzip.decompress(raw)
                body = json.loads(raw.decode("utf-8"))
            except Exception:
                body = None
            msg = (body or {}).get("error") if isinstance(body, dict) else None
            if msg and "timeout" in str(msg).lower():
                last = ArchiveTimeout(f"{host}: {msg}")
            elif err.code == 429 or err.code >= 500:
                last = SourceError(f"{host}: HTTP {err.code}")
            else:
                raise SourceError(f"{host}: HTTP {err.code} {msg or ''}".strip())
        except (urllib.error.URLError, TimeoutError, OSError, ValueError) as err:
            last = SourceError(f"{host}: {err.__class__.__name__}: {err}")
        else:
            if isinstance(body, dict) and body.get("error") and "timeout" in str(body["error"]).lower():
                last = ArchiveTimeout(f"{host}: {body['error']}")
            else:
                return body
        if attempt < len(BACKOFF):
            time.sleep(BACKOFF[attempt])
    raise last


def clean(text):
    text = re.sub(r"\s+", " ", html.unescape(text or "")).strip()
    return text[:SNIPPET] + ("…" if len(text) > SNIPPET else "")


def iso(ts):
    return dt.datetime.fromtimestamp(int(ts), dt.timezone.utc).strftime("%Y-%m-%d")


def matcher(query):
    q = query.strip()
    if len(q) >= 2 and q[0] == q[-1] == '"':
        phrase = q[1:-1].lower()
        return lambda text: phrase in text.lower()
    words = [re.compile(r"\b" + re.escape(w.lower()) + r"(s|es)?\b") for w in q.split() if w]
    return lambda text: all(w.search(text.lower()) for w in words)


def hit(source, ts, title, link, text, archive=False):
    return {"source": source, "date": iso(ts), "ts": int(ts), "title": clean(title)[:200],
            "link": link, "text": clean(text), "archive": archive}


# ---------- Reddit ----------

def _reddit_post_link(sub, pid):
    return f"https://www.reddit.com/r/{sub}/comments/{pid}/"


def _reddit_comment_link(item):
    if item.get("permalink"):
        return "https://www.reddit.com" + item["permalink"]
    post = str(item.get("link_id", "")).split("_")[-1]
    return f"https://www.reddit.com/r/{item.get('subreddit')}/comments/{post}/_/{item.get('id')}/"


def arctic_comments(sub, query, after, before, limit):
    """Full-text comment search; halves the window on a timeout."""
    out = []
    windows = [(after, before)]
    while windows and len(out) < limit:
        a, b = windows.pop(0)
        params = {"subreddit": sub, "body": query, "after": int(a), "before": int(b),
                  "limit": min(100, limit), "sort": "desc"}
        try:
            body = get_json(f"{ARCTIC}/api/comments/search?" + urllib.parse.urlencode(params))
        except ArchiveTimeout:
            if b - a <= 86400:
                raise
            mid = a + (b - a) // 2
            windows[:0] = [(mid, b), (a, mid)]
            continue
        for item in body.get("data") or []:
            ts = item.get("created_utc") or 0
            out.append(hit("reddit/r/" + sub, ts, "comment", _reddit_comment_link(item),
                           item.get("body", ""), archive=True))
    return out[:limit]


def arctic_posts(sub, query, after, before, limit, scan):
    """List posts newest first and filter them here (the archive's text search times out)."""
    match = matcher(query)
    out, seen, cursor = [], 0, int(before)
    while seen < scan and len(out) < limit:
        params = {"subreddit": sub, "after": int(after), "before": cursor, "limit": 100, "sort": "desc"}
        body = get_json(f"{ARCTIC}/api/posts/search?" + urllib.parse.urlencode(params))
        items = body.get("data") or []
        if not items:
            break
        for item in items:
            seen += 1
            text = f"{item.get('title', '')}\n{item.get('selftext', '')}"
            if match(text):
                out.append(hit("reddit/r/" + sub, item.get("created_utc") or 0, item.get("title", ""),
                               _reddit_post_link(sub, item.get("id")), item.get("selftext", ""), archive=True))
        cursor = min(int(i.get("created_utc") or cursor) for i in items)
        if len(items) < 100:
            break
    return out[:limit]


def pullpush(sub, query, after, before, limit, kind):
    path = "comment" if kind == "comments" else "submission"
    params = {"subreddit": sub, "q": query, "after": int(after), "before": int(before), "size": min(100, limit)}
    body = get_json(f"{PULLPUSH}/reddit/search/{path}/?" + urllib.parse.urlencode(params))
    out = []
    for item in body.get("data") or []:
        ts = item.get("created_utc") or 0
        if kind == "comments":
            out.append(hit("reddit/r/" + sub, ts, "comment", _reddit_comment_link(item), item.get("body", ""), True))
        else:
            out.append(hit("reddit/r/" + sub, ts, item.get("title", ""), _reddit_post_link(sub, item.get("id")),
                           item.get("selftext", ""), True))
    return out[:limit]


def search_reddit(args, after, before, status):
    hits = []
    kinds = ["posts", "comments"] if args.kind == "both" else [args.kind]
    for sub in args.sub:
        for kind in kinds:
            key = f"reddit/r/{sub}/{kind}"
            try:
                if kind == "comments":
                    got = arctic_comments(sub, args.query, after, before, args.limit)
                else:
                    got = arctic_posts(sub, args.query, after, before, args.limit, args.scan)
                status[key] = {"ok": True, "via": "arctic-shift", "hits": len(got)}
            except SourceError as first:
                try:
                    got = pullpush(sub, args.query, after, before, args.limit, kind)
                    status[key] = {"ok": True, "via": "pullpush", "hits": len(got), "arcticError": str(first)}
                except SourceError as second:
                    got = []
                    status[key] = {"ok": False, "arcticError": str(first), "pullpushError": str(second)}
            hits += got
    return hits


# ---------- Hacker News ----------

def search_hn(args, after, before, status):
    kinds = ["posts", "comments"] if args.kind == "both" else [args.kind]
    hits = []
    for kind in kinds:
        tag = "comment" if kind == "comments" else "story"
        params = {"query": args.query, "tags": tag, "hitsPerPage": min(100, args.limit),
                  "numericFilters": f"created_at_i>{int(after)},created_at_i<{int(before)}"}
        key = f"hn/{kind}"
        try:
            body = get_json(f"{HN}/api/v1/search_by_date?" + urllib.parse.urlencode(params))
        except SourceError as err:
            status[key] = {"ok": False, "error": str(err)}
            continue
        got = []
        for item in body.get("hits") or []:
            oid = item.get("objectID")
            link = f"https://news.ycombinator.com/item?id={oid}"
            if tag == "comment":
                got.append(hit("hn", item.get("created_at_i") or 0, item.get("story_title") or "comment", link,
                               re.sub(r"<[^>]+>", " ", item.get("comment_text") or "")))
            else:
                got.append(hit("hn", item.get("created_at_i") or 0, item.get("title", ""), link,
                               re.sub(r"<[^>]+>", " ", item.get("story_text") or "") or (item.get("url") or "")))
        status[key] = {"ok": True, "hits": len(got)}
        hits += got
    return hits


# ---------- Stack Exchange ----------

_SE_COM = {"stackoverflow", "serverfault", "superuser", "askubuntu", "stackapps"}


def se_host(site):
    """The web host for an API site name: 'boardgames' -> boardgames.stackexchange.com."""
    if "." in site:
        return site
    if site in _SE_COM:
        return f"{site}.com"
    if site == "mathoverflow":
        return "mathoverflow.net"
    return f"{site}.stackexchange.com"


def search_se(args, after, before, status):
    hits = []
    for site in args.site:
        params = {"order": "desc", "sort": "creation", "q": args.query, "site": site,
                  "fromdate": int(after), "todate": int(before), "pagesize": min(100, args.limit)}
        key = f"se/{site}"
        try:
            body = get_json(f"{SE}/2.3/search/excerpts?" + urllib.parse.urlencode(params))
        except SourceError as err:
            status[key] = {"ok": False, "error": str(err)}
            continue
        got = []
        for item in body.get("items") or []:
            base = se_host(site)
            if item.get("item_type") == "answer" and item.get("answer_id"):
                link = f"https://{base}/a/{item['answer_id']}"
            else:
                link = f"https://{base}/q/{item.get('question_id')}"
            got.append(hit("se/" + site, item.get("creation_date") or 0, item.get("title", ""), link,
                           re.sub(r"<[^>]+>", " ", item.get("excerpt") or item.get("body") or "")))
        status[key] = {"ok": True, "hits": len(got)}
        hits += got
    return hits


def main(argv=None):
    p = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    p.add_argument("source", choices=["reddit", "hn", "se"])
    p.add_argument("--query", "-q", required=True)
    p.add_argument("--sub", action="append", default=[], help="subreddit (reddit; repeatable)")
    p.add_argument("--site", action="append", default=[], help="Stack Exchange site, e.g. boardgames (se; repeatable)")
    p.add_argument("--days", type=int, default=30)
    p.add_argument("--limit", type=int, default=20)
    p.add_argument("--scan", type=int, default=500, help="posts to scan per subreddit (reddit posts)")
    p.add_argument("--kind", choices=["posts", "comments", "both"], default="both")
    p.add_argument("--json", action="store_true")
    args = p.parse_args(argv)
    if args.source == "reddit" and not args.sub:
        p.error("reddit needs at least one --sub")
    if args.source == "se" and not args.site:
        p.error("se needs at least one --site")
    if args.days < 1 or args.limit < 1:
        p.error("--days and --limit must be at least 1")

    before = int(time.time())
    after = before - args.days * 86400
    status = {}
    hits = {"reddit": search_reddit, "hn": search_hn, "se": search_se}[args.source](args, after, before, status)
    hits.sort(key=lambda h: h["ts"], reverse=True)

    if args.json:
        for h in hits:
            print(json.dumps(h, ensure_ascii=False))
        print(json.dumps({"status": status}, ensure_ascii=False))
    else:
        for h in hits:
            label = h["source"] + (" (archive)" if h["archive"] else "")
            print(f"[{label}] {h['date']}  {h['title']}\n  {h['link']}\n  {h['text']}\n")
        print("status: " + json.dumps(status, ensure_ascii=False), file=sys.stderr)
    return 0 if any(s.get("ok") for s in status.values()) else 2


if __name__ == "__main__":
    sys.exit(main())
