"""Postal Doves, Ep 2, "One Whole Roll of Tape": an original playful score composed for this episode (pizzicato strings,
clarinet, bassoon, xylophone, glockenspiel, ukulele, upright bass: CC0 sample sets) plus sound effects synthesised here -> out/mix.wav"""
import os, sys
import numpy as np
import soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.abspath(os.path.join(HERE, '..', '..', '..')))
from core.audio import sampler as S  # noqa: E402
from core.audio.sfx import SR, t_, env_exp, bp, lp, hp, noise, norm, add  # noqa: E402
DUR = 82.0; N = int(DUR * SR); rng = np.random.default_rng(2); S.seed(2)
EV = []
def n(t, inst, p, d, v=.5, pan=0., gain=1., **kw): EV.append(dict(t=t, inst=inst, pitch=p, dur=d, vel=v, pan=pan, gain=gain, **kw))
B = .5                                                   # one beat at 120 bpm; a bar is 2 s
PROG = [(41, [65, 69, 72]), (46, [65, 70, 74]), (48, [64, 67, 72]), (41, [65, 69, 72]), (38, [65, 69, 74]), (46, [65, 70, 74]), (48, [64, 67, 70]), (41, [65, 69, 72])]
def bars(t0, t1):
    i, t = 0, t0
    while t < t1 - .1: yield i, t, PROG[i % 8]; i += 1; t += 4 * B
# the tape tune: a busy little clarinet figure
TUNE = [(0, 72, .5), (.5, 74, .25), (.75, 72, .25), (1, 69, .5), (1.5, 65, .5), (2, 67, .5), (2.5, 69, .25), (2.75, 70, .25), (3, 72, 1)]
def oompah(t0, t1, vol=1.):
    for i, t, (r, ch) in bars(t0, t1):
        for k in range(4):
            if k % 2 == 0: n(t + k * B, 'upright', r if k == 0 else r + 7, .45, .5 * vol, -.1)
            else:
                for p in ch: n(t + k * B, 'violins_pizz', p, .3, .26 * vol, .15)
# 0-6 hook
oompah(0.0, 6.0)
for dt, p, d in TUNE: n(.5 + dt, 'clarinet', p, d * .9, .42, -.15)
n(4.0, 'bassoon', 53, .45, .5, .1); n(4.5, 'bassoon', 48, .9, .5, .1)
# 6-16 wrapping and wrapping: the tune again, busier, a xylophone joins; a proud little fanfare when he pats it
oompah(6.0, 13.0)
for rep in range(2):
    for dt, p, d in TUNE: n(6.5 + rep * 4 * B * 2 + dt, 'clarinet' if rep == 0 else 'xylophone', p + 12 * rep, d * .9, .4, -.15 + .3 * rep)
for k, p in enumerate([65, 69, 72, 77]): n(13.2 + k * .16, 'xylophone', p + 12, .4, .4, .2)
n(13.84, 'violins_pizz', 77, .4, .4); n(13.84, 'cellos_pizz', 41, .6, .45)
n(14.4, 'ukulele', 65, 1.2, .3, -.2); n(14.4, 'ukulele', 69, 1.2, .3, -.2); n(14.4, 'ukulele', 72, 1.2, .3, -.2)
# 16-32 the Postal Dove: soft flute; a two-note question on xylophone; the bassoon strains; then the flight theme on strings
for k, (p, d) in enumerate([(77, .5), (76, .5), (74, 1.0)]): n(16.2 + k * .5, 'flute', p, d, .3, .2)
for t in [18.6, 19.6]: n(t, 'xylophone', 72, .3, .4, .2); n(t + .25, 'xylophone', 79, .5, .4, .2)
for k in range(8): n(21.4 + k * .28, 'bassoon', 41 + (k % 2) * 1, .26, .45 + .03 * k, 0)
for k, p in enumerate([53, 57, 60, 65]): n(23.6 + k * .45, 'bassoon', p, .45, .5, 0)
for i, t, (r, ch) in bars(25.8, 32.0):
    n(t, 'cellos', r, 2.0, .3, .2, attack=.3); n(t, 'violas', ch[0], 2.0, .2, -.1, attack=.4)
    for k, p in enumerate([ch[0], ch[1], ch[2], ch[1]] * 2): n(t + k * .25, 'violins_pizz', p + 12, .25, .22, (-1) ** k * .2)
