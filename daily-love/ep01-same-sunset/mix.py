"""Daily Love Story, Ep 1, "The Same Sunset": an original gentle score composed for this episode
(upright piano, nylon guitar, harp, strings, glockenspiel: all CC0 sample sets) plus synthesised sound effects
(clock, typing, wind, snow steps, water, evening birds, shutter, phone buzz, spark chimes) -> out/mix.wav"""
import os, sys
import numpy as np
import soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__))
LIB = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
sys.path.insert(0, LIB)
from core.audio import sampler as S  # noqa: E402
from core.audio.sfx import SR, t_, env_exp, bp, lp, hp, noise, norm, add  # noqa: E402
DUR = 78.0; N = int(DUR * SR); rng = np.random.default_rng(101); S.seed(7)
EV = []
def n(t, inst, p, d, v=.5, pan=0., gain=1., **kw): EV.append(dict(t=t, inst=inst, pitch=p, dur=d, vel=v, pan=pan, gain=gain, **kw))
BAR = 2.5  # 4 beats of .625 s (96 bpm feel, played slowly)
# D major: D, A/C#, Bm, G, then Em, G, A, D
PROG = [(50, [62, 66, 69]), (49, [61, 64, 69]), (47, [62, 66, 71]), (43, [62, 67, 71]), (40, [59, 64, 67]), (43, [62, 67, 71]), (45, [61, 64, 69]), (50, [62, 66, 69])]
def bars(t0, t1):
    i, t = 0, t0
    while t < t1 - .1: yield i, t, PROG[i % 8]; i += 1; t += BAR
# 0-5 hook: lonely piano tones over a cold string pad
for p, t in [(74, .3), (73, 1.55), (71, 2.8), (69, 4.05)]: n(t, 'upright', p, 1.2, .38, .1)
n(.2, 'violas', 62, 4.8, .2, -.2, attack=1.2); n(.2, 'cellos', 50, 4.8, .22, .2, attack=1.2)
# 5-15 office: nylon guitar arpeggios (time passing), soft cello
for i, t, (r, ch) in bars(5.0, 15.0):
    n(t, 'guitar_nylon', r, 2.2, .42, -.15)
    for k, p in enumerate([ch[0], ch[1], ch[2], ch[1], ch[2] + 12 - 12 * (i % 2), ch[1], ch[2], ch[1]]): n(t + k * .3125, 'guitar_nylon', p, .6, .26 + .05 * (k == 0), .15)
    n(t, 'cellos', r, 2.4, .18, .2, attack=.6)
for p, t in [(69, 11.6), (66, 12.4), (64, 13.2), (62, 14.0)]: n(t, 'upright', p, .9, .3, 0)   # the sigh
# 15-25 the walk: piano theme (original), guitar under it
THEME = [(0, 66, .625), (.625, 69, .625), (1.25, 74, 1.25), (2.5, 73, .625), (3.125, 71, .625), (3.75, 69, 1.25), (5.0, 71, .625), (5.625, 69, .625),
         (6.25, 66, 1.25), (7.5, 64, .625), (8.125, 66, .625), (8.75, 69, 1.25)]
for i, t, (r, ch) in bars(15.0, 25.0):
    n(t, 'upright', r, 2.3, .3, -.1); n(t + 1.25, 'upright', ch[0], 1.2, .22, .1)
for dt, p, d in THEME: n(15.6 + dt, 'upright', p, d * .95, .42, .05)
for k, p in enumerate([81, 86, 90]): n(22.2 + k * .25, 'glockenspiel', p, 1.0, .3, .3)         # the first star
# 25-36 her hills: warmer, strings and guitar, theme on violins
for i, t, (r, ch) in bars(25.0, 36.0):
    n(t, 'guitar_nylon', r, 2.2, .4, -.2)
    for k, p in enumerate([ch[0], ch[1], ch[2], ch[1]] * 2): n(t + k * .3125, 'guitar_nylon', p + 12 * (k in (2, 6)), .5, .24, .2)
    n(t, 'cellos', r, 2.5, .26, .2, attack=.5); n(t, 'violas', ch[1], 2.5, .18, -.2, attack=.6)
