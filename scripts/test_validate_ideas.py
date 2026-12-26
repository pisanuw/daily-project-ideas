# python3 scripts/test_validate_ideas.py
"""Tests for scripts/validate_ideas.py: every schemaVersion 4 rule, and that
the schemaVersion 3 files in ideas/ still pass.

The v4 cases build a small concept-card file in a temporary directory, so they
never touch ideas/. Standard library only.
"""

import contextlib
import copy
import glob
import io
import json
import os
import sys
import tempfile
import unittest

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
import validate_ideas  # noqa: E402

CARD = {
    "n": 1,
    "name": "Pendulum Relay",
    "slug": "pendulum-relay",
    "topic": "Graphics & Simulation",
    "pitch": "Line up five pendulums so the last one swings exactly when the bell rings.",
    "firstThirtySeconds": "Five pendulums hang still. I drag the first one's length, "
                          "let go, and watch the swing pass down the row a beat too late.",
    "surprise": "The longest pendulum is not the slowest one to hand on the swing.",
    "engine": "new",
    "ownerLine": "Likes physics toys that settle a bet.",
    "passedOnBy": "A physics teacher sends it to a class: 'beat my time'.",
    "dayOneSlice": "Three levels, a timer, and a share link.",
    "nearest": {
        "name": "A pendulum wave simulator",
        "url": "https://example.org/pendulum-wave",
        "difference": "It shows a fixed pattern, while here you tune the lengths to hit a target.",
    },
    "demand": "unproven",
}


def concept_file(*cards):
    return {"date": "2027-01-04", "schemaVersion": 4, "complete": True,
            "ideas": [copy.deepcopy(c) for c in (cards or (CARD,))]}


def run(data):
    """Validates `data` written to a temporary file; returns (code, output)."""
    with tempfile.TemporaryDirectory() as d:
        path = os.path.join(d, "2027-01-04.json")
        with open(path, "w", encoding="utf-8") as fh:
            json.dump(data, fh)
        out = io.StringIO()
        with contextlib.redirect_stdout(out):
            code = validate_ideas.main(path)
    return code, out.getvalue()


def card(**changes):
    c = copy.deepcopy(CARD)
    for k, v in changes.items():
        if v is None:
            c.pop(k, None)
        else:
            c[k] = v
    return c


