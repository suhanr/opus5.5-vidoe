"""অস্তিত্ব: score + sound design + final mix.
Every SFX is tied to an on-screen event (times come from words_final.json).
Samples: Freesound CC0 previews (sfx/meta.json lists ids/authors); everything else is synthesized.
Usage: python mix.py <voice_tight.wav> <sfx_dir> <out.wav>
"""
import json, subprocess, sys
from pathlib import Path
import numpy as np
import soundfile as sf
from scipy.ndimage import uniform_filter1d

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'engine'))
import audio as A  # synth instruments from the repo engine
from audio import SR, tt, lp, hp, bp, piano, pad_note, pluck, bell, drone, sub_kick, heartbeat, click, thud, impact, tick, ticks, scroll, page_flip, shimmer, clink, counter

EP = Path(__file__).resolve().parent
WF = json.load(open(EP / 'words_final.json'))
M = WF['meta']
PW = {}
for w in WF['words']:
    PW.setdefault(w['p'], []).append(w)
T = lambda p, i: PW[p][i]['s']
TOTAL = M['total']
rng = np.random.default_rng(11)

VOICE, SFXD, OUT = sys.argv[1], Path(sys.argv[2]), sys.argv[3]
META = json.load(open(SFXD / 'meta.json')) if (SFXD / 'meta.json').exists() else {}
USED = {}


def load(path):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(path), '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True)
    return np.frombuffer(r.stdout, dtype=np.float32).reshape(-1, 2).astype(np.float64)


CACHE = {}