for dt, p, d in THEME[:8]: n(26.0 + dt, 'violins', p, d * .98, .32, -.1, attack=.12)
for k, p in enumerate([74, 78, 81, 86, 90]): n(31.2 + k * .16, 'harp', p, 1.4, .38, .25)     # she sends it
# 36-46 phone: arrival, glow, the theme answered
for k, p in enumerate([86, 90, 93]): n(37.5 + k * .12, 'glockenspiel', p, 1.2, .35, .2)
for i, t, (r, ch) in bars(38.6, 46.0):
    n(t, 'upright', r, 2.3, .32, -.1)
    for k, p in enumerate([ch[0], ch[2], ch[1] + 12, ch[2]]): n(t + k * .625, 'upright', p, .9, .24, .1)
    n(t, 'violins', ch[2] + 12, 2.5, .2, -.25, attack=.8); n(t, 'cellos', r, 2.5, .26, .2, attack=.6)
for dt, p, d in THEME[:6]: n(39.2 + dt, 'glockenspiel', p + 12, d * .9, .22, .3)
# 46-57 two sides of one sky: the full theme, harp and strings
for i, t, (r, ch) in bars(46.0, 57.0):
    for k, p in enumerate([r + 12, ch[0], ch[1], ch[2], ch[1] + 12, ch[2], ch[1], ch[0]]): n(t + k * .3125, 'harp', p, 1.0, .3, (-1) ** k * .2)
    n(t, 'cellos', r, 2.5, .3, .2, attack=.4); n(t, 'violas', ch[0], 2.5, .2, -.1, attack=.5)
for dt, p, d in THEME: n(46.6 + dt, 'violins', p + 12, d * .98, .34, -.15, attack=.1)
# 57-68 his answer and her smile: guitar, then piano and glock
for i, t, (r, ch) in bars(57.0, 62.6):
    for k, p in enumerate([ch[0], ch[1], ch[2], ch[1]] * 2): n(t + k * .3125, 'guitar_nylon', p, .5, .25, .15)
    n(t, 'guitar_nylon', r, 2.2, .38, -.2)
for k, p in enumerate([86, 93]): n(59.0 + k * .1, 'glockenspiel', p, .8, .3, .2)                  # his photo of the star
for k, p in enumerate([74, 78, 81, 86]): n(61.0 + k * .18, 'harp', p, 1.2, .32, -.2)            # it flies
for i, t, (r, ch) in bars(62.6, 68.0):
    n(t, 'upright', r, 2.3, .32, -.1); n(t, 'cellos', r, 2.5, .28, .2, attack=.5); n(t, 'violins', ch[2] + 12, 2.5, .22, -.25, attack=.6)
for k, p in enumerate([90, 86, 93]): n(63.7 + k * .15, 'glockenspiel', p, 1.2, .34, .25)        # it arrives
for dt, p, d in THEME[:6]: n(64.0 + dt, 'upright', p + 12, d * .9, .34, .05)
# 68-78 closing: the theme's last phrase resolves on D, held
for dt, p, d in THEME[6:]: n(68.4 + dt - 5.0 + 1.0, 'violins', p + 12, d * .98, .3, -.1, attack=.15)
for t, (r, ch) in [(68.4, PROG[4]), (70.9, PROG[6])]: n(t, 'harp', r, 2.4, .32, 0); [n(t + k * .3, 'harp', p + 12, 1.5, .26, .2) for k, p in enumerate(ch)]
for p in [50, 57, 62, 66, 69, 74]: n(73.4, 'violins' if p > 60 else 'cellos', p, 4.0, .28, 0, attack=.6)
for k, p in enumerate([62, 66, 69, 74, 78]): n(73.4 + k * .2, 'harp', p, 3.0, .3, (-1) ** k * .2)
n(73.4, 'upright', 50, 4.0, .35); n(75.4, 'glockenspiel', 86, 2.0, .25, .3)
music = S.render(EV, dur=DUR); music = S.room(music, size=.7, mix=.28)

