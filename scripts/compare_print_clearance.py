"""Compare clearance from a shared physical edge, using measured ink extents.

Use one row per field and size. Values are in millimetres, in the same scale.
This compares the two specimens, it cannot establish a printer's tolerance.
"""
import json
from pathlib import Path
import math
import sys


def gap_profile(columns, thresholds, characters):
    """Measure blank columns between distinct bright glyph runs, in pixels.

    Pass the maximum sample in each column of a tightly cropped glyph strip.
    Ambiguous run counts are reported as None, never interpreted as a pass.
    """
    if type(characters) is not int or characters < 2 or not columns or not thresholds:
        raise ValueError("supply column peaks, thresholds and at least two glyphs")
    if any(type(v) is not int or not 0 <= v <= 255 for v in columns):
        raise ValueError("expected 8-bit column peaks")
    result = {}
    for cut in thresholds:
        if type(cut) is not int or not 1 <= cut <= 255 or cut in result:
            raise ValueError("expected distinct thresholds in 1..255")
        spans = []
        for pos, value in enumerate(columns):
            if value < cut:
                continue
            if spans and spans[-1][1] == pos:
                spans[-1][1] += 1
            else:
                spans.append([pos, pos + 1])
        result[cut] = ([right[0] - left[1] for left, right in zip(spans, spans[1:])]
                       if len(spans) == characters else None)
    return result


def compare(rows):
    if not isinstance(rows, list) or not rows:
        raise ValueError("expected measured fields")
    result = {}
    for item in rows:
        name = item["field"]
        if not isinstance(name, str) or not name.strip() or name.strip() in result:
            raise ValueError("distinct field names required")
        a, b = item["before"], item["after"]
        if any(not isinstance(x, list) or len(x) != 2 for x in (a, b)):
            raise ValueError("each observation needs ink height and clearance")
        if any(type(t) not in (float, int) or not math.isfinite(t) for t in a+b):
            raise ValueError("use finite numeric measurements")
        if min(a[0], b[0]) <= 0:
            raise ValueError("ink height must be positive")
        result[name.strip()] = dict(height_change_mm=round(b[0]-a[0], 5),
                                    clearance_change_mm=round(b[1]-a[1], 5),
                                    crosses_edge=b[1]<0,
                                    check_size=b[0]<a[0], check_space=b[1]<a[1])
    return result


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit("usage: compare_print_clearance.py rows.json")
    print(json.dumps(compare(json.loads(Path(sys.argv[1]).read_text(encoding="utf-8-sig"))),
                     ensure_ascii=False, indent=2))
