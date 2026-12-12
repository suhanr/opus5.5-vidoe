"""NAZA: original grave score (code-made, D minor), sparse SFX, the father's real voice at the end, final mix.
Usage: python audio.py   -> out/score.wav, out/sfx.wav, out/mix.wav (unmastered), out/master.wav (-14 LUFS)
"""
import sys, json
from pathlib import Path
import numpy as np
import soundfile as sf
import pyloudnorm as pl
from scipy.signal import resample_poly
from scipy.ndimage import uniform_filter1d
HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[1] / 'engine'))
import audio as A
from audio import SR, tt, lp, hp, bp, pad_note, piano, midi, drone, heartbeat, thud, whoosh, glitch, tick, reverb

OFF = __import__('json').load(open(Path(__file__).resolve().parent / 'words_final.json'))['off']
VO_END = 573.95 + OFF
SRC0, ORIG_T = 4382.3, 574.3 + OFF
SRC_END = 4446.2
ORIG_END = SRC_END - SRC0 + ORIG_T
CARD = ORIG_END + 1.8
END = CARD + 8
HS0, HS1 = json.load(open(Path(__file__).resolve().parent / 'words_final.json'))['hook_src']
rng = np.random.default_rng(11)
N = int((END + 2) * SR)


def bus(): return np.zeros((N, 2))


def add(b, sig, t, g=1.0, pan=0.0):
    if sig.ndim == 1:
        l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
        sig = np.stack([sig * l * 1.414, sig * r * 1.414], 1)
    i = int(round(t * SR))
    if i < 0: sig, i = sig[-i:], 0
    n = min(len(sig), len(b) - i)
    if n > 0: b[i:i + n] += sig[:n] * g


# ── word clock (for cue times) ──
W = json.load(open(HERE / 'words_final.json'))['words']
import unicodedata
nz = lambda w: unicodedata.normalize('NFD', w).replace('়', '')
def T(p, w, n=0):
    c = 0; w = nz(w)
    for x in W:
        if x['p'] == p and w in nz(x['w']):
            if c == n: return x['s']
            c += 1
    raise KeyError((p, w, n))
P = [min(x['s'] for x in W if x['p'] == k) for k in range(22)]

# ── intensity map (0..1) and section colours ──
KEYS = [  # (time, level) piecewise linear
    (0, .42), (23.4, .5), (23.7, .75), (33.0, .5), (96.0, .5), (96.6, .06), (98.3, .06), (98.5, .42),
    (122, .45), (137.9, .62), (150, .6), (225, .55), (241.9, .6), (271.5, .78), (273.0, .78), (273.5, 0), (278.8, 0),
    (279.0, .2), (292.3, .22), (292.5, 0), (295.6, 0), (295.9, .3), (317.3, .3), (317.8, .03), (320.4, .03),
    (320.6, .55), (346, .6), (390, .7), (410.6, .7), (411.2, .03), (413.4, .03), (413.6, .42), (436.9, .38),
    (468, .3), (483, .25), (486.3, .02), (488.3, .02), (488.5, .5), (526, .5), (553.6, .55), (554.2, .04),
    (555.8, .04), (556.0, .4), (570, .3), (573.9, .0), (END, 0)]
KEYS = [(0, .1), (OFF - 1.0, .14), (OFF - .3, 0), (OFF - .05, 0)] + [(a + OFF, b) for a, b in KEYS]
def level(t):
    xs, ys = zip(*KEYS); return np.interp(t, xs, ys)
PULSE = [(a + OFF, b + OFF) for a, b in [(137.9, 225.5), (320.6, 346.3), (488.5, 526.4)]]     # low machine pulse
HEART = [(a + OFF, b + OFF) for a, b in [(0, 23.7), (241.9, 273.0), (526.4, 553.6)]]          # heartbeat
RUMBLE = [(346.3 + OFF, 413.6 + OFF)]                                     # destruction rumble
in_any = lambda t, R: any(a <= t < b for a, b in R)

