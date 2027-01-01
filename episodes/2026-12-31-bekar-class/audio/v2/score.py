#!/usr/bin/env python3
"""The film's own score, written for this cut and played from CC0 recordings of single real notes.

  python audio/v2/score.py [--snd DIR]     writes DIR/mus/score.wav and DIR/mus/stems/*.wav

Notes: VSCO 2 Community Edition (CC0): upright piano, harp, pizzicato and bowed strings, marimba, timpani, percussion.
Hands: CC0 Freesound tabla strokes, clap, shaker, hi-hat, kick (numbers in CREDITS.md).
D minor, about 100-110 BPM. Every section gets a whole number of beats, so bar lines fall on the picture's own moments.
"""
import argparse, json, os, zlib
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfiltfilt, resample_poly
from scipy.ndimage import uniform_filter1d
from pedalboard import Pedalboard, Reverb, Compressor, HighpassFilter, LowShelfFilter, HighShelfFilter, PeakFilter
ap = argparse.ArgumentParser(); ap.add_argument('--snd', default='/tmp/claude-0/s/172327334505/scratchpad/snd2'); A = ap.parse_args()
SR = 48000; N = 245 * SR; rng = np.random.default_rng(7)
db = lambda x: 10 ** (x / 20)
REG = json.load(open(f'{A.snd}/vs.json')); _raw = {}; _note = {}
def raw(p):
    if p not in _raw:
        x, r = sf.read(p, dtype='float64', always_2d=True); x = x if x.shape[1] == 2 else np.repeat(x[:, :1], 2, 1)
        x = sosfiltfilt(butter(1, 28, 'highpass', fs=r, output='sos'), x[:int(8 * r)], axis=0)
        h = np.sqrt(np.maximum(0, uniform_filter1d((x ** 2).mean(1), int(.002 * r)))); on = int(np.argmax(h > h[:int(1.5 * r)].max() * .18)); _raw[p] = (x[max(0, on - int(.004 * r)):].astype('f4'), r, float(h.max()))
    return _raw[p]
TR = dict(UprightPiano=0, Timpani=12)
def sample(inst, midi, vel, rr):
    c = [r for r in REG[inst] if r['lo'] <= midi <= r['hi'] and r['lv'] <= vel <= r['hv']] or sorted(REG[inst], key=lambda r: (abs(r['kc'] - midi), abs((r['lv'] + r['hv']) / 2 - vel)))[:2]
    near = min(abs(r['kc'] - midi) for r in c); c = [r for r in c if abs(r['kc'] - midi) == near]; r = c[rr % len(c)]; key = (r['p'], midi)
    if key not in _note:
        x, sr, pk = raw(f"{A.snd}/vs/{r['p']}"); semi = midi - r['kc'] + r['tune'] / 100; q = 2 ** (semi / 12) * sr / SR; n = int(len(x) / q); pos = np.arange(n) * q
        if q > 1.05: x = sosfiltfilt(butter(4, min(.95, .92 / q), 'lowpass', output='sos'), x, axis=0)
        _note[key] = np.stack([np.interp(pos, np.arange(len(x)), x[:, j]) for j in (0, 1)], 1).astype('f4') / pk
    return _note[key]
BUS = {}
def put(bus, y, t):
    b = BUS.setdefault(bus, np.zeros((N, 2), 'f4')); i = int(t * SR); a = max(0, -i); z = min(len(y), N - i)
    if z > a: b[i + a:i + z] += y[a:z]
