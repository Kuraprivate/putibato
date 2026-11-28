// キャラごとの必殺技シーン（約2.2秒）。scene(g, W, H, t, k, img)  k=0..1
(function () {
const S = Math.sin, Co = Math.cos, TAU = Math.PI * 2;
const cl = u => Math.max(0, Math.min(1, u)), seg = (p, a, b) => cl((p - a) / (b - a)), lerp = (a, b, u) => a + (b - a) * u;
const ease = k => 1 - (1 - k) * (1 - k), easeIn = k => k * k, back = k => 1 + 2.2 * Math.pow(k - 1, 3) + 1.2 * Math.pow(k - 1, 2);
const hs = i => { const x = S(i * 12.9898) * 43758.5453; return x - Math.floor(x); };
// ---- 道具 ----
function bg(g, W, H, ...cs) { const gr = g.createLinearGradient(0, 0, 0, H); cs.forEach((c, i) => gr.addColorStop(i / (cs.length - 1), c)); g.fillStyle = gr; g.fillRect(-30, -30, W + 60, H + 60); }
function im(g, src, x, y, h, o = {}) { if (!src) return; const s = h / src.height; g.save(); g.globalAlpha *= o.a == null ? 1 : o.a; g.translate(x, y); if (o.rot) g.rotate(o.rot); g.scale((o.flip ? -s : s) * (o.sx || 1), s * (o.sy || 1)); if (o.glow) { g.shadowColor = o.glow; g.shadowBlur = 30; } g.drawImage(o.tint || src, -src.width / 2, -src.height); g.restore(); }
function ghosts(g, src, x, y, h, dx, dy, n, o = {}) { for (let i = n; i >= 1; i--) im(g, src, x + dx * i, y + dy * i, h, { ...o, a: .22 * (1 - i / (n + 1)) }); im(g, src, x, y, h, o); }
function glowLine(g, pts, w, col, core) { g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; g.shadowColor = col; g.shadowBlur = w * 1.6; g.strokeStyle = col; g.lineWidth = w; g.beginPath(); pts.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.stroke(); g.shadowBlur = 0; g.strokeStyle = core || '#fff'; g.lineWidth = w * .35; g.stroke(); g.restore(); }
function crescent(g, cx, cy, r, a0, a1, w, col, al) { if (a1 <= a0) return; g.save(); g.globalAlpha *= al == null ? 1 : al; g.shadowColor = col; g.shadowBlur = 24; g.fillStyle = col; g.beginPath(); g.arc(cx, cy, r + w / 2, a0, a1); g.arc(cx + Co((a0 + a1) / 2) * w * .5, cy + S((a0 + a1) / 2) * w * .5, r - w / 2, a1, a0, true); g.closePath(); g.fill(); g.shadowBlur = 0; g.strokeStyle = '#fff'; g.lineWidth = w * .18; g.beginPath(); g.arc(cx, cy, r + w * .3, a0 + (a1 - a0) * .1, a1); g.stroke(); g.restore(); }
function bolt(g, x0, y0, x1, y1, col, sd, w) { const pts = [[x0, y0]]; for (let i = 1; i < 10; i++) { const u = i / 10; pts.push([lerp(x0, x1, u) + (hs(sd * 7 + i + Math.floor(performance.now() / 50)) - .5) * 36, lerp(y0, y1, u) + (hs(sd * 3 + i * 5) - .5) * 20]); } pts.push([x1, y1]); glowLine(g, pts, w || 4, col); }
function poly(g, n, r, sd, fill, stroke) { g.beginPath(); for (let i = 0; i < n; i++) { const a = i / n * TAU, rr = r * (.75 + hs(sd + i) * .35); i ? g.lineTo(Co(a) * rr, S(a) * rr) : g.moveTo(Co(a) * rr, S(a) * rr); } g.closePath(); g.fillStyle = fill; g.fill(); if (stroke) { g.strokeStyle = stroke; g.lineWidth = 2; g.stroke(); } }
const SH = {
  needle: (g, s, c) => { g.strokeStyle = c; g.lineWidth = s * .25; g.shadowColor = c; g.shadowBlur = 10; g.beginPath(); g.moveTo(-s * 2, 0); g.lineTo(s * 2, 0); g.stroke(); },
  coin: (g, s) => { g.fillStyle = '#ffd23f'; g.strokeStyle = '#8a5a00'; g.lineWidth = 2; g.beginPath(); g.ellipse(0, 0, s, s * .85, 0, 0, TAU); g.fill(); g.stroke(); g.fillStyle = '#fff6b0'; g.fillRect(-s * .2, -s * .45, s * .4, s * .9); g.strokeRect(-s * .2, -s * .45, s * .4, s * .9); },
  leaf: (g, s, c) => { g.fillStyle = c; g.beginPath(); g.moveTo(-s, 0); g.quadraticCurveTo(0, -s * .7, s, 0); g.quadraticCurveTo(0, s * .7, -s, 0); g.fill(); g.strokeStyle = 'rgba(0,60,0,.6)'; g.lineWidth = 1; g.beginPath(); g.moveTo(-s, 0); g.lineTo(s, 0); g.stroke(); },
  petal: (g, s, c) => { g.fillStyle = c; g.beginPath(); g.ellipse(0, 0, s, s * .5, 0, 0, TAU); g.fill(); },
  feather: (g, s, c) => { g.shadowColor = '#ff7a1a'; g.shadowBlur = 12; const gr = g.createLinearGradient(-s * 2, 0, s * 2, 0); gr.addColorStop(0, '#fff3a0'); gr.addColorStop(1, c); g.fillStyle = gr; g.beginPath(); g.moveTo(-s * 2, 0); g.quadraticCurveTo(0, -s * .9, s * 2, 0); g.quadraticCurveTo(0, s * .7, -s * 2, 0); g.fill(); },
  arrow: (g, s, c) => { g.strokeStyle = '#d8c09a'; g.lineWidth = s * .2; g.beginPath(); g.moveTo(-s * 2.4, 0); g.lineTo(s * 1.4, 0); g.stroke(); g.fillStyle = c; g.beginPath(); g.moveTo(s * 2, 0); g.lineTo(s * 1, -s * .5); g.lineTo(s * 1, s * .5); g.fill(); g.fillStyle = '#fff'; g.fillRect(-s * 2.6, -s * .45, s * .8, s * .9); },
  bubble: (g, s) => { g.strokeStyle = '#dff6ff'; g.lineWidth = 2; g.fillStyle = 'rgba(190,235,255,.2)'; g.beginPath(); g.arc(0, 0, s, 0, TAU); g.fill(); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.arc(-s * .35, -s * .35, s * .25, 0, TAU); g.fill(); },
  note: (g, s, c) => { g.fillStyle = c; g.font = `900 ${s * 3}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = c; g.shadowBlur = 10; g.fillText('♪', 0, 0); },
  bat: (g, s, c) => { g.fillStyle = c; g.beginPath(); g.moveTo(0, -s * .2); g.quadraticCurveTo(-s * .6, -s * .9, -s * 1.6, -s * .4); g.quadraticCurveTo(-s * 1.1, -s * .1, -s * 1.2, s * .4); g.quadraticCurveTo(-s * .6, 0, 0, s * .4); g.quadraticCurveTo(s * .6, 0, s * 1.2, s * .4); g.quadraticCurveTo(s * 1.1, -s * .1, s * 1.6, -s * .4); g.quadraticCurveTo(s * .6, -s * .9, 0, -s * .2); g.fill(); g.fillStyle = '#ff4b8a'; g.fillRect(-s * .25, -s * .1, s * .15, s * .15); g.fillRect(s * .1, -s * .1, s * .15, s * .15); },
  shard: (g, s, c) => { g.shadowColor = c; g.shadowBlur = 10; g.fillStyle = c; g.beginPath(); g.moveTo(s * 1.6, 0); g.lineTo(0, -s * .45); g.lineTo(-s * 1.2, 0); g.lineTo(0, s * .45); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(s * 1.3, 0); g.lineTo(0, -s * .15); g.lineTo(-s * .4, 0); g.fill(); },
  flake: (g, s, c) => { g.strokeStyle = c; g.lineWidth = s * .14; g.shadowColor = c; g.shadowBlur = 10; for (let i = 0; i < 3; i++) { g.rotate(Math.PI / 3); g.beginPath(); g.moveTo(-s, 0); g.lineTo(s, 0); g.moveTo(s * .55, 0); g.lineTo(s * .8, -s * .25); g.moveTo(s * .55, 0); g.lineTo(s * .8, s * .25); g.moveTo(-s * .55, 0); g.lineTo(-s * .8, -s * .25); g.moveTo(-s * .55, 0); g.lineTo(-s * .8, s * .25); g.stroke(); } },
  rock: (g, s, c) => { g.beginPath(); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, rr = s * (.75 + hs(i * 7) * .35); i ? g.lineTo(Co(a) * rr, S(a) * rr) : g.moveTo(Co(a) * rr, S(a) * rr); } g.closePath(); g.fillStyle = '#7a6a58'; g.fill(); g.strokeStyle = '#2a2018'; g.lineWidth = 2; g.stroke(); g.fillStyle = 'rgba(255,255,255,.2)'; g.beginPath(); g.ellipse(-s * .25, -s * .3, s * .35, s * .18, -.4, 0, TAU); g.fill(); },
  spore: (g, s, c) => { g.fillStyle = c; g.shadowColor = c; g.shadowBlur = 10; g.beginPath(); g.arc(0, 0, s * .5, 0, TAU); g.fill(); },
  soul: (g, s, c) => { g.shadowColor = c; g.shadowBlur = 16; g.fillStyle = c; g.beginPath(); g.moveTo(-s * 2.4, 0); g.quadraticCurveTo(-s, -s, s, -s * .9); g.arc(s, 0, s * .9, -Math.PI / 2, Math.PI / 2); g.quadraticCurveTo(-s, s, -s * 2.4, 0); g.fill(); g.fillStyle = '#05101a'; g.beginPath(); g.arc(s * 1.1, -s * .2, s * .18, 0, TAU); g.arc(s * 1.5, -s * .2, s * .18, 0, TAU); g.fill(); },
};
function item(g, shape, x, y, s, c, rot) { const f = SH[shape]; if (!f) return; g.save(); g.translate(x, y); g.rotate(rot || 0); f(g, s, c); g.restore(); }
// 斜めに降り注ぐ
function rainOf(g, W, H, k, n, shape, c, s, ang, spd) { for (let i = 0; i < n; i++) { const st = hs(i) * .6, u = (k - st) / .4; if (u < 0 || u > 1.2) continue; const x0 = hs(i + 50) * W * 1.3 - W * .15, d = u * H * (spd || 1.3); item(g, shape, x0 - Co(ang) * d * .4 + Co(ang) * d * .4 * 0, -40 + S(ang) * d, s * (.7 + hs(i + 9) * .6), c, ang); } }
function rainDir(g, W, H, k, n, shape, c, s, ang) { const dx = Co(ang), dy = S(ang); for (let i = 0; i < n; i++) { const st = hs(i) * .55, u = (k - st) / .45; if (u < 0 || u > 1.3) continue; const L = (W + H) * 1.1; const ox = hs(i + 40) * (W + H) - H * dx / Math.max(.3, dy); item(g, shape, ox + dx * (u * L - L * .3), -60 + dy * (u * L), s * (.7 + hs(i + 9) * .6), c, ang); } }
function swirlOf(g, cx, cy, k, n, shape, c, s, R, spd) { for (let i = 0; i < n; i++) { const a = hs(i) * TAU + k * (spd || 8) * (.6 + hs(i + 3) * .6), r = R * (.3 + hs(i + 7) * .8) * (1 - k * .25); item(g, shape, cx + Co(a) * r, cy + S(a) * r * .55, s * (.7 + hs(i + 2) * .6), c, a + 1.57); } }
function burstOf(g, cx, cy, k, n, shape, c, s, R) { for (let i = 0; i < n; i++) { const a = hs(i) * TAU, r = R * ease(k) * (.4 + hs(i + 5) * .8); g.save(); g.globalAlpha *= 1 - k * .7; item(g, shape, cx + Co(a) * r, cy + S(a) * r, s * (.6 + hs(i + 1) * .7), c, a); g.restore(); } }
function teeth(g, W, cy, gap, n, col) { for (const sg of [-1, 1]) { const y = cy + sg * gap; g.fillStyle = sg < 0 ? '#6a1414' : '#5a1010'; g.fillRect(-20, sg < 0 ? y - 400 : y, W + 40, 400); g.fillStyle = col || '#fff8e8'; g.strokeStyle = '#3a1010'; g.lineWidth = 3; for (let i = 0; i < n; i++) { const x = i * W / (n - 1); g.beginPath(); g.moveTo(x - W / n * .6, y); g.lineTo(x, y - sg * 70); g.lineTo(x + W / n * .6, y); g.closePath(); g.fill(); g.stroke(); } } }
function spikesUp(g, W, base, k, n, fill, edge, hMax) { for (let i = 0; i < n; i++) { const x = (i + .5) / n * W + (hs(i) - .5) * 30, u = ease(seg(k, hs(i + 3) * .4, hs(i + 3) * .4 + .3)), h = hMax * (.6 + hs(i + 8) * .6) * u, w = W / n * .8; g.save(); g.shadowColor = edge; g.shadowBlur = 14; const gr = g.createLinearGradient(0, base - h, 0, base); gr.addColorStop(0, '#fff'); gr.addColorStop(.25, edge); gr.addColorStop(1, fill); g.fillStyle = gr; g.beginPath(); g.moveTo(x - w / 2, base); g.lineTo(x + (hs(i) - .5) * 20, base - h); g.lineTo(x + w / 2, base); g.closePath(); g.fill(); g.restore(); } }
function moon(g, x, y, r, c, a) { g.save(); g.globalAlpha *= a == null ? 1 : a; g.shadowColor = c; g.shadowBlur = 60; g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.shadowBlur = 0; g.globalAlpha *= .25; g.fillStyle = '#000'; for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(x + (hs(i) - .5) * r * 1.2, y + (hs(i + 4) - .5) * r * 1.2, r * (.08 + hs(i + 9) * .12), 0, TAU); g.fill(); } g.restore(); }
function runes(g, x, y, r, rot, c, sy) { g.save(); g.translate(x, y); g.scale(1, sy || .35); g.rotate(rot); g.shadowColor = c; g.shadowBlur = 18; g.strokeStyle = c; g.lineWidth = 3; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.stroke(); g.beginPath(); g.arc(0, 0, r * .82, 0, TAU); g.stroke(); g.beginPath(); for (let i = 0; i <= 5; i++) { const a = i * 2 * TAU / 5 - 1.57; g.lineTo(Co(a) * r * .82, S(a) * r * .82); } g.stroke(); g.fillStyle = c; g.font = `900 ${r * .12}px serif`; g.textAlign = 'center'; for (let i = 0; i < 16; i++) { g.save(); g.rotate(i / 16 * TAU); g.fillText('ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊ'[i], 0, -r * .88); g.restore(); } g.restore(); }
function clock(g, x, y, r, a, c) { g.save(); g.translate(x, y); g.shadowColor = '#ffb300'; g.shadowBlur = 20; g.fillStyle = 'rgba(255,240,200,.92)'; g.strokeStyle = '#a8761a'; g.lineWidth = r * .08; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fill(); g.stroke(); g.shadowBlur = 0; g.fillStyle = '#3a2410'; g.font = `900 ${r * .16}px serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; for (let i = 1; i <= 12; i++) { const an = i / 12 * TAU - 1.57; g.fillText(['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'][i - 1], Co(an) * r * .78, S(an) * r * .78); } g.strokeStyle = '#2a1808'; g.lineCap = 'round'; g.lineWidth = r * .05; g.beginPath(); g.moveTo(0, 0); g.lineTo(Co(a / 12 - 1.57) * r * .45, S(a / 12 - 1.57) * r * .45); g.stroke(); g.lineWidth = r * .03; g.beginPath(); g.moveTo(0, 0); g.lineTo(Co(a - 1.57) * r * .7, S(a - 1.57) * r * .7); g.stroke(); g.fillStyle = '#a8761a'; g.beginPath(); g.arc(0, 0, r * .06, 0, TAU); g.fill(); g.restore(); }
function gear(g, x, y, r, rot, c) { g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = c; g.strokeStyle = '#2a1808'; g.lineWidth = 2; g.beginPath(); for (let i = 0; i < 24; i++) { const a = i / 24 * TAU, rr = i % 2 ? r : r * .82; i ? g.lineTo(Co(a) * rr, S(a) * rr) : g.moveTo(Co(a) * rr, S(a) * rr); } g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#2a1808'; g.beginPath(); g.arc(0, 0, r * .3, 0, TAU); g.fill(); g.restore(); }
function beam(g, x0, y0, x1, y1, w, c, k) { const wob = 1 + S(performance.now() / 30) * .08; g.save(); g.lineCap = 'round'; g.shadowColor = c; g.shadowBlur = 40; g.strokeStyle = c; g.globalAlpha *= .6; g.lineWidth = w * 1.6 * wob; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.globalAlpha /= .6; g.lineWidth = w * wob; g.stroke(); g.shadowBlur = 0; g.strokeStyle = '#fff'; g.lineWidth = w * .4 * wob; g.stroke(); g.restore(); }
function geyser(g, x, base, h, w) { g.save(); g.shadowColor = '#ff7a1a'; g.shadowBlur = 30; const gr = g.createLinearGradient(0, base - h, 0, base); gr.addColorStop(0, '#fff3b0'); gr.addColorStop(.3, '#ff9a1a'); gr.addColorStop(1, '#8a1000'); g.fillStyle = gr; g.beginPath(); g.moveTo(x - w / 2, base); g.quadraticCurveTo(x - w * .35, base - h * .6, x - w * .2 + S(performance.now() / 60) * 4, base - h); g.quadraticCurveTo(x, base - h - 20, x + w * .2, base - h); g.quadraticCurveTo(x + w * .35, base - h * .6, x + w / 2, base); g.fill(); g.restore(); }
function vine(g, x0, y0, len, a, k, c, sd) { const pts = []; for (let i = 0; i <= 20 * k; i++) { const u = i / 20; pts.push([x0 + Co(a) * len * u + S(u * 7 + sd) * 30 * u, y0 + S(a) * len * u + Co(u * 6 + sd) * 14 * u]); } if (pts.length > 1) { g.save(); g.lineCap = 'round'; g.strokeStyle = '#1a3a10'; g.lineWidth = 16; g.beginPath(); pts.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.stroke(); g.strokeStyle = c; g.lineWidth = 11; g.stroke(); g.strokeStyle = 'rgba(255,255,255,.3)'; g.lineWidth = 3; g.stroke(); g.restore(); pts.forEach((q, i) => { if (i % 4 === 2) item(g, 'leaf', q[0], q[1], 12, '#7fd84a', i + sd); }); } }
function cracks(g, cx, cy, k, c) { g.save(); g.strokeStyle = c; g.shadowColor = c; g.shadowBlur = 12; g.lineWidth = 4; for (let i = 0; i < 9; i++) { let x = cx, y = cy; const a = hs(i) * TAU; g.beginPath(); g.moveTo(x, y); for (let j = 0; j < 6 * k; j++) { x += Co(a + (hs(i * 9 + j) - .5)) * 34; y += S(a + (hs(i * 9 + j) - .5)) * 20; g.lineTo(x, y); } g.stroke(); } g.restore(); }
function reticle(g, x, y, r, c, rot) { g.save(); g.translate(x, y); g.rotate(rot); g.strokeStyle = c; g.shadowColor = c; g.shadowBlur = 12; g.lineWidth = 3; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.stroke(); g.beginPath(); g.arc(0, 0, r * .55, 0, TAU); g.stroke(); for (let i = 0; i < 4; i++) { g.rotate(Math.PI / 2); g.beginPath(); g.moveTo(r * .7, 0); g.lineTo(r * 1.3, 0); g.stroke(); } g.restore(); }

const SC = {};
// 1 スティンガー：ジグザグに飛び回り、雷の針を降らせる
SC[1] = { sfx: 'ビビビッ!!', f(g, W, H, t, k, img) { bg(g, W, H, '#1a1400', '#3a2a00'); g.save(); g.globalAlpha = .25; g.strokeStyle = '#ffd23f'; g.lineWidth = 2; for (let y = 0; y < 14; y++) for (let x = 0; x < 8; x++) { const cx = x * 60 + (y % 2) * 30, cy = y * 52; g.beginPath(); for (let i = 0; i < 6; i++) g.lineTo(cx + Co(i * 1.047) * 30, cy + S(i * 1.047) * 30); g.closePath(); g.stroke(); } g.restore();
  const z = seg(k, 0, .55), px = W * (1.1 - z * 1.2), py = H * (.45 + S(z * 18) * .15);
  if (k < .6) ghosts(g, img, px, py, H * .32, 40, -S(z * 18 + 1) * 20, 4, { flip: true });
  else { im(g, img, W * .7, H * .5, H * .36, { flip: true, glow: '#fff36b' }); rainDir(g, W, H, seg(k, .55, 1), 60, 'needle', '#fff36b', 12, 1.15); for (let i = 0; i < 4; i++) if (hs(i + Math.floor(t * 12)) > .5) bolt(g, W * hs(i + 3), 0, W * hs(i + 7), H, '#fff36b', i, 3); } } };
// 2 グランドルイド：大樹の根が地面から突き上げる
SC[2] = { sfx: 'ゴゴゴゴゴ…', f(g, W, H, t, k, img) { bg(g, W, H, '#0a1a08', '#2a4a1a'); for (let i = 0; i < 8; i++) vine(g, W * (i / 7), H + 20, H * .9, -1.57 + (i - 3.5) * .12, ease(seg(k, i * .05, i * .05 + .5)), '#6a4a2a', i);
  im(g, img, W * .5, H * lerp(1.4, .78, ease(seg(k, .1, .5))), H * .6, { glow: '#8be36b' }); swirlOf(g, W * .5, H * .45, k, 40, 'leaf', '#7fd84a', 12, W * .6, 5); } };
// 3 ルミナ：深海で電気の網を広げる
SC[3] = { sfx: 'バチバチッ!!', f(g, W, H, t, k, img) { bg(g, W, H, '#020818', '#0a2a5a'); g.save(); g.globalAlpha = .15; for (let i = 0; i < 6; i++) { g.fillStyle = '#8fdcff'; g.beginPath(); g.moveTo(W * (.1 + i * .16), 0); g.lineTo(W * (.05 + i * .16 + .1), H); g.lineTo(W * (.12 + i * .16 + .1), H); g.lineTo(W * (.16 + i * .16), 0); g.fill(); } g.restore();
  const cy = H * lerp(.9, .55, ease(seg(k, 0, .35))); im(g, img, W * .5, cy, H * .45, { glow: '#b67bff', sy: 1 + S(t * 6) * .05 });
  if (k > .3) for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; bolt(g, W * .5, cy - H * .3, W * .5 + Co(a) * W, cy - H * .3 + S(a) * H, i % 2 ? '#c9a7ff' : '#8fdcff', i, 3); }
  burstOf(g, W * .5, H * .4, seg(k, .3, 1), 30, 'bubble', '', 8, W * .7); } };
// 4 クロノス：巨大な時計で時を止める
SC[4] = { sfx: 'カチッ…', f(g, W, H, t, k, img) { bg(g, W, H, '#2a1a0a', '#5a3a1a'); for (let i = 0; i < 4; i++) gear(g, i % 2 ? W * 1.02 : -W * .02, H * (.15 + i * .25), 60 + i * 8, t * (i % 2 ? 1 : -1) * (k < .7 ? 2 : 0), '#a8761a');
  const spin = k < .65 ? t * 30 : 30 * 1.43; g.save(); g.globalAlpha = ease(seg(k, 0, .2)); clock(g, W * .5, H * .42, W * .42 * (.8 + .2 * ease(seg(k, 0, .3))), spin, '#c9962e'); g.restore();
  if (k > .65) { g.save(); g.globalAlpha = .45 * seg(k, .65, .75); g.fillStyle = '#3a2a1a'; g.fillRect(0, 0, W, H); g.restore(); }
  im(g, img, W * .5, H * .98, H * .42); } };
// 5 リヴァイアス：うねって泳ぎ、口から激流を放つ
SC[5] = { sfx: 'ザバァァン!!', f(g, W, H, t, k, img) { bg(g, W, H, '#0a3a7a', '#021028'); for (let i = 0; i < 5; i++) { g.save(); g.globalAlpha = .3; g.fillStyle = '#3fa9ff'; g.beginPath(); g.moveTo(0, H * (.8 + i * .05)); for (let x = 0; x <= W; x += 20) g.lineTo(x, H * (.8 + i * .05) + S(x * .03 + t * 4 + i) * 10); g.lineTo(W, H); g.lineTo(0, H); g.fill(); g.restore(); }
  const z = ease(seg(k, 0, .45)), x = lerp(W * 1.3, W * .62, z), y = H * (.6 + S(t * 3) * .03);
  im(g, img, x, y, H * .55, { rot: S(t * 2) * .05 });
  if (k > .45) { const u = seg(k, .45, .6); beam(g, x - H * .1, y - H * .42, lerp(x - H * .1, -40, u), lerp(y - H * .42, H * .5, u), 46, '#4aa8ff'); burstOf(g, 0, H * .5, seg(k, .55, 1), 40, 'bubble', '', 10, W * .6); } } };
// 6 ネクロシェイド：影の手が無数に伸びる
SC[6] = { sfx: 'ズズズ…', f(g, W, H, t, k, img) { bg(g, W, H, '#05000c', '#1a0a30');
  im(g, img, W * .5, H * .8, H * lerp(.4, .7, ease(seg(k, 0, .6))), { glow: '#9b5cff', a: .95 });
  for (let i = 0; i < 12; i++) { const x = (i + .5) / 12 * W, u = ease(seg(k, .2 + hs(i) * .3, .55 + hs(i) * .3)), h = H * (.3 + hs(i + 2) * .35) * u; g.save(); g.translate(x, H + 10); g.rotate((hs(i + 5) - .5) * .5); g.fillStyle = '#0a0414'; g.shadowColor = '#9b5cff'; g.shadowBlur = 16; g.beginPath(); g.moveTo(-14, 0); g.quadraticCurveTo(-18, -h * .5, -8, -h); for (let f = 0; f < 4; f++) { g.lineTo(-10 + f * 7, -h - 26); g.lineTo(-6 + f * 7, -h); } g.quadraticCurveTo(18, -h * .5, 14, 0); g.fill(); g.restore(); } } };
// 7 フロストファング：氷柱が突き上がり、巨大な牙でかみ砕く
SC[7] = { sfx: 'ガブゥッ!!', f(g, W, H, t, k, img) { bg(g, W, H, '#a8e0ff', '#2a6ad0'); spikesUp(g, W, H + 10, seg(k, 0, .5), 12, '#2a7fe8', '#bfefff', H * .5);
  const z = seg(k, .15, .55); if (k < .6) ghosts(g, img, lerp(W * 1.3, W * .45, ease(z)), H * .75 - S(z * Math.PI) * H * .2, H * .38, 50, 0, 3, { flip: true });
  if (k > .55) { const cz = ease(seg(k, .55, .7)), gap = lerp(H * .5, 0, cz); g.save(); for (const sg of [-1, 1]) { const y = H * .45 + sg * gap; for (let i = 0; i < 7; i++) { const x = (i + .5) / 7 * W; g.fillStyle = '#f4fbff'; g.strokeStyle = '#4a8ad8'; g.lineWidth = 3; g.shadowColor = '#8fdcff'; g.shadowBlur = 12; g.beginPath(); g.moveTo(x - 26, y - sg * 120); g.lineTo(x, y); g.lineTo(x + 26, y - sg * 120); g.closePath(); g.fill(); g.stroke(); } } g.restore(); if (cz >= 1) burstOf(g, W / 2, H * .45, seg(k, .7, 1), 40, 'shard', '#dff6ff', 12, W * .7); } } };
// 8 シルフィ：大きな花が咲き、葉が舞う
SC[8] = { sfx: 'ふわぁ…', f(g, W, H, t, k, img) { bg(g, W, H, '#f0ffe0', '#7fd84a'); const u = ease(seg(k, 0, .5));
  g.save(); g.translate(W / 2, H * .45); g.rotate(t * .4); for (let l = 0; l < 2; l++) for (let i = 0; i < 8; i++) { g.save(); g.rotate(i / 8 * TAU + l * .4); g.fillStyle = l ? '#ffffff' : '#ffc8e8'; g.strokeStyle = '#e88ab8'; g.lineWidth = 2; g.beginPath(); g.ellipse(0, -W * .22 * u * (1 - l * .3), W * .08 * u, W * .2 * u * (1 - l * .3), 0, 0, TAU); g.fill(); g.stroke(); g.restore(); } g.fillStyle = '#ffd84a'; g.beginPath(); g.arc(0, 0, W * .07 * u, 0, TAU); g.fill(); g.restore();
  im(g, img, W * .5, H * .7 + S(t * 3) * 8, H * .45, { glow: '#d6ffc2' }); swirlOf(g, W / 2, H * .45, k, 36, 'petal', '#ffc8e8', 9, W * .7, 4); swirlOf(g, W / 2, H * .5, k, 24, 'leaf', '#7fd84a', 12, W * .6, -5); } };
// 9 ペンギュラス：氷の上をすべり、王の杖から光の柱
SC[9] = { sfx: 'ズザザーッ!!', f(g, W, H, t, k, img) { bg(g, W, H, '#bfe9ff', '#ffffff'); g.fillStyle = '#e8f6ff'; g.fillRect(0, H * .72, W, H); g.strokeStyle = '#9fd0f0'; g.lineWidth = 2; for (let i = 0; i < 10; i++) { g.beginPath(); g.moveTo(0, H * (.74 + i * .03)); g.lineTo(W, H * (.73 + i * .03)); g.stroke(); }
  if (k < .55) { const z = seg(k, 0, .55); ghosts(g, img, lerp(W * 1.4, W * -.2, z), H * .86, H * .3, 40, 0, 4, { flip: true, rot: -1.3 }); burstOf(g, lerp(W * 1.4, W * -.2, z) + 40, H * .86, z, 20, 'flake', '#fff', 8, 60); }
  else { const u = seg(k, .55, 1); im(g, img, W * .55, H * .84, H * .42, { flip: true }); for (let i = 0; i < 5; i++) { const x = W * (.1 + i * .2), a = ease(seg(u, i * .08, i * .08 + .3)); g.save(); g.globalAlpha = a * (1 - seg(u, .8, 1)); g.shadowColor = '#ffd23f'; g.shadowBlur = 30; const gr = g.createLinearGradient(x - 30, 0, x + 30, 0); gr.addColorStop(0, 'rgba(255,210,60,0)'); gr.addColorStop(.5, '#fff6c0'); gr.addColorStop(1, 'rgba(255,210,60,0)'); g.fillStyle = gr; g.fillRect(x - 30, 0, 60, H * .78); g.restore(); } } } };
// 10 グリムリーパー：月下、大鎌で三日月を描く
SC[10] = { sfx: 'ザンッ!!', f(g, W, H, t, k, img) { bg(g, W, H, '#140820', '#3a1a5a'); moon(g, W * .7, H * .2, W * .22, '#e8dcff', .9);
  im(g, img, W * .42, H * .95, H * .62, { flip: true });
  for (let i = 0; i < 3; i++) { const u = seg(k, .25 + i * .18, .45 + i * .18); if (u <= 0) continue; const a0 = -2.6 + i * .5; crescent(g, W * .5, H * (.45 + i * .06), W * (.55 - i * .06), a0, a0 + 2.6 * ease(u), 26, '#b67bff', 1 - seg(k, .85, 1)); } } };
// 11 ロックバド：巨岩が降り注ぎ、大地がひび割れる
SC[11] = { sfx: 'ドゴゴゴッ!!', f(g, W, H, t, k, img) { bg(g, W, H, '#5a4a3a', '#2a2018'); g.fillStyle = '#3a3026'; g.fillRect(0, H * .78, W, H); cracks(g, W * .5, H * .82, seg(k, .4, .8), '#c8a870');
  im(g, img, W * .5, H * .86, H * .5); for (let i = 0; i < 9; i++) { const u = seg(k, hs(i) * .5, hs(i) * .5 + .35); if (u <= 0) continue; const x = W * (.1 + hs(i + 3) * .8), y = lerp(-100, H * (.7 + hs(i + 1) * .1), easeIn(Math.min(1, u))); g.save(); g.translate(x, y); g.rotate(u * 4 + i); poly(g, 8, 30 + hs(i + 4) * 30, i, '#7a6a58', '#2a2018'); g.restore(); } } };
// 12 ソウルランタン：さまよう魂がランタンに吸い込まれる
SC[12] = { sfx: 'ヒュォォォ…', f(g, W, H, t, k, img) { bg(g, W, H, '#020814', '#0a2a4a'); const cx = W * .55, cy = H * .5;
  for (let i = 0; i < 18; i++) { const a = hs(i) * TAU + k * 6, r = W * .7 * (1 - ease(seg(k, hs(i) * .3, .8))); if (r <= 2) continue; item(g, 'soul', cx + Co(a) * r, cy + S(a) * r * .6, 9, '#8fe8ff', a + 1.57); }
  im(g, img, W * .5, H * .95, H * .6, { glow: '#6be3ff' }); if (k > .75) { g.save(); g.shadowColor = '#6be3ff'; g.shadowBlur = 60; g.fillStyle = 'rgba(160,240,255,.5)'; g.beginPath(); g.arc(cx, cy, W * .2 * ease(seg(k, .75, 1)), 0, TAU); g.fill(); g.restore(); } } };
// 13 マネキ丸：小判の大雨
SC[13] = { sfx: 'チャリンチャリーン!!', f(g, W, H, t, k, img) { bg(g, W, H, '#c81e1e', '#7a0a0a'); g.save(); g.globalAlpha = .2; g.strokeStyle = '#ffd23f'; g.lineWidth = 3; for (let y = 0; y < 12; y++) for (let x = 0; x < 6; x++) { g.beginPath(); g.arc(x * 80 + (y % 2) * 40, y * 50 + 40, 38, Math.PI, TAU); g.stroke(); } g.restore();
  im(g, img, W * .5, H * .9, H * .5, { rot: S(t * 6) * .06 }); rainOf(g, W, H, k, 70, 'coin', '', 14, 1.57, 1.4); } };
// 14 ミミクロス：画面ごとかみつく巨大な口
SC[14] = { sfx: 'ガブゥゥッ!!', f(g, W, H, t, k, img) { bg(g, W, H, '#2a1a08', '#6a4a10'); burstOf(g, W / 2, H * .7, seg(k, 0, .4), 24, 'coin', '', 12, W * .5);
  if (k < .45) im(g, img, W * .5, H * lerp(.95, .75, ease(seg(k, 0, .3))), H * lerp(.35, .7, ease(seg(k, .1, .45))));
  else { const u = seg(k, .45, .6), open = k < .6 ? 1 - u : 0; teeth(g, W, H * .5, H * .5 * (1 - ease(seg(k, .45, .6))) * 1 + 2, 9); if (k > .6) { g.save(); g.fillStyle = '#c050f0'; g.globalAlpha = .9; g.beginPath(); g.ellipse(W * .5, H * .5, W * .3, 16, 0, 0, TAU); g.fill(); g.restore(); } } } };
// 15 ケイローン：天に放った矢が流星になる
SC[15] = { sfx: 'シュババババッ!!', f(g, W, H, t, k, img) { bg(g, W, H, '#ff9a5a', '#3a2a6a'); im(g, img, W * .55, H * .95, H * .55, { flip: true, rot: k < .35 ? -.25 : 0 });
  if (k < .35) { const u = seg(k, .15, .35); if (u > 0) glowLine(g, [[W * .4, H * .55], [W * .4 - u * W * .3, H * .55 - u * H * .6]], 5, '#b6ff8a'); }
  else rainDir(g, W, H, seg(k, .35, 1), 80, 'arrow', '#7bd36b', 10, 2.2); } };
// 16 セイレーン：歌声で渦潮を起こす
SC[16] = { sfx: '♪〜♪〜', f(g, W, H, t, k, img) { bg(g, W, H, '#0a4a7a', '#02142a'); g.save(); g.globalAlpha = .18; for (let i = 0; i < 7; i++) { g.fillStyle = '#bff6ff'; g.beginPath(); g.moveTo(W * (i * .15), 0); g.lineTo(W * (i * .15 + .05), 0); g.lineTo(W * (i * .15 + .2), H); g.lineTo(W * (i * .15 + .1), H); g.fill(); } g.restore();
  g.save(); g.translate(W / 2, H * .5); for (let i = 0; i < 6; i++) { g.rotate(t * 2 + i); g.strokeStyle = `rgba(150,230,255,${.6 - i * .08})`; g.lineWidth = 10 - i; g.beginPath(); g.arc(0, 0, W * (.1 + i * .07) * ease(seg(k, 0, .6)), 0, 4); g.stroke(); } g.restore();
  im(g, img, W * .5, H * .8 + S(t * 2) * 6, H * .55); swirlOf(g, W / 2, H * .4, k, 18, 'note', '#ff9fd0', 9, W * .6, 5); burstOf(g, W / 2, H * .5, k, 30, 'bubble', '', 7, W * .8); } };
// 17 マッシュ：胞子の雲がふくらむ
SC[17] = { sfx: 'ポフポフッ', f(g, W, H, t, k, img) { bg(g, W, H, '#2a3a1a', '#4a2a5a'); const sq = 1 + S(t * 14) * .1 * (k > .3 ? 1 : 0); im(g, img, W * .5, H * .85, H * .45, { sx: sq, sy: 2 - sq });
  for (let i = 0; i < 16; i++) { const u = ease(seg(k, .2 + hs(i) * .4, .7 + hs(i) * .3)); if (u <= 0) continue; const a = hs(i + 3) * TAU, r = W * .45 * u; g.save(); g.globalAlpha = .6 * (1 - u * .5); g.fillStyle = i % 2 ? '#b78bd6' : '#a6d36b'; g.beginPath(); g.arc(W / 2 + Co(a) * r, H * .5 + S(a) * r * .7, 40 + 50 * u, 0, TAU); g.fill(); g.restore(); }
  burstOf(g, W / 2, H * .55, k, 50, 'spore', '#f0e0a0', 8, W * .7); } };
// 18 ピコ：ロックオンして衛星レーザー
SC[18] = { sfx: 'ターゲット、ロック', f(g, W, H, t, k, img) { bg(g, W, H, '#020c14', '#06283a'); g.save(); g.strokeStyle = 'rgba(80,220,255,.25)'; g.lineWidth = 1; for (let x = 0; x < W; x += 24) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); } for (let y = 0; y < H; y += 24) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); } g.restore();
  im(g, img, W * .75, H * .5 + S(t * 3) * 6, H * .3);
  const tx = W * .35, ty = H * .62; reticle(g, tx, ty, lerp(W * .5, 50, ease(seg(k, 0, .45))), k < .45 ? '#4cf' : '#ff5a6a', t * 2);
  if (k > .5) { const u = seg(k, .5, .6); beam(g, tx, -20, tx, lerp(-20, ty, u), 70, '#4cf'); if (u >= 1) burstOf(g, tx, ty, seg(k, .6, 1), 30, 'spore', '#8ff', 10, W * .5); } } };
