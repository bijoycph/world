"""Postal Doves, Ep 1, "41 Sunsets": an original score composed for this episode (upright piano, nylon guitar, harp,
strings, glockenspiel: CC0 sample sets) plus sound effects synthesised here -> out/mix.wav"""
import os, sys
import numpy as np
import soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.abspath(os.path.join(HERE, '..', '..', '..')))
from core.audio import sampler as S  # noqa: E402
from core.audio.sfx import SR, t_, env_exp, bp, lp, hp, noise, norm, add  # noqa: E402
DUR = 81.0; N = int(DUR * SR); rng = np.random.default_rng(41); S.seed(41)
EV = []
def n(t, inst, p, d, v=.5, pan=0., gain=1., **kw): EV.append(dict(t=t, inst=inst, pitch=p, dur=d, vel=v, pan=pan, gain=gain, **kw))
BAR = 2.5
PROG = [(50, [62, 66, 69]), (49, [61, 64, 69]), (47, [62, 66, 71]), (43, [62, 67, 71]), (40, [59, 64, 67]), (43, [62, 67, 71]), (45, [61, 64, 69]), (50, [62, 66, 69])]
def bars(t0, t1, b=BAR):
    i, t = 0, t0
    while t < t1 - .1: yield i, t, PROG[i % 8]; i += 1; t += b
THEME = [(0, 66, .625), (.625, 69, .625), (1.25, 74, 1.25), (2.5, 73, .625), (3.125, 71, .625), (3.75, 69, 1.25), (5.0, 71, .625), (5.625, 69, .625),
         (6.25, 66, 1.25), (7.5, 64, .625), (8.125, 66, .625), (8.75, 69, 1.25)]
# 0-6 hook: cold, sparse
for p, t in [(74, .2), (73, 1.4), (71, 2.6), (66, 3.9), (64, 4.9)]: n(t, 'upright', p, 1.3, .36, .1)
n(.1, 'violas', 59, 5.8, .2, -.2, attack=1.0); n(.1, 'cellos', 47, 5.8, .22, .2, attack=1.0)
# 6-17 the sunset bank: warm guitar; a little glockenspiel giggle when she laughs; harp as the card drops in
for i, t, (r, ch) in bars(6.0, 17.0):
    n(t, 'guitar_nylon', r, 2.2, .42, -.15)
    for k, p in enumerate([ch[0], ch[1], ch[2], ch[1]] * 2): n(t + k * .3125, 'guitar_nylon', p + 12 * (k in (2, 6)), .5, .25, .15)
    n(t, 'cellos', r, 2.5, .22, .2, attack=.6)
for k, p in enumerate([86, 88, 86, 88, 90]): n(7.3 + k * .18, 'glockenspiel', p, .3, .25, .3)
for dt, p, d in THEME[:6]: n(11.9 + dt, 'violins', p, d * .98, .3, -.1, attack=.12)
for k, p in enumerate([74, 78, 81, 86]): n(14.2 + k * .12, 'harp', p, 1.2, .36, .2)
# 17-31 the race: alarm, then quick playful guitar and pizzicato-like harp; a slide down for the slip; clouds take the sun
for i, t, (r, ch) in bars(20.0, 31.0, 1.25):
    if i % 2 == 0: n(t, 'guitar_nylon', r, 1.2, .45, -.2)
    for k, p in enumerate([ch[0], ch[2], ch[1], ch[2]]): n(t + k * .3125, 'harp' if i % 2 else 'guitar_nylon', p + 12, .3, .3, (-1) ** k * .2)
for k in range(8): n(26.6 + k * .09, 'glockenspiel', 93 - k * 2, .2, .3, .3)
for p in [62, 59, 55]: n(29.2, 'violas', p, 2.0, .2, 0, attack=.5)
# 31-40 cloudy: almost nothing; a falling piano line
for p, t in [(69, 33.0), (66, 34.0), (64, 35.0), (62, 36.4), (61, 37.6)]: n(t, 'upright', p, 1.4, .32, 0)
n(33.0, 'cellos', 43, 6.5, .2, .2, attack=1.2); n(33.0, 'violas', 59, 6.5, .14, -.2, attack=1.4)
# 40-55 the Postal Dove: soft harp, then the full theme on strings as it flies; a big warm chord when the tin opens
for i, t, (r, ch) in bars(40.0, 44.2):
    for k, p in enumerate([r + 12, ch[0], ch[1], ch[2]] * 2): n(t + k * .3125, 'harp', p, .9, .28, (-1) ** k * .2)
