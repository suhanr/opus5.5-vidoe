"""Muse AI tutorial: code-made score + Freesound CC0 SFX + voice, ducked mix.
Every SFX sits on an on-screen event; cue times come from the word clock (render/words.js data).
Usage: python mix.py <voice_tight.wav> <sfx_dir> <out.wav>
"""
import json, subprocess, sys
from pathlib import Path
import numpy as np
import soundfile as sf
from scipy.ndimage import uniform_filter1d

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'engine'))
import audio as A
from audio import SR, tt, lp, hp, bp, pad_note, pluck, sub_kick, click, thud, tick, page_flip, shimmer, counter, typing

EP = Path(__file__).resolve().parent
src = (EP / 'render' / 'words.js').read_text()
WF = json.loads(src[src.index('{'):src.rindex('}') + 1])
M = WF['meta']; WD = WF['words']
T = lambda i: WD[i]['s']
TOTAL = M['total']
rng = np.random.default_rng(7)
VOICE, SFXD, OUT = sys.argv[1], Path(sys.argv[2]), sys.argv[3]
META = json.load(open(SFXD / 'meta.json'))
USED = {}


def load(path):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(path), '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True)
    return np.frombuffer(r.stdout, dtype=np.float32).reshape(-1, 2).astype(np.float64)


CACHE = {}


def smp(cat, idx=0, dur=None, skip=0.0, fade=0.04):
    c = META[cat][idx]
    if (cat, idx) not in CACHE:
        x = load(c['file'])
        e = np.abs(x).max(1)
        on = np.argmax(e > e.max() * 0.1)
        CACHE[(cat, idx)] = x[max(0, on - int(.004 * SR)):]
    x = CACHE[(cat, idx)][int(skip * SR):]
    if dur:
        x = x[:int(dur * SR)].copy()
    f = min(int(fade * SR), len(x) // 2)
    x[-f:] *= np.linspace(1, 0, f)[:, None]
    USED[f'{cat}_{idx}'] = c
    return x / (np.abs(x).max() + 1e-9)


class Bus:
    def __init__(s): s.x = np.zeros((int((TOTAL + 2) * SR), 2))

    def add(s, sig, t, g=1.0, pan=0.0):
        if sig is None: return
        if sig.ndim == 1:
            l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
            sig = np.stack([sig * l * 1.414, sig * r * 1.414], 1)
        i = int(t * SR)
        if i < 0: sig, i = sig[-i:], 0
        n = min(len(sig), len(s.x) - i)
        if n > 0: s.x[i:i + n] += sig[:n] * g


music = Bus(); drums = Bus(); sfx = Bus()

# ---------------------------------------------------------------- instruments
def mf(m): return 440 * 2 ** ((m - 69) / 12)


def marimba(m, v=0.3, d=0.9):
    t = tt(d); f = mf(m)
    x = (np.sin(2 * np.pi * f * t) * np.exp(-t * 5) + .35 * np.sin(2 * np.pi * f * 3.93 * t) * np.exp(-t * 22)
         + .12 * np.sin(2 * np.pi * f * 9.2 * t) * np.exp(-t * 60))
    return v * x * np.minimum(1, t / .002)


def bass(m, d=0.5, v=0.32):
    t = tt(d); f = mf(m)
    x = np.sin(2 * np.pi * f * t) + .25 * np.sin(4 * np.pi * f * t)
    return v * lp(x, 900) * np.minimum(1, t / .004) * np.minimum(1, (d - t) / .05) * np.exp(-t * 1.5)


def kick(v=0.9):
    t = tt(0.32); f = 50 + 110 * np.exp(-t * 32)
    return v * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9)


def hat(v=0.12, d=0.05):
    n = int(d * SR); t = np.arange(n) / SR
    return v * hp(rng.standard_normal(n), 7000) * np.exp(-t * 70)


def shaker(v=0.06):
    n = int(.09 * SR); t = np.arange(n) / SR
    return v * bp(rng.standard_normal(n), 5000, 11000) * np.sin(np.pi * t / .09) ** 2


