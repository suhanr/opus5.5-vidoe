#!/usr/bin/env python3
"""Measures the finished mix: balance per shot, sync of each one-shot against its cue, cut tails, clicks, the full stop."""
import json, os, sys, argparse, numpy as np, soundfile as sf
ap = argparse.ArgumentParser(); ap.add_argument('--snd', default='/tmp/claude-0/s/172327334505/scratchpad/snd2'); ap.add_argument('--shots', default=os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../shots_final.json')); ap.add_argument('--wav', default=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'soundtrack.wav')); A = ap.parse_args()
H = os.path.dirname(os.path.abspath(__file__)); L = json.load(open(A.snd + '/mixlog.json')); SR = 48000; S = json.load(open(A.shots))
st = {k: sf.read(f'{A.snd}/stems/{k}.wav')[0] for k in ('voice', 'music', 'sfx', 'ambience')}; y = sf.read(A.wav)[0]
print('length', len(y) / SR, '| LUFS', L['lufs'], 'TP', L['tp'], 'LRA', L['lra'], '| limiter max %.1f dB on %.1f%%' % (L['max_limit_db'], L['limited_pct']))
n = 2400; f = lambda x: (x[:len(x) // n * n] ** 2).mean(1).reshape(-1, n).mean(1) + 1e-12
P = {k: f(x) for k, x in st.items()}; bg = P['music'] + P['sfx'] + P['ambience']; act = P['voice'] > 10 ** (-3.2); dB = lambda p: 10 * np.log10(p)
print('speech rms while speaking %.1f | music under speech %.1f | music in gaps %.1f' % (dB(P['voice'][act].mean()), dB(P['music'][act].mean()), dB(P['music'][~act].mean())))
print('shot            speech  music  ratio  all-bg ratio | worst 0.4s ratio')
for s in S:
    a, b = int(s['start'] * 20), int(s['end'] * 20); m = act[a:b]; g = lambda p: dB(p[a:b][m].mean()); r = dB(P['voice'][a:b]) - dB(bg[a:b])
    k = np.ones(8) / 8; vv = np.convolve(P['voice'][a:b], k, 'valid'); bb = np.convolve(bg[a:b], k, 'valid'); mm = np.convolve(m.astype(float), k, 'valid') > .8; w = dB(vv / bb); i = np.where(mm, w, 99).argmin()
    print(f"{s['id']:15s} {g(P['voice']):6.1f} {g(P['music']):6.1f} {g(P['voice']) - g(P['music']):5.1f}  {g(P['voice']) - g(bg):5.1f} | {w[i]:5.1f} @ {(a + i) / 20 + .2:.1f}")
bad = []; x = st['sfx']; m = np.abs(x).max(1)
for e in L['events']:
    if e['kind'] == 'bed' or e.get('peak'): continue
    i = int(e['t'] * SR); seg = m[max(0, i - 2400):i + 7200]
    if len(seg) < 9600: continue
    n2 = 96; en = np.sqrt((seg[:len(seg) // n2 * n2].reshape(-1, n2) ** 2).mean(1)); pk = en.max(); on = np.argmax(en > pk * .3) * n2 / SR - .05
    e['err'] = on
    if abs(on) > .02: bad.append((e['t'], e['kind'], e['sound'], round(on * 1000)))
er = np.array([e['err'] for e in L['events'] if 'err' in e]); print('sync: n', len(er), 'median %.0f ms, within 20 ms: %d' % (np.median(er) * 1000, (abs(er) <= .02).sum())); print('  outside 20 ms:', bad)
dd = np.abs(np.diff(x + st['ambience'] + st['music'], n=2, axis=0)).max(1); on = np.array([e['t'] for e in L['events']]); c = [round(i / SR, 3) for i in np.where(dd > .12)[0] if np.abs(on - i / SR).min() > .15]; g = []
for t in c:
    if not g or t - g[-1][1] > .2: g.append([float(t), float(t), 0])
    g[-1][1] = float(t); g[-1][2] += 1
print('sharp transients away from events (start, end, n):', len(g), g[:40])
q = lambda a, b: 10 * np.log10((y[int(a * SR):int(b * SR)] ** 2).mean() + 1e-12); mq = lambda a, b: 10 * np.log10((st['music'][int(a * SR):int(b * SR)] ** 2).mean() + 1e-12)
print('music 226-227.7 %.0f | 227.95-230.25 %.0f | 231-233 %.0f dB' % (mq(226, 227.7), mq(227.95, 230.25), mq(231, 233))); print('tail', [(t, round(float(q(t, t + .1)))) for t in (243, 243.5, 244, 244.3, 244.6, 244.8, 244.9)], 'last sample', y[-1])
print('one-shots per kind:'); import collections; print(dict(collections.Counter(e['kind'] for e in L['events'])))
