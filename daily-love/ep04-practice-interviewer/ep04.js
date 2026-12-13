// ep04.js: Postal Doves, Episode 4: "The Practice Interviewer". Vertical 1080x1920, pencil sketch on notebook paper.
// She keeps failing interviews; for thirty nights he plays her interviewer on video calls; on the day, the Postal Dove
// brings his final score card; she is hired, and next month it is her turn to interview him.
window.DUR = 82;
const INK3 = '#1F2A55';

// ---------- a video call drawn in the notebook: a big frame and a small inset ----------
const BIG = [70, 320, 940, 1000], SMALL = [600, 1290, 390, 400];
function callFrame(c, fr, fn, tag, seed) {
  const [fx, fy, fw, fh] = fr, s = fw / 1000;
  c.save(); c.beginPath(); c.rect(fx, fy, fw, fh); c.clip(); c.fillStyle = '#E8E4D6'; c.fillRect(fx, fy, fw, fh);
  c.translate(fx, fy + fh - 1000 * s); c.scale(s, s); fn(c); c.restore();
  skLine(c, box(fx, fy, fw, fh, 18), 4, GRAPH, true, 1.6, seed);
  if (tag) { c.save(); c.fillStyle = 'rgba(31,42,85,.75)'; c.fillRect(fx + 18, fy + 18, 120 * Math.max(.5, fw / 940), 50 * Math.max(.5, fw / 940)); c.restore(); hand(c, tag, fx + 18 + 60 * Math.max(.5, fw / 940), fy + 43 * Math.max(.5, fw / 940), 44 * Math.max(.5, fw / 940), '#FFFDF6'); }
}
function callUI(c) { const y = 1420; shape(c, circ(190, y, 46), '#D8D2C2', 501); shape(c, circ(310, y, 46), '#D8D2C2', 502); shape(c, circ(430, y, 46), '#C2403A', 503);
  skLine(c, [[176, y - 16], [176, y + 8]], 6, GRAPH); skLine(c, [[296, y - 14], [324, y - 14], [324, y + 14], [296, y + 14]], 4, GRAPH, true); skLine(c, [[412, y + 6], [448, y + 6]], 7, '#FFFDF6'); }
function hisRoom(c) {
  skFill(c, box(0, 0, 1000, 1000), '#DDE3EA', .7, 600);
  shape(c, box(90, 150, 230, 170), '#F4EFE1', 601); for (let i = 0; i < 5; i++) skLine(c, [[110 + i * 40, 300], [110 + i * 40, 260 - (i % 2) * 30], [130 + i * 40, 240 - (i % 2) * 30], [150 + i * 40, 260 - (i % 2) * 30], [150 + i * 40, 300]], 2, GRAPH, false, 1, 610 + i);
  skLine(c, [[680, 260], [940, 260]], 4, GRAPH, false, 1.2, 620); shape(c, box(700, 190, 40, 70), '#5A8FD8', 621); shape(c, box(745, 175, 36, 85), '#E86A7A', 622); shape(c, box(786, 200, 44, 60), '#F2B544', 623);
}
function herRoom(c) {
  skFill(c, box(0, 0, 1000, 1000), '#EADFCB', .7, 700);
  shape(c, box(680, 150, 220, 160), '#F4EFE1', 701); for (let r = 0; r < 3; r++) { const p = []; for (let i = 0; i <= 10; i++) p.push([690 + i * 20, 250 + r * 18 - Math.sin(i * .7 + r) * 12]); skLine(c, p, 2.4, '#4F8A44', false, 1, 710 + r); }
  shape(c, box(110, 220, 70, 80, 8), '#C98E5A', 720); for (let i = 0; i < 5; i++) shape(c, circ(145 + (i - 2) * 22, 200 - Math.abs(i - 2) * 10, 22, 30), '#7BC47F', 721 + i);
}
function desk(c, seed) { shape(c, box(-20, 840, 1040, 200), '#C9A67A', seed); skLine(c, [[-20, 868], [1020, 868]], 2, GRAPH, false, 1, seed + 1); }
function scoreCard(c, x, y, n, a = 1, rot = .06) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.translate(x, y); c.rotate(rot); c.fillStyle = '#FFFDF6'; c.fillRect(-110, -95, 220, 190); skLine(c, box(-110, -95, 220, 190), 3, GRAPH, true, 1.4, 88); hand(c, String(n), 0, 6, 150, '#C2403A'); c.restore(); }