GAIN = dict(UprightPiano=-3, Harp=-7, Marimba=-7, ViolinEnsPizz=-9, ViolaEnsPizz=-8, CelloEnsPizz=-8, ContrabassPizz=-1, CelloEnsSusVib=-12, ViolaEnsSusVib=-13, ViolinEnsSusVib=-14, ContrabassSusNV=-9, CelloEnsSpic=-7, ViolaEnsSpic=-10, ViolinEnsSpic=-12, Timpani=-5, FluteSusVib=-13)
PAN = dict(UprightPiano=-.1, Harp=.35, Marimba=.3, ViolinEnsPizz=-.35, ViolaEnsPizz=.15, CelloEnsPizz=.25, ViolinEnsSusVib=-.35, ViolaEnsSusVib=.1, CelloEnsSusVib=.3, CelloEnsSpic=.3, ViolaEnsSpic=.1, ViolinEnsSpic=-.35)
STEM = lambda i: 'bass' if 'Contrabass' in i else 'strings' if 'Sus' in i else 'piano' if i in ('UprightPiano', 'Harp') else 'hits' if i == 'Timpani' else 'plucks'
_rr = {}; _seen = {}
def note(inst, t, midi, dur, vel, hum=.006, rel=None, att=.0):
    vel = float(np.clip(vel + rng.normal(0, 5), 8, 127)); _rr[inst] = _rr.get(inst, 0) + 1
    y = sample(inst, midi, 30 if vel < 45 else vel, _rr[inst]); sus = 'Sus' in inst; rel = rel or (.35 if sus else .25); n = min(len(y), int((dur + rel) * SR)); y = y[:n].copy()
    k = min(n, int(rel * SR)); y[-k:] *= (np.cos(np.linspace(0, np.pi / 2, k)) ** 2)[:, None]
    if att or sus: a = min(n, int((att or .12) * SR)); y[:a] *= (np.sin(np.linspace(0, np.pi / 2, a)) ** 2)[:, None]
    p = PAN.get(inst, 0); y = y * db(GAIN[inst] + 30 * np.log10(vel / 100)) * np.array([1 - max(0, p) * .7, 1 + min(0, p) * .7]); put(STEM(inst), y, t + rng.normal(0, hum) - (.05 if sus else 0))
P = f'{A.snd}/vs/Percussion/'; F = f'{A.snd}/wav/'
def V(s, n, vmax): return [P + f'{s}_v{v}_rr{r}_Sum.wav' for v in range(1, vmax + 1) for r in range(1, n + 1) if os.path.exists(P + f'{s}_v{v}_rr{r}_Sum.wav')]
K = dict(  # name: files, gain, pan, bus, semitones, max length, low cut
    bd=(V('BDrumNewhit', 2, 7), -1, 0, 'drums', 0, 1.6, 28), kick=([F + '371192.wav'], -2, 0, 'drums', 0, .5, 35), dhol=([F + '536872.wav'], -5, .05, 'hands', 0, 1.2, 45),
    dha=([F + f'{i}.wav' for i in (345575, 345576, 345573, 345574, 345580)], -6, -.12, 'hands', 1, .5, 60), tin=([F + f'{i}.wav' for i in (345577, 345578, 345579, 345581, 345582, 420858)], -11, -.2, 'hands', 0, .5, 120),
    te=([F + '130429.wav'], -13, .15, 'hands', 0, .2, 150), conga=(V('Conga-HitN', 2, 3), -9, .3, 'hands', 0, 1, 90), tumba=(V('Tumba-HitN', 2, 3), -8, .2, 'hands', 0, 1.2, 70), log=(V('LogDrumLo_MedM', 2, 3), -11, -.3, 'hands', 0, 1, 80),
    clap=([F + '509526.wav'], -10, .08, 'drums', 0, .35, 200), snare=(V('Snare2-HitSN', 2, 6), -12, 0, 'drums', 0, .5, 140), taps=(V('Snare2-taps', 2, 4), -12, -.05, 'drums', 0, .4, 160), shk=([F + '66222.wav'], -22, -.3, 'drums', 0, .12, 1500), hat=([F + '401733.wav', F + '250531.wav'], -22, .3, 'drums', 0, .2, 2000),
    tamb=(V('Tamb1-Hit', 2, 2), -18, .35, 'drums', 0, .5, 500), crash=([P + 'cymbal-crash1_ff_rr1.wav', P + 'cymbal-crash1_mf_rr1.wav'], -13, .1, 'hits', 0, 5, 200), clv=(V('Claves1_Hit', 2, 3), -18, .4, 'hands', 0, .4, 400))
