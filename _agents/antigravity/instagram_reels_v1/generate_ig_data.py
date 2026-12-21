"""Generate Instagram Reels v1 spec, manifest, upload kit, quality report, and test SRTs.

Pure text/JSON generation only — ZERO local ffmpeg/Chrome/ElevenLabs calls.
"""
import json
from pathlib import Path

ROOT = Path(r"c:\Users\anees\Desktop\Youtube project")
YT_SPEC = json.loads((ROOT / "_agents/antigravity/shorts_2026_12_21/shorts_spec.json").read_text(encoding="utf-8"))
EP_DATA = json.loads((ROOT / "_agents/antigravity/shorts_2026_12_21/work/episodes_cues.json").read_text(encoding="utf-8"))

IG_DIR = ROOT / "_agents/antigravity/instagram_reels_v1"
OUT_DIR = ROOT / "videos/instagram-reels-v1"
IG_DIR.mkdir(parents=True, exist_ok=True)
OUT_DIR.mkdir(parents=True, exist_ok=True)

PARENT_URLS = {
    "general-01": "https://youtu.be/UALkmGsF4I0",
    "general-02": "https://youtu.be/ppSM7ItErN8",
    "general-03": "https://youtu.be/6lbZgiC3BlQ",
    "general-04": "https://youtu.be/jQ5Cm43dQyE",
    "general-05": "https://youtu.be/NSUP0Thf_rU",
    "general-06": "https://youtu.be/SUPQ9yDwAwo",
    "series-01-redo": "https://youtu.be/olc_xHCPPbU",
    "series-02-redo": "https://youtu.be/NwzYnxO2Vzc",
    "series-03": "https://youtu.be/Z4vm8tV7i6k",
    "series-04": "https://youtu.be/9wn6xGOEmXY",
    "kerala-01": "https://youtu.be/4Zt88YNtQ2I",
    "kerala-02": "https://youtu.be/xSK_AEW9KL8",
    "mind-01": "https://youtu.be/0in8DKIUn7E",
}

TEST_IDS = {
    "g06_s3_pravasi-loneliness",
    "m01_s3_worry-time-steps",
    "s04_s3_pause-time",
}

