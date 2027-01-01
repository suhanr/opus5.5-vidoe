#!/usr/bin/env python3
"""Per transition: how far the effect stands over the music, and how far the voice stands over the effect; voice lag and level."""
import json, argparse, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
ap = argparse.ArgumentParser(); ap.add_argument('--snd', default='/tmp/claude-0/s/172327334505/scratchpad/snd2'); ap.add_argument('--wav', default=__file__.replace('audible.py', 'soundtrack.wav')); A = ap.parse_args()
SR = 48000; so = butter(2, 300, 'highpass', fs=SR, output='sos'); S = {k: sosfilt(so, sf.read(f'{A.snd}/stems/{k}.wav', dtype='float32')[0].mean(1)) for k in ('voice', 'music', 'sfx')}
d = lambda x: 10 * np.log10((x ** 2).mean() + 1e-10); w = int(.15 * SR); R = []
for e in json.load(open(A.snd + '/mixlog.json'))['events']:
    if not e['kind'].startswith(('tr-', 'ins-', 'word', 'smash', 'hit', 'stampbig', 'burst', 'slap')): continue
    i = int(e['t'] * SR); best = max((d(S['sfx'][max(0, j - w // 2):j + w // 2]), j) for j in range(max(0, i - 9600), i + 12000, 2400)); j = best[1]; g = lambda k: d(S[k][max(0, j - w // 2):j + w // 2]); R.append((e['t'], e['kind'], best[0], best[0] - g('music'), g('voice') - best[0], (j - i) / SR))
for r in R:
    if r[1].startswith('tr-') or r[3] < 3 or r[4] < 0: print('%7.2f %-11s sfx %5.1f | over music %5.1f | voice over it %6.1f | peak %+.2f s' % r)
y = sf.read(A.wav, dtype='float32')[0].mean(1); v = sf.read(A.wav.split('audio/')[0] + 'audio/vo_final.wav', dtype='float32')[0]; v = v if v.ndim == 1 else v.mean(1); L = []
for a in range(20, 236, 24):
    p = v[a * SR:(a + 8) * SR]; q = y[a * SR - 2400:(a + 8) * SR + 2400]; n = len(q); c = np.fft.irfft(np.fft.rfft(q, 2 * n) * np.conj(np.fft.rfft(p, 2 * n)))[:4801]; L.append(int(np.argmax(c)) - 2400)
print('voice lag in samples at ten places:', L, '| length %.3f s' % (len(y) / SR))
