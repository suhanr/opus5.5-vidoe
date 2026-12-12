"""v3 cold open: the father's own footage/voice (Guardian, src 4381.0-4398.6) replaces the old VO hook.
Rebuilds src/vo_hook.wav (silence for the hook, then the designed VO) and words_final.json / render/words.js."""
import json, numpy as np, soundfile as sf
OLD = json.load(open('words_final.json'))
OFF0 = OLD['off']
HS0, HS1 = 4381.0, 4398.6          # Guardian source span used as the hook
OFF = round(HS1 - HS0 + 0.4, 3)    # + a short black before the report
x, sr = sf.read('src/vo_designed.wav')
if x.ndim > 1: x = x.mean(1)
out = np.concatenate([np.zeros(int(OFF * sr)), x])
sf.write('src/vo_hook.wav', out.astype(np.float32), sr)
words = [dict(w, s=round(w['s'] - OFF0 + OFF, 3), e=round(w['e'] - OFF0 + OFF, 3)) for w in OLD['words'] if w['p'] >= 0]
json.dump({'off': OFF, 'hook_src': [HS0, HS1], 'words': words}, open('words_final.json', 'w'), ensure_ascii=False)
open('render/words.js', 'w').write('window.WD=' + json.dumps([[w['w'], w['p'], w['s'], w['e']] for w in words], ensure_ascii=False)
                                    + f';window.OFF={OFF};window.HS0={HS0};window.HS1={HS1};')
print('OFF', OFF, 'words', len(words), 'vo len', len(out) / sr)
