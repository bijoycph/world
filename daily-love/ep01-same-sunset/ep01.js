// ep01.js — Daily Love Story, Episode 1: "The Same Sunset". Vertical 1080x1920, soft watercolour storybook.
// The Boy and the Girl are fictional and have no names. Every frame is a pure function of t.
window.DUR = 78;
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
    for (const [key, s] of [['armF', -1], ['armN', 1]]) {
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

// ---------- scenes ----------
// 1. HOOK: a harbour town at the end of a cold blue evening; the last light is gone; one office window glows.
function sHook(c, u) {
  const z = 1 + .32 * ei(seg(u, 1.4, 5)), fx = 610, fy = 900;
  c.save(); c.translate(fx, fy); c.scale(z, z); c.translate(-fx, -fy);
  nightSky(c, 0, 1250, .55 * (1 - seg(u, 0, 4)));
  const sy = 1180 + 120 * eo(seg(u, 0, 2.2)); c.save(); c.beginPath(); c.rect(0, 0, W, 1160); c.clip(); sun(c, 820, sy, 70, 1 - seg(u, .8, 2.6)); c.restore();
  stars(c, 0, 700, seg(u, 1.5, 4), u, 30);
  harbour(c, 1240, 1920, 1, u, .55 + .35 * seg(u, 0, 4), .2 + .5 * seg(u, .5, 4), { i: 4, on: u > .6 });
  snow(c, u, 50, .6);
  c.restore();
  cap(c, ['He missed', 'the sunset.'], fadeIO(u, .15, 5.2, .35), 330);
}
// 2. Working late: the clock spins, the window goes from orange to night; he looks up too late.
function sOffice(c, u) {
  const d = ss(seg(u, .2, 6.2));
  vgrad(c, 0, 0, W, H, [[0, '#4A4552'], [1, '#2E2A35']], 1);
  c.save(); c.beginPath(); c.rect(90, 240, 900, 680); c.clip();
  nightSky(c, 240, 920, 1 - d); stars(c, 240, 700, seg(u, 4, 7), u, 25, 8);
  c.save(); c.translate(90, 240); c.scale(.83, .83); harbour(c, 640, 900, .55, u, .3 + d * .6, d * .8, null); c.restore();
  c.restore();
  c.strokeStyle = rgba('#E8DCC0', .95); c.lineWidth = 22; c.strokeRect(90, 240, 900, 680); c.lineWidth = 14; c.beginPath(); c.moveTo(540, 240); c.lineTo(540, 920); c.moveTo(90, 580); c.lineTo(990, 580); c.stroke();
  // wall clock
  const cx = 860, cy = 1080; c.fillStyle = rgba('#F1E9DA', .95); c.beginPath(); c.arc(cx, cy, 72, 0, 7); c.fill(); c.strokeStyle = rgba(INK, .85); c.lineWidth = 7; c.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; c.lineWidth = 4; c.beginPath(); c.moveTo(cx + Math.cos(a) * 58, cy + Math.sin(a) * 58); c.lineTo(cx + Math.cos(a) * 66, cy + Math.sin(a) * 66); c.stroke(); }
  const mins = 0 + 100 * eio(seg(u, .2, 6.2)), ma = (mins / 60) * Math.PI * 2 - Math.PI / 2, ha = ((5 + mins / 60) / 12) * Math.PI * 2 - Math.PI / 2;
  c.lineWidth = 8; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(ha) * 36, cy + Math.sin(ha) * 36); c.stroke(); c.lineWidth = 5; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(ma) * 54, cy + Math.sin(ma) * 54); c.stroke();
  // lamp light
  glowAt(c, 760, 1330, 520, '255,200,120', .55);
  const look = ss(seg(u, 6.4, 7.2)), slump = ss(seg(u, 8, 9));
  const typing = u < 6.4 ? Math.sin(u * 18) * 6 : 0;
  person(c, 'boy', 380, 1640, 1.6, look > .5 ? { dir: -1, sit: 1, up: .9, smile: 0, armN: [70, 120, 30], armF: [80, 120, 40], slump } : { dir: 1, sit: 1, smile: .4, armN: [40 + typing, 120, 8], armF: [46 - typing, 120, 12] }, 21);
  // desk, laptop, lamp, mug
  wash(c, rectW(0, 1380, W, 60), '#6B4A34', .98, 31); wash(c, rectW(0, 1440, W, 480), '#4A3427', .95, 32);
  wash(c, [[600, 1380], [800, 1380], [830, 1250], [640, 1250]], '#9AA3B5', .95, 33); glowAt(c, 720, 1310, 120, '190,215,255', .5 * (1 - look));
  c.strokeStyle = rgba('#2B2520', .9); c.lineWidth = 10; c.beginPath(); c.moveTo(900, 1380); c.lineTo(930, 1230); c.lineTo(860, 1170); c.stroke();
  wash(c, [[810, 1190], [900, 1130], [930, 1180], [850, 1230]], '#2F6E6A', .95, 34);
  wash(c, rectW(180, 1320, 60, 62), '#E8DCC0', .95, 35); for (let i = 0; i < 2; i++) { const yy = 1300 - ((u * 30 + i * 40) % 80); c.strokeStyle = rgba('#F1E9DA', .35); c.lineWidth = 4; c.beginPath(); c.moveTo(200 + i * 18, yy); c.quadraticCurveTo(210 + i * 18 + Math.sin(u * 3 + i) * 10, yy - 20, 200 + i * 18, yy - 40); c.stroke(); }
  for (let i = 0; i < 4; i++) wash(c, rectW(300 + i * 4, 1368 - i * 10, 180, 12), '#F1E9DA', .9, 36 + i);
  cap(c, ['Working late', 'again.'], fadeIO(u, .5, 5.8), 1660);
}
// 3. The harbour walk in the snow; he stops and finds the first star.
function sWalk(c, u, opts = {}) {
  nightSky(c, 0, 1000, 0); stars(c, 0, 900, .9, u, 45, 5);
  harbour(c, 1000, 1380, .7, u, .95, .8, null);
  wash(c, rectW(0, 1380, W, 540), '#3E4760', .96, 51); wash(c, rectW(0, 1380, W, 30), '#59647E', .9, 52);
  c.strokeStyle = rgba('#1E2233', .9); c.lineWidth = 8; c.beginPath(); c.moveTo(0, 1300); c.lineTo(W, 1300); c.stroke(); for (let i = 0; i < 12; i++) { c.beginPath(); c.moveTo(i * 96 + 20, 1300); c.lineTo(i * 96 + 20, 1384); c.stroke(); }
  lampPost(c, 140, 1760, 640); lampPost(c, 880, 1760, 640);
  const st = opts.starA ?? ss(seg(u, 6.2, 7.6)); star(c, 760, 420, 16 + 4 * Math.sin(u * 3), st);
  if (opts.noBoy) return;
  const walkP = ss(seg(u, 0, 6)), bx = lerp(-60, 500, walkP), stop = u > 6;
  const res = person(c, 'boy', bx, 1760, 1.05, { dir: 1, walk: stop ? null : u * 6, up: stop ? ss(seg(u, 6, 6.8)) : 0, smile: stop ? ss(seg(u, 7.2, 8)) : .2, wind: 1, t: u, armN: [80, 120, 70], armF: [100, 120, 110] }, 23);
  for (let i = 0; i < 3; i++) { const ph = (u + i * .5) % 1.6, a = (1 - ph / 1.6) * .5; if (ph < 1.6) { glowAt(c, bx + 40 + ph * 40, 1760 - 360 * 1.05 + 20 - ph * 30, 20 + ph * 20, '235,240,250', a); } }
  snow(c, u, 110, .85, 3);
  return res;
}
// 4. Far away: green tea hills at sunset. She takes a photo of the sun and sends it.
function sGirl(c, u) {
  warmSky(c, 0, 1150, 0); sun(c, 720, 900 + u * 6, 110);
  for (let i = 0; i < 3; i++) { const bx = 200 + i * 70 + u * 22, by = 520 + i * 30 + Math.sin(u * 3 + i) * 6; c.strokeStyle = rgba('#5A3A3A', .7); c.lineWidth = 4; c.beginPath(); c.moveTo(bx - 14, by - 6); c.quadraticCurveTo(bx - 6, by - 12, bx, by); c.quadraticCurveTo(bx + 6, by - 12, bx + 14, by - 6); c.stroke(); }
  teaHills(c, 1100, u);
  glowAt(c, 720, 1000, 700, '255,190,120', .35);
  const raise = ss(seg(u, 1.2, 2.6)) * (1 - ss(seg(u, 5, 5.8))), look = ss(seg(u, 5, 5.8));
  const armN = [lerp(85, -38, raise) + look * 20, 120, lerp(95, -58, raise) - look * 30];
  const res = person(c, 'girl', 360, 1640, 1.2, { dir: 1, armN, armF: [96, 120, 100], up: raise * .7, smile: .6 + look * .4, blush: look, wind: 1 }, 41);
  const [hx, hy] = res.armN, rot = lerp(0, -.25, raise);
  phone(c, hx + 6, hy - 22, 46, 84, rot, (cc, x, y, w, h) => { if (u > 4.2) sunsetPhoto(cc, x, y, w, h, 1); else { cc.fillStyle = '#F2A46A'; cc.fillRect(x, y, w, h); } });
  if (u > 4.1 && u < 4.5) { c.fillStyle = rgba('#FFFFFF', (1 - (u - 4.1) / .4) * .7); c.fillRect(0, 0, W, H); }
  if (u > 6.2) { const f = ss(seg(u, 6.2, 9.2)); spark(c, lerp(hx, 140, f), lerp(hy - 40, -60, f) - Math.sin(f * Math.PI) * 200, 22, 'warm', 1 - seg(u, 8.9, 9.3)); }
  cap(c, ['She caught it', 'for him.'], fadeIO(u, 6.4, 10.6), 330);
}
// 5. Close-up: the spark lands, his phone buzzes, the sunset lights his face.
function sPhone(c, u) {
  vgrad(c, 0, 0, W, H, [[0, '#101A33'], [1, '#26395F']], 1);
  for (let i = 0; i < 14; i++) { const x = hash(i * 2.2) * W, y = 300 + hash(i * 5.1) * 1300, r = 40 + hash(i) * 90; glowAt(c, x, y, r, i % 3 ? '255,200,120' : '170,200,255', .35); }
  const scr = ss(seg(u, 2.6, 3.4)), warmth = scr * (.6 + .4 * ss(seg(u, 3.4, 6)));
  const buzz = u > 1.6 && u < 2.6 ? Math.sin(u * 90) * 6 : 0;
  glowAt(c, 600, 1060, 520, '255,180,110', warmth * .45);
  person(c, 'boy', 470, 2010, 2.7, { solid: 1, dir: 1, armN: [62, 120, -28], armF: [70, 120, -20], up: 0, smile: .2 + .8 * ss(seg(u, 3.6, 4.6)), blush: ss(seg(u, 4.2, 5.4)), wind: .3, t: u }, 23);
  c.save(); c.globalCompositeOperation = 'soft-light'; glowAt(c, 600, 1000, 420, '255,170,100', warmth * .8); c.restore();
  const px = 660 + buzz, py = 1330;
  phone(c, px, py, 240, 430, -.14, (cc, x, y, w, h) => { if (scr > 0) sunsetPhoto(cc, x, y, w, h, scr); }, warmth);
  c.fillStyle = rgba(P.skinB, .95); for (const [ox, oy] of [[-120, 80], [120, 60], [118, 150]]) { c.beginPath(); c.ellipse(px + ox, py + oy, 38, 26, .3, 0, 7); c.fill(); }
  if (u > 1.6 && u < 2.6) { c.strokeStyle = rgba('#F1E9DA', .8); c.lineWidth = 5; for (const s of [-1, 1]) for (let i = 0; i < 2; i++) { c.beginPath(); c.arc(px, py, 250 + i * 30, s > 0 ? -.4 : Math.PI - .4, s > 0 ? .4 : Math.PI + .4); c.stroke(); } }
  if (u < 1.7) { const f = ss(seg(u, 0, 1.6)); spark(c, lerp(980, px, f), lerp(-60, py - 120, f), 24 + f * 6, 'warm', 1); }
  snow(c, u, 60, .7, 9);
  cap(c, ['One photo.', 'One sunset.'], fadeIO(u, 4.6, 9.6), 330);
}
// 6. A tiny storybook world: she stands on the sunset side, he on the night side. One sky wraps around both.
function globeWorld(c, u, R, cx, cy, rot, figs = 1, path = 0) {
  c.save(); c.translate(cx, cy); c.rotate(rot);
  const big = 1600; let g = c.createLinearGradient(0, -big, 0, big);
  g.addColorStop(0, '#C9606A'); g.addColorStop(.34, '#F2A46A'); g.addColorStop(.47, '#F8D29A'); g.addColorStop(.53, '#6F8DB8'); g.addColorStop(.7, '#22365E'); g.addColorStop(1, '#0F1830');
  c.fillStyle = g; c.fillRect(-big, -big, big * 2, big * 2);
  sun(c, 330, -R - 190, 62); c.save(); c.rotate(Math.PI); stars(c, 0, 0, 0, u, 0); c.restore();
  for (let i = 0; i < 40; i++) { const x = (hash(i * 3.3) - .5) * 1400, y = R * .6 + hash(i * 6.6) * 900; c.fillStyle = rgba('#F5F1E0', .5 + .4 * Math.sin(u * 2 + i)); c.beginPath(); c.arc(x, y, 1.6 + hash(i) * 2.4, 0, 7); c.fill(); }
  star(c, 250, R + 330, 18 + 3 * Math.sin(u * 3), 1);
  // the little planet: tea hills on top, harbour and sea underneath
  c.save(); c.beginPath(); c.arc(0, 0, R, 0, 7); c.clip();
  c.fillStyle = '#5E9A52'; c.fillRect(-R, -R, R * 2, R); c.fillStyle = '#20345A'; c.fillRect(-R, 0, R * 2, R);
  for (let r = 0; r < 9 && R - 18 - r * 24 > 10; r++) { c.strokeStyle = rgba("#3C7138", .7); c.lineWidth = 12; c.beginPath(); c.arc(0, 0, R - 18 - r * 24, Math.PI * 1.05, Math.PI * 1.95); c.stroke(); }
  for (let i = 0; i < 7; i++) { const a = Math.PI * (.18 + i * .1), rr = R - 26; const hx = Math.cos(a) * rr, hy = Math.sin(a) * rr; c.save(); c.translate(hx, hy); c.rotate(a - Math.PI / 2); c.fillStyle = HOUSE[i % HOUSE.length]; c.fillRect(-16, -10, 32, 46); c.fillStyle = P.warm; c.fillRect(-6, 4, 10, 12); c.restore(); }
  c.fillStyle = rgba('#F8D29A', .5); c.fillRect(-R, -6, R * 2, 12); c.restore();
  c.strokeStyle = rgba(INK, .5); c.lineWidth = 5; c.beginPath(); c.arc(0, 0, R, 0, 7); c.stroke();
  if (path > 0) { c.save(); c.setLineDash([4, 22]); c.lineCap = 'round'; c.lineWidth = 9; c.strokeStyle = rgba('#FFF1CC', .9); c.beginPath(); c.arc(0, 0, R + 160, -Math.PI / 2, -Math.PI / 2 + Math.PI * path); c.stroke(); c.restore(); if (path < 1) spark(c, Math.cos(-Math.PI / 2 + Math.PI * path) * (R + 160), Math.sin(-Math.PI / 2 + Math.PI * path) * (R + 160), 18, 'warm', 1); }
  if (figs) {
    const k = R / 520, upA = ss(seg(u, 1, 2.2));
    person(c, 'girl', 0, -R + 4, k * 1.0, { dir: 1, up: upA, smile: 1, wind: .5, armN: [lerp(90, -40, upA), 120, lerp(95, -70, upA)] }, 41);
    c.save(); c.rotate(Math.PI); person(c, 'boy', 0, -R + 4, k * 1.0, { dir: -1, up: upA, smile: 1, wind: .5, t: u, armN: [lerp(90, -40, upA), 120, lerp(95, -70, upA)] }, 23); c.restore();
  }
  c.restore();
}
function sGlobe(c, u) {
  globeWorld(c, u, 300, 540, 1040, -.08 + .16 * ss(seg(u, 0, 11)), 1, ss(seg(u, 3.5, 8)));
  cap(c, ['Two sides', 'of one sky.'], fadeIO(u, .6, 10.6), 300);
}
// 7. He answers: a photo of his first star. On the hills, she holds it to her heart.
function sAnswer(c, u) {
  if (u < 5.6) {
    sWalk(c, 8 + u, { noBoy: true, starA: 1 });
    const raise = ss(seg(u, .4, 1.6)) * (1 - ss(seg(u, 3, 3.8)));
    const r = person(c, 'boy', 470, 1760, 1.05, { dir: 1, up: raise * .9 + .1, smile: 1, wind: 1, t: u, armN: [lerp(80, -45, raise) + 20 * ss(seg(u, 3, 3.8)), 120, lerp(70, -75, raise) - 20 * ss(seg(u, 3, 3.8))], armF: [100, 120, 110] }, 23);
    const [hx, hy] = r.armN; phone(c, hx + 4, hy - 22, 40, 74, -.2 * raise, (cc, x, y, w, h) => { if (u > 2.1) starPhoto(cc, x, y, w, h, 1); else { cc.fillStyle = '#22365E'; cc.fillRect(x, y, w, h); } });
    if (u > 2 && u < 2.35) { c.fillStyle = rgba('#FFFFFF', (1 - (u - 2) / .35) * .55); c.fillRect(0, 0, W, H); }
    if (u > 4) { const f = ss(seg(u, 4, 5.5)); spark(c, lerp(hx, 900, f), lerp(hy - 40, -60, f), 20, 'cool', 1, 'star'); }
    snow(c, 8 + u, 110, .85, 3);
  } else {
    const v = u - 5.6;
    warmSky(c, 0, 1150, .85); stars(c, 0, 600, .6, u, 20, 4); teaHills(c, 1100, u, 2, .7);
    const hold = ss(seg(v, 2.2, 3.2));
    if (v < 1.2) { const f = ss(seg(v, 0, 1.1)); spark(c, lerp(980, 620, f), lerp(-40, 1180, f), 20, 'cool', 1, 'star'); }
    const r = person(c, 'girl', 430, 1900, 1.9, { solid: 1, dir: 1, smile: .6 + .4 * hold, blush: hold, eyesShut: v > 3.2, up: 0, wind: .6, armN: [lerp(62, 75, hold), 120, lerp(-30, -120, hold)], armF: [lerp(70, 80, hold), 120, lerp(-20, -110, hold)] }, 41);
    const hx = lerp(r.armN[0] + 10, 430 + 22 * 1.9, hold), hy = lerp(r.armN[1] - 30, 1900 - 220 * 1.9, hold);
    phone(c, hx, hy, 90, 160, lerp(-.15, -.9, hold), (cc, x, y, w, h) => starPhoto(cc, x, y, w, h, ss(seg(v, .9, 1.6))), 1);
    glowAt(c, hx, hy - 30, 240, '190,215,255', .35 * ss(seg(v, .9, 1.6)));
    if (v > 3.4) for (let i = 0; i < 3; i++) { const f = ((v - 3.4) * .5 + i * .33) % 1; heart(c, hx + 30 + Math.sin(f * 6 + i) * 30, hy - 120 - f * 300, 14 + i * 3, '#E86A7A', .8 * (1 - f)); }
  }
  cap(c, ['He sent back', 'the first star.'], fadeIO(u, 6.2, 10.8), 330);
}
// 8. Closing: the little world turns; same sky; the series line.
function sEnd(c, u) {
  globeWorld(c, u + 11, 200, 540, 1000, .08 + u * .03, 1, 0);
  for (let i = 0; i < 6; i++) { const a = u * .4 + i / 6 * Math.PI * 2; heart(c, 540 + Math.cos(a) * 330, 1000 + Math.sin(a) * 330, 10, i % 2 ? '#FFB36B' : '#BFD6FF', .7 * ss(seg(u, 1, 2.5))); }
  cap(c, ['Same sky,', 'always.'], fadeIO(u, .6, 30), 330);
  cap(c, ['A new love story,', 'every day.'], ss(seg(u, 3.2, 4)), 1580, 78);
}

