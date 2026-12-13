// ep01.js — Postal Doves, Episode 1: "41 Sunsets". Vertical 1080x1920, soft watercolour storybook.
// He has missed 41 sunsets in a row; she keeps a sunset bank; the Postal Dove delivers it on the cloudy day.
// Uses common.js (the Boy, the Girl, the Postal Dove, places, captions). Every frame is a pure function of t.
window.DUR = 81;

// ---------- the frosted office window ----------
const WX = 90, WY = 200, WW = 900, WH = 700;
function markSeg(i) {                      // tally mark i (0-based): groups of five, four up and one across
  if (i === 40) return [700, 730, 706, 870];
  const g = Math.floor(i / 5), m = i % 5, gx = WX + 70 + (g % 4) * 215, gy = WY + 60 + Math.floor(g / 4) * 210;
  return m < 4 ? [gx + m * 36, gy, gx + m * 36 + 6, gy + 150] : [gx - 18, gy + 125, gx + 128, gy + 25];
}
function frostWindow(c, u, o) {
  c.save(); c.beginPath(); c.rect(WX, WY, WW, WH); c.clip(); o.sky(c); c.restore();
  if (!OFF) { OFF = document.createElement('canvas'); OFF.width = W; OFF.height = H; }
  const f = OFF.getContext('2d'); f.clearRect(0, 0, W, H); f.globalCompositeOperation = 'source-over';
  f.fillStyle = 'rgba(232,240,250,.66)'; f.fillRect(WX, WY, WW, WH);
  for (let i = 0; i < 90; i++) { f.fillStyle = `rgba(255,255,255,${.08 + hash(i) * .12})`; f.beginPath(); f.arc(WX + hash(i * 3.7) * WW, WY + hash(i * 5.3) * WH, 20 + hash(i * 1.9) * 70, 0, 7); f.fill(); }
  f.globalCompositeOperation = 'destination-out'; f.lineCap = 'round'; f.lineWidth = 20; f.strokeStyle = '#000';
  for (let i = 0; i < Math.ceil(o.marks); i++) { const p = Math.min(1, o.marks - i), [x0, y0, x1, y1] = markSeg(i); f.beginPath(); f.moveTo(x0, y0); f.lineTo(lerp(x0, x1, p), lerp(y0, y1, p)); f.stroke(); }
  c.drawImage(OFF, 0, 0);
  const n = o.photos || 0, cw = WW / 7, ch = WH / 6;
  for (let i = 0; i < Math.ceil(n); i++) {
    const pop = Math.min(1, n - i), col = i % 7, row = Math.floor(i / 7), x = WX + col * cw + cw / 2, y = WY + row * ch + ch / 2;
    c.save(); c.translate(x, y); c.rotate((hash(i * 2.1) - .5) * .12); c.scale(.6 + .4 * eo(pop), .6 + .4 * eo(pop)); c.globalAlpha = pop;
    c.fillStyle = '#FFFFFF'; c.fillRect(-cw / 2 + 5, -ch / 2 + 5, cw - 10, ch - 10);
    const g = c.createLinearGradient(0, -ch / 2, 0, ch / 2); g.addColorStop(0, mixc('#D9706A', '#B85A86', hash(i * 4))); g.addColorStop(.6, mixc('#F2A46A', '#F6C36A', hash(i * 5))); g.addColorStop(1, '#FCDE9C');
    c.fillStyle = g; c.fillRect(-cw / 2 + 11, -ch / 2 + 11, cw - 22, ch - 22);
    c.fillStyle = '#FFE7A8'; c.beginPath(); c.arc((hash(i * 6) - .5) * cw * .4, ch * .08, 11, 0, 7); c.fill();
    c.fillStyle = mixc('#5E9A52', '#3F7A3E', hash(i)); c.fillRect(-cw / 2 + 11, ch * .2, cw - 22, ch / 2 - ch * .2 - 11);
    c.fillStyle = 'rgba(236,222,180,.8)'; c.save(); c.translate(0, -ch / 2 + 6); c.rotate(-.1); c.fillRect(-18, -6, 36, 12); c.restore();
    c.restore();
  }
  if (n > 0) glowAt(c, 540, 550, 760, '255,180,100', .45 * Math.min(1, n / 41));
  c.strokeStyle = rgba('#E8DCC0', .95); c.lineWidth = 22; c.strokeRect(WX, WY, WW, WH);
}
function officeRoom(c, u, o) {
  vgrad(c, 0, 0, W, H, [[0, '#4A4552'], [1, '#2E2A35']], 1);
  frostWindow(c, u, o);
  if (o.clock != null) {
    const cx = 880, cy = 1040, sh = o.ring ? Math.sin(u * 70) * 6 : 0; c.save(); c.translate(cx + sh, cy);
    c.fillStyle = rgba('#F1E9DA', .97); c.beginPath(); c.arc(0, 0, 70, 0, 7); c.fill(); c.strokeStyle = rgba(INK, .85); c.lineWidth = 7; c.stroke();
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; c.lineWidth = 4; c.beginPath(); c.moveTo(Math.cos(a) * 56, Math.sin(a) * 56); c.lineTo(Math.cos(a) * 64, Math.sin(a) * 64); c.stroke(); }
    const hrs = o.clock, ma = (hrs % 1) * Math.PI * 2 - Math.PI / 2, ha = (hrs / 12) * Math.PI * 2 - Math.PI / 2;
    c.lineWidth = 8; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(ha) * 34, Math.sin(ha) * 34); c.stroke(); c.lineWidth = 5; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(ma) * 52, Math.sin(ma) * 52); c.stroke();
    if (o.ring) { c.fillStyle = rgba(INK, .85); for (const s of [-1, 1]) { c.beginPath(); c.arc(s * 46, -66, 18, 0, 7); c.fill(); } c.strokeStyle = rgba('#F1E9DA', .85); c.lineWidth = 5; for (const s of [-1, 1]) for (let i = 0; i < 2; i++) { c.beginPath(); c.arc(0, 0, 100 + i * 24, s > 0 ? -.5 : Math.PI - .5, s > 0 ? .5 : Math.PI + .5); c.stroke(); } }
    c.restore();
  }
  glowAt(c, 760, 1330, 520, '255,200,120', o.lamp ?? .5);
}
function officeDesk(c, u, screen = 1) {
  wash(c, rectW(0, 1380, W, 60), '#6B4A34', .98, 31); wash(c, rectW(0, 1440, W, 480), '#4A3427', .95, 32);
  wash(c, [[600, 1380], [800, 1380], [830, 1250], [640, 1250]], '#9AA3B5', .95, 33); glowAt(c, 720, 1310, 120, '190,215,255', .5 * screen);
  c.strokeStyle = rgba('#2B2520', .9); c.lineWidth = 10; c.beginPath(); c.moveTo(900, 1380); c.lineTo(930, 1230); c.lineTo(860, 1170); c.stroke();
  wash(c, [[810, 1190], [900, 1130], [930, 1180], [850, 1230]], '#2F6E6A', .95, 34);
  wash(c, rectW(180, 1320, 60, 62), '#E8DCC0', .95, 35);
  for (let i = 0; i < 4; i++) wash(c, rectW(300 + i * 4, 1368 - i * 10, 180, 12), '#F1E9DA', .9, 36 + i);
}
// the Boy standing at the window, writing in the frost with one finger (fingertip fx,fy)
function boyAtWindow(c, u, fx, fy, o = {}) { // fx, fy may be pulled in to arm reach
  const x = 900, y = 1800, k = 2.6;
  { const sx0 = x - 26 * k, sy0 = y + (-296) * k, dx = fx - sx0, dy = fy - sy0, L = Math.hypot(dx, dy), mx = 330; if (L > mx) { fx = sx0 + dx / L * mx; fy = sy0 + dy / L * mx; } }
  person(c, 'boy', x, y, k, { dir: -1, armN: 'none', armF: [100, 120, 95], up: o.up ?? .6, smile: o.smile ?? 0, slump: o.slump || 0 }, 23);
  const sx = x - 26 * k, sy = y + (-310 + 14 + (o.slump || 0) * 14) * k, ex = lerp(sx, fx, .5) + 40, ey = lerp(sy, fy, .5) + 30;
  const L = []; withSeed(77, () => { L.push(mk(qcurve(sx, sy, ex, ey, 4, 6), 22 * k, P.coat, { prof: 'even', nb: 0, a: .95 })); L.push(mk(qcurve(ex, ey, fx, fy, 2, 6), 15 * k, P.skinB, { prof: 'tip', nb: 0, a: .95 })); }); drawList(c, L, 1);
}
function tallyPhoto(c, x, y, w, h, a) {
  c.globalAlpha = a; const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#3D5A88'); g.addColorStop(1, '#F0A868'); c.fillStyle = g; c.fillRect(x, y, w, h);
  c.fillStyle = 'rgba(232,240,250,.78)'; c.fillRect(x, y, w, h); c.strokeStyle = '#4A6A98'; c.lineWidth = 2; c.lineCap = 'round';
  for (let i = 0; i < 41; i++) { const [x0, y0, x1, y1] = markSeg(i), sx = w / WW, sy = h / WH; c.beginPath(); c.moveTo(x + (x0 - WX) * sx, y + (y0 - WY) * sy); c.lineTo(x + (x1 - WX) * sx, y + (y1 - WY) * sy); c.stroke(); }
  c.globalAlpha = 1;
}
function greySky(c, y0, y1, seed = 6) {
  vgrad(c, 0, y0, W, y1, [[0, '#6E7686'], [1, '#A9AFBA']], 1);
  for (let i = 0; i < 7; i++) wash(c, [[-50, y0 + 120 + i * 120], [300, y0 + 60 + i * 125], [700, y0 + 110 + i * 118], [1130, y0 + 50 + i * 122], [1130, y0 + 170 + i * 122], [-50, y0 + 200 + i * 120]], mixc('#8D94A2', '#5E6676', hash(i + seed)), .45, seed + i);
}
function pier(c, u, o = {}) {
  greySky(c, 0, 1250); wash(c, rectW(0, 1200, W, 300), '#6C7586', .95, 61);
  for (let i = 0; i < 14; i++) { const y = 1215 + hash(i) * 260, x = hash(i * 3) * W + Math.sin(u + i) * 20; c.strokeStyle = rgba('#C9CFDA', .3); c.lineWidth = 3; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 90, y); c.stroke(); }
  wash(c, rectW(0, 1480, W, 440), '#7A6656', .97, 62); for (let i = 0; i < 9; i++) { c.strokeStyle = rgba('#4E3E33', .5); c.lineWidth = 4; c.beginPath(); c.moveTo(0, 1520 + i * 48); c.lineTo(W, 1520 + i * 48); c.stroke(); }
  c.strokeStyle = rgba('#2A2A33', .9); c.lineWidth = 8; c.beginPath(); c.moveTo(0, 1400); c.lineTo(W, 1400); c.stroke(); for (let i = 0; i < 12; i++) { c.beginPath(); c.moveTo(i * 96 + 30, 1400); c.lineTo(i * 96 + 30, 1486); c.stroke(); }
  lampPost(c, 120, 1760, 620, .25);
  // bench
  wash(c, rectW(470, 1560, 420, 26), '#5B4636', .97, 63); wash(c, rectW(470, 1470, 420, 22), '#5B4636', .97, 64); wash(c, rectW(470, 1510, 420, 22), '#5B4636', .97, 65);
  c.strokeStyle = rgba('#2A2A33', .9); c.lineWidth = 10; for (const x of [500, 860]) { c.beginPath(); c.moveTo(x, 1586); c.lineTo(x, 1700); c.stroke(); }
}

