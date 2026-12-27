"""Make the picture that appears when someone shares a link to a page.

python3 scripts/share-cards.py          makes public/assets/images/share/<page>.jpg (needs Google Chrome)
python3 scripts/share-cards.py preview  checks every page in out/ and writes share-preview.html (run it after a build)

A new page needs a new entry in CARDS. Without it, the build stops with "Missing asset version".
"""
import html
import re
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SHARE = ROOT / "public/assets/images/share"
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
SITE = "https://gauravsharma.cc"


def text(title, line="", size=84, width=1072, line_size=36):
    line = f'<p style="font-size:{line_size}px">{line}</p>' if line else ""
    return f'<div class="text" style="width:{width}px"><h1 style="font-size:{size}px">{title}</h1>{line}</div>'


def picture(name, left, top, width):
    return f'<img src="assets/images/{name}.webp" style="left:{left}px;top:{top}px;width:{width}px">'


def wide(name, title, line, top=214):
    """A wide screenshot that runs off the bottom of the card."""
    return "peach top", picture(f"projects/{name}", 0, top, 1200) + text(title, line, 68, line_size=32)


def steps():
    blocks = [(108, 110), (96, 190), (150, 280), (150, 380)]
    return '<div class="steps">' + "".join(f'<i style="width:{w}px;height:{h}px"></i>' for w, h in blocks) + "</div>"


def bars():
    return '<div class="bars">' + "".join(f'<b><i style="width:{n * 13}px"></i>{n}%</b>' for n in (18, 65)) + "</div>"


def shirt():
    path = re.search(r'path = "([^"]+)"', (ROOT / "components/Jersey/index.js").read_text())[1]
    return f'<svg class="shirt" viewBox="0 0 256 256"><path d="{path}"/><text x="128" y="150">93</text></svg>'


def phones():
    names = ("wavify", "skying", "this-day-that-year")
    return "".join(picture(f"projects/small/{name}", 462 + i * 222, 24 + i * 62, 316) for i, name in enumerate(names))


CARDS = {
    "home": ("gray plain", '<img class="me" src="assets/images/portrait.webp">'
             + text("Hey, I'm Gaurav Sharma.", "Associate Product Manager at Paytm, building <mark>AI agents that book your tickets while you just talk</mark>.", 80, 610, 35)),
    "experience": ("blue", steps() + text("My experience, so far", "From intern at Times Internet to voice AI agents at Paytm.", 78, 500, 34)),
    "about": ("pink", picture("seo/gaurav", 570, 0, 630) + text("A little more about me", "Music, clouds, small apps, and what I'm like to work with.", 78, 450, 34)),
    "contact": ("yellow", text("Let's talk", "There's no wrong reason to say hello.", 200, 1072, 44)),
    "case-studies": ("green", text("The problem, what I did, and <mark>what came of it</mark>", "Eight product case studies", 88)),
    "case-studies-defence-hq": ("green", '<div class="globe"></div>' + text("Defence HQ", "The world's conflicts on one map, built in three days.", 78, 440, 36)),
    "case-studies-toi-app-games-funnel-optimization": ("green", bars() + text("Players who finish and come back", "Times of India App, over eight months", 56, line_size=32)),
    "case-studies-how-people-book-flights": ("green", text("Price or trust?", "How three people choose where to book a flight.", 150, line_size=42)),
    "case-studies-whos-that-ipl-game": ("green", shirt() + text("Who's That?", "An IPL game that failed, and what we learned from it.", 92, 500, 36)),
    "case-studies-consumer-app-retention": ("green", text("+13%", "Overall app retention, with games that give people a good reason to come back", 220, 1000, 42)),
    "case-studies-toi-app-homepage-redesign": ("green", text("Helping readers <mark>find their story faster</mark> on a very busy front page", "TOI App homepage redesign", 82)),
    "case-studies-news-personalization-product-operations": ("green", text("Turning what readers do into <mark>stories they are more likely to care about</mark>", "News personalisation", 78)),
    "case-studies-et-markets-toi-app-integration": ("green", text("Giving readers who follow the markets <mark>a home inside the Times of India App</mark>", "ET Markets in the TOI App", 78)),
    "projects": ("peach", phones() + text("Things I've built", "Apps for music, skies, history and more.", 84, 400)),
    "projects-wavify": ("peach", picture("projects/wavify", 332, -8, 1040) + text("Wavify", "It blends one song into the next, like a DJ.", 96, 440, 38)),
    "projects-skying": wide("skying", "Skying", "Is tonight's sky worth going outside for?"),
    "projects-this-day-that-year": wide("this-day-that-year", "This Day That Year", "What happened on this day, for all 366 days of the year."),
    "projects-geet-ify": ("peach", picture("projects/Geet-Ify", 350, -10, 1040) + text("Geet-Ify", "A music app that suggests songs as you type.", 96, 520, 38)),
    "projects-shoe-store": wide("E-commerce", "Shoe-ping", "A full online shoe store, from the first browse to the final order."),
    "projects-sehat-sutra-ai": wide("sehatsutraAi", "SehatSutra AI", "An idea for cheaper, easier healthcare, with some help from AI."),
    "projects-news-app": wide("news-app", "News App", "The latest headlines from many sources, neatly sorted."),
    "projects-weather-app": wide("weather-app", "Weather App", "Type a city, get the weather. That's the whole app."),
    "projects-snake-game": ("peach", picture("projects/snake-game", 470, -60, 1200) + text("Snake Game", "Eat, grow, and try not to bite yourself.", 84, 430, 38)),
}