// 19 リリス：紫の月とこうもりの群れ
SC[19] = { sfx: 'うふふ…', f(g, W, H, t, k, img) { bg(g, W, H, '#0a0414', '#3a0a3a'); moon(g, W * .5, H * .32, W * .32, '#d8a0ff', .9);
  im(g, img, W * .5, H * .95, H * .62, { glow: '#ff6bd6' });
  for (let i = 0; i < 40; i++) { const u = (k * 1.4 + hs(i)) % 1, x = lerp(-60, W + 60, u), y = H * (.1 + hs(i + 3) * .6) + S(u * 12 + i) * 20; item(g, 'bat', x, y, 10 + hs(i + 2) * 10, '#1a0a20', 0); }
  if (k > .6) { for (const a of [-.5, .5]) { const u = seg(k, .6, .8); glowLine(g, [[W * .1, H * (.5 - a * .4)], [W * .1 + u * W * .8, H * (.5 - a * .4) + u * a * H * .8]], 10, '#ff6bd6'); } } } };
// 20 ガルムンド：飛び上がって大地をたたき割る
SC[20] = { sfx: 'ドッゴォォン!!', f(g, W, H, t, k, img) { bg(g, W, H, '#8a6a4a', '#3a2a1a'); g.fillStyle = '#4a3a2a'; g.fillRect(0, H * .8, W, H);
  const y = k < .45 ? lerp(H * .85, H * .25, ease(seg(k, 0, .4))) : lerp(H * .25, H * .88, easeIn(seg(k, .45, .55)));
  im(g, img, W * .5, y, H * (k < .45 ? .45 : .55), { rot: k < .45 ? -.2 : 0 });
  if (k > .55) { const u = seg(k, .55, 1); cracks(g, W * .5, H * .85, u, '#ffcf8a'); for (let i = 0; i < 14; i++) { const a = -Math.PI * (.1 + hs(i) * .8), r = W * .8 * ease(u); g.save(); g.translate(W / 2 + Co(a) * r, H * .85 + S(a) * r * 1.1 + 400 * u * u); g.rotate(u * 6 + i); poly(g, 7, 12 + hs(i + 1) * 22, i, '#7a6450', '#2a2018'); g.restore(); } g.save(); g.strokeStyle = '#ffe0b0'; g.lineWidth = 8 * (1 - u); g.globalAlpha = 1 - u; g.beginPath(); g.ellipse(W / 2, H * .86, W * u, W * u * .15, 0, 0, TAU); g.stroke(); g.restore(); } } };
