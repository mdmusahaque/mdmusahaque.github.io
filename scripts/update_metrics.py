#!/usr/bin/env python3
"""Refreshes data/auto.js: citations and new papers (OpenAlex), peer reviews (ORCID).
If a source fails, the previous value is kept."""
import json, os, re, datetime, difflib, pathlib, urllib.request, urllib.parse

ROOT = pathlib.Path(__file__).resolve().parent.parent
ORCID = "0009-0001-0872-6581"
AUTO = ROOT / "data" / "auto.js"
HEAD = "/* Written automatically by scripts/update_metrics.py */\nwindow.PF = window.PF || {};\nPF.auto = "


def get(url):
    req = urllib.request.Request(url, headers={"Accept": "application/json", "User-Agent": "portfolio-metrics"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.load(r)


def norm(t):
    return re.sub(r"[^a-z0-9]", "", t.lower())


def same(a, b):
    a, b = norm(a), norm(b)
    return a in b or b in a or difflib.SequenceMatcher(None, a, b).ratio() > 0.85


def main():
    data = json.loads(AUTO.read_text().split("PF.auto = ", 1)[1].rstrip().rstrip(";"))
    before = json.dumps(data, sort_keys=True)
    curated = re.findall(r'"title": ("(?:[^"\\]|\\.)*")', (ROOT / "data" / "publications.js").read_text())
    curated = [json.loads(t) for t in curated]

    try:
        params = {"filter": "author.orcid:" + ORCID, "per-page": "200"}
        if os.getenv("OPENALEX_API_KEY"):
            params["api_key"] = os.environ["OPENALEX_API_KEY"]
        works = get("https://api.openalex.org/works?" + urllib.parse.urlencode(params))["results"]
        if works:
            data["citations"] = sum(w.get("cited_by_count", 0) for w in works)
        new = []
        for w in works:
            title = w.get("title")
            url = w.get("doi") or (w.get("primary_location") or {}).get("landing_page_url")
            if not title or not url or not url.startswith("https://"):
                continue
            if any(same(title, t) for t in curated + [n["title"] for n in new]):
                continue
            src = (w.get("primary_location") or {}).get("source") or {}
            new.append({"title": title, "venue": src.get("display_name") or "Preprint",
                        "year": w.get("publication_year"), "url": url, "tags": []})
        if works:
            data["newPublications"] = new
        print("OpenAlex: %d works, %d new" % (len(works), len(new)))
    except Exception as e:
        print("::warning::OpenAlex failed:", e)

    try:
        groups = get("https://pub.orcid.org/v3.0/%s/peer-reviews" % ORCID).get("group", [])
        n = sum(len(pg.get("peer-review-summary", [])[:1]) for g in groups for pg in g.get("peer-review-group", []))
        if n:
            data["peerReviews"] = n
        print("ORCID peer reviews:", n)
    except Exception as e:
        print("::warning::ORCID failed:", e)

    if json.dumps(data, sort_keys=True) != before:
        data["updated"] = datetime.date.today().isoformat()
        AUTO.write_text(HEAD + json.dumps(data, indent=2) + ";\n")


if __name__ == "__main__":
    main()
