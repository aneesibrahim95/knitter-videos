"""Round 2 (#11-#20): Short #2 for all 10 post-Dec-22 Knitter videos.
Every Short has its own puzzle, turn, verified claims, and fresh variety traits.
"""
import csv
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]

ROUND2 = [
    # 11. kerala-special #2 — Spotlight effect + "ബുജി"
    {
        'slug': 'short-kerala-special_spotlight-tshirt',
        'parent': 'kerala-special',
        'plan': {
            'story': 'A man reading a book at a tea shop gets called buji, yet the spotlight study shows fewer than 1 in 4 notice',
            'format': 'viewer-guesses-then-answer',
            'look': 'cutaway-tea-bench',
            'setting': 'roadside tea shop morning',
            'opening': 'action',
            'ending': 'fact',
            'caption': 'speech-bubble-beside-speaker',
            'cover': 'one-number-huge',
            'teller': 'narrator-reads-all',
            'cover_words': '23% മാത്രം!',
            'first_line': 'ചായ കുടിക്കുമ്പോൾ ഒരു പുസ്തകം തുറന്നാൽ നാട്ടുകാർ പറയും, ബുജി.',
            'last_line': 'നിങ്ങൾ പേടിച്ച ആ നോട്ടങ്ങൾ പകുതിയോളം പോലും അവിടെ ഉണ്ടായിരുന്നില്ല.',
        },
        'puzzle': 'We think half the room is judging our every move—how many actually notice?',
        'claims': [
            ('h_01', 'Shajir teased as "ബുജി" for reading at tea', 'Mathrubhumi interview youtu.be/QB8tlTCs65A (~27-28 min), verified in scripts/kerala-special_shajir-masks/script.md', 'Verified'),
            ('t_01, t_02', 'Embarrassing T-shirt study: wearers guessed ~50% noticed, ~23% (<1/4) did', 'Gilovich, Medvec & Savitsky 2000, JPSP 78(2), cited in parent script.md (d_11)', 'Verified (secondary summary)'),
        ],
        'lines': [
            ('h_01', 'N', 'amused', '-', '0.6', 'Light, relatable tea-shop sting.', 'ചായ കുടിക്കുമ്പോൾ ഒരു പുസ്തകം തുറന്നാൽ നാട്ടുകാർ പറയും, ബുജി.', ''),
            ('h_02', 'N', 'softly', '-', '0.65', 'Quick setup of the T-shirt test.', 'ഒരു പരീക്ഷണത്തിൽ ചമ്മലുള്ള ടീഷർട്ട് ഇട്ട് കുറച്ചുപേരെ ഒരു മുറിയിലേക്ക് വിട്ടു.', ''),
            ('h_03', 'N', 'curious', '-', '0.8', 'Beat so viewer guesses.', 'പകുതി പേരെങ്കിലും അത് ശ്രദ്ധിച്ചിട്ടുണ്ടാവും എന്നാണ് ഇട്ടവർ കരുതിയത്.', ''),
            ('t_01', 'N', 'surprised', 'നാലിൽ', '0.75', 'Sharp flip.', 'പക്ഷേ ശരിക്കും ശ്രദ്ധിച്ചത് നാലിൽ ഒന്നിൽ താഴെ പേർ മാത്രം.', ''),
            ('t_02', 'N', 'warmly', '-', '0.7', 'Quiet relief.', 'നമ്മൾ നമ്മളെത്തന്നെ ശ്രദ്ധിക്കുന്നത്ര, ചുറ്റുമുള്ളവർ നമ്മളെ ശ്രദ്ധിക്കുന്നില്ല.', ''),
            ('e_01', 'N', 'quietly', '-', '1.0', 'Pulls straight to Shajir\'s full story.', 'നിങ്ങൾ പേടിച്ച ആ നോട്ടങ്ങൾ പകുതിയോളം പോലും അവിടെ ഉണ്ടായിരുന്നില്ല.', ''),
        ],
    },
    # 12. pravasi-01 #2 — Sister's family group photo
    {
        'slug': 'short-pravasi-01_group-photo-sting',
        'parent': 'pravasi-01',
        'plan': {
            'story': 'Saji learns his wife started riding a scooter from his sister\'s WhatsApp photo instead of their nightly calls',
            'format': 'letter-or-voice-note',
            'look': 'split-day-and-night',
            'setting': 'family WhatsApp photo',
            'opening': 'an-object-out-of-place',
            'ending': 'a-line-the-other-person-says',
            'caption': 'on-an-object-in-scene',
            'cover': 'a-question-on-photo',
            'teller': 'two-people-talk',
            'cover_words': 'അച്ചായൻ ചോദിച്ചില്ലല്ലോ',
            'first_line': 'ഭാര്യ സ്കൂട്ടർ ഓടിച്ചു തുടങ്ങിയത് സജി അറിഞ്ഞത് ഫാമിലി ഗ്രൂപ്പിലെ ഫോട്ടോയിൽ നിന്നാണ്.',
            'last_line': 'അത് ചോദിക്കുന്നത് ഫോൺ വെക്കാന്നേരത്തല്ലേ?',
        },
        'puzzle': 'They spoke every night—how did he become the last person to know she rides a scooter?',
        'claims': [
            ('h_01–e_01', 'Composite story of Saji, Reena, sister\'s Sunday photo', 'scripts/pravasi-01_empty-daily-call/script.md (t_02–t_08)', 'Story'),
        ],
        'lines': [
            ('h_01', 'N', 'quietly', '-', '0.65', 'Open on WhatsApp photo popping up.', 'ഭാര്യ സ്കൂട്ടർ ഓടിച്ചു തുടങ്ങിയത് സജി അറിഞ്ഞത് ഫാമിലി ഗ്രൂപ്പിലെ ഫോട്ടോയിൽ നിന്നാണ്.', ''),
            ('d_01', 'സജി', 'hurt', '-', '0.65', 'Surprise turning to sting.', 'എന്നിട്ടെന്നോടെന്താ പറയാഞ്ഞത്?', ''),
            ('d_02', 'റീന', 'hurt+softly', '-', '0.6', 'No anger, only quiet truth.', 'അതിന് അച്ചായൻ ഒന്നും ചോദിച്ചില്ലല്ലോ?', ''),
            ('d_03', 'സജി', 'defensive', '-', '0.65', 'He truly thinks he did.', 'എല്ലാ ദിവസവും ഞാൻ ചോദിക്കാറുള്ളതല്ലേ, വേറെന്താന്ന്?', ''),
            ('e_01', 'റീന', 'sad+softly', 'വെക്കാന്നേരത്തല്ലേ', '1.0', 'The unforgettable punchline of the whole video.', 'അത് ചോദിക്കുന്നത് ഫോൺ വെക്കാന്നേരത്തല്ലേ?', ''),
        ],
    },
    # 13. pravasi-02 #2 — Eight people in house, yet lonely
    {
        'slug': 'short-pravasi-02_eight-people-lonely',
        'parent': 'pravasi-02',
        'plan': {
            'story': 'A Gulf wife lives with eight family members yet feels completely alone while relatives call her lucky',
            'format': 'one-number-made-visible',
            'look': 'crowded-house-dim-corner',
            'setting': 'joint family hall evening',
            'opening': 'dialogue',
            'ending': 'moral',
            'caption': 'dark-text-light-plate',
            'cover': 'crowd-vs-one',
            'teller': 'the-character-speaks-as-i',
            'cover_words': '8 പേരുണ്ട്, എന്നിട്ടും…',
            'first_line': 'നിനക്കെന്താ ഒരു കുറവ്? മാസാമാസം പൈസ വരുന്നില്ലേ?',
            'last_line': 'പൈസ വന്നിട്ടും സങ്കടം വരുന്നത് നന്ദിയില്ലാത്തതുകൊണ്ടല്ല.',
        },
        'puzzle': 'How can a woman living with 8 family members feel completely alone?',
        'claims': [
            ('h_01', 'Relative comment scene', 'scripts/pravasi-02_crying-alone/script.md (f_08)', 'Story'),
            ('t_01', 'Quote: "I live in a house of eight, yet feel very lonely"', 'Sai Devi 2024 IJFMR, 27yo wife in Thiruvananthapuram (parent script.md w_03)', 'Verified from paper'),
            ('t_02', '9 of 15 studies found higher mental-health risk in wives of migrant workers', 'Qeios review (parent script.md w_05; preprint, poorer countries mostly Asia)', 'Verified from review'),
        ],
        'lines': [
            ('h_01', 'ബന്ധു', 'cheerful', '-', '0.7', 'Meant kindly, cuts deep.', 'നിനക്കെന്താ ഒരു കുറവ്? മാസാമാസം പൈസ വരുന്നില്ലേ?', ''),
            ('t_01', 'പഠനത്തിലെ സ്ത്രീ', 'quietly', '-', '0.85', 'Real woman\'s quote, plain and honest.', 'എട്ടുപേരുള്ള ഒരു വീട്ടിലാണ് ഞാൻ താമസിക്കുന്നത്. എന്നിട്ടും എനിക്ക് വല്ലാത്ത ഒറ്റപ്പെടലാണ്.', ''),
            ('t_02', 'N', 'serious', '-', '0.7', 'Calm evidence.', 'ഭർത്താവ് ദൂരെ ജോലിക്ക് പോയ സ്ത്രീകളെക്കുറിച്ചുള്ള പതിനഞ്ച് പഠനങ്ങളിൽ ഒമ്പതിലും മാനസിക ബുദ്ധിമുട്ട് കൂടുതലായിരുന്നു.', ''),
            ('e_01', 'N', 'warmly', '-', '1.0', 'Lifts guilt cleanly; invites full video.', 'പൈസ വന്നിട്ടും സങ്കടം വരുന്നത് നന്ദിയില്ലാത്തതുകൊണ്ടല്ല.', ''),
        ],
    },
    # 14. pravasi-03 #2 — Don't scare with "അച്ഛൻ വരട്ടെ!"
    {
        'slug': 'short-pravasi-03_dad-as-threat',
        'parent': 'pravasi-03',
        'plan': {
            'story': 'An exhausted mother warns her toddler that dad will scold him when he returns, accidentally making dad scary',
            'format': 'same-scene-twice',
            'look': 'kitchen-afternoon-sun',
            'setting': 'living room floor afternoon',
            'opening': 'sound-and-action',
            'ending': 'words-to-say',
            'caption': 'higher-up-above-action',
            'cover': 'crossed-out-sentence',
            'teller': 'narrator-talks-to-character',
            'cover_words': 'ഈ വാക്ക് പറയല്ലേ',
            'first_line': 'അച്ഛനിങ്ങോട്ട് വരട്ടെ, ഞാൻ പറഞ്ഞുകൊടുക്കുന്നുണ്ട്.',
            'last_line': 'ഇത് നമുക്ക് രാത്രി അച്ഛനെ കാണിക്കാം.',
        },
        'puzzle': 'How did one everyday warning turn a loving father into someone his toddler fears?',
        'claims': [
            ('h_01–h_02, e_01', 'Composite story phrase "അച്ഛൻ വരട്ടെ" and replacement', 'scripts/pravasi-03_father-stranger/script.md (d_11, g_09)', 'Story / practical advice'),
            ('t_01', 'Fathers did more baby care when mothers encouraged them', 'Schoppe-Sullivan et al. 2008, Ohio State (parent script.md g_10; US couples)', 'Verified from summary'),
        ],
        'lines': [
            ('h_01', 'ദിവ്യ', 'tired', '-', '0.7', 'Worn out, every parent has said it.', 'അച്ഛനിങ്ങോട്ട് വരട്ടെ, ഞാൻ പറഞ്ഞുകൊടുക്കുന്നുണ്ട്.', ''),
            ('h_02', 'N', 'softly', '-', '0.65', 'Show the child\'s mind filing "dad = scolding".', 'ക്ഷീണം കൊണ്ട് പറഞ്ഞുപോകുന്നതാ. പക്ഷേ കുഞ്ഞിന്റെ മനസ്സിൽ അച്ഛൻ ഒരു പേടിയായി മാറും.', ''),
            ('t_01', 'N', 'warmly', '-', '0.65', 'Plain study link.', 'അമ്മമാർ പ്രോത്സാഹിപ്പിക്കുന്ന വീടുകളിൽ അച്ഛന്മാർ കുഞ്ഞിന്റെ കാര്യങ്ങളിൽ കൂടുതൽ ചേരുമെന്നാണ് പഠനം.', ''),
            ('t_02', 'N', 'gently', '-', '0.55', 'Swap the sentence right in the scene.', 'പകരം കുട്ടി വരയ്ക്കുമ്പോൾ ഇങ്ങനെ പറഞ്ഞുനോക്കൂ.', ''),
            ('e_01', 'ദിവ്യ', 'warmly', '-', '1.0', 'Memorable takeaway line.', 'ഇത് നമുക്ക് രാത്രി അച്ഛനെ കാണിക്കാം.', ''),
        ],
    },
    # 15. pravasi-04 #2 — ₹300 cough medicine & Kerala health-say stat
    {
        'slug': 'short-pravasi-04_three-hundred-medicine',
        'parent': 'pravasi-04',
        'plan': {
            'story': 'Nazeera must explain every ₹300 she asks from her mother-in-law; Kerala data links steady monthly money to wives\' health say',
            'format': 'two-sides',
            'look': 'morning-veranda-teal',
            'setting': 'hallway desk morning',
            'opening': 'an-object-out-of-place',
            'ending': 'advice',
            'caption': 'speech-bubble-beside-speaker',
            'cover': 'coin-and-ledger',
            'teller': 'two-people-talk',
            'cover_words': '₹300 ചോദിക്കണോ?',
            'first_line': 'ഉമ്മാ, മോളുടെ ചുമയ്ക്ക് മരുന്ന് വാങ്ങാൻ മുന്നൂറ് രൂപ തരുമോ?',
            'last_line': 'ചെറിയ തുകയാണെങ്കിലും മാസാമാസം ഭാര്യയുടെ അക്കൗണ്ടിൽ ഇടാം.',
        },
        'puzzle': 'Why does asking for ₹300 for your own child\'s medicine hurt so much when money comes every month?',
        'claims': [
            ('h_01–h_02', 'Composite story ₹300 cough medicine / ₹500 question', 'scripts/pravasi-04_who-holds-the-money/script.md (h_02, h_03)', 'Story'),
            ('t_01', 'Wives getting steady monthly remittances more often gained say in own health care (3.1x odds vs irregular)', 'Green et al. 2019, Kerala Migration Survey 2016 (PMC6978472), verified in parent claims.md (g_07)', 'Verified from paper'),
        ],
        'lines': [
            ('h_01', 'നസീറ', 'hesitant', '-', '0.6', 'Small voice standing by the doorway.', 'ഉമ്മാ, മോളുടെ ചുമയ്ക്ക് മരുന്ന് വാങ്ങാൻ മുന്നൂറ് രൂപ തരുമോ?', ''),
            ('h_02', 'ഉമ്മ', 'curious', '-', '0.7', 'Not cruel, only keeping track.', 'കഴിഞ്ഞ ആഴ്ചയല്ലേ അഞ്ഞൂറ് വാങ്ങിയത്?', ''),
            ('t_01', 'N', 'serious', '-', '0.7', 'Sharp Kerala Migration Survey finding.', 'കേരളത്തിലെ ഒരു പഠനത്തിൽ, മാസാമാസം മുടങ്ങാതെ പൈസ കിട്ടുന്ന ഭാര്യമാർക്ക് സ്വന്തം ചികിത്സയിൽ കൂടുതൽ പങ്കുണ്ടായിരുന്നു.', ''),
            ('e_01', 'N', 'warmly', '-', '1.0', 'Simple actionable takeaway.', 'ചെറിയ തുകയാണെങ്കിലും മാസാമാസം ഭാര്യയുടെ അക്കൗണ്ടിൽ ഇടാം.', ''),
        ],
    },
    # 16. pravasi-05 #2 — Mustard jar fight in the kitchen
    {
        'slug': 'short-pravasi-05_mustard-jar-fight',
        'parent': 'pravasi-05',
        'plan': {
            'story': 'Returnee Jose reorganizes the kitchen like his Bahrain storehouse, leaving Lissy with smoking oil and a missing mustard jar',
            'format': 'one-story',
            'look': 'kitchen-steam-amber',
            'setting': 'Kerala kitchen evening',
            'opening': 'sound-and-action',
            'ending': 'question',
            'caption': 'dark-text-light-plate',
            'cover': 'smoking-pan-closeup',
            'teller': 'narrator-reads-all',
            'cover_words': 'കടുക് എവിടെ?',
            'first_line': 'എണ്ണ ചൂടായി പുക ഉയർന്നു. പക്ഷേ ലിസിക്ക് കടുകിന്റെ ഡബ്ബ കാണാനില്ല.',
            'last_line': 'നിങ്ങളുടെ വീട്ടിൽ എല്ലാവരും അറിയാതെ മാറിപ്പോയത് ആരുടെ സ്ഥാനമാണ്?',
        },
        'puzzle': 'He only tried to help organize the kitchen—why did a missing mustard jar start a quiet war?',
        'claims': [
            ('h_01–d_02', 'Composite story of Jose reorganizing Lissy\'s kitchen', 'scripts/pravasi-05_coming-home/script.md (d_09–d_15)', 'Story'),
            ('t_01', 'Kerala wives decide more while husband is abroad; difference not seen once he returns', 'Ramirez Gallego, Rajan & Bedi (2016 Kerala survey, 2000+ women), verified in parent claims.md (w_04, w_05)', 'Verified from abstract'),
        ],
        'lines': [
            ('h_01', 'N', 'curious', '-', '0.6', 'Start directly on sizzling oil smoke.', 'എണ്ണ ചൂടായി പുക ഉയർന്നു. പക്ഷേ ലിസിക്ക് കടുകിന്റെ ഡബ്ബ കാണാനില്ല.', ''),
            ('h_02', 'N', 'warmly', '-', '0.55', 'Warehouse habit.', 'ജോസ് ഗോഡൗണിലേതുപോലെ അടുക്കളയിലെ ഡബ്ബയെല്ലാം അടുക്കിവെച്ചതായിരുന്നു.', ''),
            ('d_01', 'ലിസി', 'hurt', '-', '0.75', 'Defending 18 years of work.', 'ഇതൊന്നുമില്ലാതെയാ ജോസേട്ടാ, പതിനെട്ട് വർഷം ഞാനീ വീട് നടത്തിയത്.', ''),
            ('t_01', 'N', 'softly', '-', '0.7', 'Both fears visible in one sentence.', 'അയാൾക്ക് വീട്ടിലൊരു സ്ഥാനം വേണം. അവൾക്ക് ഉള്ള സ്ഥാനം പോവുമോ എന്ന് പേടിയാണ്.', ''),
            ('e_01', 'N', 'quietly', '-', '1.0', 'Pulls straight to the repair in the full video.', 'നിങ്ങളുടെ വീട്ടിൽ എല്ലാവരും അറിയാതെ മാറിപ്പോയത് ആരുടെ സ്ഥാനമാണ്?', ''),
        ],
    },
    # 17. pravasi-06 #2 — Last seen trap beside sewing machine
    {
        'slug': 'short-pravasi-06_last-seen-trap',
        'parent': 'pravasi-06',
        'plan': {
            'story': 'Sreeja checks Manoj\'s last seen every ten minutes beside her sewing machine until hiding it explodes into silence',
            'format': 'habit-explained',
            'look': 'blue-lamp-and-thread',
            'setting': 'tailoring table midnight',
            'opening': 'action',
            'ending': 'a-small-action-with-no-comment',
            'caption': 'higher-up-above-phone',
            'cover': 'toggle-switch-off',
            'teller': 'narrator-talks-to-character',
            'cover_words': 'Last seen മറച്ചു?',
            'first_line': 'പത്ത് മിനിറ്റ് കൂടുമ്പോൾ അവൾ ലാസ്റ്റ് സീൻ നോക്കും.',
            'last_line': 'ഒളിച്ചപ്പോൾ സംശയം കുറയുകയല്ല, ഇരട്ടിക്കുകയാണ് ചെയ്തത്.',
        },
        'puzzle': 'He turned off Last Seen to escape fights—why did it make things ten times worse?',
        'claims': [
            ('h_01–t_01', 'Composite story of Sreeja checking last seen & Manoj hiding it', 'scripts/pravasi-06_online-no-call/script.md (d_10–l_10)', 'Story'),
            ('t_02', 'Demand-withdraw cycle linked to lower relationship satisfaction across 74 studies', 'Schrodt et al. meta-analysis (14,000+ people), parent claims.md (w_12)', 'Verified from summary'),
        ],
        'lines': [
            ('h_01', 'N', 'quietly', '-', '0.55', 'Rhythm of needle stopping + phone tap.', 'പത്ത് മിനിറ്റ് കൂടുമ്പോൾ അവൾ ലാസ്റ്റ് സീൻ നോക്കും.', ''),
            ('h_02', 'N', 'softly', '-', '0.6', 'Visible cost: undone stitches.', 'ശ്രദ്ധ മുഴുവൻ ഫോണിലായതുകൊണ്ട് തയ്യൽ തെറ്റി, പാതിരാത്രി മുഴുവൻ അഴിച്ചു.', ''),
            ('t_01', 'N', 'serious', '-', '0.65', 'Show the toggle switch snapping OFF.', 'ചോദ്യം പേടിച്ച് മനോജ് ലാസ്റ്റ് സീൻ മറച്ചുവെച്ചു.', ''),
            ('t_02', 'N', 'softly', '-', '0.7', '74-study cycle.', 'ഒരാൾ ചോദിക്കും, മറ്റേയാൾ ഒളിക്കും. എഴുപത്തിനാല് പഠനങ്ങളിലും ഈ ശീലം സന്തോഷം കുറച്ചു.', ''),
            ('e_01', 'N', 'quietly', '-', '1.0', 'Pulls straight to the voice message turnaround.', 'ഒളിച്ചപ്പോൾ സംശയം കുറയുകയല്ല, ഇരട്ടിക്കുകയാണ് ചെയ്തത്.', ''),
        ],
    },
    # 18. pravasi-07 #2 — One rainy auto ride twists into Sharjah rumour
    {
        'slug': 'short-pravasi-07_rainy-auto-rumour',
        'parent': 'pravasi-07',
        'plan': {
            'story': 'One rainy auto ride called by Anil\'s mother reaches Sharjah in four days as a completely different story',
            'format': 'backwards',
            'look': 'monsoon-auto-ripple',
            'setting': 'rainy lane to Sharjah phone',
            'opening': 'rain-auto-horn',
            'ending': 'fact',
            'caption': 'on-an-object-in-scene',
            'cover': 'telephone-chain-graphic',
            'teller': 'narrator-reads-all',
            'cover_words': 'ഒരു മഴ, നാല് ദിവസം',
            'first_line': 'അമ്മ തന്നെ വിളിച്ചുകൊടുത്ത ഒരു ഓട്ടോ, നാല് ദിവസം കൊണ്ട് ഷാർജയിൽ എത്തിയത് വേറെ കഥയായാണ്.',
            'last_line': 'രണ്ടാമത് കേൾക്കുന്ന നുണയ്ക്ക് പോലും മനസ്സിൽ സത്യത്തിന്റെ ചുവയുണ്ട്.',
        },
        'puzzle': 'How did one harmless rainy-day auto ride become a crisis in Sharjah four days later?',
        'claims': [
            ('h_01–h_03', 'Composite story: mother called auto, rumour reached Sharjah in 4 days', 'scripts/pravasi-07_neighbours-eyes/script.md (d_07–l_06)', 'Story'),
            ('t_01', 'Repeated statements feel slightly truer (illusory truth effect)', 'Fazio, Rand & Pennycook 2019 (503 online), verified in parent claims.md (w_06)', 'Verified from paper'),
        ],
        'lines': [
            ('h_01', 'N', 'serious', '-', '0.65', 'Rain drop sound + auto horn.', 'അമ്മ തന്നെ വിളിച്ചുകൊടുത്ത ഒരു ഓട്ടോ, നാല് ദിവസം കൊണ്ട് ഷാർജയിൽ എത്തിയത് വേറെ കഥയായാണ്.', ''),
            ('h_02', 'N', 'softly', '-', '0.6', 'Show 1 dot becoming 3 dots.', 'ആദ്യത്തെ ദിവസം ഒരാൾ കണ്ടു. രണ്ടാം ദിവസം അത് എന്നുമുള്ള യാത്രയായി.', ''),
            ('h_03', 'ബന്ധു', 'whispering', '-', '0.65', 'Casual, poisonous call to Sharjah.', 'അനിലേ, രമ്യയെ ഒന്ന് ശ്രദ്ധിക്കുന്നത് നല്ലതാ.', ''),
            ('t_01', 'N', 'serious', '-', '0.7', 'Short crystal-clear finding.', 'ഒരേ ഊഹം രണ്ടുമൂന്ന് തവണ കേട്ടാൽ അത് സത്യമാണെന്ന് നമുക്ക് തോന്നിത്തുടങ്ങും.', ''),
            ('e_01', 'N', 'quietly', '-', '1.0', 'Pulls straight to the mother\'s confession in the full video.', 'രണ്ടാമത് കേൾക്കുന്ന നുണയ്ക്ക് പോലും മനസ്സിൽ സത്യത്തിന്റെ ചുവയുണ്ട്.', ''),
        ],
    },
    # 19. kerala-04 #2 — Real cost of the second floor = 4 years
    {
        'slug': 'short-kerala-04_upper-floor-cost',
        'parent': 'kerala-04',
        'plan': {
            'story': 'Neighbours shamed Ashokan into adding an empty second floor that really cost four years away from his daughter',
            'format': 'metaphor',
            'look': 'empty-concrete-terrace',
            'setting': 'two-storey house terrace dusk',
            'opening': 'the-last-moment-first',
            'ending': 'story-image',
            'caption': 'dark-text-light-plate',
            'cover': 'price-tag-on-house',
            'teller': 'the-character-speaks-as-i',
            'cover_words': 'വില: 4 വർഷം',
            'first_line': 'ഇത്രയും കാലം ഗൾഫിൽ നിന്നിട്ട് മുകളിലൊരു നില എടുത്തില്ലേ അശോകാ?',
            'last_line': 'അപ്പോ ഞാനിത് മായ്ക്കണോ അച്ഛാ?',
        },
        'puzzle': 'How much did that empty second floor really cost—₹8 lakh, or something far more expensive?',
        'claims': [
            ('h_01–e_01', 'Composite story of Ashokan\'s second floor (₹8 lakh / 4 years) and daughter Ammu', 'scripts/kerala-04_one-more-year/script.md & claims.md', 'Story'),
        ],
        'lines': [
            ('h_01', 'നാട്ടുകാരൻ', 'curious', '-', '0.65', 'Casual evening remark across the wall.', 'ഇത്രയും കാലം ഗൾഫിൽ നിന്നിട്ട് മുകളിലൊരു നില എടുത്തില്ലേ അശോകാ?', ''),
            ('h_02', 'അശോകൻ', 'softly', '-', '0.65', 'Calm, regretful reflection.', 'ഞാൻ എട്ട് ലക്ഷം കൊടുത്ത് ആ നില പണിതു. പക്ഷേ ആരും താമസിച്ചില്ല.', ''),
            ('t_01', 'N', 'serious', 'നാല്', '0.75', 'The gut-punch reframe.', 'ആ നിലയ്ക്ക് ശരിക്കും കൊടുത്ത വില എട്ട് ലക്ഷമല്ല, അശോകന്റെ ജീവിതത്തിലെ നാല് വർഷമാണ്.', ''),
            ('e_01', 'അമ്മു', 'sad+softly', '-', '1.0', 'Little Ammu holding eraser at circled calendar.', 'അപ്പോ ഞാനിത് മായ്ക്കണോ അച്ഛാ?', ''),
        ],
    },
    # 20. general-22 #2 — Who hurts longer after a breakup?
    {
        'slug': 'short-general-22_who-hurts-longer',
        'parent': 'general-22',
        'plan': {
            'story': 'Women hurt slightly more right after a breakup, but men more often carry the pain past a year because they hide it',
            'format': 'myth-check',
            'look': 'split-rain-station-bench',
            'setting': 'railway platform vs room night',
            'opening': 'claim',
            'ending': 'question',
            'caption': 'white-outline-low',
            'cover': 'split-timeline-bar',
            'teller': 'narrator-reads-all',
            'cover_words': 'ആർക്കാ കൂടുതൽ വേദന?',
            'first_line': 'ബ്രേക്കപ്പ് കഴിഞ്ഞാൽ പെണ്ണിനാണോ ആണിനാണോ കൂടുതൽ വേദന?',
            'last_line': 'കുഴപ്പമില്ലെന്ന് പറഞ്ഞ ആ കൂട്ടുകാരനോട് നിങ്ങൾ രണ്ടാമതും ചോദിച്ചിട്ടുണ്ടോ?',
        },
        'puzzle': 'Who hurts more after a breakup—women or men? The surprise is the timeline.',
        'claims': [
            ('h_02', '96-country study: women rated breakup pain slightly higher (6.84 vs 6.58 / 10)', 'Morris et al. 2015 (5,705 people), verified in general-22/claims.md (w_02, w_03)', 'Verified from report'),
            ('t_01', 'Longer recovery (>1 year) noted more in men', 'Morris & Reiber 2011 via Wahring et al. 2025 (second-hand), general-22/claims.md (w_04, w_05)', 'Verified second-hand'),
            ('t_02', 'Women more likely than men to tell a friend when upset (54% vs 38%)', 'Pew Research Center 2025 (6,204 US adults), general-22/claims.md (w_08, w_09)', 'Verified'),
        ],
        'lines': [
            ('h_01', 'N', 'curious', '-', '0.6', 'Direct myth-check open.', 'ബ്രേക്കപ്പ് കഴിഞ്ഞാൽ പെണ്ണിനാണോ ആണിനാണോ കൂടുതൽ വേദന?', ''),
            ('h_02', 'N', 'warmly', '-', '0.65', 'Fair start — women hurt slightly more initially.', 'തൊണ്ണൂറ്റിയാറ് രാജ്യങ്ങളിലെ പഠനത്തിൽ, തുടക്കത്തിൽ സ്ത്രീകൾക്കാണ് കുറച്ചുകൂടി വേദനിച്ചത്.', ''),
            ('t_01', 'N', 'serious', '-', '0.7', 'The timeline twist.', 'പക്ഷേ ഒരു വർഷം കഴിഞ്ഞിട്ടും ആ സങ്കടം മാറാതെ നിൽക്കുന്നവരിൽ കൂടുതലും പുരുഷന്മാരാണ്.', ''),
            ('t_02', 'N', 'softly', '-', '0.7', 'Why: Pew friend-sharing gap.', 'സങ്കടം വന്നാൽ ഫ്രണ്ടിനോട് തുറന്നു പറയുന്നവരുടെ എണ്ണം ആണുങ്ങളിൽ വളരെ കുറവാണ്.', ''),
            ('e_01', 'N', 'quietly', '-', '1.0', 'Pulls straight to Vivek & Joby\'s chai bench in the full video.', 'കുഴപ്പമില്ലെന്ന് പറഞ്ഞ ആ കൂട്ടുകാരനോട് നിങ്ങൾ രണ്ടാമതും ചോദിച്ചിട്ടുണ്ടോ?', ''),
        ],
    },
]