STYLE = """
@font-face { font-family: Onest; src: url(assets/fonts/Onest-latin.woff2); font-weight: 100 900; }
* { box-sizing: border-box; margin: 0; }
body { width: 1200px; font-family: Onest; }
.card { position: relative; width: 1200px; height: 630px; overflow: hidden; padding: 52px 64px 108px; /* X writes the page title over the bottom of the card */ display: flex; flex-direction: column; justify-content: space-between; background: var(--bg); color: var(--fg); }
.gray { --bg: #f1f1f0; --fg: #1c1c1b; --mark: #ffe27a; } .yellow { --bg: #ffe27a; --fg: #1c1c1b; }
.blue { --bg: #2352e0; --fg: #fff; } .pink { --bg: #c81e6b; --fg: #fff; } .green { --bg: #0a7a43; --fg: #fff; --mark: #c4ecd3; }
.peach { --bg: #ffd9c4; --fg: #1c1c1b; }
.card > img { position: absolute; }
.who { position: relative; z-index: 1; display: flex; align-items: center; gap: 16px; font-size: 30px; font-weight: 600; letter-spacing: -.02em; }
.who img { width: 60px; border-radius: 50%; border: 4px solid var(--fg); background: #fff; }
.top { justify-content: flex-start; gap: 16px; padding-top: 36px; } .top .who { font-size: 26px; } .top .who img { width: 48px; border-width: 3px; }
.plain { justify-content: center; } .plain .who { display: none; }
.text { position: relative; z-index: 1; }
h1 { font-weight: 600; letter-spacing: -.035em; line-height: 1.08; text-wrap: balance; }
p { margin-top: 20px; line-height: 1.35; text-wrap: balance; } .top p { margin-top: 6px; }
mark { background: var(--mark); color: #1c1c1b; border-radius: 12px; padding: 0 .1em; margin: 0 -.06em; -webkit-box-decoration-break: clone; box-decoration-break: clone; }
h1:has(mark) { line-height: 1.27; }
.card > img[src*="small/"] { clip-path: inset(5% 15.9% 5.2% round 36px); }
.card > .me { right: 64px; top: 111px; width: 408px; border-radius: 50%; border: 9px solid #1c1c1b; }
.steps { position: absolute; right: 64px; bottom: 0; display: flex; align-items: flex-end; gap: 10px; }
.steps i { border-radius: 24px 24px 0 0; background: #ffffff3d; } .steps i:last-child { background: #fff; position: relative; }
.steps i:last-child::after { content: ""; position: absolute; left: 50%; top: -72px; width: 48px; height: 48px; margin-left: -24px; border-radius: 50%; background: #ffe27a; }
.bars { position: absolute; left: 64px; top: 148px; } .bars b { display: flex; align-items: center; gap: 22px; height: 108px; margin-bottom: 14px; font-size: 104px; font-weight: 600; letter-spacing: -.04em; }
.bars i { height: 100%; border-radius: 18px; background: #c4ecd3; } .bars b:first-child { opacity: .75; }
.shirt { position: absolute; right: 40px; top: 20px; width: 560px; fill: #c4ecd3; } .shirt text { font-size: 62px; font-weight: 700; letter-spacing: -.04em; text-anchor: middle; fill: #0a7a43; }
.globe { position: absolute; right: -170px; top: -95px; width: 824px; height: 824px; border-radius: 50%; background: #fff url(assets/images/defence-hq.webp) -228px -45px / 1280px; }
"""


