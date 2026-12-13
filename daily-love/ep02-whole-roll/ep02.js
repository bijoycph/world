// ep02.js: Postal Doves, Episode 2: "One Whole Roll of Tape". Vertical 1080x1920, paper cut-out stop-motion look.
// He over-wraps a tiny gift; the Postal Dove struggles to carry it; she needs four minutes to open it.
// Uses common.js (dove, captions) and papercut.js (paper puppets of the same couple). Motion is stepped at 12 frames a second.
window.DUR = 82;

// ---------- sets ----------
function room(c, t, o = {}) {
  cut(c, R4(-20, -20, W + 40, H + 40), '#2B3A5E', 1, 0);
  for (let i = 0; i < 13; i++) cut(c, R4(i * 90 - 10, -20, 44, 1300), '#304167', 2 + i, 0);
  // window with the night harbour
  const wx = 560, wy = 300, ww = 440, wh = 520;
  cut(c, R4(wx - 24, wy - 24, ww + 48, wh + 48), '#EDE3CC', 20, 1.2);
  cut(c, R4(wx, wy, ww, wh), '#16223F', 21, 0);
  cut(c, OV(wx + 330, wy + 110, 46), '#F6E7B0', 22, .5);
  for (let i = 0; i < 18; i++) { c.fillStyle = 'rgba(246,231,176,.8)'; c.fillRect(wx + hash(i) * ww, wy + 30 + hash(i * 3) * 260, 4, 4); }
  for (let i = 0; i < 6; i++) { const hx = wx + i * 76 - 6, hh = 120 + hash(i * 7) * 90; cut(c, [[hx, wy + wh], [hx, wy + wh - hh], [hx + 36, wy + wh - hh - 34], [hx + 72, wy + wh - hh], [hx + 72, wy + wh]], mixc(HOUSE[i], '#16223F', .45), 23 + i, .4); for (let j = 0; j < 2; j++) { c.fillStyle = '#FFD27A'; c.fillRect(hx + 14 + j * 30, wy + wh - hh + 30, 14, 18); } }
  const op = o.open || 0;
  cut(c, R4(wx + ww / 2 - 7, wy, 14, wh), '#EDE3CC', 30, .6); cut(c, R4(wx, wy + wh / 2 - 7, ww, 14), '#EDE3CC', 31, .6);
  if (op > 0) { const pw = ww / 2 * (1 - op * .75); cut(c, [[wx + ww, wy], [wx + ww + pw * .25, wy - 20 * op], [wx + ww + pw * .25, wy + wh + 20 * op], [wx + ww, wy + wh]], '#DCD0B4', 32, 1); }
  cut(c, R4(wx - 40, wy + wh + 20, ww + 80, 30), '#EDE3CC', 33, 1.2);   // sill
  // lamp light
  c.save(); c.fillStyle = 'rgba(255,214,140,.16)'; c.beginPath(); c.moveTo(170, 960); c.lineTo(-40, 1260); c.lineTo(520, 1260); c.closePath(); c.fill(); c.restore();
}
function desk(c) {
  cut(c, R4(-20, 1250, W + 40, 44), '#8A5A3A', 40, 1.4); cut(c, R4(-20, 1294, W + 40, 340), '#6B4429', 41, .8); cut(c, R4(-20, 1634, W + 40, 320), '#3A2E2A', 42, 0);
  cut(c, R4(120, 1214, 110, 36), '#2F6E6A', 43, 1); cut(c, [[166, 1216], [178, 1216], [190, 1010], [178, 1006]], '#2F6E6A', 44, 1); cut(c, [[110, 1010], [240, 1010], [210, 940], [140, 940]], '#2F8F8A', 45, 1.2);
}
function verandah(c, t, o = {}) {
  cut(c, R4(-20, -20, W + 40, H + 40), '#A9BDB1', 50, 0);
  scallop(c, 760, 600, 140, '#7FA27E', 0, 51, .8); scallop(c, 880, 600, 110, '#5E9A52', 60, 52, .8); scallop(c, 1000, 600, 90, '#4F8A44', 20, 53, 1);
  for (let r = 0; r < 4; r++) { c.strokeStyle = 'rgba(40,80,40,.35)'; c.lineWidth = 8; c.beginPath(); for (let x = -20; x < W + 20; x += 20) c.lineTo(x, 1050 + r * 60 + Math.sin(x / 90 + r) * 10); c.stroke(); }
  rainStrips(c, t, 70, .5);
  cut(c, R4(-20, -20, W + 40, 250), '#3E8E8A', 54, 1.6); for (let i = 0; i < 24; i++) cut(c, R4(i * 46, -20, 16, 270), '#357C78', 55 + i, 0);
  for (let i = 0; i < 9; i++) { const x = 40 + i * 120, y = 250 + ((t * 600 + i * 90) % 260); c.fillStyle = 'rgba(220,235,245,.85)'; c.beginPath(); c.ellipse(x, y, 5, 9, 0, 0, 7); c.fill(); }
  cut(c, R4(40, 240, 44, 1300), '#7A5236', 80, 1.2); cut(c, R4(996, 240, 44, 1300), '#7A5236', 81, 1.2);
  cut(c, R4(-20, 1500, W + 40, 460), '#9C6B45', 82, .6); for (let i = 0; i < 6; i++) cut(c, R4(-20, 1530 + i * 70, W + 40, 6), '#86593A', 83 + i, 0);
  // clock on the post
  const cx = 1018, cy = 620; cut(c, OV(cx, cy, 62), '#F4EAD2', 90, 1.2);
  c.save(); c.strokeStyle = INK; c.lineCap = 'round'; const m = o.clock || 0; c.lineWidth = 6; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.sin(m * Math.PI * 2) * 46, cy - Math.cos(m * Math.PI * 2) * 46); c.stroke(); c.lineWidth = 8; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.sin(1.1) * 28, cy - Math.cos(1.1) * 28); c.stroke(); c.restore();
}
function table(c, cups = 1, jump = 0) {
  cut(c, R4(330, 1320, 600, 36), '#C98E5A', 100, 1.4); cut(c, R4(370, 1356, 30, 260), '#9C6B45', 101, 1); cut(c, R4(860, 1356, 30, 260), '#9C6B45', 102, 1);
  // teapot
  cut(c, OV(820, 1262 - jump * 30, 60, 52), '#F4EAD2', 103, 1.2); cut(c, [[870, 1250 - jump * 30], [930, 1205 - jump * 30], [938, 1214 - jump * 30], [880, 1270 - jump * 30]], '#F4EAD2', 104, 1); cut(c, OV(820, 1206 - jump * 30, 22, 10), '#2F8F8A', 105, .8); cut(c, R4(770, 1250 - jump * 30, 100, 14), '#2F8F8A', 106, 0);
  if (cups) { cut(c, [[420, 1270 - jump * 50], [470, 1270 - jump * 50], [464, 1318 - jump * 50], [426, 1318 - jump * 50]], '#F4EAD2', 107, 1); cut(c, OV(445, 1272 - jump * 50, 25, 6), '#9C5A2E', 108, 0); }
}
function scraps(c, n, cx, base, spread, top, seed = 7) {
  withSeed(seed, () => { for (let i = 0; i < n; i++) { const x = cx + (rnd() - .5) * spread * (1 - i / n * .5), y = base - Math.pow(rnd(), .7) * (base - top) * Math.min(1, (i + 20) / n), s = rnd(26, 60), r = rnd(0, 6.3); cut(c, [[x + Math.cos(r) * s, y + Math.sin(r) * s], [x + Math.cos(r + 2.2) * s * .8, y + Math.sin(r + 2.2) * s * .8], [x + Math.cos(r + 4) * s * .9, y + Math.sin(r + 4) * s * .9]], PAPERS[i % PAPERS.length], seed + i, .6); if (i % 5 === 0) tapeStrip(c, x, y, s, r, 10); } });
}
function mark(c, x, y, s, ch, a = 1) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.font = `800 ${s}px "Baloo Da 2"`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = s * .16; c.strokeStyle = '#141C33'; c.strokeText(ch, x, y); c.fillStyle = '#FFFFFF'; c.fillText(ch, x, y); c.restore(); }
function sweat(c, x, y, s) { cut(c, [[x, y - s], [x + s * .6, y + s * .3], [x, y + s * .7], [x - s * .6, y + s * .3]], '#9FD0F0', 120, .4); }