for i, t, (r, ch) in bars(44.2, 50.0):
    n(t, 'cellos', r, 2.5, .32, .2, attack=.3); n(t, 'violas', ch[0], 2.5, .22, -.1, attack=.4)
    for k, p in enumerate([r + 12, ch[0], ch[1], ch[2], ch[1] + 12, ch[2], ch[1], ch[0]]): n(t + k * .3125, 'harp', p, .9, .26, (-1) ** k * .2)
for dt, p, d in THEME[:9]: n(44.4 + dt * .66, 'violins', p + 12, d * .66, .36, -.15, attack=.08)
for p in [50, 57, 62, 66, 69, 74]: n(52.1, 'violins' if p > 60 else 'cellos', p, 3.0, .3, 0, attack=.2)
for k, p in enumerate([74, 78, 81, 86, 90, 93]): n(52.1 + k * .1, 'glockenspiel' if k > 2 else 'harp', p, 1.6, .34, (-1) ** k * .3)
# 55-70 payback: piano theme with strings; the city pull-out
for i, t, (r, ch) in bars(56.0, 71.0):
    n(t, 'upright', r, 2.3, .32, -.1)
    for k, p in enumerate([ch[0], ch[2], ch[1] + 12, ch[2]]): n(t + k * .625, 'upright', p, .9, .22, .1)
    n(t, 'cellos', r, 2.5, .24, .2, attack=.6); n(t, 'violins', ch[2] + 12, 2.5, .18 + .08 * (t > 65), -.25, attack=.8)
for dt, p, d in THEME: n(56.6 + dt, 'upright', p + 12, d * .9, .34, .05)
# 70-80 closing: resolve on D
for t, (r, ch) in [(71.0, PROG[4]), (73.5, PROG[6])]:
    n(t, 'harp', r, 2.4, .3, 0)
    for k, p in enumerate(ch): n(t + k * .3, 'harp', p + 12, 1.5, .26, .2)
for p in [50, 57, 62, 66, 69, 74]: n(76.0, 'violins' if p > 60 else 'cellos', p, 4.5, .26, 0, attack=.6)
for k, p in enumerate([62, 66, 69, 74, 78]): n(76.0 + k * .2, 'harp', p, 3.0, .28, (-1) ** k * .2)
n(76.0, 'upright', 50, 4.5, .34); n(77.8, 'glockenspiel', 86, 2.0, .22, .3)
music = S.render(EV, dur=DUR); music = S.room(music, size=.7, mix=.28)

fx = np.zeros((N, 2), np.float32)
def amb(d, lo, hi): x = t_(d); return norm(bp(noise(d), lo, hi)) * np.minimum(1, np.minimum(x / .8, (d - x) / .8))
add(fx, amb(6.2, 300, 2500), 0, .015, 0); add(fx, amb(5.6, 300, 2500), 17.0, .015, 0); add(fx, amb(9.6, 300, 2500), 56.0, .012, 0)
add(fx, amb(8.1, 120, 800), 23.1, .06, 0); add(fx, amb(9.2, 120, 800), 31.0, .08, 0); add(fx, amb(5.6, 120, 800), 49.6, .07, 0)
def squeak(d=1.3):                                   # a finger on frosted glass
    x = t_(d); f = 1900 + 500 * np.sin(2 * np.pi * 1.3 * x); return norm(np.sin(2 * np.pi * np.cumsum(f) / SR) * (.5 + .5 * np.sin(2 * np.pi * 23 * x)) * np.sin(np.pi * x / d))