// 21 アズールノワール：雷雲の中から咆哮のブレス
SC[21] = { sfx: 'グオォォォッ!!', f(g, W, H, t, k, img) { bg(g, W, H, '#0a1028', '#1a2a5a'); for (let i = 0; i < 8; i++) { g.save(); g.globalAlpha = .5; g.fillStyle = '#1a2440'; g.beginPath(); g.arc(W * hs(i), H * (.05 + hs(i + 2) * .2), 60 + hs(i + 3) * 60, 0, TAU); g.fill(); g.restore(); }
  for (let i = 0; i < 3; i++) if (hs(i + Math.floor(t * 8)) > .6) bolt(g, W * hs(i + 5), 0, W * hs(i + 9), H * .7, '#bfe9ff', i, 4);
  const z = ease(seg(k, 0, .4)); im(g, img, lerp(W * 1.2, W * .7, z), H * .92, H * .62, { rot: k > .4 && k < .9 ? -.1 : 0 });
  if (k > .45) { const u = seg(k, .45, .6), hx = W * .78, hy = H * .38; g.save(); g.globalAlpha = 1 - seg(k, .9, 1); for (let i = 0; i < 3; i++) beam(g, hx, hy, lerp(hx, -60, u), lerp(hy, H * (.5 + i * .12), u), 60 - i * 15, i ? '#8fdcff' : '#3f8cff'); g.restore(); } } };
