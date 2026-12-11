// ep03.js: Postal Doves, Episode 3: "After the Fight". Vertical 1080x1920, dark minimal split screen.
// Top half: the Boy's room in the harbour city. Bottom half: the Girl's room in the tea town. A crack splits the screen
// after their fight; the Postal Dove carries their notes across it, and the crack heals in gold.
window.DUR = 80;

function hisRoom(c, o = {}) {
  stage(c, W, 960); spot(c, o.sx ?? 760, 0, 820, 130, 540, o.spot ?? 1, o.warm || 0);
  win(c, 120, 340, 280, 260, harbourView, o.open || 0); ln(c, [[0, 820], [W, 820]], 2, LINE2);
  nightstand(c, 505, 700, 110); lamp(c, 505, 700, o.lamp || 0); bed(c, 600, 1000, 700, 820, true);
  label(c, 'HIM  ' + (o.time || '11:02 PM'), 1036, 318, 'right', o.lab ?? 1);
}
function herRoom(c, o = {}) {
  stage(c, W, 960); spot(c, o.sx ?? 320, 0, 820, 130, 540, o.spot ?? 1, o.warm || 0);
  win(c, 680, 340, 280, 260, hillView, o.open || 0); ln(c, [[0, 820], [W, 820]], 2, LINE2);
  nightstand(c, 575, 700, 110); lamp(c, 575, 700, o.lamp || 0); bed(c, 80, 480, 700, 820, false);
  label(c, 'HER  ' + (o.time || '11:02 PM'), 44, 318, 'left', o.lab ?? 1);
}
function half(c, which, fn) { c.save(); const oy = which ? 960 : 0; c.beginPath(); c.rect(0, oy, W, 960); c.clip(); c.translate(0, oy); fn(c); c.restore(); }
function lying(c, who, fx, fy, rot, dir, pose) { c.save(); c.translate(fx, fy); c.rotate(rot); noirPerson(c, who, 0, 0, 1, Object.assign({ dir }, pose)); c.restore(); }
function anger(c, x, y, s, a) { if (a <= 0) return; c.save(); c.globalAlpha = a; for (let i = 0; i < 3; i++) { const an = -.9 + i * .55; ln(c, [[x + Math.cos(an) * s, y + Math.sin(an) * s], [x + Math.cos(an) * s * 1.7, y + Math.sin(an) * s * 1.7]], 5, '#E86A5A'); } c.restore(); }
function phoneOnBed(c, x, y) { c.save(); c.translate(x, y); c.rotate(.2); rr(c, -16, -30, 32, 60, 6, '#1D1D26', LINE2, 2); c.restore(); }

// the dove's two flights, top window -> bottom window and back; where each crosses the crack it heals in gold
const bez = (p, t) => { const a = 1 - t; return [a * a * p[0][0] + 2 * a * t * p[1][0] + t * t * p[2][0], a * a * p[0][1] + 2 * a * t * p[1][1] + t * t * p[2][1]]; };
const D1 = [[300, 567], [760, 700], [800, 1527]], D2 = [[800, 1527], [300, 1180], [300, 567]];
const crossX = p => { for (let i = 1; i <= 400; i++) { const a = bez(p, (i - 1) / 400), b = bez(p, i / 400); if ((a[1] - 960) * (b[1] - 960) <= 0) return b[0]; } return 540; };
const X1 = crossX(D1), X2 = crossX(D2);
const heals = T => [[X1, 360 * ss(seg(T, 38.6, 40.4))], [X2, 1000 * ss(seg(T, 54.8, 56.8))]];
const SILL_HIM = [300, 567], SILL_HER = [800, 1527];

function frame(c, T, top, bot) { half(c, 0, top); half(c, 1, bot); crack(c, ss(seg(T, 1.4, 1.9)), heals(T)); }