def smp(cat, dur=None, idx=None, fade=0.05, skip=0.0):
    """CC0 sample from a category, onset-trimmed, peak-normalised. None if missing."""
    cands = META.get(cat, [])
    order = [idx] if idx is not None else range(len(cands))
    for k in order:
        if k is None or k >= len(cands):
            continue
        c = cands[k]
        key = (cat, k)
        if key not in CACHE:
            x = load(c['file'])
            if len(x) < SR * 0.05:
                continue
            env = np.abs(x).max(axis=1)
            on = np.argmax(env > env.max() * 0.08)
            CACHE[key] = x[max(0, on - int(0.005 * SR)):]
        x = CACHE[key][int(skip * SR):]
        if dur:
            x = x[:int(dur * SR)].copy()
        n = len(x)
        f = min(int(fade * SR), n // 2)
        if f > 0:
            x[-f:] *= np.linspace(1, 0, f)[:, None]
        x = x / (np.abs(x).max() + 1e-9)
        USED[cat] = c
        return x
    return None


class Bus:
    def __init__(s):
        s.x = np.zeros((int((TOTAL + 2) * SR), 2))

    def add(s, sig, t, g=1.0, pan=0.0):
        if sig is None:
            return
        if sig.ndim == 1:
            l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
            sig = np.stack([sig * l * 1.414, sig * r * 1.414], 1)
        i = int(t * SR)
        if i < 0:
            sig, i = sig[-i:], 0
        n = min(len(sig), len(s.x) - i)
        if n > 0:
            s.x[i:i + n] += sig[:n] * g


def loop(sig, dur, xf=0.5):
    """repeat a sample to cover dur with crossfades"""
    if sig is None:
        return None
    n = int(dur * SR)
    out = np.zeros((n, 2))
    L = len(sig)
    f = min(int(xf * SR), L // 3)
    win = np.ones(L)
    win[:f] = np.linspace(0, 1, f)
    win[-f:] = np.linspace(1, 0, f)
    i = 0
    while i < n:
        m = min(L, n - i)
        out[i:i + m] += sig[:m] * win[:m, None]
        i += L - f
    return out


def env(sig, dur, a=1.0, r=1.0):
    n = len(sig)
    t = np.arange(n) / SR
    e = np.minimum(1, t / max(a, 1e-3)) * np.minimum(1, np.maximum(0, (dur - t) / max(r, 1e-3)))
    e[int(dur * SR):] = 0
    return sig * (e[:, None] if sig.ndim == 2 else e)


def amb(cat, t0, t1, g, a=1.0, r=1.0, hpf=None, lpf=None):
    s = smp(cat)
    if s is None:
        return None
    x = loop(s, t1 - t0)
    if hpf:
        x = hp(x, hpf)
    if lpf:
        x = lp(x, lpf)
    sfx.add(env(x, t1 - t0, a, r), t0, g)


def blip(f=1000, d=0.12, a=0.3):
    t = tt(d)
    return a * np.sin(2 * np.pi * f * t) * np.minimum(1, t / 0.005) * np.minimum(1, (d - t) / 0.02)


def drop(a=0.4):
    t = tt(0.35)
    f = 900 * np.exp(-t * 18) + 500
    return a * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 14)


def crack(a=0.5):
    n = int(0.25 * SR)
    t = np.arange(n) / SR
    return hp(rng.standard_normal(n), 1500) * np.exp(-t * 30) * a


def dust(dur=1.0, a=0.3):
    n = int(dur * SR)
    t = np.arange(n) / SR
    x = bp(rng.standard_normal(n), 3000, 9000) * (rng.random(n) > .985) * 3
    return lp(x, 9000) * np.exp(-t * 2.2) * a + shimmer(dur, .5)[:n] * a


music = Bus(); sfx = Bus()

# ---------------------------------------------------------------- MUSIC
def chord(bus, t, notes, dur, amp=0.05, att=1.2, rel=2.0, cutoff=1500):
    for m in notes:
        bus.add(pad_note(m, dur, att, rel, cutoff, amp), t)


def pno(bus, t, m, v=0.35, d=4.0, pan=0.0):
    bus.add(piano(m, v, d), t, 1.0, pan)


# ACT 1 (warm memory): D minor, sparse piano over a soft pad
A1 = [(5.5, [50, 57, 62, 65]), (13.0, [46, 53, 58, 62]), (20.5, [43, 50, 55, 58]), (26.5, [45, 52, 57, 61])]
for i, (t0, ch) in enumerate(A1):
    t1 = A1[i + 1][0] if i + 1 < len(A1) else 32.4
    chord(music, t0, ch, t1 - t0 + 1.5, 0.028, 1.5, 1.6, 1300)
mel = [(T(1, 0), 74), (T(2, 4), 72), (T(2, 7), 69), (T(2, 16), 77), (T(2, 23), 74), (T(2, 26), 76),
       (T(2, 30), 69), (T(2, 47), 72), (T(2, 52), 74), (T(3, 2), 65), (T(3, 10), 64)]
for t0, m in mel:
    pno(music, t0, m, 0.30, 4.5, 0.15)
# ACT 2 (cold): low drone, airy fifths, clock; cut dead at "আপনি"
cut = T(5, 29)
music.add(env(np.stack([drone(38, cut - 32.0 + .1, 0.09)] * 2, 1), cut - 32.0, 2.0, 0.03), 32.0)
chord(music, 33.0, [62, 69, 74], cut - 33.0, 0.012, 3.0, 0.03, 2500)
for t0 in np.arange(T(5, 8), cut - .5, 2.4):
    pno(music, t0, 81 if int(t0) % 2 else 79, 0.10, 2.0, -.3)
# ACT 3a: heartbeat bed, then steps; key moment pad
for t0 in np.arange(58.7, T(6, 6), 0.95):
    sfx.add(heartbeat(0.55), t0)
chord(music, T(7, 0), [45, 52, 60], 6.2, 0.02, 1.0, 1.5, 900)
pno(music, T(7, 7), 69, 0.25, 3.0); pno(music, T(7, 9), 72, 0.25, 3.0); pno(music, T(7, 17), 76, 0.3, 4.0)
# warm afternoon pad under the tea stall, cut exactly at the freeze
fz, fe = M['freeze_at'], M['freeze_at'] + M['freeze']
chord(music, 70.3, [53, 60, 64, 69], fz - 70.3, 0.026, 1.2, 0.02, 1700)
pno(music, T(7, 22), 76, 0.28, 3.0); pno(music, T(7, 26), 81, 0.3, 3.0)
# after the freeze: cold low drone through the graves and the lease
music.add(np.stack([drone(36, 109.8 - 76.2, 0.085)] * 2, 1), 76.2)
chord(music, 87.2, [60, 67, 74], 22.0, 0.010, 4.0, 2.0, 2200)
for t0, m in [(T(8, 13), 62), (T(9, 14), 61), (T(9, 41), 62), (T(10, 18), 61)]:
    pno(music, t0, m, 0.22, 3.5)
# ACT 4 (digital): soft pulse of plucks, 100 bpm, filtered
beat = 60 / 100
seq = [62, 69, 74, 69, 65, 69, 74, 69]
for k, t0 in enumerate(np.arange(110.0, 157.8, beat / 2)):
    if 128.2 <= t0 < 130.5 or T(14, 10) <= t0 < T(14, 11) + 0.8:
        continue  # space for the tangle and the slam
    music.add(pluck(seq[k % 8] - (5 if t0 > 135.4 else 0), 0.11, 0.4, 1800), t0, 1.0, .25 * np.sin(k))
music.add(np.stack([drone(38, 158.4 - 109.6, 0.06)] * 2, 1), 109.6)
# ACT 5 (warmer, dawn gold): F major progression, opens at the river and the imprint
prog = [[41, 53, 57, 60], [36, 52, 55, 60], [38, 50, 57, 62], [34, 50, 53, 58]]
t0, k = 161.3, 0
while t0 < 233.5:
    d = 4.8
    amp = 0.020 if t0 < 174.9 else 0.030
    chord(music, t0, prog[k % 4], d + 1.2, amp, 1.4, 1.6, 1500 if t0 < 197.5 else 2200)
    t0 += d; k += 1
for tt0, m in [(T(19, 23), 72), (T(19, 24), 74), (T(19, 25), 77), (T(19, 43), 81), (T(20, 9), 84), (T(21, 16), 81),
               (T(22, 15), 84), (T(22, 37), 81), (T(22, 45), 84), (T(22, 65), 77)]:
    pno(music, tt0, m, 0.3, 4.0, .2)
# ACT 6: near silence, a single low pad; turn warms; full stop at the silence; final resolution
chord(music, 233.7, [45, 52, 60], 16.8, 0.016, 2.0, 2.5, 900)
chord(music, 250.5, [41, 53, 57, 64], M['sil_at'] - 250.5, 0.022, 2.5, 0.05, 1500)
pno(music, T(26, 14), 76, 0.25, 3.5); pno(music, T(27, 2), 72, 0.22, 3.0); pno(music, T(27, 6), 69, 0.22, 2.5)
s2 = M['sil_at'] + M['sil']
chord(music, s2, [41, 48, 57, 64, 69], 268.6 - s2, 0.03, 0.6, 1.4, 2400)
for tt0, m, v in [(s2 + .02, 65, .32), (T(28, 2), 69, .28), (T(28, 8), 72, .28), (T(28, 12), 76, .3), (T(28, 13), 77, .4)]:
    pno(music, tt0, m, v, 6.0)
pno(music, T(28, 13), 53, 0.3, 6.0)
music.add(bell(89, 0.06, 3.0), M['card'][0] + 0.2)

# ---------------------------------------------------------------- SFX (each tied to a picture)
S = sfx.add
S(smp('lamp_click', .4), 0.05, .5)                         # lamp switches on
amb('crickets', 0.0, 5.6, .10, .3, .8, hpf=1500)             # night outside the window
S(env(smp('pen', 1.1), 1.1, .03, .2), 1.2, .32)              # pen writes line 1
S(env(smp('pen', 1.0, skip=.4), 1.0, .03, .2), 2.4, .32)     # line 2
S(click(1500, .05, .4), T(0, 12), .6)                        # "= ?" lands
S(smp('page', .5) if smp('page', .5) is not None else page_flip(1), T(2, 1) - .05, .45)  # page turns
S(page_flip(.6, .3), T(2, 4) - .3, .5)                       # photo slides in
S(A.glitch(.5, .25), T(2, 16), .35)                           # "আমি" flickers
for tt0 in (T(2, 19), T(2, 23), T(2, 26)):
    S(page_flip(.5, .18), tt0 - .05, .45); S(click(900, .04, .3), tt0 + .05, .5)
for tt0, f in ((T(2, 30), 600), (T(2, 31), 700), (T(2, 35), 800), (T(2, 41), 900)):
    S(pluck(int(69 + (f - 600) / 100), 0.25, .6), tt0, .6)     # trait labels pop
S(heartbeat(.5), T(2, 47)); S(shimmer(2.0, .5), T(2, 47), .5)  # eight people glow inside
S(shimmer(2.0, .35), 24.7, .4)                                # faces surface
S(thud(.5), T(4, 4) + .2, .6)                                 # eyelids close
for i in range(8):
    S(tick(.3), T(4, 8) + i * .07, .6)                         # eight frames
S(env(loop(smp('tick'), 6.0), 6.0, .3, .5) if smp('tick') is not None else ticks(6.0, .25, .5, 1.0, .5), 34.0, .22)
for tt0 in (T(4, 15), T(4, 16)):
    S(click(1200, .04, .4), tt0, .5)
S(thud(.4), T(4, 18), .5)
S(impact(.8), T(4, 31), .55)                                  # truth hit: three generations
S(page_flip(.4, .4), T(4, 33), .35)
S(shimmer(1.4, .3)[::-1].copy(), T(4, 40) - .6, .4)           # name erased
S(counter(1.2, .3), T(5, 5) - .1, .4)                         # year counter
S(impact(1.0), cut, .7); S(sub_kick(.8), cut, .5)              # "আপনি": music dies
for tt0 in np.arange(58.7, T(6, 6), 0.95):
    S(blip(1000, .1, .25), tt0 + .02, .5)                      # ECG beeps
S(env(np.stack([blip(1000, 1.3, .25)] * 2, 1), 1.3, .01, .4), T(6, 6), .45)  # flatline
S(smp('soil', 1.4), T(6, 9), .55)                             # soil falls
S(thud(.7), T(6, 12), .6)
S(thud(.5), T(7, 3), .5); S(thud(.5), T(7, 9), .5)            # step blocks
amb('birds', 70.4, fz, .06, .8, .05, hpf=1200)                # evening tea stall
amb('traffic2', 70.4, fz, .05, .8, .05, lpf=1200)
S(smp('pour', 1.4), 70.7, .35)                               # tea poured
S(clink(.3), 72.0, .4)
S(dust(1.0, .45), fe, .7)                                     # name turns to dust after the freeze
S(smp('stamp', .6), T(8, 4), .6)                              # certificate stamp
S(smp('chisel', .9), T(8, 6), .5)                             # plaque
S(smp('pop', .5), T(8, 8), .45)                               # condolence post
S(smp('stamp', .6, idx=1) if smp('stamp', .6, idx=1) is not None else thud(.8), T(8, 13), .8)  # "তারিখ নাই"
amb('steps', T(8, 15), 87.0, .18, .3, 2.0)                    # someone walks away
amb('wind', 87.2, 101.8, .12, 1.5, 1.0)                       # graveyard wind
amb('traffic', 87.2, 101.8, .05, 1.5, 1.0, lpf=900)           # Dhaka far off
S(env(lp(hp(rng.standard_normal(int(4 * SR)), 2000), 7000) * .05, 4, .3, 1), T(9, 14), .6)  # hourglass sand
S(smp('dig', 1.2) if smp('dig', 1.2) is not None else smp('soil', 1.2), T(9, 30), .5)  # plaque removed
S(smp('soil', 1.2, idx=1), T(9, 41), .5)                      # new burial
S(page_flip(.5, .35), 101.9, .4)                              # lease document
S(smp('stamp', .6), T(10, 18), .9); S(thud(.6), T(10, 18), .5)  # "মেয়াদ শেষ"
for k in range(4):
    S(smp('pop', .4, idx=k % 2) if smp('pop', .4) is not None else A.ding(.2), T(11, 16 + k), .4)  # feed items
amb('hum', T(11, 23), 128.2, .14, 1.0, 1.0)                  # server hum
S(scroll(.8, .35), T(11, 23), .35)                            # posts rise
for k in range(10):
    S(click(1800 + k * 50, .03, .25), T(12, 8) + k * .45, .35)  # accounts flip to graves
S(impact(.7), T(12, 23), .55)                                 # digital graveyard
S(click(1300, .04, .4), T(14, 1), .5)                         # ≠
S(smp('drawer', .6) if smp('drawer', .6) is not None else thud(.4), T(14, 7), .3)
S(impact(.6), T(14, 11), .5); S(thud(.9), T(14, 11), .7)      # drawer slam: storage
S(page_flip(.3, .2), 135.5, .3)
S(counter(1.6, .3), T(15, 15), .35)
S(smp('swipe', 1.6) if smp('swipe', 1.6) is not None else scroll(1.6, .5), T(15, 34), .5)
S(page_flip(.3, .3), T(16, 5), .3)                            # photo in hands
S(env(ticks(4.6, .3, .5, .9, .07), 4.6, .1, .5), T(16, 12), .5)  # time runs short
for k in range(14):
    S(smp('chisel', .35) if smp('chisel', .35) is not None else click(3000, .03, .5), 158.4 + k * .18, .3)  # carving
S(sub_kick(.6), T(18, 2), .6)                                 # ইগো
S(smp('pour', 1.2, idx=1), T(18, 18) - .3, .3)
amb('traffic2', T(18, 23) - .3, T(18, 27), .25, .2, .4)       # jam horns
for k in range(5):
    S(smp('chisel', .3) if smp('chisel', .3) is not None else click(3000, .03, .5), T(18, 29) + k * .2, .25)
amb('river', 174.9, 197.5, .16, 1.0, 1.0)                     # dawn river
amb('birds', 174.9, 197.5, .07, 2.0, 1.0, hpf=1500)
for k in range(3):
    S(drop(.5), T(19, 23 + k) + .85, .5)                       # drops hit water
S(smp('pump', 2.0), T(19, 46), .3)                            # the well
S(page_flip(.5, .35), T(19, 50), .4)                          # the book
S(thud(.3), T(20, 4), .4); S(thud(.4), T(20, 9), .5)
S(crack(.6), T(21, 2), .6)                                    # নাম cracks
amb('wind', T(21, 11), T(21, 15), .25, .5, 1.0)               # blown away
S(shimmer(2.5, .6), T(21, 16), .5)                            # imprint stays
for k in range(3):
    S(clink(.12), T(22, 6) + k * .6, .3)                       # spoon on spice bowl (sepia)
S(clink(.2), T(22, 15), .4)                                   # match cut: mother's spoon
amb('birds', 216.3, 223.9, .09, .5, .5)                       # pond
S(shimmer(2.0, .5), T(22, 37), .4)
S(shimmer(2.0, .4), T(22, 45), .4); S(shimmer(1.5, .3), T(22, 52), .4)  # kindness passes
S(smp('chain', 1.5), 228.0, .35)
S(clink(.25), T(22, 59) + .2, .4)                             # name tag drops
amb('crickets', 233.7, 250.5, .07, 1.0, 1.5, hpf=1500)        # night again
S(dust(1.2, .4), T(24, 30), .6)
S(env(np.stack([A.drone(45, 3.0, .05)] * 2, 1), 3.0, .2, 2.5), 247.5, .6)  # lamp dims (electrical sag)
S(shimmer(2.5, .5), T(26, 14), .45)                           # eight inside me
amb('birds', s2, 267.9, .10, .4, 1.2, hpf=1300)               # dawn
amb('steps', s2 + .2, 267.4, .16, .3, 1.0)                    # walking

# ---------------------------------------------------------------- VOICE: freeze + silence inserted
v = load(VOICE)
pre_f = int(fz * SR)
pre_s = int((M['sil_at'] - M['freeze']) * SR)
v = np.concatenate([v[:pre_f], np.zeros((int(M['freeze'] * SR), 2)), v[pre_f:pre_s], np.zeros((int(M['sil'] * SR), 2)), v[pre_s:]])
vb = np.zeros_like(music.x); vb[:min(len(v), len(vb))] = v[:len(vb)]
vb = hp(vb, 75)

# ---------------------------------------------------------------- MIX
def rms_env(x, win=0.08):
    e = np.sqrt(np.maximum(uniform_filter1d((x ** 2).mean(1), int(win * SR)), 0))
    return e


# voice leveller: slow gain riding (±6 dB) toward a steady speech level, then a gentle de-ess
ve1 = rms_env(vb, 1.0)
spk = ve1 > 10 ** (-45 / 20)
tgt = np.median(ve1[spk])
gr = np.ones(len(vb)); gr[spk] = np.clip(tgt / ve1[spk], 10 ** (-6 / 20), 10 ** (6 / 20))
gr = uniform_filter1d(gr, int(0.4 * SR))
vb = vb * gr[:, None]
ess = bp(vb, 5000, 9000)
se = rms_env(ess, 0.01); base = rms_env(vb, 0.01)
red = np.clip(1 - np.maximum(0, se / (base + 1e-6) - 0.35) * 1.2, 0.5, 1)
vb = vb - ess * (1 - red)[:, None]
ve = rms_env(vb)
act = np.clip((20 * np.log10(ve + 1e-6) + 45) / 15, 0, 1)        # 0 = silence, 1 = speech
act = uniform_filter1d(act, int(0.25 * SR))
duck_m = 10 ** ((-9 * act) / 20)
duck_s = 10 ** ((-3 * act) / 20)
mus = A.reverb(music.x, 3.2, 0.35) * duck_m[:, None]
fx = A.reverb(sfx.x, 1.6, 0.15) * duck_s[:, None]
mix = vb * 1.0 + mus * 0.42 + fx * 0.45

# absolute silence: the freeze and the pause before the last line
for a, b in ((fz, fe), (M['sil_at'], M['sil_at'] + M['sil'])):
    i, j = int(a * SR), int(b * SR)
    f = int(0.03 * SR)
    mix[i - f:i] *= np.linspace(1, 0, f)[:, None]
    mix[i:j] = 0
    if a == fz:
        pass  # the dust/music re-entry is already scheduled after fe
# fade to black and end card
n = int(TOTAL * SR)
mix = mix[:n]
mix[-int(.5 * SR):] *= np.linspace(1, 0, int(.5 * SR))[:, None]
sf.write(OUT, mix.astype(np.float32), SR, subtype='FLOAT')
sf.write(str(Path(OUT).with_suffix('.bed.wav')), (mix - vb[:n]).astype(np.float32), SR, subtype='FLOAT')
json.dump(USED, open(Path(OUT).with_suffix('.sfx.json'), 'w'), ensure_ascii=False, indent=1)
print('wrote', OUT, len(mix) / SR, 's; samples used:', sorted(USED))
