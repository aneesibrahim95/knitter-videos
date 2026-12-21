import re
from pathlib import Path

base = Path(__file__).resolve().parent
ok = True
for js in ("g06_pravasi_loneliness.js", "m01_worry_time.js", "s04_pause_without_ghosting.js"):
    txt = (base / js).read_text(encoding="utf-8")
    defs = set(re.findall(r'id="([^"]+)"', txt))
    refs = set(re.findall(r"url\(#([^)]+)\)", txt))
    # allow dynamic url(#rim_${...}) mapped to rim_a / rim_b
    refs_static = {r for r in refs if "${" not in r}
    missing = refs_static - defs
    leaks = [w for w in ("#shorts", "subscribe", "Subscribe", "@knit_ter__", "@knitterchannel", "⬇") if w in txt]
    status = "PASS" if not missing and not leaks else "FAIL"
    if status == "FAIL":
        ok = False
    print(f"{js}: {status} defs={len(defs)} refs={len(refs_static)} missing={missing} leaks={leaks}")
raise SystemExit(0 if ok else 1)
