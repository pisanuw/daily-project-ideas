# python3 scripts/test_forum_search.py
"""Tests for scripts/forum_search.py against a fake server on 127.0.0.1.

They need no internet. Standard library only.
"""

import http.server
import io
import json
import os
import sys
import threading
import time
import unittest
import urllib.parse
from contextlib import redirect_stderr, redirect_stdout

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)


class Fake(http.server.BaseHTTPRequestHandler):
    routes = {}   # path -> list of (code, body) answered in turn, last one repeats
    seen = []

    def log_message(self, *args):
        pass

    def do_GET(self):
        url = urllib.parse.urlsplit(self.path)
        Fake.seen.append((url.path, dict(urllib.parse.parse_qsl(url.query)), self.headers.get("User-Agent")))
        answers = Fake.routes.get(url.path) or [(404, {"error": "no route"})]
        code, body = answers.pop(0) if len(answers) > 1 else answers[0]
        if callable(body):
            code, body = body(dict(urllib.parse.parse_qsl(url.query)))
        raw = json.dumps(body).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)


class ForumSearchTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), Fake)
        threading.Thread(target=cls.server.serve_forever, daemon=True).start()
        base = f"http://127.0.0.1:{cls.server.server_address[1]}"
        for name in ("ARCTIC", "PULLPUSH", "HN", "SE"):
            os.environ[f"FORUM_SEARCH_{name}"] = base
        os.environ["FORUM_SEARCH_PACE"] = "0"
        os.environ["FORUM_SEARCH_BACKOFF"] = "0,0"
        os.environ["FORUM_SEARCH_TIMEOUT"] = "5"
        global forum_search
        import forum_search  # noqa: E402  (reads the variables at import)

    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown()

    def setUp(self):
        Fake.routes = {}
        Fake.seen = []

    def run_cli(self, *argv):
        out, err = io.StringIO(), io.StringIO()
        with redirect_stdout(out), redirect_stderr(err):
            code = forum_search.main(list(argv))
        return code, out.getvalue(), err.getvalue()

    def json_lines(self, out):
        lines = [json.loads(line) for line in out.strip().splitlines()]
        return lines[:-1], lines[-1]["status"]

    def test_reddit_posts_filtered_here_by_whole_words(self):
        now = int(time.time())
        Fake.routes["/api/posts/search"] = [(200, {"data": [
            {"id": "a1", "created_utc": now - 10, "title": "Is there an app for scoring?", "selftext": "I wish",
             "author": "someone"},
            {"id": "a2", "created_utc": now - 20, "title": "Update from the publisher", "selftext": "happened"},
            {"id": "a3", "created_utc": now - 30, "title": "Apps for tracking", "selftext": ""},
        ]})]
        code, out, _ = self.run_cli("reddit", "--sub", "boardgames", "--query", "app", "--kind", "posts", "--json")
        self.assertEqual(code, 0)
        hits, status = self.json_lines(out)
        self.assertEqual([h["link"] for h in hits], ["https://www.reddit.com/r/boardgames/comments/a1/",
                                                     "https://www.reddit.com/r/boardgames/comments/a3/"])
        self.assertTrue(all(h["archive"] for h in hits))
        self.assertNotIn("someone", out)  # no author names
        self.assertEqual(status["reddit/r/boardgames/posts"]["via"], "arctic-shift")
        path, params, agent = Fake.seen[0]
        self.assertEqual(params["subreddit"], "boardgames")
        self.assertNotIn("query", params)  # the text search is done here
        self.assertEqual(agent, forum_search.USER_AGENT)

    def test_quoted_query_is_a_phrase(self):
        m = forum_search.matcher('"wish there was"')
        self.assertTrue(m("I really wish there was a tool"))
        self.assertFalse(m("there was a wish"))
        m = forum_search.matcher("wish tool")
        self.assertTrue(m("a TOOL I wish for"))
        self.assertFalse(m("wishful thinking about tools"))

    def test_reddit_comments_window_halves_on_archive_timeout(self):
        now = int(time.time())

        def answer(params):
            span = int(params["before"]) - int(params["after"])
            if span > 8 * 86400:
                return 422, {"data": None, "error": "Timeout. Maybe slow down a bit"}
            return 200, {"data": [{"id": "c" + params["after"], "link_id": "t3_p1", "subreddit": "boardgames",
                              "created_utc": int(params["after"]) + 1, "body": "I wish there was an app"}]}
        Fake.routes["/api/comments/search"] = [(None, answer)]
        code, out, _ = self.run_cli("reddit", "--sub", "boardgames", "--query", "wish", "--kind", "comments",
                                    "--days", "30", "--limit", "50", "--json")
        self.assertEqual(code, 0)
        hits, status = self.json_lines(out)
        self.assertGreaterEqual(len(hits), 4)  # 30 days split into windows of at most 8
        self.assertTrue(hits[0]["link"].startswith("https://www.reddit.com/r/boardgames/comments/p1/_/c"))
        self.assertEqual(status["reddit/r/boardgames/comments"]["via"], "arctic-shift")
        self.assertGreaterEqual(len(Fake.seen), 3)

    def test_reddit_falls_back_to_pullpush(self):
        now = int(time.time())
        Fake.routes["/api/posts/search"] = [(503, {"error": "down"})]
        Fake.routes["/reddit/search/submission/"] = [(200, {"data": [
            {"id": "z9", "created_utc": now - 5, "title": "Looking for an app", "selftext": "x"}]})]
        code, out, _ = self.run_cli("reddit", "--sub", "boardgames", "--query", "app", "--kind", "posts", "--json")
        self.assertEqual(code, 0)
        hits, status = self.json_lines(out)
        self.assertEqual(hits[0]["link"], "https://www.reddit.com/r/boardgames/comments/z9/")
        self.assertEqual(status["reddit/r/boardgames/posts"]["via"], "pullpush")
        self.assertIn("HTTP 503", status["reddit/r/boardgames/posts"]["arcticError"])

    def test_every_source_failing_exits_2(self):
        Fake.routes["/api/posts/search"] = [(429, {})]
        Fake.routes["/reddit/search/submission/"] = [(429, {})]
        code, out, _ = self.run_cli("reddit", "--sub", "boardgames", "--query", "app", "--kind", "posts", "--json")
        self.assertEqual(code, 2)
        _, status = self.json_lines(out)
        self.assertFalse(status["reddit/r/boardgames/posts"]["ok"])

    def test_retry_then_success(self):
        now = int(time.time())
        Fake.routes["/api/v1/search_by_date"] = [(429, {}), (200, {"hits": [
            {"objectID": "123", "created_at_i": now - 3, "title": "Show HN: a game", "story_text": "<p>Hi &amp; bye</p>",
             "author": "pg"}]})]
        code, out, _ = self.run_cli("hn", "--query", "game", "--kind", "posts", "--json")
        self.assertEqual(code, 0)
        hits, status = self.json_lines(out)
        self.assertEqual(hits[0]["link"], "https://news.ycombinator.com/item?id=123")
        self.assertEqual(hits[0]["text"], "Hi & bye")
        self.assertNotIn('"pg"', out)
        self.assertEqual(len(Fake.seen), 2)

    def test_stack_exchange_links(self):
        now = int(time.time())
        Fake.routes["/2.3/search/excerpts"] = [(200, {"items": [
            {"item_type": "question", "question_id": 7, "creation_date": now - 9, "title": "Q", "excerpt": "a &hellip;"},
            {"item_type": "answer", "question_id": 7, "answer_id": 8, "creation_date": now - 8, "title": "Q",
             "excerpt": "b"}]})]
        code, out, _ = self.run_cli("se", "--site", "boardgames", "--site", "stackoverflow", "--query", "app", "--json")
        hits, status = self.json_lines(out)
        links = sorted(h["link"] for h in hits)
        self.assertIn("https://boardgames.stackexchange.com/q/7", links)
        self.assertIn("https://stackoverflow.com/a/8", links)
        self.assertIn("a …", [h["text"] for h in hits])
        self.assertTrue(status["se/boardgames"]["ok"] and status["se/stackoverflow"]["ok"])

    def test_text_output_and_arguments(self):
        Fake.routes["/2.3/search/excerpts"] = [(200, {"items": []})]
        code, out, err = self.run_cli("se", "--site", "boardgames", "--query", "x")
        self.assertEqual(code, 0)
        self.assertIn("status:", err)
        with self.assertRaises(SystemExit):
            with redirect_stderr(io.StringIO()):
                forum_search.main(["reddit", "--query", "x"])  # no --sub


if __name__ == "__main__":
    unittest.main()