// 22 カイ：踏み込んで炎の十字斬り
SC[22] = { sfx: 'ザシュッ!!', f(g, W, H, t, k, img) { bg(g, W, H, '#2a0404', '#5a0a0a'); for (let i = 0; i < 30; i++) { const u = (t * .4 + hs(i)) % 1; g.fillStyle = '#ff9a3a'; g.globalAlpha = 1 - u; g.beginPath(); g.arc(W * hs(i + 3), H * (1 - u), 2 + hs(i) * 3, 0, TAU); g.fill(); } g.globalAlpha = 1;
  if (k < .35) ghosts(g, img, lerp(W * 1.3, W * .5, ease(seg(k, 0, .3))), H * .92, H * .6, 50, 0, 4, { flip: true });
  else { im(g, img, W * .5, H * .92, H * .6, { flip: true, rot: k < .55 ? .1 : -.05 });
    const u1 = seg(k, .35, .5), u2 = seg(k, .5, .65);
    glowLine(g, [[W * .05, H * .15], [lerp(W * .05, W * .95, ease(u1)), lerp(H * .15, H * .75, ease(u1))]], 18, '#ff4b2a');
    if (u2 > 0) glowLine(g, [[W * .95, H * .15], [lerp(W * .95, W * .05, ease(u2)), lerp(H * .15, H * .75, ease(u2))]], 18, '#ff4b2a');
    if (k > .65) burstOf(g, W / 2, H * .45, seg(k, .65, 1), 40, 'feather', '#ff5a1a', 8, W * .6); } } };
