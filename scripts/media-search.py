#!/usr/bin/env python3
"""Search and download openly licensed SFX, music, and images.

Sources supported:
  - openverse  : WordPress Openverse API (audio & images; anonymous or OAuth2)
  - wikimedia  : Wikimedia Commons API (audio; free, no API key)
  - archive    : Internet Archive Advanced Search API (audio; free, no API key)
  - freesound  : Freesound API v2 (audio; requires FREESOUND_API_KEY env var)

Uses Python standard library only (zero external dependencies).
"""

from __future__ import annotations

import argparse
import json
import os
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path
from typing import Any

USER_AGENT = "demo-videos-workspace/1.0 (https://github.com/QAInsights/demo-videos)"
TIMEOUT = 20


def _http_get_json(url: str, headers: dict[str, str] | None = None) -> dict[str, Any]:
    req_headers = {"User-Agent": USER_AGENT, "Accept": "application/json"}
    if headers:
        req_headers.update(headers)
    req = urllib.request.Request(url, headers=req_headers)
    with urllib.request.urlopen(req, timeout=TIMEOUT) as resp:
        return json.loads(resp.read().decode("utf-8"))


def _get_openverse_token() -> str | None:
    client_id = os.environ.get("OPENVERSE_CLIENT_ID")
    client_secret = os.environ.get("OPENVERSE_CLIENT_SECRET")
    if not (client_id and client_secret):
        return None
    data = urllib.parse.urlencode(
        {
            "grant_type": "client_credentials",
            "client_id": client_id,
            "client_secret": client_secret,
        }
    ).encode("utf-8")
    req = urllib.request.Request(
        "https://api.openverse.org/v1/auth_tokens/token/",
        data=data,
        headers={
            "User-Agent": USER_AGENT,
            "Content-Type": "application/x-www-form-urlencoded",
        },
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=TIMEOUT) as resp:
        payload = json.loads(resp.read().decode("utf-8"))
        return payload.get("access_token")


def _slugify(name: str, max_len: int = 60) -> str:
    cleaned = re.sub(r"[^a-zA-Z0-9._-]+", "_", name).strip("_")
    return cleaned[:max_len] or "asset"


def _strip_html(text: str | None) -> str:
    if not text:
        return ""
    return re.sub(r"<[^>]+>", "", text).strip()


def search_openverse(
    query: str, media_type: str, license_filter: str, limit: int
) -> list[dict[str, Any]]:
    endpoint = "audio" if media_type == "audio" else "images"
    params = {
        "q": query,
        "page_size": str(limit),
    }
    if license_filter:
        params["license"] = license_filter
    url = f"https://api.openverse.org/v1/{endpoint}/?{urllib.parse.urlencode(params)}"
    headers: dict[str, str] = {}
    token = _get_openverse_token()
    if token:
        headers["Authorization"] = f"Bearer {token}"

    try:
        data = _http_get_json(url, headers=headers)
    except urllib.error.HTTPError as exc:
        body = exc.read().decode("utf-8", errors="replace")
        if exc.code == 429:
            retry_after = exc.headers.get("Retry-After", "unknown")
            print(
                f"ERROR: Openverse returned HTTP 429 (rate limited, retry-after: {retry_after}s).\n"
                "Anonymous Openverse search limits are shared by IP (e.g., 10 searches/day on cloud IPs).\n"
                "Fix: Register for free credentials at https://api.openverse.org/v1/#tag/auth and set\n"
                "OPENVERSE_CLIENT_ID and OPENVERSE_CLIENT_SECRET, or use --source wikimedia / --source archive.",
                file=sys.stderr,
            )
            return []
        print(f"ERROR: Openverse HTTP {exc.code}: {body[:300]}", file=sys.stderr)
        return []

    items: list[dict[str, Any]] = []
    for r in data.get("results", [])[:limit]:
        items.append(
            {
                "source": "openverse",
                "title": r.get("title") or "Untitled",
                "author": r.get("creator") or r.get("source") or "Unknown",
                "license": (
                    f"{r.get('license', '')} {r.get('license_version', '')}".strip().upper()
                ),
                "duration_s": round(r["duration"] / 1000, 2)
                if r.get("duration")
                else None,
                "url": r.get("url"),
                "page_url": r.get("foreign_landing_url") or r.get("detail_url"),
            }
        )
    return items