_h = {}
def hit(name, t, vel, hum=.005, semi=0):
    fs, g, p, bus, s0, L, hp = K[name]; fs = [f for f in fs if os.path.exists(f)]; i = int(np.clip(round(vel / 127 * (len(fs) - 1) + rng.normal(0, .5)), 0, len(fs) - 1)) if fs[0].startswith(P) and len(fs) > 2 else int(rng.integers(len(fs)))
    key = (fs[i], semi)
    if key not in _h:
        x, r, pk = raw(fs[i]); q = 2 ** ((s0 + semi) / 12) * r / SR; n = min(int(len(x) / q), int(L * SR)); pos = np.arange(n) * q; x = np.stack([np.interp(pos, np.arange(len(x)), x[:, j]) for j in (0, 1)], 1) / pk
        x = sosfiltfilt(butter(2, hp, 'highpass', fs=SR, output='sos'), x, axis=0); k = min(n, int(L * .4 * SR)); x[-k:] *= np.linspace(1, 0, k)[:, None] ** 1.5; _h[key] = x.astype('f4')
    v = np.clip(vel + rng.normal(0, 6), 8, 127); put(bus, _h[key] * db(g + 28 * np.log10(v / 100)) * np.array([1 - max(0, p), 1 + min(0, p)]), t + rng.normal(0, hum))
def swell(t_end, name='susCymb1-cresc-Median', g=-14):
    f = next(P + x for x in sorted(os.listdir(P)) if x.startswith(name)); x, r, pk = raw(f); y = resample_poly(x, 160, 147) if r == 44100 else x
    e = np.sqrt(np.maximum(0, uniform_filter1d((y ** 2).mean(1), 2400))); k = int(np.argmax(e)); y = y[max(0, k - int(4 * SR)):k] / pk; y = y * np.linspace(0, 1, len(y))[:, None] ** .7; y[-240:] *= np.linspace(1, 0, 240)[:, None]; put('hits', y * db(g), t_end - len(y) / SR)

# ---- harmony (MIDI): bass, close chord, arpeggio ladder
C = dict(Dm=(38, [62, 65, 69], [50, 57, 62, 65, 69, 74]), Bb=(34, [58, 62, 65], [46, 53, 58, 62, 65, 70]), Gm=(31, [58, 62, 67], [43, 50, 55, 58, 62, 67]), A=(33, [57, 61, 64], [45, 52, 57, 61, 64, 69]), F=(29, [57, 60, 65], [41, 48, 53, 57, 60, 65]), C=(36, [55, 60, 64], [48, 55, 60, 64, 67, 72]),
    Asus=(33, [57, 62, 64], [45, 52, 57, 62, 64, 69]), DmC=(36, [57, 62, 65], [48, 57, 62, 65, 69, 74]), Eb=(39, [58, 63, 67], [51, 58, 63, 67, 70, 75]))
LOOP = ['Dm', 'Bb', 'Gm', 'A']
HOOK = [[(0, 69, .9), (1, 74, .9), (1.75, 77, .7), (2.5, 76, .7), (3.25, 74, .6)], [(0, 77, .9), (.75, 76, .7), (1.5, 74, .9), (2.5, 70, .9), (3.5, 72, .4)], [(0, 74, .9), (1, 79, .9), (1.75, 77, .7), (2.5, 76, .7), (3.25, 74, .6)], [(0, 76, .9), (.75, 73, .7), (1.5, 69, 1.2), (3, 73, .4), (3.5, 76, .4)]]
SW = .018
class Sec:
    def __init__(s, a, b, beats): s.a, s.q, s.n = a, (b - a) / beats, beats
    def t(s, b): return s.a + b * s.q + (SW if abs((b * 4) % 2 - 1) < .01 else 0)
def pluck(s, b0, ch, lv, bars=1, pat=(0, .75, 1.5, 2, 2.75, 3.5), deg=(0, 3, 4, 2, 5, 3), inst=('CelloEnsPizz', 'ViolaEnsPizz')):
    for i, (b, d) in enumerate(zip(pat, deg)):
        m = C[ch][2][d]; ins = 'CelloEnsPizz' if m < 57 else inst[1]; note(ins, s.t(b0 + b), m, .5, lv * (1 if i in (0, 3) else .82)); 
        if 'Harp' in inst: note('Harp', s.t(b0 + b), m + 12, 1.2, lv * .7)
def bass(s, b0, ch, lv, pat=((0, 0, 1.2), (1.5, 0, .5), (2.5, 7, .9), (3.5, 12, .4))):
    for b, i, d in pat: note('ContrabassPizz', s.t(b0 + b), C[ch][0] + i - (12 if C[ch][0] + i > 50 else 0), d * s.q, lv * (1 if b == 0 else .85))
def hook(s, b0, i, lv, inst='Marimba', oct=0):
    for b, m, d in HOOK[i % 4]: note(inst, s.t(b0 + b), m + oct, d * s.q, lv * (1 if b in (0, 2.5) else .86))
