"""Rokeya: code-made score by act + Freesound CC0 SFX on on-screen events + voice, ducked mix.
Event times come from the renderer itself (events.json: every stamp / clip / photo / strike ... and its t0).
Usage: python mix.py <voice.wav> <events.json> <out.wav>
"""
import json, subprocess, sys
from pathlib import Path
import numpy as np
import soundfile as sf
from scipy.ndimage import uniform_filter1d

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'engine'))
import audio as A
from audio import SR, tt, lp, hp, bp, pad_note, piano, drone, thud, click, whoosh

EP = Path(__file__).resolve().parent
WD = json.loads((EP / 'render' / 'words.js').read_text().split('=', 1)[1].rstrip().rstrip(';'))
VOICE, EVF, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
EV = json.load(open(EVF))
END = 491.5
KEY_A, KEY_B = 401.30, 402.30          # total freeze + silence
INS_AT, INS = 401.53, 0.6              # silence inserted into the voice (original time)
BLACK = (485.6, 487.1)
CUT = 475.5                            # sudden silence before the last line
ACT = [0, 57.339, 174.96, 263.199, 332.827, 419.685]
rng = np.random.default_rng(11)


def T(p, w, n=0):
    c = 0
    for x in WD:
        if x[1] == p and w in x[0]:
            if c == n: return x[2]
            c += 1
    raise KeyError(w)


# ---------------------------------------------------------------- samples (Freesound CC0)
SC = Path('/tmp/claude-0/s/410019013797/scratchpad')
META = {}
for d in ('sfx', 'muse/sfx'):
    for k, v in json.load(open(SC / d / 'meta.json')).items():
        META.setdefault(k, []).extend([c for c in v if Path(c['file']).exists()])
USED = {}
CACHE = {}


def load(path):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(path), '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True)
    return np.frombuffer(r.stdout, dtype=np.float32).reshape(-1, 2).astype(np.float64)