def search_wikimedia(query: str, limit: int) -> list[dict[str, Any]]:
    params = {
        "action": "query",
        "generator": "search",
        "gsrnamespace": "6",
        "gsrsearch": f"filetype:audio {query}",
        "gsrlimit": str(limit),
        "prop": "imageinfo",
        "iiprop": "url|size|mime|extmetadata",
        "format": "json",
    }
    url = f"https://commons.wikimedia.org/w/api.php?{urllib.parse.urlencode(params)}"
    data = _http_get_json(url)
    pages = (data.get("query") or {}).get("pages") or {}
    items: list[dict[str, Any]] = []
    for page in sorted(pages.values(), key=lambda p: p.get("index", 999)):
        info_list = page.get("imageinfo") or []
        if not info_list:
            continue
        info = info_list[0]
        meta = info.get("extmetadata") or {}
        license_name = _strip_html(
            (meta.get("LicenseShortName") or {}).get("value")
            or (meta.get("UsageTerms") or {}).get("value")
            or "See source page"
        )
        author = _strip_html((meta.get("Artist") or {}).get("value") or "Unknown")
        title = page.get("title", "Untitled").removeprefix("File:")
        duration = info.get("duration")
        items.append(
            {
                "source": "wikimedia",
                "title": title,
                "author": author,
                "license": license_name,
                "duration_s": round(float(duration), 2) if duration else None,
                "url": info.get("url"),
                "page_url": info.get("descriptionurl"),
            }
        )
    return items[:limit]


def search_archive(query: str, limit: int) -> list[dict[str, Any]]:
    q = f"({query}) AND mediatype:audio AND (licenseurl:*creativecommons* OR licenseurl:*publicdomain*)"
    params = {
        "q": q,
        "output": "json",
        "rows": str(limit),
    }
    fields = "&".join(
        f"fl[]={f}" for f in ["identifier", "title", "creator", "licenseurl"]
    )
    url = f"https://archive.org/advancedsearch.php?{urllib.parse.urlencode(params)}&{fields}"
    data = _http_get_json(url)
    docs = (data.get("response") or {}).get("docs") or []
    items: list[dict[str, Any]] = []
    for doc in docs[:limit]:
        identifier = doc.get("identifier")
        if not identifier:
            continue
        download_url = None
        duration_s = None
        try:
            meta = _http_get_json(f"https://archive.org/metadata/{identifier}")
            for f in meta.get("files", []):
                name = f.get("name", "")
                if name.lower().endswith((".wav", ".mp3", ".ogg", ".flac")):
                    download_url = (
                        f"https://archive.org/download/{identifier}/"
                        f"{urllib.parse.quote(name)}"
                    )
                    if f.get("length"):
                        try:
                            duration_s = round(float(f["length"]), 2)
                        except ValueError:
                            duration_s = None
                    break
        except Exception:
            pass
        creator = doc.get("creator")
        if isinstance(creator, list):
            creator = ", ".join(str(c) for c in creator)
        items.append(
            {
                "source": "archive",
                "title": doc.get("title") or identifier,
                "author": creator or "Unknown",
                "license": doc.get("licenseurl") or "See source page",
                "duration_s": duration_s,
                "url": download_url,
                "page_url": f"https://archive.org/details/{identifier}",
            }
        )
    return items


def search_freesound(query: str, limit: int) -> list[dict[str, Any]]:
    api_key = os.environ.get("FREESOUND_API_KEY")
    if not api_key:
        print(
            "ERROR: FREESOUND_API_KEY is not set. Get a free key at https://freesound.org/apiv2/apply/",
            file=sys.stderr,
        )
        return []
    params = {
        "query": query,
        "page_size": str(limit),
        "fields": "id,name,username,license,duration,url,previews",
    }
    url = f"https://freesound.org/apiv2/search/text/?{urllib.parse.urlencode(params)}"
    data = _http_get_json(url, headers={"Authorization": f"Token {api_key}"})
    items: list[dict[str, Any]] = []
    for r in data.get("results", [])[:limit]:
        previews = r.get("previews") or {}
        dl_url = previews.get("preview-hq-mp3") or previews.get("preview-lq-mp3")
        items.append(
            {
                "source": "freesound",
                "title": r.get("name") or "Untitled",
                "author": r.get("username") or "Unknown",
                "license": r.get("license") or "See source page",
                "duration_s": round(float(r["duration"]), 2)
                if r.get("duration")
                else None,
                "url": dl_url,
                "page_url": r.get("url"),
            }
        )
    return items