// 23 リッチロード：魔法陣から冥獄の隕石
SC[23] = { sfx: 'ひれ伏せ…!!', f(g, W, H, t, k, img) { bg(g, W, H, '#0a0414', '#2a0a4a'); runes(g, W / 2, H * .9, W * .45, t * .8, '#b67bff');
  im(g, img, W * .5, H * .92, H * .55, { glow: '#b67bff' });
  if (k > .35) { const u = seg(k, .35, .75), x = lerp(-W * .2, W * .45, easeIn(u)), y = lerp(-H * .2, H * .5, easeIn(u)); g.save(); for (let i = 0; i < 12; i++) { g.globalAlpha = .08 * (12 - i); g.fillStyle = '#7a2cff'; g.beginPath(); g.arc(x - i * 18, y - i * 18, 70 - i * 3, 0, TAU); g.fill(); } g.globalAlpha = 1; g.shadowColor = '#d06bff'; g.shadowBlur = 50; const rg = g.createRadialGradient(x, y, 0, x, y, 70); rg.addColorStop(0, '#fff'); rg.addColorStop(.4, '#c06bff'); rg.addColorStop(1, '#3a0a6a'); g.fillStyle = rg; g.beginPath(); g.arc(x, y, 70, 0, TAU); g.fill(); g.restore(); }
  if (k > .75) burstOf(g, W * .45, H * .5, seg(k, .75, 1), 40, 'spore', '#d8b8ff', 14, W * .8); } };
