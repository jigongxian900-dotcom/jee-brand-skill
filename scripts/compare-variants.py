"""Review paired brand variants on the original job and a changed application.

Input JSON array of at least two cases. Each has a unique case name, an issue flag
and three independent ballot objects. Rating order is documented in design-direction.md.
Scores are decimals in [0,10] with at most one decimal place. No rounding for decisions.
"""
from decimal import Decimal
import json
import sys
from pathlib import Path


def score(row):
    if not isinstance(row, list) or len(row) != 7:
        raise ValueError("expected aesthetics plus six ratings")
    result = []
    for x in row:
        if type(x) not in (int, float, Decimal):
            raise ValueError("numeric scores required")
        v = Decimal(str(x)) * 10
        if not v.is_finite() or not 0 <= v <= 100 or v != int(v):
            raise ValueError("use 0 to 10 with at most one decimal")
        result.append(int(v))
    return result


def evaluate(cases):
    if not isinstance(cases, list) or len(cases) < 2:
        raise ValueError("pair the original job with at least one transfer")
    result = {}
    for case in cases:
        key = case["case"]
        issue = case["issue"]
        votes = case["votes"]
        if not isinstance(key, str) or not key.strip() or key in result or type(issue) is not bool:
            raise ValueError("distinct cases and a boolean issue flag required")
        if len(votes) != 3 or len({v["judge"] for v in votes}) != 3:
            raise ValueError("three distinct judges required")
        for v in votes:
            if not str(v["judge"]).strip() or v["pick"] not in ("old", "new", "tie"):
                raise ValueError("invalid ballot")
        old, new = ([sum(c) for c in zip(*(score(v[k]) for v in votes))] for k in ("old", "new"))
        wins = sum(v["pick"] == "new" for v in votes)
        drops = [i for i, (a, b) in enumerate(zip(old, new)) if b < a]
        result[key] = dict(wins=wins, declines=drops, retain_change=wins >= 2 and not drops and not issue,
                           old_total_tenths=old, new_total_tenths=new)
    return dict(adopt=all(v["retain_change"] for v in result.values()), cases=result)


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit("usage: compare-variants.py cases.json")
    rows = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8-sig"), parse_float=Decimal)
    print(json.dumps(evaluate(rows), ensure_ascii=False, indent=2))
