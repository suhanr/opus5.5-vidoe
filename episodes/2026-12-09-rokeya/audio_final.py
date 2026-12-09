"""Rokeya final audio: faster voice (pitch kept), news-report score, SFX on picture events, transition whooshes.
Steps
 1. voice: long pauses capped (dramatic ones kept), then time-stretched by SPEED with rubberband (pitch unchanged),
    then the 0.6 s silence of the key moment inserted.
 2. a time map old-video-time -> new-video-time is written (timemap.json) and the word clock is rewritten
    (words_fast.json, render/words.js is NOT touched here) so the picture can follow.
 3. score (scorelib) on the new timeline, SFX from render/events.json + whooshes on every scene cut.
Usage: python audio_final.py <voice.wav> <out_dir> [speed]
"""
import json, subprocess, sys, tempfile
from pathlib import Path
import numpy as np
import soundfile as sf
import pyloudnorm as pl
from scipy.ndimage import uniform_filter1d
from scipy.signal import resample_poly

EP = Path(__file__).resolve().parent
sys.path.insert(0, str(EP))
import scorelib as S
from scorelib import SR, hp, lp, bp, tt, piano, riser, kick, tom, hit, swell, section, MIN, MIN2, MAJ

VOICE, OUTD = sys.argv[1], Path(sys.argv[2]); OUTD.mkdir(parents=True, exist_ok=True)
SPEED = float(sys.argv[3]) if len(sys.argv) > 3 else 1.10
CAP = float(sys.argv[4]) if len(sys.argv) > 4 else 0.35                    # longest ordinary pause after tightening (original seconds)
KEEP = [(401.0, 402.1), (474.9, 475.8)]   # pauses that carry meaning: the unfinished sentence, the sudden silence
OLD_INS, INS = 401.53, 0.6     # old timeline: 0.6 s inserted at 401.53 (original voice time)

W = json.load(open(EP / 'words_fixed.json'))
old2orig = lambda t: t if t < OLD_INS else t - INS

# ---------------------------------------------------------------- 1. tighten pauses (original voice time)
v, vsr = sf.read(VOICE)
if v.ndim > 1: v = v.mean(1)
v = resample_poly(v, SR, vsr) if vsr != SR else v
cuts = []                       # (start, end) removed, original time
for i in range(len(W) - 1):
    a, b = old2orig(W[i]['e']) + .05, old2orig(W[i + 1]['s']) - .05
    gap = b - a + .1
    if gap > CAP + .08 and not any(k0 <= a <= k1 for k0, k1 in KEEP):
        rm = gap - CAP; mid = (a + b) / 2
        cuts.append((mid - rm / 2, mid + rm / 2))
keep, last = [], 0.0
for a, b in cuts: keep.append((last, a)); last = b
keep.append((last, len(v) / SR))
f = int(.008 * SR)
pieces = []
for a, b in keep:
    x = v[int(a * SR):int(b * SR)].copy()
    if len(x) > 2 * f: x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f)
    pieces.append(x)
vt = np.concatenate(pieces)
# map: original -> tightened
bk = [(0.0, 0.0)]; acc = 0.0
for a, b in cuts:
    bk.append((a, a - acc)); acc += b - a; bk.append((b, b - acc))
bk.append((len(v) / SR, len(v) / SR - acc))
bx, by = np.array(bk).T


def orig2tight(t): return float(np.interp(t, bx, by))


# ---------------------------------------------------------------- 2. stretch with atempo / WSOLA (pitch kept)
with tempfile.TemporaryDirectory() as d:
    sf.write(f'{d}/a.wav', vt.astype(np.float32), SR)
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', f'{d}/a.wav', '-af',
                    f'atempo={SPEED}',   # WSOLA: keeps pitch and the voice's own timbre (rubberband sounded phasey)
                    f'{d}/b.wav'], check=True)
    vs, vsr2 = sf.read(f'{d}/b.wav')
    assert vsr2 == SR, vsr2