for dt, p, d in TUNE: n(26.3 + dt * 1.25, 'flute', p + 12, d * 1.1, .34, -.1)
for dt, p, d in TUNE: n(28.8 + dt * 1.0, 'violins', p, d * .95, .3, -.15, attack=.1)
# 32-42 the verandah: rain and ukulele; a thump; she laughs (glockenspiel giggle); tea shared
for i, t, (r, ch) in bars(32.0, 42.0):
    for k, p in enumerate([ch[0], ch[1], ch[2], ch[1]]):
        if not (34.4 < t + k * B < 35.4): n(t + k * B, 'ukulele', p, .45, .32, -.15)
    n(t, 'upright', r, 1.0, .36, .1)
n(34.52, 'cellos_pizz', 36, .8, .6, 0); n(34.52, 'bassoon', 41, .6, .5, 0)
for k, p in enumerate([84, 86, 84, 86, 88, 86, 84]): n(36.3 + k * .22, 'glockenspiel', p, .25, .26, .3)
for k, p in enumerate([77, 81, 84]): n(40.4 + k * .14, 'vibraphone', p, 1.4, .3, .2)
# 42-58 four minutes of unwrapping: the tune keeps going round, a bit faster, clock ticks; then a tidy cadence
oompah(42.0, 52.0, .9)
for rep in range(5):
    inst = ['clarinet', 'xylophone', 'flute', 'clarinet', 'xylophone'][rep]
    for dt, p, d in TUNE: n(42.3 + rep * 2.0 + dt * .5, inst, p + (12 if inst != 'clarinet' else 0), d * .45, .36, (-1) ** rep * .2)
n(52.5, 'woodblock', 72, .2, .5, -.2)
for k, p in enumerate([79, 76, 72]): n(52.6 + k * .2, 'xylophone', p, .4, .4, .2)
for p in [41, 65, 69, 72]: n(53.2, 'cellos' if p < 50 else 'violins', p, 4.0, .24, 0, attack=.5)
n(53.2, 'ukulele', 65, 2.0, .3); n(55.2, 'ukulele', 70, 2.0, .3)
# 58-68 the note: tender harp and strings; a warm chord when she holds it to her heart
for i, t, (r, ch) in bars(58.0, 68.0):
    for k, p in enumerate([r + 12, ch[0], ch[1], ch[2], ch[1] + 12, ch[2], ch[1], ch[0]]): n(t + k * B * .5, 'harp', p, .9, .26, (-1) ** k * .2)
    n(t, 'cellos', r, 2.0, .24, .2, attack=.6)
for k, p in enumerate([72, 74, 76, 77]): n(60.8 + k * .2, 'glockenspiel', p + 12, .6, .22, .2)
for dt, p, d in TUNE: n(61.8 + dt * 1.4, 'violins', p, d * 1.35, .28, -.15, attack=.2)
for p in [41, 53, 65, 69, 72, 77]: n(64.2, 'violins' if p > 60 else 'cellos', p, 3.6, .3, 0, attack=.3)
# 68-82 her reply: a cheeky fanfare, a woodblock "!", tiptoe pizzicato, a giant bwomp, then a closing cadence
for k, p in enumerate([65, 69, 72, 77, 81]): n(68.3 + k * .12, 'xylophone', p, .5, .42, (-1) ** k * .2)
n(68.9, 'violins_pizz', 77, .4, .45); n(68.9, 'cellos_pizz', 41, .6, .5)
n(69.6, 'woodblock', 77, .2, .6, .3); n(69.75, 'woodblock', 77, .2, .5, .3)
for k in range(8): n(71.0 + k * .25, 'cellos_pizz' if k % 2 == 0 else 'violins_pizz', [53, 65, 55, 67, 57, 69, 58, 70][k], .25, .38, .3)
n(73.95, 'bassoon', 41, 1.4, .6, 0); n(73.95, 'tuba', 29, 1.4, .5, 0)
for t in [75.3, 75.7]: n(t, 'xylophone', 72, .3, .4, .3); n(t + .2, 'xylophone', 79, .5, .4, .3)
for k, p in enumerate([72, 74, 76, 77]): n(76.4 + k * .25, 'clarinet', p, .3 if k < 3 else 1.6, .36, -.1)
for p in [41, 53, 65, 69, 72]: n(77.4, 'violins' if p > 60 else 'cellos', p, 4.4, .26, 0, attack=.4)
for k, p in enumerate([65, 69, 72, 77, 81]): n(77.4 + k * .15, 'harp', p, 3.0, .28, (-1) ** k * .2)
n(77.4, 'upright', 41, 2.0, .4); n(79.2, 'glockenspiel', 89, 2.0, .2, .3)
music = S.render(EV, dur=DUR); music = S.room(music, size=.5, mix=.2)

