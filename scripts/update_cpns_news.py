#!/usr/bin/env python3
"""Refresh the static CPNS news snapshot from the official BKN newsroom API."""

import json
import re
from datetime import datetime, timedelta, timezone
from html.parser import HTMLParser
from pathlib import Path
from urllib.error import URLError
from urllib.request import Request, urlopen


ROOT = Path(__file__).resolve().parent.parent
OUTPUT = ROOT / "cpns-news-data.js"
SOURCE = "https://www.bkn.go.id/wp-json/wp/v2/posts?search=CPNS&per_page=20&_fields=date,link,title,excerpt"
HEADERS = {"Accept": "application/json", "User-Agent": "CPNS-2026-news-snapshot/1.0"}


class TextExtractor(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.parts = []

    def handle_data(self, data):
        self.parts.append(data)


def extract_text(value):
    parser = TextExtractor()
    parser.feed(value or "")
    return re.sub(r"\s+", " ", " ".join(parser.parts)).strip()


def main():
    request = Request(SOURCE, headers=HEADERS)
    try:
        with urlopen(request, timeout=30) as response:
            if response.status != 200:
                raise RuntimeError(f"BKN newsroom API returned HTTP {response.status}.")
            posts = json.load(response)
    except (URLError, TimeoutError) as error:
        raise RuntimeError(f"Could not retrieve the official BKN newsroom feed: {error}") from error

    if not isinstance(posts, list):
        raise RuntimeError("The official BKN newsroom API returned an unexpected response.")

    items = []
    for post in posts:
        if not isinstance(post, dict):
            continue
        title_data = post.get("title")
        excerpt_data = post.get("excerpt")
        title = extract_text(title_data.get("rendered", "") if isinstance(title_data, dict) else "")
        excerpt = extract_text(excerpt_data.get("rendered", "") if isinstance(excerpt_data, dict) else "")
        date = post.get("date", "")
        link = post.get("link", "")
        if not isinstance(date, str) or not date.startswith("2026-"):
            continue
        content = f"{title} {excerpt}"
        if not re.search(r"cpns|casn|calon pegawai negeri sipil", content, re.IGNORECASE):
            continue
        if not re.search(r"pendaftaran|rekrutmen|seleksi|skd|skb|jadwal|formasi|pelamar|hoaks|poster", content, re.IGNORECASE):
            continue
        if not isinstance(link, str) or not link.startswith("https://www.bkn.go.id/"):
            continue
        items.append({
            "date": date,
            "link": link,
            "title": title,
            "excerpt": excerpt[:260].rstrip(),
        })

    items.sort(key=lambda item: item["date"], reverse=True)
    items = items[:6]
    if not items:
        raise RuntimeError("No relevant 2026 BKN CPNS/CASN items were returned; keeping the existing snapshot.")

    checked_at = datetime.now(timezone.utc).astimezone(timezone(timedelta(hours=7))).isoformat(timespec="seconds")
    snapshot = {"checked_at": checked_at, "source": SOURCE, "items": items}
    OUTPUT.write_text(
        "window.CPNS_BKN_NEWS_SNAPSHOT = "
        + json.dumps(snapshot, ensure_ascii=False, separators=(",", ":"))
        + ";\n",
        encoding="utf-8",
    )
    print(f"Wrote {len(items)} dated BKN CPNS/CASN news items to {OUTPUT.name} (checked {checked_at}).")


if __name__ == "__main__":
    main()