if vs.ndim > 1: vs = vs.mean(1)
INS_AT = orig2tight(OLD_INS) / SPEED
i = int(INS_AT * SR)
vs = np.concatenate([vs[:i], np.zeros(int(INS * SR)), vs[i:]])


def M(t_old):
    """old video time -> new video time"""
    o = old2orig(t_old)
    n = orig2tight(o) / SPEED
    return n + (INS if o >= OLD_INS else 0.0)


VEND = len(vs) / SR
KEY_A = M(401.30); KEY_B = KEY_A + 1.0
BLACK = (VEND + .2, VEND + 1.7)
ENDCARD = BLACK[1]; END = round(ENDCARD + 4.4, 3)
CUT = M(475.5)
ACT_OLD = [0, 57.339, 174.96, 263.199, 332.827, 419.685, 434.736]
ACT = [M(a) for a in ACT_OLD]
print(f'speed {SPEED}  cuts {len(cuts)} ({sum(b - a for a, b in cuts):.1f} s)  voice {VEND:.2f} s  END {END:.2f} s')
print('KEY', round(KEY_A, 2), round(KEY_B, 2), 'CUT', round(CUT, 2), 'ACT', [round(a, 2) for a in ACT], 'BLACK', [round(b, 2) for b in BLACK])

# word clock on the new timeline + the map itself (for the picture)
W2 = [{**w, 's': round(M(w['s']), 3), 'e': round(M(w['e']), 3)} for w in W]
json.dump(W2, open(EP / 'words_fast.json', 'w'), ensure_ascii=False)
grid = np.arange(0, 485.6, .05)
json.dump({'speed': SPEED, 'old': [round(x, 3) for x in grid], 'new': [round(M(x), 4) for x in grid],
           'KEY_A': KEY_A, 'KEY_B': KEY_B, 'BLACK': BLACK, 'END': END, 'CUT': CUT, 'ACT': ACT},
          open(EP / 'timemap.json', 'w'))

# ---------------------------------------------------------------- 3. score on the new timeline
mus, drm, fx = S.init(END)
B2 = 2 * S.BAR
section(0, B2, MIN, bass='8', ticks=16, padv=.010)
section(B2, ACT[1], MIN, bass='8', ticks=16, padv=.012, arp=.08, kicks='13', toms=True)
section(ACT[1], M(100.0), MIN2, bass='4', ticks=16, padv=.010, arp=.10)
section(M(100.0), ACT[2], MIN2, bass='8', ticks=16, padv=.012, arp=.08, kicks='13', toms=True)
section(ACT[2], ACT[3], MIN, bass='2', ticks=8, padv=.016, arp=.06, kicks='1')
section(ACT[3], ACT[4], [(38, [57, 62, 65]), (34, [58, 62, 65])] * 2, bass='2', ticks=8, padv=.012)
section(ACT[4], KEY_A, MAJ, bass='2', padv=.010, pianov=.16)
section(KEY_B + .25, ACT[5], [(38, [57, 62, 65]), (34, [58, 62, 65])] * 2, padv=.010, pianov=.12)
section(ACT[5], ACT[6], MIN, bass='8', ticks=16, padv=.012)
section(ACT[6], M(448.0), MIN, bass='8', ticks=16, padv=.014, arp=.09, kicks='13')
section(M(448.0), CUT, MIN, bass='8', ticks=16, padv=.016, arp=.10, kicks='1234', snares=True, toms=True)
for m in (50, 57, 62, 65): mus.add(piano(m, .2, 4.3), ENDCARD + .05)
section(END - 1.2, END, MIN, ticks=16)
for a in ACT[1:4] + ACT[5:]:
    fx.add(swell(1.6, .5), a - 1.6); fx.add(riser(1.6, .35), a - 1.6); fx.add(hit(.6), a)
fx.add(swell(2.0, .35), ACT[4] - 2.0)
fx.add(riser(2.0, .45), CUT - 2.0)
music = hp(S.A.reverb(mus.x, 1.8, .22) + drm.x * .9 + S.A.reverb(fx.x, 1.2, .15), 55)