def clap(v=0.3):
    n = int(.22 * SR); t = np.arange(n) / SR
    e = np.exp(-t * 28) + .6 * np.exp(-((t - .012) * 400) ** 2) + .5 * np.exp(-((t - .024) * 400) ** 2)
    return v * bp(rng.standard_normal(n), 900, 5000) * e


def chordpad(t0, notes, dur, amp=.022, cut=1800, att=.4, rel=1.0):
    for m in notes:
        music.add(pad_note(m, dur, att, rel, cut, amp), t0)


# D major: I V vi IV  (D A Bm G), one chord a bar at 100 bpm
BEAT = 60 / 100; BAR = 4 * BEAT
PROG = [(50, [62, 66, 69]), (45, [61, 64, 69]), (47, [62, 66, 71]), (43, [62, 67, 71])]
PROG_DARK = [(47, [62, 66, 71]), (43, [59, 62, 67]), (45, [57, 61, 64]), (42, [57, 61, 66])]
ARP = [0, 1, 2, 1, 2, 1, 0, 2]


def groove(t0, t1, level='A', prog=PROG, mel=True):
    """level A: marimba + bass + soft kick + shaker ; B adds clap + hats + pad"""
    k = 0; t = t0
    while t < t1 - 1e-6:
        root, ch = prog[k % 4]
        for e in range(8):
            te = t + e * BEAT / 2
            if te >= t1: break
            if mel:
                n = ch[ARP[e]] + (12 if level == 'B' and e in (3, 7) else 0)
                music.add(marimba(n, .2 if e % 2 else .26), te, 1, .3 * np.sin(e))
            if e % 2 == 0:
                beat = e // 2
                if beat in (0, 2): drums.add(kick(.75 if level == 'B' else .55), te)
                if level == 'B' and beat in (1, 3): drums.add(clap(.26), te)
                if beat in (0, 2, 3): music.add(bass(root, BEAT * .9), te)
            drums.add(shaker(.05 if level == 'A' else .07), te + BEAT / 4)
            if level == 'B': drums.add(hat(.07), te + BEAT / 4)
        if level == 'B': chordpad(t, [x - 12 for x in ch] + ch, min(BAR, t1 - t) + .3, .012, 2600, .15, .4)
        t += BAR; k += 1


# ---------------------------------------------------------------- SCORE (follows the acts)
music.add(marimba(74, .25), 0.25); music.add(marimba(78, .22), 0.55)          # pickup under the title
groove(T(2), 11.15, 'A')                                                         # hook: light and catchy
groove(11.2, T(46) - .05, 'A', PROG_DARK, mel=False)                            # Claude is expensive: minor, no melody
music.add(marimba(59, .25, 1.4), 11.2)
groove(T(49), T(126) - .1, 'B')                                                  # free alternative + steps 1-3: full
music.add(A.drone(35, T(146) - T(126) + .3, .07)[:, None].repeat(2, 1), T(126))   # stuck at DOB: drone, ticks
chordpad(T(126), [59, 62, 66], T(146) - T(126), .016, 900, 1.0, .2)
for k2, te in enumerate(np.arange(T(126) + .2, T(146) - .2, BEAT)):
    drums.add(tick(.25 + .1 * (k2 % 2)), te)
groove(T(148), T(171) - .1, 'A')                                                 # back on track: settings
chordpad(T(171), [50, 57, 62], T(175) - T(171) + .1, .02, 1200, .2, .1)        # "জরুরি": pad only
# VPN off: near silence 55.5 - 56.6, then a low pad that waits
chordpad(56.6, [47, 54, 59], 58.2 - 56.6, .012, 700, .8, .4)
groove(T(182), 62.0, 'A', mel=False)                                             # contact info: rebuild
groove(62.0, T(216) - .02, 'A')
music.add(marimba(74, .3), T(216)); music.add(marimba(78, .3), T(216) + .1); music.add(marimba(81, .35, 1.6), T(216) + .2)
groove(T(216), 79.85, 'B')                                                       # Active + tokens: full
# 79.85 - 81.3: sudden silence before the last line; sting after "কী!"
sting = T(255) + .25
for k2, m in enumerate([74, 78, 81, 86]):
    music.add(marimba(m, .3, 1.2), sting + k2 * .07)
