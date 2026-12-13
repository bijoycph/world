"""Postal Doves, Ep 3, "After the Fight": an original quiet score composed for this episode (upright piano, cellos, violas,
violins, harp, clarinet, glockenspiel: CC0 sample sets) plus sound effects synthesised here -> out/mix.wav"""
import os, sys
import numpy as np
import soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.abspath(os.path.join(HERE, '..', '..', '..')))
from core.audio import sampler as S  # noqa: E402
from core.audio.sfx import SR, t_, env_exp, bp, lp, hp, noise, norm, add  # noqa: E402
DUR = 80.0; N = int(DUR * SR); rng = np.random.default_rng(3); S.seed(3)
EV = []
def n(t, inst, p, d, v=.5, pan=0., gain=1., **kw): EV.append(dict(t=t, inst=inst, pitch=p, dur=d, vel=v, pan=pan, gain=gain, **kw))
# the "sorry" motif: four falling notes that never resolve until the end
MOT_MIN = [(0, 69, 1.2), (1.2, 65, 1.2), (2.4, 64, 1.2), (3.6, 62, 2.4)]   # D minor
MOT_MAJ = [(0, 69, 1.2), (1.2, 66, 1.2), (2.4, 64, 1.2), (3.6, 62, 2.4)]   # D major
# 0-7 hook: a low tense drone; after the crack, one piano note and silence
n(0.0, 'cellos', 38, 1.6, .3, 0, attack=.05); n(0.0, 'violas', 51, 1.5, .22, -.2, attack=.05); n(0.0, 'violas', 52, 1.5, .18, .2, attack=.05)
n(1.45, 'cellos', 26 + 12, 3.0, .45, 0); n(1.45, 'upright', 38, 3.0, .5, 0)
for t, p in [(3.2, 74), (4.6, 69)]: n(t, 'upright', p, 1.6, .3, .1)
n(2.5, 'cellos', 38, 4.5, .16, .2, attack=1.2)
# 7-20 both "fine", both typing: sparse piano motif in D minor over a cello pad
for k, t in enumerate([7.4, 13.4]):
    for dt, p, d in MOT_MIN: n(t + dt, 'upright', p, d, .32, -.05)
    n(t, 'cellos', [38, 34][k], 6.0, .2, .2, attack=1.0); n(t, 'violas', [57, 58][k], 6.0, .13, -.2, attack=1.4)
for t, p in [(16.0, 74), (16.5, 72), (17.0, 70), (17.5, 69)]: n(t, 'upright', p, .5, .18, .2)
# 20-33 sleepless, then writing by lamp: almost nothing, then soft harp and clarinet
n(20.4, 'violas', 62, 5.0, .12, -.2, attack=1.5); n(20.4, 'cellos', 38, 5.0, .14, .2, attack=1.5)
for i in range(4):
    t = 25.4 + i * 2.0
    for k, p in enumerate([50, 57, 62, 65] if i % 2 == 0 else [46, 53, 58, 62]): n(t + k * .25, 'harp', p + 12, 1.6, .24, (-1) ** k * .2)
for dt, p, d in MOT_MIN: n(27.4 + dt, 'clarinet', p - 12 + 12, d * .95, .26, -.1)
# 33-49 the Postal Dove: harp and glockenspiel lift; as it crosses the crack the motif turns major on strings
for i in range(4):
    t = 33.0 + i * 1.6
    for k, p in enumerate([62, 66, 69, 74]): n(t + k * .2, 'harp', p, 1.2, .26, (-1) ** k * .25)
for k, p in enumerate([86, 90, 93]): n(36.6 + k * .15, 'glockenspiel', p, .8, .24, .3)
for p in [38, 50, 57, 62, 66]: n(38.6, 'cellos' if p < 55 else 'violins', p, 4.0, .26, 0, attack=.8)
for dt, p, d in MOT_MAJ: n(39.0 + dt, 'violins', p + 12, d, .3, -.1, attack=.2)
for k, p in enumerate([81, 86, 90]): n(41.4 + k * .2, 'glockenspiel', p, 1.2, .26, .3)
for i in range(3):
    t = 43.0 + i * 2.0; n(t, 'upright', [43, 45, 38][i], 1.9, .3, -.1)
    for k, p in enumerate([[62, 67, 71], [61, 64, 69], [62, 66, 69]][i]): n(t + .4 + k * .3, 'upright', p, 1.2, .22, .1)
# 49-64 both notes: the piano motif in D major; a warm chord for "Same words"
for k, t in enumerate([49.4, 55.4]):
    for dt, p, d in MOT_MAJ: n(t + dt, 'upright', p, d, .32, -.05)
    n(t, 'cellos', [38, 43][k], 6.0, .2, .2, attack=.8); n(t, 'violas', [54, 55][k], 6.0, .14, -.2, attack=1.0)
for k, p in enumerate([62, 66, 69, 74, 78]): n(53.8 + k * .14, 'harp', p, 1.4, .26, (-1) ** k * .2)
for p in [38, 50, 57, 62, 66, 69]: n(60.8, 'violins' if p > 60 else 'cellos', p, 3.4, .28, 0, attack=.4)
for k, p in enumerate([86, 90, 93]): n(60.9 + k * .18, 'glockenspiel', p, 1.4, .26, .3)
# 64-80 the call: gentle piano and harp, then the closing D major chord as the dove settles on the gold seam
for i in range(3):
    t = 64.2 + i * 2.4; n(t, 'upright', [38, 43, 45][i], 2.2, .3, -.1)
    for k, p in enumerate([[62, 66, 69, 74], [62, 67, 71, 74], [61, 64, 69, 73]][i]): n(t + k * .3, 'harp', p, 1.6, .24, (-1) ** k * .2)