# ---------- sound effects (all synthesised here) ----------
fx = np.zeros((N, 2), np.float32)
def amb(d, lo, hi, g=1.): x = t_(d); return norm(bp(noise(d), lo, hi)) * np.minimum(1, np.minimum(x / .8, (d - x) / .8)) * g
add(fx, amb(15.5, 150, 900), 0.0, .05, 0)                           # cold harbour air
add(fx, amb(10.0, 300, 2500), 5.0, .015, 0)                         # office room tone
add(fx, amb(10.6, 120, 800), 15.0, .07, 0); add(fx, amb(5.8, 120, 800), 57.0, .06, 0)   # wind
def lap(): d = 1.4; x = t_(d); return norm(lp(noise(d), 600)) * np.sin(np.pi * x / d) ** 2
for at in np.arange(.4, 5, 1.3): add(fx, lap(), at, .05, rng.uniform(-.5, .5))
for at in np.arange(15.4, 25, 1.5): add(fx, lap(), at, .04, rng.uniform(-.5, .5))
def tick(): d = .03; return norm(hp(noise(d), 2500)) * env_exp(d, .004)
for k in range(40): add(fx, tick(), 5.2 + k * .25, .05 * (1 - k / 50), .5)    # the fast clock
def key(): d = .04; return norm(bp(noise(d), 1500, 5000)) * env_exp(d, .006)
for k in range(48): add(fx, key(), 5.3 + k * .13 + rng.uniform(0, .05), .035, -.2)
def step(): d = .16; return norm(lp(bp(noise(d), 300, 2500), 1800)) * env_exp(d, .05)   # soft snow crunch
for k in range(12): add(fx, step(), 15.15 + k * .52, .07, -.3 + k * .03)
def bird(): d = .35; x = t_(d); f = 2600 + 800 * np.sin(2 * np.pi * 9 * x); return norm(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * x / d) ** 2)
for at in [25.6, 26.4, 27.9, 33.0, 34.1]: add(fx, bird(), at, .025, rng.uniform(-.6, .6))
def shutter(): d = .12; a = hp(noise(.05), 1500) * env_exp(.05, .01); b = np.zeros(int(d * SR)); b[:len(a)] += a; s = int(.06 * SR); b[s:s + len(a)] += a * .7; return norm(b)
add(fx, shutter(), 29.1, .12, .2); add(fx, shutter(), 59.0, .12, .2)
def whoosh(d=2.0): x = t_(d); f = 400 + 3000 * x / d; return norm(bp(noise(d), 600, 4000)) * np.sin(np.pi * x / d) ** 2
add(fx, whoosh(3.0), 31.2, .05, -.4); add(fx, whoosh(1.6), 36.0, .05, .3); add(fx, whoosh(1.5), 61.0, .05, .4); add(fx, whoosh(1.2), 62.6, .045, -.2)
def buzz(): d = .9; x = t_(d); return norm(np.sin(2 * np.pi * 150 * x) * (np.sin(2 * np.pi * 3 * x) > -.2)) * env_exp(d, .8)
add(fx, buzz(), 37.6, .06, .1)
def twinkle(d=1.0):
    out = np.zeros(int(d * SR))
    for k in range(14): s = int(rng.uniform(0, d - .05) * SR); c = np.sin(2 * np.pi * rng.uniform(3000, 6000) * t_(.04)) * env_exp(.04, .01); out[s:s + len(c)] += c * rng.uniform(.3, 1)
    return norm(out) * np.exp(-t_(d) / d * 2)
for at in [22.2, 38.6, 49.5, 63.7, 69.0]: add(fx, twinkle(), at, .04, rng.uniform(-.4, .4))
def page(): d = .6; x = t_(d); return norm(bp(noise(d), 1500, 6000)) * np.sin(np.pi * x / d) ** 1.5
for at in [4.6, 14.6, 24.6, 35.6, 45.6, 56.6, 62.3, 67.6]: add(fx, page(), at, .03, rng.uniform(-.4, .4))
mix = music[:N] + fx[:len(music[:N])]
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
sf.write(os.path.join(HERE, 'out', 'mix.wav'), mix.astype(np.float32), SR)
print('mix ok', mix.shape, float(np.abs(mix).max()))