drums.add(kick(.7), sting + .21)
chordpad(sting + .2, [50, 62, 66, 69, 74], TOTAL - sting, .02, 2200, .05, 2.5)

# ---------------------------------------------------------------- SFX (each one has a picture)
S = sfx.add
S(smp('pop', 1, .5), T(2) - .02, .7)                         # Muse mark pops
for k2, te in enumerate([T(10), T(10) + .12, T(11), T(12)]):  # tutorial cards land
    S(smp('card', 1, .5), te + .22, .45, (-.4, .4, -.2, .2)[k2])
S(smp('slide', 2, .6), T(13), .4)                            # our card slides to front
S(smp('pop', 2, .5), T(20), .5)                              # "সহজ ভাষায়" chip
S(smp('wallet', 0, 1.0), T(30) + .05, .6)                    # wallet opens
S(smp('flutter', 0, 1.4), T(30) + .35, .3)                   # moth flutters out
S(smp('lock', 2, .5), T(35) + .1, .55)                       # Claude door: padlock
S(smp('ding', 1, 1.2), T(38) + .05, .45)                     # price tag swings in
S(smp('slide', 1, .9), T(41), .4)                            # bills fly off
S(smp('stamp', 0, .8), T(46), .9); S(thud(.5), T(46), .5)    # "সম্ভব না" stamp
S(smp('card', 1, .5), T(49), .5)                             # Muse card flips
for k2, te in enumerate([T(59), T(61), T(62)]):              # three tiles pop
    S(smp('pop', 1, .4), te, .45); S(marimba(74 + 2 * k2, .12, .5), te, .5)
S(shimmer(1.2, .3), T(65), .35)                              # grid fills
S(smp('mouse', 0, .4), T(78) - .05, .5)                      # dropdown: USA
S(smp('button', 1, .3), T(80), .8)                           # shield pressed
S(smp('chime', 0, 1.0), T(80) + .5, .45)                     # connected
S(smp('typing', 2, 1.1, skip=.5), T(94) - .2, .45)           # muse.ai typed
S(smp('kbd_enter', 1, .3), T(94) + .9, .6)                   # enter
S(smp('typing', 2, 1.4, skip=3.0), T(102), .35)              # email typed
S(smp('pop', 2, .4), T(106), .4); S(smp('notif', 1, .6), T(107) + .3, .25)   # check chip
S(A.click(500, .08, .5), T(114) + .3, .5)                    # cross chip (dull buzz-tap)
S(smp('pop', 2, .4), T(123), .4)                             # old mail ok
S(smp('shutter', 0, 1.4), T(141) - .35, .55)                 # red wall comes down
S(smp('lock', 2, .5), T(141) + .5, .6)
S(smp('slide', 2, .6), T(145), .45)                          # document pushed aside
S(smp('stamp', 0, .8), T(146), 1.0); S(A.sub_kick(.5), T(146), .5)   # SKIP stamp
S(smp('gear', 0, 1.0), T(151), .35)                          # gear lights up
S(smp('mouse', 0, .4), T(155), .6)                           # click
S(smp('pencil', 1, .8), T(162) - .1, .35)                    # red frame drawn round Accounts Centre
S(smp('mouse', 0, .4), T(164), .55)
S(smp('notif', 1, .8), T(171), .35)                          # "জরুরি" alert
S(smp('switchoff', 0, .4), T(175), 1.0); S(thud(.6), T(175), .5)   # VPN OFF: the one heavy switch
S(smp('pencil', 1, .8), T(190) - .2, .35)                    # arrow to Contact info
S(smp('mouse', 0, .4), T(191), .55)
S(smp('mouse', 0, .4), T(183), .5)                           # login click
S(smp('typing', 2, 1.2, skip=5.0), T(194), .35)              # number typed
S(smp('mouse', 0, .4), T(197), .5)                           # add click
S(smp('vibrate', 1, 1.2), T(201), .5)                        # SMS arrives
for k2 in range(6):                                           # six OTP boxes
    S(smp('kbd_enter', 1, .2), T(203) + .1 + k2 * .1, .4)
