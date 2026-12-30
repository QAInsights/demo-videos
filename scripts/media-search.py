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
DEFAULT_LICENSES = "cc0,pdm,by"

KNOWN_LICENSE_KEYS = {
    "cc0",
    "pdm",
    "by",
    "by-sa",
    "by-nc",
    "by-nd",
    "by-nc-sa",
    "by-nc-nd",
}


class SearchError(RuntimeError):
    """Raised when a search provider fails or is misconfigured."""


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
    try:
        with urllib.request.urlopen(req, timeout=TIMEOUT) as resp:
            payload = json.loads(resp.read().decode("utf-8"))
            return payload.get("access_token")
    except (urllib.error.URLError, json.JSONDecodeError) as exc:
        raise SearchError(f"Openverse OAuth token request failed: {exc}") from exc


def _slugify(name: str, max_len: int = 60) -> str:
    cleaned = re.sub(r"[^a-zA-Z0-9._-]+", "_", name).strip("_")
    return cleaned[:max_len] or "asset"


def _strip_html(text: str | None) -> str:
    if not text:
        return ""
    return re.sub(r"<[^>]+>", "", text).strip()


def _parse_allowed_licenses(license_filter: str) -> set[str] | None:
    """Return a set of normalized license keys, or None if unrestricted ('any'/'all')."""
    tokens = [t.strip().lower() for t in license_filter.split(",") if t.strip()]
    if not tokens or any(t in {"any", "all", "*"} for t in tokens):
        return None
    return set(tokens)


def normalize_license(raw: str | None) -> str:
    """Normalize a license string or URL to a canonical key (e.g. cc0, pdm, by, by-nc-nd)."""
    if not raw:
        return "unknown"
    text = raw.strip().lower()

    # Handle Creative Commons URLs first (most unambiguous).
    cc_url = re.search(
        r"creativecommons\.org/(publicdomain|licenses)/([a-z0-9-]+)(?:/|$)", text
    )
    if cc_url:
        kind, slug = cc_url.group(1), cc_url.group(2)
        if kind == "publicdomain":
            if slug.startswith("zero"):
                return "cc0"
            if slug.startswith("mark"):
                return "pdm"
            return "pdm"
        if slug in KNOWN_LICENSE_KEYS:
            return slug
        # Normalize non-canonical modifier order (e.g., by-nd-nc -> by-nc-nd).
        parts = set(slug.split("-"))
        if "by" in parts:
            ordered = ["by"]
            if "nc" in parts:
                ordered.append("nc")
            if "sa" in parts:
                ordered.append("sa")
            if "nd" in parts:
                ordered.append("nd")
            key = "-".join(ordered)
            if key in KNOWN_LICENSE_KEYS:
                return key
        return "unknown"

    # Handle human-readable license labels (e.g. "CC BY-SA 4.0", "CC0 1.0", "Public domain").
    if "cc0" in text or "cc-0" in text or "zero" in text and "creative commons" in text:
        return "cc0"
    if "public domain" in text or text in {"pd", "pdm"} or text.startswith("pdm "):
        return "pdm"
    if "sampling+" in text or "sampling plus" in text:
        return "unknown"

    m = re.search(r"\b(?:cc[\s-]+)?(by(?:[\s-]+(?:nc|nd|sa))*)\b", text)
    if m:
        parts = set(re.split(r"[\s-]+", m.group(1)))
        if "by" in parts:
            ordered = ["by"]
            if "nc" in parts:
                ordered.append("nc")
            if "sa" in parts:
                ordered.append("sa")
            if "nd" in parts:
                ordered.append("nd")
            key = "-".join(ordered)
            if key in KNOWN_LICENSE_KEYS:
                return key

    return "unknown"


def is_license_allowed(raw_license: str | None, allowed: set[str] | None) -> bool:
    """Return True if raw_license satisfies the normalized allowlist."""
    if allowed is None:
        return True
    return normalize_license(raw_license) in allowed


