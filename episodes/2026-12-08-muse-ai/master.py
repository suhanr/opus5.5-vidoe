"""Master: gain to -14 LUFS, lookahead true-peak limiter at -1.2 dBTP (4x oversampled detection).
Usage: python master.py in.wav out.wav"""
import sys, numpy as np, soundfile as sf, pyloudnorm as pl
from scipy.signal import resample_poly
from scipy.ndimage import maximum_filter1d, uniform_filter1d
x, sr = sf.read(sys.argv[1]); m = pl.Meter(sr)
for it in range(3):
    g = 10 ** ((-14 - m.integrated_loudness(x)) / 20); x = x * g
    up = resample_poly(x, 4, 1, axis=0)
    pk = np.abs(up).max(1).reshape(-1, 4).max(1)[:len(x)]
    ceil = 10 ** (-2.0 / 20)
    gr = np.minimum(1, ceil / np.maximum(pk, 1e-9))
    la = int(.005 * sr)
    gr = -maximum_filter1d(-gr, 2 * la + 1)          # lookahead: hold the minimum
    gr = uniform_filter1d(gr, la)                    # smooth
    gr = np.minimum(gr, ceil / np.maximum(pk, 1e-9))
    x = x * gr[:, None]
print('LUFS', round(m.integrated_loudness(x), 2), 'sample peak dB', round(20 * np.log10(np.abs(x).max()), 2))
sf.write(sys.argv[2], x.astype(np.float32), sr, subtype='FLOAT')