def make():
    who = '<div class="who"><img src="assets/images/portrait.webp">Gaurav Sharma</div>'
    body = "".join(f'<div class="card {look}">{who}{content}</div>' for look, content in CARDS.values())
    page = f'<!doctype html><meta charset="utf-8"><base href="{(ROOT / "public").as_uri()}/"><style>{STYLE}</style>{body}'
    SHARE.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as folder:
        source, shot = Path(folder, "cards.html"), Path(folder, "cards.png")
        source.write_text(page)
        subprocess.run(
            [CHROME, "--headless=new", "--hide-scrollbars", "--allow-file-access-from-files", "--force-device-scale-factor=1", f"--user-data-dir={folder}/profile",
             "--virtual-time-budget=4000", f"--window-size=1200,{630 * len(CARDS)}", f"--screenshot={shot}", source.as_uri()],
            check=True, capture_output=True, timeout=60,
        )
        sheet = Image.open(shot).convert("RGB")
    assert sheet.size == (1200, 630 * len(CARDS)), sheet.size
    for index, name in enumerate(CARDS):
        sheet.crop((0, 630 * index, 1200, 630 * (index + 1))).save(SHARE / f"{name}.jpg", quality=88, optimize=True, subsampling=0)
    print(len(CARDS), "cards")


def preview():
    """Read the finished pages, so that this shows what other apps will read."""
    items, seen = "", set()
    for file in sorted((ROOT / "out").rglob("*.html"), key=lambda f: list(CARDS).index(name_of(f)) if name_of(f) in CARDS else -1):
        if file.name == "404.html":
            continue
        source = file.read_text()
        tag = lambda key: html.unescape(re.search(rf'<meta (?:property|name)="{key}"[^>]*? content="([^"]*)"', source)[1])
        name, image = name_of(file), tag("og:image")
        picture_file = ROOT / "out" / image.removeprefix(f"{SITE}/").split("?")[0]
        assert picture_file.stem == name and Image.open(picture_file).size == (1200, 630), (file, image)
        assert tag("twitter:image") == image and image.startswith(SITE), file
        seen.add(name)
        title, desc, url = (html.escape(tag(key)) for key in ("og:title", "og:description", "og:url"))
        items += f"""<li><a class="link" href="public/assets/images/share/{name}.jpg"><span class="site">Gaurav Sharma</span><span class="shot"><img src="public/assets/images/share/{name}.jpg" width="1200" height="630" alt="" loading="lazy"><b class="over">{title}</b></span>
<span class="words"><b class="title">{title}</b><span class="desc">{desc}</span><span class="domain">gauravsharma.cc</span></span></a><p>{url.removeprefix(SITE).strip("/") or "Home page"}</p></li>"""
    assert seen == set(CARDS), seen ^ set(CARDS)
    apps = "".join(f'<label><input type="radio" name="app" value="{app}"{" checked" * (app == "WhatsApp")}>{app}</label>' for app in ("WhatsApp", "LinkedIn", "X", "Slack"))
    (ROOT / "share-preview.html").write_text(
        f"""<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Link previews</title><style>{PREVIEW}</style>
<header><h1>Link previews</h1><p>What people see when you share each page. Choose an app.</p><fieldset><legend>App</legend>{apps}</fieldset></header><ul>{items}</ul></html>"""
    )
    print(len(seen), "pages checked, share-preview.html written")


def name_of(file):
    path = file.relative_to(ROOT / "out").with_suffix("").as_posix()
    return "home" if path == "index" else path.replace("/", "-")


