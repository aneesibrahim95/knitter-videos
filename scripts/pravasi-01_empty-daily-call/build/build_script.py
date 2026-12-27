"""Edit script.tsv, then run this. It writes the voice files (see tools/voice-cues/build_cues.py)
and script.md, the readable script with the claims table."""
import sys
from pathlib import Path
D=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(D.parents[1]/'tools/voice-cues'))
from build_cues import build
rows,_=build(D)
def bold(r):   # the stressed word of each sentence, in bold
    t,at=r['text'],0
    for w in r['stress'].split('/'):
        if w=='-': continue
        i=t.index(w,at); t=t[:i]+f'**{w}**'+t[i+len(w):]; at=i+len(w)+4
    return t
S=[('h','1. The call (cold open)'),('d','2. That morning (the single reset)'),('c','3. The same night'),('w','4. Why "ഒന്നുമില്ല" comes out'),('t','5. The family group photo'),('r','6. Does it matter?'),('p','7. The repair'),('g','8. For the viewer: four things'),('e','9. Close')]
o='''# പ്രവാസി ദാമ്പത്യം 1: the empty daily call

Status: words approved by Anees, 23 Dec 2026. **Bold = the word to stress**, proposed by Claude and waiting for Anees's ear. Only the opening call has test voice.
Edit `script.tsv`, then run `build/build_script.py`. `cues.csv` is the voice cue sheet (tone, cue and pause for every clip); TTS input is `tts.tsv` (tone tags in front of the text); captions use `narration.tsv` (clean text). Speaker labels are never spoken. N = narration. Tone `-` = Amal's normal calm voice.
Reena, Saji, Alan and Biju are composites, not real people.

- **Cover:** പിന്നെന്താ? വേറെന്താ?
- **Title:** ദിവസവും വിളിക്കും, പക്ഷേ സംസാരിക്കാൻ ഒന്നുമില്ല | പ്രവാസി ദാമ്പത്യം
- **Length:** about 7 to 7.5 minutes (estimate from word count; the real length comes from the voice)

'''
for k,t in S:
    o+=f'## {t}\n\n| ID | Who | Tone | Line | Cue |\n|---|---|---|---|---|\n'+''.join(f"| {r['id']} | {r['who']} | {r['tone']} | {bold(r)} | {r['cue']} |\n" for r in rows if r['id'].startswith(k+'_'))+'\n'
o+='''## Claims table

| Lines | What we say | Source | Population and limits | Status |
|---|---|---|---|---|
| r_02, r_04 | Couples who felt in a rut in year 7 were less satisfied in year 16 | Tsapelas, Aron & Orbuch 2009, Psychological Science; [University of Michigan summary](https://news.umich.edu/seven-year-itch-boredom-can-hurt-a-marriage) | 123 couples, Detroit area, USA. Correlational; not migrant couples | Verified from the university summary |
| r_05 | No fights does not by itself mean all is well | Inference from the row above | Our reading, not a study result | Inference |
| w_01 to w_08 | A broad question makes you search the whole day, so "nothing" comes out | None | Explanation by reasoning. Never present it as a study | Inference |
| g_06, g_07 | People who ask follow-up questions are liked more and seem more responsive | Huang et al. 2017, JPSP; [Harvard Kennedy School page](https://www.hks.harvard.edu/centers/cpl/publications/it-doesnt-hurt-ask-question-asking-increases-liking) | Live one-to-one conversations and speed dating, not married couples | Verified from the abstract page |
| g_13 | More frequent and responsive texting went with satisfaction in long-distance couples | Holtzman et al. 2021; [PMC8669216](https://pmc.ncbi.nlm.nih.gov/articles/PMC8669216) | 647 Canadian students, 36.5% long-distance. Small, correlational effects (partial r about .20 and .17) | Verified |
| g_19 | Couples whose partner responds with enthusiasm to good news report more intimacy and daily satisfaction | Gable et al. 2004, JPSP; [PubMed 15301629](https://pubmed.ncbi.nlm.nih.gov/15301629/) | US samples, correlational | Verified from the abstract |
| g_24 | Some wives in joint families could not talk to their husband privately | Sai Devi 2024; [IJFMR](https://www.ijfmr.com/papers/2024/1/14279.pdf) | 15 wives, Thiruvananthapuram, snowball sample; 4 of the 10 in joint families. Say "ചിലർക്ക്", never a percentage | Verified |
| c_01 | 9:30 pm in Kerala is 7:00 pm in Kuwait | UTC+5:30 and UTC+3 | | Verified |

The four steps are drawn from these wider relationship studies. They have not been tested on pravasi couples.
'''
(D/'script.md').write_text(o,encoding='utf-8')