def smp(cat, idx=0, dur=None, skip=0.0, fade=0.04):
    c = META[cat][idx % len(META[cat])]
    key = c['file']
    if key not in CACHE:
        x = load(key); e = np.abs(x).max(1)
        on = np.argmax(e > e.max() * 0.1)
        CACHE[key] = x[max(0, on - int(.004 * SR)):]
    x = CACHE[key][int(skip * SR):]
    if dur: x = x[:int(dur * SR)].copy()
    else: x = x.copy()
    f = min(int(fade * SR), len(x) // 2)
    x[-f:] *= np.linspace(1, 0, f)[:, None]
    USED[key] = (cat, c)
    return x / (np.abs(x).max() + 1e-9)


class Bus:
    def __init__(s): s.x = np.zeros((int((END + 2) * SR), 2))

    def add(s, sig, t, g=1.0, pan=0.0):
        if sig is None: return
        if sig.ndim == 1:
            l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
            sig = np.stack([sig * l * 1.414, sig * r * 1.414], 1)
        i = int(t * SR)
        if i < 0: sig, i = sig[-i:], 0
        n = min(len(sig), len(s.x) - i)
        if n > 0: s.x[i:i + n] += sig[:n] * g


music = Bus(); sfx = Bus()

# ---------------------------------------------------------------- score by act
def pulse(t0, t1, every=1.6, g=.5, m=26):
    t = t0
    while t < t1 - .3:
        x = tt(.9); f = A.midi(m)
        s = np.sin(2 * np.pi * f * x) * np.exp(-x * 4.5) * np.minimum(1, x / .01)
        music.add(lp(s, 160) * g, t); t += every


def pad(t0, t1, notes, amp=.018, cut=1500, att=2.0, rel=2.5):
    for m in notes: music.add(pad_note(m, t1 - t0 + rel * .5, att, rel, cut, amp), t0)


# A1 cold: D drone + slow heartbeat-like pulse (starts on frame 1: no fade-in, the thumbnail frame already has sound)
music.add(drone(38, ACT[1] - 0 + 2, .10), 0)
music.add(drone(45, ACT[1] - 0 + 2, .05), 0)
pulse(0.0, ACT[1], 1.6, .55)
# A2 paper: drone continues a fourth up, faster pulse (tension of the "case study")
music.add(drone(41, ACT[2] - ACT[1] + 2, .09), ACT[1] - .5)
music.add(drone(48, ACT[2] - ACT[1] + 2, .04), ACT[1] - .5)
pulse(ACT[1], ACT[2] - 1, 1.2, .45)
# A3 navy history: string-like pad chords, Dm Bb F C
CH = [[50, 57, 62, 65], [46, 53, 58, 62], [41, 48, 57, 60], [48, 55, 60, 64]]
L3 = ACT[3] - ACT[2]; step = L3 / 8
for k in range(8):
    pad(ACT[2] + k * step, ACT[2] + (k + 1) * step + 1.0, CH[k % 4], .016, 1300, 2.5, 3.0)
music.add(drone(38, L3 + 2, .06), ACT[2])
# A4 charcoal: near silence, one very low drone
music.add(drone(33, ACT[4] - ACT[3] + 1, .045), ACT[3])
# A5 warm: soft piano, sparse (D major), until the freeze; after the freeze a slower, lower line
PN = [62, 66, 69, 74, 69, 66, 64, 69, 62, 66, 71, 74, 73, 69, 66, 64]
t = ACT[4] + .4; k = 0
while t < KEY_A - 1.2:
    music.add(piano(PN[k % len(PN)], .22, 3.5), t)
    if k % 4 == 0: music.add(piano(PN[k % len(PN)] - 24, .18, 4.5), t)
    t += 1.5; k += 1
music.add(pad_note(50, KEY_A - ACT[4], 3, 1, 1100, .012), ACT[4])
t = KEY_B + 2.4; k = 0
for m in [57, 62, 65, 62, 60, 57, 55, 57, 62, 65]:
    if t > ACT[5] - 1: break
    music.add(piano(m, .2, 4.0), t); t += 1.7
# A6: drone under the "three Rokeyas", then piano resolution until the cut
music.add(drone(38, CUT - ACT[5] + 1, .08), ACT[5])
pulse(ACT[5], 434.736, 1.4, .4)
t = 434.736 + .3; k = 0
RES = [62, 66, 69, 74, 66, 69, 74, 78]
while t < CUT - .8:
    music.add(piano(RES[k % 8], .2 + .02 * (k % 3), 3.0), t)
    if k % 4 == 0: music.add(piano(50, .22, 4.0), t)
    t += 1.15; k += 1
pad(448.0, CUT, [50, 57, 62, 66], .014, 1500, 4, 1)
# end card: one quiet D major chord on the question, and the drone of act 1 returns for the loop
for m in (50, 57, 62, 66): music.add(piano(m, .2, 4.4), 487.15)
music.add(drone(38, 2.0, .08), END - 1.8)

# ---------------------------------------------------------------- SFX: one per on-screen event
cnt = {}


def nxt(cat):
    cnt[cat] = cnt.get(cat, -1) + 1
    return cnt[cat]


def hit(cat, t, g, dur=None, lead=.03, skip=0.0):
    if KEY_A - .05 <= t < KEY_B or BLACK[0] <= t < BLACK[1]: return
    sfx.add(smp(cat, nxt(cat), dur, skip), t - lead, g)


cues = []
for kind, t0, info in EV:
    if t0 < 0.5: continue
    if kind == 'stamp': hit('stamp', t0 + .12, .55, .5); cues.append((t0 + .12, 'stamp'))
    elif kind == 'clip': hit('paper', t0, .28, .45); cues.append((t0, 'clip'))
    elif kind == 'photo': hit('paper_tap' if 'paper_tap' in META else 'card', t0 + .05, .22, .3); cues.append((t0, 'photo'))
    elif kind == 'strike': hit('pen', t0, .3, .45); cues.append((t0, 'strike'))
    elif kind == 'ring': hit('pen', t0, .22, .5, skip=.2); cues.append((t0, 'ring'))
    elif kind == 'typeT':
        sfx.add(smp('typing', 0, 1.6), t0, .3); cues.append((t0, 'type'))
# events drawn as svg: named by what they are
tS = T(3, 'স্ক্রিনশট'); hit('shutter', tS, .35, .4); cues.append((tS, 'shutter'))
hit('coin', 18.653, .2, .8); cues.append((18.653, 'medal'))
sfx.add(whoosh(.35, 600, 4000) * .5, 257.045 - .2); sfx.add(click(1800, .02, .9), 257.045 + .15); cues.append((257.2, 'whip'))
hit('chain', 275.868, .35, 1.2); cues.append((275.868, 'cage'))
for i in range(5):
    sfx.add(thud(.35), 356.884 + i * .16); cues.append((356.884 + i * .16, 'chair'))
hit('pen', 397.991, .32, KEY_A - .06 - 397.991); cues.append((397.991, 'pen'))
for t0 in (167.494, 167.494 + .22):
    sfx.add(click(3200, .015, .5), t0); sfx.add(click(5200, .01, .3), t0 + .012)
cues.append((167.494, 'scissors'))
tb = 482.428; tr = T(26, 'পড়ার')
hit('page', tr, .4, .6); cues.append((tr, 'book open'))
sfx.add(thud(.4), 487.1); cues.append((487.1, 'end card'))

# ---------------------------------------------------------------- voice: insert the silence of the key moment
v, vsr = sf.read(VOICE)
if v.ndim > 1: v = v.mean(1)
from scipy.signal import resample_poly
if vsr != SR: v = resample_poly(v, SR, vsr)
i = int(INS_AT * SR)
v = np.concatenate([v[:i], np.zeros(int(INS * SR)), v[i:]])
vb = np.zeros_like(music.x); vb[:len(v)] = np.stack([v, v], 1)[:len(vb)]


def rms_env(x, win=0.08):
    return np.sqrt(np.maximum(uniform_filter1d((x ** 2).mean(1), int(win * SR)), 0))


# gentle levelling + de-ess
ve1 = rms_env(vb, 1.0); spk = ve1 > 10 ** (-45 / 20); tgt = np.median(ve1[spk])
gr = np.ones(len(vb)); gr[spk] = np.clip(tgt / ve1[spk], 10 ** (-5 / 20), 10 ** (5 / 20))
vb = vb * uniform_filter1d(gr, int(0.4 * SR))[:, None]
ess = bp(vb, 5000, 9000); se = rms_env(ess, .01); base = rms_env(vb, .01)
red = np.clip(1 - np.maximum(0, se / (base + 1e-6) - .35) * 1.2, .5, 1)
vb = vb - ess * (1 - red)[:, None]
act = np.clip((20 * np.log10(rms_env(vb) + 1e-6) + 45) / 15, 0, 1)
act = uniform_filter1d(act, int(.25 * SR))
duck_m = 10 ** ((-10 * act) / 20); duck_s = 10 ** ((-3 * act) / 20)
bed = A.reverb(music.x, 2.2, .28) * duck_m[:, None]
fx = A.reverb(sfx.x, 0.8, .12) * duck_s[:, None]
MUS_G, FX_G = 0.6, 0.55


def gate(spans, f=.02):
    g = np.ones(len(vb)); f = int(f * SR)
    for a, b in spans:
        i, j = int(a * SR), int(b * SR)
        g[max(0, i - f):i] = np.minimum(g[max(0, i - f):i], np.linspace(1, 0, i - max(0, i - f))); g[i:j] = 0
        g[j:j + f] = np.minimum(g[j:j + f], np.linspace(0, 1, len(g[j:j + f])))
    return g[:, None]


# freeze: everything silent (voice already has its pause); black: silent; before the last line: the score stops dead
G_all = gate([(KEY_A, KEY_B), BLACK], .015)
mix = vb * G_all + bed * MUS_G * gate([(KEY_A, KEY_B), (CUT, 487.1)], .012) + fx * FX_G * G_all
n = int(END * SR); mix = mix[:n]
mix[-int(.6 * SR):] *= np.linspace(1, .35, int(.6 * SR))[:, None]   # loop: tail meets the opening drone
sf.write(OUT, mix.astype(np.float32), SR, subtype='FLOAT')
json.dump(sorted(cues), open(Path(OUT).with_suffix('.cues.json'), 'w'), ensure_ascii=False)
cred = sorted({(c['author'], c['url'], cat) for cat, c in USED.values()})
(Path(OUT).with_suffix('.credits.txt')).write_text('\n'.join(f'{cat}: "{a}" — {u} (CC0)' for a, u, cat in cred) + '\n')
print('wrote', OUT, 'cues', len(cues), 'samples', len(cred))