// ---------- scenes ----------
// 1. HOOK: a huge ball of paper and tape on his desk; he pulls one more long strip off the roll.
function sHook(c, u) {
  room(c, u); const pull = Math.min(1, (u % 1.5) / .9);
  const r = paperPerson(c, 'boy', 330, 1490, 1.9, { dir: 1, sit: 1, smile: 1, armN: [60 + pull * 40, -20], armF: [40, -10] }, 5);
  desk(c);
  giftBall(c, 760, 1250 - 150, 150, 5, 34);
  const [hx, hy] = r.armN; tapeRoll(c, hx, hy, 34, u * 6); tapeStrip(c, (hx + 640) / 2, (hy + 1130) / 2, Math.hypot(640 - hx, 1130 - hy), Math.atan2(1130 - hy, 640 - hx), 22);
  tapeStrip(c, r.head[0] + 30, r.head[1] + 8, 40, .4, 14);           // tape stuck on his nose
  cap(c, ['He used', 'a whole roll of tape.'], fadeIO(u, .1, 5.8, .25), 1720, 88);
}
// 2. How it got that way: a tiny box, then layer after layer of paper and tape; he pats it proudly.
function sWrap(c, u) {
  room(c, u);
  const g = ss(seg(u, 0, 7)), R = lerp(22, 150, g), layers = Math.floor(g * 6), tapes = Math.floor(4 + g * 30);
  const bob = Math.abs(Math.sin(u * 10)) * 4;
  const pat = u > 7.4 ? Math.abs(Math.sin(u * 8)) : 0;
  const r = paperPerson(c, 'boy', 330, 1490, 1.9, { dir: 1, sit: 1, bob: u < 7 ? bob : 0, smile: 1, laugh: u > 7.4, armN: u < 7 ? [80 + Math.sin(u * 9) * 30, -40] : [100, -60 + pat * 20], armF: u < 7 ? [60 + Math.cos(u * 9) * 25, -30] : [40, -10] }, 5);
  desk(c);
  giftBall(c, 760, 1250 - R, R, layers, tapes);
  if (u < 1.2) cut(c, R4(735, 1206, 50, 44), '#E86A7A', 140, 1);
  if (u < 7) { const [hx, hy] = r.armN; tapeRoll(c, hx, hy, 30, u * 8); }
  tapeStrip(c, r.head[0] + 30, r.head[1] + 8, 40, .4, 14);
  cap(c, ['Just to be safe.'], fadeIO(u, 6.1, 9.8), 1720, 92);
}
// 3. TURNING POINT: the Postal Dove arrives, stares at the ball, then carries it over the sea, resting on a ship's mast.
function sDove(c, u) {
  if (u < 9.8) {
    room(c, u, { open: ss(seg(u, 0, .8)) });
    const lift = ss(seg(u, 7.6, 9.6)), by = 1250 - 150 - lift * 700, bx = 760 + lift * 160;
    const r = paperPerson(c, 'boy', 330, 1490, 1.9, { dir: 1, sit: 1, smile: 1, wide: u > 1 && u < 2.4, mouthO: u > 1 && u < 2.4, armN: u > 5.6 && u < 7.6 ? [110, -30] : [40, -10], armF: [30, -10] }, 5);
    desk(c);
    giftBall(c, bx, by, 150, 6, 34);
    tapeStrip(c, r.head[0] + 30, r.head[1] + 8, 40, .4, 14);
    if (u < 1.2) { const f = ss(seg(u, 0, 1.2)); dove(c, lerp(1180, 900, f), lerp(500, 820, f), 72, u * 12, -1); }
    else if (u < 5.4) { const look = u > 3.4; dove(c, 900, 786, 72, 0, look ? 1 : -1, null, true); if (u > 2.2) mark(c, 900, 600, 140, '?', ss(seg(u, 2.2, 2.5))); }
    else if (u < 7.6) { const strain = Math.sin(u * 40) * 4; dove(c, 790, 760 + strain, 72, u * 30, -1); c.strokeStyle = '#8A6A4A'; c.lineWidth = 4; c.beginPath(); c.moveTo(790, 796 + strain); c.lineTo(770, 952); c.stroke(); sweat(c, 720, 680, 18); }
    else { dove(c, bx + 30, by - 240 + Math.sin(u * 20) * 6, 72, u * 30, 1); c.strokeStyle = '#8A6A4A'; c.lineWidth = 4; c.beginPath(); c.moveTo(bx + 30, by - 204); c.lineTo(bx, by - 150); c.stroke(); }
    cap(c, ['The dove', 'had questions.'], fadeIO(u, 2.6, 6.8), 1720);
  } else {
    const v = u - 9.8, day = ss(seg(v, 2, 6)), rainy = ss(seg(v, 4.4, 5.8));
    cut(c, R4(-20, -20, W + 40, H + 40), mixc(mixc('#1C2A4C', '#F2B38A', day), '#A9BDB1', rainy), 150, 0);
    for (let i = 0; i < 5; i++) { const x = ((i * 300 - v * 260) % 1500 + 1500) % 1500 - 200, y = 250 + hash(i) * 600; cut(c, [...OV(x, y, 90, 40), ...OV(x + 80, y - 20, 70, 50)].slice(0, 26), mixc('#E8E2EE', '#FFFFFF', day), 160 + i, .8); }
    const seaOff = v * 220;
    scallop(c, 1420, 600, 70, mixc('#2E4C7A', '#4F8A44', rainy), seaOff, 170, .8); scallop(c, 1540, 500, 60, mixc('#3E5E92', '#5E9A52', rainy), seaOff * 1.3, 171, .8); scallop(c, 1680, 400, 50, mixc('#5A7BA8', '#7FA27E', rainy), seaOff * 1.7, 172, 1);
    if (rainy > 0) rainStrips(c, v, 50, .4 * rainy);
    // a ship passes; the dove rests on its mast for a moment
    const sx = lerp(1500, -500, seg(v, .6, 5.2));
    cut(c, [[sx - 160, 1440], [sx + 180, 1440], [sx + 140, 1510], [sx - 130, 1510]], '#B8413A', 180, 1.2); cut(c, R4(sx - 60, 1390, 120, 50), '#E8DCC0', 181, 1); cut(c, R4(sx - 4, 1120, 8, 280), '#4A3A2E', 182, .8);
    const rest = v > 1.9 && v < 3.3, lowP = Math.sin(v * 3) * 30;
    const dx = rest ? sx : 540, dy = rest ? 1120 - 48 : 860 + lowP + (v < 1.9 ? ss(seg(v, .8, 1.9)) * 200 : v > 3.3 ? 200 * (1 - ss(seg(v, 3.3, 4))) : 0);
    const by = dy + 210;
    c.strokeStyle = '#8A6A4A'; c.lineWidth = 3; c.beginPath(); c.moveTo(dx + 10, dy + 20); c.lineTo(dx, by - 70); c.stroke();
    giftBall(c, dx, by, 72, 6, 20);
    dove(c, dx, dy, 64, rest ? 0 : v * 30, 1, null, rest);
    if (rest) sweat(c, dx - 40, dy - 50, 12);
  }
}
// 4. Her verandah in the rain. Thump: the ball lands on the tea table; the exhausted dove flops; she laughs and shares her tea.
function sArrive(c, u) {
  const land = ss(seg(u, .8, 2.5)), hit = u > 2.5, jump = hit && u < 2.9 ? Math.sin((u - 2.5) / .4 * Math.PI) : 0;
  verandah(c, u, { clock: .1 });
  const laugh = u > 4.2 && u < 6.8, share = ss(seg(u, 7.2, 8.4));
  paperPerson(c, 'girl', 250, 1620, 1.9, { dir: 1, sit: 1, smile: 1, mouthO: u > 2.6 && u < 4.2, wide: u > 2.6 && u < 4.2, laugh, bob: laugh ? Math.abs(Math.sin(u * 14)) * 8 : 0, armN: u < 2.6 ? [80, -60] : [lerp(40, 90, share), lerp(-10, -20, share)], armF: [30, -20] }, 15);
  table(c, 1, jump);
  if (!hit) { const x = lerp(1200, 640, land), y = lerp(-200, 1320 - 150, land); giftBall(c, x, y, 150, 6, 34); dove(c, x + 30, y - 200, 72, u * 30, -1); c.strokeStyle = '#8A6A4A'; c.lineWidth = 3; c.beginPath(); c.moveTo(x + 30, y - 180); c.lineTo(x, y - 140); c.stroke(); }
  else {
    giftBall(c, 640, 1320 - 150 + jump * 10, 150, 6, 34);
    c.save(); c.translate(540, 1272); c.rotate(-.5 + .3 * share); dove(c, 0, 0, 64, 0, 1, null, true); c.restore();
    if (u < 7.2) { sweat(c, 520, 1220, 14); sweat(c, 600, 1210, 10); }
    if (share > .5) { cut(c, [[600, 1270], [646, 1270], [640, 1316], [606, 1316]], '#F4EAD2', 190, 1); if (u > 8.6) mark(c, 600, 1150, 70, '♥', 1); }
    if (jump > 0) for (let i = 0; i < 5; i++) { c.fillStyle = '#9C5A2E'; c.beginPath(); c.arc(445 + (i - 2) * 16, 1240 - jump * 60 - i % 2 * 20, 7, 0, 7); c.fill(); }
  }
}
// 5. Four minutes of unwrapping: the ball shrinks, the paper pile grows around her, tape ends up in her hair.
function sUnwrap(c, u) {
  const p = ss(seg(u, .5, 10)), R = lerp(150, 24, p);
  verandah(c, u, { clock: .1 + p * 4 / 60 * 12 });
  const peel = Math.sin(u * 9);
  const r = paperPerson(c, 'girl', 250, 1620, 1.9, { dir: 1, sit: 1, smile: u > 11 ? 1 : .6, armN: [100 + peel * 15, -30 + peel * 20], armF: [70 - peel * 10, -20] }, 15);
  table(c, 1);
  giftBall(c, 640, 1320 - R, R, 6 - Math.floor(p * 5), Math.floor(34 * (1 - p)) + 2);
  for (let i = 0; i < 3; i++) { const f = ((u * 1.3 + i / 3) % 1); if (u < 10) cut(c, [[0, 0], [40, 10], [16, 44]].map(([a, b]) => [lerp(640, 160 + i * 120, f) + a, lerp(1320 - R, 1500, f) - Math.sin(f * Math.PI) * 300 + b]), PAPERS[(i + Math.floor(u * 1.3)) % PAPERS.length], 200 + i, .8); }
  scraps(c, Math.floor(10 + p * 120), 260, 1900, 620, lerp(1800, 1180, p));
  tapeStrip(c, r.head[0] - 10, r.head[1] - 30, 60, -.5, 16); if (p > .4) tapeStrip(c, r.head[0] + 30, r.head[1] + 10, 36, .3, 12); if (p > .7) tapeStrip(c, r.head[0] - 30, r.head[1] + 30, 44, 1.2, 14);
  if (u > 10.5) { dove(c, 380, lerp(1700, 1180, ss(seg(u, 10.5, 11.5))), 64, 0, 1, null, true); }
  cap(c, ['Four minutes later.'], fadeIO(u, 10.8, 15.6), 330);
}
// 6. Inside: a tiny box, a folded paper heart and a note. She holds it to her heart.
function sNote(c, u) {
  cut(c, R4(-20, -20, W + 40, H + 40), '#A9BDB1', 50, 0); rainStrips(c, u, 40, .35);
  const hug = ss(seg(u, 6.2, 7.4));
  const pr = paperPerson(c, 'girl', 330, 2170, 4.2, { dir: 1, smile: 1, blush: ss(seg(u, 5, 6)), eyesShut: u > 7.2, look: u < 6.2 ? -1 : 0, armN: [lerp(10, 0, hug), lerp(95, 120, hug)], armF: [lerp(25, 10, hug), lerp(80, 110, hug)] }, 15);
  const nx = pr.armN[0] + 120, ny = pr.armN[1] - 60, open = ss(seg(u, 2.8, 3.8));
  c.save(); c.translate(nx, ny); c.rotate(lerp(-.04, -.3, hug)); c.scale(lerp(1, .7, hug), lerp(1, .7, hug));
  cut(c, R4(-170, 60, 340, 160), '#C9A97A', 210, 1.2); cut(c, R4(-170, 60, 340, 30), '#B08A5A', 211, 0);
  if (u < 3) { const h = ss(seg(u, .6, 2.4)); cut(c, [[-40, 60 - h * 80], [0, 20 - h * 120], [40, 60 - h * 80], [0, 100 - h * 80]], '#D6334E', 212, 1); }
  if (u > 2.8) { c.save(); c.scale(1, open); cut(c, R4(-220, -230, 440, 270), '#F7F1E3', 213, 1.4); c.restore(); if (open > .9) { c.font = '600 120px Caveat'; c.fillStyle = INK; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('Worth it.', 0, -95); cut(c, [[150, -40], [170, -60], [190, -40], [170, -10]], '#D6334E', 214, .4); } }
  c.restore();
  for (const [hx, hy] of [pr.armN, pr.armF]) cut(c, OV(hx, hy, 12 * 4.2), P.skinG, 215, 1);
  if (u > 7.4) for (let i = 0; i < 4; i++) { const f = ((u - 7.4) * .45 + i / 4) % 1; heart(c, 300 + i * 150 + Math.sin(f * 6 + i) * 30, 1000 - f * 600, 54, '#E86A7A', .85 * (1 - f)); }
  if (open > .9 && hug < .2) TXT.push({ id: 'note', text: 'Worth it.', x0: nx - 220, y0: ny - 230, x1: nx + 220, y1: ny + 40 });
}
// 7. Her reply: she holds up TWO rolls of tape. The dove hides behind the teapot. Later: an even bigger ball.
function sReply(c, u) {
  if (u < 5.9) {
    verandah(c, u, { clock: .45 });
    const up = ss(seg(u, .3, 1.2));
    paperPerson(c, 'girl', 250, 1620, 1.9, { dir: 1, sit: 1, laugh: u > 1.2, bob: u > 1.2 ? Math.abs(Math.sin(u * 8)) * 6 : 0, armN: [lerp(30, 160, up), -10], armF: [lerp(20, 150, up), -10] }, 15);
    scraps(c, 130, 260, 1900, 620, 1180);
    table(c, 0);
    const [hx, hy] = [250 + 120, 1000]; tapeRoll(c, hx + 40, hy - 200 * up + 120, 40, u * 4); tapeRoll(c, hx - 150, hy - 190 * up + 120, 40, -u * 4);
    const sneak = ss(seg(u, 3, 5));
    dove(c, lerp(640, 820, sneak), 1272 - Math.abs(Math.sin(u * 12)) * 10 * (sneak > 0 && sneak < 1), 64, 0, 1, null, true);
    if (u > 1.6 && u < 3.2) { mark(c, 650, 1100, 130, '!', 1); sweat(c, 600, 1210, 12); }
    table(c, 0); cut(c, OV(820, 1262, 60, 52), '#F4EAD2', 103, 1.2);
    cap(c, ['Her reply', 'used two rolls.'], fadeIO(u, 1.4, 5.6), 330);
  } else {
    const v = u - 5.9;
    verandah(c, u, { clock: .7 });
    paperPerson(c, 'girl', 250, 1620, 1.9, { dir: 1, sit: 1, smile: 1, blush: 1, armN: [120 + Math.abs(Math.sin(v * 6)) * 20, -60], armF: [30, -10] }, 15);
    scraps(c, 130, 260, 1900, 620, 1180);
    table(c, 0);
    giftBall(c, 660, 1320 - 190, 190, 10, 60, 9);
    tapeRoll(c, 900, 1296, 24, 0, true); tapeRoll(c, 950, 1300, 24, 1, true);
    cut(c, OV(820, 1262, 60, 52), '#F4EAD2', 103, 1.2);
    if (v > 1) { dove(c, 868, 1206, 56, 0, -1, null, true); cut(c, OV(820, 1262, 60, 52), '#F4EAD2', 103, 1.2); mark(c, 880, 1060, 110, '?', ss(seg(v, 1.4, 1.8))); }
    cap(c, ['A new love story,', 'every day.'], ss(seg(v, 1, 1.6)), 330, 84);
  }
}

