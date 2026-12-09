"""Rokeya: news-report score (code-made) + voiceover preview mix.
Mid-range by design (phone speakers): ticking pulse, saw bass with harmonics, pads, plucked arpeggio, drums,
risers + hits into every act. Act map and the freeze / black / last-line cut come from the picture.
Usage: python score.py <voice.wav> <out_dir>   -> score.wav (music only), vo_music.wav (voice + music, unmastered)
"""
import sys
from pathlib import Path
import numpy as np
import soundfile as sf
import pyloudnorm as pl
from scipy.ndimage import uniform_filter1d
from scipy.signal import resample_poly

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'engine'))
import audio as A
from audio import SR, tt, lp, hp, bp, pad_note, pluck, piano, riser, midi

VOICE, OUTD = sys.argv[1], Path(sys.argv[2])
END = 491.5
KEY_A, KEY_B = 401.30, 402.30
INS_AT, INS = 401.53, 0.6
BLACK = (485.6, 487.1)
CUT = 475.5
ACT = [0, 57.339, 174.96, 263.199, 332.827, 419.685, 434.736]
BPM = 96; BEAT = 60 / BPM; BAR = 4 * BEAT
rng = np.random.default_rng(3)


class Bus:
    def __init__(s): s.x = np.zeros((int((END + 3) * SR), 2))

    def add(s, sig, t, g=1.0, pan=0.0):
        if sig.ndim == 1:
            l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
            sig = np.stack([sig * l * 1.414, sig * r * 1.414], 1)
        i = int(t * SR)
        if i < 0: sig, i = sig[-i:], 0
        n = min(len(sig), len(s.x) - i)
        if n > 0: s.x[i:i + n] += sig[:n] * g


mus = Bus(); drm = Bus(); fx = Bus()

# ---------------------------------------------------------------- voices
def saw(m, d, cut=900, dec=5.0, v=.3):
    t = tt(d); f = midi(m)
    x = sum(np.sin(2 * np.pi * f * n * t) / n for n in range(1, 14) if f * n < 8000)
    env = np.exp(-t * dec) * np.minimum(1, t / .004) * np.minimum(1, (d - t) / .02)
    return lp(x * env, cut) * v


def tick(v=.05, bright=True):
    n = int(.025 * SR); t = np.arange(n) / SR
    x = bp(rng.standard_normal(n), 3500 if bright else 2200, 9000) * np.exp(-t * 180)
    return x * v


def kick(v=.8):
    t = tt(.35); f = 48 + 120 * np.exp(-t * 30)
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 8)
    n = int(.006 * SR); cl = np.zeros_like(t); cl[:n] = bp(rng.standard_normal(n), 1500, 5000) * np.linspace(1, 0, n) * .5
    return v * (body + cl)


def snare(v=.35):
    t = tt(.25)
    nz = bp(rng.standard_normal(len(t)), 1200, 7000) * np.exp(-t * 22)
    tone = np.sin(2 * np.pi * 190 * t) * np.exp(-t * 30)
    return v * (nz * .8 + tone * .6)


def tom(v=.5, f0=110):
    t = tt(.6); f = f0 * (1 + .5 * np.exp(-t * 25))
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) + .3 * np.sin(4 * np.pi * np.cumsum(f) / SR)
    return v * x * np.exp(-t * 6)


def hit(v=1.0):
    """cinematic downbeat: low tom + kick + filtered noise burst + mid chord stab (audible on phones)"""
    t = tt(2.2)
    nz = lp(rng.standard_normal(len(t)), 3000) * np.exp(-t * 5) * .35
    out = kick(.9)[:len(t)] if False else np.zeros_like(t)
    k = kick(1.0); out[:len(k)] += k
    tm = tom(.7, 75); out[:len(tm)] += tm
    out += nz
    for m in (50, 57, 62):
        out += saw(m, 2.2, 1400, 2.2, .12)
    return v * out


def swell(d=1.8, v=.6):
    """reverse-cymbal style swell into a cut"""
    t = tt(d)
    x = hp(rng.standard_normal(len(t)), 2500) * (t / d) ** 3
    return v * x


