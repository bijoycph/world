"""Master out/mix.wav to about -14 LUFS with a true-peak-safe limiter (ceiling -2 dBFS) -> out/mix_master.wav.
ffmpeg 6.1 here cannot run core/render/mux.sh, so loudness is measured with ffmpeg ebur128 and gain/limiting is done in numpy."""
import os, re, subprocess, sys
import numpy as np, soundfile as sf, soxr
from scipy.ndimage import maximum_filter1d, uniform_filter1d
HERE = os.path.dirname(os.path.abspath(__file__)); IN = os.path.join(HERE, 'out', 'mix.wav'); OUT = os.path.join(HERE, 'out', 'mix_master.wav')
def lufs(path):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', path, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    I = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', r)[-1]); tp = float(re.findall(r'Peak:\s+(-?[\d.inf]+) dBFS', r)[-1]); return I, tp
x, sr = sf.read(IN); I0, _ = lufs(IN); target = -14.0
y = x * 10 ** ((target - I0) / 20); ceil = 10 ** (-2 / 20)
for _ in range(3):
    up = soxr.resample(y, sr, sr * 4); pk = np.abs(up).max(axis=1)
    g = np.minimum(1, ceil / np.maximum(pk, 1e-9)); g = -maximum_filter1d(-g, size=int(.006 * sr * 4)); g = uniform_filter1d(g, size=int(.004 * sr * 4))
    g = soxr.resample(g, sr * 4, sr)[:len(y)]; y = y * np.minimum(1, g)[:, None]
sf.write(OUT, y.astype(np.float32), sr, subtype='PCM_24')
print('in %.1f LUFS -> out %.1f LUFS, true peak %.1f dBFS' % ((I0,) + lufs(OUT)))
