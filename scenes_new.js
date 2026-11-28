// 追加キャラ（31〜40）の必殺技シーンと、敵に当たる場面
(function () {
const S = Math.sin, Co = Math.cos, TAU = Math.PI * 2;
const cl = u => Math.max(0, Math.min(1, u)), seg = (p, a, b) => cl((p - a) / (b - a)), lerp = (a, b, u) => a + (b - a) * u;
const ease = k => 1 - (1 - k) * (1 - k), easeIn = k => k * k;
const hs = i => { const x = S(i * 12.9898) * 43758.5453; return x - Math.floor(x); };
const U = window.SCENE_UTIL, SC = window.SCENES, BI = window.BIG_IMPACT || (window.BIG_IMPACT = {});
const { rainOf, teeth, bg, im, ghosts, glowLine, crescent, bolt, item, rainDir, swirlOf, burstOf, spikesUp, moon, runes, clock, gear, beam, geyser, cracks, reticle } = U;

// ---- 小道具 ----
function stars(g, W, H, t, n, spd) { for (let i = 0; i < n; i++) { const x = hs(i) * W, y = (hs(i + 40) * H + t * (spd || 0) * (1 + hs(i + 3))) % H, r = .6 + hs(i + 9) * 1.8; g.globalAlpha = .4 + .6 * Math.abs(S(t * 3 + i)); g.fillStyle = '#fff'; g.fillRect(x, y, r, r); } g.globalAlpha = 1; }
function orb(g, x, y, r, c1, c2) { if (r <= 0) return; g.save(); g.shadowColor = c1; g.shadowBlur = r * .8; const gr = g.createRadialGradient(x - r * .3, y - r * .3, r * .1, x, y, r); gr.addColorStop(0, '#fff'); gr.addColorStop(.35, c1); gr.addColorStop(1, c2); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.restore(); }
function ringE(g, x, y, rx, ry, rot, w, c, a) { g.save(); g.globalAlpha *= a == null ? 1 : a; g.translate(x, y); g.rotate(rot); g.shadowColor = c; g.shadowBlur = 16; g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.ellipse(0, 0, rx, ry, 0, 0, TAU); g.stroke(); g.restore(); }
function windLines(g, W, H, t, col, n, a) { g.save(); g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = 3; g.lineCap = 'round'; for (let i = 0; i < n; i++) { const y = hs(i) * H, x = ((hs(i + 7) * W * 2 + t * 1800 * (1 + hs(i + 2))) % (W * 2)) - W * .5; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 80, y - 30, x + 180, y + S(i) * 20); g.stroke(); } g.restore(); }
function sand(g, W, H, t, a) { g.save(); g.globalAlpha = a; for (let i = 0; i < 90; i++) { const x = ((hs(i) * W * 1.5 + t * 900 * (1 + hs(i + 1))) % (W * 1.5)) - W * .25, y = hs(i + 20) * H + S(t * 4 + i) * 10; g.fillStyle = i % 3 ? '#e8c98a' : '#b88a4a'; g.fillRect(x, y, 6 + hs(i + 4) * 14, 2); } g.restore(); }
function drum(g, x, y, r, c, hit) { g.save(); g.translate(x, y); g.shadowColor = c; g.shadowBlur = hit ? 34 : 10; g.fillStyle = '#7a1414'; g.beginPath(); g.arc(0, 0, r * 1.12, 0, TAU); g.fill(); g.shadowBlur = 0; g.fillStyle = hit ? '#fffbe0' : '#efe2c0'; g.strokeStyle = '#ffd23f'; g.lineWidth = 2.5; g.beginPath(); g.arc(0, 0, r * .86, 0, TAU); g.fill(); g.stroke(); g.fillStyle = '#2a1a0a'; for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; g.beginPath(); g.arc(Co(a) * r * .98, S(a) * r * .98, r * .07, 0, TAU); g.fill(); } g.fillStyle = '#c81e1e'; for (let i = 0; i < 3; i++) { const a = i * TAU / 3 + (hit ? .3 : 0); g.beginPath(); g.arc(Co(a) * r * .3, S(a) * r * .3, r * .2, 0, TAU); g.fill(); g.beginPath(); g.moveTo(Co(a) * r * .3 + Co(a + 1.57) * r * .2, S(a) * r * .3 + S(a + 1.57) * r * .2); g.quadraticCurveTo(Co(a + .9) * r * .7, S(a + .9) * r * .7, Co(a + 1.6) * r * .55, S(a + 1.6) * r * .55); g.lineTo(Co(a) * r * .3, S(a) * r * .3); g.fill(); } if (hit) { g.strokeStyle = '#fff36b'; g.lineWidth = 3; g.beginPath(); g.arc(0, 0, r * 1.5, 0, TAU); g.stroke(); } g.restore(); }
function sfx(g, txt, x, y, size, col, rot, u) { if (u <= 0 || u >= 1) return; const sc = u < .2 ? .5 + u / .2 * .7 : 1.2 - (u - .2) * .2; g.save(); g.translate(x, y); g.rotate(rot); g.scale(sc, sc); g.globalAlpha = u > .7 ? (1 - u) / .3 : 1; g.font = `900 ${size}px "M PLUS Rounded 1c",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.strokeStyle = '#000'; g.lineWidth = size * .2; g.strokeText(txt, 0, 0); g.fillStyle = col; g.fillText(txt, 0, 0); g.restore(); }
function cactus(g, x, base, h, c) { g.save(); g.fillStyle = c; g.strokeStyle = '#1f4a14'; g.lineWidth = 3; const w = h * .22; g.beginPath(); g.roundRect(x - w / 2, base - h, w, h, w / 2); g.fill(); g.stroke(); g.beginPath(); g.roundRect(x - w * 1.6, base - h * .65, w * .6, h * .35, w * .3); g.roundRect(x + w, base - h * .8, w * .6, h * .4, w * .3); g.fill(); g.stroke(); g.restore(); }

// ======== 必殺技シーン ========
// 31 クロッカ：無数の時計が回り、針が止まった瞬間に時が加速する
SC[31] = { sfx: 'チクタク…カチッ!!', f(g, W, H, t, k, img) {
  bg(g, W, H, '#2a1a40', '#6a4a1a');
  for (let i = 0; i < 6; i++) gear(g, W * (i % 2 ? 1.05 : -.05), H * (.1 + i * .17), 50 + i * 6, t * (i % 2 ? 1.5 : -1.5) * (k < .6 ? 1 : 4), '#c9962e');
  for (let i = 0; i < 5; i++) { const a = ease(seg(k, i * .06, .3 + i * .06)); g.save(); g.globalAlpha = a * .8; clock(g, W * (.15 + hs(i) * .7), H * (.12 + hs(i + 5) * .45), 26 + hs(i + 2) * 30, (k < .55 ? t * (8 + i) : 0), '#ffd27a'); g.restore(); }
  im(g, img, W * .5, H * (.92 + S(t * 2) * .01), H * .58, { glow: k > .55 ? '#ffd27a' : null });
  if (k > .55) { const u = seg(k, .55, 1); g.save(); g.globalAlpha = 1 - u; g.strokeStyle = '#fff6c0'; g.lineWidth = 6; g.shadowColor = '#ffd27a'; g.shadowBlur = 30; g.beginPath(); g.arc(W * .5, H * .45, W * u, 0, TAU); g.stroke(); g.restore(); burstOf(g, W * .5, H * .45, u, 30, 'needle', '#ffd27a', 12, W * .7); }
} };
// 32 アメジオン：地面から紫水晶が突き出し、巨兵が拳を振り下ろす
SC[32] = { sfx: 'ゴゴゴゴ…ドォン!!', f(g, W, H, t, k, img) {
  bg(g, W, H, '#0a0614', '#2a1a40'); spikesUp(g, W, H + 10, seg(k, .05, .5), 9, '#5a2a9a', '#c08aff', H * .35);
  const rise = ease(seg(k, 0, .45)), slam = seg(k, .6, .7);
  im(g, img, W * .5, lerp(H * 1.4, H * .95, rise) + (slam > 0 && slam < 1 ? -20 * S(slam * Math.PI) : 0), H * .7, { glow: '#9b5cff', sx: 1 + slam * .05, sy: 1 - slam * .05 });
  if (k > .68) { cracks(g, W * .5, H * .95, seg(k, .68, 1), '#c08aff'); burstOf(g, W * .5, H * .8, seg(k, .68, 1), 26, 'shard', '#e0c8ff', 16, W * .7); }
} };
// 33 ヴェノムーチョ：毒の沼から膨れ上がり、画面ごと飲み込む
SC[33] = { sfx: 'ゴボボボ…バクンッ!!', f(g, W, H, t, k, img) {
  bg(g, W, H, '#0a1a04', '#2a4a0a');
  for (let i = 0; i < 14; i++) { const u = (t * .5 + hs(i)) % 1; g.save(); g.globalAlpha = .6 * (1 - u); g.fillStyle = '#9bff3a'; g.beginPath(); g.arc(hs(i + 3) * W, H - u * H * .8, 6 + hs(i) * 14, 0, TAU); g.fill(); g.restore(); }
  const grow = ease(seg(k, 0, .55)); im(g, img, W * .5, H * .98, H * lerp(.45, .85, grow), { sx: 1 + S(t * 9) * .04, sy: 1 - S(t * 9) * .04, glow: '#9bff3a' });
  if (k > .6) { const u = ease(seg(k, .6, .78)); teeth(g, W, H * .5, lerp(H * .6, 0, u), 9, '#f0ffd8'); if (k > .78) burstOf(g, W * .5, H * .5, seg(k, .78, 1), 30, 'bubble', '', 14, W * .7); }
} };
// 34 ライジン：雷太鼓を打ち鳴らし、天から雷が降り注ぐ
SC[34] = { sfx: 'ドンドンドン…ゴロゴロピシャーン!!', f(g, W, H, t, k, img) {
  bg(g, W, H, '#0a0a1a', '#2a2a4a');
  for (let i = 0; i < 6; i++) { g.save(); g.globalAlpha = .7; g.fillStyle = '#1a1a2a'; g.beginPath(); g.ellipse(W * hs(i) + S(t + i) * 20, H * .08 + hs(i + 2) * 40, 120, 40, 0, 0, TAU); g.fill(); g.restore(); }
  const cx = W * .5, cy = H * .5, R = W * .4;
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + t * .5, beat = Math.floor(k * 16) % 8 === i && k < .6; drum(g, cx + Co(a) * R, cy + S(a) * R * .7, 22 * (beat ? 1.25 : 1), '#ffe14a', beat); }
  im(g, img, cx, H * .92, H * .6, { glow: '#ffe14a' });
  if (k > .55) for (let i = 0; i < 9; i++) { if (hs(i + Math.floor(t * 20)) < .5) bolt(g, W * hs(i + 1), -10, W * (.2 + hs(i + 4) * .6), H * (.4 + hs(i) * .5), i % 2 ? '#ffe14a' : '#fff', i + Math.floor(t * 20), 5); }
} };
// 35 サンドシーカー：砂嵐にまぎれて、残像が十字に斬り抜ける
SC[35] = { sfx: 'ザァァ…シュッ!!', f(g, W, H, t, k, img) {
  bg(g, W, H, '#c88a3a', '#6a3a1a'); sand(g, W, H, t, .8);
  if (k < .4) im(g, img, W * .5, H * .95, H * .6, { a: 1 - seg(k, .3, .4) });
  else if (k < .7) { const u = seg(k, .4, .55), v = seg(k, .55, .7); if (u < 1) ghosts(g, img, lerp(-W * .2, W * 1.2, ease(u)), H * .8, H * .5, -60, 0, 5); else ghosts(g, img, lerp(W * 1.2, -W * .2, ease(v)), H * .95, H * .5, 60, 0, 5, { flip: true }); }
  if (k > .5) glowLine(g, [[0, H * .2], [W * ease(seg(k, .5, .58)), H * .2 + H * .6 * ease(seg(k, .5, .58))]], 14, '#ff6a3a');
  if (k > .65) glowLine(g, [[W, H * .2], [W - W * ease(seg(k, .65, .73)), H * .2 + H * .6 * ease(seg(k, .65, .73))]], 14, '#ffcf8a');
  if (k > .75) im(g, img, W * .5, H * .98, H * .6, { glow: '#ff6a3a', a: seg(k, .75, .85) });
} };
// 36 アストラル：星界の門が開き、惑星が軌道を描いて集まり巨大なオーブになる
SC[36] = { sfx: 'ゴォォォ…ビッグバン!!', f(g, W, H, t, k, img) {
  bg(g, W, H, '#05021a', '#1a0a4a', '#3a1a6a'); stars(g, W, H, t, 80, 10);
  const cx = W * .5, cy = H * .36;
  for (let i = 0; i < 4; i++) ringE(g, cx, cy, W * (.2 + i * .08), W * (.06 + i * .025), .3 + i * .2, 2, '#d6b8ff', .6);
  for (let i = 0; i < 6; i++) { const a = t * (1 + i * .2) + i, pull = ease(seg(k, .3, .7)), r = W * (.2 + i * .05) * (1 - pull); orb(g, cx + Co(a) * r, cy + S(a) * r * .35, 8 + i * 2, ['#6b8aff', '#b67bff', '#ff8ad6', '#8fdcff', '#ffd27a', '#9b5cff'][i], '#1a0a4a'); }
  orb(g, cx, cy, W * .2 * ease(seg(k, .4, .85)), '#b67bff', '#2a0a6a');
  im(g, img, W * .5, H * 1.02, H * .55, { glow: '#9b8aff' });
  if (k > .85) { const u = seg(k, .85, 1); g.save(); g.globalAlpha = (1 - u) * .8; g.fillStyle = '#e0d0ff'; g.beginPath(); g.arc(cx, cy, W * (.2 + u), 0, TAU); g.fill(); g.restore(); }
} };
// 37 クラマ：黒い羽が舞う中、大うちわで神風を起こす
SC[37] = { sfx: 'カァーッ!! ビュオオオ!!', f(g, W, H, t, k, img) {
  bg(g, W, H, '#7a0a0a', '#2a0404'); moon(g, W * .75, H * .2, W * .18, '#fff3c0', .9);
  swirlOf(g, W * .5, H * .45, k, 30, 'feather', '#2a2a3a', 12, W * .7, 6);
  const fan = k > .45 ? S(seg(k, .45, .6) * Math.PI) : 0;
  im(g, img, W * .5 - fan * 20, H * .95, H * .65, { rot: -fan * .08 });
  if (k > .5) { windLines(g, W, H, t, '#ffffff', 26, .7 * (1 - seg(k, .9, 1))); for (let i = 0; i < 3; i++) crescent(g, W * .3, H * (.35 + i * .15), W * (.3 + i * .05), -2, -2 + 2.4 * ease(seg(k, .5 + i * .07, .65 + i * .07)), 20, '#eafff0', 1 - seg(k, .85, 1)); }
} };
// 38 マリンドラコ：海から舞い上がり、癒やしの大波を呼ぶ
SC[38] = { sfx: 'ザバァァン…キラキラ', f(g, W, H, t, k, img) {
  bg(g, W, H, '#8fe0ff', '#1a6ad0', '#082a6a');
  for (let i = 0; i < 4; i++) { g.save(); g.globalAlpha = .35; g.fillStyle = i % 2 ? '#3fa9ff' : '#bfe9ff'; g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += 16) g.lineTo(x, H * (.78 + i * .05) + S(x * .025 + t * 3 + i) * 14); g.lineTo(W, H); g.fill(); g.restore(); }
  const up = ease(seg(k, 0, .45)); im(g, img, W * .5, lerp(H * 1.4, H * .82, up) + S(t * 3) * 8, H * .6, { glow: '#bfe9ff' });
  if (k > .3) burstOf(g, W * .5, H * .85, seg(k, .3, .8), 30, 'bubble', '', 12, W * .6);
  if (k > .55) { for (let i = 0; i < 16; i++) { const u = (seg(k, .55, 1) + hs(i)) % 1; g.save(); g.globalAlpha = 1 - u; g.fillStyle = '#c8ffd8'; g.shadowColor = '#7affb0'; g.shadowBlur = 12; g.font = '900 20px sans-serif'; g.fillText('+', hs(i + 1) * W, H - u * H); g.restore(); } }
} };
// 39 トゲトゲン：サボテン林がそろって、千本のトゲを撃ち出す
SC[39] = { sfx: 'ムキッ…ズドドドド!!', f(g, W, H, t, k, img) {
  bg(g, W, H, '#ffb36b', '#d84a2a', '#5a1a1a'); g.save(); g.fillStyle = '#ffe08a'; g.beginPath(); g.arc(W * .5, H * .55, W * .25, 0, TAU); g.fill(); g.restore();
  g.fillStyle = '#c88a4a'; g.fillRect(-10, H * .82, W + 20, H * .2);
  for (let i = 0; i < 5; i++) cactus(g, W * (.08 + i * .21), H * .84, H * (.15 + hs(i) * .1) * ease(seg(k, i * .05, .3 + i * .05)), '#4a9a2a');
  const pump = k > .4 && k < .5 ? S(seg(k, .4, .5) * Math.PI) : 0; im(g, img, W * .5, H * .9, H * .6, { sx: 1 + pump * .1, sy: 1 - pump * .06 });
  if (k > .5) burstOf(g, W * .5, H * .55, seg(k, .5, 1), 70, 'needle', '#8be36b', 10, W * 1.1);
} };
// 40 コスモ：宇宙を駆け抜け、星の輪をまとって修理ビーム
SC[40] = { sfx: 'ピピッ…ギュイーン!!', f(g, W, H, t, k, img) {
  bg(g, W, H, '#02051a', '#0a1a4a'); stars(g, W, H, t, 70, 300);
  orb(g, W * .82, H * .15, 34, '#ffd27a', '#8a5a1a'); ringE(g, W * .82, H * .15, 58, 14, -.3, 4, '#ffe9a0', .9); orb(g, W * .15, H * .3, 18, '#b67bff', '#2a0a6a');
  const fly = ease(seg(k, 0, .4)); im(g, img, lerp(-W * .3, W * .5, fly), H * (.85 + S(t * 3) * .02), H * .55, { rot: (1 - fly) * .3 });
  for (let i = 0; i < 3; i++) ringE(g, W * .5, H * .6, W * (.3 + i * .06), W * (.08 + i * .02), S(t + i) * .2, 4, i % 2 ? '#5ac8ff' : '#fff', seg(k, .3 + i * .05, .5 + i * .05));
  if (k > .6) { const u = seg(k, .6, .7); beam(g, W * .5, H * .4, lerp(W * .5, -40, u), H * .4, 60 * (1 - seg(k, .92, 1)), '#5ac8ff'); burstOf(g, W * .5, H * .4, seg(k, .6, 1), 24, 'needle', '#ffe14a', 8, W * .6); }
} };

// 41 カオス・ゼノン：雷雲の下、五つの属性の玉が回り、胸の結晶に集まって解き放たれる
SC[41] = { sfx: 'ゴゴゴゴ……ズドォォン!!', f(g, W, H, t, k, img) {
  bg(g, W, H, '#05000a', '#2a0610', '#0a0004'); for (let i = 0; i < 10; i++) { g.save(); g.globalAlpha = .7; g.fillStyle = '#14080e'; g.beginPath(); g.ellipse(W * hs(i) + S(t + i) * 30, H * .08 + hs(i + 2) * 60, 160, 50, 0, 0, TAU); g.fill(); g.restore(); }
  if (hs(Math.floor(t * 12)) > .75) bolt(g, W * hs(Math.floor(t * 12) + 1), -10, W * hs(Math.floor(t * 12) + 2), H * .4, '#d6a8ff', Math.floor(t * 12), 3);
  const rise = ease(seg(k, 0, .35)); im(g, img, W * .5, lerp(H * 1.25, H * .96, rise), H * .7, { glow: '#ff2a5a' });
  const cols = ['#ff5a1a', '#3fa9ff', '#6ad04a', '#ffd23f', '#b67bff'], cx = W * .5, cy = H * .5, pull = ease(seg(k, .4, .75));
  for (let i = 0; i < 5; i++) { const a = i / 5 * TAU + t * 2, r = W * .42 * (1 - pull); g.save(); g.shadowColor = cols[i]; g.shadowBlur = 30; g.fillStyle = cols[i]; g.beginPath(); g.arc(cx + Co(a) * r, cy + S(a) * r * .5, 14 + 6 * S(t * 8 + i), 0, TAU); g.fill(); g.restore(); }
  if (k > .75) { const u = seg(k, .75, 1); g.save(); g.globalAlpha = 1 - u; for (let i = 0; i < 5; i++) { g.strokeStyle = cols[i]; g.lineWidth = 6; g.shadowColor = cols[i]; g.shadowBlur = 20; g.beginPath(); g.arc(cx, cy, W * (.1 + u * (1 + i * .15)), 0, TAU); g.stroke(); } g.restore(); }
} };

// ======== ★3の「敵に当たる場面」（基本の振り付けを使う） ========
const IMP = window.IMP_TABLE;
if (IMP) Object.assign(IMP, { 32: ['rain', 'shard', '#c08aff'], 33: ['bite', null, '#9bff3a'], 39: ['rain', 'needle', '#8be36b'], 40: ['beamDown', null, '#5ac8ff'],
  31: ['clock', null, '#ffd27a'], 34: ['zap', null, '#ffe14a'], 35: ['xslash', null, '#ff6a3a'], 36: ['meteor', null, '#9b5cff'], 37: ['storm', 'feather', '#eafff0'], 38: ['beam', null, '#5ac8ff'] });

// ======== ★4・★5専用の振り付け ========
// 31 クロッカ：時を止めて連続で斬り、針が動き出した瞬間に全部当たる
BI[31] = { hits: [.66, .7, .74, .78, .82], d: 2.8, words: ['カチッ', 'カチッ', 'カチッ', 'チクタク', 'ドドドォン!!'], col: '#ffd27a',
  bg(g, W, H, t, k) { const frozen = k > .2 && k < .62; bg(g, W, H, frozen ? '#3a3a4a' : '#2a1a40', frozen ? '#6a6a7a' : '#6a4a1a'); for (let i = 0; i < 4; i++) gear(g, W * (i % 2 ? 1.05 : -.05), H * (.15 + i * .25), 60, frozen ? 1 : t * 2 * (i % 2 ? 1 : -1), '#c9962e'); },
  front(g, W, H, t, k, A, tx, ty) {
    const frozen = k > .2 && k < .62; g.save(); g.globalAlpha = .85 * (1 - seg(k, .85, 1)); clock(g, tx, ty, W * .38, frozen ? 7 : t * 10, '#ffd27a'); g.restore();
    if (frozen) { sfx(g, 'ストップ', W * .5, H * .15, 40, '#ffd27a', -.05, seg(k, .2, .45)); const n = Math.floor(seg(k, .25, .6) * 6); for (let i = 0; i < n; i++) { const a = -1.2 + i * .5; glowLine(g, [[tx - Co(a) * W * .4, ty - S(a) * W * .4], [tx + Co(a) * W * .4, ty + S(a) * W * .4]], 8, '#fff6c0'); } ghosts(g, A, lerp(W * .9, W * .2, (k * 6) % 1), H * .9, H * .45, 40, 0, 3, { flip: true }); }
    else if (k < .2) im(g, A, lerp(W * 1.2, W * .78, ease(seg(k, 0, .2))), H * .98, H * .5, { flip: true });
    else { im(g, A, W * .8, H * .98, H * .5, { flip: true, glow: '#ffd27a' }); burstOf(g, tx, ty, seg(k, .66, 1), 40, 'needle', '#ffd27a', 12, W * .7); }
  } };
// 34 ライジン：雷太鼓を連打するたびに雷が落ち、最後に巨大な雷柱
BI[34] = { hits: [.2, .3, .4, .5, .6, .82], d: 3.0, words: ['ドン', 'ピシャ', 'ドン', 'ゴロッ', 'ドドン', 'ピシャァァン!!'], col: '#ffe14a',
  bg(g, W, H, t, k) { bg(g, W, H, '#05050f', '#1a1a3a'); for (let i = 0; i < 5; i++) { g.save(); g.globalAlpha = .8; g.fillStyle = '#12122a'; g.beginPath(); g.ellipse(W * hs(i) + S(t + i) * 30, 30 + hs(i + 2) * 40, 150, 50, 0, 0, TAU); g.fill(); g.restore(); } },
  front(g, W, H, t, k, A, tx, ty) {
    im(g, A, W * .8, H * .98, H * .5, { flip: true, glow: '#ffe14a' });
    for (let i = 0; i < 5; i++) { drum(g, W * (.62 + Co(i / 5 * TAU + 1) * .18), H * (.55 + S(i / 5 * TAU + 1) * .1), 18, '#ffe14a', Math.abs(k - this.hits[i]) < .04); const u = seg(k, this.hits[i] - .02, this.hits[i] + .08); if (u > 0 && u < 1) bolt(g, tx + (hs(i) - .5) * 160, -10, tx + (hs(i + 3) - .5) * 60, ty + (hs(i + 6) - .5) * 60, '#fff36b', i + Math.floor(t * 30), 6); }
    if (k > .76) { const u = seg(k, .76, .84); beam(g, tx, -40, tx, lerp(-40, H, u), 120 * (1 - seg(k, .92, 1)), '#ffe14a'); for (let i = 0; i < 8; i++) bolt(g, tx, ty, tx + Co(i) * W * .5, ty + S(i) * H * .4, '#fff', i + Math.floor(t * 20), 3); }
  } };
// 35 サンドシーカー：砂の竜巻で敵を浮かせ、四方八方から斬り刻む
BI[35] = { hits: [.3, .36, .42, .48, .54, .6, .8], d: 3.0, words: ['シュッ', 'ザッ', 'シュッ', 'ザシュ', 'ズバッ', 'シュン', '…砂に還れ'], col: '#ffcf8a',
  bg(g, W, H, t, k) { bg(g, W, H, '#c88a3a', '#5a2a0a'); sand(g, W, H, t, .9); },
  front(g, W, H, t, k, A, tx, ty) {
    g.save(); g.globalAlpha = .7 * (1 - seg(k, .85, 1)); for (let i = 0; i < 40; i++) { const a = hs(i) * TAU + t * 8, r = 40 + hs(i + 3) * W * .3, y = ty + 80 - (hs(i + 5) * H * .6); g.fillStyle = i % 2 ? '#e8c98a' : '#b88a4a'; g.fillRect(tx + Co(a) * r * (1 - (ty + 80 - y) / H * .5), y, 10, 3); } g.restore();
    this.hits.slice(0, 6).forEach((h, i) => { const u = seg(k, h - .04, h + .03); if (u > 0) { const a = hs(i * 3) * TAU; g.save(); g.globalAlpha = 1 - seg(k, h + .05, h + .15); glowLine(g, [[tx - Co(a) * W * .45, ty - S(a) * W * .45], [tx - Co(a) * W * .45 + Co(a) * W * .9 * ease(u), ty - S(a) * W * .45 + S(a) * W * .9 * ease(u)]], 10, i % 2 ? '#ff6a3a' : '#ffcf8a'); g.restore(); if (u < 1) ghosts(g, A, tx + Co(a) * W * .3 * (u * 2 - 1), ty + 60, H * .35, -Co(a) * 30, 0, 3, { flip: Co(a) < 0 }); } });
    if (k > .62) { im(g, A, W * .2, H * .98, H * .5, { a: seg(k, .62, .7) }); if (k > .78) { glowLine(g, [[W, ty - H * .2], [lerp(W, 0, ease(seg(k, .78, .84))), ty + H * .15]], 18, '#ff5a2a'); burstOf(g, tx, ty, seg(k, .8, 1), 30, 'spore', '#e8c98a', 12, W * .6); } }
  } };
// 36 アストラル：惑星を次々にぶつけ、最後は星界のビッグバン
BI[36] = { hits: [.25, .35, .45, .55, .85], d: 3.2, words: ['ドォン', 'ズドン', 'ドゴォ', 'ズゥン', 'ビッグバン!!'], col: '#c9a7ff',
  bg(g, W, H, t, k) { bg(g, W, H, '#02010a', '#140a3a', '#2a1060'); stars(g, W, H, t, 90, 20); },
  front(g, W, H, t, k, A, tx, ty) {
    im(g, A, W * .82, H * .98, H * .55, { flip: true, glow: '#9b8aff' }); ringE(g, tx, ty, W * .4, W * .1, -.2, 3, '#d6b8ff', .5 * (1 - seg(k, .7, .8)));
    const cols = ['#6b8aff', '#ff8ad6', '#ffd27a', '#8fdcff'];
    this.hits.slice(0, 4).forEach((h, i) => { const u = seg(k, h - .12, h); if (u > 0 && u < 1) { const a = -2.2 + i * .9; orb(g, lerp(tx + Co(a) * W * .8, tx, easeIn(u)), lerp(ty + S(a) * H * .6, ty, easeIn(u)), 22 + i * 4, cols[i], '#1a0a4a'); } else if (u >= 1) burstOf(g, tx, ty, seg(k, h, h + .15), 14, 'spore', cols[i], 10, W * .4); });
    if (k > .6) { const u = seg(k, .6, .82); orb(g, tx, ty, W * .3 * ease(u) * (k < .85 ? 1 : 1 - seg(k, .85, .9)), '#b67bff', '#2a0a6a'); }
    if (k > .85) { const u = seg(k, .85, 1); g.save(); g.globalAlpha = 1 - u; g.fillStyle = '#f0e8ff'; g.shadowColor = '#b67bff'; g.shadowBlur = 60; g.beginPath(); g.arc(tx, ty, W * (.1 + u * 1.2), 0, TAU); g.fill(); g.restore(); burstOf(g, tx, ty, u, 40, 'shard', '#d6b8ff', 12, W); }
  } };
// 37 クラマ：うちわで竜巻を起こして敵を巻き上げ、たたきつける
BI[37] = { hits: [.3, .4, .5, .6, .84], d: 3.0, words: ['ビュオッ', 'ゴォッ', 'ビュウ', 'ゴォォ', 'ドッシャァ!!'], col: '#eafff0',
  bg(g, W, H, t, k) { bg(g, W, H, '#8a1a0a', '#2a0404'); moon(g, W * .2, H * .15, W * .12, '#fff3c0', .8); windLines(g, W, H, t, '#ffffff', 20, .4); },
  front(g, W, H, t, k, A, tx, ty) {
    const sw = k < .3 ? S(seg(k, .15, .3) * Math.PI) : 0; im(g, A, W * .82, H * .98, H * .55, { flip: true, rot: sw * .1 });
    if (k > .2 && k < .8) { g.save(); g.globalAlpha = .75; for (let i = 0; i < 9; i++) { const y = H * (.95 - i * .1), r = 20 + i * 14; ringE(g, tx + S(t * 6 + i) * 10, y, r, r * .25, 0, 4, '#eafff0', .8); } g.restore(); swirlOf(g, tx, ty, k, 24, 'feather', '#2a2a3a', 11, W * .4, 10); }
    if (k > .62 && k < .84) { const u = seg(k, .62, .84); sfx(g, '大天狗', W * .5, H * .12, 40, '#ff6a3a', -.05, u); }
    if (k > .84) { cracks(g, tx, H * .9, seg(k, .84, 1), '#eafff0'); burstOf(g, tx, H * .85, seg(k, .84, 1), 30, 'feather', '#2a2a3a', 12, W * .6); }
  } };
// 38 マリンドラコ：大波の中を駆け抜け、角で突き上げる
BI[38] = { hits: [.35, .45, .55, .8], d: 2.8, words: ['ザバッ', 'ザザァ', 'ドドッ', 'ザッパーン!!'], col: '#8fdcff',
  bg(g, W, H, t, k) { bg(g, W, H, '#5ac8ff', '#0a3a8a'); for (let i = 0; i < 3; i++) { g.save(); g.globalAlpha = .4; g.fillStyle = '#bfe9ff'; g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += 16) g.lineTo(x, H * (.8 + i * .06) + S(x * .03 + t * 5 + i) * 12); g.lineTo(W, H); g.fill(); g.restore(); } },
  front(g, W, H, t, k, A, tx, ty) {
    const wv = ease(seg(k, .2, .6)); g.save(); g.globalAlpha = .8 * (1 - seg(k, .7, .8)); g.fillStyle = '#3fa9ff'; g.shadowColor = '#bfe9ff'; g.shadowBlur = 30; g.beginPath(); const x0 = lerp(W * 1.2, -W * .3, wv); g.moveTo(x0 + W * .6, H); g.quadraticCurveTo(x0 + W * .4, H * .1, x0, H * .3); g.quadraticCurveTo(x0 + W * .15, H * .6, x0 + W * .1, H); g.fill(); g.restore();
    if (k < .65) ghosts(g, A, lerp(W * 1.2, W * .55, ease(seg(k, .1, .5))), H * .8, H * .45, 50, 0, 4, { flip: true });
    else { const u = seg(k, .65, .8); im(g, A, lerp(W * .7, tx + 40, ease(u)), lerp(H * .95, ty + H * .1, ease(u)), H * .5, { flip: true, rot: -u * .4, glow: '#bfe9ff' }); }
    if (k > .8) { beam(g, tx, H + 20, tx, lerp(H, -40, ease(seg(k, .8, .86))), 110 * (1 - seg(k, .92, 1)), '#5ac8ff'); burstOf(g, tx, ty, seg(k, .8, 1), 30, 'bubble', '', 12, W * .7); }
  } };
})();
