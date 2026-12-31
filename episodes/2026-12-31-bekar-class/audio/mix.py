#!/usr/bin/env python3
"""Data-driven soundtrack mixer. Every one-shot follows cues.json; sounds and levels live in design.json.

  python audio/mix.py [--snd DIR]      DIR holds the downloaded recordings (sfx/<freesound id>.ogg, mus/sov.wav)

The voice only gets a gentle 60 Hz high-pass, gain and shared peak limiting: no pitch, speed or tone processing.
"""
import argparse, collections, json, os, subprocess
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfiltfilt, resample_poly, fftconvolve
from scipy.ndimage import minimum_filter1d, uniform_filter1d
SR = 48000
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
ap = argparse.ArgumentParser(); ap.add_argument('--snd', default='/tmp/claude-0/s/172327334505/scratchpad/snd'); A = ap.parse_args()
J = lambda p: json.load(open(os.path.join(ROOT, p)))
D = json.load(open(os.path.join(HERE, 'design.json'))); SH = {s['id']: s for s in J('shots_final.json')}
CU = J('cues.json'); N = int(D['total'] * SR); T = np.arange(N) / SR
db = lambda x: 10 ** (np.asarray(x, float) / 20)
by = collections.defaultdict(list)
for c in sorted(CU, key=lambda c: c['t']): by[c['shot']].append(c)
for s in by:
    if s not in SH: SH[s] = dict(id=s, start=by[s][0]['t'], end=by[s][-1]['t'] + 1)

def filt(x, kind, hz, order=2): return sosfiltfilt(butter(order, hz, kind, fs=SR, output='sos'), x, axis=0)
_c = {}
def load(f):
    if f not in _c:
        w = f'{A.snd}/wav/{f}.wav'
        if not os.path.exists(w): subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{A.snd}/sfx/{f}.ogg', '-ar', str(SR), '-ac', '2', '-c:a', 'pcm_f32le', w], check=True)
        _c[f] = sf.read(w, dtype='float64', always_2d=True)[0]
    return _c[f]
