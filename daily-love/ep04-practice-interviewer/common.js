// common.js: Postal Doves shared cast and helpers (the Boy, the Girl, the Postal Dove, places, captions). Classic script after engine.js.
const cv = document.getElementById('c'), ctx = cv.getContext('2d');
let PAPER_IMG = null, OFF = null;

// ---------- the couple's fixed design (same every episode) ----------
const P = {
  coat: '#24385C', coatSh: '#18284A', scarf: '#C2403A', pants: '#2A2A33', skinB: '#B97B45',
  kameez: '#D9A531', kameezSh: '#A97B1C', dupatta: '#2F8F8A', salwar: '#EADBBE', skinG: '#C48A57', hair: '#1B1616',
  phone: '#1D1D26', warm: '#FFD27A', leaf: '#4F8A44', leaf2: '#5E9A52', leaf3: '#3C7138', snow: '#F4F7FB',
};
const HOUSE = ['#B8413A', '#D99A3E', '#3C7F86', '#E8DCC0', '#5A7BA8', '#6E8F5A', '#C9774A', '#8E4B5E'];

// ---------- helpers ----------
function wash(c, pts, col, a = .5, seed = 1) {
  withSeed(seed, () => { for (let k = 0; k < 3; k++) { c.beginPath(); pts.forEach(([x, y], i) => { const jx = x + rnd(-4, 4), jy = y + rnd(-4, 4); i ? c.lineTo(jx, jy) : c.moveTo(jx, jy); }); c.closePath(); c.fillStyle = rgba(col, a / 3 * 1.6); c.fill(); } });
}
const rectW = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
function glowAt(c, x, y, r, col = '255,214,140', a = 1) { if (a <= 0) return; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${.7 * a})`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); }
function vgrad(c, x, y0, w, y1, stops, a = 1) { const g = c.createLinearGradient(0, y0, 0, y1); stops.forEach(([o, col]) => g.addColorStop(o, rgba(col, a))); c.fillStyle = g; c.fillRect(x, y0, w, y1 - y0); }
function heart(c, x, y, s, col, a = 1) {
  c.save(); c.translate(x, y); c.scale(s / 20, s / 20); c.beginPath(); c.moveTo(0, 18);
  c.bezierCurveTo(-26, 0, -18, -22, 0, -8); c.bezierCurveTo(18, -22, 26, 0, 0, 18); c.fillStyle = rgba(col, a); c.fill(); c.restore();
}
function star(c, x, y, r, a = 1, col = '#FFF6D8') {
  if (a <= 0) return; glowAt(c, x, y, r * 6, '255,240,200', .5 * a);
  c.save(); c.translate(x, y); c.beginPath(); for (let i = 0; i < 8; i++) { const rr = i % 2 ? r * .35 : r, an = i / 8 * Math.PI * 2 - Math.PI / 2; c.lineTo(Math.cos(an) * rr, Math.sin(an) * rr); } c.closePath(); c.fillStyle = rgba(col, a); c.fill(); c.restore();
}

// ---------- skies and places ----------
function nightSky(c, y0, y1, dusk = 0) {
  vgrad(c, 0, y0, W, y1, [[0, mixc('#121D38', '#2D4A7C', dusk)], [.6, mixc('#22365E', '#6F8DB8', dusk)], [1, mixc('#3D5A88', '#F0A868', dusk)]], .95);
}
function stars(c, y0, y1, a, t, n = 40, seed = 3) {
  if (a <= 0) return; for (let i = 0; i < n; i++) { const x = hash(i * 3.1 + seed) * W, y = y0 + hash(i * 7.7 + seed) * (y1 - y0), tw = .55 + .45 * Math.sin(t * 2 + i); c.fillStyle = rgba('#F5F1E0', a * tw * (.4 + hash(i) * .6)); c.beginPath(); c.arc(x, y, 1.4 + hash(i * 2.3) * 2.2, 0, 7); c.fill(); }
}
function snow(c, t, n = 90, a = .85, seed = 1, region = [0, H]) {
  for (let i = 0; i < n; i++) { const sp = 35 + hash(i + seed) * 70, h = region[1] - region[0]; const y = region[0] + ((hash(i * 1.7 + seed) * h + t * sp) % h), x = (hash(i * 4.1 + seed) * (W + 60) - 30 + Math.sin(t * .8 + i) * 22); const r = 2 + hash(i * 9.3) * 4; c.fillStyle = rgba(P.snow, a * (.5 + hash(i * 5.5) * .5)); c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
}
// a row of tall gabled harbour houses; dusk 0..1 darkens walls; lit 0..1 switches windows on
function houses(c, x0, baseY, k, seed, dusk, lit, special = null) {
  withSeed(seed, () => {
    let x = x0, i = 0; const wins = [];
    while (x < W + 40) {
      const w = rnd(110, 165) * k, h = rnd(250, 420) * k, col = mixc(HOUSE[(seed + i * 3) % HOUSE.length], '#1C2846', dusk * .6);
      const isSp = special && i === special.i, hh = isSp ? h * 1.3 : h;
      wash(c, rectW(x, baseY - hh, w, hh), col, .95, seed * 31 + i);
      const roof = mixc(col, '#201820', .45), g = rnd() < .6;
      if (g) wash(c, [[x - 4, baseY - hh + 2], [x + w / 2, baseY - hh - w * .45], [x + w + 4, baseY - hh + 2]], roof, .95, seed * 17 + i);
      else wash(c, [[x - 4, baseY - hh + 2], [x + w * .2, baseY - hh - w * .3], [x + w * .8, baseY - hh - w * .3], [x + w + 4, baseY - hh + 2]], roof, .95, seed * 17 + i);
      const cols = w > 135 * k ? 3 : 2, rows = Math.floor(hh / (80 * k)) - 1;
      for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) {
        const wx = x + w * (q + .5) / cols - 11 * k, wy = baseY - hh + 40 * k + r * 78 * k, on = isSp && r === 1 && q === 0 ? special.on : hash(i * 13 + r * 5 + q * 3 + seed) < lit;
        wins.push([wx, wy, on, isSp && r === 1 && q === 0]);
      }
      x += w + rnd(-4, 6) * k; i++;
    }
    for (const [wx, wy, on, sp] of wins) {
      c.fillStyle = on ? rgba(P.warm, .95) : rgba('#22304D', .55 + dusk * .3); c.fillRect(wx, wy, 22 * k, 34 * k);
      if (on) glowAt(c, wx + 11 * k, wy + 17 * k, (sp ? 90 : 40) * k, '255,205,120', sp ? .8 : .45);
    }
  });
}
function water(c, y0, y1, t, night = 1) {
  vgrad(c, 0, y0, W, y1, [[0, mixc('#5C7AA6', '#1B2B4C', night)], [1, mixc('#3E5880', '#0F1A33', night)]], .82);
  for (let i = 0; i < 26; i++) { const y = y0 + 12 + hash(i * 3.3) * (y1 - y0 - 20), x = hash(i * 8.1) * W + Math.sin(t * .9 + i) * 30, l = 40 + hash(i) * 120; c.strokeStyle = rgba('#C9D8EE', .18 + hash(i * 2) * .2); c.lineWidth = 3; c.beginPath(); c.moveTo(x, y); c.lineTo(x + l, y); c.stroke(); }
}
function harbour(c, baseY, waterEnd, k, t, dusk, lit, special) {
  // distant hills, houses, mirrored houses in the water
  wash(c, [[0, baseY - 330 * k], [260, baseY - 420 * k], [620, baseY - 360 * k], [1080, baseY - 460 * k], [1080, baseY], [0, baseY]], mixc('#3D5478', '#17223D', dusk), .8, 5);
  houses(c, -30, baseY, k, 4, dusk, lit, special);
  water(c, baseY, waterEnd, t, Math.max(.3, dusk));
  c.save(); c.beginPath(); c.rect(0, baseY, W, waterEnd - baseY); c.clip(); c.globalAlpha = .28; c.translate(0, baseY * 2 + 6); c.scale(1, -1); houses(c, -30, baseY, k, 4, dusk, lit, special); c.restore();
  for (let i = 0; i < 2; i++) boat(c, 220 + i * 520 + Math.sin(t * .4 + i) * 8, baseY + 70 + i * 40, .9 + i * .2, t + i, dusk);
}
function boat(c, x, y, k, t, dusk) {
  const bob = Math.sin(t * 1.3) * 4; c.save(); c.translate(x, y + bob);
  wash(c, [[-70 * k, 0], [70 * k, 0], [52 * k, 26 * k], [-50 * k, 26 * k]], mixc('#B8413A', '#2A1F2E', dusk * .6), .95, 9 + Math.round(x));
  c.strokeStyle = rgba('#2B2520', .8); c.lineWidth = 4 * k; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -120 * k); c.stroke();
  wash(c, [[4 * k, -112 * k], [58 * k, -12 * k], [4 * k, -12 * k]], mixc('#E8DCC0', '#7083A8', dusk), .85, 7 + Math.round(x)); c.restore();
}
function lampPost(c, x, y, h, on = 1) {
  c.strokeStyle = rgba('#1E2233', .92); c.lineWidth = 12; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - h); c.stroke();
  c.lineWidth = 8; c.beginPath(); c.arc(x + 30, y - h, 30, Math.PI, Math.PI * 1.9); c.stroke();
  glowAt(c, x + 56, y - h + 30, 200, '255,200,120', .8 * on); c.fillStyle = rgba(P.warm, on); c.beginPath(); c.arc(x + 56, y - h + 26, 13, 0, 7); c.fill();
}
function warmSky(c, y0, y1, set = 0) {
  vgrad(c, 0, y0, W, y1, [[0, mixc('#D9706A', '#5E4C86', set)], [.5, mixc('#F2A46A', '#C77A8E', set)], [1, mixc('#FCDE9C', '#F0B08A', set)]], .95);
}
// rounded tea hills with rows of bushes and thin shade trees
function teaHills(c, hy, t, seed = 2, set = 0) {
  const tone = v => mixc(v, '#3A3858', set * .45);
  wash(c, [[0, hy - 60], [300, hy - 150], [700, hy - 90], [1080, hy - 170], [1080, hy + 200], [0, hy + 200]], tone('#7E9C78'), .85, seed);
  const layers = [[hy + 40, '#5E9A52', 90], [hy + 260, '#4F8A44', 120], [hy + 520, '#3F7A3E', 150]];
  layers.forEach(([y, col, amp], li) => {
    const pts = []; for (let i = 0; i <= 12; i++) { const x = i / 12 * W; pts.push([x, y - Math.sin(i / 12 * Math.PI * (1.2 + li * .3) + li) * amp * .6]); }
    wash(c, [...pts, [W, H + 20], [0, H + 20]], tone(col), .95, seed + li * 7);
    withSeed(seed + li * 11, () => { const L = []; for (let r = 0; r < 7; r++) { const off = 34 + r * (44 + li * 10); for (let i = 0; i < 12; i++) { const [xa, ya] = pts[i], [xb, yb] = pts[i + 1]; L.push(mk(qcurve(xa, ya + off, xb, yb + off, -4, 4), 18 + li * 6, tone(mixc(col, '#24461F', .35)), { prof: 'leaf', nb: 0, a: .55 })); } } drawList(c, L, 1); });
    if (li === 0) for (let i = 0; i < 4; i++) { const x = 140 + i * 250 + hash(i) * 60, y = pts[Math.round(x / W * 12)][1] + 30; c.strokeStyle = rgba(tone('#4A3A2E'), .85); c.lineWidth = 5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 4, y - 130); c.stroke(); wash(c, [[x - 70, y - 120], [x + 76, y - 128], [x + 50, y - 150], [x - 40, y - 150]], tone('#3F6E3A'), .9, 40 + i); }
  });
}
function sun(c, x, y, r, a = 1) { glowAt(c, x, y, r * 4, '255,190,110', .9 * a); c.fillStyle = rgba('#FFE7A8', .95 * a); c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }

// ---------- the couple ----------
// pose: { dir, sit, walk (phase), armN/armF: [upper deg, len, fore deg], up (look up 0..1), smile 0..1, blush, wind, eyesShut }
function person(c, who, x, y, k, pose = {}, seed = 1, p = 1) {
  const D = Math.PI / 180, dir = pose.dir || 1, sit = pose.sit, w = pose.walk != null ? Math.sin(pose.walk) : 0, boy = who === 'boy';
  const top = boy ? P.coat : P.kameez, topSh = boy ? P.coatSh : P.kameezSh, skin = boy ? P.skinB : P.skinG;
  return withSeed(seed, () => {
    const L = [], X = v => x + v * k * dir, Y = v => y + v * k, out = {};
    const hipY = sit ? -110 : -160, shY = (sit ? -260 : -310) + (pose.slump || 0) * 14, hy = (sit ? -312 : -362) + (pose.slump || 0) * 18;
    if (sit) { L.push(mk(qcurve(X(-6), Y(hipY), X(60), Y(hipY + 4), 3, 6), 30 * k, P.pants, { prof: 'even', a: .9 })); L.push(mk(qcurve(X(60), Y(hipY + 4), X(64), Y(0), 2, 6), 26 * k, P.pants, { prof: 'even', a: .9 })); }
    else for (const s of [-1, 1]) L.push(mk(qcurve(X(s * 10), Y(hipY), X(s * 14 + w * 26 * s), Y(0), 4 * s, 8), (boy ? 30 : 26) * k, boy ? P.pants : P.salwar, { prof: 'even', a: .92 }));
    if (!boy && !sit) { L.push(mk(qcurve(X(0), Y(shY + 10), X(-2), Y(-55), 4, 10), 88 * k, top, { prof: 'trunk', a: .85 })); }
    else { L.push(mk(qcurve(X(0), Y(hipY + (boy ? 50 : 10)), X(0), Y(shY), 3, 10), (boy ? 80 : 70) * k, top, { prof: 'even', a: .88 })); L.push(mk(qcurve(X(-22), Y(hipY + 40), X(-16), Y(shY + 10), 2, 8), 24 * k, topSh, { prof: 'even', nb: 0, a: .5 })); }
    if (!boy) L.push(mk(qcurve(X(-30), Y(shY + 14), X(40 - (pose.wind || 0) * 30), Y(hipY + 24), -18, 8), 24 * k, P.dupatta, { prof: 'brush', nb: 3, a: .82 }));
    for (const [key, s] of [['armF', -1], ['armN', 1]]) { if (pose[key] === 'none') continue;
      const A = pose[key] || [95 - s * 6 + w * 20 * s, 120], a = A[0] * D, sx = X(s * 26), sy = Y(shY + 14);
      const ex = sx + Math.cos(a) * A[1] * .55 * k * dir, ey = sy + Math.sin(a) * A[1] * .55 * k, a2 = (A[2] ?? A[0]) * D, hx = ex + Math.cos(a2) * A[1] * .5 * k * dir, hy2 = ey + Math.sin(a2) * A[1] * .5 * k;
      L.push(mk(qcurve(sx, sy, ex, ey, 2, 6), 22 * k, top, { prof: 'even', nb: 0, a: .9 }));
      L.push(mk(qcurve(ex, ey, hx, hy2, 1, 6), 16 * k, skin, { prof: 'tip', nb: 0, a: .92 }));
      out[key] = [hx, hy2];
    }
    L.push(mk(qcurve(X(0), Y(shY + 4), X(1), Y(hy + 30), 0, 4), 18 * k, skin, { prof: 'even', nb: 0, a: .92 }));
    if (boy) { const f = (pose.wind || 0) * Math.sin((pose.t || 0) * 5) * 10; L.push(mk(qcurve(X(-20), Y(shY + 2), X(22), Y(shY + 2), -8, 6), 22 * k, P.scarf, { prof: 'even', nb: 2, a: .95 })); L.push(mk(qcurve(X(-12), Y(shY + 6), X(-30 - (pose.wind || 0) * 40), Y(shY + 80 + f), 8, 6), 16 * k, P.scarf, { prof: 'tip', nb: 2, a: .92 })); }
    const up = pose.up || 0, hx0 = X(2), hy0 = Y(hy);
    for (let i = 0; i < 9; i++) { const ang = i / 9 * Math.PI * 2; L.push(mk(qcurve(hx0, hy0, hx0 + Math.cos(ang) * 22 * k, hy0 + Math.sin(ang) * 26 * k, 3, 4), 22 * k, skin, { prof: 'leaf', nb: 0, a: .75 })); }
    if (boy) { for (let i = 0; i < 6; i++) L.push(mk(qcurve(hx0 - 26 * k * dir, hy0 - (2 + i * 3) * k, hx0 + 26 * k * dir, hy0 - (20 + i * 2) * k, -(16 + i * 2) * dir, 8), 15 * k, P.hair, { prof: 'leaf', nb: 2, a: .92 })); L.push(mk(qcurve(hx0 - 24 * k * dir, hy0 - 16 * k, hx0 - 22 * k * dir, hy0 + 10 * k, 4 * dir, 5), 12 * k, P.hair, { prof: 'tip', nb: 0, a: .9 })); }
    else { for (let i = 0; i < 8; i++) { const sx = hx0 - 30 * k * dir + i * 7 * k * dir; L.push(mk(qcurve(hx0 - 4 * k * dir, hy0 - 30 * k, sx - 12 * k * dir, hy0 + (40 + i * 10) * k, 18 * dir, 8), 13 * k, P.hair, { prof: 'tip', nb: 2, a: .9 })); } }
    drawList(c, L, p); if (pose.solid) drawList(c, L, p);
    if (p >= .9) {
      const fx = hx0 + 7 * k * dir, fy = hy0 + 2 * k - up * 8 * k, sm = pose.smile ?? 1;
      c.fillStyle = rgba(INK, .85); c.strokeStyle = rgba(INK, .8); c.lineWidth = 2.4 * k; c.lineCap = 'round';
      for (const ex of [fx, fx + 16 * k * dir]) { if (pose.eyesShut) { c.beginPath(); c.arc(ex, fy - 2 * k, 3.4 * k, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); } else { c.beginPath(); c.ellipse(ex, fy - 1 * k, 2.6 * k, 3.4 * k, 0, 0, 7); c.fill(); } }
      if (sm > .05) { c.beginPath(); c.arc(fx + 8 * k * dir, fy + 11 * k, 5.5 * k, .45, Math.PI - .45); c.lineWidth = 1.9 * k * Math.min(1, sm + .3); c.stroke(); }
      else { c.beginPath(); c.moveTo(fx + 3 * k * dir, fy + 15 * k); c.lineTo(fx + 13 * k * dir, fy + 15 * k); c.stroke(); }
      if (pose.blush) { c.fillStyle = rgba('#E86A7A', .4 * pose.blush); c.beginPath(); c.arc(fx + 18 * k * dir, fy + 8 * k, 7 * k, 0, 7); c.fill(); }
    }
    return out;
  });
}
function phone(c, x, y, w, h, rot, screen, light = 0) {
  c.save(); c.translate(x, y); c.rotate(rot);
  c.fillStyle = rgba(P.phone, .96); roundRect(c, -w / 2, -h / 2, w, h, w * .14); c.fill();
  c.save(); roundRect(c, -w / 2 + w * .06, -h / 2 + w * .06, w * .88, h - w * .12, w * .09); c.clip();
  c.fillStyle = '#0E1220'; c.fillRect(-w / 2, -h / 2, w, h); if (screen) screen(c, -w / 2 + w * .06, -h / 2 + w * .06, w * .88, h - w * .12, light); c.restore();
  c.restore();
}
function roundRect(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
// what is on the phone screens: her sunset photo, his star photo
function sunsetPhoto(c, x, y, w, h, a) {
  c.globalAlpha = a; const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#D9706A'); g.addColorStop(.55, '#F2A46A'); g.addColorStop(1, '#FCDE9C'); c.fillStyle = g; c.fillRect(x, y, w, h);
  c.fillStyle = '#FFE7A8'; c.beginPath(); c.arc(x + w * .6, y + h * .62, w * .16, 0, 7); c.fill();
  c.fillStyle = '#5E9A52'; c.beginPath(); c.moveTo(x, y + h * .7); c.quadraticCurveTo(x + w * .35, y + h * .58, x + w * .6, y + h * .72); c.quadraticCurveTo(x + w * .85, y + h * .64, x + w, y + h * .7); c.lineTo(x + w, y + h); c.lineTo(x, y + h); c.fill();
  c.fillStyle = '#3F7A3E'; c.beginPath(); c.moveTo(x, y + h * .84); c.quadraticCurveTo(x + w * .5, y + h * .74, x + w, y + h * .86); c.lineTo(x + w, y + h); c.lineTo(x, y + h); c.fill(); c.globalAlpha = 1;
}
function starPhoto(c, x, y, w, h, a) {
  c.globalAlpha = a; const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#121D38'); g.addColorStop(1, '#3D5A88'); c.fillStyle = g; c.fillRect(x, y, w, h);
  star(c, x + w * .62, y + h * .28, w * .09, 1); const cols = HOUSE;
  for (let i = 0; i < 6; i++) { const hx = x + i * w / 6, hh = h * (.16 + hash(i) * .1); c.fillStyle = mixc(cols[i], '#1C2846', .5); c.fillRect(hx, y + h * .78 - hh, w / 6 + 1, hh); c.fillStyle = P.warm; c.fillRect(hx + w * .05, y + h * .78 - hh * .7, w * .03, h * .025); }
  c.fillStyle = '#1B2B4C'; c.fillRect(x, y + h * .78, w, h * .22); c.globalAlpha = 1;
}
function spark(c, x, y, s, col, a = 1, kind = 'heart') {
  glowAt(c, x, y, s * 4, col === 'warm' ? '255,200,120' : '190,215,255', a);
  if (kind === 'heart') heart(c, x, y, s, col === 'warm' ? '#FFB36B' : '#BFD6FF', a); else star(c, x, y, s, a, '#E8F0FF');
}

// ---------- captions: big, white, dark edge, 2 to 4 words per line ----------
let TXT = [];
function cap(c, lines, a, y = 330, size = 96) {
  if (a <= 0) return; c.save(); c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `800 ${size}px "Baloo Da 2"`; c.lineJoin = 'round';
  lines.forEach((s, i) => {
    const yy = y + i * size * 1.1 + (1 - a) * 18; c.globalAlpha = a;
    c.shadowColor = 'rgba(8,14,32,.6)'; c.shadowBlur = 26; c.lineWidth = size * .17; c.strokeStyle = '#141C33'; c.strokeText(s, 540, yy);
    c.shadowBlur = 0; c.fillStyle = '#FFFFFF'; c.fillText(s, 540, yy);
  });
  c.restore();
  if (a >= 1) TXT.push({ id: lines.join(' '), text: lines.join(' '), x0: 60, y0: y - size * .6, x1: 1020, y1: y + size * (lines.length - .4) * 1.1 });
}
const fadeIO = (u, a, b, f = .45) => ss(seg(u, a, a + f)) * (1 - ss(seg(u, b - f, b)));

// ---------- THE POSTAL DOVE: fixed series design, the same in every episode ----------
// side view, flat simple shapes: white round body, one raised wing with a grey tip, fan tail, black dot eye, orange beak.
// x,y = body centre; s = size (body length ~ 2.2*s); flap = phase in radians; dir 1 flies right; item: 'letter' | 'photo' | 'parcel' | 'flower' | null
function dove(c, x, y, s, flap = 0, dir = 1, item = null, perched = false) {
  c.save(); c.translate(x, y); c.scale(dir, 1); c.lineJoin = 'round'; c.lineCap = 'round';
  const edge = 'rgba(90,98,120,.75)', lw = Math.max(1.5, s * .07), wingA = perched ? .25 : Math.sin(flap) * .9;
  const wing = (back) => { c.save(); c.translate(-s * .1, -s * .25); c.rotate(-wingA - (back ? .35 : 0)); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-s * .2, -s * 1.25, -s * 1.15, -s * 1.05); c.quadraticCurveTo(-s * .85, -s * .45, -s * .55, 0); c.closePath();
    c.fillStyle = back ? '#DCE1EA' : '#FFFFFF'; c.fill(); c.strokeStyle = edge; c.lineWidth = lw; c.stroke();
    c.beginPath(); c.moveTo(-s * .78, -s * .98); c.quadraticCurveTo(-s * 1.0, -s * 1.08, -s * 1.15, -s * 1.05); c.quadraticCurveTo(-s * 1.02, -s * .82, -s * .9, -s * .7); c.closePath(); c.fillStyle = '#9AA3B5'; c.fill(); c.restore(); };
  if (!perched) wing(true);
  c.beginPath(); c.moveTo(-s * .95, -s * .05); c.lineTo(-s * 1.55, -s * .3); c.lineTo(-s * 1.6, s * .15); c.closePath(); c.fillStyle = '#FFFFFF'; c.fill(); c.strokeStyle = edge; c.lineWidth = lw; c.stroke();   // tail
  c.beginPath(); c.ellipse(-s * .1, 0, s * .95, s * .5, -.12, 0, 7); c.fillStyle = '#FFFFFF'; c.fill(); c.stroke();                                   // body
  c.beginPath(); c.arc(s * .78, -s * .32, s * .36, 0, 7); c.fill(); c.stroke();                                                                            // head
  c.beginPath(); c.moveTo(s * 1.08, -s * .34); c.lineTo(s * 1.34, -s * .26); c.lineTo(s * 1.08, -s * .18); c.closePath(); c.fillStyle = '#F08A3C'; c.fill();     // beak
  c.beginPath(); c.arc(s * .86, -s * .4, s * .065, 0, 7); c.fillStyle = '#1B1616'; c.fill();                                                                // eye
  if (perched) { c.strokeStyle = '#F08A3C'; c.lineWidth = lw * 1.3; c.beginPath(); c.moveTo(-s * .1, s * .45); c.lineTo(-s * .1, s * .75); c.moveTo(s * .15, s * .45); c.lineTo(s * .15, s * .75); c.stroke(); }
  wing(false);
  const bx = s * 1.3, by = -s * .2;
  if (item === 'letter') { c.fillStyle = '#F7F1E3'; c.fillRect(bx - s * .1, by - s * .05, s * .7, s * .45); c.strokeStyle = edge; c.lineWidth = lw * .7; c.strokeRect(bx - s * .1, by - s * .05, s * .7, s * .45); c.beginPath(); c.moveTo(bx - s * .1, by - s * .05); c.lineTo(bx + s * .25, by + s * .2); c.lineTo(bx + s * .6, by - s * .05); c.stroke(); }
  if (item === 'photo') { c.fillStyle = '#FFFFFF'; c.fillRect(bx - s * .05, by - s * .05, s * .62, s * .5); c.fillStyle = '#F2A46A'; c.fillRect(bx, by, s * .52, s * .4); c.fillStyle = '#FFE7A8'; c.beginPath(); c.arc(bx + s * .3, by + s * .24, s * .08, 0, 7); c.fill(); }
  if (item === 'parcel') { c.strokeStyle = '#8A6A4A'; c.lineWidth = lw; c.beginPath(); c.moveTo(bx, by); c.lineTo(bx + s * .2, by + s * .5); c.stroke(); c.save(); c.translate(bx + s * .2, by + s * .85); c.scale(dir, 1); sunTin(c, 0, 0, s * .45, 0); c.restore(); }
  if (item === 'flower') { c.strokeStyle = '#4F8A44'; c.lineWidth = lw; c.beginPath(); c.moveTo(bx - s * .05, by + s * .05); c.lineTo(bx + s * .45, by - s * .15); c.stroke(); c.fillStyle = '#E86A7A'; c.beginPath(); c.arc(bx + s * .5, by - s * .18, s * .14, 0, 7); c.fill(); }
  c.restore();
}

// the sunset bank: a round teal tin with a sun painted on the lid (x,y centre of the tin's front; s = radius)
function sunTin(c, x, y, s, open = 0, cards = 0) {
  c.save(); c.translate(x, y);
  c.fillStyle = '#2F8F8A'; c.fillRect(-s, -s * .45, s * 2, s * .9); c.beginPath(); c.ellipse(0, s * .45, s, s * .3, 0, 0, Math.PI); c.fill();
  c.beginPath(); c.ellipse(0, -s * .45, s, s * .3, 0, 0, 7); c.fillStyle = '#1F6E6A'; c.fill();
  for (let i = 0; i < Math.min(cards, 12); i++) { c.save(); c.translate((hash(i) - .5) * s * .9, -s * .5 - i * s * .035); c.rotate((hash(i * 3) - .5) * .6); c.fillStyle = '#FFFFFF'; c.fillRect(-s * .32, -s * .14, s * .64, s * .28); c.fillStyle = mixc('#F2A46A', '#D9706A', hash(i * 7)); c.fillRect(-s * .28, -s * .11, s * .56, s * .22); c.restore(); }
  c.save(); c.translate(-s * open * .2, -s * .45 - s * open * .75); c.rotate(-open * .18); c.scale(1, 1 + open * .5);
  c.beginPath(); c.ellipse(0, 0, s * 1.05, s * .32, 0, 0, 7); c.fillStyle = '#34A39C'; c.fill(); c.strokeStyle = 'rgba(20,60,58,.6)'; c.lineWidth = Math.max(1, s * .05); c.stroke();
  c.fillStyle = '#FFC85A'; c.beginPath(); c.ellipse(0, 0, s * .26, s * .09, 0, 0, 7); c.fill();
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; c.strokeStyle = '#FFC85A'; c.lineWidth = Math.max(1, s * .05); c.beginPath(); c.moveTo(Math.cos(a) * s * .34, Math.sin(a) * s * .12); c.lineTo(Math.cos(a) * s * .5, Math.sin(a) * s * .18); c.stroke(); }
  c.restore(); c.restore();
}