# Per-Reel overrides: cta_cat, cta_text, ig_hook, cover_text, cover_time_frac,
# optional ranges_override, crops_override, context_note, caption, hashtags, changes, status, issues
OVERRIDES = {
    # --- general-01 ---
    "g01_s1_queue-paradox": {
        "cta_cat": "YOUTUBE",
        "cta_text": "മുഴുവൻ വീഡിയോ YouTube-ൽ • @knitterchannel",
        "ig_hook": "സ്ത്രീകൾ കൂടുതൽ. എന്നിട്ടും പെണ്ണില്ല?",
        "cover_text": "സ്ത്രീകൾ കൂടുതൽ.\nഎന്നിട്ടും പെണ്ണില്ല?",
        "cover_frac": 0.48,
        "caption": "2011 സെൻസസ് പ്രകാരം കേരളത്തിൽ 1,000 പുരുഷന്മാർക്ക് 1,084 സ്ത്രീകൾ. എന്നിട്ടും വിവാഹ ക്യാമ്പുകളിൽ ആയിരക്കണക്കിന് വരന്മാർ! ഡാറ്റയ്ക്കു പിന്നിലെ യഥാർത്ഥ കാരണം YouTube-ൽ Knitter തിരഞ്ഞ് മുഴുവൻ വീഡിയോയിൽ കാണാം (@knitterchannel).",
        "hashtags": "#kerala #malayalam #keralamarriage #dataexplainer #knitter",
        "changes": "Replaced YT downward-arrow pill with @knitterchannel YouTube CTA; tightened top/bottom to IG safe zone (top 220, bottom 420, right 160); added dedicated 1080x1920 cover.",
        "status": "flagged_minor",
        "issues": "Cue [8] starts with 'ഇതൊരു ജോലിക്കുള്ള ഇന്റർവ്യൂ ആയിരുന്നില്ല' — 'ഇത്' refers to the Kozhikode camp queue. Visual shows the queue, but Anees may optionally add cues [1-2] later if more setup is wanted.",
    },
    "g01_s2_marriage-squeeze": {
        "cta_cat": "SAVE",
        "cta_text": "കണക്ക് മറക്കാതിരിക്കാൻ സേവ് ചെയ്യാം.",
        "ig_hook": "1000 വരന്മാർക്ക് 870 വധുക്കൾ!",
        "cover_text": "1000 വരന്മാർ\n870 വധുക്കൾ",
        "cover_frac": 0.55,
        "caption": "ഭർത്താവിന് 5 വയസ്സ് കൂടുതൽ വേണമെന്ന ശീലവും കുറയുന്ന ജനനനിരക്കും ചേർന്നാൽ ഉണ്ടാകുന്നത് 'മാര്യേജ് സ്ക്വീസ്' എന്ന ശുദ്ധ ഗണിതമാണ്. ഇതിൽ ആരുടെയും കുറ്റമില്ല — ആവശ്യം വരുമ്പോൾ ചർച്ച ചെയ്യാൻ സേവ് ചെയ്തുവെക്കൂ.",
        "hashtags": "#kerala #malayalam #demographics #marriage #knitter",
        "changes": "Removed YT Subscribe/bell CTA; replaced with SAVE CTA + bookmark icon; adjusted IG safe zones; added dedicated cover.",
        "status": "pass",
        "issues": "None. Verify note: Census 2011 cohort math assumes no post-2011 mortality/migration adjustments (disclosed in full episode).",
    },
    "g01_s3_census-myth": {
        "cta_cat": "COMMENT",
        "cta_text": "നിങ്ങളുടെ നാട്ടിൽ ഇതിന്റെ അനുഭവം എന്താണ്?",
        "ig_hook": "1084 എന്ന കണക്ക് വിട്ടുപോകുന്നത്",
        "cover_text": "സെൻസസിൽ ഇല്ലാത്ത\n22 ലക്ഷം പേർ?",
        "cover_frac": 0.45,
        "context_note": "2011 സെൻസസ് vs 2023 മൈഗ്രേഷൻ സർവേ — ഏകദേശ താരതമ്യം",
        "caption": "സെൻസസ് എണ്ണുന്നത് നാട്ടിൽ താമസിക്കുന്നവരെ മാത്രമാണ്; വിദേശത്തുള്ള ലക്ഷക്കണക്കിന് പുരുഷന്മാർ ആ കണക്കിൽ ഇല്ല. (ശ്രദ്ധിക്കുക: ഇത് 2011 സെൻസസും 2023 കേരള മൈഗ്രേഷൻ സർവേയും തമ്മിലുള്ള ഏകദേശ താരതമ്യമാണ്.) നിങ്ങളുടെ നാട്ടിൽ കാണുന്ന മാറ്റം എന്താണ്?",
        "hashtags": "#kerala #malayalam #keralamigration #census #knitter",
        "changes": "Softened hook from 'തെറ്റാണോ?' to 'വിട്ടുപോകുന്നത്'; added persistent on-screen caveat badge comparing 2011 Census vs 2023 KMS; IG safe zones + cover.",
        "status": "flagged_verify",
        "issues": "Original script OPEN_ITEMS.md marks claim #5b/#5c as VERIFY (emigrant age-profile assumption; 2011 Census paired with 2023 KMS). On-screen caveat added; no new narration generated.",
    },

    # --- general-02 ---
    "g02_s1_viral-50-couples": {
        "cta_cat": "SHARE",
        "cta_text": "ആ ഫോർവേഡ് അയച്ചവർക്ക് ഇതും അയച്ചുകൊടുക്കൂ.",
        "ig_hook": "ആ വൈറൽ പഠനത്തിൽ വെറും 50 പേർ!",
        "cover_text": "50 ദമ്പതികൾ.\nകോടിക്കണക്കിന് ഷെയർ.",
        "cover_frac": 0.45,
        "caption": "'അറേഞ്ച്ഡ് മാരേജിൽ സ്നേഹം കൂടും, ലവ് മാരേജിൽ കുറയും' എന്ന ഫോർവേഡിന് പിന്നിൽ വെറും 50 ദമ്പതികളുടെ ഒരു പഠനമാണ് — അതിന്റെ മുഴുവൻ ഒറിജിനൽ പേപ്പർ ഓൺലൈനിൽ ലഭ്യവുമല്ല. ഇത് ആ ഫോർവേഡ് അയക്കുന്നവർക്ക് അയച്ചുകൊടുക്കൂ.",
        "hashtags": "#malayalam #relationships #factcheck #arrangedmarriage #knitter",
        "changes": "Removed unexplained 'പച്ച വാതിലോ ചുവപ്പോ?' from YT CTA; replaced with SHARE CTA tailored to WhatsApp forwards; IG safe zones + cover.",
        "status": "flagged_minor",
        "issues": "Cue [56] says 'ഈ വീഡിയോയ്ക്ക് വേണ്ടി തിരഞ്ഞപ്പോൾ' — still natural on IG Reels.",
    },
    "g02_s2_no-return-shop": {
        "cta_cat": "FOLLOW",
        "cta_text": "മനസ്സിന്റെ സയൻസ് മലയാളത്തിൽ • @knit_ter__",
        "ig_hook": "ഡിവോഴ്സ് കുറവ് = സന്തോഷം കൂടുതലോ?",
        "cover_text": "റിട്ടേൺ ഇല്ലാത്ത\nകട പോലെയോ?",
        "cover_frac": 0.50,
        "caption": "ഒരു കടയിൽ നിന്ന് ആരും സാധനം തിരിച്ചു കൊടുക്കുന്നില്ലെങ്കിൽ അത് സാധനം നല്ലതായതുകൊണ്ടാവാം — അല്ലെങ്കിൽ ആ കട റിട്ടേൺ സ്വീകരിക്കാത്തതുകൊണ്ടാവാം. ബന്ധങ്ങളിലെ 'ബാരിയേഴ്സ്' സൈക്കോളജി. കൂടുതൽ വീഡിയോകൾക്ക് @knit_ter__ ഫോളോ ചെയ്യൂ.",
        "hashtags": "#malayalam #psychology #relationships #kerala #knitter",
        "changes": "Replaced YT Subscribe/bell with IG FOLLOW CTA displaying @knit_ter__; IG safe zones + cover.",
        "status": "pass",
        "issues": "None.",
    },
    "g02_s3_two-types-of-love": {
        "cta_cat": "COMMENT",
        "cta_text": "നിങ്ങളുടേത് അറേഞ്ച്ഡോ ലവ്വോ? അതോ രണ്ടും ചേർന്നതോ?",
        "ig_hook": "കല്യാണം കഴിഞ്ഞാൽ സ്നേഹം കുറയുമോ?",
        "cover_text": "സ്നേഹം രണ്ടുതരം.\nഏതാണ് നിലനിൽക്കും?",
        "cover_frac": 0.42,
        "caption": "പ്രണയാവേശം കാലക്രമേണ കുറയുമെങ്കിലും സൗഹൃദസ്നേഹം വർഷങ്ങൾ കൊണ്ട് വളരാം. ഏത് വാതിലിലൂടെ കയറി എന്നതിനേക്കാൾ, അകത്ത് എങ്ങനെ ജീവിക്കുന്നു എന്നതാണ് പ്രധാനം. നിങ്ങളുടെ അനുഭവം എന്താണ്?",
        "hashtags": "#malayalam #love #marriage #relationships #knitter",
        "changes": "Matched CTA to spoken ending question; IG safe zones + dedicated cover.",
        "status": "flagged_minor",
        "issues": "Cue [80] opens with 'മൂന്ന്:' (dangling list number from full video) and cue [180] says 'ഏത് വാതിലിലൂടെ' (doors visual IS shown). Cannot trim 'മൂന്ന്:' cleanly without new voice/risking pause cut — flagged for Anees.",
    },

    # --- general-03 ---
    "g03_s1_silent-dinner": {
        "cta_cat": "YOUTUBE",
        "cta_text": "മുഴുവൻ വീഡിയോ YouTube-ൽ • @knitterchannel",
        "ig_hook": "വഴക്കില്ലാത്ത വീട്ടിലും ഡിവോഴ്സോ?",
        "cover_text": "വഴക്കില്ല.\nപക്ഷേ മിണ്ടാട്ടമില്ല.",
        "cover_frac": 0.48,
        "caption": "വഴക്കില്ലാത്തതുകൊണ്ട് മാത്രം ഒരു ബന്ധം സുരക്ഷിതമാണെന്ന് കരുതരുത്. അത്താഴ മേശയിലെ നിശ്ശബ്ദതയെ ഗവേഷകർ ഗൗരവമായി കാണുന്നത് എന്തുകൊണ്ട്? YouTube-ൽ Knitter തിരഞ്ഞ് മുഴുവൻ വീഡിയോ കാണാം (@knitterchannel).",
        "hashtags": "#malayalam #relationships #marriage #psychology #knitter",
        "changes": "Replaced YT downward-arrow pill with @knitterchannel YouTube CTA; IG safe zones + cover; kept full-cinema dinner shot centered cleanly.",
        "status": "pass",
        "issues": "None. Keeps clean cliffhanger ending on 'ഡിവോഴ്സിന്റെ ഏറ്റവും വലിയ മുന്നറിയിപ്പ് വഴക്കല്ല.'",
    },
    "g03_s2_stress-spillover": {
        "cta_cat": "SHARE",
        "cta_text": "പങ്കാളിയ്ക്ക് അയച്ചുകൊടുക്കേണ്ട ഒരു കാര്യം.",
        "ig_hook": "പ്രശ്നം ഓഫീസിൽ. മുറിവ് വീട്ടിൽ.",
        "cover_text": "പ്രശ്നം ഓഫീസിൽ.\nമുറിവ് വീട്ടിൽ.",
        "cover_frac": 0.50,
        "caption": "ഓഫീസിലെ സമ്മർദ്ദവും പണത്തിന്റെ ടെൻഷനും വീട്ടിലെ സംസാരത്തിൽ എങ്ങനെയാണ് മുറിവായി വീഴുന്നത്? 'സ്ട്രെസ് സ്പിൽഓവർ' — ഇത് അറിയേണ്ട ഒരാൾക്ക് അയച്ചുകൊടുക്കൂ.",
        "hashtags": "#malayalam #relationships #stress #family #knitter",
        "changes": "Replaced YT Subscribe with relatable SHARE CTA; IG safe zones + cover.",
        "status": "flagged_minor",
        "issues": "Cue [86] mentions 'വള്ളത്തിന് പുറത്തേക്കാണ്' (boat metaphor from full video; boat visual is on screen so still understandable).",
    },
    "g03_s3_for-the-kids": {
        "cta_cat": "COMMENT",
        "cta_text": "ഈ ഉപദേശത്തോട് നിങ്ങൾ യോജിക്കുന്നുണ്ടോ?",
        "ig_hook": "\"കുട്ടികളെ ഓർത്ത് സഹിക്ക്\" — സത്യമെന്ത്?",
        "cover_text": "കുട്ടികളെ ഓർത്ത്\nസഹിക്കണോ?",
        "cover_frac": 0.45,
        "caption": "25 വർഷം നീണ്ട പഠനം പറയുന്നത് ചോദ്യം 'ഒരുമിച്ച് നിൽക്കണോ' എന്നതല്ല, 'വീട്ടിൽ എത്ര സംഘർഷമുണ്ട്' എന്നതാണ് എന്നാണ്. നമ്മുടെ നാട്ടിലെ ഈ പഴയ ഉപദേശത്തെക്കുറിച്ച് നിങ്ങളുടെ അഭിപ്രായം എന്താണ്?",
        "hashtags": "#malayalam #parenting #relationships #kerala #knitter",
        "changes": "Refined IG comment prompt to specific debate question; IG safe zones + cover.",
        "status": "pass",
        "issues": "None.",
    },

    # --- general-04 ---
    "g04_s1_stuck-in-middle": {
        "cta_cat": "YOUTUBE",
        "cta_text": "മുഴുവൻ വീഡിയോ YouTube-ൽ • @knitterchannel",
        "ig_hook": "അമ്മയോ ഭാര്യയോ? ആരുടെ ഭാഗം?",
        "cover_text": "അമ്മയോ ഭാര്യയോ?\nനടുക്ക് ഭർത്താവ്.",
        "cover_frac": 0.45,
        "ranges_override": [[1, 8]],
        "crops_override": {"1-8": {"mode": "tall", "zoom": 1.12}},
        "caption": "അമ്മയുടെ ഭാഗം പറഞ്ഞാൽ ഭാര്യ ഒറ്റയ്ക്കാകും. ഭാര്യയുടെ ഭാഗം പറഞ്ഞാൽ അമ്മയ്ക്ക് വിഷമം. ഈ വഴക്ക് യഥാർത്ഥത്തിൽ രണ്ട് സ്ത്രീകൾ തമ്മിലല്ല. പൂർണ്ണമായ വിശദീകരണം YouTube-ൽ Knitter തിരഞ്ഞ് കാണാം (@knitterchannel).",
        "hashtags": "#malayalam #kerala #family #relationships #knitter",
        "changes": "FIXED ChatGPT issue #1: trimmed trailing incomplete cue [9] ('അതാണ്') -> ends cleanly at cue [8] ('കാരണം, ഈ വഴക്ക് യഥാർത്ഥത്തിൽ രണ്ട് സ്ത്രീകൾ തമ്മിലല്ല.'). Replaced YT arrow with @knitterchannel CTA; IG safe zones + cover.",
        "status": "fixed",
        "issues": "Resolved incomplete ending ('അതാണ്' removed). Cue [9] and [10] ('ഇന്ന് നമ്മൾ നോക്കുന്നത്') omitted cleanly at sentence boundary.",
    },
    "g04_s2_postman-trap": {
        "cta_cat": "SAVE",
        "cta_text": "മറക്കാതിരിക്കാൻ സേവ് ചെയ്തുവെക്കൂ.",
        "ig_hook": "ഭർത്താവ് 'പോസ്റ്റ്മാൻ' ആയാൽ…",
        "cover_text": "വീട്ടിലെ 'പോസ്റ്റ്മാൻ'\nആകരുത്!",
        "cover_frac": 0.48,
        "caption": "അമ്മയുടെ പരാതി ഭാര്യയുടെ അടുത്തേക്ക്, ഭാര്യയുടെ പരാതി അമ്മയുടെ അടുത്തേക്ക് — ഫാമിലി തെറാപ്പിയിൽ ഇതിനെ 'ട്രയാംഗുലേഷൻ' എന്ന് വിളിക്കും. കേൾക്കുക, പക്ഷേ ചുമന്നുകൊണ്ട് നടക്കരുത്. ഓർക്കാൻ സേവ് ചെയ്യാം.",
        "hashtags": "#malayalam #family #psychology #boundaries #knitter",
        "changes": "Switched YT Subscribe to practical SAVE CTA; IG safe zones + cover.",
        "status": "flagged_minor",
        "issues": "Cue [84] begins with 'രണ്ട്. പോസ്റ്റ്മാന്റെ ജോലി നിർത്തുക.' (dangling #2 without #1). Content is fully understandable, flagged for Anees.",
    },
    "g04_s3_same-fear": {
        "cta_cat": "SHARE",
        "cta_text": "ഇത് മനസ്സിലാക്കേണ്ട ഒരാൾക്ക് അയച്ചുകൊടുക്കൂ.",
        "ig_hook": "രണ്ടുപേർക്കും ഒരൊറ്റ പേടിയാണ്!",
        "cover_text": "രണ്ടുപേർക്കും\nഒരൊറ്റ പേടി!",
        "cover_frac": 0.46,
        "caption": "'എനിക്ക് ഇവനെ നഷ്ടപ്പെടുമോ?' — അമ്മയുടെയും ഭാര്യയുടെയും ഉള്ളിൽ പലപ്പോഴും ഒരേ പേടിയാണ്. സ്നേഹം ആദ്യം, അതിര് അതിന് ശേഷം. ഇത് മനസ്സിലാക്കേണ്ട ഒരാൾക്ക് അയച്ചുകൊടുക്കൂ.",
        "hashtags": "#malayalam #family #relationships #kerala #knitter",
        "changes": "Switched to emotional SHARE CTA; IG safe zones + cover.",
        "status": "flagged_minor",
        "issues": "Cue [39] says 'അതുകൊണ്ടാണ് പറഞ്ഞത്' and cue [92] opens with 'നാല്.' (dangling #4 from full video). Emotional payoff remains strong; flagged for Anees.",
    },

    # --- general-05 ---
    "g05_s1_four-habits": {
        "cta_cat": "SAVE",
        "cta_text": "വഴക്കിനിടയിൽ ഓർക്കാൻ സേവ് ചെയ്യാം.",
        "ig_hook": "ഈ 4 ശീലങ്ങൾ ബന്ധം തകർക്കും!",
        "cover_text": "ബന്ധം തകർക്കുന്ന\n4 ശീലങ്ങൾ",
        "cover_frac": 0.55,
        "ranges_override": [[1, 7], [34, 34], [45, 45], [53, 53], [56, 56], [64, 64]],
        "crops_override": {
            "1-7": {"mode": "tall", "zoom": 1.12},
            "34-34": {"mode": "tall", "zoom": 1.10},
            "45-45": {"mode": "tall", "zoom": 1.10},
            "53-53": {"mode": "tall", "zoom": 1.10},
            "56-56": {"mode": "tall", "zoom": 1.10},
            "64-64": {"mode": "tall", "zoom": 1.10},
        },
        "caption": "കുറ്റപ്പെടുത്തൽ, സ്വയം ന്യായീകരിക്കൽ, പുച്ഛം (കുത്തുവാക്ക്), മതില് കെട്ടി മിണ്ടാതിരിക്കൽ — വഴക്കല്ല, വഴക്കിടുന്ന രീതിയാണ് പ്രശ്നം. ഓർക്കാൻ സേവ് ചെയ്തുവെക്കൂ.",
        "hashtags": "#malayalam #relationships #communication #psychology #knitter",
        "changes": "FIXED ChatGPT issue #2: inserted missing habit #2 — cue [45] ('രണ്ടാമത്തേത് ഡിഫൻസീവ്നെസ്സ്, എന്ന് വെച്ചാൽ സ്വയം ന്യായീകരിക്കുക.'). Now cleanly lists 1, 2, 3, and 4! Switched CTA to SAVE; IG safe zones + cover.",
        "status": "fixed",
        "issues": "Resolved missing second habit (cue [45] added from approved original episode). Est. duration ~50.1 s.",
    },
    "g05_s2_stonewalling-secret": {
        "cta_cat": "SAVE",
        "cta_text": "മറക്കാതിരിക്കാൻ സേവ് ചെയ്തുവെക്കൂ.",
        "ig_hook": "മിണ്ടാതിരിക്കുന്നത് 'കൂൾ' ആണോ?",
        "cover_text": "പുറമേ കൂൾ.\nഉള്ളിൽ അലാറം!",
        "cover_frac": 0.48,
        "caption": "വഴക്കിനിടയിൽ മിണ്ടാതിരിക്കുന്നത് 'ഒരു വിഷയവുമില്ല' എന്നതിന്റെ തെളിവല്ല — പലപ്പോഴും അത് ഉള്ളിൽ നെഞ്ചിടിപ്പ് കൂടുന്ന 'ഫ്ലഡിങ്' അവസ്ഥയാണ്. ആവശ്യം വരുമ്പോൾ ഓർക്കാൻ സേവ് ചെയ്യൂ.",
        "hashtags": "#malayalam #psychology #relationships #emotions #knitter",
        "changes": "Switched YT Subscribe to actionable SAVE CTA; IG safe zones + cover.",
        "status": "pass",
        "issues": "None.",
    },
    "g05_s3_94-percent-myth": {
        "cta_cat": "COMMENT",
        "cta_text": "ഈ 94% കണക്ക് നിങ്ങൾ മുമ്പ് കേട്ടിട്ടുണ്ടോ?",
        "ig_hook": "94% പ്രവചനം: സത്യമെന്താണ്?",
        "cover_text": "94% പ്രവചനം:\nശരിക്കുള്ള സത്യം",
        "cover_frac": 0.45,
        "ranges_override": [[100, 108]],
        "crops_override": {"100-108": {"mode": "tall", "zoom": 1.10}},
        "caption": "'ഡിവോഴ്സ് 94% കൃത്യമായി പ്രവചിക്കാം' എന്ന വാദത്തിന് പിന്നിലെ പഠനത്തിൽ ശരിക്കും പിരിഞ്ഞത് വെറും 7 ദമ്പതികളാണ്. ഇത് ഒരു ജ്യോത്സ്യമല്ല, വാണിംഗ് സിഗ്നൽ മാത്രം. ഈ കണക്ക് നിങ്ങൾ മുമ്പ് കേട്ടിട്ടുണ്ടോ?",
        "hashtags": "#malayalam #factcheck #psychology #relationships #knitter",
        "changes": "FIXED ChatGPT issue #3: removed unexplained 1-4 spoken prompt (cues [146-147]) because the 4 habits aren't listed inside this Reel. Replaced with specific comment question about the 94% stat; IG safe zones + cover.",
        "status": "fixed",
        "issues": "Resolved unexplained '1-4' comment prompt. Crisp ~34 s standalone myth-buster.",
    },

    # --- general-06 ---
    "g06_s1_leave-week-fight": {
        "cta_cat": "SHARE",
        "cta_text": "ഇത് ആരെയെങ്കിലും ഓർമിപ്പിച്ചോ?",
        "ig_hook": "ലീവിന് വന്നിട്ടും വഴക്ക്?",
        "cover_text": "ലീവിന് വന്നിട്ടും\nഒരാഴ്ചയിൽ വഴക്ക്?",
        "cover_frac": 0.48,
        "caption": "മാസങ്ങളോളം ഫോണിൽ സ്നേഹത്തോടെ സംസാരിച്ചവർ നേരിൽ കാണുമ്പോൾ ചെറിയ കാര്യങ്ങൾക്ക് വഴക്കിടുന്നത് നിങ്ങളുടെ വീട്ടിൽ മാത്രമുള്ള പ്രശ്നമല്ല. ഇത് ആരെയെങ്കിലും ഓർമിപ്പിച്ചോ?",
        "hashtags": "#malayalam #pravasi #gulfmalayali #relationships #knitter",
        "changes": "Replaced YT downward-arrow pill with emotional SHARE CTA; IG safe zones + cover.",
        "status": "flagged_minor",
        "issues": "Cue [67] mentions 'ഫൈസൽ' and 'സജ്ന' without formal intro — still reads naturally as an example couple.",
    },
    "g06_s2_idealization-expiry": {
        "cta_cat": "FOLLOW",
        "cta_text": "ഇതുപോലുള്ള വീഡിയോകൾക്ക് Knitter ഫോളോ ചെയ്യൂ.",
        "ig_hook": "ഫോൺ സ്നേഹത്തിന് എക്സ്പയറി ഡേറ്റ്!",
        "cover_text": "ഫോൺ സ്നേഹത്തിന്\nഎക്സ്പയറി ഡേറ്റ്!",
        "cover_frac": 0.48,
        "caption": "അകലെയാകുമ്പോൾ മറ്റേയാളെ നമ്മൾ മനസ്സിൽ കൂടുതൽ സുന്ദരമായി വരച്ചുവെക്കും — 'ഐഡിയലൈസേഷൻ'. അതിന്റെ എക്സ്പയറി ഡേറ്റാണ് ലീവ്! കൂടുതൽ വീഡിയോകൾക്ക് @knit_ter__ ഫോളോ ചെയ്യൂ.",
        "hashtags": "#malayalam #pravasi #longdistance #psychology #knitter",
        "changes": "Replaced YT Subscribe/bell with IG FOLLOW CTA (@knit_ter__ displayed in subtitle line); IG safe zones + cover.",
        "status": "pass",
        "issues": "None.",
    },
    "g06_s3_pravasi-loneliness": {
        "cta_cat": "SHARE",
        "cta_text": "ഇത് മനസ്സിലാക്കേണ്ട ഒരാൾക്ക് അയച്ചുകൊടുക്കൂ.",
        "ig_hook": "പ്രവാസി = പണം അയക്കുന്ന ആളല്ല",
        "cover_text": "രണ്ടുപേരും ഒളിപ്പിക്കുന്ന\nആ ഒറ്റപ്പെടൽ",
        "cover_frac": 0.48,
        "ranges_override": [[88, 97]],
        "crops_override": {"88-97": {"mode": "tall", "zoom": 1.12}},
        "caption": "നാട്ടിലെ ഒറ്റപ്പെടൽ മാത്രമല്ല, പ്രവാസിയുടെ മുറിയിലും അതേ നിശ്ശബ്ദതയുണ്ട്. നമ്മുടെ നാട്ടിൽ പ്രവാസി എന്നാൽ പണം അയക്കുന്ന ഒരാളാണ് — വിഷമം പറയുന്ന ഒരാളല്ല. ഇത് മനസ്സിലാക്കേണ്ട ഒരാൾക്ക് അയച്ചുകൊടുക്കൂ.",
        "hashtags": "#pravasi #malayalam #gulfmalayali #kerala #knitter",
        "changes": "TEST REEL #1. Removed competing spoken 'കമന്റിൽ പറയൂ' (cues [131-132]) so emotional payoff lands cleanly on cue [97] right into the single primary SHARE CTA; tightened IG safe zones (top 220, bottom 420, right 160); added dedicated 1080x1920 cover.",
        "status": "fixed_test_sample",
        "issues": "Cue [92] says 'ഫൈസലിനെ പോലുള്ളവർ' — reads naturally as 'people like Faisal'. No blockers; ready for Claude cloud render.",
    },

    # --- series-01-redo ---
    "s01r_s1_lab-report-normal": {
        "cta_cat": "YOUTUBE",
        "cta_text": "മുഴുവൻ വീഡിയോ YouTube-ൽ • @knitterchannel",
        "ig_hook": "റിപ്പോർട്ടിൽ എല്ലാം നോർമൽ. പക്ഷേ…",
        "cover_text": "റിപ്പോർട്ട് നോർമൽ.\nലാബിൽ കാണാത്തത്!",
        "cover_frac": 0.45,
        "ranges_override": [[1, 8], [50, 53]],
        "crops_override": {"1-8": {"mode": "tall", "zoom": 1.18}, "50-53": {"mode": "tall", "zoom": 1.12}},
        "context_note": "ഏകദേശ താരതമ്യം • പാശ്ചാത്യ പഠനങ്ങൾ",
        "caption": "മക്കൾ വിദേശത്ത്, വീട്ടിൽ രണ്ടുപേർ മാത്രം. ഷുഗറും ബിപിയും നോർമലായാലും ഒരു ലാബിലും അളക്കാത്ത ഒരു അപകടമുണ്ട് — ഒറ്റപ്പെടൽ. (3 ലക്ഷത്തിലധികം ആളുകളെ ഉൾപ്പെടുത്തിയ പഠനങ്ങളുടെ ഏകദേശ താരതമ്യം.) മുഴുവൻ വീഡിയോ YouTube-ൽ (@knitterchannel).",
        "hashtags": "#malayalam #kerala #loneliness #health #knitter",
        "changes": "FIXED ChatGPT issue #5: added cues [50-53] from approved episode so the smoking comparison is properly contextualized with 300,000+ people & alcohol/smoking risk size + on-screen caveat badge. Replaced YT arrow with @knitterchannel CTA; IG safe zones + cover.",
        "status": "fixed",
        "issues": "Most underlying studies in Holt-Lunstad 2010 are Western (disclosed in full episode). On-screen qualifier added.",
    },
    "s01r_s2_three-experiments": {
        "cta_cat": "FOLLOW",
        "cta_text": "മനസ്സിന്റെ സയൻസ് മലയാളത്തിൽ • @knit_ter__",
        "ig_hook": "നല്ല ബന്ധങ്ങൾ ശരീരത്തെ മാറ്റുമോ?",
        "cover_text": "വഴക്കിട്ടാൽ മുറിവ്\nഉണങ്ങാൻ വൈകും!",
        "cover_frac": 0.55,
        "ranges_override": [[56, 68], [71, 76]],
        "crops_override": {"56-68": {"mode": "tall", "zoom": 1.15}, "71-76": {"mode": "tall", "zoom": 1.15}},
        "caption": "കൈ പിടിച്ചാൽ ബ്രെയിൻ ശാന്തമാകും, പലതരം ബന്ധങ്ങളുള്ളവർക്ക് ജലദോഷം കുറയും, ശത്രുതയുള്ള ദമ്പതികളുടെ മുറിവുണങ്ങാൻ 2 ദിവസം കൂടും! മനസ്സിന്റെ സയൻസ് മലയാളത്തിൽ — @knit_ter__ ഫോളോ ചെയ്യൂ.",
        "hashtags": "#malayalam #science #psychology #relationships #knitter",
        "changes": "FIXED missing experiment #2: inserted cues [63-68] (cold virus experiment) so narration promising 'മൂന്ന് പരീക്ഷണങ്ങൾ' now actually delivers all 3! Total ~68 s (valid for IG Reels <= 90 s). Switched CTA to FOLLOW @knit_ter__.",
        "status": "fixed",
        "issues": "Resolved missing 2nd experiment. Duration ~68 s (fits comfortably in IG Reels).",
    },
    "s01r_s3_alone-together": {
        "cta_cat": "COMMENT",
        "cta_text": "ഇതുപോലുള്ള വീടുകൾ നിങ്ങളുടെ നാട്ടിലുമുണ്ടോ?",
        "ig_hook": "\"ഭക്ഷണം കഴിച്ചോ?\" എന്നതിന് പകരം…",
        "cover_text": "ഒരേ വീട്ടിൽ.\nരണ്ടുപേരും ഒറ്റയ്ക്ക്.",
        "cover_frac": 0.45,
        "caption": "കൂടെ ഒരാളുണ്ടായാൽ മാത്രം പോരാ — ആ ബന്ധത്തിന്റെ ഗുണമാണ് പ്രധാനം. വീഡിയോ കോളിൽ 'ഭക്ഷണം കഴിച്ചോ?' എന്നതിന് പകരം 'ഈ ആഴ്ച നിന്നെ എന്താണ് വിഷമിപ്പിച്ചത്?' എന്ന് ചോദിച്ചുനോക്കൂ. ഇതുപോലുള്ള വീടുകൾ നിങ്ങളുടെ നാട്ടിലുമുണ്ടോ?",
        "hashtags": "#malayalam #kerala #family #loneliness #knitter",
        "changes": "Softened comment CTA so it does not pressure viewers to reveal sensitive personal details; preserved fixed 'tall' layout; IG safe zones + cover.",
        "status": "flagged_minor",
        "issues": "Cue [106] starts with 'മൂന്നാമത്തേത്,' (dangling #3) and cue [92] names Rajan & Leela without intro — still emotionally clear, flagged for Anees.",
    },

    # --- series-02-redo ---
    "s02r_s1_wet-towel": {
        "cta_cat": "SHARE",
        "cta_text": "ഈ വഴക്ക് കണ്ടിട്ടുള്ള ഒരാൾക്ക് അയച്ചുകൊടുക്കൂ.",
        "ig_hook": "ആ വഴക്ക് തോർത്തിന്റെ പേരിലല്ല!",
        "cover_text": "വഴക്ക് തോർത്തിന്റെ\nപേരിലല്ല!",
        "cover_frac": 0.48,
        "caption": "കട്ടിലിലെ നനഞ്ഞ തോർത്ത് വെറുമൊരു തുടക്കമാണ്. 11,000+ ദമ്പതികളെ പഠിച്ച ഗവേഷകർ പറയുന്നത് പങ്കാളിയുടെ സ്വഭാവത്തെക്കാൾ 4 ഇരട്ടി പങ്ക് നമ്മുടെ ഉള്ളിലാണെന്നാണ്. ഇത് പരിചയമുള്ള ഒരാൾക്ക് അയച്ചുകൊടുക്കൂ.",
        "hashtags": "#malayalam #marriage #relationships #psychology #knitter",
        "changes": "Replaced YT downward-arrow with relatable SHARE CTA; IG safe zones + cover.",
        "status": "pass",
        "issues": "None.",
    },
    "s02r_s2_smoke-alarm": {
        "cta_cat": "FOLLOW",
        "cta_text": "ഇതുപോലുള്ള വീഡിയോകൾക്ക് Knitter ഫോളോ ചെയ്യൂ.",
        "ig_hook": "സ്വഭാവപ്പൊരുത്തം വെറും 1% മാത്രം!",
        "cover_text": "സ്വഭാവപ്പൊരുത്തം\n1% മാത്രം!",
        "cover_frac": 0.48,
        "caption": "20,000+ ആളുകളിൽ പഠിച്ചപ്പോൾ സ്വഭാവം ഒരുപോലെയാണോ എന്നത് ഉണ്ടാക്കിയ വ്യത്യാസം 1%-ൽ താഴെ! മനസ്സിന്റെ സ്മോക്ക് അലാറം അറിയാൻ @knit_ter__ ഫോളോ ചെയ്യൂ.",
        "hashtags": "#malayalam #psychology #compatibility #marriage #knitter",
        "changes": "Replaced YT Subscribe/bell with IG FOLLOW CTA (@knit_ter__); IG safe zones + cover.",
        "status": "pass",
        "issues": "None.",
    },
    "s02r_s3_magic-sentence": {
        "cta_cat": "COMMENT",
        "cta_text": "ചെറിയ കാര്യം വലിയ വഴക്കായിട്ടുണ്ടോ?",
        "ig_hook": "ദേഷ്യം മാറാൻ ഒരു വാചകം മതി",
        "cover_text": "ഒരുപാട് വഴക്ക്\nതടയാൻ 1 വാചകം",
        "cover_frac": 0.50,
        "caption": "'ഇന്ന് എന്റെ മൂഡ് ശരിയല്ല, അത് നിന്റെ കുറ്റമല്ല.' — ന്യൂറോട്ടിസിസം 40% മാത്രമാണ് ജീനുകളിൽ നിന്ന് വരുന്നത്; ബാക്കി മാറ്റിയെടുക്കാം. നിങ്ങളുടെ വീട്ടിൽ ഒരു ചെറിയ കാര്യം വലിയ വഴക്കായിട്ടുണ്ടോ?",
        "hashtags": "#malayalam #relationships #communication #selfhelp #knitter",
        "changes": "Kept COMMENT CTA aligned with spoken ending; IG safe zones + cover.",
        "status": "flagged_minor",
        "issues": "Cue [91] begins with 'രണ്ടാമത്തേത്,' (dangling #2) — still clear in context, flagged for Anees.",
    },

    # --- series-03 ---
    "s03_s1_just-ok": {
        "cta_cat": "SHARE",
        "cta_text": "ഇങ്ങനെയൊരു സുഹൃത്ത് നിങ്ങൾക്കുണ്ടോ?",
        "ig_hook": "മെസ്സേജിന് വെറും 'ഓക്കെ'?",
        "cover_text": "മെസ്സേജിന് വെറും\n'ഓക്കെ'?",
        "cover_frac": 0.45,
        "caption": "ഒരു നീണ്ട മെസ്സേജിന് മറുപടി വെറും 'ഓക്കെ'. ചിലർക്ക് അത് ഒന്നുമല്ല; ചിലർക്ക് അത് 'എന്നെ വേണ്ട' എന്നാണ്. തിരസ്കരിക്കപ്പെടുമോ എന്ന പേടി തന്നെ ആ തിരസ്കരണം ഉണ്ടാക്കും — ഇങ്ങനെയൊരു സുഹൃത്തിന് അയച്ചുകൊടുക്കൂ.",
        "hashtags": "#malayalam #overthinking #psychology #relationships #knitter",
        "changes": "Replaced YT downward-arrow with relatable SHARE CTA; matched cream graph-paper light theme to IG safe zones + cover.",
        "status": "pass",
        "issues": "None.",
    },
    "s03_s2_cyberball": {
        "cta_cat": "FOLLOW",
        "cta_text": "മനസ്സിന്റെ സയൻസ് മലയാളത്തിൽ • @knit_ter__",
        "ig_hook": "കമ്പ്യൂട്ടർ മാറ്റിനിർത്തിയാലും വേദനിക്കും!",
        "cover_text": "കമ്പ്യൂട്ടർ തള്ളിയാലും\nവേദനിക്കും!",
        "cover_frac": 0.48,
        "caption": "62 രാജ്യങ്ങളിൽ 1,400+ പേർ കളിച്ച 'സൈബർബോൾ' പരീക്ഷണം: കളിക്കുന്നത് കമ്പ്യൂട്ടറാണെന്ന് പറഞ്ഞുകൊടുത്തിട്ടും മാറ്റിനിർത്തപ്പെടുമ്പോൾ വേദനിച്ചു! @knit_ter__ ഫോളോ ചെയ്യൂ.",
        "hashtags": "#malayalam #psychology #science #experiments #knitter",
        "changes": "Replaced YT Subscribe/bell with IG FOLLOW CTA (@knit_ter__); IG safe zones + light cover.",
        "status": "pass",
        "issues": "None.",
    },
    "s03_s3_three-reasons": {
        "cta_cat": "SAVE",
        "cta_text": "അടുത്ത തവണ ഇത് ഒന്ന് പരീക്ഷിക്കൂ. സേവ് ചെയ്യാം.",
        "ig_hook": "ആ 'ഓക്കെ'യ്ക്ക് 3 കാരണങ്ങൾ",
        "cover_text": "'ഓക്കെ' കണ്ടാൽ\nചെയ്യേണ്ടത്",
        "cover_frac": 0.45,
        "ranges_override": [[119, 128]],
        "crops_override": {"119-128": {"mode": "tall", "zoom": 1.08}},
        "caption": "ഒരു മെസ്സേജ് കണ്ടാൽ ഉടനെ റിയാക്ട് ചെയ്യാതെ: 1) അലാറം തിരിച്ചറിയുക, 2) തെളിവ് നോക്കുക, 3) മറ്റ് 3 കാരണങ്ങൾ കണ്ടെത്തുക (മീറ്റിംഗ്, ഡ്രൈവിംഗ്, ക്ഷീണം). ആവശ്യം വരുമ്പോൾ നോക്കാൻ സേവ് ചെയ്യൂ.",
        "hashtags": "#malayalam #overthinking #communication #tips #knitter",
        "changes": "Removed trailing 'കമന്റിൽ എഴുതുക' (cue [168]) so spoken ending matches single primary SAVE CTA cleanly; IG safe zones + light cover.",
        "status": "fixed",
        "issues": "None. Cue [168] removed to avoid competing Comment/Save CTAs.",
    },

    # --- series-04 ---
    "s04_s1_worst-sentence": {
        "cta_cat": "SHARE",
        "cta_text": "ഇത് മനസ്സിലാക്കേണ്ട ഒരാൾക്ക് അയച്ചുകൊടുക്കൂ.",
        "ig_hook": "\"ഞാൻ ദേഷ്യത്തിൽ പറഞ്ഞതാ\" — മതിയോ?",
        "cover_text": "ദേഷ്യത്തിൽ പറഞ്ഞതാ.\nഅത് മതിയോ?",
        "cover_frac": 0.45,
        "caption": "10 മിനിറ്റ് കഴിഞ്ഞ് ദേഷ്യം മാറും. പക്ഷേ പറഞ്ഞ വാക്ക് ബാക്കിയാകും. പറയാതിരുന്നെങ്കിൽ എന്ന് പിന്നീട് തോന്നിയിട്ടില്ലേ? ഇത് മനസ്സിലാക്കേണ്ട ഒരാൾക്ക് അയച്ചുകൊടുക്കൂ.",
        "hashtags": "#malayalam #relationships #anger #marriage #knitter",
        "changes": "Replaced YT downward-arrow with emotional SHARE CTA; IG safe zones + cover.",
        "status": "pass",
        "issues": "None.",
    },
    "s04_s2_flooding-body": {
        "cta_cat": "FOLLOW",
        "cta_text": "ഇതുപോലുള്ള വീഡിയോകൾക്ക് Knitter ഫോളോ ചെയ്യൂ.",
        "ig_hook": "'ഇന്നെങ്കിലും' — ഒറ്റ വാക്ക് മതി!",
        "cover_text": "ഒറ്റ വാക്ക്.\nവലിയ വഴക്ക്!",
        "cover_frac": 0.48,
        "caption": "വികാരം നമ്മളെ കീഴടക്കുമ്പോൾ (Emotional Flooding) കേട്ട കാര്യം മനസ്സിൽ വെച്ച് ചിന്തിക്കാൻ തന്നെ ബുദ്ധിമുട്ടാകും. മനസ്സിന്റെ സയൻസ് മലയാളത്തിൽ — @knit_ter__ ഫോളോ ചെയ്യൂ.",
        "hashtags": "#malayalam #emotions #psychology #relationships #knitter",
        "changes": "Replaced YT Subscribe/bell with IG FOLLOW CTA (@knit_ter__); IG safe zones + cover; keeps clean Manu/Meera top-bottom stack.",
        "status": "pass",
        "issues": "None.",
    },
    "s04_s3_pause-time": {
        "cta_cat": "COMMENT",
        "cta_text": "നിങ്ങളുടെ വീട്ടിൽ ഇതിന് പറ്റിയ വാക്ക് ഏതാണ്?",
        "ig_hook": "വഴക്കിനിടയിൽ മിണ്ടാതെ പോകരുത്!",
        "cover_text": "മിണ്ടാതെ പോകരുത്.\nഈ വാക്ക് പറയൂ!",
        "cover_frac": 0.46,
        "ranges_override": [[80, 88], [91, 91], [106, 107]],
        "crops_override": {
            "80-88": {"mode": "tall", "zoom": 1.1},
            "91-91": {"mode": "tall", "zoom": 1.10},
            "106-107": {"mode": "tall", "zoom": 1.1},
        },
        "caption": "വഴക്ക് മുറുകുമ്പോൾ ഒന്നും പറയാതെ ഇറങ്ങിപ്പോകരുത്. പകരം: 1) സ്വന്തം ശരീരം ശ്രദ്ധിക്കുക, 2) ഒരു ഇടവേള ചോദിക്കുക, 3) എപ്പോൾ തിരിച്ചുവരുമെന്ന് പറയുക, 4) പറഞ്ഞ സമയത്ത് തിരിച്ചെത്തുക! നിങ്ങളുടെ വീട്ടിൽ വഴക്ക് കൂടുന്നതിന് മുമ്പ് പറയാൻ പറ്റിയ ആ വാക്ക് എന്തായിരിക്കും?",
        "hashtags": "#malayalam #relationships #communication #kerala #knitter",
        "changes": "TEST REEL #3. Added cues [80-82] so all 4 pause steps (1-2-3-4) are complete with no dangling 'രണ്ടാമത്തെ കാര്യം' opening! Aligned single COMMENT CTA with the ending spoken question; tightened IG safe zones (top 220, bottom 420, right 160); added dedicated 1080x1920 cover.",
        "status": "fixed_test_sample",
        "issues": "Est. duration ~56 s. Cue [84] says 'മീരേ' (natural example line). No blockers; ready for Claude cloud render.",
    },

    # --- kerala-01 ---
    "k01_s1_locked-houses": {
        "cta_cat": "SHARE",
        "cta_text": "ഇത് നിങ്ങളുടെ ഫാമിലി ഗ്രൂപ്പിൽ പങ്കുവെക്കാം.",
        "ig_hook": "12 ലക്ഷം വീടുകൾ. ആരുമില്ല!",
        "cover_text": "12 ലക്ഷം വീടുകൾ.\nഉള്ളിൽ ആരുമില്ല!",
        "cover_frac": 0.48,
        "caption": "2011 സെൻസസ് പ്രകാരം കേരളത്തിൽ 12 ലക്ഷത്തോളം വീടുകൾ ആൾത്താമസമില്ലാതെ കിടക്കുകയായിരുന്നു. സന്ധ്യയ്ക്ക് ആരും ഇല്ലാത്ത മുറികളിലും ലൈറ്റ് ഇടുന്ന അമ്മമാർ... നിങ്ങളുടെ ഫാമിലി ഗ്രൂപ്പിൽ പങ്കുവെക്കാം.",
        "hashtags": "#kerala #malayalam #keralahouses #society #knitter",
        "changes": "Replaced YT downward-arrow with family-relatable SHARE CTA; IG safe zones + cover.",
        "status": "pass",
        "issues": "None. Note: 'ടീച്ചർ' in cue [31] reads clearly from context as an example elderly mother.",
    },
    "k01_s2_harvard-dorms": {
        "cta_cat": "FOLLOW",
        "cta_text": "കേരളവും മനഃശാസ്ത്രവും • @knit_ter__ ഫോളോ ചെയ്യൂ",
        "ig_hook": "വലിയ വീട് സന്തോഷം തരില്ല!",
        "cover_text": "വലിയ വീട്\nസന്തോഷം തരില്ല!",
        "cover_frac": 0.48,
        "caption": "ഹാർവാർഡ് ഹോസ്റ്റൽ പഠനം: കെട്ടിടത്തിന്റെ ഭംഗിയല്ല, ചുറ്റുമുള്ള ആളുകളാണ് സന്തോഷം തീരുമാനിക്കുന്നത് — 'ഇംപാക്ട് ബയസ്'. കേരള സമൂഹവും മനഃശാസ്ത്രവും അറിയാൻ @knit_ter__ ഫോളോ ചെയ്യൂ.",
        "hashtags": "#kerala #malayalam #psychology #harvard #knitter",
        "changes": "Replaced YT Subscribe/bell with IG FOLLOW CTA (@knit_ter__); IG safe zones + cover.",
        "status": "pass",
        "issues": "None.",
    },
    "k01_s3_ten-year-test": {
        "cta_cat": "SAVE",
        "cta_text": "വീട് പണിയുന്നതിന് മുമ്പ് നോക്കാൻ സേവ് ചെയ്യൂ.",
        "ig_hook": "വീട് പണിയാൻ ഒരു 10 വർഷ ടെസ്റ്റ്!",
        "cover_text": "വീട് പണിയും മുമ്പ്\n10 വർഷ ടെസ്റ്റ്",
        "cover_frac": 0.48,
        "ranges_override": [[63, 65], [82, 86]],
        "crops_override": {"63-65": {"mode": "tall", "zoom": 1.08}, "82-86": {"mode": "tall", "zoom": 1.05}},
        "caption": "പ്ലാൻ വരയ്ക്കുന്നതിന് മുമ്പ് ഓരോ മുറിയിലും 10 വർഷം കഴിഞ്ഞ് ആരുറങ്ങുമെന്ന് ഒരു പേപ്പറിൽ എഴുതി നോക്കൂ. പേര് എഴുതാൻ പറ്റാത്ത മുറിക്ക് മുടക്കേണ്ട പൈസ മാറ്റിവെക്കാം! സേവ് ചെയ്തുവെക്കൂ.",
        "hashtags": "#kerala #malayalam #homebuilding #architecture #knitter",
        "changes": "Removed trailing 'കമന്റിൽ പറയൂ' (cues [118-119]) so ending aligns cleanly with single primary SAVE CTA; IG safe zones + cover.",
        "status": "fixed",
        "issues": "None.",
    },

    # --- kerala-02 ---
    "k02_s1_2am-call": {
        "cta_cat": "SHARE",
        "cta_text": "വിദേശത്തേക്ക് പോകുന്ന ഒരാളുടെ വീട്ടിലേക്ക് അയക്കൂ.",
        "ig_hook": "രാത്രി 2 മണി. 30 ലക്ഷം ലോൺ.",
        "cover_text": "രാത്രി 2 മണി.\n30 ലക്ഷം ലോൺ.",
        "cover_frac": 0.22,
        "caption": "'അച്ഛാ, ഇവിടെ ജോലി പോയി...' — തിരിച്ചുവരാൻ അച്ഛൻ പറയില്ല, എനിക്ക് വയ്യ എന്ന് മകനും പറയില്ല. വിദേശത്തേക്ക് പോകുന്നതിനെക്കുറിച്ച് ചിന്തിക്കുന്ന കുടുംബങ്ങൾക്ക് അയച്ചുകൊടുക്കൂ.",
        "hashtags": "#kerala #malayalam #studyabroad #keralamigration #knitter",
        "changes": "Replaced YT downward-arrow with impactful SHARE CTA; IG safe zones + cover.",
        "status": "pass",
        "issues": "None. Note: parent video xSK_AEW9KL8 was scheduled on YouTube.",
    },
    "k02_s2_california-illusion": {
        "cta_cat": "FOLLOW",
        "cta_text": "മനസ്സിന്റെ സയൻസ് മലയാളത്തിൽ • @knit_ter__",
        "ig_hook": "വിദേശത്തെ ഫോട്ടോയിൽ കാണാത്തത്!",
        "cover_text": "ഫോട്ടോയിൽ\nകാണാത്ത സത്യം",
        "cover_frac": 0.45,
        "caption": "കാലിഫോർണിയയിലെ വെയിലും മിഡ്‌വെസ്റ്റിലെ മഞ്ഞും: രണ്ടുകൂട്ടരുടെയും സന്തോഷം ഒന്നുതന്നെയായിരുന്നു! 'ഫോക്കസിംഗ് ഇല്യൂഷൻ'. മനസ്സിന്റെ സയൻസ് മലയാളത്തിൽ — @knit_ter__ ഫോളോ ചെയ്യൂ.",
        "hashtags": "#kerala #malayalam #studyabroad #psychology #knitter",
        "changes": "Replaced YT Subscribe/bell with IG FOLLOW CTA (@knit_ter__); IG safe zones + cover.",
        "status": "pass",
        "issues": "None.",
    },
    "k02_s3_sunk-cost": {
        "cta_cat": "COMMENT",
        "cta_text": "ലോൺ എടുത്ത് വിദേശത്ത് പോയവരുടെ അനുഭവം എന്താണ്?",
        "ig_hook": "മടങ്ങാൻ വയ്യാത്തതിന്റെ സൈക്കോളജി!",
        "cover_text": "30 ലക്ഷം ലോൺ:\nമടങ്ങാൻ വയ്യാത്തത്!",
        "cover_frac": 0.42,
        "caption": "നാടക ടിക്കറ്റിന് മുഴുവൻ വില കൊടുത്തവർ കൂടുതൽ നാടകങ്ങൾക്ക് പോയത് പോലെ — 'സങ്ക് കോസ്റ്റ്'. അതുകൊണ്ടാണ് 30 ലക്ഷം മുടക്കിയാൽ തിരിച്ചുവാ എന്ന് പറയാൻ കഴിയാതെ പോകുന്നത്. നിങ്ങളുടെ നാട്ടിലെ അനുഭവം എന്താണ്?",
        "hashtags": "#kerala #malayalam #keralamigration #psychology #knitter",
        "changes": "Kept fixed 'tall' layout (no ₹30 ലക്ഷം clipping) and COMMENT CTA matching spoken ending; IG safe zones + cover.",
        "status": "pass",
        "issues": "None.",
    },

    # --- mind-01 ---
    "m01_s1_lights-off": {
        "cta_cat": "YOUTUBE",
        "cta_text": "YouTube-ൽ Knitter തിരയൂ • @knitterchannel",
        "ig_hook": "ഉറങ്ങാൻ കിടന്നാൽ നൂറ് ചിന്തകൾ?",
        "cover_text": "ഉറങ്ങാൻ കിടന്നാൽ\nനൂറ് ചിന്തകൾ?",
        "cover_frac": 0.42,
        "ranges_override": [[1, 7]],
        "crops_override": {"1-7": {"mode": "tall", "zoom": 1.10}},
        "caption": "ഒരു പഠനത്തിൽ, ടെൻഷനടിക്കുന്ന ആളുകൾ പേടിച്ച കാര്യങ്ങളിൽ പത്തിൽ ഒമ്പതും ഒരിക്കലും സംഭവിച്ചില്ല. എന്നിട്ടും മനസ്സ് രാത്രി തന്നെ ചിന്തകൾ കൊണ്ടുവരുന്നതെന്തുകൊണ്ട്? 'വറി ടൈം' ടെക്നിക് YouTube-ൽ Knitter തിരഞ്ഞ് കാണാം (@knitterchannel).",
        "hashtags": "#malayalam #overthinking #sleep #mentalhealth #knitter",
        "changes": "FIXED ChatGPT issue #4: trimmed cue [8] ('ഇന്ന് ഒരു ചെറിയ ടെക്നിക്... പഠിക്കാൻ പോവുകയാണ്') which promised a technique not delivered in the Short! Ends cleanly on cue [7] question and directs honestly to @knitterchannel on YouTube.",
        "status": "fixed",
        "issues": "Resolved unfulfilled technique promise inside the Short. Ends on clean intrigue question.",
    },
    "m01_s2_dont-think-trap": {
        "cta_cat": "SAVE",
        "cta_text": "രാത്രി ചിന്ത വരുമ്പോൾ ഓർക്കാൻ സേവ് ചെയ്യാം.",
        "ig_hook": "\"ചിന്തിക്കരുത്\" എന്ന് പറഞ്ഞാൽ…",
        "cover_text": "ചിന്തിക്കരുത്.\nഎന്നിട്ടും കൂടുമോ?",
        "cover_frac": 0.48,
        "caption": "ഒരു ചിന്തയെ തള്ളിമാറ്റാൻ നോക്കുമ്പോൾ അത് കൂടുതൽ ശക്തിയോടെ തിരിച്ചുവരും. ചിന്ത നിർത്താൻ നോക്കാതെ അതിന് ഒരു സമയം കൊടുക്കുകയാണ് വേണ്ടത്. രാത്രി ഓർക്കാൻ സേവ് ചെയ്യാം.",
        "hashtags": "#malayalam #overthinking #psychology #mindtoolkit #knitter",
        "changes": "Replaced YT Subscribe/bell with practical SAVE CTA; IG safe zones + cover.",
        "status": "flagged_minor",
        "issues": "Cue [33] mentions 'ബിന്ദു' without intro — understandable as an example character.",
    },
    "m01_s3_worry-time-steps": {
        "cta_cat": "SAVE",
        "cta_text": "ആവശ്യം വരുമ്പോൾ നോക്കാൻ സേവ് ചെയ്തുവെക്കൂ.",
        "ig_hook": "വറി ടൈം: 3 സ്റ്റെപ്പുകൾ",
        "cover_text": "രാത്രി ചിന്തയ്ക്ക്\n3 സ്റ്റെപ്പുകൾ",
        "cover_frac": 0.45,
        "ranges_override": [[63, 65], [69, 76]],
        "crops_override": {"63-65": {"mode": "tall", "zoom": 1.05}, "69-76": {"mode": "tall", "zoom": 1.05}},
        "caption": "ഉറങ്ങാൻ കിടക്കുമ്പോഴുള്ള ഓവർതിങ്കിംഗ് മാറ്റാൻ സൈക്കോളജിസ്റ്റുകൾ ഉപയോഗിക്കുന്ന 'വറി ടൈം' — 1) എഴുതിയിടുക, 2) നാളെ ചെയ്യാൻ പറ്റുമോ എന്ന് ചോദിക്കുക, 3) പിറ്റേന്ന് വൈകുന്നേരം 15 മിനിറ്റ് ഫിക്സ് ചെയ്യുക! ആവശ്യം വരുമ്പോൾ നോക്കാൻ സേവ് ചെയ്തുവെക്കൂ.",
        "hashtags": "#malayalam #overthinking #worrytime #mentalhealth #knitter",
        "changes": "TEST REEL #2. Changed hook to 'വറി ടൈം: 3 സ്റ്റെപ്പുകൾ' so cue [63] ('ഇതിന് മൂന്ന് സ്റ്റെപ്പുകളാണ്') has immediate frame-0 context. Removed competing spoken 'കമന്റിൽ പറയൂ' (cues [107-108]) so the Reel closes cleanly on cue [76] ('നാളെ ആറ് മണിക്ക് നോക്കാം.') straight into the single primary SAVE CTA; IG safe zones (top 220, bottom 420, right 160); added dedicated 1080x1920 cover.",
        "status": "fixed_test_sample",
        "issues": "No blockers. Est. duration ~39.5 s; ready for Claude cloud render.",
    },
}