PREVIEW = """
@font-face { font-family: Onest; src: url(public/assets/fonts/Onest-latin.woff2); font-weight: 100 900; }
:root { color-scheme: light dark; --bg: #f1f1f0; --ink: #1c1c1b; --soft: #5b5c5a; --card: #fff; --line: #d3d3d0; --chat: #d9fdd3; --blue: #1264a3; }
@media (prefers-color-scheme: dark) { :root { --bg: #171716; --ink: #eeeeec; --soft: #a7a8a5; --card: #232322; --line: #444442; --chat: #0b4b3e; --blue: #7fb8ea; } }
* { box-sizing: border-box; margin: 0; }
body { padding: 0 max(22px, 4vw) 80px; background: var(--bg); color: var(--ink); font: 16px/1.4 Onest, system-ui, sans-serif; }
header { position: sticky; top: 0; z-index: 1; padding: 28px 0 18px; background: var(--bg); } h1 { font-size: 34px; letter-spacing: -.025em; } header p { color: var(--soft); }
fieldset { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; padding: 0; border: 0; } legend { position: absolute; clip-path: inset(50%); }
label { padding: 9px 18px; border-radius: 14px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); cursor: pointer; } label:has(:checked) { background: var(--ink); color: var(--bg); }
label:has(:focus-visible) { outline: 3px solid var(--blue); outline-offset: 2px; } input { position: absolute; opacity: 0; }
ul { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 340px), 1fr)); gap: 40px 28px; margin-top: 14px; padding: 0; list-style: none; } li { min-width: 0; } li p { margin-top: 10px; color: var(--soft); font-size: 14px; overflow-wrap: anywhere; }
.link { display: block; overflow: hidden; border-radius: 12px; color: inherit; text-decoration: none; background: var(--card); font-family: system-ui, sans-serif; }
.shot { position: relative; display: block; } img { display: block; width: 100%; height: auto; } .words { display: block; padding: 10px 12px 12px; }
.title, .desc { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; } .title { font-size: 15px; line-height: 1.3; }
.desc { margin-top: 3px; font-size: 13px; color: var(--soft); } .domain { display: block; margin-top: 4px; font-size: 12px; color: var(--soft); } .site, .over { display: none; }
body:has([value=WhatsApp]:checked) .link { padding: 4px; background: var(--chat); } body:has([value=WhatsApp]:checked) img { border-radius: 9px 9px 0 0; } body:has([value=WhatsApp]:checked) .words { padding: 8px 8px 6px; background: color-mix(in srgb, var(--ink) 6%, transparent); border-radius: 0 0 9px 9px; }
body:has([value=LinkedIn]:checked) .link { border-radius: 8px; box-shadow: 0 0 0 1px var(--line); } body:has([value=LinkedIn]:checked) .desc { display: none; }
body:has([value=X]:checked) .link { background: none; border-radius: 0; } body:has([value=X]:checked) img { border-radius: 16px; box-shadow: 0 0 0 1px var(--line); } body:has([value=X]:checked) :is(.title, .desc) { display: none; }
body:has([value=X]:checked) .over { display: block; position: absolute; left: 12px; bottom: 12px; max-width: calc(100% - 24px); padding: 1px 6px; border-radius: 4px; overflow: hidden; background: #000000c4; color: #fff; font-size: 13px; font-weight: 400; white-space: nowrap; text-overflow: ellipsis; } body:has([value=X]:checked) .words { padding: 4px 2px; } body:has([value=X]:checked) .domain::before { content: "From "; }
body:has([value=Slack]:checked) .link { display: flex; flex-direction: column; padding-left: 14px; border-left: 4px solid var(--line); border-radius: 0; background: none; } body:has([value=Slack]:checked) .site { display: block; font-weight: 700; font-size: 14px; } body:has([value=Slack]:checked) .words { order: 1; padding: 0 0 8px; } body:has([value=Slack]:checked) .shot { order: 2; } body:has([value=Slack]:checked) img { border-radius: 8px; } body:has([value=Slack]:checked) .title { color: var(--blue); } body:has([value=Slack]:checked) .desc { color: inherit; } body:has([value=Slack]:checked) .domain { display: none; }
"""

if __name__ == "__main__":
    preview() if "preview" in sys.argv else make()