# ---------------------------------------------------------------- 4. SFX (Freesound CC0) on picture events
SC = Path('/tmp/claude-0/s/410019013797/scratchpad')
META = {}
for d in ('sfx', 'muse/sfx'):
    for k, vv in json.load(open(SC / d / 'meta.json')).items():
        META.setdefault(k, []).extend([c for c in vv if Path(c['file']).exists()])
CACHE, USED, CNT = {}, {}, {}


def load(path):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(path), '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True)
    return np.frombuffer(r.stdout, dtype=np.float32).reshape(-1, 2).astype(np.float64)


def smp(cat, dur=None, skip=0.0):
    CNT[cat] = CNT.get(cat, -1) + 1
    c = META[cat][CNT[cat] % len(META[cat])]
    if c['file'] not in CACHE:
        x = load(c['file']); e = np.abs(x).max(1); on = np.argmax(e > e.max() * .1)
        CACHE[c['file']] = x[max(0, on - int(.004 * SR)):]
    x = CACHE[c['file']][int(skip * SR):]
    x = (x[:int(dur * SR)] if dur else x).copy()
    fl = min(int(.03 * SR), len(x) // 2); x[-fl:] *= np.linspace(1, 0, fl)[:, None]
    USED[c['file']] = (cat, c)
    return x


sfx = S.Bus(END)
vref = None   # filled after the voice is levelled


def place(x, t, rel_db, lead=.0):
    """level a sound by its loudest 50 ms against the voice's speech level, then place it"""
    if x.ndim == 1: x = np.stack([x, x], 1)
    if KEY_A - .05 <= t < KEY_B or BLACK[0] <= t < BLACK[1] or t >= END - .1: return
    r = np.sqrt(uniform_filter1d((x ** 2).mean(1), int(.05 * SR)).max()) + 1e-9
    sfx.add(x * (vref * 10 ** (rel_db / 20) / r), t - lead)


# voice levelling first (sets vref)
vb = np.zeros((int(END * SR), 2)); n0 = min(len(vs), len(vb)); vb[:n0] = np.stack([vs, vs], 1)[:n0]


def rms_env(x, win=0.08):
    return np.sqrt(np.maximum(uniform_filter1d((x ** 2).mean(1), int(win * SR)), 0))


ve1 = rms_env(vb, 1.0); spk = ve1 > 10 ** (-45 / 20); tgt = np.median(ve1[spk])
gr = np.ones(len(vb)); gr[spk] = np.clip(tgt / ve1[spk], 10 ** (-5 / 20), 10 ** (5 / 20))
vb = vb * uniform_filter1d(gr, int(0.4 * SR))[:, None]
vref = np.median(rms_env(vb, .05)[spk[:len(vb)]])

EV = json.load(open(EP / 'render' / 'events_v2.json'))   # new timeline, exactly as rendered
cues = []
for kind, t, info in EV:
    if t < 0.5: continue
    if kind == 'stamp':   place(smp('stamp', .6), t + .02, -1); cues.append((t, 'stamp'))
    elif kind == 'clip':  place(smp('paper', .5), t, -9); cues.append((t, 'clip'))
    elif kind == 'photo': place(smp('slide', .45), t, -10); cues.append((t, 'photo'))
    elif kind in ('st', 'strike'): place(smp('pen', .45), t, -8); cues.append((t, 'strike'))
    elif kind in ('ul', 'uline', 'hl', 'hlBox'): place(smp('pen', .4), t, -11); cues.append((t, 'mark'))
    elif kind in ('ring', 'ringBox'): place(smp('pencil', .6), t, -9); cues.append((t, 'ring'))
    elif kind == 'label': place(S.A.click(2600, .02, .6), t, -14); cues.append((t, 'label'))
    elif kind == 'typeT':
        place(smp('typing', 1.6 / SPEED), t, -10); cues.append((t, 'type'))
# named moments
W2s = lambda p, w, n=0: [x for x in W2 if x['p'] == p and w in x['w']][n]['s']
place(smp('shutter', .4), W2s(3, 'স্ক্রিনশট'), -4); cues.append((W2s(3, 'স্ক্রিনশট'), 'shutter'))
place(smp('coin', .8), M(18.653), -8)
place(S.A.whoosh(.3, 600, 4000), M(257.045) - .2, -6); place(S.A.click(1800, .02, .9), M(257.045) + .1, -2)
place(smp('chain', 1.2), M(275.868), -6)
for i in range(5): place(S.A.thud(.4), M(356.884 + i * .16), -8)
place(smp('pen', KEY_A - .08 - M(397.991)), M(397.991), -10)
for t0 in (M(167.494), M(167.494) + .2): place(S.A.click(3200, .015, .5) + 0, t0, -8)
place(smp('page', .6), W2s(26, 'পড়ার'), -4)
place(S.A.thud(.5), ENDCARD, -6)
# transitions, from the renderer's own cut list: whip = whoosh peaking on the fastest frame,
# zoom = short whoosh + low thump on the cut, slice = glitch ticks, flash (act starts) = score riser/hit already
for c in json.load(open(EP / 'render' / 'cuts_v2.json')):
    t, kind = c['t'], c['kind']
    if kind in ('none', 'flash') or KEY_A - .5 <= t < KEY_B + .2: continue
    if kind in ('whip', 'whipv'):
        w = smp('whoosh_card', .5) if c['i'] % 2 else S.A.whoosh(.42, 300, 5000)
        pk = np.argmax(np.abs(w if w.ndim == 1 else w.mean(1)))
        place(w, t + .02, -6, lead=pk / SR); cues.append((t, 'whip'))
    elif kind == 'zoom':
        w = S.A.whoosh(.3, 500, 6000); pk = np.argmax(np.abs(w if w.ndim == 1 else w.mean(1)))
        place(w, t, -8, lead=pk / SR); place(S.A.thud(.35), t + .01, -9); cues.append((t, 'zoom'))
    elif kind == 'slice':
        for q in range(4): place(S.A.click(1500 + 900 * q, .012, .7), t - .14 + q * .085, -12)
        place(S.A.whoosh(.25, 1200, 7000), t - .1, -12); cues.append((t, 'glitch'))

# ---------------------------------------------------------------- 5. mix
n = int(END * SR)
music = music[:n] if len(music) >= n else np.pad(music, ((0, n - len(music)), (0, 0)))
m = pl.Meter(SR); Lv = m.integrated_loudness(vb)
music *= 10 ** ((Lv - 8.0 - m.integrated_loudness(music)) / 20)
act = uniform_filter1d(np.clip((20 * np.log10(rms_env(vb) + 1e-6) + 45) / 15, 0, 1), int(.3 * SR))
music = music * (10 ** ((-6 * act) / 20))[:, None]
fxb = S.A.reverb(sfx.x[:n], .7, .1)


def gate(spans, f=.012):
    g = np.ones(n); f = int(f * SR)
    for a, b in spans:
        i, j = int(a * SR), int(b * SR)
        g[max(0, i - f):i] = np.minimum(g[max(0, i - f):i], np.linspace(1, 0, i - max(0, i - f))); g[i:j] = 0
        g[j:j + f] = np.minimum(g[j:j + f], np.linspace(0, 1, len(g[j:j + f])))
    return g[:, None]


mix = vb * gate([(KEY_A, KEY_B), BLACK]) + music * gate([(KEY_A, KEY_B), (CUT, ENDCARD)]) + fxb * gate([(KEY_A, KEY_B), BLACK])
mix[-int(.6 * SR):] *= np.linspace(1, .4, int(.6 * SR))[:, None]
sf.write(OUTD / 'final_mix.wav', mix.astype(np.float32), SR, subtype='FLOAT')
json.dump(sorted(cues), open(OUTD / 'final_cues.json', 'w'), ensure_ascii=False)
cred = sorted({(c['author'], c['url'], cat) for cat, c in USED.values()})
(OUTD / 'final_sfx_credits.txt').write_text('\n'.join(f'{cat}: "{a}" — {u} (CC0)' for a, u, cat in cred) + '\n')
print('cues', len(cues), 'samples', len(cred), 'END', END)
