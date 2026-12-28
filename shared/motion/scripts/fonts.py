"""Download the kit typefaces into the gitignored public/fonts/ folder."""
from hashlib import sha256
from io import BytesIO
from pathlib import Path
from tempfile import TemporaryDirectory
from urllib.request import urlopen
from zipfile import ZipFile

fonts = {
    "cabinet-grotesk": {
        "CabinetGrotesk-Extrabold.woff2": "de0d7ba5c28ab4a863b7c32293fb115de54157eeb868bd567207ceb33e14a578",
    },
    "switzer": {
        "Switzer-Regular.woff2": "aefa3d21af6adb6dd53246ff86e1d8e7eaf36a8d792dd59136cced309e3c8862",
        "Switzer-Medium.woff2": "2ea341e35c0d0d00c13adec869b573297d25326140ca40fbe354a9bee468808e",
    },
}
commit_mono = {
    "name": "CommitMono-Regular.otf",
    "url": "https://raw.githubusercontent.com/eigilnikolajsen/commit-mono/d407cd2bf8e01ca1db70544052fbbb9606406c3b/src/fonts/fontlab/CommitMonoV143-400Regular.otf",
    "sha256": "04fdcd6c5db353f8f420bcbaf0bc1e2058f639f6c65a933b7c51e53987ae902e",
}
target = Path(__file__).resolve().parents[1] / "public" / "fonts"
target.mkdir(parents=True, exist_ok=True)


def installed(name, expected):
    path = target / name
    return path.exists() and sha256(path.read_bytes()).hexdigest() == expected


with TemporaryDirectory(dir=target) as temp:
    for family, files in fonts.items():
        if all(installed(name, digest) for name, digest in files.items()):
            continue
        url = f"https://api.fontshare.com/v2/fonts/download/{family}"
        with urlopen(url, timeout=30) as response, ZipFile(BytesIO(response.read())) as archive:
            for name, digest in files.items():
                folder = name.split("-")[0] + "_Complete"
                data = archive.read(f"{folder}/Fonts/WEB/fonts/{name}")
                if sha256(data).hexdigest() != digest:
                    raise SystemExit(f"Fontshare changed {name}. Review the new version before updating the lock.")
                (Path(temp) / name).write_bytes(data)
    if not installed(commit_mono["name"], commit_mono["sha256"]):
        with urlopen(commit_mono["url"], timeout=30) as response:
            data = response.read()
        if sha256(data).hexdigest() != commit_mono["sha256"]:
            raise SystemExit("Commit Mono does not match the locked checksum.")
        (Path(temp) / commit_mono["name"]).write_bytes(data)
    for font in Path(temp).iterdir():
        font.replace(target / font.name)
print("Cabinet Grotesk, Switzer and Commit Mono are ready in public/fonts")
