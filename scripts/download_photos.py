"""Download the owner's photographs from the legacy WordPress galleries.

Only original media files are retained. The generated manifest is used as a
local fallback and can subsequently be uploaded with photos:upload.
"""
from __future__ import annotations
import hashlib, html, json, re, sys, time
from pathlib import Path
from urllib.parse import urlparse
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "photos"
PAGES = {
    "la-faune": "https://jeremypaquot.fr/?page_id=34",
    "la-flore": "https://jeremypaquot.fr/?page_id=107",
    "paysages-ambiances": "https://jeremypaquot.fr/?page_id=109",
    "photo-de-rue": "https://jeremypaquot.fr/street/",
    "noir-blanc": "https://jeremypaquot.fr/?page_id=138",
}
UA = "Mozilla/5.0 (compatible; JeremyPaquotMigration/1.0)"

def fetch(url: str) -> bytes:
    req = Request(url, headers={"User-Agent": UA, "Referer": "https://jeremypaquot.fr/"})
    with urlopen(req, timeout=90) as response:
        return response.read()

def urls_from_page(url: str) -> list[str]:
    body = fetch(url).decode("utf-8", "ignore")
    found = re.findall(r"https?[^\"' <]+?\.(?:jpe?g|png|webp)(?:\?[^\"' <]*)?", body, re.I)
    output: list[str] = []
    for raw in found:
        media = html.unescape(raw.replace("\\/", "/")).split("?")[0]
        if "/wp-content/uploads/" not in media:
            continue
        name = Path(urlparse(media).path).name.lower()
        if any(x in name for x in ("logo", "cropped-", "avatar")):
            continue
        if re.search(r"-\d+x\d+\.(jpe?g|png|webp)$", name):
            continue
        if media not in output:
            output.append(media)
    return output

def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    manifest: list[dict[str, object]] = []
    for slug, page in PAGES.items():
        folder = OUT / slug
        folder.mkdir(exist_ok=True)
        print(f"{slug}: reading {page}")
        for index, url in enumerate(urls_from_page(page)):
            original = Path(urlparse(url).path).name
            suffix = Path(original).suffix.lower() or ".jpg"
            safe = f"{index + 1:03d}-{hashlib.sha1(url.encode()).hexdigest()[:8]}{suffix}"
            target = folder / safe
            try:
                if not target.exists():
                    target.write_bytes(fetch(url))
                    time.sleep(.06)
                manifest.append({
                    "id": f"{slug}-{index + 1}", "theme": slug,
                    "src": f"/photos/{slug}/{safe}", "alt": f"Photographie de la collection {slug.replace('-', ' ')}",
                    "position": index, "source": url,
                })
                print("  ", safe)
            except Exception as exc:
                print(f"  warning: {url}: {exc}", file=sys.stderr)
    (OUT / "manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Downloaded {len(manifest)} photographs")

if __name__ == "__main__":
    main()
