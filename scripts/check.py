"""检查发布目录的课程文件、页码、题号与站内链接，仅使用 Python 标准库。"""
import hashlib
import json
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
    for path in ROOT.glob("*.md"):
        for href in re.findall(r'\]\(([^)]+)\)', path.read_text(encoding="utf-8")):
            if href.startswith(SITE + "#"):
                tab, *args = href.split("#", 1)[1].split("/")
                if tab == "lesson":
                    require(args[0] in lessons, href)
                elif tab == "examq":
                    require(args[0] in exercises, href)
                elif tab == "read":
                    i, p = map(int, args)
                    require(1 <= p <= docs[i]["pages"], href)
            elif "://" not in href:
                require((ROOT / unquote(href)).exists(), href)
    print(f"已核对 {len(actual)} 份 PDF、{sum(d['pages'] for d in docs)} 页，课件页序覆盖完整。")
    print(f"共 {len(lessons)} 节、{len(prompts)} 个知识点、{len(tests)} 道自测、{len(exercises)} 组书后与课堂题。")


if __name__ == "__main__":
    check()