def download_file(url: str, dest_dir: Path, title: str) -> Path:
    dest_dir.mkdir(parents=True, exist_ok=True)
    parsed = urllib.parse.urlparse(url)
    ext = Path(urllib.parse.unquote(parsed.path)).suffix or ".bin"
    base = _slugify(Path(title).stem if "." in title else title)
    dest = dest_dir / f"{base}{ext}"
    counter = 1
    while dest.exists():
        dest = dest_dir / f"{base}_{counter}{ext}"
        counter += 1
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=60) as resp, open(dest, "wb") as fh:
        fh.write(resp.read())
    return dest


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Search and download openly licensed SFX, music, and images."
    )
    parser.add_argument(
        "--source",
        choices=["openverse", "wikimedia", "archive", "freesound"],
        default="wikimedia",
        help="Media source to search (default: wikimedia)",
    )
    parser.add_argument(
        "--type",
        dest="media_type",
        choices=["audio", "images"],
        default="audio",
        help="Media type (images supported on openverse only)",
    )
    parser.add_argument("--query", "-q", required=True, help="Search query")
    parser.add_argument(
        "--license",
        default="cc0,pdm,by",
        help="Openverse license filter (default: cc0,pdm,by)",
    )
    parser.add_argument(
        "--limit", "-n", type=int, default=5, help="Max results (default: 5)"
    )
    parser.add_argument(
        "--download",
        type=Path,
        default=None,
        help="Directory to download result(s) into",
    )
    parser.add_argument(
        "--download-index",
        type=int,
        default=1,
        help="1-based index of result to download when --download is set (0 = all)",
    )
    parser.add_argument("--json", action="store_true", help="Output raw JSON")
    args = parser.parse_args()

    if args.media_type == "images" and args.source != "openverse":
        print(
            "ERROR: --type images is only supported with --source openverse.",
            file=sys.stderr,
        )
        return 2

    if args.source == "openverse":
        results = search_openverse(
            args.query, args.media_type, args.license, args.limit
        )
    elif args.source == "wikimedia":
        results = search_wikimedia(args.query, args.limit)
    elif args.source == "archive":
        results = search_archive(args.query, args.limit)
    else:
        results = search_freesound(args.query, args.limit)

    if args.json:
        print(json.dumps(results, indent=2))
    elif not results:
        print("No results returned.")
        return 1 if args.source == "openverse" else 0
    else:
        for idx, item in enumerate(results, start=1):
            dur = f"{item['duration_s']}s" if item["duration_s"] is not None else "n/a"
            print(f"[{idx}] {item['title']}")
            print(
                f"    Source: {item['source']} | License: {item['license']} | Duration: {dur}"
            )
            print(f"    Author: {item['author']}")
            print(f"    Page  : {item['page_url']}")
            print(f"    URL   : {item['url']}")

    if args.download and results:
        targets = (
            list(enumerate(results, start=1))
            if args.download_index == 0
            else [
                (args.download_index, results[args.download_index - 1])
            ]
            if 1 <= args.download_index <= len(results)
            else []
        )
        if not targets:
            print(f"ERROR: --download-index {args.download_index} out of range.", file=sys.stderr)
            return 2
        print("\n=== Downloads & LICENSES.md Entries ===")
        for idx, item in targets:
            if not item.get("url"):
                print(f"[{idx}] SKIPPED (no direct download URL): {item['title']}")
                continue
            saved = download_file(item["url"], args.download, item["title"])
            print(f"[{idx}] Saved: {saved}")
            print(
                f"    LICENSES.md: | `{saved.name}` | {item['title']} | {item['author']} | {item['license']} | {item['page_url']} |"
            )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
