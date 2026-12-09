# -*- coding: utf-8 -*-
"""Export a weekly Student Pack (data.py) to JSON for the website.

data.py stays the source of truth: answers are computed there with sympy. This script only
serialises it. Never edit the JSON by hand; change data.py and run this again.

Usage:
  python3 scripts/packs/export_pack.py <dir with data.py and mk.py> <out.json> \
      --id g9-2026-12-07 --week-start 2026-12-07 --week "Week of 7 to 11 December 2026" \
      --title "Number review and algebra basics" --chapters 1 2 --quiz-minutes 25

Foundation pack (fdata.py + layouts.py, with figures, column layouts and games):
  python3 scripts/packs/export_pack.py <Foundation _build dir> <out.json> --module fdata --path <dir with mk.py> \
      --meta scripts/packs/meta/g9-foundation-2026-12-07.json --id g9-foundation-2026-12-07 ...
--meta is a JSON file merged into the pack (cover and quiz wording that is not in the data module).

Grade 6 pack (no coursebook sections or tiers; warm-up check; games from a separate module):
  python3 scripts/packs/export_pack.py <Grade-6 _build dir> src/content/aia/packs/g6-2026-12-07.json \
      --meta scripts/packs/meta/g6-2026-12-07.json --games scripts/packs/games/g6_2026_12_07.py \
      --id g6-2026-12-07 --week-start 2026-12-07 --week "Week of 7 to 11 December 2026" \
      --title "Whole numbers and place value" --chapters 1
  (data.py adds /tmp/g6k to its path; copy the _build folder there first.)
Needs: pip install sympy
"""
import argparse
import importlib
import importlib.util
import json
import sys


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("src")
    ap.add_argument("out")
    ap.add_argument("--id", required=True)
    ap.add_argument("--week-start", required=True)
    ap.add_argument("--week", required=True)
    ap.add_argument("--title", required=True)
    ap.add_argument("--chapters", type=int, nargs="+", required=True)
    ap.add_argument("--quiz-minutes", type=int, default=25)
    ap.add_argument("--module", default="data", help="data module name in src (fdata for Foundation packs)")
    ap.add_argument("--path", action="append", default=[], help="extra import dir (for mk.py)")
    ap.add_argument("--meta", help="JSON file merged into the pack")
    ap.add_argument("--games", help="Python file with GAMES = {lesson n: [game dicts]} (web games kept out of data.py)")
    args = ap.parse_args()

    for d in args.path:
        sys.path.insert(0, d)
    sys.path.insert(0, args.src)
    data = importlib.import_module(args.module)
    extra_games = {}
    if args.games:
        spec = importlib.util.spec_from_file_location("pack_games", args.games)
        mod = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(mod)
        extra_games = mod.GAMES

    def qa(d, keep=("h", "lay", "noline")):
        out = {"q": d["q"], "a": d["a"]}
        for k in keep:
            if d.get(k):
                out[k] = d[k]
        return out

    def example(e):
        out = {"sec": e.get("sec", ""), "title": e["title"], "q": e["q"], "steps": e["steps"], "ans": e["ans"], "ext": bool(e.get("ext"))}
        if e.get("easy"):
            out["easy"] = True
        if e.get("figs"):
            out["figs"] = e["figs"]
            out["wide"] = bool(e.get("wide"))
        return out

    def game(g):
        k = g["kind"]
        out = {"kind": k, "title": g["title"], "stem": g["stem"]}
        if k == "code":
            out.update(items=[{"qTex": q, "a": int(a)} for q, a in g["items"]],
                       key=[{"a": int(a), "c": c} for a, c in g["key"]], message=g["message"])
            if g.get("wide"):
                out["wide"] = True
        elif k == "grid":
            out.update(rows=g["rows"], cols=g["cols"])
        elif k == "magic":
            out.update(squares=[{"sq": m["sq"], "total": m["total"], "blanks": [list(b) for b in m["blanks"]]} for m in g["squares"]])
        elif k == "qs":
            out.update(cols=g["cols"], items=[qa(it, ("h",)) for it in g["items"]])
        elif k == "table":
            out.update(rows=[{"fTex": data.fr_tex(f.numerator, f.denominator), "dTex": data.dec(f), "pTex": data.pct(f), "given": gv}
                             for f, gv in g["rows"]])
        else:
            raise SystemExit(f"unknown game kind {k}")
        return out

    def quiz_q(q):
        # Grade 6 quiz questions carry ref "L2" (lesson) instead of a coursebook section
        out = {"sec": q.get("sec") or f"Lesson {q['ref'][1:]}", "m": q["m"], "h": q["h"], "q": q["q"], "a": q["a"],
               "ext": bool(q.get("ext"))}
        if q.get("lay"):
            out["lay"] = q["lay"]
        return out

    lessons = []
    for L in data.LESSONS:
        lessons.append({
            "n": L["n"], "day": L["day"], "date": L["date"], "accent": L["accent"], "title": L["title"],
            "chapter": L.get("chapter", ""), "secs": L.get("secs", ""), "secnames": L.get("secnames", ""), "objective": L["objective"],
            "ideas": [{"term": t, "meaning": m, "exampleTex": e} for t, m, e in L["ideas"]],
            "tips": [{"title": t, "text": x} for t, x in L["tips"]],
            "examples": [example(e) for e in L["examples"]],
            "sets": [{"code": s["code"], "title": s["title"], "sec": s.get("sec", ""), "ext": bool(s.get("ext")),
                      "cols": s["cols"], "h": s["h"], "intro": s.get("intro"), "kind": s.get("kind"),
                      "items": [qa(it) for it in s["items"]]} for s in L["sets"]],
            "challenges": [{"title": c["title"], "sec": c.get("sec", ""), "stem": c["stem"],
                            "versions": [qa(c["fmt"](v), ()) for v in c["versions"]]} for c in L["challenges"]],
            "repeat": [{"skill": skill, "rounds": [{"qTex": q, "aTex": a} for q, a in zip(qs, ans)]}
                       for skill, qs, ans in L["repeat"]],
            "homework": [qa(h, ("lay",)) for h in L["homework"]],
        })
        if L.get("refs") or L.get("focus"):
            lessons[-1]["refs"] = L.get("refs") or L["focus"]
        if L.get("short"):
            lessons[-1]["short"] = L["short"]
        games = (L.get("games") or []) + extra_games.get(L["n"], [])
        if games:
            lessons[-1]["games"] = [game(g) for g in games]
        if any(L.get("repeat_lay") or []):
            lessons[-1]["repeatLay"] = L["repeat_lay"]

    pack = {
        "_generated": "Generated by scripts/packs/export_pack.py from data.py. Do not edit by hand.",
        "id": args.id, "weekStart": args.week_start, "week": args.week, "title": args.title,
        "chapters": args.chapters, "quizMinutes": args.quiz_minutes,
        "coreTotal": getattr(data, "CORE_TOTAL", None) or data.TOTAL, "extTotal": getattr(data, "EXT_TOTAL", 0),
        "lessons": lessons,
        "quiz": [quiz_q(q) for q in data.QUIZ],
    }
    if getattr(data, "WARMUP", None):
        pack["warmup"] = [{"q": w["q"], "a": w["a"], "mod": w["mod"]} for w in data.WARMUP]
    if args.meta:
        with open(args.meta, encoding="utf-8") as f:
            pack.update(json.load(f))
    with open(args.out, "w", encoding="utf-8") as f:
        json.dump(pack, f, ensure_ascii=False, indent=1)
        f.write("\n")
    n_items = sum(len(s["items"]) for L in lessons for s in L["sets"])
    print(f"{args.out}: {len(lessons)} lessons, {n_items} practice questions, quiz {len(pack['quiz'])} questions")


if __name__ == "__main__":
    main()
