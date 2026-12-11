// sketch.js: pencil-on-notebook kit for Postal Doves. Ruled notebook paper, wobbly graphite lines that "boil"
// (redrawn 8 times a second like hand-drawn animation), colour-pencil fills a little off the line, stamps and index cards.
// Classic script after common.js.
const GRAPH = '#3A3940', RULE = 'rgba(92,132,196,.32)', MARGIN = 'rgba(214,80,80,.45)', PAGE = '#F4EFE1';
let BOIL = 0;
const jit = s => hash(s * 1.37 + BOIL * 91.3) - .5;
function circ(cx, cy, rx, ry = rx, n = 30, a0 = 0, a1 = Math.PI * 2) { const p = []; for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; p.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); } return p; }
function box(x, y, w, h, r = 0) {
  if (!r) return [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
  const p = [], q = (cx, cy, a0) => { for (let i = 0; i <= 5; i++) { const a = a0 + i / 5 * Math.PI / 2; p.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } };
  q(x + w - r, y + r, -Math.PI / 2); q(x + w - r, y + h - r, 0); q(x + r, y + h - r, Math.PI / 2); q(x + r, y + r, Math.PI); return p;
}
function limbPoly(x1, y1, x2, y2, w) { const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, nx = -dy / L * w / 2, ny = dx / L * w / 2; return [[x1 + nx, y1 + ny], [x2 + nx, y2 + ny], [x2 - nx, y2 - ny], [x1 - nx, y1 - ny]]; }
function skLine(c, pts, w = 3, col = GRAPH, closed = false, j = 2, seed = 1) {
  c.save(); c.lineJoin = 'round'; c.lineCap = 'round'; c.strokeStyle = col;
  for (let pass = 0; pass < 2; pass++) {
    c.beginPath(); pts.forEach(([x, y], i) => { const dx = jit(seed + i * 7.1 + pass * 13) * j * 2, dy = jit(seed + i * 11.3 + pass * 17) * j * 2; i ? c.lineTo(x + dx, y + dy) : c.moveTo(x + dx, y + dy); });
    if (closed) c.closePath(); c.globalAlpha = pass ? .45 : .9; c.lineWidth = pass ? w * .55 : w; c.stroke();
  }
  c.restore();
}
function skFill(c, pts, col, a = .82, seed = 1) {
  c.save(); c.globalAlpha = a; c.fillStyle = col; c.beginPath();
  pts.forEach(([x, y], i) => { const dx = 3 + jit(seed + i * 3.3) * 3, dy = 2 + jit(seed + i * 5.7) * 3; i ? c.lineTo(x + dx, y + dy) : c.moveTo(x + dx, y + dy); }); c.closePath(); c.fill();
  c.restore();
}
function shape(c, pts, fill, seed = 1, w = 3) { if (fill) skFill(c, pts, fill, .85, seed); skLine(c, pts, w, GRAPH, true, 1.8, seed); }
function hatch(c, pts, gap = 14, ang = .8, a = .35, seed = 1) {
  c.save(); c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); c.clip();
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; pts.forEach(([x, y]) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); });
  c.strokeStyle = GRAPH; c.globalAlpha = a; c.lineWidth = 1.6; const L = (x1 - x0) + (y1 - y0);
  for (let s = -L; s < L; s += gap) { c.beginPath(); c.moveTo(x0 + s + jit(seed + s) * 3, y1); c.lineTo(x0 + s + (y1 - y0) * ang, y0); c.stroke(); }
  c.restore();
}
let GRAIN = null;
function notebook(c, w = W, h = H, margin = true) {
  c.fillStyle = PAGE; c.fillRect(0, 0, w, h);
  if (!GRAIN) { GRAIN = document.createElement('canvas'); GRAIN.width = 540; GRAIN.height = 960; const g = GRAIN.getContext('2d'); for (let i = 0; i < 26000; i++) { g.fillStyle = `rgba(90,80,60,${.03 + Math.random() * .05})`; g.fillRect(Math.random() * 540, Math.random() * 960, 1.2, 1.2); } }
  c.drawImage(GRAIN, 0, 0, w, h);
  c.strokeStyle = RULE; c.lineWidth = 2; for (let y = 120; y < h; y += 64) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
  if (margin) { c.strokeStyle = MARGIN; c.lineWidth = 2.5; c.beginPath(); c.moveTo(96, 0); c.lineTo(96, h); c.stroke(); }
}
function hand(c, txt, x, y, size = 64, col = GRAPH, align = 'center', rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.font = `600 ${size}px Caveat`; c.fillStyle = col; c.textAlign = align; c.textBaseline = 'middle'; c.fillText(txt, 0, 0); c.restore(); }
// a rubber stamp that slams in
function stamp(c, txt, x, y, size, rot, p, id) {
  if (p <= 0) return; const s = 1 + (1 - Math.min(1, p * 3)) * .8, a = Math.min(1, p * 3);
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.globalAlpha = a * .88; c.font = `800 ${size}px "Baloo Da 2"`; const w = c.measureText(txt).width + size * .7;
  c.strokeStyle = '#C2403A'; c.lineWidth = size * .09; c.strokeRect(-w / 2, -size * .62, w, size * 1.24); c.fillStyle = '#C2403A'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, 0, size * .06); c.restore();
  if (p >= 1 && id) TXT.push({ id, text: txt, x0: x - w / 2, y0: y - size * .7, x1: x + w / 2, y1: y + size * .7 });
}
// an index card with handwriting
function qcard(c, x, y, w, h, lines, size, rot = 0, id = null, a = 1) {
  if (a <= 0) return; c.save(); c.globalAlpha = a; c.translate(x, y); c.rotate(rot);
  c.shadowColor = 'rgba(0,0,0,.18)'; c.shadowBlur = 14; c.shadowOffsetY = 6; c.fillStyle = '#FFFDF6'; c.fillRect(-w / 2, -h / 2, w, h); c.shadowColor = 'transparent';
  skLine(c, box(-w / 2, -h / 2, w, h), 2.2, GRAPH, true, 1.2, 77); c.strokeStyle = MARGIN; c.lineWidth = 2; c.beginPath(); c.moveTo(-w / 2, -h / 2 + h * .2); c.lineTo(w / 2, -h / 2 + h * .2); c.stroke();
  lines.forEach((s, i) => hand(c, s, 0, (i - (lines.length - 1) / 2) * size * 1.02 + h * .08, size, '#1F2A55')); c.restore();
  if (id && a >= 1) TXT.push({ id, text: lines.join(' '), x0: x - w / 2, y0: y - h / 2, x1: x + w / 2, y1: y + h / 2 });
}

