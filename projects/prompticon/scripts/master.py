"""Master the mixed audio with two-pass EBU R128, preserving encoded frames.

Handles Remotion's bundled FFmpeg 7.x stderr output by parsing only the JSON block.
"""
import json
import subprocess
import sys


def measure(path):
    result = subprocess.run([
        "ffmpeg", "-hide_banner", "-i", path, "-vn", "-af",
        "loudnorm=I=-14:TP=-2.5:LRA=8:print_format=json", "-f", "null", "-"
    ], stderr=subprocess.PIPE, text=True, check=True)
    raw = result.stderr[result.stderr.rindex("{"):]
    raw = raw[:raw.index("}") + 1]
    return json.loads(raw)


source, output = sys.argv[1:]
stats = measure(source)
options = ":".join(
    f"measured_{key}={stats['input_' + key]}"
    for key in ["i", "tp", "lra", "thresh"]
)
subprocess.run([
    "ffmpeg", "-loglevel", "error", "-y", "-i", source, "-c:v", "copy", "-af",
    f"loudnorm=I=-14:TP=-2.5:LRA=8:linear=true:{options}:offset={stats['target_offset']}",
    "-ar", "48000", "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart", output
], check=True)
final = measure(output)
print(
    f"{output}: raw={stats['input_i']} LUFS / {stats['input_tp']} dBTP "
    f"-> master={final['input_i']} LUFS / {final['input_tp']} dBTP"
)
if abs(float(final["input_i"]) + 14) > 1 or float(final["input_tp"]) >= -1:
    sys.exit("Check the mix before publishing")