fx = np.zeros((N, 2), np.float32)
def fade(x, d, a=.4): return x * np.minimum(1, np.minimum(t_(d) / a, (d - t_(d)) / a))
def tape(d=.7):                                      # tape pulled off a roll: a ripping screech
    x = t_(d); f = 1400 + 900 * x / d; s = bp(noise(d), 900, 7000) * (.6 + .4 * np.sign(np.sin(2 * np.pi * np.cumsum(f / 6) / SR)))
    return norm(s * np.sin(np.pi * x / d) ** .5)
def rustle(d=.5): x = t_(d); return norm(bp(noise(d), 1500, 7000) * (.5 + .5 * np.abs(np.sin(2 * np.pi * 14 * x)))) * np.sin(np.pi * x / d)
def thump(d=.5): x = t_(d); return norm(np.sin(2 * np.pi * (70 - 30 * x / d) * x) * env_exp(d, .12) + .3 * lp(noise(d), 300) * env_exp(d, .05))
def clink(f=2400): d = .5; x = t_(d); return norm(np.sin(2 * np.pi * f * x) * env_exp(d, .08) + .5 * np.sin(2 * np.pi * f * 2.7 * x) * env_exp(d, .04))
def flap(): d = .08; return norm(bp(noise(d), 400, 3000)) * env_exp(d, .03)
def tick(): d = .03; return norm(hp(noise(d), 3000)) * env_exp(d, .006)
def creak(): d = .6; x = t_(d); f = 260 + 70 * np.sin(2 * np.pi * 3 * x); return norm(np.sin(2 * np.pi * np.cumsum(f) / SR) * (np.sin(2 * np.pi * 40 * x) > .3)) * np.sin(np.pi * x / d)
def wipe(d=.4): x = t_(d); return norm(bp(noise(d), 1200, 6000)) * np.sin(np.pi * x / d) ** 1.5
def horn(d=1.6): x = t_(d); s = sum(np.sin(2 * np.pi * f * x) / (k + 1) for k, f in enumerate([110, 220, 330, 440])); return norm(lp(s, 900)) * np.minimum(1, np.minimum(x / .15, (d - x) / .4))
def rain(d, lo=1500, hi=8000):
    s = bp(noise(d), lo, hi) * .5
    for _ in range(int(d * 22)):                       # drops on the tin roof
        at = int(rng.uniform(0, d - .05) * SR); c = np.sin(2 * np.pi * rng.uniform(1800, 3600) * t_(.03)) * env_exp(.03, .006); s[at:at + len(c)] += c * rng.uniform(.3, 1)
    return fade(norm(s), d)
def pop(): d = .15; x = t_(d); return norm(np.sin(2 * np.pi * (400 + 1600 * x / d) * x) * env_exp(d, .05))
# his room: a quiet night hum
add(fx, fade(norm(lp(noise(25.8), 400)), 25.8, 1.0), 0, .012, 0)
for k in np.arange(.15, 6, 1.5): add(fx, tape(), k, .05, .2)
for k in np.arange(6.2, 13.0, .55): add(fx, tape(.45) if rng.random() < .6 else rustle(), k + rng.uniform(0, .1), .045, rng.uniform(-.3, .3))
for k in np.arange(13.4, 14.4, .2): add(fx, thump(.2), k, .05, .2)        # pat pat pat
add(fx, creak(), 16.05, .03, .3)
for a, b in [(16.0, 17.2), (21.4, 23.6), (23.6, 25.7), (26.0, 27.6), (29.2, 32.0)]:
    for k in np.arange(a, b, .11 if 21 < a < 24 else .15): add(fx, flap(), k, .035, rng.uniform(-.3, .3))
add(fx, horn(), 27.0, .04, -.2)
add(fx, rain(52.0), 30.0, .05, 0)                                               # rain from the tea hills to the end
add(fx, thump(), 34.5, .2, 0); add(fx, clink(2600), 34.56, .06, -.2); add(fx, clink(2200), 34.7, .05, .2)
add(fx, clink(2400), 40.4, .05, 0)
for k in np.arange(42.6, 52.0, .5): add(fx, tape(.4) if rng.random() < .5 else rustle(.4), k + rng.uniform(0, .15), .04, rng.uniform(-.4, .4))
for k in np.arange(42.0, 52.0, .125): add(fx, tick(), k, .025, .5)             # the clock races
add(fx, pop(), 52.5, .06, -.2)
add(fx, rustle(.6), 60.8, .04, .1)
for k in np.arange(68.3, 69.0, .3): add(fx, tape(.3), k, .035, -.2)
for at in [5.75, 15.65, 25.65, 31.65, 41.65, 57.65, 67.65, 73.75]: add(fx, wipe(), at, .035, rng.uniform(-.3, .3))
mix = music[:N] + fx[:len(music[:N])]
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
sf.write(os.path.join(HERE, 'out', 'mix.wav'), mix.astype(np.float32), SR)
print('mix ok', mix.shape)
