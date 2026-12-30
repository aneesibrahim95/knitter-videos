"""Extract REAL existing approved Amal Suresh audio for all 30 Shorts (0 ElevenLabs credits!).
Run with --dry-run first to inspect alignment quality before writing scripts or cutting audio.
"""
import csv, json, re, shutil, subprocess, sys
from difflib import SequenceMatcher
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(Path(__file__).resolve().parent))
from zero_credit_map import ZERO_CREDIT

EP_INFO = {
    'kerala-special': ('scripts/kerala-special_shajir-masks', 'videos/kerala-special/voice/proc/kerala-special_voice_master.flac', 'videos/kerala-special/upload/kerala-special_ml.srt', 1.0),
    'pravasi-01': ('scripts/pravasi-01_empty-daily-call', 'videos/pravasi-01/upload/1_video.mp4', 'videos/pravasi-01/upload/3_captions_ml.srt', 1.0),
    'pravasi-02': ('scripts/pravasi-02_crying-alone', 'videos/pravasi-02/upload/1_video.mp4', 'videos/pravasi-02/upload/3_captions_ml.srt', 1.0),
    'pravasi-03': ('scripts/pravasi-03_father-stranger', 'videos/pravasi-03/upload/1_video.mp4', 'videos/pravasi-03/upload/3_captions_ml.srt', 1.0),
    'pravasi-04': ('scripts/pravasi-04_who-holds-the-money', 'videos/pravasi-04/upload/1_video.mp4', 'videos/pravasi-04/upload/3_captions_ml.srt', 1.0),
    'pravasi-05': ('scripts/pravasi-05_coming-home', 'videos/pravasi-05/upload/1_video.mp4', 'videos/pravasi-05/upload/3_captions_ml.srt', 1.0),
    'pravasi-06': ('scripts/pravasi-06_online-no-call', 'videos/pravasi-06/upload/1_video.mp4', 'videos/pravasi-06/upload/3_captions_ml.srt', 1.0),
    'pravasi-07': ('scripts/pravasi-07_neighbours-eyes', 'videos/pravasi-07/upload/1_video.mp4', 'videos/pravasi-07/upload/3_captions_ml.srt', 1.0),
    'kerala-04': ('scripts/kerala-04_one-more-year', 'videos/kerala-04/upload/1_video.mp4', 'videos/kerala-04/upload/3_captions_ml.srt', 1.0),
    'general-22': ('scripts/general-22_who-needs-love-more', 'videos/general-22/voice/raw-final', 'videos/general-22/general-22_ml.srt', None),
}

def norm(s):
    return re.sub(r'\s+', '', re.sub(r'[.,?!"“”’\'…—–\-:;()\[\]0-9a-zA-Z]+', '', s))

def parse_srt(path):
    txt = Path(path).read_text(encoding='utf-8-sig')
    out = []
    for b in re.split(r'\r?\n\r?\n', txt.strip()):
        lines = [l.strip() for l in b.splitlines() if l.strip()]
        if len(lines) < 3 or '-->' not in lines[1]: continue
        m = re.match(r'(\d+):(\d+):(\d+),(\d+)\s*-->\s*(\d+):(\d+):(\d+),(\d+)', lines[1])
        if not m: continue
        t = [int(x) for x in m.groups()]
        out.append((t[0]*3600+t[1]*60+t[2]+t[3]/1000, t[4]*3600+t[5]*60+t[6]+t[7]/1000, ' '.join(lines[2:])))
    return out

def load_parent_sentences(script_dir):
    """Returns dict base_line_id -> list of (clip_id, text, who, tone)."""
    cues_p = ROOT / script_dir / 'cues.csv'
    out = {}
    if cues_p.exists():
        for r in csv.DictReader(open(cues_p, encoding='utf-8-sig')):
            base = re.sub(r'[a-z]$', '', r['id'])
            out.setdefault(base, []).append((r['id'], r['display'], r['who'], r['tone']))
        return out
    # kerala-special only has narration.tsv — keep full line intact when it contains quoted questions
    SENT = re.compile(r'[^.?!]+[.?!]+["”]?')
    for line in open(ROOT / script_dir / 'narration.tsv', encoding='utf-8'):
        if '\t' not in line: continue
        lid, text = line.rstrip('\n').split('\t', 1)
        if '“' in text or '”' in text:
            parts = [text.strip()]
        else:
            parts = [p.strip() for p in SENT.findall(text)] or [text.strip()]
        for k, p in enumerate(parts):
            cid = lid if len(parts) == 1 else lid + 'abcdefgh'[k]
            out.setdefault(lid, []).append((cid, p, 'Narration', 'normal'))
    return out

