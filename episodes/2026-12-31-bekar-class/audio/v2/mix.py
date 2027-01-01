#!/usr/bin/env python3
"""Data-driven soundtrack mixer. Every one-shot follows cues.json; sounds and levels live in design.json.

  python audio/v2/mix.py [cues.json] [--snd DIR] [--out FILE]
  DIR holds the recordings (sfx/<freesound id>.ogg) and mus/score.wav, which score.py writes.

A kind with "mom" is set by ear-like level: its loudest 0.4 s, K-weighted, lands at that LUFS in the finished mix.
"fit" sounds last as long as the "N s" in the cue's label; "seq" sounds are runs of small recorded hits.

The voice only gets a gentle 60 Hz high-pass, gain and shared peak limiting: no pitch, speed or tone processing.
"""
import argparse, collections, json, os, re, subprocess
import numpy as np, soundfile as sf
from scipy.signal import lfilter, butter, sosfiltfilt, resample_poly, fftconvolve
from scipy.ndimage import minimum_filter1d, uniform_filter1d
SR = 48000
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE))
ap = argparse.ArgumentParser(); ap.add_argument('cues', nargs='?', default=os.path.join(ROOT, 'cues.json')); ap.add_argument('--out', default=os.path.join(HERE, 'soundtrack.wav')); ap.add_argument('--shots', default=os.path.join(ROOT, 'shots_final.json')); ap.add_argument('--snd', default='/tmp/claude-0/s/172327334505/scratchpad/snd2'); A = ap.parse_args()
J = lambda p: json.load(open(os.path.join(ROOT, p)))
D = json.load(open(os.path.join(HERE, 'design.json'))); SH = {s['id']: s for s in json.load(open(A.shots))}
CU = json.load(open(A.cues)); N = int(D['total'] * SR); T = np.arange(N) / SR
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
        x = sf.read(w, dtype='float32', always_2d=True, frames=60 * SR)[0]
        if len(x) > 20 * SR: return x   # long ambiences are not kept in memory
        _c[f] = x
    return _c[f]
