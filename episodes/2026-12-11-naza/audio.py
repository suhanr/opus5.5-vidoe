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
END = 597.4 + OFF
VO_END = 573.95 + OFF
SRC0, ORIG_T, ORIG_END = 4382.3, 574.3 + OFF, 587.6 + OFF
CARD = 589.4 + OFF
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
HB = T(-1, 'বোমা')   # hook: the bomb line

# ── intensity map (0..1) and section colours ──
KEYS = [  # (time, level) piecewise linear
    (0, .42), (23.4, .5), (23.7, .75), (33.0, .5), (96.0, .5), (96.6, .06), (98.3, .06), (98.5, .42),
    (122, .45), (137.9, .62), (150, .6), (225, .55), (241.9, .6), (271.5, .78), (273.0, .78), (273.5, 0), (278.8, 0),
    (279.0, .2), (292.3, .22), (292.5, 0), (295.6, 0), (295.9, .3), (317.3, .3), (317.8, .03), (320.4, .03),
    (320.6, .55), (346, .6), (390, .7), (410.6, .7), (411.2, .03), (413.4, .03), (413.6, .42), (436.9, .38),
    (468, .3), (483, .25), (486.3, .02), (488.3, .02), (488.5, .5), (526, .5), (553.6, .55), (554.2, .04),
    (555.8, .04), (556.0, .4), (570, .3), (573.9, .0), (END, 0)]
KEYS = [(0, .3), (HB - .1, .45), (HB + .3, 0), (OFF - .05, 0)] + [(a + OFF, b) for a, b in KEYS]
def level(t):
    xs, ys = zip(*KEYS); return np.interp(t, xs, ys)
PULSE = [(a + OFF, b + OFF) for a, b in [(137.9, 225.5), (320.6, 346.3), (488.5, 526.4)]]     # low machine pulse
HEART = [(0, HB)] + [(a + OFF, b + OFF) for a, b in [(0, 23.7), (241.9, 273.0), (526.4, 553.6)]]          # heartbeat
RUMBLE = [(346.3 + OFF, 413.6 + OFF)]                                     # destruction rumble
in_any = lambda t, R: any(a <= t < b for a, b in R)

# D minor material
ROOT = 38  # D2
CH = [[50, 53, 57], [46, 50, 53], [48, 52, 55], [45, 48, 52]]  # Dm, Bb, C, Am (low voicings)
MOT = [69, 65, 64, 62, 64, 65, 62, 57]                        # A F E D E F D A


def score():
    m = bus()
    tl = np.arange(N) / SR
    lev = level(tl)
    # 1) drone bed: D2 + A2, slow filter breathing, built in 20 s overlapping blocks
    for t0 in np.arange(-2, END, 16.0):
        d = 20.0
        x = drone(ROOT, d, .09) + drone(ROOT + 7, d, .05) + .6 * drone(ROOT - 12, d, .06)
        env = np.minimum(1, tt(d) / 3) * np.minimum(1, (d - tt(d)) / 3)
        add(m, x * env, t0, .9)
    # 2) pads: chord every 8 s, darker in the destruction section
    for i, t0 in enumerate(np.arange(0, END, 8.0)):
        ch = CH[i % 4]
        cut = 700 if in_any(t0, RUMBLE) else 1100
        for k, nn in enumerate(ch):
            add(m, pad_note(nn, 10.0, att=2.5, rel=3.0, cutoff=cut, amp=.035), t0, 1, pan=(k - 1) * .35)
    # apply intensity to the bed
    m *= (lev ** 1.2)[:, None]
    # 3) sparse piano: motif notes every ~3.2 s where level allows (not under the heaviest passages)
    pn = bus()
    t = 34.0 + OFF; j = 0
    while t < 572 + OFF:
        L = level(t)
        if L > .25 and not in_any(t, PULSE):
            add(pn, piano(MOT[j % len(MOT)], vel=.22 + .2 * L, dur=5), t, .55, pan=rng.uniform(-.3, .3))
            j += 1
        t += 3.2 if L > .45 else 4.4
    # piano-led ending (threnody)
    for k, (nn, dt) in enumerate([(62, 0), (65, 2.6), (69, 5.2), (67, 8.6), (65, 11.2), (64, 13.8), (62, 16.4)]):
        add(pn, piano(nn, vel=.35, dur=6), 556.4 + OFF + dt, .7)
    # single low notes on each heavy beat (after the line, inside the silence)
    for tb in [T(-1, 'যেত') + .45] + [x + OFF for x in [96.55, 276.6, 317.75, 411.15, 486.35, 553.9]]:
        add(pn, piano(38, vel=.5, dur=7) + piano(50, vel=.3, dur=7), tb, .8)
    # end card: Dm chord
    for nn in [50, 57, 62, 65]:
        add(pn, piano(nn, vel=.33, dur=8), CARD + .2, .7)
    m += pn
    # 4) machine pulse (60 bpm low thumps) and heartbeat
    for a, b in PULSE:
        for t0 in np.arange(a, b, 1.0):
            add(m, lp(A.sub_kick(.5), 180), t0, .55 * level(t0) / .6)
    for a, b in HEART:
        for t0 in np.arange(a + .3, b - .5, 1.25):
            add(m, heartbeat(.6), t0, .5 * level(t0) / .6)
    # 5) rumble under destruction
    for a, b in RUMBLE:
        d = b - a
        x = lp(rng.standard_normal(int(d * SR)), 90) * .25
        env = np.minimum(1, tt(d) / 4) * np.minimum(1, (d - tt(d)) / 2)
        add(m, x * env, a, 1)
    # 6) title swell into NAZA
    sw = pad_note(50, 10, att=.5, rel=4, cutoff=1600, amp=.06) + pad_note(57, 10, att=.5, rel=4, cutoff=1600, amp=.05)
    add(m, sw, T(0, 'NAZA') - .1, 1)
    # gentle reverb on everything musical
    m = np.stack([reverb(m[:, 0], rt=3.2, wet=.28), reverb(m[:, 1], rt=3.2, wet=.28)], 1)[:N]
    # hard silence while the father's voice plays and through the black
    i0, i1 = int(VO_END * SR), int(ORIG_T * SR)
    f = np.ones(N); f[i0:] = 0; f[int((VO_END - .8) * SR):i0] = np.linspace(1, 0, i0 - int((VO_END - .8) * SR))
    f[int(CARD * SR):] = 1
    return m * f[:, None]


def sfx():
    s = bus()
    def stamp(t): add(s, thud(.7), t - .02, .9); add(s, lp(A.impact(.4), 2000), t - .02, .35)
    add(s, A.impact(.9), HB + .3, 1.0)   # hook: the bomb, then silence
    add(s, A.ding(.3), T(-1, '“মা'), .7)
    for k in range(6): add(s, bp(np.sin(2 * np.pi * 1760 * tt(.09)) * np.exp(-tt(.09) * 30), 800, 4000) * .25, T(-1, 'অ্যালার্ট') + k * .25, .8)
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
    m = setl(m, lv - 17.5)          # music well under the voice
    m = duck(m, v, -7)
    s = setl(s, lv - 9)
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
    if pk > .89:
        mm = np.tanh(mm / .89) * .89
    print('voice', round(lv, 1), 'mix', round(L, 1), '-> master', round(meter.integrated_loudness(mm), 2), 'peak', round(float(np.abs(mm).max()), 3), 'guardian seg', round(gl, 1))
    sf.write(out / 'master.wav', mm.astype(np.float32), SR)