class ConceptCardTest(unittest.TestCase):
    def assertFails(self, data, text):
        code, out = run(data)
        self.assertEqual(code, 1, out)
        self.assertIn(text, out)

    def test_a_good_card_passes(self):
        self.assertEqual(run(concept_file()), (0, "OK\n"))

    def test_one_card_is_enough(self):
        # v3 wants at least 3 ideas a day; a v4 slate may be any size from 1.
        code, out = run(concept_file(CARD))
        self.assertEqual(code, 0, out)

    def test_no_scores_small_business_or_build_plan_needed(self):
        data = concept_file()
        idea = data["ideas"][0]
        for field in ("scores", "buildPlan", "category", "smallBusiness", "public",
                      "problemEvidence", "confidence", "shape"):
            self.assertNotIn(field, idea)
        self.assertEqual(run(data)[0], 0)

    def test_every_card_field_is_required(self):
        for field in validate_ideas.CONCEPT_TEXT + ["slug"]:
            with self.subTest(field=field):
                self.assertFails(concept_file(card(**{field: None})),
                                 f"missing or empty {field}")
                self.assertFails(concept_file(card(**{field: "  "})),
                                 f"missing or empty {field}")

    def test_name_at_most_four_words(self):
        self.assertEqual(run(concept_file(card(name="One Two Three Four")))[0], 0)
        self.assertFails(concept_file(card(name="One Two Three Four Five")),
                         "name has 5 words, at most 4")

    def test_pitch_at_most_twenty_words(self):
        twenty = " ".join(["word"] * 19) + " end."
        self.assertEqual(run(concept_file(card(pitch=twenty)))[0], 0)
        self.assertFails(concept_file(card(pitch="more " + twenty)),
                         "pitch has 21 words, at most 20")

    def test_pitch_is_one_sentence(self):
        self.assertFails(concept_file(card(pitch="Two games lose. Mix them and win.")),
                         "pitch must be one sentence")
        # Abbreviations and decimals do not end a sentence.
        ok = "Race e.g. Dr. Smith's 1.5 second record, and beat it."
        self.assertEqual(run(concept_file(card(pitch=ok)))[0], 0)

    def test_a_second_sentence_in_lower_case_still_counts(self):
        self.assertFails(concept_file(card(pitch="Bet on it. then watch it run.")),
                         "pitch must be one sentence")
        nearest = dict(CARD["nearest"], difference="It is fixed. here you tune it.")
        self.assertFails(concept_file(card(nearest=nearest)),
                         "nearest.difference must be one sentence")

    def test_sentence_count(self):
        count = validate_ideas.sentence_count
        self.assertEqual(count("Bet on it. then watch it run."), 2)
        self.assertEqual(count("Talk to Dr. Turing. Then bet on the answer."), 2)
        self.assertEqual(count("Fig. 2 shows it."), 1)
        self.assertEqual(count("Race sorts, e.g. bubble sort, against a clock."), 1)
        self.assertEqual(count("Acme Inc. makes it, approx. twice a day."), 1)
        self.assertEqual(count("J. Smith wrote it."), 1)
        # A capital letter before a period reads as an initial (a known limit).
        self.assertEqual(count("Choose plan A. Then watch."), 1)
        self.assertEqual(count("Wait, really? Yes."), 2)

    def test_nearest_needs_name_url_and_difference(self):
        self.assertFails(concept_file(card(nearest=None)), "missing nearest")
        self.assertFails(concept_file(card(nearest="https://example.org")),
                         "missing nearest")
        for field in validate_ideas.NEAREST_TEXT:
            with self.subTest(field=field):
                nearest = dict(CARD["nearest"])
                del nearest[field]
                self.assertFails(concept_file(card(nearest=nearest)),
                                 f"nearest.{field} is missing or empty")

    def test_nearest_url_is_http(self):
        nearest = dict(CARD["nearest"], url="example.org/pendulum")
        self.assertFails(concept_file(card(nearest=nearest)),
                         "nearest.url must be an http(s) URL")

    def test_nearest_difference_is_one_sentence(self):
        nearest = dict(CARD["nearest"], difference="It is fixed. Here you tune it.")
        self.assertFails(concept_file(card(nearest=nearest)),
                         "nearest.difference must be one sentence")

    def test_demand_is_one_of_three_labels(self):
        for label in ("asked for", "neighbors are popular", "unproven"):
            with self.subTest(label=label):
                self.assertEqual(run(concept_file(card(demand=label)))[0], 0)
        for bad in (None, "", "popular", "Unproven", ["unproven"]):
            with self.subTest(bad=bad):
                self.assertFails(concept_file(card(demand=bad)), "demand must be exactly one of")

    def test_name_or_pitch_for_a_host_product_fails(self):
        for host in ("Xero", "Square", "Shopify", "HighLevel", "Boulevard", "Workiz",
                     "Softr", "Calendly", "Printify", "QuickBooks"):
            with self.subTest(host=host, field="name"):
                self.assertFails(concept_file(card(name=f"Fee Ledger for {host}")),
                                 f"name is a feature for {host}")
            with self.subTest(host=host, field="pitch"):
                self.assertFails(
                    concept_file(card(pitch=f"A late-fee checker for {host} users.")),
                    f"pitch is a feature for {host}")

    def test_host_product_rule_allows_two_words_between(self):
        self.assertFails(concept_file(card(pitch="A stock alert for small Shopify shops.")),
                         "pitch is a feature for Shopify")

    def test_host_product_rule_catches_hyphen_and_dot_compounds(self):
        for pitch, host in (("Fees for Xero-connected shops.", "Xero"),
                            ("Late fees for WordPress.com blogs.", "WordPress"),
                            ("Built for Stripe-like flows.", "Stripe"),
                            ("A sync for Squarespace stores.", "Squarespace"),
                            ("Exports for Manager.io users.", "Manager.io")):
            with self.subTest(pitch=pitch):
                self.assertFails(concept_file(card(pitch=pitch)), f"pitch is a feature for {host}")

    def test_title_case_names_that_match_a_host_are_refused(self):
        # Documented in ideas/SCHEMA.md: the check is case-sensitive and cannot
        # tell "Square Dancers" from the product, so the card is renamed.
        for name, host in (("Music for Square Dancers", "Square"),
                           ("Tunes for Wave Riders", "Wave"),
                           ("Stories for Ghost Hunters", "Ghost")):
            with self.subTest(name=name):
                self.assertFails(concept_file(card(name=name)), f"name is a feature for {host}")
        self.assertEqual(run(concept_file(card(name="Music for square dancers")))[0], 0)

    def test_host_product_rule_is_not_fooled_by_ordinary_words(self):
        for pitch in ("Tile puzzles for square rooms and odd corners.",
                      "Draw on a canvas for fun, then trade drawings.",
                      "A Squarespace-free site builder made for kids.",
                      "Name the product, then play: Xero is not needed."):
            with self.subTest(pitch=pitch):
                self.assertEqual(run(concept_file(card(pitch=pitch)))[0], 0)

    def test_host_list_keeps_the_first_ten(self):
        for host in ("Xero", "Square", "Shopify", "HighLevel", "Boulevard", "Workiz",
                     "Softr", "Calendly", "Printify", "QuickBooks"):
            self.assertIn(host, validate_ideas.HOST_PRODUCTS)

    def test_business_case_fields_are_refused(self):
        self.assertFails(concept_file(card(scores={"total": 20})), "a v4 idea has no scores")
        self.assertFails(concept_file(card(buildPlan=[{"n": 1}])),
                         "a v4 idea has no buildPlan")
        self.assertFails(concept_file(card(public={"summary": "S."})),
                         "a v4 idea has no public block")
        self.assertFails(concept_file(card(problemStatement="P.")),
                         "a v4 idea has no problemStatement")
        self.assertFails(concept_file(card(targetCustomer="Shops")),
                         "a v4 idea has no targetCustomer")

    def test_topic_is_required_and_from_the_list(self):
        self.assertFails(concept_file(card(topic=None)), "topic None is not one of")
        self.assertFails(concept_file(card(topic="Not A Topic")), "topic 'Not A Topic'")

    def test_a_list_or_object_topic_or_complexity_gets_a_message_not_a_crash(self):
        self.assertFails(concept_file(card(topic=["x"])), "topic ['x'] is not one of")
        self.assertFails(concept_file(card(complexity={"a": 1})), "complexity {'a': 1} is not allowed")
        data = concept_file(card(topic=["x"], complexity=["y"]))
        data["schemaVersion"] = 3
        code, out = run(data)
        self.assertEqual(code, 1)
        self.assertIn("topic ['x'] is not one of", out)
        self.assertIn("complexity ['y'] is not allowed", out)

    def test_optional_complexity_is_checked_when_present(self):
        self.assertFails(concept_file(card(complexity="Afternoon")),
                         "complexity 'Afternoon' is not allowed")
        self.assertEqual(run(concept_file(card(complexity="Multi-week")))[0], 0)

    def test_file_level_rules(self):
        data = concept_file()
        data["complete"] = False
        self.assertFails(data, "complete must be true")
        data = concept_file()
        data["date"] = "soon"
        self.assertFails(data, "date is missing")
        data = concept_file()
        data["ideas"] = []
        self.assertFails(data, "ideas must be a non-empty list")
        second = card(n=2)
        self.assertFails(concept_file(CARD, second), "two ideas share a slug")
        self.assertFails(concept_file(CARD, card(n=3, slug="other")), "n is 3, expected 2")
        many = [card(n=k, slug=f"s{k}") for k in range(1, validate_ideas.MAX_IDEAS + 2)]
        self.assertFails(concept_file(*many), "maximum is")