// him as the interviewer, in a paper tie, at his desk (canonical 1000x1000 room)
function him(c, o = {}) {
  hisRoom(c);
  const r = sketchPerson(c, 'boy', 500, 900, 1.55, { dir: 1, tie: o.tie, arm: o.arm || [20, 60], back: o.back, mouth: o.mouth || 'flat', brow: o.brow, wide: o.wide, sweat: o.sweat, eyesShut: o.eyesShut, blush: o.blush, bob: o.bob }, 11);
  desk(c, 650);
  return r;
}
function her(c, o = {}) {
  herRoom(c);
  const r = sketchPerson(c, 'girl', 470, 900, 1.55, { dir: 1, arm: o.arm || [20, 60], back: o.back, mouth: o.mouth || 'smile', brow: o.brow, wide: o.wide, sweat: o.sweat, eyesShut: o.eyesShut, blush: o.blush, tie: o.tie, bob: o.bob }, 31);
  desk(c, 750);
  return r;
}
const CARD_ARM = [60, 60];   // holds a card out beside the face; the card is drawn at about (780, 560) in room space

// 1. HOOK: interview number seven, rejected again.
function s1(c, u) {
  notebook(c);
  skLine(c, [[96, 1380], [1080, 1380]], 3, GRAPH, false, 1.5, 801);
  shape(c, box(640, 560, 300, 820), '#C9B48F', 802); shape(c, box(700, 640, 180, 70), '#FFFDF6', 803); scrib(c, 720, 668, 140, 2, 18, 804, INK3);
  skLine(c, [[760, 1000], [800, 1000]], 5, GRAPH, false, 1, 804);
  shape(c, box(200, 1180, 380, 40, 10), '#9C6B45', 805); skLine(c, [[220, 1220], [220, 1380]], 4, GRAPH, false, 1, 806); skLine(c, [[560, 1220], [560, 1380]], 4, GRAPH, false, 1, 807);
  const slump = ss(seg(u, 1.2, 2.2));
  const r = sketchPerson(c, 'girl', 360, 1185, 1.5, { dir: 1, arm: [50, 70 - slump * 30], mouth: u < 1.2 ? 'flat' : 'frown', brow: u < 1.2 ? null : 'sad', look: 'down', bob: -slump * 8 }, 31);
  const [hx, hy] = r.hand; lcard(c, hx + 150, hy - 120, 400, 300, -.06, 4, 310);
  markStamp(c, 'x', hx + 230, hy - 80, 130, -.16, ss(seg(u, .9, 1.2)));
  for (let i = 0; i < 7; i++) skLine(c, i === 6 ? [[150, 520], [330, 450]] : [[160 + i * 30, 430], [160 + i * 30, 540]], 5, '#C2403A', false, 1.2, 820 + i);
}
// 2. So he became her interviewer: a paper tie, a question card, a stern face.
function s2(c, u) {
  notebook(c);
  const tie = u > .8, score = u > 7.2;
  callFrame(c, BIG, c => { const r = him(c, { tie, arm: u < 1.2 ? [20, 60] : CARD_ARM, mouth: score ? 'flat' : 'flat', brow: score ? 'sad' : null });
    if (u > 1.2 && !score) qmark(c, 790, 560, 350, 250, .05);
    if (score) scoreCard(c, 790, 560, 3); }, null, 901);
  callFrame(c, SMALL, c => her(c, { wide: u > 1.6, sweat: u > 2, mouth: u > 1.6 ? 'wobble' : 'smile', brow: u > 1.6 ? 'sad' : null, arm: [10, 20] }), null, 902);
  callUI(c); dayMark(c, 1);
  if (u > .8 && u < 1.3) { c.save(); c.globalAlpha = 1 - seg(u, .8, 1.3);  c.restore(); }
}
// 3. Montage: day 5 to day 30. The questions change, his scores go up, she gets calmer.
const DAYS = [[5, ['Why', 'this job?'], 4], [11, ['Your biggest', 'weakness?'], 6], [18, ['Where in', 'five years?'], 7], [24, ['Why should', 'we pick you?'], 8], [30, ['Any questions', 'for us?'], 9]];
function callPage(c, i, v) {
  const [day, q, sc] = DAYS[i], conf = i / 4, scored = v > 1.5;
  notebook(c);
  callFrame(c, BIG, c => { him(c, { tie: 1, arm: CARD_ARM, mouth: scored && conf > .6 ? 'smile' : 'flat' }); if (!scored) qmark(c, 790, 560, 350, 250, .05); else scoreCard(c, 790, 560, sc); }, null, 901);
  callFrame(c, SMALL, c => her(c, { mouth: conf < .3 ? 'wobble' : conf < .7 ? 'talk' : (scored ? 'laugh' : 'talk'), sweat: conf < .3, wide: conf < .3, arm: conf > .5 ? [70, 60] : [10, 20] }), null, 902);
  callUI(c); dayMark(c, day);
}
function s3(c, u) {
  const L = 2.8, i = Math.min(4, Math.floor(u / L)), v = u - i * L;
  callPage(c, i, v);
  if (i > 0 && v < .35) { const p = ss(v / .35); c.save(); c.beginPath(); c.rect(W * p, 0, W, H); c.clip(); callPage(c, i - 1, L); c.restore(); c.fillStyle = 'rgba(0,0,0,.12)'; c.fillRect(W * p - 10, 0, 10, H); }
}
// 4. TURNING POINT: interview day; she is shaking; the Postal Dove brings his final score.
function waitingRoom(c, open) {
  notebook(c);
  skLine(c, [[96, 1400], [1080, 1400]], 3, GRAPH, false, 1.5, 811);
  shape(c, box(140, 520, 320, 380), '#DDE6EE', 812);
  for (let i = 0; i < 6; i++) { const bx = 160 + i * 50, bh = 120 + hash(i * 3) * 190; shape(c, box(bx, 900 - bh, 40, bh), '#B8C2CC', 813 + i, 2); for (let j = 0; j < 3; j++) skLine(c, [[bx + 10, 900 - bh + 20 + j * 34], [bx + 30, 900 - bh + 20 + j * 34]], 2, GRAPH, false, .6, 830 + i * 5 + j); }
  if (open < 1) { skLine(c, [[300, 520], [300, 900]], 3, GRAPH, false, 1, 840); skLine(c, [[140, 710], [460, 710]], 3, GRAPH, false, 1, 841); }
  else { shape(c, [[460, 520], [520, 500], [520, 920], [460, 900]], '#E8EEF2', 842); }
  skLine(c, [[120, 912], [480, 912]], 6, GRAPH, false, 1, 843);
  shape(c, box(700, 600, 280, 800), '#C9B48F', 844); shape(c, box(745, 680, 190, 70), '#FFFDF6', 845); scrib(c, 765, 708, 150, 2, 18, 846, INK3);
  shape(c, circ(840, 470, 60), '#FFFDF6', 846); skLine(c, [[840, 470], [840, 428]], 4, GRAPH); skLine(c, [[840, 470], [870, 482]], 4, GRAPH);
  for (const cx of [330, 560]) { shape(c, box(cx - 90, 1250, 180, 30, 8), '#9C6B45', 850 + cx); skLine(c, [[cx - 80, 1280], [cx - 80, 1400]], 4); skLine(c, [[cx + 80, 1280], [cx + 80, 1400]], 4); }
}
function s4(c, u) {
  const open = u > 5.4 ? 1 : 0, turned = u > 5.2, gotCard = u > 6.4, stand = ss(seg(u, 12.2, 13.4));
  waitingRoom(c, open);
  const shake = gotCard ? 0 : Math.sin(u * 50) * 3;
  if (stand <= 0) {
    const r = sketchPerson(c, 'girl', 560, 1255 + shake, 1.5, { dir: turned ? -1 : 1, arm: gotCard ? [80, 40] : [30, 60], mouth: gotCard ? 'smile' : 'wobble', sweat: !gotCard, wide: !gotCard && !turned, blush: gotCard ? .8 : 0 }, 31);
    if (!gotCard) shape(c, box(r.hand[0] - 60, r.hand[1] - 20, 120, 80, 6), '#5A8FD8', 860);
  } else { const x = lerp(560, 760, stand); sketchPerson(c, 'girl', x, 1400, 1.5, { dir: 1, sit: false, walk: u * 8, arm: [10, 10], mouth: 'smile' }, 31); }
  if (u > 3.6 && u < 5.0) { const f = ss(seg(u, 3.6, 5.0)); dove(c, lerp(-120, 300, f), lerp(420, 867, f), 60, u * 14, 1, 'letter'); }
  else if (u >= 5.0 && u < 6.4) { dove(c, 300, 867, 60, 0, 1, 'letter', true); }
  else if (u >= 6.4 && stand < 1) dove(c, 300, 867, 60, 0, 1, null, true);
  if (gotCard) { const a = fadeIO(u, 6.5, 12.0, .3); c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(244,239,225,.55)'; c.fillRect(0, 0, W, H); c.restore();
    if (a > 0) { c.save(); c.globalAlpha = a; c.translate(540, 820); c.rotate(-.05); c.fillStyle = '#FFFDF6'; c.fillRect(-250, -230, 500, 460); skLine(c, box(-250, -230, 500, 460), 4, GRAPH, true, 1.4, 870); hand(c, '10', 0, -40, 260, '#C2403A'); c.restore(); heart(c, 540, 975, 70, '#E86A7A', a); } }
}
// 5. This time she is ready. The panel nods. HIRED.
function s5(c, u) {
  notebook(c);
  skLine(c, [[96, 1420], [1080, 1420]], 3, GRAPH, false, 1.5, 821);
  for (let i = 0; i < 3; i++) { const x = 640 + i * 150, nod = u > 2 ? Math.max(0, Math.sin(u * 3 + i)) * 6 : 0, hy = 1010 + nod;
    skLine(c, circ(x, hy, 58), 3, GRAPH, true, 1.5, 830 + i); skLine(c, box(x - 62, hy + 60, 124, 190, 34), 3, GRAPH, true, 1.5, 840 + i); hatch(c, box(x - 62, hy + 60, 124, 190, 34), 16, .6, .25, 850 + i);
    c.fillStyle = GRAPH; c.beginPath(); c.arc(x - 18, hy - 4, 5, 0, 7); c.arc(x - 44, hy - 4, 5, 0, 7); c.fill(); skLine(c, u > 6 ? circ(x - 30, hy + 14, 12, 8, 10, .3, Math.PI - .3) : [[x - 40, hy + 22], [x - 20, hy + 22]], 3, GRAPH, false, .8, 860 + i);
    if (i === 1 && u > 8) { skLine(c, [[x - 60, hy + 110], [x - 110, hy + 40]], 18, GRAPH, false, 1, 870); skLine(c, [[x - 112, hy + 40], [x - 112, hy + 10]], 10, GRAPH, false, 1, 871); } }
  shape(c, box(560, 1190, 520, 40, 8), '#9C6B45', 880); skLine(c, [[600, 1230], [600, 1420]], 4); skLine(c, [[1040, 1230], [1040, 1420]], 4);
  shape(c, box(200, 1300, 220, 30, 8), '#9C6B45', 881); skLine(c, [[220, 1330], [220, 1420]], 4); skLine(c, [[400, 1330], [400, 1420]], 4);
  sketchPerson(c, 'girl', 310, 1305, 1.5, { dir: 1, arm: [70 + Math.sin(u * 4) * 15, 50], mouth: u < 7 ? 'talk' : 'laugh', blush: u > 7 ? 1 : 0 }, 31);
  if (u > .8 && u < 7) { shape(c, box(320, 640, 330, 200, 60), '#FFFDF6', 890); shape(c, [[380, 836], [360, 900], [430, 838]], '#FFFDF6', 891, 2); const ic = Math.floor(u / 1.6) % 3;
    if (ic === 0) { shape(c, circ(485, 720, 40), '#F2B544', 892); skLine(c, [[470, 765], [500, 765]], 5); } else if (ic === 1) { skLine(c, [[400, 800], [460, 760], [510, 780], [580, 690]], 6, '#4F8A44'); skLine(c, [[555, 690], [580, 690], [580, 715]], 6, '#4F8A44'); } else heart(c, 485, 730, 44, '#E86A7A', 1); }
  markStamp(c, 'v', 540, 560, 300, -.12, ss(seg(u, 7.2, 7.5)));
}
// 6. The call after. Her turn to wear the paper tie: next month she interviews him.
function s6(c, u) {
  notebook(c); const twist = u > 6.2;
  callFrame(c, BIG, c => { const r = her(c, { arm: twist ? CARD_ARM : [150, -20], mouth: twist ? 'smile' : 'laugh', blush: 1, tie: twist, brow: null });
    if (!twist) { const [hx, hy] = r.hand; lcard(c, hx + 60, hy - 150, 340, 240, .08, 3, 320); markStamp(c, 'v', hx + 150, hy - 110, 110, -.1, 1); }
    else qmark(c, 790, 560, 350, 250, .05); }, null, 903);
  callFrame(c, SMALL, c => him(c, { arm: twist ? [20, 40] : [160, 10], back: twist ? null : [-160, -10], mouth: twist ? 'o' : 'laugh', wide: twist, sweat: twist, tie: !twist ? 0 : 0 }), null, 904);
  callUI(c);
  if (!twist) for (let i = 0; i < 26; i++) { const f = ((u * .35 + hash(i)) % 1), x = 100 + hash(i * 3) * 880, y = 300 + f * 1200; c.save(); c.translate(x, y); c.rotate(u * 3 + i); c.fillStyle = PAPERS_SK[i % 4]; c.fillRect(-12, -7, 24, 14); c.restore(); }
  if (twist && u < 11) hand(c, '!', 900, 1150, 110, '#C2403A');
  if (u > 12.2) { const f = ss(seg(u, 12.2, 13.4)); dove(c, lerp(1200, 975, f), lerp(120, 300 - 45, f), 56, f < 1 ? u * 14 : 0, -1, null, f >= 1); if (f >= 1) { c.save(); c.translate(905, 250); c.rotate(-.1); c.fillStyle = '#FFFDF6'; c.fillRect(-26, -22, 52, 44); hand(c, '10', 0, 2, 40, '#C2403A'); c.restore(); } }
}