// 1. HOOK: a phone fight; both hang up; the screen cracks in two.
function s1(c, u, T) {
  const fight = u < 1.4, shout = (Math.floor(u * 7) % 2) ? 'shout' : 'flat';
  const sh = u > 1.4 && u < 1.9 ? 10 * (1 - seg(u, 1.4, 1.9)) : 0; c.save(); c.translate(Math.sin(u * 90) * sh, Math.cos(u * 70) * sh);
  frame(c, T, c => {
    hisRoom(c);
    if (fight) { noirPerson(c, 'boy', 760, 700, 1, { dir: -1, sit: 1, call: 1, brow: 'angry', mouth: shout }); anger(c, 620, 400, 30, 1); }
    else { phoneOnBed(c, 920, 690); noirPerson(c, 'boy', 760, 700, 1, { dir: 1, sit: 1, arms: 'crossed', brow: 'angry', mouth: 'frown' }); }
  }, c => {
    herRoom(c);
    if (fight) { noirPerson(c, 'girl', 320, 700, 1, { dir: 1, sit: 1, call: 1, brow: 'angry', mouth: shout === 'shout' ? 'flat' : 'shout' }); anger(c, 460, 400, 30, 1); }
    else { phoneOnBed(c, 160, 690); noirPerson(c, 'girl', 320, 700, 1, { dir: -1, sit: 1, arms: 'crossed', brow: 'angry', mouth: 'frown' }); }
  });
  c.restore();
  if (u > 1.4) { c.fillStyle = `rgba(255,255,255,${.55 * (1 - ss(seg(u, 1.4, 2.0)))})`; c.fillRect(0, 0, W, H); }
  cap(c, ['They had a fight.'], fadeIO(u, .2, 6.7), 130, 88);
}
// 2. Both say they are fine. Both type sorry. Both delete it.
function s2(c, u, T) {
  const person = (c, who, x, dir, off) => {
    const v = u - off, ph = v > 4.6 && v < 12.6;
    const n = v < 8.6 ? clamp(Math.floor((v - 5.2) / .25), 0, 5) : clamp(5 - Math.floor((v - 8.6) / .16), 0, 5);
    const r = noirPerson(c, who, x, 700, 1, ph ? { dir, sit: 1, arm: [40, 100], phone: 1, glow: 1, look: 'down', brow: 'sad', mouth: 'flat' } : { dir, sit: 1, arms: 'crossed', brow: v < 3 ? 'angry' : 'sad', mouth: 'frown' });
    if (!ph) phoneOnBed(c, who === 'boy' ? 920 : 160, 690);
    if (ph && v > 5) { const [hx, hy] = r.hand; bubble(c, clamp(hx, 190, 890), hy - 170, 'sorry'.slice(0, n), (v * 2.4 | 0) % 2, ss(seg(v, 4.9, 5.2)) * (1 - ss(seg(v, 11.8, 12.4)))); if (n === 5 && who === 'boy') TXT.push({ id: 'typed', text: 'sorry', x0: hx - 170, y0: hy - 232, x1: hx + 170, y1: hy - 108 }); }
  };
  const time = u < 9.2 ? '11:09 PM' : '1:47 AM';
  frame(c, T, c => { hisRoom(c, { time }); person(c, 'boy', 760, 1, 0); }, c => { herRoom(c, { time }); person(c, 'girl', 320, -1, .2); });
  cap(c, ['Both said', '"I\'m fine."'], fadeIO(u, .3, 4.6), 130, 88);
  cap(c, ['Both typed sorry.'], fadeIO(u, 5.1, 8.95), 130, 88);
  cap(c, ['Both deleted it.'], fadeIO(u, 9.0, 12.8), 130, 88);
}
// 3. Neither can sleep. So they write it on paper instead.
function s3(c, u, T) {
  if (u < 5.2) {
    const blink = (u % 2.7) < .14;
    frame(c, T, c => { hisRoom(c, { time: '3:12 AM', spot: .45 }); lying(c, 'boy', 590, 650, Math.PI / 2, -1, { eyesShut: blink, mouth: 'flat', brow: 'sad' }); rr(c, 570, 596, 250, 120, 30, '#24262E', LINE, 3); },
      c => { herRoom(c, { time: '3:12 AM', spot: .45 }); lying(c, 'girl', 490, 650, -Math.PI / 2, 1, { eyesShut: blink, mouth: 'flat', brow: 'sad' }); rr(c, 260, 596, 250, 120, 30, '#24262E', LINE, 3); });
    cap(c, ['Neither could sleep.'], fadeIO(u, .4, 5.0), 130, 88);
  } else {
    const on = ss(seg(u, 5.3, 5.7)), fold = u > 11.6, lines = clamp((u - 6) / 1.3, 0, 4);
    const pose = { dir: 0, sit: 1, look: 'down', mouth: fold ? 'smile' : 'flat', arm: fold ? [60, 40] : [30, 60], note: fold ? 'folded' : 'pad', lines };
    frame(c, T, c => { hisRoom(c, { time: '3:20 AM', lamp: on, warm: on }); noirPerson(c, 'boy', 760, 700, 1, Object.assign({}, pose, { dir: -1 })); },
      c => { herRoom(c, { time: '3:20 AM', lamp: on, warm: on }); noirPerson(c, 'girl', 320, 700, 1, Object.assign({}, pose, { dir: 1 })); });
    cap(c, ['So they wrote it', 'instead.'], fadeIO(u, 5.7, 11.4), 130, 88);
  }
  const b = 1 - ss(Math.abs(u - 5.2) / .3); if (b > 0) { c.fillStyle = `rgba(0,0,0,${b})`; c.fillRect(0, 0, W, H); }
}
// 4. TURNING POINT: the Postal Dove takes his note across the crack. She was already at her window with hers.
function s4(c, u, T) {
  const took = u > 3.6, landed = u > 8.4;
  frame(c, T, c => { hisRoom(c, { time: '3:31 AM', lamp: 1, warm: 1, open: ss(seg(u, 0, .8)), sx: 520 }); noirPerson(c, 'boy', 500, 820, 1, { dir: -1, arm: took ? [20, 10] : [80, 30], note: took ? null : 'folded', brow: took ? 'sad' : null, mouth: took ? 'flat' : 'flat', look: took ? 'down' : null }); },
    c => { herRoom(c, { time: '3:31 AM', lamp: 1, warm: 1, open: ss(seg(u, 5.6, 6.4)), sx: 560 });
      const m = !landed ? 'flat' : u < 9.4 ? 'o' : u < 11.6 ? 'laugh' : 'smile';
      noirPerson(c, 'girl', 580, 820, 1, { dir: 1, arm: [80, 30], note: 'folded', mouth: m, wide: landed && u < 9.4, blush: ss(seg(u, 9.4, 10.4)) }); });
  if (u > .6 && u < 2) { const f = ss(seg(u, .6, 2)); dove(c, lerp(1150, SILL_HIM[0], f), lerp(150, SILL_HIM[1], f), 60, u * 14, -1); }
  else if (u >= 2 && u < 3.8) dove(c, ...SILL_HIM, 60, 0, 1, took ? 'letter' : null, true);
  else if (u >= 3.8 && u < 8.4) { const t = ss(seg(u, 3.8, 8.4)), p = bez(D1, t); dove(c, p[0], p[1], 60, u * 14, 1, 'letter'); }
  else if (landed) dove(c, ...SILL_HER, 60, 0, -1, 'letter', true);
  cap(c, ['The dove', 'took his first.'], fadeIO(u, 3.4, 8.0), 130, 88);
  cap(c, ['She was already', 'at the window.'], fadeIO(u, 9.6, 15.6), 130, 88);
}
// 5. She reads his note. The dove takes hers back. He reads it. Same words.
function s5(c, u, T) {
  const gave = u > 4.2, back = u > 8.6;
  frame(c, T, c => { hisRoom(c, { time: '3:33 AM', lamp: 1, warm: 1, open: 1, sx: 520 }); noirPerson(c, 'boy', 500, 820, 1, back ? { dir: -1, arm: [80, 30], note: 'folded', mouth: u > 9.4 ? 'smile' : 'o', wide: u < 9.4, blush: ss(seg(u, 9.6, 10.6)) } : { dir: -1, arm: [20, 10], brow: 'sad', mouth: 'flat' }); },
    c => { herRoom(c, { time: '3:33 AM', lamp: 1, warm: 1, open: 1, sx: 560 }); noirPerson(c, 'girl', 580, 820, 1, { dir: 1, arm: gave ? [30, 20] : [80, 30], note: gave ? null : 'folded', mouth: 'smile', blush: 1 }); });
  if (u < 4.6) dove(c, ...SILL_HER, 60, 0, -1, gave ? 'letter' : null, true);
  else if (u < 8.6) { const t = ss(seg(u, 4.6, 8.6)), p = bez(D2, t); dove(c, p[0], p[1], 60, u * 14, -1, 'letter'); }
  else dove(c, ...SILL_HIM, 60, 0, 1, null, true);
  card(c, 540, 1380, ['Sorry.', 'You were right.'], fadeIO(u, .5, 4.4, .3), 'noteHis');
  card(c, 540, 470, ['Sorry.', 'You were right.'], fadeIO(u, 9.0, 13.2, .3), 'noteHer');
  cap(c, ['Same words.'], fadeIO(u, 11.8, 15), 130, 88);
}
// 6. They call. Next time sorry comes first. The dove rests on the mended seam.
function s6(c, u, T) {
  frame(c, T, c => { hisRoom(c, { time: '3:35 AM', lamp: 1, warm: 1, sx: 760 }); noirPerson(c, 'boy', 760, 700, 1, { dir: -1, sit: 1, call: 1, mouth: u % 3 < 1.6 ? 'laugh' : 'smile', blush: 1 }); },
    c => { herRoom(c, { time: '3:35 AM', lamp: 1, warm: 1, sx: 320 }); noirPerson(c, 'girl', 320, 700, 1, { dir: 1, sit: 1, call: 1, mouth: (u + .8) % 3 < 1.6 ? 'laugh' : 'smile', blush: 1 }); });
  cap(c, ['Next fight,', 'sorry comes first.'], fadeIO(u, .4, 6.8), 130, 88);
  const dim = ss(seg(u, 7.0, 8.0));
  if (dim > 0) {
    c.fillStyle = `rgba(6,6,8,${.8 * dim})`; c.fillRect(0, 0, W, H); crack(c, 1, heals(T));
    spot(c, 540, 0, 960, 140, 560, dim, 1);
    const f = ss(seg(u, 7.6, 9.0)); dove(c, lerp(-120, 540, f), lerp(620, 960 - 45, f), 64, f < 1 ? u * 14 : 0, 1, 'flower', f >= 1);
    cap(c, ['A new love story,', 'every day.'], ss(seg(u, 9.0, 9.6)), 1180, 88);
  }
}