assert len(OVERRIDES) == 39, f"Expected 39 overrides, got {len(OVERRIDES)}"

def fmt_srt(sec):
    ms = int(round(max(0.0, sec) * 1000))
    h, ms = divmod(ms, 3600000)
    m, ms = divmod(ms, 60000)
    s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"

def chunk_ml(text, max_line=22):
    words = text.strip().split()
    if not words:
        return [text]
    lines, cur = [], ""
    for w in words:
        if cur and len(cur) + 1 + len(w) > max_line:
            lines.append(cur)
            cur = w
        else:
            cur = (cur + " " + w).strip()
    if cur:
        lines.append(cur)
    return ["\n".join(lines[i:i+2]) for i in range(0, len(lines), 2)]

reels = []
manifest = []
counts = {"SHARE": 0, "SAVE": 0, "FOLLOW": 0, "COMMENT": 0, "YOUTUBE": 0}

for s in YT_SPEC["shorts"]:
    sid = s["id"]
    ep = s["ep"]
    ov = OVERRIDES[sid]
    info = EP_DATA[ep]
    cues = info["cues"]
    ranges = ov.get("ranges_override", s["ranges"])
    crops = ov.get("crops_override", s["crops"])
    theme = YT_SPEC["themes"][ep]

    segs, out_chunks, srt_lines = [], [], []
    t_cur, sidx = 0.0, 1
    for a, b in ranges:
        assert 1 <= a <= b <= len(cues), f"Bad range {a}-{b} for {sid}"
        c0, c1 = cues[a-1], cues[b-1]
        prev_end = cues[a-2]["end"] if a > 1 else 0.0
        next_start = cues[b]["start"] if b < len(cues) else info["duration"]
        pre = min(0.14, max(0.02, (c0["start"] - prev_end) * 0.45)) if a > 1 else min(0.14, c0["start"])
        post = min(0.32, max(0.05, (next_start - c1["end"]) * 0.55)) if b < len(cues) else min(0.45, info["duration"] - c1["end"])
        ss = max(0.0, c0["start"] - pre)
        se = min(info["duration"], c1["end"] + post)
        sd = se - ss
        key = f"{a}-{b}"
        segs.append({
            "key": key,
            "srcStart": round(ss, 3),
            "srcEnd": round(se, 3),
            "dur": round(sd, 3),
            "crop": crops[key],
        })
        for ci in range(a-1, b):
            c = cues[ci]
            rs = max(t_cur, t_cur + (c["start"] - ss))
            re_ = min(t_cur + sd, t_cur + (c["end"] - ss))
            pieces = chunk_ml(c["text"])
            tlen = sum(max(1, len(p.replace("\n", " "))) for p in pieces)
            pc = rs
            for p in pieces:
                frac = max(1, len(p.replace("\n", " "))) / tlen
                pe = pc + (re_ - rs) * frac
                out_chunks.append({"text": p, "start": round(pc, 3), "end": round(pe, 3)})
                srt_lines.append(f"{sidx}\n{fmt_srt(pc)} --> {fmt_srt(pe)}\n{p}\n")
                sidx += 1
                pc = pe
        t_cur += sd

    tail_hold = 2.0  # brief, subtle, not a long static end screen
    total_dur = t_cur + tail_hold
    cta_start = max(0.0, t_cur - 0.5)
    counts[ov["cta_cat"]] += 1

    ig_mp4 = f"videos/instagram-reels-v1/{ep}/{sid}_IG.mp4"
    ig_srt = f"videos/instagram-reels-v1/{ep}/{sid}_IG.ml.srt"
    ig_cov = f"videos/instagram-reels-v1/{ep}/{sid}_IG_cover.png"

    reels.append({
        "id": sid,
        "ep": ep,
        "isTestSample": sid in TEST_IDS,
        "video": info["video"],
        "theme": theme,
        "igHook": ov["ig_hook"],
        "coverText": ov["cover_text"],
        "coverFrac": ov["cover_frac"],
        "contextNote": ov.get("context_note"),
        "ctaCat": ov["cta_cat"],
        "ctaText": ov["cta_text"],
        "segs": segs,
        "chunks": out_chunks,
        "contentDur": round(t_cur, 3),
        "tailHold": tail_hold,
        "ctaStart": round(cta_start, 3),
        "totalDur": round(total_dur, 3),
        "srt": "\n".join(srt_lines),
    })

    manifest.append({
        "originalShortId": sid,
        "sourceEpisode": ep,
        "isTestSample": sid in TEST_IDS,
        "finalMp4Path": ig_mp4,
        "coverPath": ig_cov,
        "srtPath": ig_srt,
        "durationSec": round(total_dur, 2),
        "openingHook": ov["ig_hook"],
        "primaryCtaCategory": ov["cta_cat"],
        "exactCtaText": ov["cta_text"],
        "suggestedInstagramCaption": ov["caption"],
        "suggestedHashtags": ov["hashtags"],
        "parentYoutubeVideoUrl": PARENT_URLS[ep],
        "changesMade": ov["changes"],
        "qualityCheckStatus": ov["status"],
        "remainingIssues": ov["issues"],
    })

    # Create target episode subdir & write ALL 39 .ml.srt text files now (pure text, zero rendering!)
    ep_out = OUT_DIR / ep
    ep_out.mkdir(parents=True, exist_ok=True)
    (ep_out / f"{sid}_IG.ml.srt").write_text("\n".join(srt_lines), encoding="utf-8")

