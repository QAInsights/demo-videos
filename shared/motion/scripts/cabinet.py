"""Fetch the licensed Cabinet Grotesk face directly from Fontshare for local use."""
from hashlib import sha256
from io import BytesIO
from pathlib import Path
from urllib.request import urlopen
from zipfile import ZipFile

font = "CabinetGrotesk-Extrabold.woff2"
target = Path(__file__).resolve().parents[1] / "public" / "generated" / font
expected = "de0d7ba5c28ab4a863b7c32293fb115de54157eeb868bd567207ceb33e14a578"

if target.exists() and sha256(target.read_bytes()).hexdigest() == expected:
    print("Cabinet Grotesk ExtraBold is ready.")
else:
    with urlopen("https://api.fontshare.com/v2/fonts/download/cabinet-grotesk", timeout=30) as response:
        with ZipFile(BytesIO(response.read())) as archive:
            data = archive.read("CabinetGrotesk_Complete/Fonts/WEB/fonts/" + font)
    if sha256(data).hexdigest() != expected:
        raise SystemExit("Fontshare changed the font. Review the new version before updating the lock.")
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_bytes(data)
    print("Downloaded Cabinet Grotesk ExtraBold for local use under https://www.fontshare.com/licenses")