add(fx, squeak(), 2.5, .03, .2)
def shutter(): d = .12; a = hp(noise(.05), 1500) * env_exp(.05, .01); b = np.zeros(int(d * SR)); b[:len(a)] += a; s = int(.06 * SR); b[s:s + len(a)] += a * .7; return norm(b)
add(fx, shutter(), 9.75, .12, .2)
def clink(f=2400): d = .5; x = t_(d); return norm(np.sin(2 * np.pi * f * x) * env_exp(d, .08) + .5 * np.sin(2 * np.pi * f * 2.7 * x) * env_exp(d, .04))
for at in [11.85, 16.4, 52.0]: add(fx, clink(), at, .05, 0)
def flap(): d = .08; return norm(bp(noise(d), 400, 3000)) * env_exp(d, .03)
add(fx, flap(), 14.25, .05, 0)
def bell(d=1.2):                                     # the alarm clock
    x = t_(d); s = np.sin(2 * np.pi * 2300 * x) + .6 * np.sin(2 * np.pi * 3100 * x); return norm(s * (np.sin(2 * np.pi * 18 * x) > 0)) * np.minimum(1, (d - x) / .1)
add(fx, bell(), 18.6, .05, .4)
def step(): d = .12; return norm(lp(bp(noise(d), 300, 2500), 1800)) * env_exp(d, .04)
for k in range(13): add(fx, step(), 19.9 + k * .2, .05, .3)
for k in np.arange(23.2, 31.0, .3):
    if not 26.6 < k < 27.6: add(fx, step(), k, .06, -.3 + (k - 22.5) * .07)
for k in np.arange(31.0, 33.0, .3): add(fx, step(), k, .06, -.2)
def slide(d=.8): x = t_(d); return norm(bp(noise(d), 1500, 6000)) * np.sin(np.pi * x / d)
add(fx, slide(), 26.7, .05, 0)
for k in range(8): add(fx, flap(), 27.0 + k * .09, .05, .5)                       # the gull flaps off
def creak(): d = .6; x = t_(d); f = 220 + 60 * np.sin(2 * np.pi * 3 * x); return norm(np.sin(2 * np.pi * np.cumsum(f) / SR) * (np.sin(2 * np.pi * 40 * x) > .3)) * np.sin(np.pi * x / d)
add(fx, creak(), 35.2, .025, .2)
for a, b in [(40.2, 42.0), (42.6, 44.3), (49.6, 51.5)]:
    for k in np.arange(a, b, .14): add(fx, flap(), k, .04, rng.uniform(-.3, .3))
def whoosh(d=2.0): x = t_(d); return norm(bp(noise(d), 600, 4000)) * np.sin(np.pi * x / d) ** 2
add(fx, whoosh(5.0), 44.4, .04, 0)
def twinkle(d=1.2):
    out = np.zeros(int(d * SR))
    for k in range(16): s = int(rng.uniform(0, d - .05) * SR); c = np.sin(2 * np.pi * rng.uniform(3000, 6000) * t_(.04)) * env_exp(.04, .01); out[s:s + len(c)] += c * rng.uniform(.3, 1)
    return norm(out) * np.exp(-t_(d) / d * 2)
for at in [52.2, 72.2]: add(fx, twinkle(), at, .05, 0)
def tape(): d = .18; x = t_(d); return norm(bp(noise(d), 800, 5000)) * np.sin(np.pi * x / d) * (1 + .5 * np.sin(2 * np.pi * 90 * x))
for k in np.linspace(56.8, 63.6, 12): add(fx, tape(), k, .035, rng.uniform(-.4, .4))
def page(): d = .6; x = t_(d); return norm(bp(noise(d), 1500, 6000)) * np.sin(np.pi * x / d) ** 1.5
for at in [5.6, 11.4, 16.6, 22.7, 30.6, 39.6, 44.0, 49.4, 55.6, 65.3, 70.6]: add(fx, page(), at, .03, rng.uniform(-.4, .4))
mix = music[:N] + fx[:len(music[:N])]
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
sf.write(os.path.join(HERE, 'out', 'mix.wav'), mix.astype(np.float32), SR)
print('mix ok', mix.shape)
