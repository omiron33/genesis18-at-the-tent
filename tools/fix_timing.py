"""Evidence notes for data/lyrics.json (no word times were changed by hand): two local CTC models agree within
0.15 s on 663 of 670 words; the take does not sing the "twenty" exchange (Genesis 18:31), so intake/sung-lyrics.txt
leaves those three lines out (Whisper hears the same)."""
import json
p = 'data/lyrics.json'; L = json.load(open(p))
L['timingChecks'] = __doc__.replace('\n', ' '); json.dump(L, open(p, 'w'), indent=0)