# Save spec & manifest
(IG_DIR / "ig_spec.json").write_text(json.dumps({"counts": counts, "safeZone": {"top": 220, "bottom": 420, "left": 80, "right": 160}, "reels": reels}, ensure_ascii=False, indent=2), encoding="utf-8")
(OUT_DIR / "INSTAGRAM_MANIFEST.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")

# Save initial resumable PROGRESS_LOG.json
prog = {
    "batch": "instagram-reels-v1",
    "status": "awaiting_cloud_render_of_3_test_samples",
    "completed": [],
    "pendingTestSamples": sorted(TEST_IDS),
    "pendingRemaining": [r["id"] for r in reels if r["id"] not in TEST_IDS],
    "notes": "Do not render locally (laptop rule). Claude renders the 3 test samples in cloud first; remaining 36 wait for Anees's explicit approval.",
}
(IG_DIR / "PROGRESS_LOG.json").write_text(json.dumps(prog, ensure_ascii=False, indent=2), encoding="utf-8")

# Build INSTAGRAM_UPLOAD_KIT.md
kit_lines = [
    "# Knitter — Instagram Reels v1 Upload Kit (`@knit_ter__`)",
    "",
    f"- **Total Reels planned:** `39` (`3` test samples queued for cloud render first; remaining `36` gated on Anees's approval)",
    f"- **CTA allocation:** SHARE `{counts['SHARE']}` · SAVE `{counts['SAVE']}` · FOLLOW `{counts['FOLLOW']}` · COMMENT `{counts['COMMENT']}` · YOUTUBE `{counts['YOUTUBE']}`",
    "- **Specs:** `1080×1920`, `9:16`, `30 fps`, H.264 `yuv420p` (`bt709`), AAC `48 kHz` stereo, target `-14.5 LUFS` integrated, no music, zero ElevenLabs credits used",
    "- **Instagram safe zone applied:** `top: 220 px`, `bottom: 420 px`, `left: 80 px`, `right: 160 px` (text box width `840 px`)",
    "- **Covers:** `1080×1920` dedicated PNGs with essential art + 2–5 everyday Malayalam words centered inside the `900×900` crop-safe square (for profile grid + Reel view)",
    "- **Do NOT upload anything automatically.** No YouTube modifications made.",
    "",
    "## First 3 Test Reels (Knitter's Instagram Launch)",
    "",
]
for m in manifest:
    if not m["isTestSample"]:
        continue
    kit_lines += [
        f"### {m['originalShortId']} (`{m['primaryCtaCategory']}` · `{m['durationSec']:.1f} s`)",
        f"- **Files:** `{m['finalMp4Path']}` · `{m['coverPath']}` · `{m['srtPath']}`",
        f"- **Hook:** {m['openingHook']}",
        f"- **CTA:** {m['exactCtaText']}",
        f"- **Caption:** {m['suggestedInstagramCaption']}",
        f"- **Hashtags:** `{m['suggestedHashtags']}`",
        f"- **Parent YouTube:** {m['parentYoutubeVideoUrl']}",
        f"- **Changes:** {m['changesMade']}",
        f"- **Status:** `{m['qualityCheckStatus']}` — {m['remainingIssues']}",
        "",
    ]