def env10(x):
    n = 480; m = (x ** 2).mean(1); k = max(1, len(m) // n)
    return np.sqrt(np.array([m[i * n:(i + 1) * n].mean() for i in range(k)]) + 1e-14)
def fades(x, fi, fo):
    a = min(len(x), max(1, int(fi * SR))); b = min(len(x), max(1, int(fo * SR))); x = x.copy()
    x[:a] *= (np.sin(np.linspace(0, np.pi / 2, a)) ** 2)[:, None]; x[-b:] *= (np.cos(np.linspace(0, np.pi / 2, b)) ** 2)[:, None]; return x
def clip(v, inner=False):
    """one recorded slice at 0 dB = its loudest 10 ms; returns samples and the index that must land on the cue"""
    x = load(v['f']); pre = v.get('pre', .02); i = max(0, int((v['on'] - pre) * SR)); y = x[i:int((v['on'] + v['dur']) * SR)]
    if not v.get('lp'): y = filt(y, 'highpass', v.get('hp', 35)) if len(y) > 200 else y
    else: y = filt(filt(y, 'highpass', v.get('hp', 35)), 'lowpass', v['lp'])
    k = int(v['on'] * SR) - i
    if v.get('semi'):
        r = 2 ** (v['semi'] / 12); q = 480; y = resample_poly(y, q, int(round(q * r))); k = int(k / r)
    y = fades(y, v.get('fi', min(.004, pre / 2 + .0005)), v.get('fo', .06)); e = env10(y); y = y / e.max()
    if v.get('peak'): k = int(np.argmax(e)) * 480 + 240
    elif not v.get('keep') and not inner:   # attack = first 2 ms block above 30 % of the peak
        q = 96; h = np.sqrt((y[:len(y) // q * q] ** 2).mean(1).reshape(-1, q).mean(1)); k = int(np.argmax(h > h.max() * .3)) * q
    out = y
    for l in v.get('layer', []):
        z, kz = clip(l); z = z * db(l.get('db', 0)); o = k - kz; a = max(0, -o); L = max(len(out) + a, o + a + len(z)); b = np.zeros((L, 2)); b[a:a + len(out)] += out; b[o + a:o + a + len(z)] += z; out = b; k += a
    return out, k
def put(bus, y, i):
    a = max(0, -i); b = min(len(y), N - i)
    if b > a: bus[i + a:i + b] += y[a:b]

fx = np.zeros((N, 2)); bed = np.zeros((N, 2)); log = []; use = collections.Counter(); unk = collections.Counter(); used = set()
PAN = {}
def fire(s, t, lv, shot, kind, n=None):
    V = D['sounds'][s]; v = V[(use[s] if n is None else n) % len(V)]; use[s] += 1; y, k = clip(v)
    pan = [0, -.18, .18, -.1, .1][use[s] % 5] if len(V) > 1 else 0
    y = y * db(lv) * np.array([1 - max(0, pan), 1 + min(0, pan)]); put(fx, y, int(round(t * SR)) - k); used.add(v['f']); used.update(l['f'] for l in v.get('layer', []))
    log.append(dict(t=round(t, 3), shot=shot, kind=kind, sound=s, lv=lv, onset_in=k, len=round(len(y) / SR, 2)))
RUN = {(r['shot'], r['cue']) for r in D['runs']}; BEDK = {(b['shot'], x) for b in D['beds'] for x in (b.get('a'), b.get('b')) if isinstance(x, str)}
for s, cs in by.items():
    cnt = collections.Counter()
    for c in cs:
        k = c['kind']; n = cnt[k]; cnt[k] += 1; o = D['shots'].get(s, {}); r = o[k] if k in o else D['kinds'].get(k)
        if not r:
            if (s, k) not in RUN | BEDK: unk[k] += 1
            continue
        if 'pick' in r and n not in r['pick']: continue
        if (s, k) in RUN and k == 'tickfast': continue
        fire(r['s'], c['t'], r['lv'], s, k, None if s != '21-invest' else n)
def cue(s, k): return next((c['t'] for c in by[s] if c['kind'] == k), None)
for e in D['extra']: fire(e['s'], SH[e['shot']]['start'] + e['at'], e['lv'], e['shot'], 'extra')
for r in D['runs']:
    t0 = t = cue(r['shot'], r['cue']); end = SH[r['shot']]['start'] + r['until']
    if t is None: print('WARN no cue', r['shot'], r['cue']); continue
    while t < end:
        p = (t - t0) / max(.01, end - t0); fire(r['s'], t, r['lv'] + p * (r.get('lv_end', r['lv']) - r['lv']), r['shot'], 'run:' + r['cue']); t += r['from_gap'] + p * (r['to_gap'] - r['from_gap'])
nb = 0
for b in D['beds']:
    s = SH[b['shot']]; q = lambda v: (cue(b['shot'], v) if isinstance(v, str) else s['start'] + v); a, z = q(b['a']), q(b['b'])
    if a is None or z is None: print('WARN bed without cue', b); continue
    if 'ticks' in b:
        while a < z: fire(b['ticks'], a, b['lv'], b['shot'], 'run:clock'); a += b['gap']
        continue
    x = load(b['f']); i = int(b['in'] * SR); y = x[i:i + int((z - a) * SR)]; y = filt(y, 'highpass', b.get('hp', 40)); y = filt(y, 'lowpass', b['lp']) if b.get('lp') else y
    y = fades(y / np.sqrt((y ** 2).mean() + 1e-14) * db(b['lv']), b['fi'], b['fo']); put(bed, y, int(a * SR)); used.add(b['f']); nb += 1
    log.append(dict(t=round(a, 3), shot=b['shot'], kind='bed', sound=str(b['f']), lv=b['lv'], len=round(z - a, 2)))

# voice
v, r0 = sf.read(os.path.join(ROOT, D['voice']['file'])); assert r0 == SR; v = v if v.ndim == 1 else v.mean(1); v = np.pad(v, (0, max(0, N - len(v))))[:N]
v = filt(v, 'highpass', D['voice']['highpass_hz'], 1) * db(D['voice']['gain_db']); vo = np.repeat(v[:, None], 2, 1)
# music: straight stretches of one recording, slow leveller, automation, duck by the voice
M = D['music']; m0 = sf.read(f"{A.snd}/{M['file']}", dtype='float64', always_2d=True)[0]; mu = np.zeros((N, 2))
for p in M['parts']:
    i = int(p['src'] * SR); L = int((p['end'] - p['at']) * SR); y = m0[i:i + L]; w = int(4 * SR); rm = 10 * np.log10(uniform_filter1d((y ** 2).mean(1), w, mode='nearest') + 1e-7)
    y = y * db(np.clip((M['level_rms_db'] - rm) * M['leveller'], -9, 9))[:, None]; put(mu, fades(y, p['fade_in'], p['fade_out']), int(p['at'] * SR))
for a, b, hz in M['muffle']:
    g = np.interp(T, [a - .15, a + .15, b - .3, b + .3], [0, 1, 1, 0])[:, None]; mu = mu * (1 - g) + filt(mu, 'lowpass', hz) * g
mu *= db(np.interp(T, *zip(*M['automation_db'])))[:, None]
n = 480; e = np.sqrt(uniform_filter1d(v ** 2, 1440))[::n]; tgt = np.clip((20 * np.log10(e + 1e-9) + 42) / 10, 0, 1); d = np.zeros(len(tgt)); s = 0
aa, rr = np.exp(-.01 / M['attack_s']), np.exp(-.01 / M['release_s'])
for i, x in enumerate(tgt): s = (aa if x > s else rr) * s + (1 - (aa if x > s else rr)) * x; d[i] = s
mu *= db(M['duck_db'] * np.interp(T, np.arange(len(d)) * n / SR, d))[:, None]

def lufs(x, tp=False):
    p = f'{A.snd}/_t.wav'; sf.write(p, x, SR, subtype='FLOAT'); o = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-threads', '1', '-i', p, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr.split('Summary')[-1]
    g = lambda k: float(o.split(k)[1].split()[0]); return g('I:'), g('Peak:'), g('LRA:')
def limit(x, c):
    up = np.max([np.abs(resample_poly(x[:, j], 4, 1)) for j in (0, 1)], 0)[:len(x) * 4].reshape(-1, 4).max(1); need = np.minimum(1, c / np.maximum(up, 1e-9)); w = int(.004 * SR) | 1
    g = uniform_filter1d(minimum_filter1d(need, 2 * w + 1), w); g = np.minimum(g, 1); return x * g[:, None], g
mix = vo + mu + fx + bed; G = D['master']['lufs'] - lufs(mix)[0]
for _ in range(3):
    y, g = limit(mix * db(G), db(D['master']['ceiling_dbtp'])); I, P, R = lufs(y); G += D['master']['lufs'] - I
y[-int(.03 * SR):] *= np.linspace(1, 0, int(.03 * SR))[:, None]
rng = np.random.default_rng(1); q = y + (rng.random(y.shape) - rng.random(y.shape)) / 32768
sf.write(os.path.join(HERE, 'soundtrack.wav'), np.clip(q, -1, 1), SR, subtype='PCM_16'); os.makedirs(f'{A.snd}/stems', exist_ok=True)
for k, x in dict(voice=vo, music=mu, sfx=fx, ambience=bed).items(): sf.write(f'{A.snd}/stems/{k}.wav', x * db(G) * g[:, None], SR, subtype='PCM_24')
json.dump(dict(events=sorted(log, key=lambda e: e['t']), used=sorted(used), lufs=I, tp=P, lra=R, gain=float(G), max_limit_db=float(-20 * np.log10(g.min())), limited_pct=float((g < .999).mean() * 100)), open(f'{A.snd}/mixlog.json', 'w'), indent=0)
print(f"cued one-shots {sum(1 for l in log if l['kind'] != 'bed' and not l['kind'].startswith('run'))}, ticks/clacks {sum(1 for l in log if l['kind'].startswith('run'))}, beds {nb} | {I} LUFS, {P} dBTP, LRA {R} | gain {G:.2f} dB, limiter max {-20 * np.log10(g.min()):.1f} dB on {(g < .999).mean() * 100:.1f}% | silent kinds: {dict(unk)}")
