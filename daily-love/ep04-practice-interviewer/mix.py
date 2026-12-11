"""Postal Doves, Ep 4, "The Practice Interviewer": an original score composed for this episode (nylon guitar, upright piano,
marimba, pizzicato strings, harp, glockenspiel, strings: CC0 sample sets) plus sound effects synthesised here -> out/mix.wav"""
import os, sys
import numpy as np
import soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.abspath(os.path.join(HERE, '..', '..', '..')))
from core.audio import sampler as S  # noqa: E402
from core.audio.sfx import SR, t_, env_exp, bp, lp, hp, noise, norm, add  # noqa: E402
DUR = 82.0; N = int(DUR * SR); rng = np.random.default_rng(4); S.seed(4)
EV = []
def n(t, inst, p, d, v=.5, pan=0., gain=1., **kw): EV.append(dict(t=t, inst=inst, pitch=p, dur=d, vel=v, pan=pan, gain=gain, **kw))
B = .5                                                     # 120 bpm
PROG = [(43, [67, 71, 74]), (40, [64, 67, 71]), (36, [64, 67, 72]), (38, [66, 69, 74])]   # G, Em, C, D
def bars(t0, t1, prog=PROG):
    i, t = 0, t0
    while t < t1 - .1: yield i, t, prog[i % len(prog)]; i += 1; t += 4 * B
HOOK = [(0, 74, .5), (.5, 76, .5), (1, 79, 1), (2, 78, .5), (2.5, 76, .5), (3, 74, 1)]
# 0-6 hook: rejected; a sad little piano line in E minor
for t, p in [(.3, 71), (1.3, 67), (2.3, 64), (3.3, 66), (4.3, 64)]: n(t, 'upright', p, 1.2, .3, .1)
n(.3, 'cellos', 40, 5.5, .2, .2, attack=1.0)
# 6-20 the paper tie: comic marimba and pizzicato; a sad "3"
for i, t, (r, ch) in bars(6.0, 13.0):
    n(t, 'cellos_pizz', r, .4, .45, -.1); n(t + 1, 'cellos_pizz', r + 7, .4, .4, -.1)
    for k in range(4): n(t + k * B + .25, 'marimba', ch[k % 3] + 12, .25, .3, .2)
for k, p in enumerate([79, 76, 72]): n(13.2 + k * .25, 'marimba', p, .3, .38, .2)
n(13.95, 'bassoon', 43, .9, .45, 0); n(14.0, 'tuba', 31, .9, .3, 0)
for i, t, (r, ch) in bars(14.2, 20.0):
    n(t, 'guitar_nylon', r, 1.8, .4, -.15)
    for k, p in enumerate([ch[0], ch[1], ch[2], ch[1]]): n(t + k * B, 'guitar_nylon', p, .5, .26, .15)
# 20-34 the montage: the guitar strums faster, the hook tune climbs, glockenspiel on each score
for i, t, (r, ch) in bars(20.0, 34.0):
    n(t, 'upright', r, 1.8, .34, -.1); n(t, 'cellos', r, 2.0, .2, .2, attack=.3)
    for k in range(8): n(t + k * B / 2, 'guitar_nylon', ch[k % 3] + (12 if k % 4 == 3 else 0), .3, .3 if k % 2 == 0 else .22, (-1) ** k * .2)
for rep in range(3):
    for dt, p, d in HOOK: n(22.0 + rep * 4.0 + dt, 'violins', p + (0 if rep < 2 else 5), d * .95, .26 + rep * .03, -.15, attack=.08)
for k, t in enumerate([21.5, 24.3, 27.1, 29.9, 32.7]): n(t, 'glockenspiel', 79 + k * 2, .8, .3, .3)
# 34-50 interview day: tense held strings and a clock; the dove: harp and glockenspiel; she stands up
n(34.0, 'violas', 59, 3.6, .2, -.2, attack=.6); n(34.0, 'violas', 60, 3.6, .14, .2, attack=.8); n(34.0, 'cellos', 40, 3.6, .22, 0, attack=.6)
for i in range(3):
    t = 37.6 + i * 1.3
    for k, p in enumerate([67, 71, 74, 79]): n(t + k * .18, 'harp', p, 1.2, .28, (-1) ** k * .25)
for k, p in enumerate([86, 91, 95]): n(40.5 + k * .15, 'glockenspiel', p, 1.2, .28, .3)
for p in [43, 55, 62, 67, 71]: n(40.5, 'violins' if p > 60 else 'cellos', p, 5.5, .26, 0, attack=.5)
for dt, p, d in HOOK: n(42.0 + dt, 'clarinet', p - 12, d * .95, .3, -.1)
for k, p in enumerate([67, 71, 74, 79, 83]): n(46.2 + k * .2, 'marimba', p, .4, .34, .2)
for i, t, (r, ch) in bars(46.2, 50.0):
    n(t, 'guitar_nylon', r, 1.8, .4, -.15)
    for k, p in enumerate([ch[0], ch[1], ch[2], ch[1]]): n(t + k * B, 'guitar_nylon', p, .5, .26, .15)
# 50-64 the interview: the full theme, confident; a big chord on HIRED
for i, t, (r, ch) in bars(50.0, 64.0):
    n(t, 'upright', r, 1.8, .36, -.1); n(t, 'cellos', r, 2.0, .22, .2, attack=.3)
    for k in range(8): n(t + k * B / 2, 'guitar_nylon', ch[k % 3], .3, .28 if k % 2 == 0 else .2, (-1) ** k * .2)