# D minor material
ROOT = 38  # D2
CH = [[50, 53, 57], [46, 50, 53], [48, 52, 55], [45, 48, 52]]  # Dm, Bb, C, Am (low voicings)
MOT = [69, 65, 64, 62, 64, 65, 62, 57]                        # A F E D E F D A


# ── investigative score v2: driving 3-3-2 ostinato, ticking clock, kick/taiko, piano hook, braams ──
BPM = 88; BT = 60 / BPM; BAR = 4 * BT
PROG = [  # (bass root, pad chord, piano hook notes on beats 0, 1.5, 3, 4.5, 6)
    (38, [50, 53, 57], [69, 65, 64, 62, 64]),
    (34, [46, 50, 53], [65, 62, 70, 69, 65]),
    (31, [43, 46, 50], [67, 62, 65, 64, 62]),
    (33, [45, 49, 52], [64, 61, 64, 57, 61]),
]
SCN = json.load(open(HERE / 'out/scene_times.json'))
BLACKS = [a for a, tr in SCN if tr == 'black']


def saw(m, dur, cutoff, att=.004, dec=6.0, amp=.12):
    f, t = midi(m), tt(dur)
    y = np.zeros_like(t)
    for det in (-6, 6):
        ff = f * 2 ** (det / 1200)
        for n in range(1, 16):
            if ff * n > 12000: break
            y += np.sin(2 * np.pi * ff * n * t + n) / n
    env = np.minimum(1, t / att) * np.exp(-t * dec) * np.minimum(1, (dur - t) / .02)
    return lp(y * env, cutoff) * amp


def hat(a=.3, d=.035):
    t = tt(d)
    return hp(rng.standard_normal(len(t)), 6500) * np.exp(-t * 140) * a


def taiko(a=.8):
    t = tt(.9)
    f = 62 * np.exp(-t * 6) + 48
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 5.5)
    skin = lp(rng.standard_normal(len(t)), 900) * np.exp(-t * 30) * .5
    return (body + skin) * a


def braam(root=26, d=4.5, a=.5):
    t = tt(d)
    y = sum(saw(m, d, 700, att=.25, dec=.55, amp=1) for m in (root, root + 12, root + 19))
    y += np.sin(2 * np.pi * midi(root) * t) * np.exp(-t * .8) * .8
    return y * a


