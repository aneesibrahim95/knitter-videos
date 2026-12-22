"""Check the approved script against the board and optional real voice timings. No audio or rendering calls."""
import argparse
import csv
import json
import math
from pathlib import Path

HERE = Path(__file__).resolve().parent
ORDER = "hsmdwe"
COUNTS = (5, 10, 7, 14, 14, 4)
IDS = [f"{c}_{i:02}" for c, n in zip(ORDER, COUNTS) for i in range(1, n+1)
       if (c, i) not in {("d", 5), ("w", 9)}]
SPELLING = {
    "h_03": ("Instagram-ൽ", "ഇൻസ്റ്റഗ്രാമിൽ"),
    "s_08": ("UPSC", "യു പി എസ് സി"),
    "m_06": ("WhatsApp", "വാട്സ്ആപ്പ്"),
    "d_06": ("pluralistic ignorance", "പ്ലൂറലിസ്റ്റിക് ഇഗ്നറൻസ്")
}

def require(value, msg):
    if not value:
        raise SystemExit(msg)

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("file", nargs="?", type=Path, default=HERE / "cues_v1.tsv")
    parser.add_argument("--voice-duration", type=float, help="duration of the processed voice master in seconds")
    args = parser.parse_args()
    with args.file.open(encoding="utf-8-sig", newline="") as stream:
        rows = list(csv.DictReader(stream, delimiter="\t"))
    source = (HERE.parent / "remotion-src/public/StoryStrip_v8.html").read_text(encoding="utf-8")
    boards = json.loads(source.split('type="application/json">',1)[1].split('</script>',1)[0])["shots"]
    require([r["id"] for r in rows] == [b["id"] for b in boards] == IDS, "Unexpected order or missing cues")
    end = 0
    takes = {}
    for row, board in zip(rows, boards):
        cid = row["id"]
        require(None not in row.values() and None not in row, f"{cid} invalid field count")
        require(row["display"] == board["line"] and row["chapter"] == cid[0], f"{cid} display mismatch")
        text = board["line"]
        if cid in SPELLING:
            text = text.replace(*SPELLING[cid])
        require(row["spoken"] == text, f"{cid} pronunciation mismatch")
        if args.voice_duration is not None:
            require(row["approval"] == "approved" and row["take"], f"{cid} missing approval or take")
            require(takes.setdefault(cid[0], row["take"]) == row["take"], f"{cid} inconsistent chapter take")
            start, stop = float(row["start_s"]), float(row["end_s"])
            require(end <= start < stop <= args.voice_duration, f"{cid} invalid voice bounds")
            require((start, stop) == (board["start_s"], board["end_s"]), f"{cid} strip time mismatch")
            require(board["startFrame"] == round(start * 30), f"{cid} picture start mismatch")
            end = stop
    for c in ORDER:
        chapter = "\n".join(row["spoken"] for row in rows if row["chapter"] == c)
        print(c, len(chapter), "characters before direction tags")
    if args.voice_duration is not None:
        require(math.isfinite(args.voice_duration) and len(set(takes.values())) == 6, "Expected six distinct chapter takes")
        print(f"Voice bounds checked. Planned picture length at 30 fps = {math.ceil((args.voice_duration+13)*30)} frames")
    else:
        print("52 rows match the approved strip. No voice timing verified.")

if __name__ == "__main__":
    main()