for dt, p, d in MOT_MAJ[:3]: n(66.6 + dt, 'clarinet', p, d * .95, .28, -.1)
for p in [38, 50, 57, 62, 66, 69, 74]: n(72.0, 'violins' if p > 60 else 'cellos', p, 7.5, .26, 0, attack=.8)
for k, p in enumerate([62, 66, 69, 74, 78, 81]): n(72.0 + k * .22, 'harp', p, 3.5, .26, (-1) ** k * .2)
n(72.0, 'upright', 38, 5.0, .34); n(73.6, 'glockenspiel', 90, 2.5, .22, .3); n(75.2, 'glockenspiel', 86, 3.0, .18, -.3)
music = S.render(EV, dur=DUR); music = S.room(music, size=.8, mix=.32)

fx = np.zeros((N, 2), np.float32)
def fade(x, d, a=.5): return x * np.minimum(1, np.minimum(t_(d) / a, (d - t_(d)) / a))
def voices(d=1.4):                                    # two muffled voices through a phone: noise shaped like syllables, no words
    x = t_(d); s = bp(noise(d), 300, 1400) * (.4 + .6 * (np.sin(2 * np.pi * 5.5 * x) > 0)); return fade(norm(s), d, .05)
def crack(d=1.6):                                     # a sharp crack, a few splinters, a low thud
    x = t_(d); s = hp(noise(d), 1500) * env_exp(d, .05) + .6 * lp(noise(d), 200) * env_exp(d, .25)
    for _ in range(14):
        at = int(rng.uniform(.02, .7) * SR); c = hp(noise(.02), 2500) * env_exp(.02, .004); s[at:at + len(c)] += c * rng.uniform(.2, .8)
    return norm(s)
def tick(): d = .03; return norm(hp(noise(d), 3500)) * env_exp(d, .005)
def tap(): d = .04; return norm(bp(noise(d), 1500, 5000)) * env_exp(d, .008)
def click(): d = .05; return norm(bp(noise(d), 800, 4000)) * env_exp(d, .01)
def scribble(d):                                      # pencil on paper
    x = t_(d); return fade(norm(bp(noise(d), 2500, 8000) * (.3 + .7 * np.abs(np.sin(2 * np.pi * 3.2 * x)))), d, .2)
def rustle(d=.5): x = t_(d); return norm(bp(noise(d), 1500, 7000) * (.5 + .5 * np.abs(np.sin(2 * np.pi * 14 * x)))) * np.sin(np.pi * x / d)
def creak(): d = .7; x = t_(d); f = 240 + 60 * np.sin(2 * np.pi * 2.5 * x); return norm(np.sin(2 * np.pi * np.cumsum(f) / SR) * (np.sin(2 * np.pi * 36 * x) > .3)) * np.sin(np.pi * x / d)
def flap(): d = .08; return norm(bp(noise(d), 400, 3000)) * env_exp(d, .03)
def shimmer(d=2.0):                                   # the crack healing in gold: soft rising glassy tones
    out = np.zeros(int(d * SR))
    for k in range(18):
        at = int(k / 18 * (d - .3) * SR); f = 1500 * 2 ** (k / 12); c = np.sin(2 * np.pi * f * t_(.3)) * env_exp(.3, .08); out[at:at + len(c)] += c
    return norm(out) * np.sin(np.pi * t_(d) / d)
def beep(f, d=.18): x = t_(d); return norm(np.sin(2 * np.pi * f * x)) * np.minimum(1, np.minimum(x / .01, (d - x) / .03))
add(fx, fade(norm(lp(noise(80.0), 300)), 80.0, 1.0), 0, .01, 0)                   # room tone
add(fx, voices(), 0.0, .05, -.15); add(fx, voices(1.3), .08, .04, .15)
add(fx, crack(), 1.4, .32, 0)
for k in np.arange(2.0, 33.0, 1.0): add(fx, tick(), k, .02, .4)                     # a clock in the quiet
for off, pan in [(0, -.3), (.2, .3)]:
    for i in range(5): add(fx, tap(), 7 + 5.2 + off + i * .25, .05, pan)
    for i in range(5): add(fx, tap(), 7 + 8.6 + off + i * .16, .04, pan)
add(fx, click(), 25.3, .06, -.2); add(fx, click(), 25.35, .05, .2)
add(fx, scribble(5.2), 26.0, .03, -.2); add(fx, scribble(5.0), 26.2, .028, .2)
add(fx, rustle(.6), 31.6, .05, 0)
add(fx, creak(), 33.05, .03, -.3); add(fx, creak(), 38.6, .03, .3)
for a, b in [(33.6, 35.0), (36.8, 41.4), (53.6, 57.6), (70.8, 72.8)]:
    for k in np.arange(a, b, .14): add(fx, flap(), k, .035, rng.uniform(-.3, .3))
add(fx, rustle(.4), 36.6, .04, -.2); add(fx, rustle(.6), 49.6, .05, .2); add(fx, rustle(.5), 53.2, .04, .2); add(fx, rustle(.6), 57.8, .05, -.2)
add(fx, shimmer(2.0), 38.6, .03, 0); add(fx, shimmer(2.2), 54.7, .03, 0); add(fx, shimmer(2.6), 72.0, .025, 0)
add(fx, beep(880), 64.2, .03, -.2); add(fx, beep(1320), 64.4, .03, .2)
mix = music[:N] + fx[:len(music[:N])]
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
sf.write(os.path.join(HERE, 'out', 'mix.wav'), mix.astype(np.float32), SR)
print('mix ok', mix.shape)