// ---------- scenes ----------
// 1. HOOK: the frosted office window, 40 tally marks; the sun goes down behind the frost; his finger draws number 41.
function sHook(c, u) {
  const d = ss(seg(u, 0, 2.6));
  officeRoom(c, u, { marks: 40 + ss(seg(u, 2.5, 3.8)), lamp: .45, sky: cc => { nightSky(cc, WY, WY + WH, 1 - d * .7); sun(cc, 560, WY + 520 + 260 * ei(seg(u, 0, 2.6)), 80, 1 - seg(u, 1.6, 2.8)); cc.save(); cc.translate(WX, WY); cc.scale(.83, .83); harbour(cc, 680, 860, .5, u, .4 + .5 * d, .2 + .5 * d, null); cc.restore(); } });
  const p = ss(seg(u, 2.5, 3.8)), [x0, y0, x1, y1] = markSeg(40), fx = u < 2.5 ? lerp(x0 + 60, x0, ss(seg(u, 1.4, 2.5))) : lerp(x0, x1, p), fy = u < 2.5 ? lerp(y0 + 160, y0, ss(seg(u, 1.4, 2.5))) : lerp(y0, y1, p);
  boyAtWindow(c, u, fx, fy, { up: .4, smile: 0, slump: ss(seg(u, 4.4, 5.2)) });
  officeDesk(c, u, .6);
  cap(c, ['He has missed', '41 sunsets in a row.'], fadeIO(u, .1, 5.9, .3), 1020, 88);
}
// 2. Far away, she sees his photo of the window, laughs, photographs her sunset, and drops it into a tin with a sun on the lid.
function sBank(c, u) {
  if (u < 5.65) {
    warmSky(c, 0, 1150, 0); sun(c, 760, 900 + u * 5, 110); teaHills(c, 1100, u); glowAt(c, 760, 1000, 700, '255,190,120', .3);
    const raise = ss(seg(u, 2.6, 3.4)) * (1 - ss(seg(u, 4.4, 5)));
    const laugh = u > 1.2 && u < 2.6;
    const r = person(c, 'girl', 380, 1640 + (laugh ? Math.abs(Math.sin(u * 14)) * -6 : 0), 1.2, { dir: 1, armN: [lerp(62, -38, raise), 120, lerp(-28, -58, raise)], armF: [96, 120, 100], up: raise * .7, smile: 1, eyesShut: laugh, blush: laugh ? 1 : .4, wind: 1 }, 41);
    const [hx, hy] = r.armN;
    phone(c, hx + 6, hy - 22, 46, 84, lerp(-.1, -.25, raise), (cc, x, y, w, h) => { if (u < 2.6) tallyPhoto(cc, x, y, w, h, ss(seg(u, .2, .6))); else if (u > 3.8) sunsetPhoto(cc, x, y, w, h, 1); else { cc.fillStyle = '#F2A46A'; cc.fillRect(x, y, w, h); } });
    if (u > 3.75 && u < 4.15) { c.fillStyle = rgba('#FFFFFF', (1 - (u - 3.75) / .4) * .7); c.fillRect(0, 0, W, H); }
  } else {
    const v = u - 5.65;
    warmSky(c, 0, 1100, .15); sun(c, 820, 760, 90); teaHills(c, 900, u, 3, .1);
    wash(c, [[60, 1500], [1020, 1440], [1060, 1700], [40, 1760]], '#8A6A4A', .97, 71); wash(c, rectW(0, 1720, W, 200), '#4F8A44', .95, 72);
    glowAt(c, 540, 1300, 600, '255,190,120', .4);
    const open = ss(seg(v, .2, 1)) * (1 - ss(seg(v, 3.8, 4.6)));
    sunTin(c, 540, 1420, 240, open, 12);
    if (v > .9 && v < 3.4) { const f = ss(seg(v, .9, 2.6)); c.save(); c.translate(lerp(620, 540, f), lerp(380, 1230, f)); c.rotate(lerp(.4, -.1, f) + Math.sin(f * 9) * .15 * (1 - f)); c.globalAlpha = 1 - ss(seg(v, 2.8, 3.3)); c.fillStyle = '#FFFFFF'; c.fillRect(-85, -60, 170, 120); sunsetPhoto(c, -74, -50, 148, 100, 1); c.restore(); }
    cap(c, ['So she opened', 'a sunset bank.'], fadeIO(v, .3, 5.1), 330);
  }
}
// 3. Today: at 3:15 his alarm rings; he grabs his things and runs the harbour to catch the sun. He slips; a gull flees; he keeps going.
function sRace(c, u) {
  if (u < 6.0) {
    const ring = u > 1.6 && u < 2.8;
    officeRoom(c, u, { marks: 41, clock: 3.1 + ss(seg(u, 0, 1.6)) * .15, ring, lamp: .4, sky: cc => { nightSky(cc, WY, WY + WH, .9); cc.save(); cc.translate(WX, WY); cc.scale(.83, .83); harbour(cc, 680, 860, .5, u, .35, .1, null); cc.restore(); } });
    if (u < 2.6) person(c, 'boy', 380, 1640, 1.6, { dir: 1, sit: 1, smile: .2, armN: [40 + Math.sin(u * 18) * 6, 120, 8], armF: [46, 120, 12], up: ring ? .8 : 0 }, 23);
    else { const go = ss(seg(u, 3, 4.6)); person(c, 'boy', lerp(420, 1250, go), 1660, 1.6, { dir: 1, walk: u * 12, smile: 1, wind: 1, t: u, armN: [30, 120, -10], armF: [140, 120, 120] }, 23); }
    officeDesk(c, u, 1);
    cap(c, ['Today he left', 'on time.'], fadeIO(u, 2.0, 5.7, .35), 1660);
  } else {
    const v = u - 6.1, cl = ss(seg(v, 3, 7.6));
    nightSky(c, 0, 1000, .95 - .3 * cl); sun(c, 900, 760 + v * 14, 80, 1 - cl * .95);
    for (let i = 0; i < 4; i++) wash(c, [[1100 - cl * 900 + i * 90, 600 + i * 60], [1500, 560 + i * 60], [1500, 760 + i * 60], [1100 - cl * 900 + i * 60, 800 + i * 60]], '#7C8496', .7 * cl, 80 + i);
    harbour(c, 1000, 1380, .7, v, .45, .15, null);
    wash(c, rectW(0, 1380, W, 540), '#59647E', .96, 51); wash(c, rectW(0, 1380, W, 30), '#7A86A0', .9, 52);
    c.strokeStyle = rgba('#1E2233', .9); c.lineWidth = 8; c.beginPath(); c.moveTo(0, 1300); c.lineTo(W, 1300); c.stroke(); for (let i = 0; i < 12; i++) { c.beginPath(); c.moveTo(i * 96 + 20, 1300); c.lineTo(i * 96 + 20, 1384); c.stroke(); }
    wash(c, [[380, 1700], [700, 1690], [720, 1730], [360, 1740]], '#C9D8EE', .6, 53);          // a patch of ice
    // a gull sits on the rail, then flaps away
    const gf = ss(seg(v, 3.9, 5.6)), gx = 560 + gf * 500, gy = 1290 - gf * 500; c.strokeStyle = rgba('#3A3A44', .9); c.lineWidth = 6; c.beginPath(); const wa = gf > 0 ? Math.sin(v * 20) * 18 : 4; c.moveTo(gx - 26, gy - wa); c.quadraticCurveTo(gx - 12, gy - 14, gx, gy); c.quadraticCurveTo(gx + 12, gy - 14, gx + 26, gy - wa); c.stroke(); c.fillStyle = '#E8E8EC'; c.beginPath(); c.ellipse(gx, gy + 4, 12, 7, 0, 0, 7); c.fill();
    const run = seg(v, 0, 7.8), bx = lerp(-90, 1180, run), slip = Math.sin(Math.PI * seg(v, 3.5, 4.5));
    c.save(); c.translate(bx, 1760); c.rotate(-slip * .45);
    person(c, 'boy', 0, 0, 1.05, { dir: 1, walk: v * 13, smile: slip > .2 ? 0 : .6, wind: 1, t: v, armN: slip > .2 ? [-60, 120, -80] : [30, 120, -10], armF: slip > .2 ? [-110, 120, -120] : [150, 120, 120] }, 23);
    c.restore();
    for (let i = 0; i < 2; i++) { const ph = (v + i * .4) % .8; glowAt(c, bx + 40 + ph * 40, 1760 - 360 * 1.05 + 20, 16 + ph * 20, '235,240,250', .4 * (1 - ph / .8)); }
    snow(c, v, 40, .6, 3);
  }
}
// 4. The pier: he arrives just in time, and the whole sky is grey cloud. He sits down on the bench.
function sCloud(c, u) {
  pier(c, u);
  const run = ss(seg(u, 0, 2)), sitd = u > 4.2;
  if (!sitd) person(c, 'boy', lerp(-80, 420, run), 1760, 1.05, { dir: 1, walk: u < 2 ? u * 13 : null, up: ss(seg(u, 2.1, 2.8)), smile: u < 2 ? .6 : 0, wind: .6, t: u, armN: [80, 120, 70], armF: [100, 120, 110] }, 23);
  else person(c, 'boy', 640, 1700, 1.05, { dir: 1, sit: 1, smile: 0, slump: 1, wind: .3, t: u, armN: [70, 120, 20], armF: [76, 120, 26] }, 23);
  for (let i = 0; i < 3; i++) { const ph = (u + i * .5) % 1.5; if (u > 2) glowAt(c, (sitd ? 700 : 470) + ph * 40, (sitd ? 1350 : 1360) - ph * 30, 18 + ph * 20, '235,240,250', .45 * (1 - ph / 1.5)); }
  snow(c, u, Math.round(20 + 70 * seg(u, 4, 8)), .8, 5);
  cap(c, ['Of course', 'it was cloudy.'], fadeIO(u, 3.1, 9.6), 330);
}
// 5. TURNING POINT: she hands the whole tin to the Postal Dove; it flies from the tea hills to the harbour and lands on his bench.
function journey(c, v) {
  const f = ss(seg(v, 0, 5.4));
  vgrad(c, 0, 0, W, H, [[0, mixc('#D9706A', '#4A5A7A', f)], [.6, mixc('#F2A46A', '#8D94A2', f)], [1, mixc('#FCDE9C', '#A9AFBA', f)]], 1);
  sun(c, 860 - f * 1400, 520, 80, 1 - f);
  const off = f * 2 * W;
  for (let i = 0; i < 9; i++) { const x = ((i * 380 - off * .5) % 3420 + 3420) % 3420 - 400, y = 300 + hash(i) * 900; c.fillStyle = rgba(mixc('#FFF1DD', '#C9CFDA', f), .55); for (const [ox, oy, r] of [[0, 20, 60], [70, -10, 80], [150, 15, 64], [215, 30, 46]]) { c.beginPath(); c.arc(x + ox, y + oy, r, 0, 7); c.fill(); } }
  const gy = 1560;
  for (let i = 0; i < 6; i++) { const x = i * 300 - off; c.fillStyle = i % 2 ? '#5E9A52' : '#4F8A44'; c.beginPath(); c.moveTo(x - 60, gy + 70); c.quadraticCurveTo(x + 150, gy - 120, x + 360, gy + 70); c.lineTo(x + 360, H); c.lineTo(x - 60, H); c.fill(); }
  wash(c, [[1800 - off, gy + 40], [4400 - off, gy + 40], [4400 - off, H], [1800 - off, H]], '#3E5880', .95, 110);
  for (let i = 0; i < 20; i++) { const x = 1820 + i * 130 - off, y = gy + 90 + hash(i) * 200; c.strokeStyle = rgba('#C9D8EE', .4); c.lineWidth = 4; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 60, y); c.stroke(); }
  c.save(); c.translate(3300 - off, 0); houses(c, 0, gy + 40, .8, 4, .5, .3, null); c.restore();
  snow(c, v, Math.round(60 * seg(v, 3, 5.4)), .8, 7);
  dove(c, 520 + Math.sin(v * 1.3) * 30, 860 + Math.sin(v * 2.1) * 40, 64, v * 11, 1, 'parcel');
}
function sDove(c, u) {
  if (u < 4.2) {
    warmSky(c, 0, 1150, 0); sun(c, 760, 920, 110); teaHills(c, 1100, u); glowAt(c, 760, 1000, 700, '255,190,120', .3);
    const lift = ss(seg(u, 1.4, 2.2)), take = u > 2.6;
    const r = person(c, 'girl', 400, 1640, 1.2, { dir: 1, armN: [lerp(40, -20, lift), 120, lerp(-10, -60, lift)], armF: [lerp(60, 0, lift), 120, lerp(-10, -50, lift)], up: .5 + lift * .3, smile: 1, wind: 1 }, 41);
    const [hx, hy] = r.armN;
    if (!take) sunTin(c, hx + 20, hy - 10, 40, 0, 0);
    if (u < 2.6) { const f = ss(seg(u, .2, 2)); dove(c, lerp(-80, hx + 10, f), lerp(500, hy - 80, f), 40, u * 11, 1, null, f > .98); }
    else { const f = ss(seg(u, 2.6, 4.2)); dove(c, lerp(hx + 10, 1200, f), lerp(hy - 80, 300, f), 40 + f * 10, u * 11, 1, 'parcel'); }
  } else if (u < 9.6) journey(c, u - 4.2);
  else {
    const v = u - 9.6; pier(c, u);
    const land = ss(seg(v, 0, 1.8)), open = ss(seg(v, 2.4, 3.2));
    person(c, 'boy', 640, 1700, 1.05, { dir: 1, sit: 1, smile: open, blush: open, slump: 1 - ss(seg(v, 1.2, 2)), up: open > 0 ? 0 : ss(seg(v, .5, 1.2)) * .7, wind: .3, t: u, armN: [70, 120, 20], armF: [76, 120, 26] }, 23);
    if (v < 1.9) dove(c, lerp(1200, 820, land), lerp(300, 1500, land), 44, v * 11, -1, 'parcel');
    else { sunTin(c, 770, 1540, 46, open, open > .3 ? 12 : 0); dove(c, 870, 1520, 40, 0, -1, null, true); }
    if (open > 0) { glowAt(c, 770, 1500, 520 * open, '255,180,100', .9 * open); for (let i = 0; i < 6; i++) { const f = ((v - 2.6) * .4 + i / 6) % 1; if (v > 2.6) { c.save(); c.translate(770 + Math.sin(i * 2 + f * 4) * 90, 1480 - f * 520); c.rotate(Math.sin(i + f * 5) * .4); c.globalAlpha = (1 - f) * open; c.fillStyle = '#FFFFFF'; c.fillRect(-36, -26, 72, 52); sunsetPhoto(c, -31, -21, 62, 42, 1); c.restore(); } } }
    snow(c, u, 70, .8, 5);
    cap(c, ['Withdrawal', 'approved.'], fadeIO(v, 2.6, 6.4, .35), 330);
  }
}
// 6. PAYOFF: that night he tapes all 41 sunsets over the frosted marks; then the camera pulls out: one warm window in a blue city.
function sPayback(c, u) {
  if (u < 9.5) {
    const n = 41 * ss(seg(u, .6, 7.8));
    officeRoom(c, u, { marks: 41, photos: n, lamp: .3, sky: cc => { nightSky(cc, WY, WY + WH, 0); stars(cc, WY, WY + WH, .8, u, 20, 4); } });
    const ci = Math.min(40, Math.floor(n)), col = ci % 7, row = Math.floor(ci / 7);
    boyAtWindow(c, u, WX + col * (WW / 7) + WW / 14 + 20, WY + row * (WH / 6) + WH / 12 + 30, { up: .5, smile: 1 });
    glowAt(c, 540, 900, 900, '255,170,90', .35 * n / 41);
    officeDesk(c, u, .3);
    cap(c, ['41 sunsets.', 'All paid back.'], fadeIO(u, 3.9, 9.3), 1060, 92);
  } else {
    const v = u - 9.5, z = lerp(1.9, 1, eio(seg(v, 0, 5))), fx = 610, fy = 900;
    c.save(); c.translate(fx, fy); c.scale(z, z); c.translate(-fx, -fy);
    nightSky(c, 0, 1250, 0); stars(c, 0, 800, .8, u, 40);
    harbour(c, 1240, 1920, 1, u, .95, .25, { i: 4, on: true });
    glowAt(c, 610, 900, 260, '255,150,70', .9);
    c.restore(); snow(c, u, 70, .7, 2);
  }
}
// 7. CLOSING: the glowing window from outside, the Postal Dove resting on the sill; the series line.
function sEnd(c, u) {
  nightSky(c, 0, 700, 0); stars(c, 0, 600, .8, u, 30);
  wash(c, rectW(-20, 420, W + 40, 1520), '#2E6670', .97, 121); wash(c, [[-40, 440], [540, 160], [1120, 440]], '#3A2A36', .97, 122);
  for (const [x, y] of [[100, 560], [880, 560], [100, 1300], [880, 1300]]) { c.fillStyle = rgba('#22304D', .8); c.fillRect(x, y, 100, 150); }
  const wx = 240, wy = 620, ww = 600, wh = 540; glowAt(c, 540, 890, 700, '255,160,80', .7);
  c.fillStyle = '#F6B66A'; c.fillRect(wx, wy, ww, wh);
  for (let i = 0; i < 42; i++) { const cx = wx + (i % 7) * ww / 7, cy = wy + Math.floor(i / 7) * wh / 6; c.fillStyle = 'rgba(255,255,255,.85)'; c.fillRect(cx + 4, cy + 4, ww / 7 - 8, wh / 6 - 8); c.fillStyle = mixc('#F2A46A', '#D9706A', hash(i * 4)); c.fillRect(cx + 9, cy + 9, ww / 7 - 18, wh / 6 - 18); }
  c.strokeStyle = '#E8DCC0'; c.lineWidth = 18; c.strokeRect(wx, wy, ww, wh); wash(c, rectW(wx - 40, wy + wh, ww + 80, 30), '#E8DCC0', .97, 123);
  dove(c, 700, wy + wh - 34, 46, 0, -1, null, true);
  wash(c, rectW(-20, 1700, W + 40, 240), '#3E4760', .97, 124);
  snow(c, u, 90, .8, 8);
  cap(c, ['A new love story,', 'every day.'], ss(seg(u, 1.2, 1.9)), 1420, 84);
}