# ---------------------------------------------------------------- harmony
MIN = [(38, [62, 65, 69]), (46, [62, 65, 70]), (43, [62, 67, 70]), (45, [61, 64, 69])]     # Dm Bb Gm A
MIN2 = [(38, [62, 65, 69]), (41, [60, 65, 69]), (46, [62, 65, 70]), (45, [61, 64, 69])]    # Dm F Bb A
MAJ = [(38, [62, 66, 69]), (45, [61, 64, 69]), (47, [62, 66, 71]), (43, [62, 67, 71])]     # D A Bm G
ARP = [0, 1, 2, 1, 2, 0, 1, 2]


def section(t0, t1, prog, bass=None, ticks=None, padv=0.0, arp=0.0, kicks=None, snares=False, pianov=0.0, toms=False):
    """bass: '8' | '4' | '2' | None ; ticks: 16 | 8 | None ; kicks: '13' | '1' | '1234' | None"""
    t = t0; b = 0
    while t < t1 - .05:
        root, ch = prog[b % 4]
        bl = min(BAR, t1 - t)
        if padv:
            for m in ch: mus.add(pad_note(m, bl + .6, .25, .5, 3000, padv * 1.9), t)
            for m in ch: mus.add(pad_note(m + 12, bl + .6, .4, .5, 3500, padv * .7), t)
            mus.add(pad_note(ch[0] - 12, bl + .6, .25, .5, 1600, padv * .8), t)
        if bass:
            step = {'8': BEAT / 2, '4': BEAT, '2': BEAT * 2}[bass]
            k = 0
            while k * step < bl - 1e-6:
                o = 12 if (bass == '8' and k % 4 == 3) else 0
                mus.add(hp(saw(root + o, step * .9, 1800, 4 if bass == '8' else 1.5, .2), 110), t + k * step)
                k += 1
        if ticks:
            st = BAR / ticks
            for k in range(int(round(bl / st))):
                acc = k % (ticks // 4) == 0
                drm.add(tick(.07 if acc else .035), t + k * st, 1, .25 * np.sin(k))
        if arp:
            for k in range(8):
                te = t + k * BEAT / 2
                if te >= t1: break
                mus.add(pluck(ch[ARP[k]] + 12, arp * 1.6, .45, 4200), te, 1, .4 * np.sin(k * 1.3))
        if pianov:
            for k, m in enumerate([ch[0] - 12, ch[0], ch[1], ch[2], ch[1] + 12, ch[2], ch[1], ch[0]]):
                te = t + k * BEAT / 2
                if te >= t1: break
                mus.add(piano(m, pianov * (1.15 if k == 0 else .85), 2.6), te)
        if kicks:
            for k in range(4):
                te = t + k * BEAT
                if te >= t1: break
                if str(k + 1) in kicks: drm.add(hp(kick(.6), 45), te)
                if snares and k in (1, 3): drm.add(snare(.3), te)
        if toms and b % 4 == 3:
            for k, f0 in enumerate((130, 110, 90)):
                te = t + 3 * BEAT + k * BEAT / 3
                if te < t1: drm.add(tom(.35, f0), te)
        t += BAR; b += 1


# A1 · evidence file: tense from frame 1 (the thumbnail frame already ticks)
section(0, 2 * BAR, MIN, bass='8', ticks=16, padv=.010)
section(2 * BAR, ACT[1], MIN, bass='8', ticks=16, padv=.012, arp=.08, kicks='13', toms=True)
# A2 · the cropped screenshot: investigative, lighter; drums return when the cropped page opens
section(ACT[1], 100.0, MIN2, bass='4', ticks=16, padv=.010, arp=.10)
section(100.0, ACT[2], MIN2, bass='8', ticks=16, padv=.012, arp=.08, kicks='13', toms=True)
# A3 · her own argument: broader, half-time
section(ACT[2], ACT[3], MIN, bass='2', ticks=8, padv=.016, arp=.06, kicks='1')
# A4 · purdah and prison: sparse and dark
section(ACT[3], ACT[4], [(38, [57, 62, 65]), (34, [58, 62, 65])] * 2, bass='2', ticks=8, padv=.012)
# A5 · a life: warm, piano, no drums; stops dead at the freeze
section(ACT[4], KEY_A, MAJ, bass='2', padv=.010, pianov=.16)
section(KEY_B + .25, ACT[5], [(38, [57, 62, 65]), (34, [58, 62, 65])] * 2, padv=.010, pianov=.12)
# A6 · the mirror: pulse back, then full build until the sudden cut
section(ACT[5], ACT[6], MIN, bass='8', ticks=16, padv=.012)
section(ACT[6], 448.0, MIN, bass='8', ticks=16, padv=.014, arp=.09, kicks='13')
section(448.0, CUT, MIN, bass='8', ticks=16, padv=.016, arp=.10, kicks='1234', snares=True, toms=True)
# end card: one chord under the question, the pulse returns for the loop
for m in (50, 57, 62, 65): mus.add(piano(m, .2, 4.3), 487.15)
section(END - 1.2, END, MIN, ticks=16)

# transitions: swell into every act change, hit on the first frame of the act
for a in ACT[1:4] + ACT[5:]:
    fx.add(swell(1.8, .5), a - 1.8)
    fx.add(riser(1.8, .35) if hasattr(A, 'riser') else swell(1.8, .3), a - 1.8)
    fx.add(hit(.6), a)
fx.add(swell(2.2, .35), ACT[4] - 2.2)                 # into the warm act: soft, no hit
fx.add(riser(2.0, .45), CUT - 2.0)                    # build ... and nothing

music = hp(A.reverb(mus.x, 1.8, .22) + drm.x * .9 + A.reverb(fx.x, 1.2, .15), 55)

# ---------------------------------------------------------------- gates (picture)
def gate(spans, f=.012):
    g = np.ones(len(music)); f = int(f * SR)
    for a, b in spans:
        i, j = int(a * SR), int(b * SR)
        g[max(0, i - f):i] = np.minimum(g[max(0, i - f):i], np.linspace(1, 0, i - max(0, i - f))); g[i:j] = 0
        g[j:j + f] = np.minimum(g[j:j + f], np.linspace(0, 1, len(g[j:j + f])))
    return g[:, None]


music = music * gate([(KEY_A, KEY_B), (CUT, 487.1)])

# ---------------------------------------------------------------- voice
v, vsr = sf.read(VOICE)
if v.ndim > 1: v = v.mean(1)
if vsr != SR: v = resample_poly(v, SR, vsr)
i = int(INS_AT * SR); v = np.concatenate([v[:i], np.zeros(int(INS * SR)), v[i:]])
vb = np.zeros_like(music); vb[:len(v)] = np.stack([v, v], 1)[:len(vb)]


def rms_env(x, win=0.08):
    return np.sqrt(np.maximum(uniform_filter1d((x ** 2).mean(1), int(win * SR)), 0))


ve1 = rms_env(vb, 1.0); spk = ve1 > 10 ** (-45 / 20); tgt = np.median(ve1[spk])
gr = np.ones(len(vb)); gr[spk] = np.clip(tgt / ve1[spk], 10 ** (-5 / 20), 10 ** (5 / 20))
vb = vb * uniform_filter1d(gr, int(0.4 * SR))[:, None]

m = pl.Meter(SR); n = int(END * SR)
Lv = m.integrated_loudness(vb[:n]); Lm = m.integrated_loudness(music[:n])
MUS_REL = -8.0                                        # music sits 8 LU under the voice before ducking
music *= 10 ** ((Lv + MUS_REL - Lm) / 20)
act = np.clip((20 * np.log10(rms_env(vb) + 1e-6) + 45) / 15, 0, 1)
act = uniform_filter1d(act, int(.3 * SR))
music_d = music * (10 ** ((-6 * act) / 20))[:, None]  # duck 6 dB under speech only

mix = (vb + music_d)[:n]
mix[-int(.6 * SR):] *= np.linspace(1, .4, int(.6 * SR))[:, None]
OUTD.mkdir(parents=True, exist_ok=True)
sf.write(OUTD / 'score.wav', music[:n].astype(np.float32), SR, subtype='FLOAT')
sf.write(OUTD / 'vo_music.wav', mix.astype(np.float32), SR, subtype='FLOAT')
print('voice', round(Lv, 1), 'LUFS; music set to', round(Lv + MUS_REL, 1), 'LUFS before ducking')
