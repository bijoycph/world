// noir.js: dark minimal kit for Postal Doves. A black stage, one cone of spotlight, thin white line-art props,
// simple round-headed figures with a pale rim, and a crack that heals in gold. Classic script after common.js.
const LINE = 'rgba(236,232,224,.85)', LINE2 = 'rgba(236,232,224,.4)', GOLD = '#E8B64C', RIM = 'rgba(236,232,224,.55)';

function stage(c, w, h) { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#17181D'); g.addColorStop(1, '#0B0C0F'); c.fillStyle = g; c.fillRect(0, 0, w, h); }
function ln(c, pts, w = 3, col = LINE) { c.save(); c.strokeStyle = col; c.lineWidth = w; c.lineJoin = 'round'; c.lineCap = 'round'; c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.restore(); }
function rr(c, x, y, w, h, r, fill, stroke = LINE, lw = 3) { c.save(); roundRect(c, x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); } c.restore(); }
// a cone of light from the top of the frame to a pool on the floor
function spot(c, x, y0, y1, w0, w1, a = 1, warm = 0) {
  if (a <= 0) return; const col = warm ? '255,212,150' : '232,234,245';
  c.save(); const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, `rgba(${col},${.15 * a})`); g.addColorStop(1, `rgba(${col},${.045 * a})`);
  c.fillStyle = g; c.beginPath(); c.moveTo(x - w0 / 2, y0); c.lineTo(x + w0 / 2, y0); c.lineTo(x + w1 / 2, y1); c.lineTo(x - w1 / 2, y1); c.closePath(); c.fill();
  const r = c.createRadialGradient(x, y1, 0, x, y1, w1 * .6); r.addColorStop(0, `rgba(${col},${.2 * a})`); r.addColorStop(1, `rgba(${col},0)`);
  c.fillStyle = r; c.save(); c.translate(x, y1); c.scale(1, .16); c.beginPath(); c.arc(0, 0, w1 * .6, 0, 7); c.restore(); c.fill(); c.restore();
}
function lamp(c, x, y, on) {                     // y = table top
  if (on > 0) { c.save(); c.globalAlpha = on; const g = c.createRadialGradient(x, y - 95, 0, x, y - 95, 360); g.addColorStop(0, 'rgba(255,205,130,.32)'); g.addColorStop(1, 'rgba(255,205,130,0)'); c.fillStyle = g; c.fillRect(x - 360, y - 455, 720, 720); c.restore(); }
  ln(c, [[x - 26, y], [x + 26, y]], 4); ln(c, [[x, y], [x, y - 80]], 3);
  c.save(); c.beginPath(); c.moveTo(x - 34, y - 80); c.lineTo(x + 34, y - 80); c.lineTo(x + 22, y - 128); c.lineTo(x - 22, y - 128); c.closePath(); c.fillStyle = on > .5 ? 'rgba(255,214,150,.9)' : '#1C1D22'; c.fill(); c.strokeStyle = LINE; c.lineWidth = 3; c.stroke(); c.restore();
}
function nightstand(c, x, y, w) { rr(c, x - w / 2, y, w, 120, 6, '#15161B'); ln(c, [[x - w / 2 + 14, y + 50], [x + w / 2 - 14, y + 50]], 2, LINE2); }
function bed(c, x0, x1, top, floor, headRight) {
  rr(c, x0, top, x1 - x0, 58, 10, '#191A20'); ln(c, [[x0 + 12, top + 58], [x0 + 12, floor]], 3); ln(c, [[x1 - 12, top + 58], [x1 - 12, floor]], 3);
  const hx = headRight ? x1 - 14 : x0 - 8; rr(c, hx, top - 110, 22, floor - top + 110, 8, '#15161B');
  rr(c, headRight ? x1 - 118 : x0 + 22, top - 30, 96, 32, 14, '#202128', LINE2, 2);
}
function harbourView(c, x, y, w, h) {
  c.fillStyle = 'rgba(236,232,224,.85)'; c.beginPath(); c.arc(x + w * .76, y + h * .26, 24, 0, 7); c.fill();
  for (let i = 0; i < 18; i++) { c.fillStyle = 'rgba(236,232,224,.5)'; c.fillRect(x + hash(i) * w, y + 18 + hash(i * 5) * h * .4, 3, 3); }
  const pts = []; let px = x - 10; for (let i = 0; i < 7; i++) { const hh = 50 + hash(i * 3) * 60, bw = 46; pts.push([px, y + h], [px, y + h - hh], [px + bw / 2, y + h - hh - 24], [px + bw, y + h - hh]); if (hash(i * 7) > .35) { c.fillStyle = 'rgba(255,210,122,.8)'; c.fillRect(px + 16, y + h - hh + 16, 12, 14); } px += bw; }
  pts.push([px, y + h]); ln(c, pts, 2, LINE2);
}
function hillView(c, x, y, w, h) {
  c.fillStyle = 'rgba(236,232,224,.85)'; c.beginPath(); c.arc(x + w * .26, y + h * .24, 22, 0, 7); c.fill();
  for (let i = 0; i < 16; i++) { c.fillStyle = 'rgba(236,232,224,.5)'; c.fillRect(x + hash(i + 40) * w, y + 16 + hash(i * 3 + 9) * h * .38, 3, 3); }
  for (let r = 0; r < 3; r++) { const pts = []; for (let i = 0; i <= 20; i++) { const xx = x + i / 20 * w; pts.push([xx, y + h * (.62 + r * .12) - Math.sin(i / 20 * 6 + r * 2) * 16]); } ln(c, pts, 2, LINE2); }
  for (let i = 0; i < 4; i++) { c.fillStyle = 'rgba(255,210,122,.8)'; c.fillRect(x + 30 + i * 62, y + h * .78 - i % 2 * 20, 6, 6); }
}
function win(c, x, y, w, h, view, open = 0) {
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.fillStyle = '#0A0D17'; c.fillRect(x, y, w, h); view(c, x, y, w, h); c.restore();
  rr(c, x, y, w, h, 4, null, LINE, 4);
  if (open < .99) { c.save(); c.globalAlpha = 1 - open; ln(c, [[x + w / 2, y], [x + w / 2, y + h]], 3); ln(c, [[x, y + h / 2], [x + w, y + h / 2]], 3); c.restore(); }
  if (open > 0) { const o = w * .2 * open; ln(c, [[x, y], [x - o, y - 16 * open], [x - o, y + h + 16 * open], [x, y + h]], 3); ln(c, [[x + w, y], [x + w + o, y - 16 * open], [x + w + o, y + h + 16 * open], [x + w, y + h]], 3); }
  ln(c, [[x - 24, y + h + 12], [x + w + 24, y + h + 12]], 4);
}
function label(c, txt, x, y, align = 'left', a = 1) {
  if (a <= 0) return; c.save(); c.globalAlpha = a; c.font = '400 36px "IBM Plex Mono"'; try { c.letterSpacing = '7px'; } catch (e) { }
  c.fillStyle = 'rgba(236,232,224,.82)'; c.textAlign = align; c.textBaseline = 'middle'; c.fillText(txt, x, y); c.restore();
}
// typed message bubble above a phone
function bubble(c, x, y, txt, cursor, a = 1) {
  if (a <= 0) return; c.save(); c.globalAlpha = a; rr(c, x - 170, y - 62, 340, 124, 30, '#F4EEDF', null);
  c.fillStyle = '#F4EEDF'; c.beginPath(); c.moveTo(x - 20, y + 60); c.lineTo(x + 10, y + 96); c.lineTo(x + 26, y + 60); c.fill();
  c.font = '400 66px "IBM Plex Mono"'; c.fillStyle = '#1B1616'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt + (cursor ? '|' : ' '), x, y + 2); c.restore();
}
// the hand-written note, shown big
function card(c, x, y, lines, a, id) {
  if (a <= 0) return; c.save(); c.globalAlpha = a; c.translate(x, y + (1 - a) * 20); c.rotate(-.035);
  c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 30; rr(c, -300, -150, 600, 300, 12, '#F4EEDF', null); c.shadowBlur = 0;
  c.font = '600 96px Caveat'; c.fillStyle = '#1B1616'; c.textAlign = 'center'; c.textBaseline = 'middle';
  lines.forEach((s, i) => c.fillText(s, 0, -50 + i * 104)); heart(c, 236, 100, 18, '#C2403A', 1); c.restore();
  if (a >= 1) TXT.push({ id, text: lines.join(' '), x0: x - 300, y0: y - 150, x1: x + 300, y1: y + 150 });
}
// the crack between the two halves; segments within a healed radius turn to gold
const CRACK = (() => { const pts = []; let s = 11; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280; for (let x = -30; x <= 1110; x += 44 + r() * 34) pts.push([x, 960 + (r() - .5) * 52]); return pts; })();
function crack(c, form, heals) {
  if (form <= 0) return;
  for (let i = 0; i < CRACK.length - 1; i++) {
    const [x1, y1] = CRACK[i], [x2, y2] = CRACK[i + 1], mx = (x1 + x2) / 2;
    if (Math.abs(mx - 540) > form * 620) continue;
    const healed = heals.some(([hx, hr]) => Math.abs(mx - hx) < hr);
    if (healed) { c.save(); c.shadowColor = 'rgba(232,182,76,.95)'; c.shadowBlur = 18; ln(c, [[x1, y1], [x2, y2]], 6, GOLD); c.restore(); }
    else { ln(c, [[x1, y1], [x2, y2]], 18, '#040405'); ln(c, [[x1, y1 - 9], [x2, y2 - 9]], 2, LINE2); ln(c, [[x1, y1 + 9], [x2, y2 + 9]], 2, LINE2); }
  }
}

