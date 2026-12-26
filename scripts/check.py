"""检查发布目录的课程文件、页码、题号与站内链接，仅使用 Python 标准库。"""
import hashlib
import json
import math
import re
from collections import Counter
from pathlib import Path
from urllib.parse import unquote

ROOT = Path(__file__).resolve().parents[1]
SITE = "https://ziquanww.github.io/BUAA-2026-IC/"
FOLDERS = {"PPT": 10, "作业": 11, "课本": 1, "实验": 1}


def require(condition, message):
    if not condition:
        raise ValueError(message)


def page_set(raw):
    pages = set()
    for block in raw.split(","):
        ends = list(map(int, block.split("-")))
        pages.update(range(ends[0], ends[-1] + 1))
    return pages


def check():
    text = (ROOT / "assets/course.js").read_text(encoding="utf-8")
    course = json.loads(text.strip().removeprefix("window.IC_COURSE = ").removesuffix(";"))
    docs = course["docs"]
    manifest = (ROOT / "scripts/documents.sha256").read_text(encoding="utf-8")
    known = {name: sha for sha, name in (s.split("  ", 1) for s in manifest.splitlines() if s)}
    actual = {p.relative_to(ROOT).as_posix() for f in FOLDERS for p in (ROOT / f).rglob("*")
              if p.is_file() and p.name != ".DS_Store"}
    require(actual == set(known) == {doc["path"] for doc in docs}, "目录与资料清单不一致")
    require(Counter(n.split("/")[0] for n in actual) == FOLDERS, "课程文件数不正确")
    for i, doc in enumerate(docs):
        name = doc["path"]
        path = ROOT / name
        require(not path.is_symlink() and path.suffix.lower() == ".pdf", name)
        require(i == doc["id"] and doc["size"] == path.stat().st_size, name)
        raw = path.read_bytes()
        require(raw.startswith(b"%PDF-") and hashlib.sha256(raw).hexdigest() == known[name], name)
        require(all(1 <= p <= doc["pages"] for p, _ in doc["toc"]), f"目录页码错误 {name}")

    lessons = {lesson["id"]: lesson for lesson in course["lessons"]}
    exercises = {e["id"]: e for e in course["exercises"]}
    require(len(lessons) == len(course["lessons"]) and len(exercises) == len(course["exercises"]), "小节或题号重复")
    pages = {i: set() for i in range(10)}
    tests, prompts = set(), set()
    for k, lesson in lessons.items():
        i = lesson["ch"]
        pages[i].update(page_set(lesson["pages"]))
        require(0 < lesson["book"] <= docs[21]["pages"] - 19, k)
        require(len(lesson["examples"]) >= 2 and len(lesson["tests"]) == 4, k)
        for q in lesson["tests"]:
            require(q["id"] not in tests and len(set(q["choices"])) == 3 and q["why"], k)
            tests.add(q["id"])
        for u in lesson["units"]:
            require(len(u["body"]) >= 2 and u["ask"] and u["ask"] not in prompts, u["title"])
            prompts.add(u["ask"])
            if "guide" in u:
                _, _, doc, p, t, b, x, w, ex = u["guide"]
                require(1 <= p <= docs[doc]["pages"] and 0 <= t < b and x >= 0 and w > 0, k)
                require(not ex or ex in exercises, k)
    for i, seen in pages.items():
        require(seen == set(range(1, docs[i]["pages"] + 1)), f"课件页码覆盖不完整 {i}")
    for k, e in exercises.items():
        require(e["related"] and all(v in lessons for v in e["related"]), k)
        require(len(e["parts"]) == len(e["figures"]) == len(e["stem"]) and e["answer"], k)
        require(all(1 <= p[0] <= docs[e["doc"]]["pages"] for p in e["parts"] + e["answer"]), k)
    for term in course["terms"]:
        require(all(k in lessons for k in term["links"]), term["title"])
    for paper in course["papers"]:
        require(set(paper["ids"]) <= tests, paper["title"])
        require(2 * len(paper["ids"]) + sum(t["points"] for t in paper["written"]) == paper["points"], paper["title"])
    # 教学计划第 16 至 24 页，按章列出题号，区间 2.15~2.22 展开。
    assignments = [
        "1.8 1.9 1.10 1.15 1.16 1.20",
        "2.6 2.15 2.16 2.17 2.18 2.19 2.20 2.21 2.22",
        "3.10 3.12 3.17 3.21 3.22",
        "4.1 4.2 4.12 4.13 4.16 4.23 4.36",
        "5.1 5.2 5.4 5.5 5.6 5.20",
        "6.4 6.5 6.6 6.15 6.24 6.31",
        "7.8 7.9 7.27 7.37 7.38 7.42",
        "8.7 8.8 8.9 8.13 8.14 8.19 8.24",
        "9.1 9.21 9.16 9.22 9.23 9.24",
    ]
    for n, assigned in enumerate(assignments, 1):
        have = {k for k, e in exercises.items() if e["ch"] == n and e["doc"] == n + 10}
        require(have == set(assigned.split()), f"第 {n} 章书后题与教学计划不一致")
    extra_ids = {f"{group}{n}" for group, last in [("A", 9), ("B", 4), ("C", 7)]
                 for n in range(1, last + 1)}
    require({k for k, e in exercises.items() if e["doc"] == 20} == extra_ids, "课堂附册题号不一致")
    require(len(exercises) == 78, "题目总数有变化")
    for k, e in exercises.items():
        require(len(e["coach"]) >= 3 and all(e["coach"]), f"缺少起步步骤 {k}")
        direct = e["doc"] < 20 and k != "9.24" and re.search("SPICE|仿真", " ".join(e["stem"]), re.I)
        expected = "direct" if direct else "repeat" if k in {"4.13", "9.22"} else ""
        require(e["spice"] == expected, f"请复核仿真要求 {k}")

    def numeric(q):
        return (q["q"] and q["hint"] and q["explain"] and q["unit"]
                and isinstance(q["a"], (float, int)) and math.isfinite(q["a"]))

    guides = {a["id"]: a for a in course["primer"]}
    require(len(guides) == len(course["primer"]) == 21, "请检查入门路线")
    require({a["ch"] for a in guides.values()} == set(range(10)), "有章节缺少入门带练")
    require(all(l["first"]["intro"] and l["first"]["how"] and numeric(l["first"]["test"])
                for l in lessons.values()), "小节起步题或讲解缺失")
    deck_ids = set()
    for k, a in guides.items():
        require(set(a["lessons"]) <= lessons.keys() and set(a["exercises"]) <= exercises.keys(), k)
        qs = [u["test"] for u in a["blocks"] if u["kind"] == "test"]
        require(len(qs) == 2 and all(numeric(q) for q in qs), k)
        for u in a["blocks"]:
            if u["kind"] == "spice":
                deck_ids.add(u["deck"])
            if u["kind"] == "fig" and u["fig"].startswith("question/"):
                require(exercises[u["fig"].split("/")[1]]["figures"][0], k)

    transfer = {t["id"]: t for t in course["transfer"]}
    require(set(transfer) == {f"{c}{s}" for c in range(1, 10) for s in "ab"}
            and len(course["transfer"]) == 18, "需逐章核对自检题")
    for k, t in transfer.items():
        require(t["guide"] in guides and set(t["topics"]) <= lessons.keys(), k)
        require(not t["more"] or t["more"] in exercises, k)
        require(len(t["parts"]) == 3 and all(numeric(q) for q in t["parts"]), k)
        require(len(set(t["why"]["choices"])) == 3 and t["why"]["k"] in range(3) and t["why"]["explain"], k)

    require(deck_ids == course["netlists"].keys() and len(deck_ids) == 9, "仿真示例与入门讲解不匹配")
    for k, deck in course["netlists"].items():
        require(re.fullmatch(r"[a-z]+", k) and deck.strip().lower().endswith("\n.end"), k)
        require(re.search(r"^\.(op|ac|tran)\b", deck, re.M | re.I), k)
    for k in ("highfreq", "nyquist"):
        sweep = course["sweeps"][k]
        require(len(sweep) >= 300 and all(len(row) == 3 and all(map(math.isfinite, row)) for row in sweep), k)
        require(all(x[0] < y[0] for x, y in zip(sweep, sweep[1:])), "扫频数据顺序异常 " + k)
    print("计划列出的 58 道题及课堂附册 20 组齐全，均有分步引导。")
    print(f"已检查 {len(guides)} 讲入门、{len(lessons)+len(guides)*2} 道起步题、"
          f"{len(transfer)} 道换题自检和 {len(deck_ids)} 个仿真示例。")


    for path in ROOT.glob("*.md"):
        for href in re.findall(r'\]\(([^)]+)\)', path.read_text(encoding="utf-8")):
            if href.startswith(SITE + "#"):
                tab, *args = href.split("#", 1)[1].split("/")
                if tab == "lesson":
                    require(args[0] in lessons, href)
                elif tab == "examq":
                    require(args[0] in exercises, href)
                elif tab == "start" and args:
                    require(args[0] in guides, href)
                elif tab == "check" and args:
                    require(args[0] in transfer, href)
                elif tab == "read":
                    i, p = map(int, args)
                    require(1 <= p <= docs[i]["pages"], href)
            elif "://" not in href:
                require((ROOT / unquote(href)).exists(), href)
    print(f"已核对 {len(actual)} 份 PDF、{sum(d['pages'] for d in docs)} 页，课件页序覆盖完整。")
    print(f"共 {len(lessons)} 节、{len(prompts)} 个知识点、{len(tests)} 道自测、{len(exercises)} 组书后与课堂题。")


if __name__ == "__main__":
    check()
