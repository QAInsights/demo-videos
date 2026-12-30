#!/usr/bin/env python3
"""Search and download openly licensed audio through Openverse."""

import argparse
import json
import re
import sys
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

API = "https://api.openverse.org/v1/audio/"
USER_AGENT = "demo-videos-workspace/1.0 (https://github.com/QAInsights/demo-videos)"


def request_json(url):
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=30) as response:
        return json.load(response)


def slugify(text, fallback="audio"):
    slug = re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")
    return slug[:64] or fallback


def search(query, count, source):
    params = {
        "q": query,
        "page_size": str(count),
        "license": "cc0",
    }
    if source:
        params["source"] = source
    url = API + "?" + urllib.parse.urlencode(params)
    return request_json(url).get("results", [])


def print_results(results):
    for index, item in enumerate(results, 1):
        license_name = f"{item.get('license', 'unknown')} {item.get('license_version', '')}".strip()
        print(f"{index}. {item.get('title') or 'Untitled'}")
        print(f"   creator: {item.get('creator') or 'unknown'}")
        print(f"   license: {license_name} · {item.get('license_url') or 'no license URL'}")
        print(f"   source: {item.get('foreign_landing_url') or item.get('url')}")
        print(f"   file: {item.get('url')}")


def license_note(item, downloaded_name):
    lines = [
        f"# License note for `{downloaded_name}`",
        "",
        f"- Title: {item.get('title') or 'Untitled'}",
        f"- Creator: {item.get('creator') or 'unknown'}",
        f"- Creator URL: {item.get('creator_url') or 'unknown'}",
        f"- Source: {item.get('foreign_landing_url') or 'unknown'}",
        f"- License: {item.get('license') or 'unknown'} {item.get('license_version') or ''}".rstrip(),
        f"- License URL: {item.get('license_url') or 'unknown'}",
        f"- Openverse ID: {item.get('id') or 'unknown'}",
        f"- Download date (UTC): {datetime.now(timezone.utc).date().isoformat()}",
        "",
        "Verify the license again before publishing a video that uses this file.",
    ]
    return "\n".join(lines) + "\n"


def download(results, output_dir):
    output_dir.mkdir(parents=True, exist_ok=True)
    written = []
    for index, item in enumerate(results, 1):
        file_url = item.get("url")
        if not file_url:
            continue
        if item.get("license") != "cc0":
            raise ValueError(f"Refusing non-CC0 audio: {item.get('title') or 'Untitled'}")
        ext = Path(urllib.parse.urlparse(file_url).path).suffix or ".mp3"
        item_id = (item.get("id") or "unknown")[:8]
        name = f"{index:02d}-{slugify(item.get('title') or 'untitled')}-{item_id}{ext}"
        target = output_dir / name
        req = urllib.request.Request(file_url, headers={"User-Agent": USER_AGENT})
        with urllib.request.urlopen(req, timeout=60) as response:
            target.write_bytes(response.read())
        note = target.with_suffix(target.suffix + ".license.md")
        note.write_text(license_note(item, target.name), encoding="utf-8")
        written.append(target)
        print(f"downloaded: {target}")
        print(f"license: {note}")
    return written


def main():
    parser = argparse.ArgumentParser(
        description="Search openly licensed audio through Openverse. Freesound is the default provider because it is a free SFX source indexed by Openverse."
    )
    parser.add_argument("query", help="search words, for example: whoosh transition")
    parser.add_argument("--count", type=int, default=5, help="number of results, default 5")
    parser.add_argument(
        "--source",
        default="freesound",
        help="Openverse provider, default freesound; use 'any' to search every provider",
    )
    parser.add_argument("--download", metavar="DIR", help="download results into DIR with license notes")
    args = parser.parse_args()

    if args.count < 1 or args.count > 20:
        parser.error("--count must be between 1 and 20")
    source = None if args.source.lower() == "any" else args.source
    try:
        results = search(args.query, args.count, source)
    except Exception as error:
        print(f"Openverse search failed: {error}", file=sys.stderr)
        return 1
    if not results:
        print("No results.")
        return 1
    print_results(results)
    if args.download:
        try:
            download(results, Path(args.download))
        except Exception as error:
            print(f"Download failed: {error}", file=sys.stderr)
            return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