// ---------- the couple in this style: the series colours, kept; a round head, simple features, a pale rim ----------
function noirPerson(c, who, x, y, k, pose = {}) {
  const boy = who === 'boy', d = pose.dir || 1, sit = !!pose.sit, out = {};
  const skin = boy ? P.skinB : P.skinG, top = boy ? '#33497A' : P.kameez, topD = boy ? '#26396A' : P.kameezSh, leg = boy ? '#3A3D4A' : P.salwar, lw = 2.6 * k;
  const X = v => x + v * k * d, Y = v => y + v * k;
  const bT = sit ? -175 : -250, bB = sit ? -5 : -90, hY = sit ? -245 : -320, sY = sit ? -150 : -225;
  const hx = X(6), hy = Y(hY), hr = 70 * k;
  const limb = (pts, w, col) => { ln(c, pts, w * k + 2 * lw, RIM); ln(c, pts, w * k, col); };
  const dot = (px, py, r, col) => { c.save(); c.beginPath(); c.arc(px, py, r * k, 0, 7); c.fillStyle = col; c.fill(); c.strokeStyle = RIM; c.lineWidth = lw; c.stroke(); c.restore(); };
  if (!boy) rr(c, hx - 22 * k * d - hr * .7, hy - hr * .5, hr * 1.4, hr * 2.5, hr * .5, P.hair, RIM, lw);           // her long hair, behind
  if (pose.call) { const ex = X(-40), ey = Y(sY + 46); limb([[X(-10), Y(sY)], [ex, ey], [hx - 60 * k * d, hy + 10 * k]], 26, topD); }
  // legs
  if (sit) { limb([[X(-6), Y(-22)], [X(88), Y(-22)], [X(94), Y(110)]], 34, leg); c.save(); c.fillStyle = '#0D0D10'; c.beginPath(); c.ellipse(X(106), Y(116), 24 * k, 9 * k, 0, 0, 7); c.fill(); c.restore(); }
  else for (const s of [-1, 1]) { limb([[X(s * 18), Y(-100)], [X(s * 20), Y(-6)]], 32, leg); c.save(); c.fillStyle = '#0D0D10'; c.beginPath(); c.ellipse(X(s * 20 + 10), Y(-2), 22 * k, 8 * k, 0, 0, 7); c.fill(); c.restore(); }
  // body
  if (boy) rr(c, x - 60 * k, Y(bT), 120 * k, (bB - bT) * k, 46 * k, top, RIM, lw);
  else { c.save(); c.beginPath(); const bb = bB + (sit ? 8 : 46); c.moveTo(X(-50), Y(bT + 12)); c.quadraticCurveTo(X(0), Y(bT - 14), X(50), Y(bT + 12)); c.lineTo(X(70), Y(bb)); c.lineTo(X(-70), Y(bb)); c.closePath(); c.fillStyle = top; c.fill(); c.strokeStyle = RIM; c.lineWidth = lw; c.lineJoin = 'round'; c.stroke(); c.restore(); }
  if (boy) { rr(c, x - 56 * k, Y(bT - 6), 112 * k, 28 * k, 12 * k, P.scarf, RIM, lw * .7); limb([[X(24), Y(bT + 16)], [X(30), Y(bT + 84)]], 22, P.scarf); }
  else limb([[X(-46), Y(bT + 6)], [X(58), Y(bB - 26)]], 26, P.dupatta);
  if (pose.arms === 'crossed') { for (const s of [-1, 1]) limb([[X(s * 50), Y(sY)], [X(s * 54), Y(sY + 56)]], 28, topD); limb([[X(-50), Y(sY + 58)], [X(50), Y(sY + 58)]], 30, top); dot(X(-56), Y(sY + 58), 14, skin); dot(X(58), Y(sY + 58), 14, skin); }
  // head
  dot(hx, hy, 70, skin);
  c.save(); c.beginPath(); c.arc(hx, hy, hr, 0, 7); c.clip(); c.fillStyle = P.hair; c.fillRect(hx - hr, hy - hr, hr * 2, hr * .62);
  c.beginPath(); c.moveTo(hx - hr * .1 * d, hy - hr * .37); c.lineTo(hx - hr * 1.2 * d, hy - hr * .37); c.lineTo(hx - hr * 1.2 * d, hy + hr * (boy ? .35 : 1)); c.lineTo(hx - hr * .62 * d, hy + hr * (boy ? .25 : 1)); c.quadraticCurveTo(hx - hr * .5 * d, hy - hr * .1, hx - hr * .1 * d, hy - hr * .37); c.fill();
  if (boy) { c.beginPath(); c.moveTo(hx + hr * .1 * d, hy - hr * .4); c.lineTo(hx + hr * .62 * d, hy - hr * .18); c.lineTo(hx + hr * .7 * d, hy - hr * .45); c.fill(); }
  c.restore(); c.save(); c.beginPath(); c.arc(hx, hy, hr, 0, 7); c.strokeStyle = RIM; c.lineWidth = lw; c.stroke(); c.restore();
  // face
  const look = pose.look === 'up' ? -9 : pose.look === 'down' ? 9 : 0, ex1 = hx + 14 * k * d, ex2 = hx + 42 * k * d, ey = hy + (2 + look) * k;
  c.save(); c.strokeStyle = '#141216'; c.fillStyle = '#141216'; c.lineCap = 'round'; c.lineWidth = 4 * k;
  for (const e of [ex1, ex2]) {
    if (pose.eyesShut || pose.mouth === 'laugh') { c.beginPath(); c.arc(e, ey + 2 * k, 6 * k, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); }
    else { c.beginPath(); c.ellipse(e, ey, (pose.wide ? 7 : 5) * k, (pose.wide ? 9 : 7) * k, 0, 0, 7); c.fill(); }
  }
  if (pose.brow) { const lo = pose.brow === 'angry' ? 13 : 21, hi = pose.brow === 'angry' ? 22 : 13; c.lineWidth = 3.6 * k;
    c.beginPath(); c.moveTo(ex1 - 10 * k * d, ey - hi * k); c.lineTo(ex1 + 9 * k * d, ey - lo * k); c.moveTo(ex2 - 9 * k * d, ey - lo * k); c.lineTo(ex2 + 10 * k * d, ey - hi * k); c.stroke(); }
  const mx = hx + 30 * k * d, my = hy + 32 * k, m = pose.mouth || 'flat'; c.lineWidth = 3.6 * k;
  if (m === 'smile') { c.beginPath(); c.arc(mx, my - 8 * k, 11 * k, .5, Math.PI - .5); c.stroke(); }
  else if (m === 'frown') { c.beginPath(); c.arc(mx, my + 10 * k, 10 * k, Math.PI + .6, Math.PI * 2 - .6); c.stroke(); }
  else if (m === 'o') { c.beginPath(); c.ellipse(mx, my, 6 * k, 8 * k, 0, 0, 7); c.fill(); }
  else if (m === 'shout') { c.beginPath(); c.ellipse(mx, my + 2 * k, 9 * k, 12 * k, 0, 0, 7); c.fill(); }
  else if (m === 'laugh') { c.beginPath(); c.moveTo(mx - 12 * k, my - 4 * k); c.quadraticCurveTo(mx, my + 18 * k, mx + 12 * k, my - 4 * k); c.closePath(); c.fillStyle = '#7A2A32'; c.fill(); }
  else { c.beginPath(); c.moveTo(mx - 8 * k, my); c.lineTo(mx + 8 * k, my); c.stroke(); }
  if (pose.blush) { c.fillStyle = `rgba(232,106,122,${.55 * pose.blush})`; for (const e of [ex1 - 6 * k * d, ex2 + 6 * k * d]) { c.beginPath(); c.ellipse(e, ey + 18 * k, 9 * k, 5 * k, 0, 0, 7); c.fill(); } }
  c.restore();
  if (pose.glow) { c.save(); const g = c.createRadialGradient(hx + 40 * k * d, hy + 20 * k, 0, hx + 40 * k * d, hy + 20 * k, 120 * k); g.addColorStop(0, `rgba(170,200,255,${.28 * pose.glow})`); g.addColorStop(1, 'rgba(170,200,255,0)'); c.fillStyle = g; c.fillRect(hx - 160 * k, hy - 160 * k, 320 * k, 320 * k); c.restore(); }
  if (pose.call) { const px = hx - 64 * k * d, py = hy + 6 * k; rr(c, px - 12 * k, py - 26 * k, 24 * k, 52 * k, 6 * k, '#1D1D26', RIM, lw * .7); dot(px + 4 * k * d, py + 14 * k, 14, skin); }
  // front arm
  if (pose.arm) {
    const D = Math.PI / 180, a1 = pose.arm[0] * D, a2 = (pose.arm[0] + pose.arm[1]) * D, sx = X(4), sy = Y(sY);
    const ex = sx + Math.sin(a1) * 78 * k * d, ey2 = sy + Math.cos(a1) * 78 * k, hx2 = ex + Math.sin(a2) * 72 * k * d, hy2 = ey2 + Math.cos(a2) * 72 * k;
    if (pose.phone !== undefined) { const lit = pose.phone; rr(c, hx2 - 15 * k, hy2 - 50 * k, 30 * k, 54 * k, 6 * k, '#1D1D26', RIM, lw * .7); if (lit > 0) rr(c, hx2 - 11 * k, hy2 - 46 * k, 22 * k, 44 * k, 4 * k, `rgba(170,200,255,${.9 * lit})`, null); }
    if (pose.note === 'pad') { c.save(); c.translate(hx2 + 10 * k * d, hy2 - 10 * k); c.rotate(-.15 * d); rr(c, -42 * k, -30 * k, 84 * k, 60 * k, 4 * k, '#F4EEDF', null); for (let i = 0; i < (pose.lines || 0); i++) ln(c, [[-30 * k, (-14 + i * 12) * k], [(-30 + Math.min(60, 60 * ((pose.lines - i) > 1 ? 1 : pose.lines % 1 || 1))) * k, (-14 + i * 12) * k]], 2.4 * k, '#3A3A48'); c.restore(); }
    if (pose.note === 'folded') { c.save(); c.translate(hx2 + 6 * k * d, hy2 - 16 * k); c.rotate(-.2 * d); rr(c, -26 * k, -18 * k, 52 * k, 36 * k, 3 * k, '#F4EEDF', null); ln(c, [[-26 * k, -18 * k], [0, 2 * k], [26 * k, -18 * k]], 2 * k, '#B9AE96'); c.restore(); }
    limb([[sx, sy], [ex, ey2], [hx2, hy2]], 28, top); dot(hx2, hy2, 15, skin);
    out.hand = [hx2, hy2];
  }
  out.head = [hx, hy];
  return out;
}
