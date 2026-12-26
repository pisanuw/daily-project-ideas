# python3 scripts/test_build_index.py
"""Tests for scripts/build_index.py: schemaVersion 4 concept cards are indexed
beside the older ideas. Standard library only; never writes ideas/index.jsonl.
"""

import json
import os
import sys
import tempfile
import unittest
from pathlib import Path

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import build_index  # noqa: E402

CARD = {
    "n": 1,
    "name": "Pendulum Relay",
    "slug": "pendulum-relay",
    "pitch": "Line up five pendulums so the last one swings when the bell rings.",
    "firstThirtySeconds": "Five pendulums hang still; I drag the first one and let go.",
    "demand": "unproven",
}


class BuildIndexTest(unittest.TestCase):
    def test_a_concept_card_is_indexed_by_name_and_pitch(self):
        e = build_index.entry("2027-01-04", CARD)
        self.assertEqual(e["title"], "Pendulum Relay")
        self.assertEqual(e["slug"], "pendulum-relay")
        self.assertEqual(e["problemStatement"], CARD["pitch"] + " " + CARD["firstThirtySeconds"])
        self.assertEqual(e["category"], "")
        self.assertEqual(e["complexity"], "")

    def test_a_card_without_a_slug_gets_one_from_its_name(self):
        e = build_index.entry("2027-01-04", dict(CARD, slug=None))
        self.assertEqual(e["slug"], "pendulum-relay")

    def test_older_ideas_index_as_before(self):
        e = build_index.entry("2026-12-01", {
            "n": 2, "title": "Old Idea", "slug": "old", "category": "Micro-SaaS",
            "complexity": "Multi-week", "targetCustomer": "Shops",
            "problemStatement": "A problem.", "summary": "Not used."})
        self.assertEqual((e["title"], e["problemStatement"]), ("Old Idea", "A problem."))
        e = build_index.entry("2026-06-01", {"n": 1, "title": "Older",
                                             "description": "One. Two. Three."})
        self.assertEqual(e["problemStatement"], "One. Two.")

    def test_a_v4_file_reads_like_any_other(self):
        with tempfile.TemporaryDirectory() as d:
            path = Path(d) / "2027-01-04.json"
            path.write_text(json.dumps({"date": "2027-01-04", "schemaVersion": 4,
                                        "complete": True, "ideas": [CARD]}))
            ideas = build_index.from_json(path)
        self.assertEqual([i["name"] for i in ideas], ["Pendulum Relay"])


if __name__ == "__main__":
    unittest.main()