kit_lines += ["## Complete 39-Reel Table", "", "| ID | Ep | CTA | Dur | Hook | Status | Parent YT |", "|---|---|---|---:|---|---|---|"]
for m in manifest:
    star = " ⭐TEST" if m["isTestSample"] else ""
    kit_lines.append(f"| `{m['originalShortId']}`{star} | {m['sourceEpisode']} | `{m['primaryCtaCategory']}` | {m['durationSec']:.1f}s | {m['openingHook']} | `{m['qualityCheckStatus']}` | {m['parentYoutubeVideoUrl']} |")

kit_lines += ["", "## Full Captions & Details", ""]
for m in manifest:
    kit_lines += [
        f"#### `{m['originalShortId']}` — `{m['primaryCtaCategory']}` ({m['durationSec']:.1f}s)",
        f"- **Caption:** {m['suggestedInstagramCaption']}",
        f"- **Hashtags:** `{m['suggestedHashtags']}`",
        f"- **Changes:** {m['changesMade']}",
        f"- **Issues:** {m['remainingIssues']}",
        "",
    ]
(OUT_DIR / "INSTAGRAM_UPLOAD_KIT.md").write_text("\n".join(kit_lines), encoding="utf-8")

# Build QUALITY_REPORT.md
qr_lines = [
    "# Knitter Instagram Reels v1 — Mandatory Quality Audit (All 39 Reels)",
    "",
    "Audited 21 Dec 2026 directly against `episodes_cues.json` (1,817 approved SRT cues), original `script.md` claims tables (`general-01`, `series-01`), and `videos/shorts-batch-2026-12-21/DEPLOY_LOG.md`.",
    "",
    "## Summary Counts",
    f"- **CTA balance:** SHARE `{counts['SHARE']}` · SAVE `{counts['SAVE']}` · FOLLOW `{counts['FOLLOW']}` · COMMENT `{counts['COMMENT']}` · YOUTUBE `{counts['YOUTUBE']}` (total `39`)",
    f"- **Fixed / resolved in IG spec:** `{sum(1 for m in manifest if m['qualityCheckStatus'].startswith('fixed'))}`",
    f"- **Flagged (minor dangling refs / verify notes):** `{sum(1 for m in manifest if m['qualityCheckStatus'].startswith('flagged'))}`",
    f"- **Clean pass:** `{sum(1 for m in manifest if m['qualityCheckStatus'] == 'pass')}`",
    "- **ElevenLabs credits used:** `0` (all fixes reuse complete approved sentences from the original long videos)",
    "",
    "## Resolution of the 6 ChatGPT-Flagged Issues",
    "",
    "1. **`general-04/g04_s1_stuck-in-middle`** — **CONFIRMED & FIXED.** Original ended mid-sentence on cue `[9]` (`'അതാണ്'`). Trimmed cleanly to `[[1, 8]]` (ends on `'കാരണം, ഈ വഴക്ക് യഥാർത്ഥത്തിൽ രണ്ട് സ്ത്രീകൾ തമ്മിലല്ല.'`).",
    "2. **`general-05/g05_s1_four-habits`** — **CONFIRMED & FIXED.** Original jumped from habit #1 (`[34]`) to #3 (`[53]`), skipping #2. Added approved cue `[45]` (`'രണ്ടാമത്തേത് ഡിഫൻസീവ്നെസ്സ്, എന്ന് വെച്ചാൽ സ്വയം ന്യായീകരിക്കുക.'`). All 4 habits now present.",
    "3. **`general-05/g05_s3_94-percent-myth`** — **CONFIRMED & FIXED.** Original ended with cues `[146-147]` asking viewers to pick `1–4` without listing the 4 options. Dropped `[146-147]` and replaced with a specific comment question (`'ഈ 94% കണക്ക് നിങ്ങൾ മുമ്പ് കേട്ടിട്ടുണ്ടോ?'`).",
    "4. **`mind-01/m01_s1_lights-off`** — **CONFIRMED & FIXED.** Original ended on cue `[8]` promising a technique never delivered in the Short. Trimmed to `[[1, 7]]` and directed honestly to YouTube (`@knitterchannel`) for the full 'Worry Time' technique.",
    "5. **`series-01-redo/s01r_s1_lab-report-normal`** — **CONFIRMED & CONTEXTUALIZED.** Added approved cues `[50-53]` (`3 ലക്ഷത്തിലധികം ആളുകൾ`, comparable to smoking & heavy drinking) plus an on-screen qualifier (`'ഏകദേശ താരതമ്യം • പാശ്ചാത്യ പഠനങ്ങൾ'`).",
    "6. **`general-01/g01_s3_census-myth`** — **CONFIRMED & FLAGGED.** Checked `scripts/general-01_kerala-marriage-crisis/CHANGES_v2.md` and `OPEN_ITEMS.md`: Census 2011 C-14 matches `1,084` overall / `1,150` at ages 20–39; KMS 2023 matches ~22 lakh abroad (~80%+ men). However, pairing 2011 Census with 2023 KMS and assuming emigrant age profile (`#5b/#5c`) are marked `VERIFY` in `OPEN_ITEMS.md`. Softened hook (`'വിട്ടുപോകുന്നത്'`), added on-screen caveat badge (`'2011 സെൻസസ് vs 2023 മൈഗ്രേഷൻ സർവേ — ഏകദേശ താരതമ്യം'`), and kept flagged for Anees.",
    "",
    "## Additional Issues Found Independently (Beyond ChatGPT's List)",
    "",
    "- **`series-01-redo/s01r_s2_three-experiments`** — **FIXED.** Promised `'മൂന്ന് പരീക്ഷണങ്ങൾ'` (`[56]`) and `'ഈ മൂന്ന് പരീക്ഷണങ്ങളും'` (`[76]`) while skipping #2 (`[63-68]`, cold-virus experiment). Restored cues `[63-68]` (~68 s total, valid IG Reel).",
    "- **`series-04/s04_s3_pause-time` (TEST #3)** — **FIXED.** Opened at `'രണ്ടാമത്തെ കാര്യം'` (`[83]`), missing #1. Prepended approved cues `[80-82]` so steps 1–2–3–4 are complete (~56 s).",
    "- **`general-06/g06_s3_pravasi-loneliness` (TEST #1)** — **FIXED.** Removed trailing spoken `'കമന്റിൽ പറയൂ'` (`[131-132]`) to eliminate CTA conflict with SHARE.",
    "- **`mind-01/m01_s3_worry-time-steps` (TEST #2)** — **FIXED.** Removed trailing spoken `'കമന്റിൽ പറയൂ'` (`[107-108]`) to eliminate CTA conflict with SAVE, and updated hook to `'വറി ടൈം: 3 സ്റ്റെപ്പുകൾ'` so `'ഇതിന്'` has frame-0 context.",
    "- **`series-03/s03_s3_three-reasons`** — **FIXED.** Removed trailing `'കമന്റിൽ എഴുതുക'` (`[168]`) to match single SAVE CTA.",
    "- **`kerala-01/k01_s3_ten-year-test`** — **FIXED.** Removed trailing `'കമന്റിൽ പറയൂ'` (`[118-119]`) to match single SAVE CTA.",
    "- **`general-02/g02_s1_viral-50-couples`** — **FIXED.** Removed unexplained `'പച്ച വാതിലോ ചുവപ്പോ?'` from CTA.",
    "- **`general-02/g02_s3_two-types-of-love`** — Flagged dangling `'മൂന്ന്:'` in cue `[80]` (cannot cut mid-sentence without risking pause cut).",
    "- **`general-04/g04_s2_postman-trap`**, **`general-04/g04_s3_same-fear`**, **`series-01-redo/s01r_s3_alone-together`**, **`series-02-redo/s02r_s3_magic-sentence`** — Flagged dangling list numbers (`രണ്ട്.`, `നാല്.`, `മൂന്നാമത്തേത്,`, `രണ്ടാമത്തേത്,`) for Anees if he ever wants fresh re-voiced intros.",
    "- **`general-01/g01_s1_queue-paradox`** — Flagged opening `'ഇതൊരു ജോലിക്കുള്ള ഇന്റർവ്യൂ ആയിരുന്നില്ല'` (visual shows queue; optional `[1-2]` prepend noted).",
    "- **YouTube references removed across ALL 39:** zero `#shorts`, zero Subscribe/bell icons, zero downward YT arrows, zero `'ചാനൽ പേരിന് താഴെയുള്ള ലിങ്കിൽ'`. Only 5 Reels carry a clean `@knitterchannel` YouTube mention (no clickable link promised).",
    "",
    "## Per-Reel Audit Status",
    "",
    "| ID | Status | Notes |",
    "|---|---|---|",
]
for m in manifest:
    qr_lines.append(f"| `{m['originalShortId']}` | `{m['qualityCheckStatus']}` | {m['remainingIssues']} |")

(OUT_DIR / "QUALITY_REPORT.md").write_text("\n".join(qr_lines), encoding="utf-8")

# Mirror docs into git-tracked _agents/antigravity/instagram_reels_v1/docs/ for cloud access
DOCS_DIR = IG_DIR / "docs"
DOCS_DIR.mkdir(parents=True, exist_ok=True)
for fname in ("INSTAGRAM_MANIFEST.json", "INSTAGRAM_UPLOAD_KIT.md", "QUALITY_REPORT.md"):
    (DOCS_DIR / fname).write_text((OUT_DIR / fname).read_text(encoding="utf-8"), encoding="utf-8")

print("Generated ig_spec.json, docs mirrors, INSTAGRAM_MANIFEST.json, INSTAGRAM_UPLOAD_KIT.md, QUALITY_REPORT.md, PROGRESS_LOG.json, and all 39 SRTs.")
print("CTA counts:", counts)
print("Durations of 3 test samples:")
for r in reels:
    if r["isTestSample"]:
        print(f"  {r['id']}: {r['totalDur']:.1f}s ({r['ctaCat']}, {len(r['chunks'])} caption chunks)")
