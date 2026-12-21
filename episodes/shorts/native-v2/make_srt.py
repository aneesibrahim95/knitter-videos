"""Write one Malayalam .srt per Short from data/<id>.json. Usage: python3 make_srt.py <outDir>"""
import json, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent


def stamp(s):
    ms = round(s * 1000)
    return f"{ms // 3600000:02}:{ms // 60000 % 60:02}:{ms // 1000 % 60:02},{ms % 1000:03}"


out = Path(sys.argv[1])
out.mkdir(parents=True, exist_ok=True)
for f in sorted((HERE / "data").glob("*.json")):
    caps = json.loads(f.read_text(encoding="utf-8"))["caps"]
    body = "\n".join(f"{i}\n{stamp(c['start'])} --> {stamp(c['end'])}\n" + "\n".join(c["lines"]) + "\n" for i, c in enumerate(caps, 1))
    (out / f"{f.stem}.srt").write_text(body, encoding="utf-8")