// ---------- the couple in pencil: same series colours, a big round head, simple features ----------
function sketchPerson(c, who, x, y, k, pose = {}, seed = 1) {
  const boy = who === 'boy', d = pose.dir || 1, sit = pose.sit !== false, out = {};
  const skin = boy ? P.skinB : P.skinG, top = boy ? P.coat : P.kameez, topD = boy ? P.coatSh : P.kameezSh, leg = boy ? P.pants : P.salwar;
  const X = v => x + v * k * d, Y = v => y + (v - (pose.bob || 0)) * k;
  const bT = sit ? -175 : -250, bB = sit ? -5 : -90, hY = sit ? -245 : -320, sY = sit ? -150 : -225;
  const hx = X(6), hy = Y(hY), hr = 70 * k, F = (fx, fy) => [hx + fx * hr * d, hy + fy * hr];
  const chain = (pts, w, col, s) => { for (let i = 0; i < pts.length - 1; i++) shape(c, limbPoly(...pts[i], ...pts[i + 1], w * k), col, s + i, 2.6); };
  if (!boy) shape(c, [F(-.95, -.3), F(-1.08, 1.0), F(-1.0, 1.95), F(-.25, 1.95), F(-.35, .6)], P.hair, seed + 1);
  if (pose.back) { const D = Math.PI / 180, a1 = pose.back[0] * D, a2 = (pose.back[0] + pose.back[1]) * D, sx = X(-6), sy = Y(sY); const e = [sx + Math.sin(a1) * 78 * k * d, sy + Math.cos(a1) * 78 * k], h2 = [e[0] + Math.sin(a2) * 72 * k * d, e[1] + Math.cos(a2) * 72 * k]; chain([[sx, sy], e, h2], 26, topD, seed + 60); shape(c, circ(h2[0], h2[1], 14 * k), skin, seed + 64); out.back = h2; }
  if (sit) { chain([[X(-6), Y(-22)], [X(88), Y(-22)], [X(94), Y(110)]], 34, leg, seed + 2); shape(c, circ(X(106), Y(116), 24 * k, 9 * k), '#2A2226', seed + 5); }
  else for (const s of [-1, 1]) { const w = Math.sin(pose.walk || 0) * 16 * s; chain([[X(s * 18), Y(-100)], [X(s * 20 + w), Y(-6)]], 32, leg, seed + 6 + s); shape(c, circ(X(s * 20 + w + 10), Y(-2), 22 * k, 8 * k), '#2A2226', seed + 9 + s); }
  if (boy) shape(c, box(x - 60 * k, Y(bT), 120 * k, (bB - bT) * k, 40 * k), top, seed + 10);
  else shape(c, [[X(-50), Y(bT + 12)], [X(-20), Y(bT)], [X(20), Y(bT)], [X(50), Y(bT + 12)], [X(70), Y(bB + (sit ? 8 : 46))], [X(-70), Y(bB + (sit ? 8 : 46))]], top, seed + 10);
  if (boy) { shape(c, box(x - 56 * k, Y(bT - 6), 112 * k, 28 * k, 12 * k), P.scarf, seed + 11); shape(c, limbPoly(X(24), Y(bT + 16), X(30), Y(bT + 84), 22 * k), P.scarf, seed + 12); }
  else shape(c, limbPoly(X(-46), Y(bT + 6), X(58), Y(bB - 26), 26 * k), P.dupatta, seed + 11);
  if (pose.tie) { const tx = X(-2), ty = Y(bT + 20); shape(c, [[tx - 12 * k, ty], [tx + 12 * k, ty], [tx + 20 * k, ty + 90 * k], [tx, ty + 112 * k], [tx - 20 * k, ty + 90 * k]], '#FFFDF6', seed + 13, 2.4); c.save(); c.strokeStyle = RULE; c.lineWidth = 2; for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(tx - 16 * k, ty + i * 26 * k); c.lineTo(tx + 16 * k, ty + i * 26 * k); c.stroke(); } c.restore(); }
  // head
  shape(c, circ(hx, hy, hr, hr * 1.02), skin, seed + 20);
  const hair = []; for (let i = 0; i <= 14; i++) { const a = Math.PI * (.85 + i / 14); hair.push(F(Math.cos(a) * 1.03, Math.sin(a) * 1.03)); }
  hair.push(F(.35, -.42), F(.05, -.3), F(-.45, -.12), F(-.8, .35)); shape(c, hair, P.hair, seed + 21);
  // face
  const look = pose.look === 'up' ? -9 : pose.look === 'down' ? 9 : 0, ex1 = hx + 14 * k * d, ex2 = hx + 42 * k * d, ey = hy + (4 + look) * k;
  c.save(); c.strokeStyle = GRAPH; c.fillStyle = GRAPH; c.lineCap = 'round'; c.lineWidth = 4 * k;
  for (const e of [ex1, ex2]) {
    if (pose.eyesShut || pose.mouth === 'laugh') { c.beginPath(); c.arc(e, ey + 2 * k, 6 * k, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); }
    else { c.beginPath(); c.ellipse(e, ey, (pose.wide ? 7 : 5) * k, (pose.wide ? 9 : 7) * k, 0, 0, 7); c.fill(); }
  }
  if (pose.brow) { const lo = pose.brow === 'angry' ? 13 : 21, hi = pose.brow === 'angry' ? 22 : 13; c.lineWidth = 3.4 * k; c.beginPath(); c.moveTo(ex1 - 10 * k * d, ey - hi * k); c.lineTo(ex1 + 9 * k * d, ey - lo * k); c.moveTo(ex2 - 9 * k * d, ey - lo * k); c.lineTo(ex2 + 10 * k * d, ey - hi * k); c.stroke(); }
  const mx = hx + 30 * k * d, my = hy + 34 * k, m = pose.mouth || 'smile'; c.lineWidth = 3.6 * k;
  if (m === 'smile') { c.beginPath(); c.arc(mx, my - 8 * k, 11 * k, .5, Math.PI - .5); c.stroke(); }
  else if (m === 'frown') { c.beginPath(); c.arc(mx, my + 10 * k, 10 * k, Math.PI + .6, Math.PI * 2 - .6); c.stroke(); }
  else if (m === 'o') { c.beginPath(); c.ellipse(mx, my, 6 * k, 8 * k, 0, 0, 7); c.fill(); }
  else if (m === 'wobble') { c.beginPath(); for (let i = 0; i <= 8; i++) c.lineTo(mx - 10 * k + i * 2.5 * k, my + (i % 2 ? 3 : -3) * k); c.stroke(); }
  else if (m === 'talk') { c.beginPath(); c.ellipse(mx, my, 9 * k, (3 + Math.abs(Math.sin(BOIL * 1.7)) * 6) * k, 0, 0, 7); c.fill(); }
  else if (m === 'laugh') { c.beginPath(); c.moveTo(mx - 12 * k, my - 4 * k); c.quadraticCurveTo(mx, my + 18 * k, mx + 12 * k, my - 4 * k); c.closePath(); c.fillStyle = '#7A2A32'; c.fill(); }
  else { c.beginPath(); c.moveTo(mx - 8 * k, my); c.lineTo(mx + 8 * k, my); c.stroke(); }
  if (pose.blush) { c.fillStyle = `rgba(232,106,122,${.5 * pose.blush})`; for (const e of [ex1 - 6 * k * d, ex2 + 6 * k * d]) { c.beginPath(); c.ellipse(e, ey + 18 * k, 9 * k, 5 * k, 0, 0, 7); c.fill(); } }
  c.restore();
  if (pose.sweat) { const sx = hx - 52 * k * d, sy = hy - 40 * k; shape(c, [[sx, sy - 16 * k], [sx + 10 * k, sy + 6 * k], [sx, sy + 14 * k], [sx - 10 * k, sy + 6 * k]], '#9FD0F0', seed + 30, 2); }
  // front arm
  if (pose.arm) {
    const D = Math.PI / 180, a1 = pose.arm[0] * D, a2 = (pose.arm[0] + pose.arm[1]) * D, sx = X(4), sy = Y(sY);
    const e = [sx + Math.sin(a1) * 78 * k * d, sy + Math.cos(a1) * 78 * k], h2 = [e[0] + Math.sin(a2) * 72 * k * d, e[1] + Math.cos(a2) * 72 * k];
    out.hand = h2; if (pose.holdBefore) pose.holdBefore(h2);
    chain([[sx, sy], e, h2], 28, top, seed + 40); shape(c, circ(h2[0], h2[1], 15 * k), skin, seed + 44);
  }
  out.head = [hx, hy]; return out;
}
