"""Rokeya score instruments + section sequencer (shared by score.py / audio_final.py)."""
import sys
from pathlib import Path
import numpy as np
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'engine'))
import audio as A
from audio import SR, tt, lp, hp, bp, pad_note, pluck, piano, riser, midi
BPM = 96; BEAT = 60 / BPM; BAR = 4 * BEAT
rng = np.random.default_rng(3)


class Bus:
    def __init__(s, dur): s.x = np.zeros((int((dur + 3) * SR), 2))

    def add(s, sig, t, g=1.0, pan=0.0):
        if sig.ndim == 1:
            l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
            sig = np.stack([sig * l * 1.414, sig * r * 1.414], 1)
        i = int(round(t * SR))
        if i < 0: sig, i = sig[-i:], 0
        n = min(len(sig), len(s.x) - i)
        if n > 0: s.x[i:i + n] += sig[:n] * g


mus = drm = fx = None


def init(dur):
    global mus, drm, fx
    mus, drm, fx = Bus(dur), Bus(dur), Bus(dur)
    return mus, drm, fx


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
