# -*- coding: utf-8 -*-
"""Web games for the Grade 6 pack, week of 7 Dec 2026 (one code breaker per lesson).

Every answer is computed here, never typed by hand. Decoys in the key are the common wrong answers
(the same mistakes the lesson warns about), so a wrong method lands on a wrong letter.
Used by: python3 scripts/packs/export_pack.py ... --games scripts/packs/games/g6_2026_12_07.py
"""
import re


def g(n):
    """TeX number with thin-space groups of three (4 567, 3 482 615)."""
    s = f"{n:,}".replace(",", r"\,")
    return s


def T(expr):
    """Python expression to TeX (numbers grouped, * as times, / as divide)."""
    s = re.sub(r"\d+", lambda m: g(int(m.group())), expr)
    return s.replace("*", r"\times").replace("/", r"\div").replace(" ", "")


def V(expr):
    v = eval(expr)  # trusted, local literals only
    assert v == int(v), expr
    return int(v)


def digit_value(n, d):
    s = str(n)
    assert s.count(str(d)) == 1, (n, d)
    return d * 10 ** (len(s) - 1 - s.index(str(d)))


def rnd(n, p):
    return (n + p // 2) // p * p


STEM = "Work out each answer. Find it in the key and write its letter in the box. Read the secret message."


def code_game(title, stem, items, message, decoys, wide=False):
    """items: (question TeX, int answer). Letters of the message (spaces skipped) map onto items in order."""
    letters = [c for c in message if c != " "]
    assert len(letters) == len(items), (message, len(letters), len(items))
    key = {}
    for (q, a), c in zip(items, letters):
        assert key.get(a, c) == c, ("answer clash", a)
        key[a] = c
    for a, c in decoys:
        assert a not in key, ("decoy is a real answer", a)
        key[a] = c
    return dict(kind="code", title=title, stem=stem, items=items, message=message, key=sorted(key.items()), wide=wide)


# Lesson 1: place value
L1 = code_game(
    "Code breaker: place value", STEM,
    [(rf"\text{{Value of the }}6\text{{ in }}{g(3604215)}", digit_value(3604215, 6)),
     (rf"\text{{Value of the }}4\text{{ in }}{g(47302)}", digit_value(47302, 4)),
     (rf"\text{{Value of the }}8\text{{ in }}{g(5180)}", digit_value(5180, 8)),
     (rf"\text{{Value of the }}9\text{{ in }}{g(2915037)}", digit_value(2915037, 9)),
     (rf"{g(4000)}+300+20+5", 4000 + 300 + 20 + 5),
     (rf"{g(10)}\text{{ more than }}{g(4995)}", 4995 + 10),
     (rf"{g(1000)}\text{{ more than }}{g(49600)}", 49600 + 1000),
     (rf"{g(100)}\text{{ less than }}{g(30050)}", 30050 - 100),
     (rf"{g(60000)}+{g(400)}+7", 60000 + 400 + 7),
     (rf"\text{{Value of the }}5\text{{ in }}{g(251036)}", digit_value(251036, 5))],
    "PLACE VALUE",
    # wrong place value (6 000, 4 000, 5 000), adding 100 instead of 1 000 (49 700), 60 000 + 4 000 + 7 (64 007)
    [(6000, "S"), (4000, "M"), (49700, "R"), (5000, "D"), (64007, "K")], wide=True,
)

# Lesson 2: compare, order, round, estimate
L2 = code_game(
    "Code breaker: round it", "Round each number as asked, or estimate by rounding each number to the nearest 10 first. "
    "Find the answer in the key and write its letter in the box. Read the secret message.",
    [(r"47\to\text{nearest }10", rnd(47, 10)),
     (r"865\to\text{nearest }100", rnd(865, 100)),
     (rf"{g(36748)}\to\text{{nearest }}100", rnd(36748, 100)),
     (rf"{g(9965)}\to\text{{nearest }}100", rnd(9965, 100)),
     (rf"{g(7499)}\to\text{{nearest }}{g(1000)}", rnd(7499, 1000)),
     (rf"{g(23500)}\to\text{{nearest }}{g(1000)}", rnd(23500, 1000)),
     (rf"{g(64999)}\to\text{{nearest }}{g(10000)}", rnd(64999, 10000)),
     (r"\text{Estimate }62\times49", 60 * 50),
     (r"\text{Estimate }296+503", 300 + 500),
     (r"\text{Estimate }718-291", 720 - 290)],
    "NEAR ENOUGH",
    # rounding down by mistake, or forgetting the carry
    [(40, "T"), (36800, "S"), (9900, "B"), (8000, "I"), (23000, "D")], wide=True,
)

# Lesson 3: written methods
L3 = code_game(
    "Code breaker: written methods", "Work out each one with a written method on paper. Find the answer in the key and "
    "write its letter in the box. Read the secret message.",
    [(T("345 + 232"), V("345 + 232")),
     (T("4567 + 2875"), V("4567 + 2875")),
     (T("587 - 243"), V("587 - 243")),
     (T("6003 - 2748"), V("6003 - 2748")),
     (T("237 * 6"), V("237 * 6")),
     (T("23 * 12"), V("23 * 12")),
     (T("346 * 27"), V("346 * 27")),
     (T("84 / 4"), V("84 / 4")),
     (T("1856 / 8"), V("1856 / 8")),
     (T("936 / 4"), V("936 / 4")),
     (T("63 * 24"), V("63 * 24")),
     (T("7000 - 2684"), V("7000 - 2684"))],
    "SHOW YOUR WORK",
    # 6003 - 2748 as "bigger digit minus smaller" (4 745), 4567 + 2875 with no carrying (6 332),
    # 346 x 27 and 23 x 12 without the placeholder 0 (3 114, 69)
    [(4745, "X"), (346 * 7 + 346 * 2, "P"), (6332, "N"), (69, "B")],
)
assert 6003 - 2748 == 3255 and 4567 + 2875 == 7442 and 346 * 7 + 346 * 2 == 3114 and 23 * 2 + 23 == 69

# Lesson 4: order of operations
_l4 = ["2 + 3 * 4", "20 - 4 * 3", "(20 - 4) * 3", "36 / (4 + 5) * 7", "45 - 5 * (3 + 4)", "32 / 4 + 3 * 6",
       "18 / 3 * 2", "50 - 6 * (12 - 7) + 10", "7 * 4 - 20 / 5", "(8 + 4) * 3", "64 / (2 + 6)",
       "5 * (11 - 4) + 6", "48 / (2 + 6) * 3"]
L4 = code_game(
    "Code breaker: brackets first", STEM,
    [(T(e), V(e)) for e in _l4],
    "BRACKETS FIRST",
    # working left to right instead: 2+3=5, x4=20 ; 18/(3*2)=3 ; 45-5=40, 40x7=280 ; 32/4=8, +3=11, x6=66
    [(20, "Y"), (3, "N"), (280, "M"), (66, "W")],
)

# Lesson 5: multi-step problems and working backwards
_l5 = [
    (r"20-2\times3", V("20 - 2 * 3")),
    (r"150-(3\times24+2\times15)", V("150 - (3 * 24 + 2 * 15)")),
    (r"18\times24\div6", V("18 * 24 / 6")),
    (rf"{g(1350)}\div12\text{{ (full cartons)}}", 1350 // 12),
    (r"\square\times4-7=33,\ \square", (33 + 7) // 4),
    (r"\square\times3+4=31,\ \square", (31 - 4) // 3),
    (r"\square\times5+6=61,\ \square", (61 - 6) // 5),
    (r"365\div48\text{ (buses needed)}", -(-365 // 48)),
    (r"60-4\times12", V("60 - 4 * 12")),
    (r"40-(3\times4+3\times6)", V("40 - (3 * 4 + 3 * 6)")),
    (r"230\div12\text{ (remainder)}", 230 % 12),
    (r"6+3\times(10-4)", V("6 + 3 * (10 - 4)")),
    (r"72\div8-2\times3", V("72 / 8 - 2 * 3")),
]
L5 = code_game("Code breaker: problem solved", "Work out each answer. For a box question, work backwards to find the number in the box. "
               "Find the answer in the key and write its letter in the box. Read the secret message.", _l5, "PROBLEM SOLVED",
               # 365 / 48 rounded down (7), working forwards on 33 (33x4-7 = 125), 6+3 first then x6 (54)
               [(7, "K"), (125, "T"), (54, "A")], wide=True)

GAMES = {1: [L1], 2: [L2], 3: [L3], 4: [L4], 5: [L5]}

if __name__ == "__main__":
    for n, gs in GAMES.items():
        for gm in gs:
            print(n, gm["message"], [a for _q, a in gm["items"]], gm["key"])