def env10(x):
    n = 480; m = (x ** 2).mean(1); k = max(1, len(m) // n)
    return np.sqrt(np.array([m[i * n:(i + 1) * n].mean() for i in range(k)]) + 1e-14)
def fades(x, fi, fo):
    a = min(len(x), max(1, int(fi * SR))); b = min(len(x), max(1, int(fo * SR))); x = x.copy()
    x[:a] *= (np.sin(np.linspace(0, np.pi / 2, a)) ** 2)[:, None]; x[-b:] *= (np.cos(np.linspace(0, np.pi / 2, b)) ** 2)[:, None]; return x
def kmom(y):
    """loudest 0.4 s, K-weighted (BS.1770), in LUFS"""
    y = np.concatenate([y, np.zeros((int(.4 * SR), 2))]); y = lfilter([1.53512485958697, -2.69169618940638, 1.19839281085285], [1, -1.69065929318241, .73248077421585], y, axis=0); y = lfilter([1, -2, 1], [1, -1.99004745483398, .99007225036621], y, axis=0)
    c = np.concatenate([[0], np.cumsum((y ** 2).sum(1))]); w = int(.4 * SR); return -.691 + 10 * np.log10((c[w:] - c[:-w]).max() / w + 1e-12)
def mixin(out, k, z, kz):
    o = k - kz; a = max(0, -o); b = np.zeros((max(len(out) + a, o + a + len(z)), 2)); b[a:a + len(out)] += out; b[o + a:o + a + len(z)] += z; return b, k + a
def clip(v, inner=False, want=None):
    """one recorded slice at 0 dB = its loudest 10 ms; returns samples and the index that must land on the cue"""
    if 'seq' in v:
        q = v['seq']; n = q['n']; g = want / n if want and q.get('fit') else q['gap']; S = D['sounds'][q['s']]; out, k = np.zeros((1, 2)), 0; c0 = q['center'] * (n - 1)
        for i in range(n):
            u = dict(S[i % len(S)]); u['semi'] = u.get('semi', 0) + q['semi'] * i; z, kz = clip(u); z = z * db(q['db0'] + (q['db1'] - q['db0']) * i / (n - 1)) * np.array([1 - .25 * (i % 2), .75 + .25 * (i % 2)]); out, k = mixin(out, k, z, kz - int(((i - c0) * g + .006 * np.sin(i * 7)) * SR))
        return out, k
    if v.get('fit') and want: v = dict(v, dur=min(v['dur'], max(.15, want)), fo=min(v.get('fo', .06), want * .3))
    x = load(v['f']); pre = v.get('pre', .02); i = max(0, int((v['on'] - pre) * SR)); y = x[i:int((v['on'] + v['dur']) * SR)]
    if not v.get('lp'): y = filt(y, 'highpass', v.get('hp', 35)) if len(y) > 200 else y
    else: y = filt(filt(y, 'highpass', v.get('hp', 35)), 'lowpass', v['lp'])
    k = int(v['on'] * SR) - i
    if v.get('rev'): y = y[::-1]; k = len(y) - k
    if v.get('semi'):
        r = 2 ** (v['semi'] / 12); q = 480; y = resample_poly(y, q, int(round(q * r))); k = int(k / r)
    y = fades(y, v.get('fi', min(.004, pre / 2 + .0005)), v.get('fo', .06)); e = env10(y); y = y / e.max()
    if v.get('peak'): k = int(np.argmax(e)) * 480 + 240
    elif not v.get('keep') and not inner:   # attack = first 2 ms block above 30 % of the peak
        q = 96; h = np.sqrt((y[:len(y) // q * q] ** 2).mean(1).reshape(-1, q).mean(1)); k = int(np.argmax(h > h.max() * .3)) * q
    out = y
    for l in v.get('layer', []):
        z, kz = clip(l); out, k = mixin(out, k, z * db(l.get('db', 0)), kz - int(l.get('at', 0) * SR))
    return out, k
def put(bus, y, i):
    a = max(0, -i); b = min(len(y), N - i)
    if b > a: bus[i + a:i + b] += y[a:b]

fx = np.zeros((N, 2), 'f4'); bed = np.zeros((N, 2), 'f4'); log = []; use = collections.Counter(); unk = collections.Counter(); used = set()
PAN = {}
def files(v): return [v['f']] * bool(v['f']) + [l['f'] for l in v.get('layer', [])] + [f for u in (D['sounds'][v['seq']['s']] if 'seq' in v else []) for f in files(u)]
def fire(s, t, lv, shot, kind, n=None, mom=None, want=None):
    V = D['sounds'][s]; v = V[(use[s] if n is None else n) % len(V)]; use[s] += 1; y, k = clip(v, want=want); lv = lv if mom is None else mom - D['expected_gain_db'] - kmom(y)
    pan = [0, -.18, .18, -.1, .1][use[s] % 5] if len(V) > 1 else 0
    y = y * db(lv) * np.array([1 - max(0, pan), 1 + min(0, pan)]); put(fx, y, int(round(t * SR)) - k); used.update(files(v))
    log.append(dict(t=round(t, 3), shot=shot, kind=kind, sound=s, variant=v.get('f'), lv=round(float(lv), 1), mom=mom, peak=bool(v.get('peak') or 'seq' in v or v.get('keep')), onset_in=k, len=round(len(y) / SR, 2)))
RUN = {(r['shot'], r['cue']) for r in D['runs']}; BEDK = {(b['shot'], x) for b in D['beds'] for x in (b.get('a'), b.get('b')) if isinstance(x, str)}
isw = lambda c: (D['kinds'].get(c['kind']) or {}).get('word') or c['kind'] in D['covered']
big = [c['t'] for c in CU if not isw(c)]; last = {}; skip = collections.Counter()
for s, cs in by.items():
    cnt = collections.Counter()
    for c in cs:
        k = c['kind']; n = cnt[k]; cnt[k] += 1; o = D['shots'].get(s, {}); r = o[k] if k in o else D['kinds'].get(k)
        if not r:
            if (s, k) not in RUN | BEDK and k not in D['covered']: unk[k] += 1
            continue
        if c['t'] < 0: skip['before the film starts'] += 1; continue
        if c['t'] - last.get(k, -9) < .06: skip['double'] += 1; continue
        if r.get('word') and any(abs(c['t'] - t) < .25 for t in big): skip['word next to a bigger hit'] += 1; continue
        last[k] = c['t']; r = {**r, **r.get('by_label', {}).get(str(c.get('label', '')), {})}
        if 'pick' in r and n not in r['pick']: continue
        if (s, k) in RUN and k == 'tickfast': continue
        w = re.match(r'(?:.*?([\d.]+)\s*s\b|([\d.]+)$)', str(c.get('label', ''))); w = float(w[1] or w[2]) if w else None; fire(r['s'], c['t'], r.get('lv'), s, k, None if s != '21-invest' else n, r.get('mom'), w if w and .05 < w < 8 else None)
def cue(s, k): return next((c['t'] for c in by[s] if c['kind'] == k), None)
for e in D['extra']:
    if e['shot'] in SH: fire(e['s'], SH[e['shot']]['start'] + e['at'], e['lv'], e['shot'], 'extra')
for r in D['runs']:
    if r['shot'] not in SH: print('WARN no shot', r['shot']); continue
    t0 = t = cue(r['shot'], r['cue']); end = SH[r['shot']]['start'] + r['until']
    if t is None: print('WARN no cue', r['shot'], r['cue']); continue
    while t < end:
        p = (t - t0) / max(.01, end - t0); fire(r['s'], t, r['lv'] + p * (r.get('lv_end', r['lv']) - r['lv']), r['shot'], 'run:' + r['cue']); t += r['from_gap'] + p * (r['to_gap'] - r['from_gap'])
nb = 0
for b in D['beds']:
    if b['shot'] not in SH: print('WARN no shot', b['shot']); continue
    s = SH[b['shot']]; q = lambda v: (cue(b['shot'], v) if isinstance(v, str) else s['start'] + v); a, z = q(b['a']), q(b['b'])
    if a is None or z is None: print('WARN bed without cue', b); continue
    if 'ticks' in b:
        while a < z: fire(b['ticks'], a, b['lv'], b['shot'], 'run:clock'); a += b['gap']
        continue
    x = load(b['f']); i = int(b['in'] * SR); y = x[i:i + int((z - a) * SR)]; y = filt(y, 'highpass', b.get('hp', 40)); y = filt(y, 'lowpass', b['lp']) if b.get('lp') else y
    y = fades(y / np.sqrt((y ** 2).mean() + 1e-14) * db(b['lv']), b['fi'], b['fo']); put(bed, y, int(a * SR)); used.add(b['f']); nb += 1
    log.append(dict(t=round(a, 3), shot=b['shot'], kind='bed', sound=str(b['f']), lv=b['lv'], len=round(z - a, 2)))

_c.clear()
# voice
v, r0 = sf.read(os.path.join(ROOT, D['voice']['file'])); assert r0 == SR; v = v if v.ndim == 1 else v.mean(1); v = np.pad(v, (0, max(0, N - len(v))))[:N]
v = (filt(v, 'highpass', D['voice']['highpass_hz'], 1) * db(D['voice']['gain_db'])).astype('f4'); vo = np.repeat(v[:, None], 2, 1)
# music: straight stretches of one recording, slow leveller, automation, duck by the voice
M = D["music"]; m0 = sf.read(f"{A.snd}/{M['file']}", dtype='float32', always_2d=True)[0]; mu = np.zeros((N, 2), 'f4')
for p in M['parts']:
    i = int(p['src'] * SR); L = int((p['end'] - p['at']) * SR); y = m0[i:i + L]; w = int(4 * SR); rm = 10 * np.log10(uniform_filter1d((y ** 2).mean(1), w, mode='nearest') + 1e-7)
    y = y * db(np.clip((M['level_rms_db'] - rm) * M['leveller'], -9, 9))[:, None]; put(mu, fades(y, p['fade_in'], p['fade_out']), int(p['at'] * SR))
for a, b, hz in M['muffle']:
    g = np.interp(T, [a - .15, a + .15, b - .3, b + .3], [0, 1, 1, 0])[:, None]; mu = mu * (1 - g) + filt(mu, 'lowpass', hz) * g
mu *= db(np.interp(T, *zip(*M['automation_db'])))[:, None]
m0 = y = None; n = 480; e = np.sqrt(np.maximum(0, uniform_filter1d(v.astype(float) ** 2, 1440)))[::n]; tgt = np.clip((20 * np.log10(e + 1e-9) + 42) / 10, 0, 1); d = np.zeros(len(tgt)); s = 0
aa, rr = np.exp(-.01 / M['attack_s']), np.exp(-.01 / M['release_s'])
for i, x in enumerate(tgt): s = (aa if x > s else rr) * s + (1 - (aa if x > s else rr)) * x; d[i] = s
mu *= db(M['duck_db'] * np.interp(T, np.arange(len(d)) * n / SR, d))[:, None]

def lufs(x, tp=False):
    p = f'{A.snd}/_t.wav'; sf.write(p, x, SR, subtype='FLOAT'); o = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-threads', '1', '-i', p, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr.split('Summary')[-1]
    g = lambda k: float(o.split(k)[1].split()[0]); return g('I:'), g('Peak:'), g('LRA:')
def limit(x, c):
    up = np.maximum(*[np.concatenate([np.abs(resample_poly(x[max(0, i - 64):i + SR * 10 + 64, j], 4, 1))[(i - max(0, i - 64)) * 4:][:min(SR * 10, len(x) - i) * 4].reshape(-1, 4).max(1) for i in range(0, len(x), SR * 10)]) for j in (0, 1)]); need = np.minimum(1, c / np.maximum(up, 1e-9)); w = int(.004 * SR) | 1
    g = uniform_filter1d(minimum_filter1d(need, 2 * w + 1), w); g = np.minimum(g, 1).astype('f4'); return x * g[:, None], g
_c.clear(); db = lambda x: np.asarray(10 ** (np.asarray(x, float) / 20), 'f4'); m0 = None
mix = vo + mu + fx + bed; G = D['master']['lufs'] - lufs(mix)[0]
for _ in range(3):
    y, g = limit(mix * db(G), db(D['master']['ceiling_dbtp'])); I, P, R = lufs(y); G += D['master']['lufs'] - I
y[-int(.03 * SR):] *= np.linspace(1, 0, int(.03 * SR))[:, None]
rng = np.random.default_rng(1); q = y + (rng.random(y.shape, 'f4') - rng.random(y.shape, 'f4')) / 32768
sf.write(A.out, np.clip(q, -1, 1), SR, subtype='PCM_16'); os.makedirs(f'{A.snd}/stems', exist_ok=True)
for k, x in dict(voice=vo, music=mu, sfx=fx, ambience=bed).items(): sf.write(f'{A.snd}/stems/{k}.wav', x * db(G) * g[:, None], SR, subtype='PCM_24')
json.dump(dict(events=sorted(log, key=lambda e: e['t']), used=sorted(used, key=str), lufs=I, tp=P, lra=R, gain=float(G), max_limit_db=float(-20 * np.log10(g.min())), limited_pct=float((g < .999).mean() * 100)), open(f'{A.snd}/mixlog.json', 'w'), indent=0)
for a, c in [(a, c) for a in log for c in [a.get('mom')] if c is not None and abs(G - D['expected_gain_db']) > .7][:1]: print(f'NOTE set expected_gain_db to {G:.1f} in design.json and run again')
print(f"cued one-shots {sum(1 for l in log if l['kind'] != 'bed' and not l['kind'].startswith('run'))}, ticks/clacks {sum(1 for l in log if l['kind'].startswith('run'))}, beds {nb} | {I} LUFS, {P} dBTP, LRA {R} | gain {G:.2f} dB, limiter max {-20 * np.log10(g.min()):.1f} dB on {(g < .999).mean() * 100:.1f}% | unmapped kinds: {dict(unk)} | left out: {dict(skip)}")