const SCENES = [[0, 6, sHook, []], [6, 17, sBank, [5.65]], [17, 31, sRace, [6.05]], [31, 40, sCloud, []], [40, 56, sDove, [4.2, 9.6]], [56, 71, sPayback, [9.5]], [71, 81, sEnd, []]];
window.render = t => {
  t = Math.min(t, window.DUR - 1e-4); TXT = [];
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.drawImage(PAPER_IMG, 0, 0, W, H);
  const [t0, t1, fn, cuts] = SCENES.find(s => t >= s[0] && t < s[1]), u = t - t0;
  fn(ctx, u);
  ctx.globalAlpha = .22; ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(PAPER_IMG, 0, 0, W, H); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
  let m = 0; if (t1 < window.DUR) m = Math.max(m, ss(seg(t, t1 - .6, t1))); if (t0 > 0) m = Math.max(m, 1 - ss(seg(t, t0, t0 + .45)));
  for (const k of cuts) if (Math.abs(u - k) < .4) m = Math.max(m, 1 - ss(Math.abs(u - k) / .4));
  if (m > 0) { ctx.globalAlpha = m; ctx.drawImage(PAPER_IMG, 0, 0, W, H); ctx.globalAlpha = 1; }
};
window.TEXTS = t => { window.render(t); return TXT.slice(); };
(async () => {
  PAPER_IMG = new Image(); PAPER_IMG.src = 'paper.jpg'; await PAPER_IMG.decode();
  await document.fonts.load('800 90px "Baloo Da 2"', 'He has missed 41 sunsets');
  window.READY = true;
})();
