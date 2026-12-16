"""Run 'python3 profile_stats.py' to refresh the two profile cards from public GitHub data.

Counts plain test()/it() declarations (not test runs or coverage) in the three
featured projects. Language totals include only application source by byte size.
Uses the Python standard library. No login, tracker, or scheduled workflow.
"""

from collections import Counter
from datetime import date
from html import escape
import json
from pathlib import Path
import re
from urllib.request import urlopen

ROOT = Path(__file__).resolve().parent
PROJECTS = {
    "WebGL-Shader-Playground": ("Shader Playground", "#0ca89b"),
    "NoteFlow-Agent-Hackathon-2026": ("NoteFlow Agent", "#4888f4"),
    "music-visualizer-studio": ("Music Visualizer", "#9766df"),
}
ICONS = {
    "WebGL-Shader-Playground": "M1 5 9 1 17 5 17 14 9 18 1 14Z M1 5 9 9 17 5 M9 9V18",
    "NoteFlow-Agent-Hackathon-2026": "M3 1H12L16 5V17H3Z M6 7H10 M6 11L8 13 13 8",
    "music-visualizer-studio": "M1 7V11 M5 4V14 M9 1V17 M13 5V13 M17 7V11",
}
LANGUAGES = {
    "TypeScript": ("#3981df", ("ts", "tsx")),
    "CSS": ("#9465dc", ("css",)),
    "JavaScript": ("#efb32e", ("js", "mjs")),
    "GLSL": ("#0fafa1", ("vert", "frag", "glsl")),
    "HTML": ("#f17255", ("html",)),
}
EXTENSIONS = {ext: lang for lang, (_, exts) in LANGUAGES.items() for ext in exts}
APP = ("src/", "app/", "lib/", "hackathon-agent/", "db/", "worker/")
EXCLUDE = ("src/public/", "src/test/")
TEST_FILE = re.compile(r"\.test\.(?:tsx?|m?js)$")
TEST_CASE = re.compile(r"^\s*(?:test|it)\s*\(", re.MULTILINE)


def read(url):
    with urlopen(url, timeout=20) as response:
        return response.read().decode("utf-8")


def measure():
    tests, sizes, revisions = {}, Counter(), []
    for repo in PROJECTS:
        api = f"https://api.github.com/repos/Dollars7/{repo}"
        sha = json.loads(read(f"{api}/commits/main"))["sha"]
        tree = json.loads(read(f"{api}/git/trees/{sha}?recursive=1"))
        if tree.get("truncated"):
            raise ValueError(f"Incomplete tree for {repo}")
        revisions.append(f"{repo}@{sha}")
        tests[repo] = 0
        for entry in tree["tree"]:
            if entry["type"] != "blob":
                continue
            path = entry["path"]
            if TEST_FILE.search(path) and path.startswith(("tests/", "src/")):
                code = read(f"https://raw.githubusercontent.com/Dollars7/{repo}/{sha}/{path}")
                tests[repo] += len(TEST_CASE.findall(code))
            elif path.startswith(APP) and not path.startswith(EXCLUDE):
                lang = EXTENSIONS.get(path.split(".")[-1])
                if lang and not path.endswith(".d.ts"):
                    sizes[lang] += entry["size"]
        if not tests[repo]:
            raise ValueError(f"Check test paths in {repo}")
    return tests, sizes, revisions


def label(x, y, value, style="", anchor="start"):
    return (f'<text x="{x}" y="{y}" class="{style}" text-anchor="{anchor}">'
            f'{escape(str(value))}</text>')


def card(title, info, drawing, revisions):
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="372" height="190"
    viewBox="0 0 372 190" role="img" aria-labelledby="title desc">
<title id="title">{escape(title)}</title>
<desc id="desc">{escape(info)}</desc>
<!-- {' '.join(revisions)} -->
<style>
  text {{ font: 14px -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif; fill: #233454 }}
  .heading {{ font-size: 17px; font-weight: 700; fill: #112b4c }}
  .value {{ font-weight: 600; font-variant-numeric: tabular-nums }}
  .note {{ font-size: 12px; fill: #536880 }}
  .panel {{ fill: #f8faff; stroke: #d9e2ef }}
  .track {{ fill: #e2eaf5 }}
  @media (prefers-color-scheme: dark) {{
    text, .heading {{ fill: #e4edff }}
    .note {{ fill: #a8bad1 }}
    .panel {{ fill: #131d2c; stroke: #30405a }}
    .track {{ fill: #273855 }}
  }}
</style>
<rect class="panel" x=".5" y="3.5" width="371" height="183" rx="14"/>
{label(21, 34, title, "heading")}
{drawing}
</svg>
'''


def test_chart(tests, revisions):
    total = sum(tests.values())
    rows, descriptions = [], []
    for i, (repo, count) in enumerate(tests.items()):
        name, color = PROJECTS[repo]
        y = 87 + i * 35
        width = 133 * count / max(tests.values())
        icon = (f'<path transform="translate(20 {y-14})" d="{ICONS[repo]}" '
                f'stroke="{color}" fill="none" stroke-width="1.6" '
                'stroke-linejoin="round" stroke-linecap="round"/>')
        rows += [icon, label(47, y, name),
                 f'<rect class="track" x="184" y="{y-9}" width="133" height="8" rx="4"/>',
                 f'<rect fill="{color}" x="184" y="{y-9}" width="{width:.2f}" height="8" rx="4"/>',
                 label(350, y, count, "value", "end")]
        descriptions.append(f"{name} {count}")
    subtitle = f"{total} test cases across {len(tests)} repositories"
    rows.append(label(21, 55, subtitle, "note"))
    return card("Tests by project", ", ".join(descriptions), "\n".join(rows), revisions)


def language_chart(sizes, revisions, today):
    if len(sizes) > 6 or not sizes:
        raise ValueError("Check the language legend")
    total = sum(sizes.values())
    parts = [label(21, 55, f"Application code by file size  ·  {today:%b %Y}", "note"),
             '<clipPath id="bar"><rect x="21" y="70" width="330" height="11" rx="5.5"/></clipPath>']
    offset, descriptions = 0, []
    for i, (lang, size) in enumerate(sizes.most_common()):
        color = LANGUAGES[lang][0]
        x, y = 26 + (i % 2) * 180, 108 + (i // 2) * 26
        width = 330 * size / total
        pct = f"{size/total:.1%}"
        parts += [f'<rect x="{21+offset:.2f}" y="70" width="{width:.2f}" height="11" fill="{color}" clip-path="url(#bar)"/>',
                  f'<circle cx="{x}" cy="{y-5}" r="5" fill="{color}"/>',
                  label(x+12, y, lang), label(x+145, y, pct, "value", "end")]
        offset += width
        descriptions.append(f"{lang} {pct}")
    return card("Source languages", ", ".join(descriptions), "\n".join(parts), revisions)


def main():
    tests, sizes, revisions = measure()
    charts = {"tests.svg": test_chart(tests, revisions),
              "languages.svg": language_chart(sizes, revisions, date.today())}
    for path, svg in charts.items():
        (ROOT / path).write_text(svg, encoding="utf-8")


if __name__ == "__main__":
    main()