const SCENES = [[0, 7, s1], [7, 20, s2], [20, 33, s3], [33, 49, s4], [49, 64, s5], [64, 80, s6]];
window.render = t0 => {
  const T = Math.min(t0, window.DUR - 1e-4); TXT = [];
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.fillStyle = '#0B0C0F'; ctx.fillRect(0, 0, W, H);
  const [s0, s1_, fn] = SCENES.find(s => T >= s[0] && T < s[1]);
  fn(ctx, T - s0, T);
  const g = ctx.createRadialGradient(540, 960, 500, 540, 960, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.55)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  let m = 0; if (s1_ < window.DUR) m = Math.max(m, ss(seg(T, s1_ - .3, s1_))); if (s0 > 0) m = Math.max(m, 1 - ss(seg(T, s0, s0 + .3)));
  if (m > 0) { ctx.fillStyle = `rgba(0,0,0,${m})`; ctx.fillRect(0, 0, W, H); }
};
window.TEXTS = t => { window.render(t); return TXT.slice(); };
(async () => {
  await document.fonts.load('800 88px "Baloo Da 2"', 'They had a fight.'); await document.fonts.load('600 96px Caveat', 'Sorry.'); await document.fonts.load('400 36px "IBM Plex Mono"', 'HIM 11:02 PM sorry');
  window.READY = true;
})();
