"""Generate sound effects with the ElevenLabs sound-generation API, one MP3 per entry.

Run on Anees's Windows PC (api.elevenlabs.io is blocked from the cloud container):
    py sfx_elevenlabs.py sfx_list.json out_folder [--only id1,id2]

sfx_list.json: [{"id": "...", "text": "prompt", "dur": seconds, "loop": bool}, ...]
API key: user environment variable ELEVENLABS_API_KEY (never printed). Existing files are skipped unless in --only.
"""
import argparse, json, os, sys, time
import requests

API = "https://api.elevenlabs.io/v1/sound-generation"


def key():
    k = os.environ.get("ELEVENLABS_API_KEY")
    if not k:
        try:
            import winreg
            with winreg.OpenKey(winreg.HKEY_CURRENT_USER, "Environment") as h:
                k = winreg.QueryValueEx(h, "ELEVENLABS_API_KEY")[0]
        except Exception:
            pass
    if not k:
        sys.exit("ELEVENLABS_API_KEY is not set")
    return k


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("list")
    ap.add_argument("out")
    ap.add_argument("--only", default="")
    a = ap.parse_args()
    items = json.load(open(a.list, encoding="utf-8"))
    only = {x for x in a.only.split(",") if x}
    os.makedirs(a.out, exist_ok=True)
    hdr = {"xi-api-key": key(), "Content-Type": "application/json"}
    log = []
    for it in items:
        f = os.path.join(a.out, it["id"] + ".mp3")
        if os.path.exists(f) and it["id"] not in only:
            continue
        if only and it["id"] not in only:
            continue
        body = {"text": it["text"], "duration_seconds": it["dur"], "prompt_influence": 0.5, "model_id": "eleven_text_to_sound_v2"}
        if it.get("loop"):
            body["loop"] = True
        for attempt in range(3):
            r = requests.post(API + "?output_format=mp3_44100_128", headers=hdr, json=body, timeout=180)
            if r.status_code == 200:
                open(f, "wb").write(r.content)
                print("ok", it["id"], len(r.content))
                log.append({"id": it["id"], "bytes": len(r.content)})
                break
            print("error", it["id"], r.status_code, r.text[:300])
            if r.status_code in (400, 401, 403, 422):
                break
            time.sleep(3 * (attempt + 1))
    json.dump(log, open(os.path.join(a.out, "sfx_log.json"), "w"), indent=1)


if __name__ == "__main__":
    main()
