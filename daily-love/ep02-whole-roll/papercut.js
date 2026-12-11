// papercut.js: Postal Doves paper cut-out style kit: hand-cut paper shapes with soft drop shadows, and the Boy and
// the Girl redrawn as paper puppets with the SAME series design (navy coat + red scarf + short black hair;
// mustard kameez + teal dupatta + long dark hair). Classic script after engine.js and common.js.

// a hand-cut paper shape: edges get small deterministic wobbles, then a soft shadow as if the paper sits above the page
function cut(c, pts, col, seed = 1, lift = 1, a = 1) {
  withSeed(seed, () => {
    const out = [];
    for (let i = 0; i < pts.length; i++) {
      const [x0, y0] = pts[i], [x1, y1] = pts[(i + 1) % pts.length], L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.round(L / 26));
      const nx = -(y1 - y0) / (L || 1), ny = (x1 - x0) / (L || 1);
      for (let k = 0; k < n; k++) { const f = k / n, j = k === 0 ? 0 : rnd(-1.6, 1.6); out.push([lerp(x0, x1, f) + nx * j, lerp(y0, y1, f) + ny * j]); }
    }
    c.save(); c.globalAlpha = a;
    if (lift > 0) { c.shadowColor = 'rgba(40,28,18,.34)'; c.shadowBlur = 7 * lift; c.shadowOffsetX = 3 * lift; c.shadowOffsetY = 5 * lift; }
    c.beginPath(); out.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); c.fillStyle = col; c.fill(); c.restore();
  });
}
const R4 = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
const OV = (cx, cy, rx, ry = rx, n = 26, rot = 0) => { const p = []; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, x = Math.cos(a) * rx, y = Math.sin(a) * ry; p.push([cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)]); } return p; };
// a rotated box from a joint: start (x,y), angle a (radians, 0 = straight down), length, width
function limbPts(x, y, a, len, w) { const dx = Math.sin(a), dy = Math.cos(a), nx = dy, ny = -dx; return [[x + nx * w / 2, y + ny * w / 2], [x - nx * w / 2, y - ny * w / 2], [x - nx * w * .45 + dx * len, y - ny * w * .45 + dy * len], [x + nx * w * .45 + dx * len, y + ny * w * .45 + dy * len]]; }
// scalloped strip (hills, sea, tea rows): top edge made of bumps
function scallop(c, y, h, bump, col, off = 0, seed = 1, lift = 1) {
  const pts = [[-40, y + h]]; for (let x = -40 - ((off % (bump * 2)) + bump * 2) % (bump * 2); x < W + bump * 2; x += bump / 3) pts.push([x, y - Math.abs(Math.sin((x + off) / bump * Math.PI / 2)) * bump * .5]);
  pts.push([W + 40, y + h]); cut(c, pts, col, seed, lift);
}
function rainStrips(c, t, n = 80, a = .5, seed = 3) {
  c.save(); c.fillStyle = `rgba(235,243,250,${a})`;
  for (let i = 0; i < n; i++) { const x = hash(i * 1.3 + seed) * (W + 300) - 150, y = ((hash(i * 2.9 + seed) * H + t * 1400) % (H + 200)) - 100; c.save(); c.translate(x - (y * .18), y); c.rotate(.18); c.fillRect(-2, 0, 4, 40 + hash(i) * 40); c.restore(); }
  c.restore();
}