def pad(s, b0, ch, beats, lv, hi=False):
    c = C[ch]; T = s.a + b0 * s.q; L = beats * s.q; note('CelloEnsSusVib', T, c[1][0] - 12 if c[1][0] > 52 else c[1][0], L, lv, rel=.6); note('ViolaEnsSusVib', T, c[1][1], L, lv * .9, rel=.6); note('ViolinEnsSusVib', T, c[1][2] + (12 if hi else 0), L, lv * .85, rel=.6)
def spic(s, b0, ch, lv, beats=4, step=.5):
    for i in range(int(beats / step)):
        b = b0 + i * step; ac = 1.15 if (i * step) % 1.5 == 0 else .78; note('CelloEnsSpic', s.t(b), C[ch][2][1] if C[ch][2][1] > 47 else C[ch][2][1] + 12, .2, lv * ac); note('ViolaEnsSpic', s.t(b), C[ch][1][i % 3], .2, lv * ac * .85)
def tabla(s, b0, lv, full=True, beats=4):   # keherwa-like cycle: dha ge na ti na ke dhin na
    for b, k, v in ((0, 'dha', 1), (.5, 'te', .6), (.75, 'te', .5), (1, 'tin', .85), (1.5, 'dha', .7), (2, 'tin', .8), (2.5, 'dha', .95), (3, 'tin', .85), (3.25, 'te', .5), (3.5, 'te', .7), (3.75, 'tin', .55)):
        if b < beats and (full or k != 'te'): hit(k, s.t(b0 + b), lv * v)
def kit(s, b0, lv, kick=(0, 1.5, 2.5), clap=(1, 3), sh=True, hat=False):
    for b in kick: hit('kick', s.t(b0 + b), lv * (1 if b == 0 else .88), .003); hit('bd', s.t(b0 + b), lv * (.55 if b else .7), .003)
    for b in clap: hit('clap', s.t(b0 + b), lv, .004); hit('snare', s.t(b0 + b), lv * .62, .004)
    if sh:
        for i in range(8 if not hat else 16): st = .5 if not hat else .25; hit('shk', s.t(b0 + i * st), lv * (.95 if i % 2 else .7)); 
    if hat:
        for b in (.5, 1.5, 2.5, 3.5): hit('hat', s.t(b0 + b), lv * .9)
def stab(t, ch, lv, dur=1.5, low=True):
    for m in C[ch][1]: note('UprightPiano', t, m, dur, lv, .003)
    if low: note('UprightPiano', t, C[ch][0], dur, lv, .002); note('UprightPiano', t, C[ch][0] - 12 if C[ch][0] > 33 else C[ch][0], dur, lv * .95, .002)
def boom(t, lv, crash=True):
    hit('bd', t, lv, .0); hit('kick', t, lv * .9, .0); note('Timpani', t, 38, 2.5, lv, 0)
    if crash: hit('crash', t, lv * .85, 0)

# 1 hook 0-5.8: the riff in the open, one big downbeat
s = Sec(0.02, 5.8, 10); boom(s.a, 105); stab(s.a, 'Dm', 100)
for bar, ch in enumerate(['Dm', 'Bb']): pluck(s, bar * 4, ch, 104, inst=('CelloEnsPizz', 'ViolaEnsPizz', 'Harp')); hook(s, bar * 4, bar, 100); hook(s, bar * 4, bar, 70, 'ViolinEnsPizz'); bass(s, bar * 4, ch, 105); kit(s, bar * 4, 96); tabla(s, bar * 4, 92)
for b in (8, 8.75, 9.25): stab(s.t(b), 'A', 92, .25); hit('bd', s.t(b), 90); hit('clap', s.t(b), 90)
swell(5.8, g=-16)
# 2 dark 5.8-19.4: heartbeat bass drum, bowed basses, one piano figure
s = Sec(5.8, 19.4, 24); boom(s.a, 96, False)
for bar, ch in enumerate(['Dm', 'Dm', 'Bb', 'Gm', 'Eb', 'A']):
    b = bar * 4; note('ContrabassSusNV', s.t(b), C[ch][0], 4 * s.q, 78, rel=.6); pad(s, b, ch, 4, 48 + 5 * bar)
    for k in (0, .5, 2.75): hit('bd', s.t(b + k), 70 if k else 82)
    for i, k in enumerate((0, 1.5, 3)): note('UprightPiano', s.t(b + k), C[ch][2][(3, 4, 2)[i]] + 12, 1.6, 66)
    if bar >= 1: pluck(s, b, ch, 62 + 6 * bar, pat=(0, .75, 1.5, 2.5, 3.25), deg=(0, 1, 2, 1, 3))
    if bar >= 3: tabla(s, b, 62 + 6 * (bar - 3), False)
