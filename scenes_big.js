// ★4・★5 専用の「敵に当たる場面」（振り付けつき）
(function () {
const S = Math.sin, Co = Math.cos, TAU = Math.PI * 2;
const cl = u => Math.max(0, Math.min(1, u)), seg = (p, a, b) => cl((p - a) / (b - a)), lerp = (a, b, u) => a + (b - a) * u;
const ease = k => 1 - (1 - k) * (1 - k), easeIn = k => k * k;
const hs = i => { const x = S(i * 12.9898) * 43758.5453; return x - Math.floor(x); };
const U = window.SCENE_UTIL;
const { bg, im, ghosts, glowLine, crescent, bolt, poly, item, rainDir, swirlOf, burstOf, spikesUp, moon, runes, clock, gear, beam, geyser, vine, cracks, reticle } = U;
// ---- 共通の道具 ----
// 画面いっぱいの爪あと（平行な光の線を何本も）
function claws(g, W, H, u, ang, cx, cy, n, gap, col, len) {
  if (u <= 0) return; const L = len || Math.hypot(W, H) * 1.1, dx = Co(ang), dy = S(ang), nx = -dy, ny = dx;
  for (let i = 0; i < n; i++) { const o = (i - (n - 1) / 2) * gap, sx = cx - dx * L / 2 + nx * o, sy = cy - dy * L / 2 + ny * o, e = ease(Math.min(1, u * 1.6)); glowLine(g, [[sx, sy], [sx + dx * L * e, sy + dy * L * e]], 12 - Math.abs(i - (n - 1) / 2) * 2, col); }
}
function slashMark(g, W, H, k, h, ang, cx, cy, n, gap, col, len) { const u = seg(k, h - .05, h + .03); if (u > 0) { g.save(); g.globalAlpha *= 1 - seg(k, h + .12, h + .3); claws(g, W, H, u, ang, cx, cy, n, gap, col, len); g.restore(); } }
function sfx(g, txt, x, y, size, col, rot, u) { if (u <= 0 || u >= 1) return; const sc = u < .2 ? .5 + u / .2 * .7 : 1.2 - (u - .2) * .2; g.save(); g.translate(x, y); g.rotate(rot); g.scale(sc, sc); g.globalAlpha = u > .7 ? (1 - u) / .3 : 1; g.font = `900 ${size}px "M PLUS Rounded 1c",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.strokeStyle = '#000'; g.lineWidth = size * .2; g.strokeText(txt, 0, 0); g.strokeStyle = '#fff'; g.lineWidth = size * .08; g.strokeText(txt, 0, 0); g.fillStyle = col; g.fillText(txt, 0, 0); g.restore(); }
function hitSfx(g, k, hits, words, x, y, col) { hits.forEach((h, i) => sfx(g, words[i % words.length], x + (hs(i) - .5) * 120, y + (hs(i + 4) - .5) * 80, 34 + (i === hits.length - 1 ? 16 : 0), col, (hs(i + 2) - .5) * .5, seg(k, h, h + .25))); }
function iceCrystals(g, x, y, u, n) { for (let i = 0; i < n; i++) { const a = hs(i) * TAU, r = 30 + hs(i + 3) * 60, h = (30 + hs(i + 7) * 50) * ease(u); g.save(); g.translate(x + Co(a) * r * .8, y + S(a) * r * .5); g.rotate(a + 1.57); const gr = g.createLinearGradient(0, -h, 0, 0); gr.addColorStop(0, '#fff'); gr.addColorStop(1, '#4aa8ff'); g.fillStyle = gr; g.shadowColor = '#8fdcff'; g.shadowBlur = 10; g.beginPath(); g.moveTo(-8, 0); g.lineTo(0, -h); g.lineTo(8, 0); g.closePath(); g.fill(); g.restore(); } }
function speed(g, W, H, t, col, ang, a) { g.save(); g.globalAlpha = a; g.translate(W / 2, H / 2); g.rotate(ang); for (let i = 0; i < 30; i++) { const y = (hs(i) - .5) * H * 1.6, x = ((hs(i + 5) * W * 2 + t * 2600) % (W * 2.4)) - W * 1.2; g.fillStyle = col; g.fillRect(x, y, 140 + hs(i + 2) * 200, 2 + hs(i + 9) * 4); } g.restore(); }
function fireTrail(g, pts, w) { pts.forEach((q, i) => { const u = i / pts.length; g.save(); g.globalAlpha = .7 * u; g.shadowColor = '#ff7a1a'; g.shadowBlur = 20; g.fillStyle = u > .6 ? '#ffe08a' : '#ff5a1a'; g.beginPath(); g.arc(q[0], q[1], w * (.3 + u * .7), 0, TAU); g.fill(); g.restore(); }); }

const BI = {};
// ---- 7 フロストファング：画面全体を何度も爪で引き裂き、最後に氷の大顎 ----
BI[7] = { hits: [.16, .26, .36, .46, .74], d: 3.0, words: ['ザシュ', 'ズバッ', 'ザザッ', 'ズシャ', 'ガブゥゥッ!!'], col: '#bfefff',
  bg(g, W, H, t, k) { bg(g, W, H, '#bfe9ff', '#1a4ab0'); speed(g, W, H, t, 'rgba(255,255,255,.5)', -.5, .6); spikesUp(g, W, H + 10, seg(k, 0, .3), 10, '#2a7fe8', '#dff6ff', H * .25); },
  front(g, W, H, t, k, A, tx, ty) {
    const angs = [.7, -.7, .2, -.25];
    angs.forEach((a, i) => slashMark(g, W, H, k, this.hits[i], a, tx, ty, 4, 34, '#dff6ff'));
    // 狼が左右に跳び回る
    if (k < .55) { const seg4 = Math.floor(k / .1) % 2, u = (k % .1) / .1; ghosts(g, A, seg4 ? lerp(-W * .2, W * 1.2, ease(u)) : lerp(W * 1.2, -W * .2, ease(u)), H * (.55 + seg4 * .2), H * .34, seg4 ? -50 : 50, 0, 4, { flip: !seg4 }); }
    if (k > .55 && k < .74) { const u = seg(k, .55, .7); im(g, A, W * .7, lerp(H * .95, H * .45, ease(u)), H * .45, { flip: true, glow: '#8fdcff' }); }
    if (k >= .68) { const cz = ease(seg(k, .68, .76)), gap = lerp(H * .45, 0, cz); for (const sg of [-1, 1]) for (let i = 0; i < 8; i++) { const x = (i + .5) / 8 * W, y = ty + sg * gap; g.save(); g.fillStyle = '#f4fbff'; g.strokeStyle = '#4a8ad8'; g.lineWidth = 3; g.shadowColor = '#8fdcff'; g.shadowBlur = 14; g.beginPath(); g.moveTo(x - 26, y - sg * 130); g.lineTo(x, y); g.lineTo(x + 26, y - sg * 130); g.closePath(); g.fill(); g.stroke(); g.restore(); } }
    if (k > .76) { iceCrystals(g, tx, ty + 40, seg(k, .76, .9), 16); burstOf(g, tx, ty, seg(k, .76, 1), 50, 'shard', '#dff6ff', 14, W * .8); }
  } };
// ---- 26 ガルフ：紅い月の下で乱れ引っかき ----
BI[26] = { hits: [.12, .2, .28, .36, .44, .52, .78], d: 3.0, words: ['ザシュッ', 'ズバァ', 'ガッ', 'ザッ', 'ズシャ', 'ガルァ', 'ガルルァァッ!!'], col: '#ff2a2a',
  bg(g, W, H, t, k) { bg(g, W, H, '#0a0000', '#3a0404'); moon(g, W * .7, H * .22, W * .3, '#ff2a2a', .9); g.save(); g.globalAlpha = .25 + .15 * S(t * 20); g.fillStyle = '#8a0000'; g.fillRect(0, 0, W, H); g.restore(); },
  front(g, W, H, t, k, A, tx, ty) {
    const angs = [.8, -.8, 0, 1.2, -1.2, .4];
    angs.forEach((a, i) => slashMark(g, W, H, k, this.hits[i], a, tx + (hs(i) - .5) * 60, ty + (hs(i + 1) - .5) * 60, 4, 28, '#ff3a3a'));
    if (k < .6) { const i = Math.min(5, Math.floor(k / .08)), side = i % 2; im(g, A, side ? W * .15 : W * .85, H * .95, H * .55, { flip: !side, rot: (side ? 1 : -1) * .15 }); }
    else if (k < .78) { const u = seg(k, .6, .76); im(g, A, W * .5, lerp(H * .95, H * .55, ease(u)), H * .6, { glow: '#ff2a2a' }); }
    if (k >= .74) { const u = seg(k, .74, .84); g.save(); g.globalAlpha = 1 - seg(k, .9, 1); claws(g, W, H, u, 1.1, W * .5, H * .45, 5, 54, '#ff2a2a', H * 1.4); g.restore(); burstOf(g, tx, ty, seg(k, .78, 1), 40, 'spore', '#ff5a5a', 12, W * .8); }
  } };
// ---- 22 カイ：炎の三連斬りから大十字 ----
BI[22] = { hits: [.2, .32, .44, .76], d: 3.0, words: ['ザンッ', 'ズバッ', 'ザシュッ', '煉獄・千刃!!'], col: '#ff5a1a',
  bg(g, W, H, t, k) { bg(g, W, H, '#1a0000', '#5a0a00'); for (let i = 0; i < 40; i++) { const u = (t * .5 + hs(i)) % 1; g.save(); g.globalAlpha = 1 - u; g.fillStyle = '#ffb33a'; g.beginPath(); g.arc(W * hs(i + 3), H * (1 - u), 2 + hs(i) * 3, 0, TAU); g.fill(); g.restore(); } },
  front(g, W, H, t, k, A, tx, ty) {
    const angs = [-.5, .5, 0];
    angs.forEach((a, i) => { slashMark(g, W, H, k, this.hits[i], a, tx, ty, 1, 0, '#ff4b2a'); });
    if (k < .55) { const i = Math.min(2, Math.floor((k - .1) / .12)), u = ((k - .1) % .12) / .12; if (k > .1) ghosts(g, A, i % 2 ? lerp(-W * .1, W * 1.1, ease(u)) : lerp(W * 1.1, -W * .1, ease(u)), H * .95, H * .6, i % 2 ? -50 : 50, 0, 4, { flip: !(i % 2) }); else im(g, A, W * .8, H * .95, H * .6, { flip: true }); }
    else { const u = seg(k, .55, .7); im(g, A, W * .72, H * .95, H * .62, { flip: true, rot: -.1 + u * .2, glow: '#ff5a1a' }); }
    if (k > .66) { const u1 = seg(k, .66, .73), u2 = seg(k, .72, .79); g.save(); g.globalAlpha = 1 - seg(k, .9, 1); glowLine(g, [[-20, -20], [lerp(-20, W + 20, ease(u1)), lerp(-20, H + 20, ease(u1))]], 26, '#ff4b2a'); if (u2 > 0) glowLine(g, [[W + 20, -20], [lerp(W + 20, -20, ease(u2)), lerp(-20, H + 20, ease(u2))]], 26, '#ff4b2a'); g.restore(); }
    if (k > .78) for (let i = 0; i < 6; i++) geyser(g, W * (i + .5) / 6, H + 10, H * .5 * ease(seg(k, .78 + i * .02, .9)) * (1 - seg(k, .92, 1)), 60);
  } };
// ---- 10 グリムリーパー：三日月の三連斬と魂の刈り取り ----
BI[10] = { hits: [.22, .38, .54, .8], d: 3.0, words: ['ザンッ', 'ズバァ', 'ザシュ', '断罪!!'], col: '#c9a7ff',
  bg(g, W, H, t, k) { bg(g, W, H, '#0a0414', '#2a0a4a'); moon(g, W * .78, H * .18, W * .2, '#e8dcff', .8); },
  front(g, W, H, t, k, A, tx, ty) {
    for (let i = 0; i < 3; i++) { const u = seg(k, this.hits[i] - .08, this.hits[i] + .02); if (u <= 0) continue; const a0 = [-2.6, -.6, -1.8][i]; crescent(g, tx, ty, W * .5, a0, a0 + 2.6 * ease(u), 28, '#b67bff', 1 - seg(k, this.hits[i] + .1, this.hits[i] + .25)); }
    im(g, A, k < .6 ? W * .82 : W * .62, H * .97, H * .62, { flip: true, glow: k > .6 ? '#b67bff' : null });
    if (k > .62) { const u = seg(k, .62, .8); crescent(g, tx, ty - H * .1, H * .45, -Math.PI / 2 - .2, -Math.PI / 2 - .2 + Math.PI * ease(u), 34, '#e0c0ff', 1 - seg(k, .9, 1)); }
    if (k > .8) { const u = seg(k, .8, 1); for (let i = 0; i < 6; i++) item(g, 'soul', tx + (hs(i) - .5) * 60, ty - u * H * .5 - i * 18, 14, '#d8c8ff', -1.57); }
  } };
// ---- 28 ノクターン：無数の斬撃から虚無の一閃 ----
BI[28] = { hits: [.1, .15, .2, .25, .3, .35, .4, .78], d: 3.0, words: ['斬', '斬', '斬', '斬', '斬', '斬', '斬', '虚無の断罪剣!!'], col: '#b67bff',
  bg(g, W, H, t, k) { bg(g, W, H, '#000', '#0a0418'); },
  front(g, W, H, t, k, A, tx, ty) {
    for (let i = 0; i < 7; i++) slashMark(g, W, H, k, this.hits[i], hs(i) * Math.PI - Math.PI / 2, tx + (hs(i + 2) - .5) * 80, ty + (hs(i + 3) - .5) * 80, 1, 0, '#9b5cff', W * .9);
    if (k < .5) { if (Math.floor(k * 40) % 3 === 0) im(g, A, W * (.2 + hs(Math.floor(k * 40)) * .6), H * .95, H * .55, { flip: hs(Math.floor(k * 40)) > .5, a: .7 }); }
    else if (k < .72) { const u = seg(k, .5, .7); g.save(); g.globalAlpha = .6 * u; g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.restore(); im(g, A, W * .75, H * .97, H * .66, { flip: true, glow: '#5a2aa8' }); }
    if (k >= .72) { const u = seg(k, .72, .78), off = ease(seg(k, .8, .95)) * 50; glowLine(g, [[-20, H * .62], [lerp(-20, W + 20, ease(u)), lerp(H * .62, H * .32, ease(u))]], 14, '#c08bff'); if (k > .8) { g.save(); g.globalAlpha = .9; g.fillStyle = '#000'; g.beginPath(); g.moveTo(0, H * .62 + off * .3); g.lineTo(W, H * .32 + off * .3); g.lineTo(W, H * .32 - off * .3); g.lineTo(0, H * .62 - off * .3); g.closePath(); g.fill(); g.restore(); } }
  } };
// ---- 30 アークセイバー：光剣の連撃からホーリーバスター ----
BI[30] = { hits: [.16, .26, .36, .72, .8, .88], d: 3.0, words: ['ザンッ', 'ズバッ', 'ザシュ', 'ドォン', 'ドドォ', 'ホーリーバスター!!'], col: '#ffd23f',
  bg(g, W, H, t, k) { bg(g, W, H, '#cfe2ff', '#2a4ab0'); speed(g, W, H, t, 'rgba(255,255,255,.6)', 0, .5); },
  front(g, W, H, t, k, A, tx, ty) {
    [-.6, .6, 0].forEach((a, i) => slashMark(g, W, H, k, this.hits[i], a, tx, ty, 1, 0, '#ffe9a0'));
    if (k < .45) { const i = Math.min(2, Math.floor((k - .08) / .1)); if (k > .08) ghosts(g, A, tx + (i % 2 ? -60 : 80), H * .95, H * .55, i % 2 ? -40 : 40, 0, 3, { flip: !(i % 2) }); else im(g, A, W * .85, H * .95, H * .55, { flip: true }); }
    else { const u = seg(k, .45, .6); im(g, A, lerp(tx + 80, W * .86, ease(u)), H * .97, H * .62, { flip: true }); if (k > .55 && k < .68) { const c = seg(k, .55, .68); g.save(); g.shadowColor = '#ffe9a0'; g.shadowBlur = 40; g.fillStyle = '#fffbe0'; g.beginPath(); g.arc(W * .72, H * .48, 10 + c * 40, 0, TAU); g.fill(); g.restore(); } if (k >= .68) beam(g, W * .72, H * .48, -60, ty, 110 * (1 - seg(k, .92, 1)), '#ffd23f'); }
  } };
// ---- 21 アズールノワール：落雷の連打から終焉のブレス ----
BI[21] = { hits: [.18, .28, .38, .7, .8, .9], d: 3.2, words: ['ピシャァ', 'ドガァ', 'バリバリ', 'グオォ', 'ゴォォ', 'アズール・ノヴァ!!'], col: '#8fdcff',
  bg(g, W, H, t, k) { bg(g, W, H, '#050818', '#1a2a5a'); for (let i = 0; i < 6; i++) { g.save(); g.globalAlpha = .6; g.fillStyle = '#141c34'; g.beginPath(); g.arc(W * hs(i), H * (.05 + hs(i + 2) * .2), 70 + hs(i + 3) * 60, 0, TAU); g.fill(); g.restore(); } },
  front(g, W, H, t, k, A, tx, ty) {
    for (let i = 0; i < 3; i++) { const h = this.hits[i]; if (k > h - .03 && k < h + .08) for (let j = 0; j < 3; j++) bolt(g, tx + (j - 1) * 40 + (hs(i + j) - .5) * 30, 0, tx + (j - 1) * 15, ty, '#bfe9ff', i * 3 + j, 6); }
    const z = ease(seg(k, .4, .6)); im(g, A, lerp(W * 1.4, W * .78, z), H * .99, H * .62, { glow: k > .6 ? '#6fc3ff' : null });
    if (k > .62) { const u = seg(k, .62, .7); g.save(); g.globalAlpha = 1 - seg(k, .95, 1); for (let i = 0; i < 3; i++) beam(g, W * .8, H * .45, lerp(W * .8, -80, u), lerp(H * .45, ty + (i - 1) * 40, u), 80 - i * 22, i ? '#8fdcff' : '#3f8cff'); g.restore(); for (let i = 0; i < 4; i++) if (hs(i + Math.floor(t * 14)) > .5) bolt(g, W * .8, H * .45, tx + (hs(i) - .5) * 120, ty + (hs(i + 1) - .5) * 120, '#e0f6ff', i + 20, 3); }
  } };
// ---- 5 リヴァイアス：渦潮で巻き上げ、本体が横切り、激流で撃ち抜く ----
BI[5] = { hits: [.25, .4, .62, .82], d: 3.0, words: ['ザザァ', 'ゴボォ', 'ドドォ', '大海嘯!!'], col: '#4aa8ff',
  bg(g, W, H, t, k) { bg(g, W, H, '#0a4a9a', '#021028'); for (let i = 0; i < 4; i++) { g.save(); g.globalAlpha = .35; g.fillStyle = '#3fa9ff'; g.beginPath(); g.moveTo(0, H * (.85 + i * .04)); for (let x = 0; x <= W; x += 20) g.lineTo(x, H * (.85 + i * .04) + S(x * .03 + t * 5 + i) * 12); g.lineTo(W, H); g.lineTo(0, H); g.fill(); g.restore(); } },
  back(g, W, H, t, k, A, tx, ty) { if (k < .5) { const u = seg(k, .1, .5); g.save(); g.translate(tx, ty); for (let i = 0; i < 7; i++) { g.rotate(t * 3 + i); g.strokeStyle = `rgba(160,230,255,${.7 - i * .08})`; g.lineWidth = 14 - i; g.beginPath(); g.arc(0, 0, 40 + i * 22 * u, 0, 4.2); g.stroke(); } g.restore(); } },
  front(g, W, H, t, k, A, tx, ty) {
    if (k > .45 && k < .7) { const u = seg(k, .45, .7); im(g, A, lerp(W * 1.6, -W * .6, u), H * (.75 + S(u * 9) * .05), H * .8, {}); }
    if (k > .72) { const u = seg(k, .72, .8); im(g, A, W * .82, H * .95, H * .5, { flip: false }); beam(g, W * .75, H * .5, lerp(W * .75, -60, u), ty, 70 * (1 - seg(k, .95, 1)), '#4aa8ff'); burstOf(g, tx, ty, seg(k, .8, 1), 50, 'bubble', '', 12, W * .7); }
  } };
// ---- 23 リッチロード：三重の魔法陣と冥獄の隕石 ----
BI[23] = { hits: [.2, .32, .44, .78], d: 3.2, words: ['ズン', 'ズズン', 'ゴゴゴ', 'ひれ伏せ!!'], col: '#b67bff',
  bg(g, W, H, t, k) { bg(g, W, H, '#05000c', '#2a0a4a'); },
  back(g, W, H, t, k, A, tx, ty) { for (let i = 0; i < 3; i++) { const u = seg(k, .1 + i * .12, .25 + i * .12); if (u > 0) { g.save(); g.globalAlpha = u; runes(g, tx, ty + 60 - i * 70, (90 + i * 30) * ease(u), t * (i % 2 ? -1 : 1), '#c08bff', .35); g.restore(); } } },
  front(g, W, H, t, k, A, tx, ty) {
    im(g, A, W * .82, H * .97, H * .6, { flip: false, glow: '#b67bff' });
    for (let i = 0; i < 3; i++) { const u = seg(k, this.hits[i] - .04, this.hits[i] + .06); if (u > 0 && u < 1) glowLine(g, [[tx + (i - 1) * 50, ty + 80], [tx + (i - 1) * 50, ty + 80 - H * .6 * ease(u)]], 10, '#c08bff'); }
    if (k > .5) { const u = seg(k, .5, .78), x = lerp(-W * .3, tx, easeIn(u)), y = lerp(-H * .4, ty, easeIn(u)); if (u < 1) { for (let i = 0; i < 10; i++) { g.save(); g.globalAlpha = .1 * (10 - i); g.fillStyle = '#7a2cff'; g.beginPath(); g.arc(x - i * 22, y - i * 26, 90 - i * 4, 0, TAU); g.fill(); g.restore(); } g.save(); g.shadowColor = '#d06bff'; g.shadowBlur = 60; const rg = g.createRadialGradient(x, y, 0, x, y, 90); rg.addColorStop(0, '#fff'); rg.addColorStop(.4, '#c06bff'); rg.addColorStop(1, '#3a0a6a'); g.fillStyle = rg; g.beginPath(); g.arc(x, y, 90, 0, TAU); g.fill(); g.restore(); } else { burstOf(g, tx, ty, seg(k, .78, 1), 60, 'spore', '#e0c8ff', 16, W * .9); cracks(g, tx, ty + 60, seg(k, .78, .95), '#c08bff'); } }
  } };
// ---- 24 ヴォルカノン：溶岩の柱で囲み、巨大な拳で殴り飛ばす ----
BI[24] = { hits: [.2, .32, .44, .8], d: 3.0, words: ['ドォ', 'ゴォ', 'ズドォ', 'グオオオッ!!'], col: '#ff7a1a',
  bg(g, W, H, t, k) { bg(g, W, H, '#1a0400', '#6a1400'); },
  back(g, W, H, t, k, A, tx, ty) { for (let i = 0; i < 5; i++) { const u = seg(k, .12 + i * .07, .3 + i * .07); if (u > 0) geyser(g, tx + (i - 2) * 55, H * .92, H * .75 * ease(u) * (1 - seg(k, .7, .8)), 60); } cracks(g, tx, H * .9, seg(k, .05, .4), '#ff9a3a'); },
  front(g, W, H, t, k, A, tx, ty) {
    if (k < .62) im(g, A, W * .85, H * .97, H * .55, { flip: true });
    else { const u = seg(k, .62, .8); im(g, A, lerp(W * 1.2, tx + 40, easeIn(u)), H * .9, H * lerp(.55, .9, u), { flip: true, glow: '#ff7a1a' }); }
    if (k > .8) { burstOf(g, tx, ty, seg(k, .8, 1), 60, 'spore', '#ffb33a', 14, W); }
  } };
// ---- 29 フェニクス：炎の竜巻と三度の急降下 ----
BI[29] = { hits: [.3, .48, .66, .84], d: 3.0, words: ['ボォッ', 'ゴォォ', 'ボォン', '転生の炎!!'], col: '#ff7a1a',
  bg(g, W, H, t, k) { bg(g, W, H, '#ff9a2a', '#5a0a00'); },
  back(g, W, H, t, k, A, tx, ty) { const u = seg(k, 0, .3); g.save(); g.translate(tx, ty); for (let i = 0; i < 40; i++) { const a = i * .5 + t * 6, r = 30 + i * 4 * u; g.globalAlpha = .6; g.fillStyle = i % 2 ? '#ffcf3a' : '#ff5a1a'; g.beginPath(); g.arc(Co(a) * r, S(a) * r * .5 - i * 3, 10, 0, TAU); g.fill(); } g.restore(); },
  front(g, W, H, t, k, A, tx, ty) {
    for (let i = 0; i < 3; i++) { const h = this.hits[i], u = seg(k, h - .12, h + .04); if (u <= 0 || u >= 1) continue; const sx = i % 2 ? -W * .3 : W * 1.3, ex = i % 2 ? W * 1.3 : -W * .3, x = lerp(sx, ex, u), y = lerp(-H * .2, H * .9, u) - S(u * Math.PI) * H * .2; const pts = []; for (let j = 0; j < 12; j++) { const v = Math.max(0, u - j * .02); pts.push([lerp(sx, ex, v), lerp(-H * .2, H * .9, v) - S(v * Math.PI) * H * .2]); } fireTrail(g, pts.reverse(), 40); im(g, A, x, y + H * .2, H * .45, { flip: !(i % 2), rot: i % 2 ? .6 : -.6 }); }
    if (k > .7) { const u = seg(k, .7, .84); im(g, A, W * .5, lerp(H * 1.4, H * .7, ease(u)), H * .7, { glow: '#ffcf3a' }); }
    rainDir(g, W, H, seg(k, .3, 1), 40, 'feather', '#ff5a1a', 10, 1.2);
  } };
// ---- 4 クロノス：時計の針の刃で切り刻み、歯車で押しつぶす ----
BI[4] = { hits: [.2, .3, .4, .5, .8], d: 3.0, words: ['チクッ', 'タクッ', 'チクッ', 'タクッ', 'ドゴォン!!'], col: '#ffb33a',
  bg(g, W, H, t, k) { bg(g, W, H, '#2a1a0a', '#5a3a1a'); for (let i = 0; i < 4; i++) gear(g, i % 2 ? W * 1.02 : -W * .02, H * (.15 + i * .25), 60 + i * 8, t * (i % 2 ? 1 : -1) * 2, '#a8761a'); },
  back(g, W, H, t, k, A, tx, ty) { g.save(); g.globalAlpha = .9 * seg(k, 0, .15); clock(g, tx, ty, W * .4, k < .55 ? t * 26 : 26 * 2, '#c9962e'); g.restore(); },
  front(g, W, H, t, k, A, tx, ty) {
    for (let i = 0; i < 4; i++) { const h = this.hits[i], u = seg(k, h - .06, h + .02); if (u <= 0) continue; const a = -1.57 + i * 1.57 + u * 1.2; g.save(); g.globalAlpha = 1 - seg(k, h + .05, h + .15); glowLine(g, [[tx, ty], [tx + Co(a) * W * .5, ty + S(a) * W * .5]], 10, '#ffcf6a'); g.restore(); }
    im(g, A, W * .85, H * .97, H * .55, { flip: false });
    if (k > .6) { const u = seg(k, .6, .8), y = lerp(-H * .4, ty, easeIn(u)); gear(g, tx, y, W * .3, t * 8, '#a8761a'); gear(g, tx + W * .3, y - H * .2, W * .18, -t * 10, '#c9962e'); if (u >= 1) burstOf(g, tx, ty, seg(k, .8, 1), 40, 'spore', '#ffcf6a', 12, W * .7); }
  } };
// ---- 15 ケイローン：矢の連射から光の大矢 ----
BI[15] = { hits: [.2, .26, .32, .38, .44, .8], d: 3.0, words: ['ドスッ', 'ドドッ', 'ズドッ', 'ドスッ', 'ドドッ', '千矢の嵐!!'], col: '#b6ff8a',
  bg(g, W, H, t, k) { bg(g, W, H, '#ff9a5a', '#3a2a6a'); speed(g, W, H, t, 'rgba(255,255,255,.4)', 0, .4); },
  front(g, W, H, t, k, A, tx, ty) {
    im(g, A, W * .86, H * .97, H * .58, { flip: true, rot: k > .55 && k < .8 ? -.1 : 0 });
    for (let i = 0; i < 26; i++) { const st = .14 + i * .012, u = seg(k, st, st + .08); if (u <= 0 || u >= 1) continue; item(g, 'arrow', lerp(W * .78, tx + (hs(i) - .5) * 60, u), lerp(H * .55, ty + (hs(i + 2) - .5) * 80, u), 11, '#7bd36b', Math.PI); }
    if (k > .55 && k < .8) { const c = seg(k, .55, .72); g.save(); g.shadowColor = '#d6ffb0'; g.shadowBlur = 30; g.fillStyle = '#efffe0'; g.beginPath(); g.arc(W * .7, H * .55, 8 + c * 26, 0, TAU); g.fill(); g.restore(); }
    if (k >= .72) { const u = seg(k, .72, .8); g.save(); g.globalAlpha = 1 - seg(k, .95, 1); glowLine(g, [[W * .7, H * .55], [lerp(W * .7, -40, ease(u)), lerp(H * .55, ty, ease(u))]], 30, '#b6ff8a'); g.restore(); if (u >= 1) burstOf(g, tx, ty, seg(k, .8, 1), 40, 'leaf', '#7fd84a', 14, W * .8); }
  } };
// ---- 2 グランドルイド：根で貫き、巻きつけ、大樹の腕でたたきつける ----
BI[2] = { hits: [.22, .34, .46, .8], d: 3.0, words: ['ズドッ', 'メキッ', 'バキッ', 'ドゴォン!!'], col: '#8be36b',
  bg(g, W, H, t, k) { bg(g, W, H, '#0a1a08', '#2a4a1a'); },
  back(g, W, H, t, k, A, tx, ty) { for (let i = 0; i < 9; i++) vine(g, tx + (i - 4) * 34, H + 20, H * .7, -1.57 + (i - 4) * .14, ease(seg(k, .1 + i * .03, .45 + i * .03)), '#6a4a2a', i); },
  front(g, W, H, t, k, A, tx, ty) {
    for (let i = 0; i < 3; i++) { const u = seg(k, this.hits[i] - .06, this.hits[i] + .04); if (u > 0) spikesUp(g, W, H + 10, u, 1, '#4a3018', '#8be36b', H * .7); }
    if (k < .6) im(g, A, W * .84, H * .97, H * .62, {});
    else { const u = seg(k, .6, .8); im(g, A, lerp(W * .84, tx + 60, easeIn(u)), H * .97, H * lerp(.62, .85, u), { rot: -u * .3, glow: '#8be36b' }); }
    if (k > .8) { cracks(g, tx, ty + 60, seg(k, .8, 1), '#c8ffa0'); swirlOf(g, tx, ty, k, 40, 'leaf', '#7fd84a', 12, W * .6, 8); }
  } };
// ---- 16 セイレーン：歌の音符が刃になり、大波がのみこむ ----
BI[16] = { hits: [.22, .32, .42, .52, .82], d: 3.0, words: ['♪', '♫', '♪', '♫', 'ザッバァン!!'], col: '#8fdcff',
  bg(g, W, H, t, k) { bg(g, W, H, '#0a4a7a', '#02142a'); },
  front(g, W, H, t, k, A, tx, ty) {
    im(g, A, W * .84, H * .9 + S(t * 3) * 6, H * .55, {});
    for (let i = 0; i < 18; i++) { const st = .15 + i * .022, u = seg(k, st, st + .12); if (u <= 0 || u >= 1) continue; item(g, 'note', lerp(W * .8, tx + (hs(i) - .5) * 60, u), lerp(H * .4, ty, u) - S(u * Math.PI) * 60, 12, i % 2 ? '#ff9fd0' : '#8fdcff', 0); }
    if (k > .6) { const u = seg(k, .6, .85), x = lerp(W * 1.3, -W * .4, u); g.save(); g.globalAlpha = .92; const gr = g.createLinearGradient(x, 0, x + W, 0); gr.addColorStop(0, '#effcff'); gr.addColorStop(.2, '#5ab8ff'); gr.addColorStop(1, 'rgba(20,70,170,.95)'); g.fillStyle = gr; g.beginPath(); g.moveTo(x + W, H); g.lineTo(x + W, 0); g.quadraticCurveTo(x + W * .2, -20, x, H * .25); g.quadraticCurveTo(x + W * .15, H * .3, x + W * .05, H * .45); g.quadraticCurveTo(x - W * .05, H * .7, x, H); g.fill(); g.restore(); }
  } };
// ---- 19 リリス：こうもりの群れが貫き、魅了の十字斬り ----
BI[19] = { hits: [.2, .3, .4, .5, .8], d: 3.0, words: ['バサッ', 'バサバサ', 'キィッ', 'バサッ', 'おやすみなさい♡'], col: '#ff6bd6',
  bg(g, W, H, t, k) { bg(g, W, H, '#0a0414', '#3a0a3a'); moon(g, W * .5, H * .25, W * .3, '#d8a0ff', .85); },
  front(g, W, H, t, k, A, tx, ty) {
    im(g, A, W * .82, H * .97, H * .6, { glow: '#ff6bd6' });
    for (let w = 0; w < 4; w++) { const u = seg(k, this.hits[w] - .1, this.hits[w] + .04); if (u <= 0 || u >= 1) continue; for (let i = 0; i < 14; i++) item(g, 'bat', lerp(W * 1.1, -W * .2, u) + (hs(i + w * 20) - .5) * 120, ty + (hs(i + 3 + w * 20) - .5) * 160, 12, '#1a0a20', 0); }
    if (k > .62) { const u1 = seg(k, .62, .72), u2 = seg(k, .7, .8); glowLine(g, [[tx - W * .45, ty - H * .3], [lerp(tx - W * .45, tx + W * .45, ease(u1)), lerp(ty - H * .3, ty + H * .3, ease(u1))]], 16, '#ff6bd6'); if (u2 > 0) glowLine(g, [[tx + W * .45, ty - H * .3], [lerp(tx + W * .45, tx - W * .45, ease(u2)), lerp(ty - H * .3, ty + H * .3, ease(u2))]], 16, '#ff6bd6'); }
    if (k > .8) for (let i = 0; i < 12; i++) { const u = seg(k, .8, 1), a = hs(i) * TAU; g.save(); g.globalAlpha = 1 - u; g.fillStyle = '#ff6bd6'; g.font = '900 22px sans-serif'; g.fillText('♥', tx + Co(a) * 120 * u, ty + S(a) * 120 * u); g.restore(); }
  } };
window.BIG_IMPACT = BI;
})();