def score():
    m = bus()                    # follows the intensity curve
    hits = bus()                 # braams / heavy-beat piano (own envelope)
    tl = np.arange(N) / SR
    lev = level(tl)
    # 1) drone bed
    for t0 in np.arange(-2, END, 16.0):
        d = 20.0
        x = drone(ROOT, d, .09) + drone(ROOT + 7, d, .05) + .6 * drone(ROOT - 12, d, .06)
        env = np.minimum(1, tt(d) / 3) * np.minimum(1, (d - tt(d)) / 3)
        add(m, x * env, t0, .9)
    # 2) bar grid: hook (0..OFF) on its own grid, the report from OFF
    def bars(a, b):
        t = a
        while t < b - .01:
            yield t; t += BAR
    hook_bars = list(bars(0.0, OFF - .5))
    rep_bars = list(bars(OFF, VO_END))
    for gi, (grid, start) in enumerate([(hook_bars, 0.0), (rep_bars, OFF)]):
        for bi, tb in enumerate(grid):
            root, chord, hook = PROG[(bi // 2) % 4]
            L = float(level(tb + BAR / 2))
            if L < .03: continue
            # pads every 2 bars
            if bi % 2 == 0:
                cut = 700 if in_any(tb, RUMBLE) else 1300
                for k, nn in enumerate(chord):
                    add(m, pad_note(nn, 2 * BAR + 2.5, att=1.2, rel=2.5, cutoff=cut, amp=.04), tb, 1, pan=(k - 1) * .4)
            # ostinato 3-3-2 in eighths (root / octave), brighter with intensity
            if L >= .28:
                cut = 500 + 2200 * L
                for e in range(8):
                    te = tb + e * BT / 2
                    acc = e in (0, 3, 6)
                    nn = root + 12 + (12 if e in (2, 5) else 0)
                    add(m, saw(nn, .26, cut, dec=9 if acc else 13, amp=.14 if acc else .09), te, 1, pan=-.15)
                    add(m, saw(nn - 12, .3, 400, dec=7, amp=.10 if acc else .05), te, 1)
            # ticking clock: 16ths, accented on beats
            if L >= .2:
                for s16 in range(16):
                    add(m, hat(.22 if s16 % 4 == 0 else .09), tb + s16 * BT / 4, 1, pan=.25)
            # kick on 1 and 3; taiko on 3 when high; full four when very high
            if L >= .42:
                beats = (0, 1, 2, 3) if L >= .66 else (0, 2)
                for bt in beats:
                    add(m, lp(A.sub_kick(.9), 200), tb + bt * BT, 1)
                if L >= .55:
                    add(m, taiko(.55), tb + 2 * BT, 1)
                    if bi % 4 == 3:
                        for r in range(4): add(m, taiko(.35 + .08 * r), tb + 3 * BT + r * BT / 4, 1)
            # piano hook over two bars (first bar of each chord)
            if L >= .38 and bi % 2 == 0 and gi == 1:
                for nn, bt in zip(hook, (0, 1.5, 3, 4.5, 6)):
                    add(m, piano(nn, vel=.3 + .25 * L, dur=3.5), tb + bt * BT, .6, pan=.2)
    # 3) machine pulse and heartbeat (kept from v1, quieter)
    for a, b in HEART:
        for t0 in np.arange(a + .3, b - .5, 1.25):
            add(m, heartbeat(.6), t0, .35)
    # 4) rumble under destruction
    for a, b in RUMBLE:
        d = b - a
        x = lp(rng.standard_normal(int(d * SR)), 90) * .25
        env = np.minimum(1, tt(d) / 4) * np.minimum(1, (d - tt(d)) / 2)
        add(m, x * env, a, 1)
    m *= (np.clip(lev, 0, 1) ** .8 * 1.25)[:, None]
    # 5) braams on every hard (black) cut and at the title
    for tb in BLACKS:
        if tb < VO_END - 2:
            add(hits, braam(26, 4.5, .35), tb - .03, 1)
    add(hits, braam(26, 6, .5), T(0, 'NAZA') - .05, 1)
    # heavy-beat low piano notes in the silences
    for tb in [x + OFF for x in [96.55, 276.6, 317.75, 411.15, 486.35, 553.9]]:
        add(hits, piano(38, vel=.5, dur=7) + piano(50, vel=.3, dur=7), tb, .8)
    # piano threnody into the ending and the end-card chord
    for k, (nn, dt) in enumerate([(62, 0), (65, 2.6), (69, 5.2), (67, 8.6), (65, 11.2), (64, 13.8), (62, 16.4)]):
        add(hits, piano(nn, vel=.38, dur=6), 556.4 + OFF + dt, .8)
    for nn in [50, 57, 62, 65]:
        add(hits, piano(nn, vel=.33, dur=8), CARD + .2, .7)
    m += hits
    m = reverb(m, rt=2.6, wet=.22)[:N]
    # silence while the father's voice plays and through the black; card music returns
    i0 = int(VO_END * SR)
    f = np.ones(N); f[i0:] = 0; f[int((VO_END - .8) * SR):i0] = np.linspace(1, 0, i0 - int((VO_END - .8) * SR))
    f[int(CARD * SR):] = 1
    return m * f[:, None]


def sfx():
    s = bus()
    def stamp(t): add(s, thud(.7), t - .02, .9); add(s, lp(A.impact(.4), 2000), t - .02, .35)
    for t in [T(0, 'রাষ্ট্রদ্রোহের'), T(1, 'পূর্বনির্ধারিত'), T(3, '১', 3) + .05, T(12, 'অনুমোদিত'), T(12, '‘ভিডিও'),
              T(13, '‘রেকর্ড’'), T(15, '‘সন্ত্রাসী’'), T(19, '(peace')]:
        stamp(t)
    # NAZA title hit
    add(s, A.impact(.8), T(0, 'NAZA') + .25, .8)
    # paper cuts sliding in
    for t in [T(0, 'অস্কারজয়ী'), T(0, 'ব্রিটিশ'), T(19, 'আন্তর্জাতিক'), T(19, 'ব্যক্তিগত')]:
        add(s, A.page_flip(.35), t, .7)
    # 7 October counters
    add(s, A.counter(1.1, .14), T(5, '১,২০০'), .6); add(s, A.counter(.9, .14), T(5, '৯০০'), .6)
    # phone: message ding, alert, then the line goes dead into black
    add(s, A.ding(.3), T(10, '“মা'), .7)
    for k in range(6): add(s, bp(np.sin(2 * np.pi * 1760 * tt(.09)) * np.exp(-tt(.09) * 30), 800, 4000) * .25, T(10, 'অ্যালার্ট') + k * .25, .8)
    # listening: muffled room tone with faint TV murmur
    a, b = T(11, 'অনেক'), T(11, 'তবুও') - .05
    d = b - a; x = bp(rng.standard_normal(int(d * SR)), 250, 1400) * .05
    mod = 1 + .5 * np.sin(2 * np.pi * 3.1 * tt(d)) * np.sin(2 * np.pi * .7 * tt(d))
    env = np.minimum(1, tt(d) / 1.5) * np.minimum(1, (d - tt(d)) / .05)
    add(s, x * mod * env, a, 1)
    add(s, thud(.8), T(11, 'বোমা') - .02, 1.0)            # "তবুও বোমা ফেলা হতো।"
    # burning-house timer: clock ticks for ~2.2 s
    for k in range(9): add(s, tick(.25), T(13, 'আট') + k * .25, .5)
    # crosshairs locking (drone / sniper)
    for t in [T(15, 'ড্রোন'), T(16, 'স্নাইপার')]:
        add(s, A.click(1800, .03, .35), t, .6); add(s, A.click(2400, .03, .3), t + .12, .5)
    # ── v2 extra SFX ──
    # every cut: a soft whoosh peaking on the cut; hard (black) cuts: reverse riser into a low hit
    for a, tr in SCN:
        if a < 1 or a > VO_END - 1: continue
        if tr == 'black':
            add(s, A.riser(1.1, .55), a - 1.1, .8)
            add(s, A.impact(.7), a - .02, .8)
        else:
            add(s, whoosh(.6, 250, 3000), a - .4, .55, pan=rng.uniform(-.3, .3))
    # phone: typing, vibration on send (hook and P10)
    for p in (10,):
        tm = T(p, '“মা')
        add(s, A.typing(1.3, .35), tm - 1.5, .7)
        add(s, A.vibrate(.5, .5), tm + .05, .7)
        add(s, lp(A.glitch(.3, .5), 7000), T(p, 'অ্যালার্ট') - .05, .4)
    add(s, lp(A.glitch(.45, .6), 7000), T(10, 'হ্যাক'), .45)
    return s


def guardian_audio():
    """the father's own voice: full level after the VO; low under the VO from the moment the father appears"""
    src = HERE / 'src/guardian_audio.mp3'
    import subprocess
    pre = 15.0  # seconds of the Guardian audio under the VO before it ends
    s0 = SRC0 - (ORIG_T - (VO_END - pre))
    raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-ss', str(s0), '-t', str(ORIG_END - (VO_END - pre) + .3 + (ORIG_T - VO_END)), '-i', str(src),
                          '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    g = np.frombuffer(raw, np.float32).reshape(-1, 2).astype(np.float64)
    t0 = VO_END - pre
    tl = t0 + np.arange(len(g)) / SR
    gain = np.where(tl < VO_END - .3, 10 ** (-22 / 20), 1.0)
    ramp = (tl >= VO_END - .3) & (tl < ORIG_T)
    gain[ramp] = np.linspace(10 ** (-22 / 20), 1, ramp.sum())
    gain *= np.clip((ORIG_END - tl) / .35, 0, 1)                 # fade out into the black
    gain *= np.clip((tl - t0) / 2.0, 0, 1)
    out = bus(); add(out, g * gain[:, None], t0, 1.0)
    # cold open: the same father, his own voice, at the very start
    raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-ss', str(HS0), '-t', str(HS1 - HS0), '-i', str(src),
                          '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    h = np.frombuffer(raw, np.float32).reshape(-1, 2).astype(np.float64)
    th = np.arange(len(h)) / SR
    h *= (np.clip(th / .15, 0, 1) * np.clip((HS1 - HS0 - th) / .35, 0, 1))[:, None]
    add(out, h, 0.0, 1.0)
    return out


def vo():
    x, sr = sf.read(HERE / 'src/vo_hook.wav')
    if x.ndim > 1: x = x.mean(1)
    x = resample_poly(x, SR // 1000, sr // 1000) if sr != SR else x
    b = bus(); add(b, np.stack([x, x], 1), 0, 1); return b


def duck(music, voice, depth_db=-9):
    e = uniform_filter1d(np.abs(voice[:, 0]), int(.25 * SR))
    on = np.clip(e / (np.percentile(e[e > 1e-4], 40) + 1e-9), 0, 1)
    on = uniform_filter1d(on, int(.4 * SR))
    g = 10 ** (depth_db * on / 20)
    return music * g[:, None]


if __name__ == '__main__':
    out = HERE / 'out'; out.mkdir(exist_ok=True)
    meter = pl.Meter(SR)
    v = vo(); m = score(); s = sfx(); g = guardian_audio()
    lv = meter.integrated_loudness(v[:int(VO_END * SR)])
    def setl(x, target):
        L = meter.integrated_loudness(x[np.abs(x).sum(1) > 0] if (np.abs(x).sum(1) > 0).any() else x)
        return x * 10 ** ((target - L) / 20)
    m = setl(m, lv - 9)          # music clearly present under the voice
    m = duck(m, v, -4)
    s = setl(s, lv - 7)
    # the father's voice sits at voice level
    seg = g[int(ORIG_T * SR):int(ORIG_END * SR)]
    gl = meter.integrated_loudness(seg)
    g = g * 10 ** ((lv - 1 - gl) / 20)
    mix = v + m + s + g
    mix = mix[:int(END * SR)]
    sf.write(out / 'score.wav', m[:int(END * SR)].astype(np.float32), SR)
    sf.write(out / 'mix.wav', mix.astype(np.float32), SR)
    # master: -14 LUFS integrated, true-peak safety via a soft limiter
    L = meter.integrated_loudness(mix); mm = mix * 10 ** ((-14 - L) / 20)
    pk = np.abs(mm).max()
    if pk > .78:
        mm = np.tanh(mm / .78) * .78
    # true-peak limiter (4x oversampled look-ahead gain envelope), ceiling -2 dBTP so AAC stays under 0
    up = np.abs(resample_poly(mm, 4, 1, axis=0)).max(1).reshape(-1, 4).max(1)[:len(mm)]
    ceil = 10 ** (-2 / 20)
    need = np.minimum(1, ceil / np.maximum(up, 1e-9))
    from scipy.ndimage import minimum_filter1d
    need = minimum_filter1d(need, int(.006 * SR))
    gr = uniform_filter1d(need, int(.004 * SR)); gr = np.minimum(gr, need)
    mm = mm * gr[:, None]
    print('voice', round(lv, 1), 'mix', round(L, 1), '-> master', round(meter.integrated_loudness(mm), 2), 'peak', round(float(np.abs(mm).max()), 3), 'guardian seg', round(gl, 1))
    sf.write(out / 'master.wav', mm.astype(np.float32), SR)