for i in range(8): hit('taps', s.t(22 + i * .25), 50 + 7 * i)
swell(19.4, g=-15)
# 3 curious groove 19.4-53.7, fifteen bars, a layer every four
s = Sec(19.4, 53.70, 60); boom(s.a, 88, False)
for bar in range(15):
    b = bar * 4; ch = LOOP[bar % 4] if bar < 12 else ['Gm', 'Bb', 'A'][bar - 12]
    if bar == 14:
        for k in (0, .75, 1.5): stab(s.t(b + k), 'A', 92, .2); hit('bd', s.t(b + k), 92); hit('clap', s.t(b + k), 84)
        for i in range(6): hit('taps', s.t(b + 2 + i * .25), 52 + 9 * i)
        break
    pluck(s, b, ch, 92, inst=('CelloEnsPizz', 'ViolaEnsPizz') if bar % 8 < 4 else ('CelloEnsPizz', 'ViolaEnsPizz', 'Harp')); bass(s, b, ch, 98); tabla(s, b, 84 if bar % 4 != 3 else 92)
    if bar >= 2: kit(s, b, 82 + min(bar, 8), clap=(1, 3) if bar >= 4 else (), hat=bar >= 8)
    if 4 <= bar < 8 or bar >= 10: hook(s, b, bar, 92)
    if bar >= 8: hook(s, b, bar, 72, 'UprightPiano', 0 if bar < 10 else 12); spic(s, b, ch, 62 + 3 * (bar - 8))
    if bar >= 10: pad(s, b, ch, 4, 58, bar >= 12)
    if bar % 4 == 3: [hit(k, s.t(b + 3 + i * .25), 80) for i, k in enumerate(('conga', 'conga', 'tumba', 'tumba'))]
swell(53.45, g=-12)
# 4 roof off 53.7-67: drop, then urgent strings
s = Sec(53.70, 67.0, 24); boom(s.a, 118); stab(s.a, 'Dm', 112, 2.5)
for bar, ch in enumerate(['Dm', 'Dm', 'Bb', 'Gm', 'Eb', 'A']):
    b = bar * 4; spic(s, b, ch, 92 + 2 * bar, step=.25 if bar >= 4 else .5); bass(s, b, ch, 104, ((0, 0, .5), (.75, 0, .4), (1.5, 0, .5), (2.5, 0, .5), (3, 7, .4), (3.5, 0, .4)))
    if bar: kit(s, b, 96, (0, .75, 1.5, 2.5), hat=True); hook(s, b, [0, 0, 1, 2, 2, 3][bar], 86, 'UprightPiano', 0)
    pad(s, b, ch, 4, 66 + 3 * bar, True); hit('tumba', s.t(b + 3.5), 92); hit('conga', s.t(b + 3.75), 86)
# 5 ironic groove 67-80: thin, cheeky, off-beat plucks
s = Sec(67.0, 80.05, 24); boom(s.a, 84, False)
def irony(s, bars, chs, lv=90, start=0):
    for bar in range(start, bars):
        b = bar * 4; ch = chs[bar % len(chs)]; note('ContrabassPizz', s.t(b), C[ch][0], .5, lv + 8); note('ContrabassPizz', s.t(b + 2), C[ch][0] + (7 if C[ch][0] < 36 else -5), .5, lv); note('ContrabassPizz', s.t(b + 3.5), C[ch][0] + 2, .25, lv * .8)
        for k in (.5, 1, 1.75, 2.5, 3): [note('ViolaEnsPizz', s.t(b + k), m, .25, lv * (.84 if k != 1 else .96)) for m in C[ch][1][:2]]
        hook(s, b, bar, lv, 'Marimba'); hook(s, b, bar, lv * .62, 'ViolinEnsPizz'); tabla(s, b, lv); [hit('clv', s.t(b + k), lv * .9) for k in (0, 1.5, 3)]
        kit(s, b, lv * .94, (0, 2.5), (1, 3))
        if bar % 4 == 3: [hit('log', s.t(b + 3 + i * .25), lv, semi=-i) for i in range(4)]