class OlderFilesTest(unittest.TestCase):
    def test_every_v3_file_in_ideas_still_passes(self):
        files = []
        for path in sorted(glob.glob(os.path.join(ROOT, "ideas", "20*.json"))):
            with open(path, encoding="utf-8") as fh:
                data = json.load(fh)
            if isinstance(data, dict) and data.get("schemaVersion") == 3:
                files.append(path)
        self.assertGreater(len(files), 0)
        for path in files:
            with self.subTest(file=os.path.basename(path)):
                out = io.StringIO()
                with contextlib.redirect_stdout(out):
                    code = validate_ideas.main(path)
                self.assertEqual(code, 0, out.getvalue())

    def test_v3_rules_still_apply_to_v3_files(self):
        # A v4-shaped idea under schemaVersion 3 is judged by the v3 rules.
        data = concept_file()
        data["schemaVersion"] = 3
        code, out = run(data)
        self.assertEqual(code, 1)
        self.assertIn("missing or empty scores", out)

    def test_other_versions_and_bare_lists_get_a_message_not_a_crash(self):
        data = concept_file()
        data["schemaVersion"] = 2
        code, out = run(data)
        self.assertEqual(code, 1)
        self.assertEqual(out.splitlines()[0], "schemaVersion must be 3 or 4")
        code, out = run([CARD])
        self.assertEqual(code, 1)
        self.assertIn("not a bare list", out)


if __name__ == "__main__":
    unittest.main()
