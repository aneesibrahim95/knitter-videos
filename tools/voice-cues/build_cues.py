"""Build the voice files for one script. No audio is made and no credits are spent.

    python tools/voice-cues/build_cues.py scripts/<set>-<NN>_<slug>

Edit only script.tsv in that folder. Columns:
  id     h_01, h_02 ... The letter is the chapter.
  who    N = narration. Otherwise the speaker; "(ചിന്ത)" marks a thought.
  tone   ElevenLabs tone. "+" stacks two, "/" gives each sentence its own, "-" = the narrator's normal calm voice.
  stress only where stressing another word would change the meaning: the right word, spelled as in the text. Otherwise "-".
         "/" gives each sentence its own. Optional column. A direction and a check, never sent to ElevenLabs as is.
  pause  seconds of silence after the line. Empty = house timing: 0.7, 0.85 next to a character's line, 1.1 after a question, 1.8 at a chapter end.
         "/" gives each sentence its own.
  cue    how the line should land, for whoever voices, edits or animates it. Never spoken, never sent to ElevenLabs.
  text   the approved words, as captions show them.
  take   optional: "line" records the whole line as one clip, so a speaker's mood carries across its sentences. Empty = one clip per sentence.
  spoken optional: the same words respelled for the voice, only when they must differ.

Writes:
  narration.tsv  one row per line, clean text, for captions
  tts.tsv        one row per voice clip, tone tags in front, for ElevenLabs
  cues.csv       the cue sheet: one row per voice clip, opens in Excel
"""
import csv, re, sys
from pathlib import Path

SENTENCE = re.compile(r'[^.?!]+[.?!]+["”]?')

def split(text):
    parts = [p.strip() for p in SENTENCE.findall(text)]
    assert ''.join(parts).replace(' ', '') == text.replace(' ', ''), f'text without a full stop or question mark: {text}'
    return parts

def share(value, n, cid, name):
    """Give each of the n sentences its own value."""
    v = value.split('/')
    if len(v) == 1 and name in ('tone', 'stress') and (name == 'tone' or v == ['-']):
        v *= n
    if len(v) == 1:
        v = [''] * (n - 1) + v
    assert len(v) == n, f'{cid}: {n} sentences but {len(v)} {name} values'
    return v

def tag(tone):
    return '' if tone == '-' else ''.join(f'[{t}] ' for t in tone.split('+'))

def load(folder):
    with open(Path(folder) / 'script.tsv', encoding='utf-8', newline='') as f:
        return list(csv.DictReader(f, delimiter='\t', quoting=csv.QUOTE_NONE))

def build(folder):
    folder, rows, clips = Path(folder), load(folder), []
    assert len({r['id'] for r in rows}) == len(rows), 'an id is used twice'
    for i, r in enumerate(rows):
        cid, chapter = r['id'], r['id'].split('_')[0]
        assert r['tone'], f'{cid}: empty tone, use "-" for the normal voice'
        assert r['who'] == 'N' or '-' not in r['tone'].split('/'), f'{cid}: a spoken line needs a tone'
        assert r['who'] == 'N' or r['cue'], f'{cid}: a spoken line needs a cue'
        cut = (lambda t: [t]) if r.get('take') == 'line' else split
        text, spoken = cut(r['text']), cut(r.get('spoken') or r['text'])
        assert len(text) == len(spoken), f'{cid}: display and spoken text have different sentence counts'
        n = len(text)
        tones, pauses = share(r['tone'], n, cid, 'tone'), share(r['pause'], n, cid, 'pause')
        stress = share(r.get('stress') or '-', n, cid, 'stress')
        for w, t in zip(stress, text):
            assert w == '-' or w in [x.strip('.,?!"“”') for x in t.split()], f'{cid}: stressed word "{w}" is not in the line'
        chapter_end = i + 1 == len(rows) or rows[i + 1]['id'].split('_')[0] != chapter
        for k in range(n):
            talk = r['who'] != 'N' or (k == n - 1 and not chapter_end and rows[i + 1]['who'] != 'N')
            auto = 1.8 if chapter_end and k == n - 1 else 1.1 if text[k].rstrip('"”').endswith('?') else 0.85 if talk else 0.7
            clips.append(dict(
                id=cid if n == 1 else cid + 'abcdefgh'[k], chapter=chapter, who='Narration' if r['who'] == 'N' else r['who'],
                tone='normal' if tones[k] == '-' else tones[k].replace('+', ', '), stress='' if stress[k] == '-' else stress[k], cue=r['cue'],
                pause_after_s=float(pauses[k] or auto), display=text[k], spoken=spoken[k], tts=tag(tones[k]) + spoken[k],
                take='', cost_credits='', approval='', start_s='', end_s='', heard_by=''))
    write = lambda name, body: (folder / name).write_text(body, encoding='utf-8')
    write('narration.tsv', ''.join(f"{r['id']}\t{r['text']}\n" for r in rows))
    write('tts.tsv', ''.join(f"{c['id']}\t{c['tts']}\n" for c in clips))
    with open(folder / 'cues.csv', 'w', encoding='utf-8-sig', newline='') as f:   # the BOM makes Excel show Malayalam
        w = csv.DictWriter(f, [k for k in clips[0] if k != 'tts'])
        w.writeheader()
        w.writerows({k: v for k, v in c.items() if k != 'tts'} for c in clips)
    print(f"{folder.name}: {len(rows)} lines, {len(clips)} clips, {sum(len(c['tts']) for c in clips)} characters with tone tags, "
          f"{sum(c['pause_after_s'] for c in clips):.0f} s of pauses")
    return rows, clips

if __name__ == '__main__':
    for a in sys.argv[1:] or sys.exit(__doc__):
        build(a)
