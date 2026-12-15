"""Search the local brand design style catalog without external dependencies."""

import argparse
import json
from pathlib import Path
import re
import unicodedata


def normalize(value):
    return unicodedata.normalize("NFKC", value).casefold().strip()


def find_styles(styles, query="", group=""):
    terms = normalize(query).split()
    group = normalize(group)
    matches = []
    for style in styles:
        if group and group not in normalize(style["group"]):
            continue
        name = normalize(style["name"])
        aliases = normalize(style["aliases"])
        aliases_split = re.split(r"[/、,]", aliases)
        context = normalize(" ".join(style[key] for key in ("definition", "fit", "group")))
        searchable = " ".join((name, aliases, context))
        if not all(term in searchable for term in terms):
            continue
        phrase = normalize(query)
        if phrase and phrase in [name, *(part.strip() for part in aliases_split)]:
            relevance = 100
        else:
            relevance = sum(8 if term in name else 5 if term in aliases else 1 for term in terms)
        matches.append((relevance, style))
    matches.sort(key=lambda match: (-match[0], match[1]["id"]))
    return [style for _, style in matches]


def main():
    parser = argparse.ArgumentParser(description="搜索商用品牌的风格目录")
    parser.add_argument("query", nargs="?", default="", help="风格名、别名或用途")
    parser.add_argument("--group", default="", help="按分组名称检索")
    parser.add_argument("--limit", type=int, default=8)
    args = parser.parse_args()
    if args.limit < 1:
        parser.error("--limit must be positive")
    catalog = Path(__file__).resolve().parent.parent / "references" / "styles.json"
    styles = json.loads(catalog.read_text(encoding="utf-8"))["styles"]
    matches = find_styles(styles, args.query, args.group)
    print(json.dumps(
        {"total": len(matches), "results": matches[:args.limit]},
        ensure_ascii=False,
        indent=2,
    ))


if __name__ == "__main__":
    main()