S(smp('chime', 0, .8), T(205), .4)                           # verified
S(smp('mouse', 0, .4), T(210), .55)                          # refresh
S(smp('popper', 0, .6), T(216), .8); S(smp('chime', 0, 1.0), T(216) + .05, .35)   # ACTIVE: confetti
S(smp('counter', 2, 1.6), T(224) - .3, .35)                  # billion counter
S(smp('pin', 1, .5), T(228), .7)                             # pinned comment
S(smp('pop', 2, .5), T(237) - .05, .55)                      # coupon pops in
S(smp('mouse', 0, .4), T(239), .55)                          # redeem click
S(smp('coin', 2, 1.0), T(247), .4)                           # tokens to share
S(smp('coin', 1, .8), T(252) + .3, .35)                      # coins drop between mascots
S(smp('pop', 1, .4), T(56), .4)                              # Muse card in phase B
S(smp('pop', 1, .4), M['card'][0] + .6, .45)                 # end card button

# ---------------------------------------------------------------- VOICE + MIX
v = load(VOICE)
vb = np.zeros_like(music.x); vb[:min(len(v), len(vb))] = v[:len(vb)]
vb = hp(vb, 75)


def rms_env(x, win=0.08):
    return np.sqrt(np.maximum(uniform_filter1d((x ** 2).mean(1), int(win * SR)), 0))


ve1 = rms_env(vb, 1.0); spk = ve1 > 10 ** (-45 / 20); tgt = np.median(ve1[spk])
gr = np.ones(len(vb)); gr[spk] = np.clip(tgt / ve1[spk], 10 ** (-6 / 20), 10 ** (6 / 20))
vb = vb * uniform_filter1d(gr, int(0.4 * SR))[:, None]
ess = bp(vb, 5000, 9000); se = rms_env(ess, .01); base = rms_env(vb, .01)
red = np.clip(1 - np.maximum(0, se / (base + 1e-6) - .35) * 1.2, .5, 1)
vb = vb - ess * (1 - red)[:, None]
act = np.clip((20 * np.log10(rms_env(vb) + 1e-6) + 45) / 15, 0, 1)
act = uniform_filter1d(act, int(.25 * SR))
duck_m = 10 ** ((-9 * act) / 20); duck_s = 10 ** ((-2 * act) / 20)
bed = (A.reverb(music.x, 1.6, .22) + drums.x * .9) * duck_m[:, None]
fx = A.reverb(sfx.x, 0.9, .1) * duck_s[:, None]
MUS_G, FX_G = 0.55, 0.5


def gate(spans):
    g = np.ones(len(vb)); f = int(.04 * SR)
    for a, b in spans:
        i, j = int(a * SR), int(b * SR)
        g[i - f:i] = np.minimum(g[i - f:i], np.linspace(1, 0, f)); g[i:j] = 0
        g[j:j + f] = np.minimum(g[j:j + f], np.linspace(0, 1, f))
    return g[:, None]


# VPN-off: the score drops out (the switch still rings); before the last line: everything but voice stops
mix = vb + bed * MUS_G * gate([(T(175) + .02, 56.6), (79.85, T(252) + .25)]) + fx * FX_G * gate([(79.85, T(252) - .02)])
n = int(TOTAL * SR); mix = mix[:n]
mix[-int(.6 * SR):] *= np.linspace(1, 0, int(.6 * SR))[:, None]
sf.write(OUT, mix.astype(np.float32), SR, subtype='FLOAT')
sf.write(str(Path(OUT).with_suffix('.bed.wav')), (mix - vb[:n]).astype(np.float32), SR, subtype='FLOAT')
json.dump(USED, open(Path(OUT).with_suffix('.sfx.json'), 'w'), ensure_ascii=False, indent=1)
print('wrote', OUT, round(len(mix) / SR, 2), 's; samples:', len(USED))