def _archive_license_query(allowed: set[str] | None) -> str:
    """Build a strict Internet Archive Solr license filter clause."""
    if allowed is None:
        return "(licenseurl:*creativecommons* OR licenseurl:*publicdomain*)"
    url_paths: dict[str, list[str]] = {
        "cc0": ["publicdomain/zero/1.0/"],
        "pdm": ["publicdomain/mark/1.0/"],
        "by": [
            "licenses/by/4.0/",
            "licenses/by/3.0/",
            "licenses/by/2.5/",
            "licenses/by/2.0/",
            "licenses/by/1.0/",
        ],
        "by-sa": [
            "licenses/by-sa/4.0/",
            "licenses/by-sa/3.0/",
            "licenses/by-sa/2.5/",
            "licenses/by-sa/2.0/",
        ],
        "by-nc": [
            "licenses/by-nc/4.0/",
            "licenses/by-nc/3.0/",
            "licenses/by-nc/2.5/",
            "licenses/by-nc/2.0/",
        ],
        "by-nd": [
            "licenses/by-nd/4.0/",
            "licenses/by-nd/3.0/",
            "licenses/by-nd/2.5/",
            "licenses/by-nd/2.0/",
        ],
        "by-nc-sa": [
            "licenses/by-nc-sa/4.0/",
            "licenses/by-nc-sa/3.0/",
            "licenses/by-nc-sa/2.5/",
            "licenses/by-nc-sa/2.0/",
        ],
        "by-nc-nd": [
            "licenses/by-nc-nd/4.0/",
            "licenses/by-nc-nd/3.0/",
            "licenses/by-nc-nd/2.5/",
            "licenses/by-nc-nd/2.0/",
        ],
    }
    quoted: list[str] = []
    for key in sorted(allowed):
        for path in url_paths.get(key, []):
            quoted.append(f'"http://creativecommons.org/{path}"')
            quoted.append(f'"https://creativecommons.org/{path}"')
    if not quoted:
        raise SearchError(
            f"No supported Internet Archive licenses in filter: {sorted(allowed)}"
        )
    return "licenseurl:(" + " OR ".join(quoted) + ")"


def search_openverse(
    query: str, media_type: str, license_filter: str, limit: int
) -> list[dict[str, Any]]:
    endpoint = "audio" if media_type == "audio" else "images"
    allowed = _parse_allowed_licenses(license_filter)
    params = {
        "q": query,
        "page_size": str(limit),
    }
    if allowed is not None:
        params["license"] = ",".join(sorted(allowed))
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
            raise SearchError(
                f"Openverse returned HTTP 429 (rate limited, retry-after: {retry_after}s). "
                "Anonymous Openverse search limits are shared by IP (e.g., 10 searches/day on cloud IPs). "
                "Register for free credentials at https://api.openverse.org/v1/#tag/auth and set "
                "OPENVERSE_CLIENT_ID and OPENVERSE_CLIENT_SECRET, or use --source wikimedia / --source archive."
            ) from exc
        raise SearchError(f"Openverse HTTP {exc.code}: {body[:300]}") from exc
    except (urllib.error.URLError, json.JSONDecodeError) as exc:
        raise SearchError(f"Openverse request failed: {exc}") from exc

    items: list[dict[str, Any]] = []
    for r in data.get("results", []):
        raw_license = (
            f"{r.get('license', '')} {r.get('license_version', '')}".strip().upper()
        )
        license_ref = r.get("license_url") or raw_license
        if not is_license_allowed(license_ref, allowed):
            continue
        items.append(
            {
                "source": "openverse",
                "title": r.get("title") or "Untitled",
                "author": r.get("creator") or r.get("source") or "Unknown",
                "license": raw_license or "unknown",
                "license_key": normalize_license(license_ref),
                "duration_s": round(r["duration"] / 1000, 2)
                if r.get("duration")
                else None,
                "url": r.get("url"),
                "page_url": r.get("foreign_landing_url") or r.get("detail_url"),
            }
        )
        if len(items) >= limit:
            break
    return items