const SCENES = [[0, 5, sHook], [5, 15, sOffice], [15, 25, sWalk], [25, 36, sGirl], [36, 46, sPhone], [46, 57, sGlobe], [57, 68, sAnswer], [68, 78, sEnd]];
window.render = t => {
  t = Math.min(t, window.DUR - 1e-4); TXT = [];
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.drawImage(PAPER_IMG, 0, 0, W, H);
  const [t0, t1, fn] = SCENES.find(s => t >= s[0] && t < s[1]), u = t - t0;
  fn(ctx, u);
  ctx.globalAlpha = .22; ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(PAPER_IMG, 0, 0, W, H); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
  // page turn: paper mist in the last 0.6 s of a scene and the first 0.45 s of the next (not before the hook, not after the end)
  let m = 0; if (t1 < window.DUR) m = Math.max(m, ss(seg(t, t1 - .6, t1))); if (t0 > 0) m = Math.max(m, 1 - ss(seg(t, t0, t0 + .45)));
  if (t0 === 57 && Math.abs(u - 5.6) < .5) m = Math.max(m, 1 - ss(Math.abs(u - 5.6) / .5));
  if (m > 0) { ctx.globalAlpha = m; ctx.drawImage(PAPER_IMG, 0, 0, W, H); ctx.globalAlpha = 1; }
};
window.TEXTS = t => { window.render(t); return TXT.slice(); };
(async () => {
  PAPER_IMG = new Image(); PAPER_IMG.src = 'paper.jpg'; await PAPER_IMG.decode();
  await document.fonts.load('800 90px "Baloo Da 2"', 'He missed the sunset');
  window.READY = true;
})();