// ---------- no-text helpers: the story is told with pictures, numbers and symbols only ----------
function scrib(c, x, y, w, n, gap, seed, col = GRAPH, lw = 2.4) { for (let r = 0; r < n; r++) { const L = w * (r === n - 1 ? .6 : 1), p = []; for (let i = 0; i <= 12; i++) p.push([x + L * i / 12, y + r * gap + Math.sin(i * 1.7 + r * 2 + seed) * gap * .12]); skLine(c, p, lw, col, false, .8, seed + r * 9); } }
function lcard(c, x, y, w, h, rot, n, seed = 300) { c.save(); c.translate(x, y); c.rotate(rot); c.shadowColor = 'rgba(0,0,0,.18)'; c.shadowBlur = 14; c.shadowOffsetY = 6; c.fillStyle = '#FFFDF6'; c.fillRect(-w / 2, -h / 2, w, h); c.shadowColor = 'transparent';
  skLine(c, box(-w / 2, -h / 2, w, h), 2.2, GRAPH, true, 1.2, seed); scrib(c, -w / 2 + w * .1, -h / 2 + h * .2, w * .8, n, h * .6 / Math.max(1, n), seed + 5, '#1F2A55'); c.restore(); }
function qmark(c, x, y, w, h, rot, a = 1) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.translate(x, y); c.rotate(rot); c.shadowColor = 'rgba(0,0,0,.18)'; c.shadowBlur = 14; c.shadowOffsetY = 6; c.fillStyle = '#FFFDF6'; c.fillRect(-w / 2, -h / 2, w, h); c.shadowColor = 'transparent';
  skLine(c, box(-w / 2, -h / 2, w, h), 2.2, GRAPH, true, 1.2, 77); hand(c, '?', 0, 8, h * .8, '#1F2A55'); c.restore(); }