for rep in range(2):
    for dt, p, d in HOOK: n(50.5 + rep * 4.0 + dt, 'violins', p, d * .95, .3, -.15, attack=.08)
for p in [43, 55, 62, 67, 71, 74, 79]: n(57.2, 'violins' if p > 60 else 'cellos', p, 4.0, .34, 0, attack=.05)
for k, p in enumerate([79, 83, 86, 91]): n(57.2 + k * .12, 'glockenspiel', p, 1.6, .32, .3)
# 64-82 celebration; the twist gets a comic bassoon; the dove arrives; a warm G major close
for i, t, (r, ch) in bars(64.0, 70.0):
    n(t, 'cellos_pizz', r, .4, .45, -.1); n(t + 1, 'cellos_pizz', r + 7, .4, .4, -.1)
    for k in range(4): n(t + k * B + .25, 'marimba', ch[k % 3] + 12, .25, .32, .2)
for dt, p, d in HOOK: n(64.5 + dt, 'clarinet', p, d * .95, .3, -.1)
for k, p in enumerate([55, 54, 53, 52]): n(70.2 + k * .22, 'bassoon', p - 12, .25, .5, 0)
n(71.2, 'woodblock', 77, .2, .5, .3)
for i, t, (r, ch) in bars(72.0, 76.0):
    n(t, 'guitar_nylon', r, 1.8, .36, -.15)
    for k, p in enumerate([ch[0], ch[1], ch[2], ch[1]]): n(t + k * B, 'guitar_nylon', p, .5, .24, .15)
for i in range(2):
    for k, p in enumerate([67, 71, 74, 79]): n(76.2 + i * .9 + k * .16, 'harp', p, 1.2, .26, (-1) ** k * .25)
for p in [43, 55, 62, 67, 71, 74]: n(77.0, 'violins' if p > 60 else 'cellos', p, 5.0, .26, 0, attack=.6)
n(77.0, 'upright', 43, 4.0, .34); n(77.0, 'guitar_nylon', 55, 4.0, .3); n(78.4, 'glockenspiel', 91, 2.5, .22, .3)
music = S.render(EV, dur=DUR); music = S.room(music, size=.5, mix=.22)

fx = np.zeros((N, 2), np.float32)
def thump(d=.5): x = t_(d); return norm(np.sin(2 * np.pi * (80 - 30 * x / d) * x) * env_exp(d, .1) + .5 * bp(noise(d), 200, 1500) * env_exp(d, .03))
def page(d=.45): x = t_(d); return norm(bp(noise(d), 1500, 6000)) * np.sin(np.pi * x / d) ** 1.5
def beep(f, d=.16): x = t_(d); return norm(np.sin(2 * np.pi * f * x)) * np.minimum(1, np.minimum(x / .01, (d - x) / .03))
def pop(): d = .12; x = t_(d); return norm(np.sin(2 * np.pi * (500 + 1500 * x / d) * x) * env_exp(d, .04))
def tick(): d = .03; return norm(hp(noise(d), 3500)) * env_exp(d, .005)
def tap(): d = .05; return norm(bp(noise(d), 1500, 5000)) * env_exp(d, .01)
def flap(): d = .08; return norm(bp(noise(d), 400, 3000)) * env_exp(d, .03)
def step(): d = .12; return norm(lp(bp(noise(d), 300, 2500), 1800)) * env_exp(d, .04)
def slide(d=.9): x = t_(d); f = 1200 - 900 * x / d; return norm(np.sin(2 * np.pi * np.cumsum(f) / SR)) * np.sin(np.pi * x / d)   # a falling whistle for his gulp
def murmur(d): x = t_(d); return norm(bp(noise(d), 250, 1200) * (.5 + .5 * np.sin(2 * np.pi * 3.1 * x))) * np.sin(np.pi * x / d)
add(fx, thump(), 1.0, .22, .1); add(fx, page(.6), 1.0, .04, .1)
add(fx, beep(880), 6.2, .03, -.2); add(fx, beep(1320), 6.4, .03, .2); add(fx, pop(), 6.8, .05, 0)
for at in [5.75, 19.75, 33.75, 49.75, 63.75, 22.8, 25.6, 28.4, 31.2]: add(fx, page(), at, .035, rng.uniform(-.3, .3))
for k in np.arange(34.3, 40.4, 1.0): add(fx, tick(), k, .03, .4)
for k in np.arange(37.6, 39.0, .13): add(fx, flap(), k, .035, -.3)
for at in [39.0, 39.18]: add(fx, tap(), at, .07, -.3)
add(fx, page(.5), 40.4, .04, 0)
for k in np.arange(46.2, 47.6, .35): add(fx, step(), k, .05, .2)
add(fx, murmur(5.0), 51.0, .015, .3)
add(fx, thump(.6), 57.2, .28, 0)
for k in range(10): add(fx, pop(), 64.2 + k * .12, .02, rng.uniform(-.5, .5))
add(fx, slide(), 70.3, .03, .3)
for k in np.arange(76.2, 77.4, .13): add(fx, flap(), k, .035, .3)
mix = music[:N] + fx[:len(music[:N])]
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
sf.write(os.path.join(HERE, 'out', 'mix.wav'), mix.astype(np.float32), SR)
print('mix ok', mix.shape)