def search_wikimedia(
    query: str, license_filter: str, limit: int
) -> list[dict[str, Any]]:
    allowed = _parse_allowed_licenses(license_filter)
    fetch_limit = min(max(limit * 4, 20), 50)
    params = {
        "action": "query",
        "generator": "search",
        "gsrnamespace": "6",
        "gsrsearch": f"filetype:audio {query}",
        "gsrlimit": str(fetch_limit),
        "prop": "imageinfo",
        "iiprop": "url|size|mime|extmetadata",
        "format": "json",
    }
    url = f"https://commons.wikimedia.org/w/api.php?{urllib.parse.urlencode(params)}"
    try:
        data = _http_get_json(url)
    except (urllib.error.URLError, json.JSONDecodeError) as exc:
        raise SearchError(f"Wikimedia Commons request failed: {exc}") from exc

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
        license_url = _strip_html((meta.get("LicenseUrl") or {}).get("value"))
        license_key = normalize_license(license_url)
        if license_key == "unknown":
            license_key = normalize_license(license_name)
        if allowed is not None and license_key not in allowed:
            continue
        author = _strip_html((meta.get("Artist") or {}).get("value") or "Unknown")
        title = page.get("title", "Untitled").removeprefix("File:")
        duration = info.get("duration")
        items.append(
            {
                "source": "wikimedia",
                "title": title,
                "author": author,
                "license": license_name,
                "license_key": license_key,
                "duration_s": round(float(duration), 2) if duration else None,
                "url": info.get("url"),
                "page_url": info.get("descriptionurl"),
            }
        )
        if len(items) >= limit:
            break
    return items


def search_archive(
    query: str, license_filter: str, limit: int
) -> list[dict[str, Any]]:
    allowed = _parse_allowed_licenses(license_filter)
    license_clause = _archive_license_query(allowed)
    q = f"({query}) AND mediatype:audio AND {license_clause}"
    fetch_rows = max(limit * 4, 20)
    params = {
        "q": q,
        "output": "json",
        "rows": str(fetch_rows),
    }
    fields = "&".join(
        f"fl[]={f}" for f in ["identifier", "title", "creator", "licenseurl"]
    )
    url = f"https://archive.org/advancedsearch.php?{urllib.parse.urlencode(params)}&{fields}"
    try:
        data = _http_get_json(url)
    except (urllib.error.URLError, json.JSONDecodeError) as exc:
        raise SearchError(f"Internet Archive request failed: {exc}") from exc

    docs = (data.get("response") or {}).get("docs") or []
    items: list[dict[str, Any]] = []
    for doc in docs:
        identifier = doc.get("identifier")
        license_url = doc.get("licenseurl")
        if not identifier:
            continue
        if not is_license_allowed(license_url, allowed):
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
        except (urllib.error.URLError, json.JSONDecodeError):
            pass
        creator = doc.get("creator")
        if isinstance(creator, list):
            creator = ", ".join(str(c) for c in creator)
        items.append(
            {
                "source": "archive",
                "title": doc.get("title") or identifier,
                "author": creator or "Unknown",
                "license": license_url or "See source page",
                "license_key": normalize_license(license_url),
                "duration_s": duration_s,
                "url": download_url,
                "page_url": f"https://archive.org/details/{identifier}",
            }
        )
        if len(items) >= limit:
            break
    return items