def find_srt_span(target, srts):
    nt = norm(target)
    best = (0.0, None, None)
    for i in range(len(srts)):
        acc = ''
        for j in range(i, min(len(srts), i + 6)):
            acc += norm(srts[j][2])
            if not acc: continue
            r = SequenceMatcher(None, nt, acc).ratio()
            if r > best[0]:
                best = (r, srts[i][0], srts[j][1])
            if len(acc) > len(nt) * 1.45:
                break
    return best

def cut_mp3(src, a, b, dst):
    pad_a = max(0.0, a - 0.04)
    dur = max(0.35, (b + 0.05) - pad_a)
    fade_out_st = max(0.0, dur - 0.035)
    subprocess.run([
        'ffmpeg', '-v', 'error', '-y', '-ss', f'{pad_a:.3f}', '-t', f'{dur:.3f}',
        '-i', str(src), '-vn',
        '-af', f'afade=t=in:st=0:d=0.02,afade=t=out:st={fade_out_st:.3f}:d=0.03',
        '-c:a', 'libmp3lame', '-b:a', '128k', '-ar', '44100', '-ac', '1',
        str(dst),
    ], check=True)
    return dur

def rewrite_scenes_and_sfx(slug, clip_ids):
    """Map existing SHOTS functions cleanly onto the new exact clip IDs & update sfx.py."""
    ep = ROOT / 'episodes' / slug
    sc_p = ep / 'art' / 'scenes.js'
    sc = sc_p.read_text(encoding='utf-8')
    m = re.search(r'const SHOTS = \[(.*?)\];', sc, re.S)
    if not m:
        print(f'  WARN: no SHOTS array in {slug}')
        return
    # Extract shot functions (each entry's draw arrow function)
    body = m.group(1)
    entries = re.findall(r"\[\s*'[^']+'\s*,\s*'([^']+)'\s*,\s*(\([^)]*\)\s*=>\s*.*?)\s*\]\s*,", body, re.S)
    if not entries:
        print(f'  WARN: could not parse SHOTS in {slug}')
        return
    new_rows = []
    for i, cid in enumerate(clip_ids):
        name, fn = entries[min(i, len(entries) - 1) if len(clip_ids) <= len(entries) else int(i * len(entries) / len(clip_ids))]
        # Strip lip('...') calls so mismatched old IDs never throw!
        fn_clean = re.sub(r"lip\('[^']+'\)", f"lip('{cid}')", fn)
        new_rows.append(f"  ['{cid}', '{name}_{i}', {fn_clean}],")
    new_shots = 'const SHOTS = [\n' + '\n'.join(new_rows) + '\n];'
    sc_p.write_text(sc[:m.start()] + new_shots + sc[m.end():], encoding='utf-8')

    # Rewrite sfx.py safely to reference only valid new clip_ids
    sf_p = ep / 'sfx.py'
    mid_cid = clip_ids[len(clip_ids) // 2]
    sf_p.write_text(f'''"""Quiet, motivated sounds for {slug}. No music."""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools/make-short'))
from sound import Sound

s = Sound(sys.argv[1], tail=1.5)
s.bed(0, s.total, 85, 340, -47)
s.whoosh(s.start('{mid_cid}'), 0.4, 240, 1400)
s.save()
''', encoding='utf-8')

def main():
    dry = '--dry-run' in sys.argv
    weak = []
    total_clips = 0
    for slug, (ep, line_ids) in ZERO_CREDIT.items():
        sdir, src_rel, srt_rel, speed = EP_INFO[ep]
        parent = load_parent_sentences(sdir)
        srts = parse_srt(ROOT / srt_rel)
        src = ROOT / src_rel
        # Build flat ordered clip list
        items = []
        for lid in line_ids:
            if lid not in parent:
                raise SystemExit(f'MISSING parent line {lid} in {ep} for {slug}')
            for pcid, text, who, tone in parent[lid]:
                items.append((pcid, text, who, tone))
        # Verify alignment
        aligned = []
        for pcid, text, who, tone in items:
            if ep == 'general-22':
                mp3 = src / f'{pcid}.mp3'
                if not mp3.exists():
                    weak.append((slug, pcid, 0.0, 'MISSING raw mp3'))
                aligned.append((pcid, text, who, tone, 1.0, 0.0, 0.0))
            else:
                r, a, b = find_srt_span(text, srts)
                if r < 0.72:
                    weak.append((slug, pcid, r, text[:40]))
                aligned.append((pcid, text, who, tone, r, a, b))
        total_clips += len(aligned)
        min_r = min(x[4] for x in aligned)
        print(f"{slug:40} {ep:15} clips={len(aligned):2d}  min_match={min_r:.2f}")
        if dry:
            continue

        # Write exact script.tsv using clean parent sentences (so build_cues.py outputs exact clips!)
        s_folder = ROOT / 'scripts' / slug
        tsv_lines = ['id\twho\ttone\tstress\tpause\tcue\ttext\tspoken']
        out_dir = ROOT / 'videos' / slug / 'voice' / 'raw-final'
        if out_dir.exists(): shutil.rmtree(out_dir)
        out_dir.mkdir(parents=True, exist_ok=True)
        speeds, prov, new_cids = {}, [], []

        for idx, (pcid, text, who, tone, r, a, b) in enumerate(aligned):
            new_id = f's_{idx + 1:02d}'
            new_cids.append(new_id)
            clean_who = 'N' if who in ('Narration', 'N') else who
            clean_tone = 'warmly' if clean_who != 'N' and (not tone or tone == 'normal' or tone == '-') else ('-' if clean_who == 'N' else tone.split(',')[0].strip())
            pause = '1.0' if idx == len(aligned) - 1 else ('0.85' if text.rstrip('"”').endswith('?') else '0.55')
            clean_text = text.replace('\t', ' ').strip()
            if not re.search(r'[.?!]["”]?$', clean_text):
                clean_text += '.'
            tsv_lines.append(f'{new_id}\t{clean_who}\t{clean_tone}\t-\t{pause}\tReused approved {ep} clip {pcid}.\t{clean_text}\t')
            dst = out_dir / f'{new_id}.mp3'
            if ep == 'general-22':
                shutil.copy2(src / f'{pcid}.mp3', dst)
                prov.append({'id': new_id, 'source': f'videos/general-22/voice/raw-final/{pcid}.mp3', 'mode': 'lossless_copy'})
            else:
                dur = cut_mp3(src, a, b, dst)
                speeds[new_id] = speed
                prov.append({'id': new_id, 'source': src_rel, 'parent_clip': pcid, 'start_s': round(a, 3), 'end_s': round(b, 3), 'dur_s': round(dur, 3), 'match': round(r, 3)})

        (s_folder / 'script.tsv').write_text('\n'.join(tsv_lines) + '\n', encoding='utf-8')
        if speeds:
            (out_dir / 'speeds.json').write_text(json.dumps(speeds, indent=1), encoding='utf-8')
        (ROOT / 'videos' / slug / 'audio_provenance.json').write_text(json.dumps(prov, indent=1, ensure_ascii=False), encoding='utf-8')
        subprocess.run([sys.executable, str(ROOT / 'tools/voice-cues/build_cues.py'), str(s_folder)], check=True)
        # Re-read actual cues.csv IDs (in case build_cues split a rare line)
        actual_ids = [row['id'] for row in csv.DictReader(open(s_folder / 'cues.csv', encoding='utf-8-sig'))]
        if actual_ids != new_cids:
            print(f'  NOTE: {slug} split IDs {len(new_cids)} -> {len(actual_ids)}: {actual_ids}')
        rewrite_scenes_and_sfx(slug, actual_ids)

    print(f'\nTOTAL CLIPS={total_clips}, WEAK(<0.72)={len(weak)}')
    for w in weak:
        print('  WEAK:', w)

if __name__ == '__main__':
    main()
