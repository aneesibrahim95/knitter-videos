"""Generate narration clips with ElevenLabs, one MP3 per sentence.

Run on Anees's Windows PC (api.elevenlabs.io is blocked from the cloud container):
    py tts_elevenlabs.py narration.tsv out_folder [--voice 9vXHtvwThRIkqqC4GqoK] [--only s03,s07]

narration.tsv: UTF-8, one line per sentence: <id>\t<Malayalam text>   (ids like s01, s02 ...)
The API key is read from the user environment variable ELEVENLABS_API_KEY and is never printed.
Existing clips are skipped unless named in --only (use that to regenerate single bad lines).
"""
import argparse, json, os, sys, time
import requests

API = "https://api.elevenlabs.io/v1"
AMAL_SURESH = "9vXHtvwThRIkqqC4GqoK"  # "Amal Suresh - Calm", chosen by Anees 30 Nov 2026
MODEL = "eleven_v4"


def key():
    k = os.environ.get("ELEVENLABS_API_KEY")
    if not k:
        try:  # app may have been started before the variable existed: read the user env from the registry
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
    ap.add_argument("tsv")
    ap.add_argument("out")
    ap.add_argument("--voice", default=AMAL_SURESH)
    ap.add_argument("--model", default=MODEL)
    ap.add_argument("--only", default="")
    a = ap.parse_args()
    rows = []
    with open(a.tsv, encoding="utf-8") as f:
        for line in f:
            line = line.rstrip("\n")
            if line.strip() and "\t" in line:
                i, t = line.split("\t", 1)
                rows.append((i.strip(), t.strip()))
    only = {x for x in a.only.split(",") if x}
    os.makedirs(a.out, exist_ok=True)
    hdr = {"xi-api-key": key(), "Content-Type": "application/json"}
    log = []
    for n, (sid, text) in enumerate(rows):
        path = os.path.join(a.out, f"{sid}.mp3")
        if os.path.exists(path) and sid not in only:
            continue
        if only and sid not in only:
            continue
        body = {"text": text, "model_id": a.model, "language_code": "ml"}
        if n > 0:
            body["previous_text"] = rows[n - 1][1]
        if n + 1 < len(rows):
            body["next_text"] = rows[n + 1][1]
        for attempt in range(3):
            r = requests.post(f"{API}/text-to-speech/{a.voice}?output_format=mp3_44100_128", headers=hdr, json=body, timeout=120)
            if r.status_code == 200:
                break
            if r.status_code in (401, 402, 403) or "quota" in r.text.lower():
                sys.exit(f"{sid}: stopped, HTTP {r.status_code}: {r.text[:300]}")
            time.sleep(3 * (attempt + 1))
        else:
            sys.exit(f"{sid}: failed after retries, HTTP {r.status_code}: {r.text[:300]}")
        with open(path, "wb") as f:
            f.write(r.content)
        log.append({"id": sid, "chars": len(text), "bytes": len(r.content)})
        print(f"{sid} ok ({len(text)} chars)")
    sub = requests.get(f"{API}/user/subscription", headers=hdr, timeout=30).json()
    info = {"voice": a.voice, "model": a.model, "generated": log,
            "credits_used": sub.get("character_count"), "credit_limit": sub.get("character_limit")}
    with open(os.path.join(a.out, "tts_log.json"), "w", encoding="utf-8") as f:
        json.dump(info, f, ensure_ascii=False, indent=1)
    print(json.dumps({k: info[k] for k in ("credits_used", "credit_limit")}))


if __name__ == "__main__":
    main()