def search_freesound(
    query: str, license_filter: str, limit: int
) -> list[dict[str, Any]]:
    api_key = os.environ.get("FREESOUND_API_KEY")
    if not api_key:
        raise SearchError(
            "FREESOUND_API_KEY is not set. Get a free key at https://freesound.org/apiv2/apply/"
        )
    allowed = _parse_allowed_licenses(license_filter)
    fetch_size = min(max(limit * 3, 15), 150)
    params = {
        "query": query,
        "page_size": str(fetch_size),
        "fields": "id,name,username,license,duration,url,previews",
    }
    url = f"https://freesound.org/apiv2/search/text/?{urllib.parse.urlencode(params)}"
    try:
        data = _http_get_json(url, headers={"Authorization": f"Token {api_key}"})
    except urllib.error.HTTPError as exc:
        body = exc.read().decode("utf-8", errors="replace")
        raise SearchError(f"Freesound HTTP {exc.code}: {body[:300]}") from exc
    except (urllib.error.URLError, json.JSONDecodeError) as exc:
        raise SearchError(f"Freesound request failed: {exc}") from exc

    items: list[dict[str, Any]] = []
    for r in data.get("results", []):
        raw_license = r.get("license")
        if not is_license_allowed(raw_license, allowed):
            continue
        previews = r.get("previews") or {}
        dl_url = previews.get("preview-hq-mp3") or previews.get("preview-lq-mp3")
        items.append(
            {
                "source": "freesound",
                "title": r.get("name") or "Untitled",
                "author": r.get("username") or "Unknown",
                "license": raw_license or "See source page",
                "license_key": normalize_license(raw_license),
                "duration_s": round(float(r["duration"]), 2)
                if r.get("duration")
                else None,
                "url": dl_url,
                "page_url": r.get("url"),
            }
        )
        if len(items) >= limit:
            break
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
        default=DEFAULT_LICENSES,
        help="Comma-separated license allowlist across all sources (default: cc0,pdm,by; use 'any' to disable filtering)",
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

    allowed_licenses = _parse_allowed_licenses(args.license)

    try:
        if args.source == "openverse":
            results = search_openverse(
                args.query, args.media_type, args.license, args.limit
            )
        elif args.source == "wikimedia":
            results = search_wikimedia(args.query, args.license, args.limit)
        elif args.source == "archive":
            results = search_archive(args.query, args.license, args.limit)
        else:
            results = search_freesound(args.query, args.license, args.limit)
    except SearchError as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1

    if args.json:
        print(json.dumps(results, indent=2))
    elif not results:
        print("No results returned.")
        return 0
    else:
        for idx, item in enumerate(results, start=1):
            dur = f"{item['duration_s']}s" if item["duration_s"] is not None else "n/a"
            print(f"[{idx}] {item['title']}")
            print(
                f"    Source: {item['source']} | License: {item['license']} ({item['license_key']}) | Duration: {dur}"
            )
            print(f"    Author: {item['author']}")
            print(f"    Page  : {item['page_url']}")
            print(f"    URL   : {item['url']}")

    if args.download:
        if not results:
            print("ERROR: No results available to download.", file=sys.stderr)
            return 1
        targets = (
            list(enumerate(results, start=1))
            if args.download_index == 0
            else [(args.download_index, results[args.download_index - 1])]
            if 1 <= args.download_index <= len(results)
            else []
        )
        if not targets:
            print(
                f"ERROR: --download-index {args.download_index} out of range.",
                file=sys.stderr,
            )
            return 2

        download_output = sys.stderr if args.json else sys.stdout
        print("\n=== Downloads & LICENSES.md Entries ===", file=download_output)
        saved_count = 0
        for idx, item in targets:
            if not is_license_allowed(
                item.get("license_key") or item.get("license"), allowed_licenses
            ):
                print(
                    f"[{idx}] SKIPPED (license '{item.get('license')}' not in allowlist): {item['title']}",
                    file=download_output,
                )
                continue
            if not item.get("url"):
                print(
                    f"[{idx}] SKIPPED (no direct download URL): {item['title']}",
                    file=download_output,
                )
                continue
            saved = download_file(item["url"], args.download, item["title"])
            saved_count += 1
            print(f"[{idx}] Saved: {saved}", file=download_output)
            print(
                f"    LICENSES.md: | `{saved.name}` | {item['title']} | {item['author']} | {item['license']} | {item['page_url']} |",
                file=download_output,
            )

        if saved_count == 0:
            print("ERROR: No files were downloaded.", file=sys.stderr)
            return 1

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