// 24 ヴォルカノン：溶岩が次々と噴き上がる
SC[24] = { sfx: 'グオオオオッ!!', f(g, W, H, t, k, img) { bg(g, W, H, '#1a0400', '#5a1400'); g.fillStyle = '#2a1008'; g.fillRect(0, H * .82, W, H);
  im(g, img, W * .5, H * .9, H * .55, { sy: 1 + S(t * 10) * .02 });
  for (let i = 0; i < 6; i++) { const u = seg(k, .2 + i * .08, .5 + i * .08); if (u <= 0) continue; const h = H * (.4 + hs(i) * .4) * ease(u) * (1 - seg(k, .9, 1)); geyser(g, W * (i % 2 ? .12 + i * .06 : .88 - i * .06), H * .86, h, 70); } burstOf(g, W / 2, H * .6, seg(k, .3, 1), 40, 'spore', '#ffb33a', 10, W * .7); } };
// 25 ぷるるん：特大ジャンプでぷるぷるプレス
SC[25] = { sfx: 'ぷるるんっ!!', f(g, W, H, t, k, img) { bg(g, W, H, '#dff6ff', '#7fd0ff'); burstOf(g, W / 2, H * .5, (t * .3) % 1, 20, 'bubble', '', 12, W * .7);
  const up = k < .5 ? S(seg(k, 0, .5) * Math.PI) : 0, land = seg(k, .5, .62), sq = k > .5 ? S(Math.min(1, land * 2) * Math.PI) * .35 * (1 - seg(k, .62, .9)) : 0;
  im(g, img, W * .5, H * .9 - up * H * .5, H * (k < .5 ? .4 + up * .25 : .62), { sx: 1 + sq, sy: 1 - sq });
  if (k > .55) { burstOf(g, W / 2, H * .88, seg(k, .55, 1), 40, 'bubble', '', 12, W * .8); g.save(); g.strokeStyle = '#fff'; g.lineWidth = 8 * (1 - land); g.beginPath(); g.ellipse(W / 2, H * .9, W * .6 * land, 30 * land, 0, 0, TAU); g.stroke(); g.restore(); } } };
// 26 ガルフ：紅い月の下、爪で引き裂く
SC[26] = { sfx: 'ガルルァッ!!', f(g, W, H, t, k, img) { bg(g, W, H, '#0a0000', '#2a0404'); moon(g, W * .5, H * .3, W * .36, '#ff2a2a', .95);
  im(g, img, W * .5, H * .95, H * lerp(.5, .66, ease(seg(k, 0, .3))), { rot: k > .3 ? S(t * 20) * .04 : 0 });
  for (let s = 0; s < 3; s++) { const u = seg(k, .3 + s * .17, .42 + s * .17); if (u <= 0) continue; const a = [.7, -.7, .2][s]; for (let j = 0; j < 3; j++) { const ox = (j - 1) * 30; glowLine(g, [[W * .15 + ox, H * (.2 + s * .1)], [W * .15 + ox + ease(u) * W * .7 * Co(a), H * (.2 + s * .1) + ease(u) * W * .7 * S(Math.abs(a) + .5)]], 9, '#ff2a2a'); } } } };
// 27 スノウ：巨大な雪の結晶とダイヤモンドダスト
SC[27] = { sfx: 'キラキラ…', f(g, W, H, t, k, img) { bg(g, W, H, '#f0fbff', '#9fd6ff'); g.save(); g.translate(W / 2, H * .42); g.rotate(t * .5); g.globalAlpha = .9; item(g, 'flake', 0, 0, W * .42 * ease(seg(k, 0, .5)), '#6ab8ff', 0); g.restore();
  im(g, img, W * .5, H * .85 + S(t * 3) * 6, H * .5, { glow: '#bfe9ff' }); swirlOf(g, W / 2, H * .45, k, 40, 'flake', '#ffffff', 8, W * .7, 3); if (k > .6) burstOf(g, W / 2, H * .45, seg(k, .6, 1), 40, 'shard', '#bfe9ff', 10, W * .8); } };
// 28 ノクターン：闇の中、一閃で画面ごと断ち切る
SC[28] = { sfx: '…斬', f(g, W, H, t, k, img) { bg(g, W, H, '#000', '#0a0414');
  const cut = k > .55; const off = cut ? ease(seg(k, .6, .85)) * 40 : 0;
  g.save(); if (cut) { g.beginPath(); g.moveTo(0, 0); g.lineTo(W, 0); g.lineTo(W, H * .38); g.lineTo(0, H * .58); g.closePath(); g.clip(); g.translate(-off, -off * .3); }
  im(g, img, W * .5, H * .95, H * .66, { flip: true, glow: k < .5 ? '#5a2aa8' : null }); g.restore();
  if (cut) { g.save(); g.beginPath(); g.moveTo(0, H * .58); g.lineTo(W, H * .38); g.lineTo(W, H); g.lineTo(0, H); g.closePath(); g.clip(); g.translate(off, off * .3); im(g, img, W * .5, H * .95, H * .66, { flip: true }); g.restore(); }
  if (k > .45) { const u = seg(k, .45, .55); glowLine(g, [[-20, H * .58 + 4], [lerp(-20, W + 20, ease(u)), lerp(H * .58, H * .38, ease(u))]], 8, '#b67bff'); } } };
// 29 フェニクス：炎の尾を引いて天へ舞い上がる
SC[29] = { sfx: 'ピィィィィッ!!', f(g, W, H, t, k, img) { bg(g, W, H, '#ff9a2a', '#5a0a00'); const y = lerp(H * 1.3, H * .55, ease(seg(k, 0, .5))) - seg(k, .7, 1) * H * .9;
  for (let i = 0; i < 24; i++) { g.save(); g.globalAlpha = .5 * (1 - i / 24); g.fillStyle = i % 2 ? '#ffcf3a' : '#ff5a1a'; g.beginPath(); g.arc(W * .5 + S(i * .8 + t * 6) * 20, y + i * 22, 50 - i * 1.5, 0, TAU); g.fill(); g.restore(); }
  im(g, img, W * .5, y + H * .25, H * .55, { glow: '#ffcf3a' }); burstOf(g, W / 2, y, k, 40, 'feather', '#ff5a1a', 10, W * .8); } };
// 30 アークセイバー：胸のコアを開いてホーリーバスター
SC[30] = { sfx: 'ホーリーバスター!!', f(g, W, H, t, k, img) { bg(g, W, H, '#dfeeff', '#4a7ad8'); g.save(); g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 2; for (let i = 0; i < 10; i++) { g.beginPath(); g.moveTo(0, H * i / 10); g.lineTo(W, H * i / 10 + 40); g.stroke(); } g.restore();
  im(g, img, W * .7, H * .95, H * .66, { flip: true }); const cx = W * .55, cy = H * .45;
  if (k < .5) { const u = seg(k, .05, .5); g.save(); g.shadowColor = '#ffe9a0'; g.shadowBlur = 40; g.fillStyle = '#fffbe0'; g.beginPath(); g.arc(cx, cy, 10 + u * 50, 0, TAU); g.fill(); g.restore(); for (let i = 0; i < 20; i++) { const a = hs(i) * TAU, r = (1 - ((u * 2 + hs(i + 2)) % 1)) * W * .5; g.fillStyle = '#fff6c0'; g.beginPath(); g.arc(cx + Co(a) * r, cy + S(a) * r, 3, 0, TAU); g.fill(); } }
  else { const u = seg(k, .5, .62); beam(g, cx, cy, lerp(cx, -80, u), cy + u * 20, 120 * (1 - seg(k, .9, 1)), '#ffd23f'); } } };