irony(s, 6, ['Dm', 'Bb', 'Gm', 'A', 'Dm', 'A'])
# 6 two beats of nothing after the 80.0 hit, back in with piano; out at 102.4
s = Sec(80.05, 102.40, 40); irony(s, 9, LOOP, 92, 1)
for bar in range(1, 9): note('UprightPiano', s.t(bar * 4), C[LOOP[bar % 4]][0], 1.2, 80); (bar >= 5) and pad(s, bar * 4, LOOP[bar % 4], 4, 56)
for i, k in enumerate((3, 3.5)): hit('tin', s.t(k), 80)
b = 36; note('UprightPiano', s.t(b), 38, 3, 84); pluck(s, b, 'Dm', 70, pat=(0, 1, 2), deg=(2, 1, 0)); pad(s, b, 'Dm', 3.6, 48)
# 7 build 104.4-109.74 (ten beats, each denser), then the smash
s = Sec(104.41, 109.74, 10)
for i in range(40):
    if i < 37: note('CelloEnsSpic', s.t(i * .25), [50, 50, 51, 52][min(3, i // 10)], .15, 52 + 1.5 * i); (i % 2 == 0) and note('ViolaEnsSpic', s.t(i * .25), [62, 62, 63, 64][min(3, i // 10)], .15, 48 + 1.5 * i)
    if i >= 16 and i < 37: hit('taps', s.t(i * .25), 30 + 2.1 * i)
for b in range(9): hit('bd', s.t(b), 66 + 5 * b); hit('dha', s.t(b + .5), 60 + 5 * b)
for m in (45, 57, 64, 69): note('CelloEnsSusVib' if m < 60 else 'ViolinEnsSusVib', s.a + 2.4, m, 2.65, 70, att=1.6, rel=.1)
swell(109.66, 'susCymb1-cresc-Long', -9); boom(109.74, 126); stab(109.74, 'Dm', 118, 4)
# 8 dust 110.7-117: one low string, sparse piano; the word hit at 117.02
note('ContrabassSusNV', 110.9, 38, 5.8, 62, att=1); note('CelloEnsSusVib', 111.0, 50, 5.6, 46, att=1.2)
for t, m in ((111.6, 69), (112.8, 65), (114.0, 64), (115.2, 61)): note('UprightPiano', t, m, 2, 62); note('UprightPiano', t, m - 12, 2, 46)
for t in np.arange(111.6, 116.5, 1.2): hit('bd', t, 62); hit('bd', t + .3, 50)
# 9 investigation 117-138.4: ticking, then warm from the father (129)
s = Sec(117.02, 138.39, 36); boom(s.a, 92, False); stab(s.a, 'Dm', 88, 1.5)
for bar, ch in enumerate(['Dm', 'Dm', 'Gm', 'Bb', 'A', 'F', 'C', 'Bb', 'A']):
    b = bar * 4; warm = bar >= 5; pluck(s, b, ch, 74 if not warm else 82, inst=('CelloEnsPizz', 'ViolaEnsPizz') if not warm else ('CelloEnsPizz', 'ViolaEnsPizz', 'Harp')); bass(s, b, ch, 84, ((0, 0, 1.4), (2.5, 7, .9)))
    if not warm: [hit('te', s.t(b + k * .5), 80 if k % 2 == 0 else 58) for k in range(8)]; [note('UprightPiano', s.t(b + k), C[ch][2][d] + 12, .8, 66) for k, d in ((.5, 4), (1.25, 5), (2, 3))]
    else: pad(s, b, ch, 4, 64); hook(s, b, [1, 0, 1, 3][bar - 5], 74, 'UprightPiano')
    if bar >= 2: tabla(s, b, 70 if not warm else 76, warm); hit('kick', s.t(b), 74)
# 10 pressure 138.4-160.1: grows bar by bar, cut dead
s = Sec(138.39, 160.05, 40); boom(s.a, 92, False)
for bar, ch in enumerate(['Dm', 'Dm', 'Bb', 'Bb', 'Gm', 'Gm', 'Eb', 'Eb', 'A', 'A']):
    b = bar * 4; spic(s, b, ch, 66 + 4 * bar, step=.5 if bar < 6 else .25); bass(s, b, ch, 92 + bar, ((0, 0, .5), (1.5, 0, .5), (2.5, 0, .5), (3.5, 0, .3))); pad(s, b, ch, 4, 50 + 4 * bar, bar >= 4)
    kit(s, b, 78 + 2 * bar, (0, 1.5, 2.5) if bar < 6 else (0, .75, 1.5, 2.5, 3.25), (1, 3) if bar >= 2 else (), hat=bar >= 4); tabla(s, b, 76 + 2 * bar)
    if bar % 2 == 0: [note('UprightPiano', s.t(b + k), m, 1, 74 + 2 * bar) for k, m in ((0, C[ch][1][2]), (1.5, C[ch][1][1]), (3, C[ch][1][0]), (4.5, C[ch][1][1]))]
swell(160.02, g=-13); boom(160.05, 92, False)
# 11 hush 160-165.6, then the piano alone 165.6-187.4 with cello
for t, m in ((161.3, 69), (162.9, 65), (164.3, 64)): note('UprightPiano', t, m, 2.2, 48)
note('ContrabassSusNV', 160.5, 38, 4.6, 40, att=1.5, rel=.8)
s = Sec(165.65, 187.40, 28)
MEL = [[(0, 74, 1.5), (1.5, 72, .5), (2, 70, 2)], [(0, 72, 1.5), (1.5, 69, .5), (2, 65, 2)], [(0, 67, 1), (1, 69, 1), (2, 70, 1), (3, 72, 1)], [(0, 69, 3)], [(0, 74, 1.5), (1.5, 77, .5), (2, 76, 1), (3, 74, 1)], [(0, 74, 1), (1, 72, 1), (2, 70, 1), (3, 67, 1)], [(0, 69, 2), (2, 73, 1.6)]]
for bar, ch in enumerate(['Bb', 'F', 'Gm', 'Dm', 'Bb', 'Gm', 'A']):
    b = bar * 4; [note('UprightPiano', s.t(b + k), m, d * s.q + .5, 68 if k == 0 else 60, .012) for k, m, d in MEL[bar]]
    for i, d in enumerate((0, 1, 2, 3, 2, 1, 2, 1)): note('UprightPiano', s.t(b + i * .5), C[ch][2][d], 1.2, 46 if i else 54, .012)
    pad(s, b, ch, 4, 40 + 3 * bar); note('ContrabassSusNV', s.t(b), C[ch][0], 4 * s.q, 46, rel=.6)
    if bar >= 4: note('Harp', s.t(b), C[ch][2][2], 2, 60); note('Harp', s.t(b + 2), C[ch][2][3], 2, 54)
# 12 two sides 187.4-213.6: groove returns; call (marimba) and answer (piano)
s = Sec(187.40, 213.59, 48); boom(s.a, 86, False)
for bar in range(12):
    b = bar * 4; ch = LOOP[bar % 4]; pluck(s, b, ch, 88, inst=('CelloEnsPizz', 'ViolaEnsPizz', 'Harp') if bar % 4 > 1 else ('CelloEnsPizz', 'ViolaEnsPizz')); bass(s, b, ch, 96); tabla(s, b, 84)
    kit(s, b, 84 + bar * .7, clap=(1, 3) if bar >= 1 else (), hat=bar >= 6); hook(s, b, bar, 88 if bar % 2 == 0 else 78, 'Marimba' if bar % 2 == 0 else 'UprightPiano')
    if bar >= 4: pad(s, b, ch, 4, 52 + bar)
    if bar >= 8: spic(s, b, ch, 68 + bar)
    if bar % 4 == 3: [hit('tumba' if i > 1 else 'conga', s.t(b + 3 + i * .25), 84) for i in range(4)]
# 13 doubt 213.6-227.8: parts leave one after another
s = Sec(213.59, 227.90, 20); boom(s.a, 74, False)
for bar, ch in enumerate(['Dm', 'Bb', 'Gm', 'Eb', 'A']):
    b = bar * 4; lv = 78 - 7 * bar
    if bar < 4: note('UprightPiano', s.t(b), C[ch][0], 2.4, lv); pad(s, b, ch, 4, 58 - 6 * bar)
    if bar < 3: pluck(s, b, ch, lv, pat=(0, 1, 2, 3), deg=(0, 2, 3, 1)); hit('bd', s.t(b), lv); hit('bd', s.t(b + .5), lv - 12)
    if bar < 4: [note('UprightPiano', s.t(b + k), C[ch][1][d] + 12, 1.5, lv - 8) for k, d in ((1, 2), (2, 1), (3, 0))]
    else: note('UprightPiano', s.t(b), 69, 2.6, 46); note('UprightPiano', s.t(b + 1.5), 64, 1.4, 40)
# 14 after the silence 230.3-243.27: resolve; the last hit breaks with the chair
s = Sec(230.33, 243.27, 20); boom(s.a, 88, False); stab(s.a, 'Bb', 86, 2.5)
for bar, ch in enumerate(['Bb', 'C', 'Dm', 'Bb', 'A']):
    b = bar * 4; pad(s, b, ch, 4, 60 + 7 * bar, bar >= 2); note('ContrabassSusNV', s.t(b), C[ch][0], 4 * s.q, 70, rel=.5); pluck(s, b, ch, 78 + 4 * bar, inst=('CelloEnsPizz', 'ViolaEnsPizz', 'Harp')); hook(s, b, [1, 0, 0, 1, 3][bar], 78 + 3 * bar, 'UprightPiano')
    for k in (0, 1.5, 2.5): hit('bd', s.t(b + k), 72 + 4 * bar)
    if bar >= 1: tabla(s, b, 72 + 4 * bar)
    if bar >= 3: [hit('taps', s.t(b + i * .5), 44 + (bar - 3) * 14 + 3 * i) for i in range(8 if bar == 3 else 7)]
swell(243.0, g=-11); boom(243.27, 124); stab(243.27, 'Dm', 116, 1.6); note('UprightPiano', 243.27, 26, 1.6, 112, 0); note('CelloEnsPizz', 243.27, 38, 1.4, 115, 0)

_raw.clear(); _note.clear(); _h.clear()
# ---- mix: bus EQ, one room, glue
EQ = dict(bass=[HighpassFilter(36), LowShelfFilter(110, -3), PeakFilter(700, 5, .8)], drums=[HighpassFilter(34), LowShelfFilter(95, -5), HighShelfFilter(7000, -2)], hands=[HighpassFilter(55)], plucks=[HighpassFilter(70), HighShelfFilter(4500, 2.5)], piano=[HighpassFilter(40), PeakFilter(350, -2, .8), HighShelfFilter(5000, 2)], strings=[HighpassFilter(45), PeakFilter(400, -2, .8)], hits=[HighpassFilter(26)])
LV = dict(bass=-1, drums=8, hands=8, plucks=0, piano=-1, strings=6, hits=4); SEND = dict(bass=-30, drums=-20, hands=-17, plucks=-14, piano=-15, strings=-12, hits=-16)
def gates(x):   # the silences are real silences
    g = np.ones(N)
    for a, b, f in ((53.52, 53.69, .05), (80.28, 81.1, .2), (109.68, 109.735, .03), (227.72, 230.30, .10)):
        i, j, k = int(a * SR), int(b * SR), int(f * SR); g[i:i + k] *= np.linspace(1, 0, k); g[i + k:j] = 0
    return x * g[:, None]
os.makedirs(f'{A.snd}/mus/stems', exist_ok=True); tot = np.zeros((N, 2)); wet = np.zeros((N, 2)); st = {}
for k, x in BUS.items():
    y = Pedalboard(EQ[k])(x.T.astype('f4'), SR).T * db(LV[k]); st[k] = y; tot += y; wet += y * db(SEND[k] + 12)
room = Pedalboard([HighpassFilter(180), Reverb(room_size=.52, damping=.55, wet_level=.33, dry_level=0, width=1)])(wet.T.astype('f4'), SR).T
y = gates(tot + room); y = y / np.percentile(np.abs(y), 99.9) * .5
y = Pedalboard([Compressor(threshold_db=-16, ratio=2.2, attack_ms=25, release_ms=180)])(y.T.astype('f4'), SR).T
y = np.tanh(y * 1.1) / 1.1; sf.write(f'{A.snd}/mus/score.wav', y, SR, subtype='FLOAT')
for k, x in {**st, 'room': room}.items(): sf.write(f'{A.snd}/mus/stems/{k}.wav', gates(x).astype('f4'), SR, subtype='FLOAT'); print(k, round(20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9), 1), 'dB')
print('score peak', round(float(np.abs(y).max()), 2))
