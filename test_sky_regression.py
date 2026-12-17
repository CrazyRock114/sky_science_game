import json
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent
CANONICAL_HOST = "https://" + "www." + "igcse.xyz"
LEGACY_HOST = "https://" + "igcse.xyz"


class TestSkyRegressionVaccines(unittest.TestCase):
    """Static regression vaccines for Sky (W1-SKY-01 & core baselines)."""

    def test_reactivity_hidpi_and_raf_lifecycle(self):
        app_js = (ROOT / "reactivity" / "app.js").read_text(encoding="utf-8")
        self.assertIn("devicePixelRatio", app_js)
        self.assertIn("Math.min(window.devicePixelRatio || 1, 2)", app_js)
        self.assertIn("let animationFrameId = null", app_js)
        self.assertIn("cancelAnimationFrame(animationFrameId)", app_js)
        self.assertIn("visibilitychange", app_js)
        self.assertIn("setupHiDPICanvas", app_js)

    def test_reactivity_25_metals_order_intact(self):
        app_js = (ROOT / "reactivity" / "app.js").read_text(encoding="utf-8")
        symbols = re.findall(r'symbol:\s*"([A-Za-z]+)"', app_js)
        expected = [
            "K", "Na", "Li", "Ba", "Sr", "Ca",
            "Mg", "Al", "Mn", "Zn", "Cr", "Fe", "Cd", "Co", "Ni", "Sn", "Pb",
            "H",
            "Sb", "Bi", "Cu", "Hg", "Ag", "Au", "Pt",
        ]
        self.assertEqual(symbols, expected)
        self.assertEqual(len(symbols), 25)

    def test_main_html_unified_ecosystem_nav_and_sticky(self):
        main_pages = ["index.html", "exercise_lab.html", "g8_exam_rush.html"]
        for page in main_pages:
            html = (ROOT / page).read_text(encoding="utf-8")
            self.assertIn(
                f"{CANONICAL_HOST}/ecosystem-nav.js",
                html,
                f"{page} missing {CANONICAL_HOST}/ecosystem-nav.js",
            )
            self.assertIn(
                f"{CANONICAL_HOST}/ecosystem-nav.css",
                html,
                f"{page} missing {CANONICAL_HOST}/ecosystem-nav.css",
            )
            self.assertNotIn(
                f"{LEGACY_HOST}/ecosystem-nav.",
                html,
                f"{page} still references non-www {LEGACY_HOST}/ecosystem-nav.*",
            )
            self.assertRegex(
                html,
                r'<igcse-nav\b[^>]*\bactive="sky"[^>]*\bsticky\b[^>]*>',
                f'{page} missing sticky attribute on <igcse-nav active="sky">',
            )

    def test_g8_exam_rush_fullscreen_overlay_z_index(self):
        html = (ROOT / "g8_exam_rush.html").read_text(encoding="utf-8")
        match = re.search(r"#confetti-canvas\s*\{[^}]*z-index:\s*(\d+)\s*;", html)
        self.assertIsNotNone(match, "#confetti-canvas z-index rule not found")
        self.assertGreaterEqual(int(match.group(1)), 100000)

    def test_stale_root_ecosystem_nav_copies_removed(self):
        self.assertFalse((ROOT / "ecosystem-nav.js").exists())
        self.assertFalse((ROOT / "ecosystem-nav.css").exists())

    def test_267_exercises_ids_unique(self):
        p1 = json.loads((ROOT / "g8_science_exercises_bilingual.json").read_text(encoding="utf-8"))
        p2 = json.loads((ROOT / "g8_science_part2_exercises_bilingual.json").read_text(encoding="utf-8"))
        all_items = p1 + p2
        ids = [item["id"] for item in all_items]
        self.assertEqual(len(all_items), 267)
        self.assertEqual(len(set(ids)), 267)

    def test_inquiry_pages_nav_and_homepage_mount(self):
        inquiry_pages = [
            "inquiry/index.html",
            "inquiry/acidic-water/index.html",
            "inquiry/ammonia-smell/index.html",
        ]
        for rel in inquiry_pages:
            p = ROOT / rel
            self.assertTrue(p.exists(), f"Missing {rel}")
            html = p.read_text(encoding="utf-8")
            self.assertIn(f"{CANONICAL_HOST}/ecosystem-nav.js", html)
            self.assertIn(f"{CANONICAL_HOST}/ecosystem-nav.css", html)
            self.assertRegex(
                html,
                r'<igcse-nav\b[^>]*\bactive="sky"[^>]*\bsticky\b[^>]*>',
                f'{rel} missing sticky attribute on <igcse-nav active="sky">',
            )

        index_html = (ROOT / "index.html").read_text(encoding="utf-8")
        self.assertIn('href="inquiry/"', index_html)

    def test_inquiry_simulations_hidpi_raf_and_css_layers(self):
        for rel in ["inquiry/acidic-water/app.js", "inquiry/ammonia-smell/app.js"]:
            js = (ROOT / rel).read_text(encoding="utf-8")
            self.assertIn("devicePixelRatio", js)
            self.assertIn("Math.min(window.devicePixelRatio || 1, 2)", js)
            self.assertIn("cancelAnimationFrame", js)
            self.assertIn("visibilitychange", js)

        css = (ROOT / "inquiry" / "inquiry.css").read_text(encoding="utf-8")
        self.assertRegex(css, r"\.inquiry-subbar\s*\{[^}]*top:\s*52px\s*;")
        self.assertRegex(css, r"z-index:\s*100000\s*;")

    def test_chem_exam_rush_page_nav_layers_and_print(self):
        rush_path = ROOT / "g8_chem_exam_rush.html"
        self.assertTrue(rush_path.exists(), "Missing g8_chem_exam_rush.html")
        html = rush_path.read_text(encoding="utf-8")
        self.assertIn(f"{CANONICAL_HOST}/ecosystem-nav.js", html)
        self.assertIn(f"{CANONICAL_HOST}/ecosystem-nav.css", html)
        self.assertRegex(html, r'<igcse-nav\b[^>]*\bactive="sky"[^>]*\bsticky\b[^>]*>')
        self.assertRegex(html, r"#chem-fullscreen-overlay\s*\{[^}]*z-index:\s*100000\s*;")
        self.assertRegex(html, r"\.mock-sticky-bar\s*\{[^}]*top:\s*52px\s*;")
        self.assertIn("@media print", html)
        self.assertIn("print-blank-paper", html)
        self.assertIn("print-answer-key", html)

        index_html = (ROOT / "index.html").read_text(encoding="utf-8")
        self.assertIn('href="g8_chem_exam_rush.html"', index_html)

    def test_chem_u2_bank_expansion_citations_and_mock_papers(self):
        chem = json.loads((ROOT / "g8_chemistry_u2_exercises.json").read_text(encoding="utf-8"))
        bio1 = json.loads((ROOT / "g8_science_exercises_bilingual.json").read_text(encoding="utf-8"))
        bio2 = json.loads((ROOT / "g8_science_part2_exercises_bilingual.json").read_text(encoding="utf-8"))

        self.assertGreaterEqual(len(chem), 120)
        all_ids = [x["id"] for x in (chem + bio1 + bio2)]
        self.assertEqual(len(all_ids), len(set(all_ids)), "Global IDs must be 100% unique")

        for item in chem:
            self.assertTrue(item.get("answer_en"), f"Empty answer_en on {item['id']}")
            self.assertTrue(item.get("answer_cn"), f"Empty answer_cn on {item['id']}")
            if item.get("game_type") == "mcq" and item.get("source_tag") != "baseline":
                self.assertEqual(len(item.get("options", [])), 4, f"Bad options on {item['id']}")
                self.assertIn(item.get("correct_letter"), {"A", "B", "C", "D"})

        wb_pdf_items = [
            x for x in chem
            if "G8_U2_Acids_and_Bases_Workbook_PDF.pdf" in x.get("citation_textbook", "")
            and re.search(r"p\.\d+", x.get("citation_textbook", ""))
        ]
        sm_orig = [x for x in chem if x.get("source_tag") == "school_mistake"]
        sm_var = [x for x in chem if x.get("source_tag") == "school_mistake_variant"]
        self.assertGreaterEqual(len(wb_pdf_items), 30)
        self.assertEqual(len(sm_orig), 30)
        self.assertEqual(len(sm_var), 60)

        mock_js = (ROOT / "g8_chem_mock_papers.js").read_text(encoding="utf-8")
        self.assertIn("paperA:", mock_js)
        self.assertIn("paperB:", mock_js)
        self.assertIn("part1_mcq:", mock_js)
        self.assertIn("part2_calc:", mock_js)
        self.assertIn("part3_theory:", mock_js)

    def test_no_nitric_acid_metal_hydrogen_misconception(self):
        chem = json.loads((ROOT / "g8_chemistry_u2_exercises.json").read_text(encoding="utf-8"))
        metals = ("zinc", "magnesium", "iron", "aluminium", "calcium", "metal")
        for item in chem:
            prompt_l = str(item.get("prompt_en", "")).lower()
            ans_l = str(item.get("answer_en", "")).lower()
            if "nitric acid" in prompt_l and any(m in prompt_l for m in metals):
                self.assertNotIn(
                    "hydrogen",
                    ans_l,
                    f"Scientific misconception in {item['id']}: metal + nitric acid must NOT yield hydrogen",
                )

    def test_no_cloze_placeholder_leak_in_chem_bank(self):
        chem = json.loads((ROOT / "g8_chemistry_u2_exercises.json").read_text(encoding="utf-8"))
        placeholder_re = re.compile(r"\{b\d+\}")
        for item in chem:
            for field in ("answer_en", "answer_cn", "prompt_en", "prompt_cn", "rationale_en", "rationale_cn"):
                val = str(item.get(field, ""))
                self.assertIsNone(
                    placeholder_re.search(val),
                    f"Unresolved placeholder found in {item['id']}.{field}: {val[:80]}",
                )

    def test_all_chem_mcqs_options_breakdown_dict_schema(self):
        chem = json.loads((ROOT / "g8_chemistry_u2_exercises.json").read_text(encoding="utf-8"))
        mcqs = [x for x in chem if x.get("game_type") == "mcq"]
        self.assertGreaterEqual(len(mcqs), 150)
        for item in mcqs:
            bd = item.get("options_breakdown")
            self.assertIsInstance(bd, dict, f"{item['id']} options_breakdown must be dict")
            for letter in ("A", "B", "C", "D"):
                self.assertIn(letter, bd, f"{item['id']} options_breakdown missing key {letter}")
                entry = bd[letter]
                self.assertIsInstance(entry, dict, f"{item['id']} options_breakdown[{letter}] must be dict")
                self.assertTrue(entry.get("en"), f"{item['id']} options_breakdown[{letter}].en empty")
                self.assertTrue(entry.get("cn"), f"{item['id']} options_breakdown[{letter}].cn empty")
                self.assertIsInstance(entry.get("correct"), bool, f"{item['id']} options_breakdown[{letter}].correct must be bool")


    def test_chem_gap_closure_card6_hub_links_baseline_and_mock_totals(self):
        chem = json.loads((ROOT / "g8_chemistry_u2_exercises.json").read_text(encoding="utf-8"))
        self.assertGreaterEqual(len(chem), 205)

        l7_cnt = sum(1 for x in chem if x.get("workbook_unit") == "Lesson 7")
        l9_cnt = sum(1 for x in chem if x.get("workbook_unit") == "Lesson 9")
        l15_cnt = sum(1 for x in chem if x.get("workbook_unit") == "Lesson 15")
        self.assertGreaterEqual(l7_cnt, 4)
        self.assertGreaterEqual(l9_cnt, 4)
        self.assertGreaterEqual(l15_cnt, 4)

        rush_html = (ROOT / "g8_chem_exam_rush.html").read_text(encoding="utf-8")
        for kw in ("Corrosive", "Amphoteric", "Slaked lime", "Acid rain", "/lesson/0620/7-1-acids-bases", "/lesson/0620/7-3-salts"):
            self.assertIn(kw, rush_html, f"g8_chem_exam_rush.html missing {kw}")
        self.assertIn("setWbFilter('baseline'", rush_html)

        rush_js = (ROOT / "g8_chem_exam_rush.js").read_text(encoding="utf-8")
        self.assertIn("currentWbFilter === 'baseline'", rush_js)

        # Verify JSON & JS bank 100% synced
        chem_js_txt = (ROOT / "g8_chemistry_u2_exercises.js").read_text(encoding="utf-8")
        prefix = "window.CHEMISTRY_U2_DATA = "
        self.assertTrue(chem_js_txt.startswith(prefix))
        chem_from_js = json.loads(chem_js_txt[len(prefix):].rstrip().rstrip(";"))
        self.assertEqual(chem, chem_from_js, "g8_chemistry_u2_exercises.json and .js must match 100%")

    def test_chem_exam_rush_html_well_formed_tags_and_six_concept_cards(self):
        html = (ROOT / "g8_chem_exam_rush.html").read_text(encoding="utf-8")
        broken_lines = [
            (i, line)
            for i, line in enumerate(html.splitlines(), 1)
            if re.search(r"</[a-zA-Z0-9-]+\s*$", line)
        ]
        self.assertEqual(broken_lines, [], f"Found truncated closing HTML tags: {broken_lines}")

        concept_cards = re.findall(r'class="concept-item\b', html)
        self.assertEqual(len(concept_cards), 6, f"Expected exactly 6 .concept-item cards, got {len(concept_cards)}")

        div_opens = len(re.findall(r"<div\b", html))
        div_closes = len(re.findall(r"</div>", html))
        self.assertEqual(div_opens, div_closes, f"Unbalanced <div> tags: opens={div_opens}, closes={div_closes}")


    def test_physics_u3_electricity_lab_rush_html_and_vocab(self):
        for rel in ("electricity/index.html", "g8_phys_exam_rush.html"):
            p = ROOT / rel
            self.assertTrue(p.exists(), f"Missing {rel}")
            html = p.read_text(encoding="utf-8")
            self.assertIn(f"{CANONICAL_HOST}/ecosystem-nav.js", html)
            self.assertIn(f"{CANONICAL_HOST}/ecosystem-nav.css", html)
            self.assertRegex(html, r'<igcse-nav\b[^>]*\bactive="sky"[^>]*\bsticky\b[^>]*>')
            broken = [
                (i, line) for i, line in enumerate(html.splitlines(), 1)
                if re.search(r"</[a-zA-Z0-9-]+\s*$", line)
            ]
            self.assertEqual(broken, [], f"Truncated closing tag in {rel}: {broken}")
            self.assertEqual(
                len(re.findall(r"<div\b", html)),
                len(re.findall(r"</div>", html)),
                f"Unbalanced <div> tags in {rel}",
            )

        elec_js = (ROOT / "electricity" / "app.js").read_text(encoding="utf-8")
        self.assertIn("Math.min(window.devicePixelRatio || 1, 2)", elec_js)
        self.assertIn("cancelAnimationFrame", elec_js)
        self.assertIn("visibilitychange", elec_js)

        elec_css = (ROOT / "electricity" / "style.css").read_text(encoding="utf-8")
        self.assertRegex(elec_css, r"top:\s*52px\s*;")
        self.assertRegex(elec_css, r"z-index:\s*100000\s*;")

        phys_rush_html = (ROOT / "g8_phys_exam_rush.html").read_text(encoding="utf-8")
        self.assertIn("@media print", phys_rush_html)
        self.assertRegex(phys_rush_html, r"z-index:\s*100000\s*;")

        index_html = (ROOT / "index.html").read_text(encoding="utf-8")
        self.assertIn('href="electricity/"', index_html)
        self.assertIn('href="g8_phys_exam_rush.html"', index_html)
        for ukey in ("L40:", "L41:", "L42:", "L43:", "L44:", "L45:"):
            self.assertIn(ukey, index_html, f"index.html missing Physics vocab unit {ukey}")

    def test_physics_u3_bank_quality_and_global_id_uniqueness(self):
        phys = json.loads((ROOT / "g8_physics_u3_exercises.json").read_text(encoding="utf-8"))
        chem = json.loads((ROOT / "g8_chemistry_u2_exercises.json").read_text(encoding="utf-8"))
        bio1 = json.loads((ROOT / "g8_science_exercises_bilingual.json").read_text(encoding="utf-8"))
        bio2 = json.loads((ROOT / "g8_science_part2_exercises_bilingual.json").read_text(encoding="utf-8"))

        self.assertGreaterEqual(len(phys), 150)
        all_ids = [x["id"] for x in (bio1 + bio2 + chem + phys)]
        self.assertEqual(len(all_ids), len(set(all_ids)), "Global Bio+Chem+Phys IDs must be 100% unique")

        # Verify JSON & JS 100% synced
        phys_js_txt = (ROOT / "g8_physics_u3_exercises.js").read_text(encoding="utf-8")
        prefix = "window.PHYSICS_U3_DATA = "
        self.assertTrue(phys_js_txt.startswith(prefix))
        self.assertEqual(phys, json.loads(phys_js_txt[len(prefix):].rstrip().rstrip(";")))

        ph_re = re.compile(r"\{b\d+\}")
        for item in phys:
            for field in ("answer_en", "answer_cn", "prompt_en", "prompt_cn"):
                val = str(item.get(field, ""))
                self.assertTrue(val, f"Empty {field} on {item['id']}")
                self.assertIsNone(ph_re.search(val), f"Placeholder leak on {item['id']}.{field}")
            if item.get("game_type") == "mcq":
                bd = item.get("options_breakdown")
                self.assertIsInstance(bd, dict)
                self.assertEqual(set(bd.keys()), {"A", "B", "C", "D"})
                self.assertEqual(sum(1 for l in "ABCD" if bd[l].get("correct") is True), 1)



    def test_physics_11_labs_mock_papers_reactivity_bilingual_and_seo(self):
        # 1. 11 Electricity Canvas labs
        elec_html = (ROOT / "electricity" / "index.html").read_text(encoding="utf-8")
        for i in range(1, 12):
            self.assertIn(f'id="lab{i}"', elec_html, f"Missing lab{i} in electricity/index.html")
            self.assertIn(f'id="canvas-lab{i}"', elec_html, f"Missing canvas-lab{i} in electricity/index.html")

        # 2. Physics Paper A (40) & Paper B (45) mark-sum self-consistency
        mock_js = (ROOT / "g8_phys_mock_papers.js").read_text(encoding="utf-8")
        self.assertIn("paperA:", mock_js)
        self.assertIn("paperB:", mock_js)
        a_section, b_section = mock_js.split("paperB:", 1)
        a_marks = sum(int(m) for m in re.findall(r"marks:\s*(\d+)", a_section))
        b_marks = sum(int(m) for m in re.findall(r"marks:\s*(\d+)", b_section))
        self.assertEqual(a_marks, 40, f"Paper A mark sum must be 40, got {a_marks}")
        self.assertEqual(b_marks, 45, f"Paper B mark sum must be 45, got {b_marks}")

        # 3. Reactivity bilingual toggle & document.documentElement.lang sync + balanced HTML tags
        react_js = (ROOT / "reactivity" / "app.js").read_text(encoding="utf-8")
        self.assertIn("document.documentElement.lang", react_js)
        self.assertIn("applyReactivityI18n", react_js)
        react_html = (ROOT / "reactivity" / "index.html").read_text(encoding="utf-8")
        self.assertEqual(len(re.findall(r"<div\b", react_html)), len(re.findall(r"</div>", react_html)))
        self.assertEqual(
            [line for line in react_html.splitlines() if re.search(r"</[a-zA-Z0-9-]+\s*$", line)],
            [],
        )

        # 4. Full-site SEO suite: robots.txt, sitemap.xml (10 routes), 5 core pages meta + LearningResource JSON-LD
        self.assertTrue((ROOT / "robots.txt").exists(), "Missing robots.txt")
        self.assertTrue((ROOT / "sitemap.xml").exists(), "Missing sitemap.xml")
        sitemap = (ROOT / "sitemap.xml").read_text(encoding="utf-8")
        self.assertGreaterEqual(len(re.findall(r"<url>", sitemap)), 11, "sitemap.xml must cover all 11 routes")
        for rel in (
            "index.html",
            "g8_chem_exam_rush.html",
            "g8_phys_exam_rush.html",
            "electricity/index.html",
            "reactivity/index.html",
        ):
            html = (ROOT / rel).read_text(encoding="utf-8")
            self.assertIn('name="description"', html, f"{rel} missing meta description")
            self.assertIn('property="og:title"', html, f"{rel} missing og:title")
            self.assertIn("LearningResource", html, f"{rel} missing LearningResource JSON-LD")



    def test_electricity_classroom_lessons_deck(self):
        cls_html_p = ROOT / "electricity" / "lessons" / "index.html"
        cls_js_p = ROOT / "electricity" / "lessons" / "lessons.js"
        cls_css_p = ROOT / "electricity" / "lessons" / "lessons.css"
        self.assertTrue(cls_html_p.exists() and cls_js_p.exists() and cls_css_p.exists())

        html = cls_html_p.read_text(encoding="utf-8")
        self.assertIn(f"{CANONICAL_HOST}/ecosystem-nav.js", html)
        self.assertIn(f"{CANONICAL_HOST}/ecosystem-nav.css", html)
        self.assertRegex(html, r'<igcse-nav\b[^>]*\bactive="sky"[^>]*\bsticky\b[^>]*>')
        self.assertIn("LearningResource", html)
        self.assertIn('name="description"', html)
        self.assertEqual(len(re.findall(r"<div\b", html)), len(re.findall(r"</div>", html)))
        self.assertEqual(
            [line for line in html.splitlines() if re.search(r"</[a-zA-Z0-9-]+\s*$", line)],
            [],
        )

        css = cls_css_p.read_text(encoding="utf-8")
        self.assertRegex(css, r"top:\s*52px\s*;")
        self.assertRegex(css, r"z-index:\s*100000\s*;")

        js = cls_js_p.read_text(encoding="utf-8")
        for i in range(1, 24):
            self.assertIn(f"id: 'L{i}'", js, f"lessons.js missing L{i}")
        # Verify all 23 lessons have non-empty bilingual titles, plenary, redline & valid labNum in 1..11
        title_ens = re.findall(r"titleEn:\s*'([^']+)'", js)
        title_cns = re.findall(r"titleCn:\s*'([^']+)'", js)
        plenary_ens = re.findall(r"plenaryEn:\s*'([^']+)'", js)
        plenary_cns = re.findall(r"plenaryCn:\s*'([^']+)'", js)
        redline_ens = re.findall(r"redlineEn:\s*'([^']+)'", js)
        redline_cns = re.findall(r"redlineCn:\s*'([^']+)'", js)
        self.assertEqual(len(title_ens), 23, f"Expected 23 titleEn, got {len(title_ens)}")
        self.assertEqual(len(title_cns), 23, f"Expected 23 titleCn, got {len(title_cns)}")
        self.assertEqual(len(plenary_ens), 23, f"Expected 23 plenaryEn, got {len(plenary_ens)}")
        self.assertEqual(len(plenary_cns), 23, f"Expected 23 plenaryCn, got {len(plenary_cns)}")
        self.assertEqual(len(redline_ens), 23, f"Expected 23 redlineEn, got {len(redline_ens)}")
        self.assertEqual(len(redline_cns), 23, f"Expected 23 redlineCn, got {len(redline_cns)}")
        lab_nums = [int(m) for m in re.findall(r"labNum:\s*(\d+)", js)]
        self.assertGreaterEqual(len(lab_nums), 22)
        for ln in lab_nums:
            self.assertTrue(1 <= ln <= 11, f"labNum out of range 1..11: {ln}")
        self.assertIn("../../g8_phys_exam_rush.html", js)
        imgs = re.findall(r"src:\s*'(images/[^']+)'", js)
        self.assertGreaterEqual(len(imgs), 8)
        for rel_img in imgs:
            img_p = ROOT / "electricity" / "lessons" / rel_img
            self.assertTrue(img_p.exists(), f"Missing PPT diagram: {rel_img}")
            self.assertGreater(img_p.stat().st_size, 1000, f"Empty PPT diagram: {rel_img}")

        # Zero proton-movement misconception
        self.assertNotRegex(js.lower(), r"protons\s+(move|transfer|flow)")

        # Embed mode & cross-nav links & sitemap
        elec_js = (ROOT / "electricity" / "app.js").read_text(encoding="utf-8")
        self.assertIn("params.get('embed')", elec_js)
        self.assertIn("params.get('lab')", elec_js)
        self.assertIn('href="electricity/lessons/"', (ROOT / "index.html").read_text(encoding="utf-8"))
        self.assertIn('href="lessons/"', (ROOT / "electricity" / "index.html").read_text(encoding="utf-8"))
        self.assertIn('href="electricity/lessons/"', (ROOT / "g8_phys_exam_rush.html").read_text(encoding="utf-8"))
        self.assertIn("/electricity/lessons/", (ROOT / "sitemap.xml").read_text(encoding="utf-8"))


if __name__ == "__main__":
    unittest.main()
