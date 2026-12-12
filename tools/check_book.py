"""Structural checks for a trusted, unpacked Grid Safety reader. Standard library only."""
import argparse
import json
from pathlib import Path
import re
import sys

parser = argparse.ArgumentParser()
parser.add_argument("folder", type=Path)
parser.add_argument("--pages", type=int, required=True, help="Verified physical PDF page count")
args = parser.parse_args()
root = args.folder
errors = []


def require(ok, message):
    if not ok:
        errors.append(message)


def load(file, name):
    text = (root / file).read_text(encoding="utf-8-sig").strip()
    match = re.fullmatch(r"const\s+" + name + r"\s*=\s*(.*?)\s*;?", text, re.S)
    if not match:
        raise ValueError(f"{file}: expected const {name} = JSON")
    return json.loads(match[1])


def number(n):
    return type(n) in (float, int) and 0 <= n < float("inf")


def label(t):
    return isinstance(t, str) and t.strip() and "�" not in t


def check():
    require(args.pages > 0, "Page count must be positive")
    for f in ["index.html", "reader.js", "study.js", "app.js", "extra.css", "source.pdf"]:
        path = root / f
        require(path.is_file() and path.stat().st_size, f"Missing or empty: {f}")
    for n in range(1, args.pages + 1):
        img = root / "pages" / f"{n}.webp"
        require(img.is_file() and img.read_bytes()[8:12] == b"WEBP", f"Missing or invalid: {img}")
    sections = load("data.js", "sections")
    boxes = load("positions.js", "boxes")
    plates = load("plates.js", "plates")
    require(isinstance(sections, list) and sections, "Empty section list")
    require(isinstance(plates, list), "Expected plate list")
    keys = set()
    for i, (title, groups) in enumerate(sections):
        require(label(title) and groups, f"Invalid section {i}")
        for j, (heading, blocks) in enumerate(groups):
            require(label(heading) and blocks, f"Invalid group {i}-{j}")
            for k, (page, body) in enumerate(blocks):
                key = f"{i}-{j}-{k}"
                keys.add(key)
                require(type(page) is int and 1 <= page <= args.pages, f"{key}: invalid page")
                require(label(body), f"{key}: empty or damaged text")
                require(boxes.get(key), f"{key}: missing coordinates")
                for x, y, right in boxes.get(key, []):
                    require(all(map(number, [x, y, right])) and x < right, f"{key}: invalid line")
    for key in boxes.keys() - keys:
        errors.append(f"Orphan coordinates: {key}")
    for i, (page, side, top, bottom) in enumerate(plates):
        require(type(page) is int and 1 <= page <= args.pages and side in (0, 1)
                and number(top) and number(bottom) and top < bottom, f"Invalid crop {i}")
    print(f"{len(sections)} sections, {len(keys)} blocks, {len(plates)} crops")


try:
    check()
except (OSError, ValueError, TypeError, AttributeError) as exc:
    errors.append(str(exc))
for error in errors[:20]:
    print(error, file=sys.stderr)
if errors:
    sys.exit(f"{len(errors)} issue(s)")
print("Structural checks passed. Visual and editorial review still required.")