function markStamp(c, kind, x, y, size, rot, p) { if (p <= 0) return; const s = 1 + (1 - Math.min(1, p * 3)) * .8, a = Math.min(1, p * 3), r = size / 2;
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.globalAlpha = a * .9; c.strokeStyle = '#C2403A'; c.lineCap = 'round'; c.lineJoin = 'round'; c.lineWidth = size * .09; c.beginPath(); c.arc(0, 0, r, 0, Math.PI * 2); c.stroke();
  c.lineWidth = size * .14; c.beginPath(); if (kind === 'x') { c.moveTo(-r * .45, -r * .45); c.lineTo(r * .45, r * .45); c.moveTo(r * .45, -r * .45); c.lineTo(-r * .45, r * .45); } else { c.moveTo(-r * .5, 0); c.lineTo(-r * .12, r * .4); c.lineTo(r * .55, -r * .4); } c.stroke(); c.restore(); }
function dayMark(c, day) { const x = 985, y = 372; hand(c, String(day), x, y, 60, '#C2403A', 'right'); c.save(); c.fillStyle = '#F2B544'; c.beginPath(); c.arc(x - 92, y, 22, 0, Math.PI * 2); c.fill(); c.fillStyle = '#E8E4D6'; c.beginPath(); c.arc(x - 82, y - 8, 19, 0, Math.PI * 2); c.fill(); c.restore(); }