// ---------- the paper puppets ----------
// pose: { dir, sit, armN/armF: [shoulder deg, elbow deg] (0 = hanging down, + swings forward/up), smile 0..1, laugh, blush, eyesShut, mouthO, look:-1..1 (eyes up/down), bob }
function paperPerson(c, who, x, y, k, pose = {}, seed = 5) {
  const boy = who === 'boy', dir = pose.dir || 1, D = Math.PI / 180, sit = pose.sit, oy = (sit ? 30 : 0) - (pose.bob || 0);
  const X = v => x + v * k * dir, Y = v => y + (v + oy) * k, out = {};
  const skin = boy ? P.skinB : P.skinG, top = boy ? P.coat : P.kameez, topSh = boy ? P.coatSh : P.kameezSh;
  const shX = 0, shY = -292, hx = X(4), hy = Y(-350), hr = 36 * k;
  const arm = (key, s) => {
    const A = pose[key] || [s * 6, 10], a1 = A[0] * D * dir, a2 = (A[0] + A[1]) * D * dir;
    const sx = X(shX + s * 4), sy = Y(shY + 12), ex = sx + Math.sin(a1) * 68 * k, ey = sy + Math.cos(a1) * 68 * k, hx2 = ex + Math.sin(a2) * 62 * k, hy2 = ey + Math.cos(a2) * 62 * k;
    cut(c, limbPts(sx, sy, a1, 70 * k, 24 * k), s < 0 ? topSh : top, seed + 10 + s, 1);
    cut(c, limbPts(ex, ey, a2, 58 * k, 17 * k), s < 0 ? mixc(skin, '#000000', .12) : skin, seed + 20 + s, 1);
    cut(c, OV(hx2, hy2, 11 * k), s < 0 ? mixc(skin, '#000000', .12) : skin, seed + 30 + s, .8);
    out[key] = [hx2, hy2];
  };
  if (!boy) cut(c, [[X(-34), Y(-372)], [X(30), Y(-392)], [X(-6), Y(-210)], [X(-50), Y(-230)]], P.hair, seed + 1, 1);   // her long hair, behind
  arm('armF', -1);
  // legs
  if (sit) for (const s of [-1, 1]) { cut(c, R4(Math.min(X(-14 + s * 8), X(66)), Y(-138), Math.abs(X(66) - X(-14 + s * 8)), 30 * k), boy ? P.pants : P.salwar, seed + 40 + s, .8); cut(c, R4(X(54 + s * 6) - 13 * k, Y(-132), 26 * k, 132 * k), boy ? P.pants : P.salwar, seed + 42 + s, .8); cut(c, R4(X(52 + s * 6) - 6 * k, Y(-12), 34 * k * dir, 14 * k), '#2A2226', seed + 44 + s, .6); }
  else for (const s of [-1, 1]) { const w = Math.sin(pose.walk || 0) * 14 * s; cut(c, R4(X(s * 14 + w) - 13 * k, Y(-160), 26 * k, 150 * k), boy ? P.pants : P.salwar, seed + 40 + s, .8); cut(c, R4(X(s * 14 + w) - 10 * k, Y(-14), 34 * k * dir, 14 * k), '#2A2226', seed + 44 + s, .6); }
  // body
  if (boy) { cut(c, [[X(-44), Y(shY)], [X(44), Y(shY)], [X(52), Y(sit ? -118 : -128)], [X(-52), Y(sit ? -118 : -128)]], top, seed + 50, 1.2); cut(c, R4(X(-3) - 3 * k, Y(shY + 20), 6 * k, 150 * k), topSh, seed + 51, 0); for (let i = 0; i < 3; i++) cut(c, OV(X(10), Y(shY + 50 + i * 40), 5 * k), '#E8DCC0', seed + 52 + i, .3); }
  else { cut(c, [[X(-40), Y(shY)], [X(40), Y(shY)], [X(60), Y(sit ? -110 : -70)], [X(-60), Y(sit ? -110 : -70)]], top, seed + 50, 1.2); cut(c, R4(X(-60), Y(sit ? -126 : -86), 120 * k * dir, 12 * k), P.kameezSh, seed + 51, 0); }
  // neck, head
  cut(c, R4(X(-9), Y(shY - 30), 18 * k * dir, 36 * k), skin, seed + 60, .5);
  if (boy) { cut(c, [[X(-36), Y(shY + 4)], [X(36), Y(shY + 4)], [X(30), Y(shY + 26)], [X(-30), Y(shY + 26)]], P.scarf, seed + 61, .8); cut(c, R4(X(-26), Y(shY + 14), 18 * k * dir, 90 * k), P.scarf, seed + 62, .8); }
  else cut(c, [[X(-40), Y(shY + 2)], [X(-24), Y(shY - 4)], [X(56), Y(-150)], [X(40), Y(-136)]], P.dupatta, seed + 61, 1);
  cut(c, OV(hx, hy, hr, hr * 1.06), skin, seed + 63, 1);
  cut(c, OV(hx - 26 * k * dir, hy + 4 * k, 8 * k, 11 * k), mixc(skin, '#000000', .1), seed + 64, .4);
  if (boy) cut(c, [[hx - 38 * k * dir, hy + 2 * k], [hx - 36 * k * dir, hy - 24 * k], [hx - 14 * k * dir, hy - 42 * k], [hx + 20 * k * dir, hy - 40 * k], [hx + 38 * k * dir, hy - 18 * k], [hx + 34 * k * dir, hy - 8 * k], [hx + 8 * k * dir, hy - 18 * k], [hx - 22 * k * dir, hy - 12 * k], [hx - 26 * k * dir, hy + 4 * k]], P.hair, seed + 65, .8);
  else cut(c, [[hx - 40 * k * dir, hy + 30 * k], [hx - 40 * k * dir, hy - 20 * k], [hx - 14 * k * dir, hy - 42 * k], [hx + 24 * k * dir, hy - 38 * k], [hx + 40 * k * dir, hy - 14 * k], [hx + 18 * k * dir, hy - 22 * k], [hx - 14 * k * dir, hy - 10 * k], [hx - 22 * k * dir, hy + 30 * k]], P.hair, seed + 65, .8);
  // face (drawn, not cut)
  const ex = hx + 8 * k * dir, ey = hy - 2 * k - (pose.look || 0) * 4 * k; c.save(); c.fillStyle = INK; c.strokeStyle = INK; c.lineCap = 'round'; c.lineWidth = 3 * k;
  for (const e of [ex, ex + 18 * k * dir]) { if (pose.eyesShut || pose.laugh) { c.beginPath(); c.arc(e, ey + 2 * k, 4.5 * k, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); } else { c.beginPath(); c.ellipse(e, ey, (pose.wide ? 4.6 : 3.2) * k, (pose.wide ? 5.6 : 4.2) * k, 0, 0, 7); c.fill(); } }
  const mx = hx + 16 * k * dir, my = hy + 16 * k;
  if (pose.mouthO) { c.beginPath(); c.ellipse(mx, my, 5 * k, 7 * k, 0, 0, 7); c.fill(); }
  else if (pose.laugh) { c.beginPath(); c.moveTo(mx - 9 * k, my - 2 * k); c.quadraticCurveTo(mx, my + 14 * k, mx + 9 * k, my - 2 * k); c.closePath(); c.fillStyle = '#7A2A32'; c.fill(); }
  else if ((pose.smile ?? 1) > .1) { c.lineWidth = 2.6 * k; c.beginPath(); c.arc(mx, my - 4 * k, 8 * k, .5, Math.PI - .5); c.stroke(); }
  else { c.lineWidth = 2.6 * k; c.beginPath(); c.moveTo(mx - 6 * k, my + 2 * k); c.lineTo(mx + 6 * k, my + 2 * k); c.stroke(); }
  if (pose.blush) { c.fillStyle = `rgba(232,106,122,${.5 * pose.blush})`; c.beginPath(); c.ellipse(hx + 26 * k * dir, hy + 8 * k, 8 * k, 5 * k, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(hx - 4 * k * dir, hy + 8 * k, 7 * k, 5 * k, 0, 0, 7); c.fill(); }
  c.restore();
  out.head = [hx, hy]; out.k = k;
  arm('armN', 1);
  return out;
}
// a strip of sticky tape (pale, see-through) at x,y rotated r
function tapeStrip(c, x, y, len, r, w = 26, a = .62) { c.save(); c.translate(x, y); c.rotate(r); c.fillStyle = `rgba(244,232,184,${a})`; c.fillRect(-len / 2, -w / 2, len, w); c.strokeStyle = `rgba(200,180,120,${a * .6})`; c.lineWidth = 1.5; c.strokeRect(-len / 2, -w / 2, len, w); c.restore(); }
function tapeRoll(c, x, y, r, rot = 0, empty = false) {
  cut(c, OV(x, y, r), empty ? '#C9A97A' : '#EADBA8', 7, 1); cut(c, OV(x, y, r * .55), '#B08A5A', 8, 0); cut(c, OV(x, y, r * .45), '#00000000', 9, 0);
  c.save(); c.fillStyle = '#F4EAD2'; c.beginPath(); c.arc(x, y, r * .44, 0, 7); c.fill(); c.restore();
  if (!empty) { c.strokeStyle = 'rgba(160,130,80,.5)'; c.lineWidth = 2; c.beginPath(); c.arc(x, y, r * .8, rot, rot + 4); c.stroke(); }
}
// the over-wrapped gift: a ball of paper layers with tape everywhere
const PAPERS = ['#E86A7A', '#5A8FD8', '#EDE6D6', '#7BC47F', '#F2B544', '#B57EDC', '#F28C5A'];
function giftBall(c, x, y, R, layers = 6, tapes = 30, seed = 3) {
  if (R <= 2) return;
  cut(c, OV(x, y, R, R * .96), PAPERS[layers % PAPERS.length], seed, 1.4);
  withSeed(seed + 1, () => {
    for (let i = 0; i < Math.min(layers, 10); i++) { const a = rnd(0, 6.28), r = R * rnd(.2, .75), s = R * rnd(.18, .34); cut(c, OV(x + Math.cos(a) * r, y + Math.sin(a) * r * .9, s, s * .7, 7, rnd(0, 3)), PAPERS[(layers + i + 1) % PAPERS.length], seed + 10 + i, .3); }
    if (layers % PAPERS.length === 2) { c.strokeStyle = 'rgba(90,90,90,.35)'; c.lineWidth = 2; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(x - R * .5, y - R * .4 + i * R * .16); c.lineTo(x + R * .4, y - R * .42 + i * R * .16); c.stroke(); } }
    for (let i = 0; i < tapes; i++) { const a = rnd(0, 6.28), r = R * Math.sqrt(rnd()) * .85; tapeStrip(c, x + Math.cos(a) * r, y + Math.sin(a) * r, R * rnd(.5, 1.2), rnd(0, 3.14), Math.max(8, R * .14)); }
  });
}