// ======== 敵に当たる場面（必殺技の攻撃部分） ========
// o: {n, type, col, col2, enemy:{img,red,white,flip}, dmg, hits}
const IMP = {
  1: ['rain', 'needle', '#fff36b'], 2: ['roots', null, '#8be36b'], 3: ['zap', null, '#c9a7ff'], 4: ['clock', null, '#ffb33a'], 5: ['beam', null, '#4aa8ff'],
  6: ['hands', null, '#9b5cff'], 7: ['fang', null, '#bfefff'], 8: ['storm', 'leaf', '#7fd84a'], 9: ['pillars', null, '#ffd23f'], 10: ['crescent', null, '#b67bff'],
  11: ['rain', 'rock', '#c8a870'], 12: ['souls', null, '#6be3ff'], 13: ['rain', 'coin', '#ffd23f'], 14: ['bite', null, '#e07bff'], 15: ['rain', 'arrow', '#7bd36b'],
  16: ['storm', 'note', '#8fdcff'], 17: ['spores', null, '#d6b8ff'], 18: ['beamDown', null, '#44ccff'], 19: ['xslash', 'bat', '#ff6bd6'], 20: ['smash', null, '#ffcf8a'],
  21: ['beam', null, '#5ab0ff'], 22: ['xslash', 'feather', '#ff4b2a'], 23: ['meteor', null, '#b67bff'], 24: ['lava', null, '#ff7a1a'], 25: ['slam', null, '#8fdcff'],
  26: ['claws', null, '#ff2a2a'], 27: ['storm', 'shard', '#bfe9ff'], 28: ['oneslash', null, '#b67bff'], 29: ['dive', 'feather', '#ff7a1a'], 30: ['beam', null, '#ffd23f'],
};
// 当たる瞬間（0..1の時刻）
const HITS = { rain: [.3, .42, .54, .66, .78], roots: [.35, .55, .75], zap: [.3, .45, .6, .75], clock: [.7], beam: [.35, .5, .65, .8], hands: [.4, .6, .78], fang: [.5], storm: [.3, .45, .6, .75], pillars: [.3, .45, .6, .75], crescent: [.3, .5, .7], souls: [.45, .6, .75], bite: [.45, .7], spores: [.35, .55, .75], beamDown: [.45, .6, .75], xslash: [.3, .45, .65], smash: [.5], meteor: [.55], lava: [.3, .5, .7], slam: [.55], claws: [.25, .4, .55, .7], oneslash: [.55], dive: [.5] };
function hitWords(g, k, hits, words, x, y, col) { hits.forEach((h, i) => { const u = seg(k, h, h + .22); if (u <= 0 || u >= 1) return; const last = i === hits.length - 1, size = last ? 40 : 30, sc = u < .2 ? .5 + u / .2 * .7 : 1.2 - (u - .2) * .2; g.save(); g.translate(x + (last ? 0 : (hs(i) - .5) * 150), y + (last ? -40 : (hs(i + 4) - .5) * 90)); g.rotate((hs(i + 2) - .5) * .4); g.scale(sc, sc); g.globalAlpha = u > .7 ? (1 - u) / .3 : 1; g.font = `900 ${size}px "M PLUS Rounded 1c",sans-serif`; const mw = g.measureText(words[i % words.length]).width; if (mw > 360) g.scale(360 / mw, 360 / mw); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.strokeStyle = '#000'; g.lineWidth = size * .22; g.strokeText(words[i % words.length], 0, 0); g.strokeStyle = '#fff'; g.lineWidth = size * .09; g.strokeText(words[i % words.length], 0, 0); g.fillStyle = col; g.fillText(words[i % words.length], 0, 0); g.restore(); }); }
function impact(g, W, H, t, k, o) {
  const [type, shape, col] = IMP[o.n] || ['beam', null, '#fff'], BIG = window.BIG_IMPACT && window.BIG_IMPACT[o.n], hits = BIG ? BIG.hits : HITS[type];
  // 背景：攻撃の色を帯びた暗い空間と流れる線
  if (o.field) { g.fillStyle = 'rgba(6,4,16,.4)'; g.fillRect(-30, -30, W + 60, H + 60); } else if (BIG) BIG.bg(g, W, H, t, k); else {
  bg(g, W, H, '#05030a', '#1a1426');
  g.save(); g.globalAlpha = .35; g.strokeStyle = col; g.lineWidth = 2;
  for (let i = 0; i < 26; i++) { const y = (i * 37 + t * 900) % (H + 100) - 50; g.beginPath(); g.moveTo(W * hs(i), y); g.lineTo(W * hs(i) - 40, y - 140); g.stroke(); } g.restore(); }
  // ヒットストップと揺れ
  let hitNow = -1, since = 9;
  hits.forEach((h, i) => { if (k >= h) { hitNow = i; since = k - h; } });
  if (o.ref && hitNow > (o.ref._lh == null ? -1 : o.ref._lh)) { o.ref._lh = hitNow; if (o.ref.onHit) o.ref.onHit(hitNow, hitNow === hits.length - 1); }
  const stop = since < .03, kk = k; // 止める感覚は揺れで表す
  const shake = since < .08 ? (1 - since / .08) * 16 : 0;
  g.save(); g.translate((hs(Math.floor(t * 60)) - .5) * shake, (hs(Math.floor(t * 60) + 9) - .5) * shake);
  // 敵（左側、こちらを向く）
  const e = o.enemy, F = o.field, ex = F ? F.ex : W * .36, ey = F ? F.ey : H * .78, eh = F ? F.eh : H * .5;
  if (BIG && BIG.back) BIG.back(g, W, H, t, k, o.attacker, ex, ey - eh * .5, F);
  const kb = since < .25 ? (1 - since / .25) : 0, last = k > hits[hits.length - 1] ? ease(seg(k, hits[hits.length - 1], 1)) : 0;
  const exx = ex - kb * 28 - last * 30, rot = -kb * .12 - last * .15;
  if (e && e.img && !F) {
    im(g, e.img, exx, ey, eh, { flip: e.flip, rot, sx: 1 + kb * .08, sy: 1 - kb * .08 });
    if (since < .12 && e.white) im(g, e.white, exx, ey, eh, { flip: e.flip, rot, a: .85 * (1 - since / .12) });
    else if (since < .3 && e.red) im(g, e.red, exx, ey, eh, { flip: e.flip, rot, a: .5 * (1 - since / .3) });
  }
  const tx = ex, ty = ey - eh * .5;
  // ---- 攻撃の描き分け ----
  const pal = col;
  if (BIG) { g.restore(); BIG.front(g, W, H, t, k, o.attacker, tx, ty, F); BIG.words && hitWords(g, k, hits, BIG.words, tx, ty - eh * .2, BIG.col); }
  else switch (type) {
    case 'rain': rainDir(g, W, H, seg(k, .1, .85), 60, shape, pal, shape === 'rock' ? 26 : 13, 1.1); break;
    case 'roots': for (let i = 0; i < 6; i++) vine(g, tx + (i - 2.5) * 40, H + 20, H * .7, -1.57 + (i - 2.5) * .15, ease(seg(k, .1 + i * .05, .6 + i * .05)), '#6a4a2a', i); break;
    case 'zap': for (let i = 0; i < 6; i++) if (k > .25) bolt(g, W * .9, H * .2 + i * 30, tx + (hs(i) - .5) * 60, ty + (hs(i + 3) - .5) * 80, pal, i, 4); break;
    case 'clock': { const u = seg(k, 0, .65); clock(g, tx, ty, W * .34, u * 40, pal); if (k > .7) burstOf(g, tx, ty, seg(k, .7, 1), 40, 'spore', '#ffcf6a', 14, W * .7); break; }
    case 'beam': if (k > .25) { const u = seg(k, .25, .35); beam(g, W + 40, H * .38, lerp(W + 40, tx, u), lerp(H * .38, ty, u), 70 * (1 - seg(k, .85, 1)), pal); } break;
    case 'beamDown': reticle(g, tx, ty, lerp(W * .4, 50, ease(seg(k, 0, .4))), '#ff5a6a', t * 3); if (k > .42) beam(g, tx, -30, tx, ty, 90 * (1 - seg(k, .88, 1)), pal); break;
    case 'hands': for (let i = 0; i < 8; i++) { const u = ease(seg(k, .1 + hs(i) * .25, .45 + hs(i) * .25)); const a = (i / 8) * TAU; g.save(); g.translate(tx + Co(a) * W * .5 * (1 - u * .7), ty + S(a) * H * .4 * (1 - u * .7)); g.rotate(a + Math.PI); g.fillStyle = '#0a0414'; g.shadowColor = pal; g.shadowBlur = 16; g.beginPath(); g.moveTo(-10, 0); g.lineTo(-8, -90); for (let f = 0; f < 4; f++) { g.lineTo(-8 + f * 6, -112); g.lineTo(-4 + f * 6, -90); } g.lineTo(10, 0); g.fill(); g.restore(); } break;
    case 'fang': case 'bite': { const u = ease(seg(k, .15, type === 'fang' ? .5 : .45)), gap = lerp(H * .4, 4, u); g.save(); for (const sg of [-1, 1]) for (let i = 0; i < 7; i++) { const x = tx - W * .36 + i * W * .12, y = ty + sg * gap; g.fillStyle = type === 'fang' ? '#f4fbff' : '#fff8e8'; g.strokeStyle = type === 'fang' ? '#4a8ad8' : '#5a1010'; g.lineWidth = 3; g.beginPath(); g.moveTo(x - 22, y - sg * 110); g.lineTo(x, y); g.lineTo(x + 22, y - sg * 110); g.closePath(); g.fill(); g.stroke(); } g.restore(); if (type === 'bite' && k > .5) { const u2 = ease(seg(k, .55, .7)), g2 = lerp(4, H * .25, u2) * (k < .7 ? 1 : 1 - ease(seg(k, .7, .72))); } break; }
    case 'storm': swirlOf(g, tx, ty, k, 50, shape, pal, shape === 'leaf' ? 14 : 11, W * .55, 10); break;
    case 'pillars': for (let i = 0; i < 4; i++) { const u = seg(k, .25 + i * .15, .4 + i * .15); if (u <= 0) continue; const x = tx + (i - 1.5) * 50; g.save(); g.globalAlpha = 1 - seg(k, .9, 1); g.shadowColor = pal; g.shadowBlur = 30; const gr = g.createLinearGradient(x - 34, 0, x + 34, 0); gr.addColorStop(0, 'rgba(255,210,60,0)'); gr.addColorStop(.5, '#fffbe0'); gr.addColorStop(1, 'rgba(255,210,60,0)'); g.fillStyle = gr; g.fillRect(x - 34, -10, 68, ty + 60); g.restore(); } break;
    case 'crescent': for (let i = 0; i < 3; i++) { const u = seg(k, .2 + i * .2, .32 + i * .2); if (u <= 0) continue; const a0 = -2.4 + i * .4; crescent(g, tx + 30, ty, W * (.4 - i * .05), a0, a0 + 2.8 * ease(u), 24, pal, 1 - seg(k, .85, 1)); } break;
    case 'souls': for (let i = 0; i < 16; i++) { const a = hs(i) * TAU + k * 4, r = W * .6 * (1 - ease(seg(k, hs(i) * .3, .75))); if (r > 4) item(g, 'soul', tx + Co(a) * r, ty + S(a) * r * .6, 10, pal, a + 1.57 + Math.PI); } break;
    case 'spores': for (let i = 0; i < 14; i++) { const u = ease(seg(k, .1 + hs(i) * .4, .6 + hs(i) * .3)); if (u <= 0) continue; const a = hs(i + 3) * TAU; g.save(); g.globalAlpha = .55 * (1 - u * .4); g.fillStyle = i % 2 ? '#b78bd6' : '#a6d36b'; g.beginPath(); g.arc(tx + Co(a) * 80 * u, ty + S(a) * 60 * u, 30 + 50 * u, 0, TAU); g.fill(); g.restore(); } break;
    case 'xslash': { const u1 = seg(k, .2, .32), u2 = seg(k, .38, .5); glowLine(g, [[tx - W * .4, ty - H * .3], [lerp(tx - W * .4, tx + W * .4, ease(u1)), lerp(ty - H * .3, ty + H * .3, ease(u1))]], 16, pal); if (u2 > 0) glowLine(g, [[tx + W * .4, ty - H * .3], [lerp(tx + W * .4, tx - W * .4, ease(u2)), lerp(ty - H * .3, ty + H * .3, ease(u2))]], 16, pal); if (k > .6) { const u3 = seg(k, .6, .7); glowLine(g, [[tx - W * .45, ty], [lerp(tx - W * .45, tx + W * .45, ease(u3)), ty]], 20, pal); } if (shape) burstOf(g, tx, ty, seg(k, .45, 1), 30, shape, pal, 9, W * .5); break; }
    case 'smash': { if (k > .5) { cracks(g, tx, ey, seg(k, .5, 1), pal); burstOf(g, tx, ey, seg(k, .5, 1), 24, 'spore', '#c8a870', 14, W * .5); } break; }
    case 'meteor': if (k > .1) { const u = seg(k, .1, .55), x = lerp(W * 1.1, tx, easeIn(u)), y = lerp(-H * .3, ty, easeIn(u)); if (u < 1) { g.save(); g.shadowColor = pal; g.shadowBlur = 50; const rg = g.createRadialGradient(x, y, 0, x, y, 80); rg.addColorStop(0, '#fff'); rg.addColorStop(.4, pal); rg.addColorStop(1, '#2a0a4a'); g.fillStyle = rg; g.beginPath(); g.arc(x, y, 80, 0, TAU); g.fill(); g.restore(); } else burstOf(g, tx, ty, seg(k, .55, 1), 50, 'spore', '#d8b8ff', 16, W * .8); } break;
    case 'lava': for (let i = 0; i < 3; i++) { const u = seg(k, .25 + i * .2, .45 + i * .2); if (u > 0) geyser(g, tx + (i - 1) * 70, ey + 10, H * .7 * ease(u) * (1 - seg(k, .9, 1)), 80); } break;
    case 'slam': case 'dive': case 'oneslash': case 'claws': break;
  }
  if (!BIG) g.restore();
  // 攻撃側の動き（右から飛び込む）
  const A = BIG ? null : o.attacker;
  if (A) {
    if (type === 'slam') { const u = k < .55 ? seg(k, 0, .55) : 1, x = lerp(W * 1.2, tx, ease(u)), y = k < .55 ? lerp(H * .9, ty - H * .2, ease(u)) - S(u * Math.PI) * H * .3 : ey; im(g, A, x, y + (k >= .55 ? -10 : 0), H * .45, { flip: true, sx: k > .55 && k < .7 ? 1.3 : 1, sy: k > .55 && k < .7 ? .7 : 1 }); }
    else if (type === 'dive') { const u = seg(k, .2, .5), x = lerp(W * 1.2, tx - W * .3, easeIn(u)), y = lerp(-H * .2, ty, easeIn(u)); if (u < 1) ghosts(g, A, x, y + H * .2, H * .4, 60, -60, 4, { flip: true }); else { burstOf(g, tx, ty, seg(k, .5, 1), 40, 'feather', pal, 12, W * .7); } }
    else if (type === 'oneslash') { if (k < .5) ghosts(g, A, lerp(W * 1.2, W * .78, ease(seg(k, 0, .3))), H * .95, H * .6, 40, 0, 3, { flip: true }); else { im(g, A, lerp(W * .78, -W * .1, ease(seg(k, .5, .6))), H * .95, H * .6, { flip: true }); if (k > .55) glowLine(g, [[-20, ty + 30], [lerp(-20, W + 20, ease(seg(k, .5, .58))), ty - 40]], 10, pal); } }
    else if (type === 'claws') { const lunge = k < .2 ? seg(k, 0, .2) : 1; im(g, A, lerp(W * 1.2, W * .74, ease(lunge)), H * .95, H * .55, { flip: true }); hits.forEach((h, i) => { const u = seg(k, h - .06, h + .06); if (u > 0 && u < 1.0001) for (let j = 0; j < 3; j++) { const ox = (j - 1) * 26; glowLine(g, [[tx + ox - 80 + i * 10, ty - 110], [tx + ox - 80 + i * 10 + ease(u) * 160, ty - 110 + ease(u) * 220]], 8, pal); } }); }
    else { const enter = ease(seg(k, 0, .25)), lean = since < .1 ? 12 : 0; const ar = A.width / A.height, ah = H * (ar > 1.2 ? .34 : .46); im(g, A, lerp(W * 1.3, W * (ar > 1.2 ? .9 : .84), enter) - lean, H * .99, ah, { flip: true, glow: hitNow >= 0 && since < .15 ? pal : null }); }
  }
  // ダメージの数字（当たるたびに増える）
  if (hitNow >= 0 && o.dmg) {
    const part = Math.round(o.dmg * (hitNow + 1) / hits.length), pop = since < .1 ? 1 + (1 - since / .1) * .5 : 1;
    g.save(); g.translate(tx, ty - eh * .55); g.scale(pop, pop); g.rotate(-.08);
    g.font = '900 46px "M PLUS Rounded 1c",sans-serif'; g.textAlign = 'center'; g.lineJoin = 'round';
    g.strokeStyle = '#000'; g.lineWidth = 12; g.strokeText(part, 0, 0);
    const gr = g.createLinearGradient(0, -24, 0, 20); gr.addColorStop(0, '#fff'); gr.addColorStop(.5, '#ffe14a'); gr.addColorStop(1, '#ff7a1a'); g.fillStyle = gr; g.fillText(part, 0, 0);
    if (o.weak) { g.font = '900 18px "M PLUS Rounded 1c",sans-serif'; g.lineWidth = 6; g.strokeText('弱点!', 0, -40); g.fillStyle = '#ff5a6a'; g.fillText('弱点!', 0, -40); }
    if (o.multi) { g.font = '900 15px "M PLUS Rounded 1c",sans-serif'; g.lineWidth = 5; g.strokeText(`敵全体 ×${o.multi}`, 0, 30); g.fillStyle = '#fff'; g.fillText(`敵全体 ×${o.multi}`, 0, 30); }
    g.restore();
    // ヒット数
    g.save(); g.font = '900 30px "M PLUS Rounded 1c",sans-serif'; g.textAlign = 'right'; g.lineJoin = 'round'; g.strokeStyle = '#000'; g.lineWidth = 8; const txt = `${hitNow + 1} HIT`; g.strokeText(txt, W - 14, H * .1); g.fillStyle = pal; g.fillText(txt, W - 14, H * .1); g.restore();
  }
}
window.IMPACT = impact;
window.SCENE_UTIL = { rainOf, teeth, bg, im, ghosts, glowLine, crescent, bolt, poly, item, rainDir, swirlOf, burstOf, spikesUp, moon, runes, clock, gear, beam, geyser, vine, cracks, reticle };

window.SCENES = SC;
window.IMP_TABLE = IMP;
})();