const PAPERS_SK = ['#E86A7A', '#5A8FD8', '#F2B544', '#7BC47F'];

const SCENES = [[0, 6, s1], [6, 20, s2], [20, 34, s3], [34, 50, s4], [50, 64, s5], [64, 82, s6]];
window.render = t0 => {
  const T = Math.min(t0, window.DUR - 1e-4); TXT = []; BOIL = Math.floor(T * 8);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  const [s0, s1_, fn] = SCENES.find(s => T >= s[0] && T < s[1]); fn(ctx, T - s0);
  // page turn between scenes: a blank sheet slides in from the right, then slides away
  let p = 0; if (s1_ < window.DUR) p = Math.max(p, ss(seg(T, s1_ - .3, s1_))); if (s0 > 0) p = Math.max(p, 1 - ss(seg(T, s0, s0 + .3)));
  if (p > 0) { ctx.save(); ctx.beginPath(); ctx.rect(W * (1 - p), 0, W, H); ctx.clip(); notebook(ctx); ctx.restore(); ctx.fillStyle = 'rgba(0,0,0,.14)'; ctx.fillRect(W * (1 - p) - 12, 0, 12, H); }
};
window.TEXTS = t => { window.render(t); return TXT.slice(); };
(async () => {
  await document.fonts.load('800 92px "Baloo Da 2"', 'Interview seven.'); await document.fonts.load('600 60px Caveat', 'Tell me about you.');
  window.READY = true;
})();