const SCENES = [[0, 6, sHook, []], [6, 16, sWrap, []], [16, 32, sDove, [9.8]], [32, 42, sArrive, []], [42, 58, sUnwrap, []], [58, 68, sNote, []], [68, 82, sReply, [5.9]]];
window.render = t0 => {
  const T = Math.min(t0, window.DUR - 1e-4), t = Math.floor(T * 12) / 12; TXT = [];
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.drawImage(PAPER_IMG, 0, 0, W, H);
  const [s0, s1, fn, cuts] = SCENES.find(s => T >= s[0] && T < s[1]), u = t - s0;
  fn(ctx, u);
  ctx.globalAlpha = .28; ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(PAPER_IMG, 0, 0, W, H); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
  // scene change: a paper "wipe" (a sheet slides across), quick like a stop-motion cut
  let m = 0; if (s1 < window.DUR) m = Math.max(m, ss(seg(T, s1 - .35, s1))); if (s0 > 0) m = Math.max(m, 1 - ss(seg(T, s0, s0 + .3)));
  for (const k of cuts) if (Math.abs(T - s0 - k) < .3) m = Math.max(m, 1 - ss(Math.abs(T - s0 - k) / .3));
  if (m > 0) { ctx.save(); ctx.globalAlpha = 1; ctx.beginPath(); ctx.rect(0, 0, W * m, H); ctx.clip(); ctx.drawImage(PAPER_IMG, 0, 0, W, H); ctx.restore(); }
};
window.TEXTS = t => { window.render(t); return TXT.slice(); };
(async () => {
  PAPER_IMG = new Image(); PAPER_IMG.src = 'paper.jpg'; await PAPER_IMG.decode();
  await document.fonts.load('800 90px "Baloo Da 2"', 'He used a whole roll'); await document.fonts.load('600 90px Caveat', 'Worth it.');
  window.READY = true;
})();