def write_short(item):
    sdir = ROOT / 'scripts' / item['slug']
    sdir.mkdir(parents=True, exist_ok=True)
    p = item['plan']
    with open(sdir / 'plan.csv', 'w', encoding='utf-8', newline='') as f:
        cols = ['id', 'date', 'story', 'format', 'look', 'setting', 'opening', 'ending', 'caption', 'cover', 'teller', 'cover_words', 'first_line', 'last_line']
        w = csv.DictWriter(f, cols)
        w.writeheader()
        w.writerow({'id': item['slug'], 'date': '2026-12-31', **p})
    with open(sdir / 'script.tsv', 'w', encoding='utf-8', newline='') as f:
        f.write('id\twho\ttone\tstress\tpause\tcue\ttext\tspoken\n')
        for row in item['lines']:
            f.write('\t'.join(row) + '\n')
    claims_rows = '\n'.join(f'| {c[0]} | {c[1]} | {c[2]} | {c[3]} |' for c in item['claims'])
    md = f"""# {item['slug']}

Parent episode: `{item['parent']}`
- **Puzzle:** {item['puzzle']}
- **Cover words:** `{p['cover_words']}` ({p['cover']}, NO dark bottom fade!)
- **Format / look:** `{p['format']}` / `{p['look']}`

## Claims table

| Lines | What we say | Source | Status |
|---|---|---|---|
{claims_rows}

Note: No `#shorts`, Subscribe, Follow, bell, arrows, or handle in video.
"""
    (sdir / 'script.md').write_text(md, encoding='utf-8')
    print('wrote', item['slug'])

if __name__ == '__main__':
    for it in ROUND2:
        write_short(it)
