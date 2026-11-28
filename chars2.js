// キャラ 16〜30（chars.js のヘルパーを使う）
(function () {
const H = window.__CH_HELP, CH = window.CHARS;
const { TAU, OUT, cl, lerp, seg, S, Co, dc, el, pl, ln, pth, P, lg, rg, glow, nog, shad, alpha, eye, lo, limb2, trail, blade, animeHead, insectWing, batWing, feather, rockShape, moss, leaf, flameLick } = H;
let c;
const use = f => function (t, k, p, w) { c = H.c; f(t, k, p, w); };

// 16 深海の歌姫 セイレーン
CH[16] = { h: 84, ic: [2, -64, 14], draw: use((t, k, p, w) => {
  const at = k !== 'idle' && k !== 'hit';
  shad(14); c.translate(0, -4 + S(t * 1.8) * 3);
  const sw = S(t * 2.2) * 6;
  // 尾ひれ
  P(lg(10, -10, 30, 6, 'rgba(200,250,255,.9)', 'rgba(90,190,240,.7)'), () => { c.moveTo(12 + sw, -4); c.quadraticCurveTo(28 + sw, -18, 30 + sw, -2); c.quadraticCurveTo(30 + sw, 10, 14 + sw, 2); c.closePath(); }, .9, '#3a8ac8');
  for (let i = 0; i < 4; i++) ln(14 + sw, -2, 26 + sw, -12 + i * 6, .6, 'rgba(60,140,200,.7)');
  // 魚の尾（うろこ）
  P(lg(-10, -36, 10, 0, '#5fe0f0', '#1f8fd0', '#1a5aa8'), () => { c.moveTo(-7, -36); c.quadraticCurveTo(-14, -14, 0 + sw * .5, -6); c.quadraticCurveTo(10 + sw, 0, 14 + sw, -2); c.quadraticCurveTo(8, -12, 7, -36); c.closePath(); }, 1.1);
  c.save(); c.beginPath(); c.moveTo(-7, -36); c.quadraticCurveTo(-14, -14, 0 + sw * .5, -6); c.quadraticCurveTo(10 + sw, 0, 14 + sw, -2); c.quadraticCurveTo(8, -12, 7, -36); c.closePath(); c.clip();
  c.strokeStyle = 'rgba(220,255,255,.55)'; c.lineWidth = .7; for (let r = 0; r < 8; r++) for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(-8 + i * 5 + (r % 2) * 2.5 + r * .4 * sw * .1, -34 + r * 4.2, 2.4, 0, Math.PI); c.stroke(); }
  c.restore();
  P(lg(-10, -20, 0, -10, 'rgba(190,245,255,.8)', 'rgba(80,180,240,.5)'), () => { c.moveTo(-8, -22); c.quadraticCurveTo(-18, -18, -16, -10); c.quadraticCurveTo(-10, -14, -6, -14); c.closePath(); }, .7, '#3a8ac8');
  // 上半身
  P('#ffe6d5', () => { c.moveTo(-6, -36); c.lineTo(-5, -52); c.lineTo(5, -52); c.lineTo(7, -36); c.closePath(); }, .9);
  for (const x of [-2, 3.5]) { P(lg(0, -50, 0, -44, '#fff0fa', '#c8a0d8'), () => { c.ellipse(x, -47, 3.6, 3, 0, 0, TAU); }, .7); for (let i = 0; i < 3; i++) ln(x - 2 + i * 2, -49.5, x - 1 + i * 1, -45, .4, '#a880b8'); }
  for (let i = 0; i < 7; i++) dc(-4 + i * 1.5, -51 + Math.abs(i - 3) * .4, .7, '#fff');
  const ar = at ? w : 0;
  const [hx, hy] = limb2(4, -50, lerp(1.4, -.5, ar), 8, lerp(1.9, -.4, ar), 8, 2.2, '#ffe6d5', 2);
  limb2(-4, -50, 2.0 + (k === 'waza' ? -2.6 * w : 0), 8, 2.4 + (k === 'waza' ? -2.4 * w : 0), 7, 2.2, '#ffe6d5', 2);
  if (at) { c.save(); glow('#8fdcff', 14); dc(hx + 2, hy, 2 + w * 3, '#e8fbff'); c.restore(); }
  animeHead(1, -59, 8, { t, hair: '#5ee0ee', hairDark: '#2aa8d0', eye: '#2a8ad8', back: true, long: 4.4, flower: '#d0b8ff', fin: '#6fd0f0', seed: 3 });
  c.save(); c.globalAlpha = .75; for (let i = 0; i < 5; i++) { const ph = (t * .5 + i / 5) % 1; el(-18 + i * 9 + S(t * 2 + i) * 2, -10 - ph * 64, 1.6 + (i % 3), 1.6 + (i % 3), 0, 'rgba(200,240,255,.3)', '#bfefff', .8); } c.restore();
  if (k === 'waza') { c.save(); glow('#ff9fd0', 10); c.fillStyle = '#ff9fd0'; c.font = '900 11px sans-serif'; for (let i = 0; i < 3; i++) { const ph = (t * 1.2 + i / 3) % 1; c.globalAlpha = 1 - ph; c.fillText(i % 2 ? '♫' : '♪', 8 + ph * 22, -58 - ph * 22 + i * 6); } c.restore(); }
}) };
// 17 胞子の王 マッシュ
CH[17] = { h: 70, ic: [0, -40, 24], draw: use((t, k, p, w) => {
  const at = k !== 'idle' && k !== 'hit';
  shad(20);
  const hop = Math.abs(S(t * 3)) * 3, sq = k === 'atk' ? 1 - w * .2 : k === 'waza' ? 1 + S(p * 20) * .08 : 1 + S(t * 6) * .03;
  c.translate(0, -hop); c.scale(1 / sq, sq);
  // 体（ふわふわ）
  P(lg(0, -34, 0, 0, '#f6ead2', '#d6bf98'), () => { c.moveTo(-13, -30); c.quadraticCurveTo(-18, -8, -15, 0); for (let i = 0; i < 7; i++) { c.lineTo(-12 + i * 4.4, -2.5); c.lineTo(-10 + i * 4.4, 1); } c.quadraticCurveTo(18, -8, 13, -30); c.closePath(); }, 1.2);
  c.strokeStyle = 'rgba(150,120,80,.5)'; c.lineWidth = .7; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(-10 + i * 4, -14); c.lineTo(-11 + i * 4, -6); c.stroke(); }
  for (const [x, a, up] of [[-15, -.6, 0], [15, .6, at ? w * 7 : 0]]) P('#f2e2c4', () => { c.ellipse(x + Math.sign(x) * 2, -16 - up, 5, 3, a, 0, TAU); }, .9);
  P('#1a140e', () => { c.ellipse(1, -24, 10, 8, 0, 0, TAU); }, .6);
  eye(-2.5, -25, 2.6, '#ffe14a'); eye(5.5, -25, 2.6, '#ffe14a');
  // かさ
  const puff = k === 'waza' ? w * 4 : 0;
  P(lg(0, -42, 0, -30, '#e6d2b0', '#b89870'), () => { c.ellipse(0, -31, 28 + puff, 5, 0, 0, TAU); }, 1);
  c.strokeStyle = 'rgba(120,90,60,.6)'; c.lineWidth = .6; for (let i = 0; i < 12; i++) { c.beginPath(); c.moveTo(0, -31); c.lineTo(-26 + i * 4.7, -28); c.stroke(); }
  P(lg(-20, -66, 20, -30, '#ff6a5a', '#d42a20', '#8a1410'), () => { c.moveTo(-30 - puff, -32); c.bezierCurveTo(-32 - puff, -60 - puff, 32 + puff, -60 - puff, 30 + puff, -32); c.quadraticCurveTo(0, -38, -30 - puff, -32); c.closePath(); }, 1.5);
  for (const [x, y, r] of [[-17, -44, 5.5], [0, -54, 6.5], [16, -45, 5], [-5, -40, 3], [24, -36, 3], [-25, -36, 3.2], [8, -42, 2.6], [-12, -54, 3]]) P('#fbf1e0', () => { c.ellipse(x, y - puff * .6, r, r * .72, 0, 0, TAU); }, .6, '#c8a070');
  alpha(.35, () => { el(-10, -56 - puff, 10, 3, -.3, '#fff'); });
  if (at) { c.save(); c.globalAlpha = .7; for (let i = 0; i < 8; i++) { const ph = (t * 1.3 + i / 8) % 1; dc(-22 + i * 6, -60 - ph * 22, 2 * (1 - ph) + .5, i % 2 ? '#e9d38a' : '#d6b8ff'); } c.restore(); }
}) };
// 18 偵察機 ピコ
CH[18] = { h: 74, ic: [2, -38, 20], draw: use((t, k, p, w) => {
  const at = k !== 'idle' && k !== 'hit';
  shad(14); c.translate(0, -30 + S(t * 2.6) * 4); c.rotate(S(t * 1.3) * .06 - (k === 'atk' ? w * .15 : 0));
  const wh = lg(-16, -18, 16, 18, '#ffffff', '#d8e0e8', '#9aa4b0');
  // プロペラ
  lo(0, -21, 0, -31, 2, '#9aa4b0'); P('#6a747e', () => { c.rect(-3, -24, 6, 4); }, .8);
  c.save(); c.translate(0, -32); c.scale(1, .22); const pa = t * 30;
  c.strokeStyle = OUT; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, 24, 0, TAU); c.stroke(); c.strokeStyle = '#e0e6ec'; c.lineWidth = 4; c.stroke();
  for (let i = 0; i < 3; i++) { const a = pa + i * 2.09; ln(0, 0, Co(a) * 23, S(a) * 23, 3, '#8a949e'); }
  alpha(.25, () => { c.beginPath(); c.arc(0, 0, 23, 0, TAU); c.fillStyle = '#fff'; c.fill(); }); c.restore();
  dc(0, -32, 2.4, '#6a747e');
  // 横のポッド
  for (const [x, ph] of [[-22, 0], [22, 1]]) { c.save(); c.translate(x, 8 + S(t * 3 + ph) * 2); c.rotate(x > 0 ? -.35 : .35); lo(0, -10, x > 0 ? -6 : 6, -14, 2, '#9aa4b0'); P(wh, () => { c.ellipse(0, 0, 5, 9, 0, 0, TAU); }, 1); P('#5a646e', () => { c.ellipse(0, 9, 3.4, 2, 0, 0, TAU); }, .7); c.save(); glow('#4cf', 12); el(0, 12, 2, 3 + S(t * 20), 0, 'rgba(140,230,255,.85)'); c.restore(); c.restore(); }
  // 本体
  P(wh, () => { c.arc(0, 0, 22, 0, TAU); }, 1.4);
  ln(-21, 7, 21, 7, .9, '#8a949e'); ln(-12, 7, -12, 18, .8, '#8a949e'); dc(-16, 13, 1.8, '#9aa4b0'); dc(16, 12, 1.4, '#4cf');
  alpha(.6, () => el(-9, -13, 7, 3.5, -.5, '#fff'));
  // 顔の画面
  P('#0a1424', () => { c.ellipse(3, -2, 14, 10.5, 0, 0, TAU); }, 1.8);
  pth(null, '#3a4a5a', 1, () => { c.ellipse(3, -2, 12.5, 9, 0, 0, TAU); });
  const blink = (t % 3.1) < .12, fl = at ? 1 + w : 1, ecol = k === 'waza' ? '#ff5a6a' : '#4cf';
  c.save(); glow(ecol, 12 * fl); c.fillStyle = ecol;
  for (const ex of [-3, 8]) { if (blink) c.fillRect(ex - 3, -2, 6, 1.6); else { for (let yy = 0; yy < 3; yy++) for (let xx = 0; xx < 3; xx++) c.fillRect(ex - 3 + xx * 2.1, -7 + yy * 2.6, 1.8, 2.2); c.fillStyle = '#dff'; c.fillRect(ex - 1, -6.5, 1.6, 1.8); c.fillStyle = ecol; } }
  c.restore();
  alpha(.2, () => { for (let i = 0; i < 5; i++) ln(-8, -8 + i * 3, 14, -8 + i * 3, .4, '#4cf'); });
  // アーム
  const [ax, ay] = limb2(12, 15, .9 - (at ? w * .9 : 0), 7, .4 - (at ? w * .6 : 0), 8, 3, '#9aa4b0', 2.6);
  P('#5a646e', () => { c.arc(ax, ay, 2.4, 0, TAU); }, .7);
}) };
// 19 夜魔の姫 リリス
CH[19] = { h: 86, ic: [3, -68, 14], draw: use((t, k, p, w) => {
  const at = k !== 'idle' && k !== 'hit';
  shad(12); c.translate(0, -6 + S(t * 1.7) * 3);
  const spread = k === 'waza' ? w * .5 : 0, flap = S(t * 3) * .15;
  batWing(-2, -52, -.3 + flap - spread, 1.15, lg(-30, -30, 0, 0, '#5a1aa0', '#2a0a4a'), '#b07bff', 'rgba(220,180,255,.3)');
  // しっぽ
  const tx = -18 + S(t * 2) * 4;
  pth(null, OUT, 3, () => { c.moveTo(-4, -32); c.quadraticCurveTo(-26, -22, tx, -2); }); pth(null, '#4a2a6a', 1.6, () => { c.moveTo(-4, -32); c.quadraticCurveTo(-26, -22, tx, -2); });
  P('#4a2a6a', () => { c.moveTo(tx, -4); c.lineTo(tx - 5, 3); c.lineTo(tx, 1); c.lineTo(tx + 5, 3); c.closePath(); }, .8);
  // 脚（ニーハイブーツ）
  for (const [x, a, a2] of [[-2, 1.68, 1.55], [3, 1.42 + S(t * 2) * .05, 1.72]]) { const [fx, fy, kx, ky] = limb2(x, -32, a, 15, a2, 15, 3.6, '#ffe6d5', 3); lo(kx - Co(a) * 4, ky - S(a) * 4, fx, fy, 3.2, '#1a1020'); P('#1a1020', () => { c.moveTo(fx - 1, fy - 1); c.lineTo(fx + 5, fy + 1); c.lineTo(fx - 1, fy + 1.5); c.closePath(); }, .6); ln(kx - Co(a) * 4 - 2, ky - S(a) * 4, kx - Co(a) * 4 + 2, ky - S(a) * 4, 1.2, '#7a3cff'); }
  // 体
  P('#ffe6d5', () => { c.moveTo(-5, -52); c.lineTo(5, -52); c.lineTo(6, -32); c.lineTo(-6, -32); c.closePath(); }, .9);
  P('#140a1c', () => { c.moveTo(-6, -50); c.lineTo(6, -50); c.lineTo(4, -43); c.lineTo(0, -39); c.lineTo(-4, -43); c.closePath(); }, .9, '#9a6aff');
  P('#140a1c', () => { c.moveTo(-6, -35); c.lineTo(6, -35); c.lineTo(9, -24); c.lineTo(3, -28); c.lineTo(-3, -24); c.lineTo(-9, -26); c.closePath(); }, .9, '#9a6aff');
  for (let i = 0; i < 3; i++) ln(-5 + i * 3, -42 + i * 2, -2 + i * 3, -36, .7, '#3a1a5a');
  c.save(); glow('#ff6bd6', 6); dc(0, -45, 1.2, '#ff6bd6'); c.restore();
  const ar = at ? w : 0;
  const [hx, hy] = limb2(4, -50, lerp(1.4, -.3, ar), 8, lerp(1.9, -.2, ar), 8, 2.4, '#1a1020', 2);
  if (at) { c.save(); glow('#ff6bd6', 16); dc(hx + 3, hy, 2 + w * 3.5, '#ffb0ee'); c.restore(); }
  limb2(-4, -50, 2.0, 8, 1.3, 7, 2.4, '#1a1020', 2);
  batWing(2, -50, .1 - flap + spread, .95, lg(-30, -30, 0, 0, '#7a2ad0', '#3a0a6a'), '#d0a0ff', 'rgba(240,210,255,.3)');
  animeHead(1, -59, 8, { t, hair: '#ececf6', hairDark: '#a8a8c0', eye: '#8a5cff', back: true, long: 3.8, horn: '#2a1a3a', ear: true, seed: 4 });
}) };
// 20 鬼棍の豪傑 ガルムンド
CH[20] = { h: 90, ic: [6, -66, 16], draw: use((t, k, p, w) => {
  const at = k !== 'idle' && k !== 'hit', br = S(t * 2) * 1;
  shad(24);
  const skin = lg(-14, -70, 14, -20, '#a8b8d0', '#6a7a98');
  for (const [x, a] of [[-9, 1.75], [10, 1.4]]) { const [fx, fy] = limb2(x, -30, a, 14, 1.65, 15, 10, '#7a8aa8', 8.5); P('#6a7a98', () => { c.ellipse(fx + 3, fy - 1, 7, 3.4, 0, 0, TAU); }, 1); for (let i = 0; i < 3; i++) P('#e8e0d0', () => { c.moveTo(fx + 6 + i * 1.6, fy - 2); c.lineTo(fx + 9 + i * 1.6, fy); c.lineTo(fx + 6 + i * 1.6, fy + 1); c.closePath(); }, .4); }
  // 腰布
  P(lg(0, -36, 0, -10, '#9a7a40', '#5a4020'), () => { c.moveTo(-15, -34); c.lineTo(15, -34); c.lineTo(11, -12); c.lineTo(6, -16); c.lineTo(2, -10); c.lineTo(-3, -16); c.lineTo(-8, -11); c.lineTo(-13, -16); c.closePath(); }, 1);
  P('#5a3a1a', () => { c.rect(-16, -38, 32, 5); }, .9); P('#c9a32a', () => { c.rect(-3, -38.5, 6, 6); }, .8);
  // 胴（筋肉）
  P(skin, () => { c.moveTo(-18, -36); c.quadraticCurveTo(-24, -58 + br, -14, -66 + br); c.lineTo(14, -66 + br); c.quadraticCurveTo(24, -58 + br, 18, -36); c.closePath(); }, 1.3);
  pth(null, 'rgba(40,50,70,.55)', 1.1, () => { c.moveTo(0, -62 + br); c.lineTo(0, -40); c.moveTo(-12, -56 + br); c.quadraticCurveTo(-6, -52, 0, -54); c.quadraticCurveTo(6, -52, 12, -56 + br); for (let i = 0; i < 2; i++) { c.moveTo(-6, -48 + i * 5); c.lineTo(6, -48 + i * 5); } });
  alpha(.3, () => el(-8, -58, 5, 3, -.3, '#fff'));
  // 頭
  c.save(); c.translate(6, -72 + br);
  P(skin, () => { c.ellipse(0, 0, 11, 10, 0, 0, TAU); }, 1.2);
  P('#7a8aa8', () => { c.moveTo(-9, -2); c.lineTo(-15, -8); c.lineTo(-8, -6); c.closePath(); }, .8);
  P('#5a6a88', () => { c.moveTo(-5, -9); c.lineTo(0, -12); c.lineTo(4, -9); c.closePath(); }, .6);
  ln(-1, -4, 8, -2.5, 1.8, OUT); eye(4, -1, 1.8, '#ff5a3a');
  P('#1a2030', () => { c.moveTo(-1, 3); c.lineTo(10, 2); c.lineTo(9, 7); c.lineTo(0, 7); c.closePath(); }, .8);
  for (const x of [0, 7]) P('#fff8e8', () => { c.moveTo(x, 5); c.lineTo(x + 1.4, -2.5); c.lineTo(x + 2.8, 5); c.closePath(); }, .7);
  P('#a8b8d0', () => { c.ellipse(9, -2, 2, 1.4, 0, 0, TAU); }, .6);
  c.restore();
  // 腕輪とこん棒
  const a0 = -2.4, a1 = .7;
  const ang = k === 'atk' ? (p < .35 ? lerp(-1.2, a0, seg(p, 0, .35)) : lerp(a0, a1, seg(p, .35, .55))) : k === 'waza' ? (p < .5 ? lerp(-1.2, -1.75, seg(p, 0, .3)) : lerp(-1.75, a1, seg(p, .5, .65))) : -1.1 + S(t * 1.5) * .05;
  if (at && ang > a0 + .3) trail(12, -60, 44, a0, ang, '#ffcf8a', .55 * (1 - p), 9);
  const hx = 14 + Co(ang) * 17, hy = -60 + S(ang) * 17;
  const [, , ex, ey] = limb2(14, -60, ang + .35, 9, ang, 9, 9, '#8a9ab8', 8);
  P('#5a3a1a', () => { c.save(); c.translate((ex + hx) / 2, (ey + hy) / 2); c.rotate(ang); c.rect(-2, -5, 4, 10); c.restore(); }, .8);
  c.save(); c.translate(hx, hy); c.rotate(ang);
  P(lg(0, -7, 0, 7, '#b88a4a', '#6a4420', '#4a2a10'), () => { c.moveTo(-8, -3); c.lineTo(28, -8); c.quadraticCurveTo(42, 0, 28, 8); c.lineTo(-8, 3); c.closePath(); }, 1.3);
  c.strokeStyle = 'rgba(60,30,10,.6)'; c.lineWidth = .8; c.beginPath(); c.moveTo(4, -3); c.lineTo(30, -2); c.moveTo(10, 2); c.lineTo(32, 3); c.stroke();
  for (let i = 0; i < 4; i++) { P('#e8e0d0', () => { c.moveTo(12 + i * 6, -6.5); c.lineTo(14 + i * 6, -13); c.lineTo(16 + i * 6, -6.5); c.closePath(); }, .6); P('#e8e0d0', () => { c.moveTo(12 + i * 6, 6.5); c.lineTo(14 + i * 6, 13); c.lineTo(16 + i * 6, 6.5); c.closePath(); }, .6); }
  P('#e8e0d0', () => { c.moveTo(36, -3); c.lineTo(42, 0); c.lineTo(36, 3); c.closePath(); }, .6);
  c.restore();
  const [, , e2x, e2y] = limb2(-16, -58, 2.0, 13, 1.6, 12, 9, '#8a9ab8', 8);
  P('#5a3a1a', () => { c.ellipse(e2x - 1, e2y + 6, 3.5, 2.4, 0, 0, TAU); }, .8);
}) };
// 21 蒼雷竜 アズールノワール
CH[21] = { h: 100, ic: [32, -78, 18], draw: use((t, k, p, w) => {
  const at = k !== 'idle' && k !== 'hit', rear = k === 'waza' ? Math.min(seg(p, 0, .3), 1 - seg(p, .85, 1)) : 0;
  shad(32);
  const flap = S(t * 2.2) * .25 + rear * .4;
  const scale = lg(0, -50, 0, -14, '#2e4070', '#0c1226');
  const wing = (x, y, a, s, f) => { c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s); P(f, () => { c.moveTo(0, 0); c.lineTo(-6, -34); c.lineTo(-30, -40); c.quadraticCurveTo(-28, -22, -42, -16); c.quadraticCurveTo(-28, -12, -28, -2); c.quadraticCurveTo(-15, -5, 0, 8); c.closePath(); }, 1.2, '#4a9aff'); c.save(); glow('#4aa8ff', 6); for (const [ex, ey] of [[-30, -40], [-42, -16], [-28, -2]]) ln(-6, -34, ex, ey, 1.1, '#8fd0ff'); ln(0, 0, -6, -34, 2.2, '#8fd0ff'); c.restore(); c.restore(); };
  wing(-4, -50, -.6 - flap, 1.35, 'rgba(18,34,80,.97)');
  // しっぽ（とげ）
  P(scale, () => { c.moveTo(-14, -20); c.quadraticCurveTo(-40, -8 + S(t * 2) * 4, -54, -2 + S(t * 2) * 6); c.lineTo(-48, -8 + S(t * 2) * 5); c.quadraticCurveTo(-30, -20, -12, -32); c.closePath(); }, 1.1, '#3f8cff');
  for (let i = 0; i < 4; i++) P('#6fc3ff', () => { const x = -22 - i * 8, y = -22 + i * 3 + S(t * 2) * (i + 1); c.moveTo(x, y); c.lineTo(x - 3, y - 7); c.lineTo(x - 5, y); c.closePath(); }, .6);
  for (const [x, a, col] of [[-12, 1.7, '#141c34'], [12, 1.5, '#1a2440']]) { const [fx, fy] = limb2(x, -28, a, 13, 1.35, 12, 10, col, 8); for (let f = 0; f < 3; f++) P('#dff4ff', () => { c.moveTo(fx + f * 2.6, fy - 1); c.lineTo(fx + 4 + f * 2.6, fy + 2.5); c.lineTo(fx + 1.5 + f * 2.6, fy + 1); c.closePath(); }, .5); }
  c.save(); c.rotate(-rear * .25);
  P(scale, () => { c.ellipse(0, -34, 24, 16, -.2, 0, TAU); }, 1.3, '#3f8cff');
  c.save(); glow('#4aa8ff', 8); c.strokeStyle = '#6fc3ff'; c.lineWidth = .9; for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(-14 + i * 5.5 + r * 2, -40 + r * 6, 3, .2, 2.9); c.stroke(); } c.restore();
  P(lg(0, -30, 0, -18, '#4a6aa8', '#2a3a66'), () => { c.ellipse(4, -24, 16, 6, -.2, 0, Math.PI); }, .8);
  // 首と頭
  const nl = at ? w * 6 : 0, nx = 20 + nl, ny = -66;
  P(scale, () => { c.moveTo(10, -42); c.quadraticCurveTo(14, -60, nx, ny); c.lineTo(nx + 9, ny + 6); c.quadraticCurveTo(26, -50, 22, -32); c.closePath(); }, 1.1, '#3f8cff');
  for (let i = 0; i < 5; i++) P('#6fc3ff', () => { c.moveTo(12 + i * 2, -44 - i * 5); c.lineTo(7 + i * 2, -51 - i * 5); c.lineTo(15 + i * 2, -47 - i * 5); c.closePath(); }, .6);
  c.save(); c.translate(nx + 4, ny); c.rotate(-.1 - rear * .3);
  for (const [x0, l, col] of [[-4, 20, '#dff4ff'], [0, 15, '#8fdcff']]) P(lg(-20, -20, 0, 0, '#ffffff', col), () => { c.moveTo(x0, -4); c.quadraticCurveTo(x0 - l * .6, -l * .5, x0 - l * .7, -l); c.quadraticCurveTo(x0 - l * .3, -l * .4, x0 + 4, -8); c.closePath(); }, .9);
  const jaw = at ? .6 * w : .08;
  c.save(); c.translate(0, 3); c.rotate(jaw); P('#141c34', () => { c.moveTo(0, 0); c.lineTo(22, 1); c.lineTo(17, 7); c.lineTo(0, 7); c.closePath(); }, 1, '#3f8cff'); for (let i = 0; i < 5; i++) pl([[3 + i * 3.6, 1.2], [5 + i * 3.6, -2.5], [6.6 + i * 3.6, 1.2]], '#fff', OUT, .4); c.restore();
  P(lg(0, -9, 0, 6, '#3a5088', '#141c34'), () => { c.moveTo(-7, 4); c.quadraticCurveTo(-7, -9, 6, -9); c.lineTo(26, -1); c.lineTo(22, 4); c.lineTo(0, 4); c.closePath(); }, 1.2, '#3f8cff');
  for (let i = 0; i < 4; i++) pl([[5 + i * 4.4, 3.6], [7 + i * 4.4, 7], [9 + i * 4.4, 3.6]], '#fff', OUT, .4);
  eye(7, -3, 2.3, '#6fc3ff'); ln(3, -6, 11, -5, 1.2, '#3f8cff');
  if (at) { glow('#6fc3ff', 22); dc(24, 4, 2 + w * 7, 'rgba(200,240,255,.9)'); }
  c.restore();
  c.restore();
  wing(2, -46, -.3 + flap * .8, 1.2, lg(-30, -40, 0, 0, 'rgba(50,100,200,.95)', 'rgba(20,40,100,.95)'));
}) };
// 22 紅蓮の剣士 カイ
CH[22] = { h: 86, ic: [4, -68, 13], draw: use((t, k, p, w) => {
  const at = k !== 'idle' && k !== 'hit';
  shad(14);
  const fl = S(t * 3) * 3 + (at ? 5 : 0);
  // コート（後ろ）
  P(lg(0, -56, 0, -6, '#1a0606', '#8a1010'), () => { c.moveTo(-6, -52); c.quadraticCurveTo(-22, -30, -24 - fl, -6); c.lineTo(-17 - fl, -10); c.lineTo(-14 - fl * .6, -3); c.lineTo(-9, -12); c.lineTo(-4, -30); c.closePath(); }, 1.1);
  ln(-23 - fl, -7, -10, -12, 1.2, '#ff3a1a');
  // 脚
  const st = k === 'atk' ? w : 0;
  for (const [x, a, a2] of [[-3, 1.8 + st * .2, 1.6], [3, 1.35 - st * .4, 1.6 - st * .2]]) { const [fx, fy, kx, ky] = limb2(x, -32, a, 15, a2, 15, 4.8, '#18141c', 4); P(lg(0, ky, 0, fy, '#4a2a1a', '#1a0a06'), () => { c.moveTo(kx - 3, ky + 3); c.lineTo(kx + 3, ky + 3); c.lineTo(fx + 3, fy - 2); c.lineTo(fx + 7, fy + 1); c.lineTo(fx - 4, fy + 1); c.closePath(); }, .9); ln(kx - 3, ky + 6, kx + 3, ky + 6, 1, '#c22'); }
  // 胴
  P(lg(-8, -56, 8, -30, '#2a1a1e', '#0e0a0c'), () => { c.moveTo(-8, -54); c.lineTo(8, -54); c.lineTo(7, -30); c.lineTo(-7, -30); c.closePath(); }, 1);
  P('#a81414', () => { c.moveTo(-8, -54); c.lineTo(-2, -54); c.lineTo(1, -40); c.lineTo(-7, -36); c.closePath(); }, .7);
  for (let i = 0; i < 4; i++) ln(-5, -50 + i * 4, 5, -48 + i * 4, .8, '#c22');
  for (const y of [-34, -31]) { P('#4a2a1a', () => { c.rect(-8, y, 16, 2.2); }, .6); dc(0, y + 1.1, 1.2, '#c9a32a'); }
  // 高いえり
  P(lg(0, -66, 0, -52, '#c41818', '#5a0808'), () => { c.moveTo(-9, -54); c.lineTo(-12, -66); c.lineTo(-4, -58); c.lineTo(4, -58); c.lineTo(11, -66); c.lineTo(9, -54); c.closePath(); }, 1);
  limb2(-6, -52, 2.1, 11, 1.6, 10, 4, '#1a1418', 3.4);
  animeHead(2, -62, 7.5, { t, hair: '#221420', hairDark: '#120a10', eye: '#d42020', spiky: true, seed: 5, blush: false });
  // 大剣
  let ang;
  if (k === 'atk') ang = p < .45 ? lerp(-2.2, .9, seg(p, .05, .3)) : lerp(.9, -1.6, seg(p, .45, .65));
  else if (k === 'waza') ang = p < .5 ? lerp(-2.4, .8, seg(p, .1, .35)) : lerp(-.6, 1.2, seg(p, .5, .65));
  else ang = .5 + S(t * 1.5) * .04;
  if (at) trail(6, -50, 40, k === 'atk' && p > .45 ? .9 : -2.2, ang, '#ff4b2a', .8 * (1 - p), 9);
  const hx = 6 + Co(ang) * 12, hy = -50 + S(ang) * 12;
  limb2(6, -50, ang + .4, 7, ang, 6, 4, '#1a1418', 3.4);
  blade(hx, hy, ang, 42, 7, lg(0, -4, 0, 4, '#f0f2f6', '#9aa0aa', '#5a1010'), '#fff', at ? '#ff4b2a' : null, '#2a2a2a');
  c.save(); c.translate(hx, hy); c.rotate(ang); ln(8, 2.6, 38, 2, 1.4, '#d42020'); c.restore();
  if (at) { c.save(); glow('#ff5a1a', 18); for (let i = 0; i < 5; i++) { const u = (i + 1) / 6; flameLick(hx + Co(ang) * 42 * u, hy + S(ang) * 42 * u, 8, 3, '#fff3b0', '#ff5a1a', t, i); } c.restore(); }
}) };
// 23 魔導の王 リッチロード
CH[23] = { h: 90, ic: [3, -70, 17], draw: use((t, k, p, w) => {
  const at = k !== 'idle' && k !== 'hit';
  shad(20); c.translate(0, S(t * 1.5) * 1.5);
  const robe = lg(0, -70, 0, 0, '#46307a', '#160c2c');
  P(robe, () => { c.moveTo(-13, -64); c.quadraticCurveTo(-28, -30, -26, 0); c.lineTo(26, 0); c.quadraticCurveTo(24, -30, 13, -64); c.closePath(); }, 1.3);
  pth(null, '#d4a82a', 2.2, () => { c.moveTo(-26, -1); c.lineTo(26, -1); c.moveTo(0, -52); c.lineTo(0, 0); });
  pth(null, '#d4a82a', 1.2, () => { c.moveTo(-24, -6); c.lineTo(24, -6); c.moveTo(-3, -50); c.lineTo(-3, -2); c.moveTo(3, -50); c.lineTo(3, -2); });
  for (let i = 0; i < 4; i++) { P('#d4a82a', () => { c.save(); c.translate(-14, -40 + i * 9); c.rotate(.785); c.rect(-1.6, -1.6, 3.2, 3.2); c.restore(); }, .5); }
  // 肋骨と宝石
  for (let i = 0; i < 3; i++) pth(null, '#efe8d4', 1.4, () => { c.moveTo(-6, -52 + i * 4); c.quadraticCurveTo(0, -55 + i * 4, 6, -52 + i * 4); });
  c.save(); glow('#b67bff', 10); P(rg(0, -42, 4, '#f0d8ff', '#8a3cff'), () => { c.moveTo(0, -46); c.lineTo(3, -42); c.lineTo(0, -38); c.lineTo(-3, -42); c.closePath(); }, .8, '#d4a82a'); c.restore();
  // 肩当て
  for (const x of [-12, 12]) P(lg(0, -68, 0, -56, '#f0c84a', '#8a6a10'), () => { c.ellipse(x, -62, 7, 4.5, x > 0 ? .3 : -.3, 0, TAU); }, 1);
  // フード
  P(lg(-14, -92, 14, -56, '#5a3a90', '#1e1238'), () => { c.moveTo(-15, -56); c.quadraticCurveTo(-18, -86, 2, -92); c.quadraticCurveTo(20, -86, 17, -58); c.lineTo(10, -60); c.quadraticCurveTo(10, -80, 2, -82); c.quadraticCurveTo(-8, -80, -8, -58); c.closePath(); }, 1.3);
  pth(null, '#d4a82a', 1.4, () => { c.moveTo(-15, -57); c.quadraticCurveTo(-18, -86, 2, -92); c.quadraticCurveTo(20, -86, 17, -58); });
  P('#e8e0cc', () => { c.ellipse(2, -69, 7.5, 8, 0, 0, TAU); }, 1);
  P('#140818', () => { c.ellipse(-1, -70, 2.3, 2.8, 0, 0, TAU); c.ellipse(5.5, -70, 2.3, 2.8, 0, 0, TAU); }, 0);
  eye(-1, -70, 1.3, '#d06bff'); eye(5.5, -70, 1.3, '#d06bff');
  for (let i = 0; i < 5; i++) ln(-1.5 + i * 1.8, -63, -1.5 + i * 1.8, -61, .8, '#140818');
  // 炎を持つ手
  const ra = k === 'atk' ? lerp(-.6, .2, seg(p, .2, .5)) : k === 'waza' ? lerp(-.6, -1.6, seg(p, 0, .3)) : -.6 + S(t * 1.4) * .08;
  P(robe, () => { c.moveTo(10, -60); c.lineTo(12 + Co(ra + .6) * 11 + 4, -56 + S(ra + .6) * 11); c.lineTo(10 + Co(ra + .6) * 11, -56 + S(ra + .6) * 11 + 6); c.lineTo(8, -52); c.closePath(); }, 1);
  const [hx, hy] = limb2(12, -56, ra + .6, 11, ra, 10, 2.4, '#efe8d4', 2);
  for (let f = 0; f < 4; f++) { const fa = ra - .7 + f * .45; lo(hx, hy, hx + Co(fa) * 5.5, hy + S(fa) * 5.5, 1, '#efe8d4'); }
  const fs = 1 + (at ? w * .8 : 0);
  c.save(); glow('#b67bff', 22);
  for (let i = 0; i < 4; i++) flameLick(hx + 2 + S(t * 5 + i) * 1.5, hy - 4, (16 - i * 3) * fs, (6 - i) * fs, i % 2 ? '#ffffff' : '#e0b8ff', '#7a2cff', t, i);
  dc(hx + 2, hy - 8, 3 * fs, '#fff'); c.restore();
  limb2(-12, -56, 2.0, 11, 1.5, 9, 2.4, '#efe8d4', 2);
}) };
// 24 溶岩巨人 ヴォルカノン
CH[24] = { h: 96, ic: [4, -72, 16], draw: use((t, k, p, w) => {
  const at = k !== 'idle' && k !== 'hit', br = S(t * 1.6) * 1;
  shad(30);
  const RF = (pts) => P(lg(0, -96, 0, 0, '#7a6a60', '#3e3430', '#2a2220'), () => { pts.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.closePath(); }, 1.4);
  const crack = (pts, wd) => { c.save(); glow('#ff7a1a', 12 + S(t * 4) * 5); c.strokeStyle = '#ffb04a'; c.lineWidth = wd || 2; c.lineJoin = 'round'; c.beginPath(); pts.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.stroke(); c.strokeStyle = '#fff3c0'; c.lineWidth = (wd || 2) * .35; c.stroke(); c.restore(); };
  for (const [x] of [[-11], [11]]) { RF([[x - 9, -34], [x + 8, -34], [x + 10, -6], [x + 13, 0], [x - 11, 0], [x - 9, -12]]); RF([[x - 10, -16], [x + 10, -18], [x + 11, -10], [x - 11, -9]]); crack([[x - 3, -32], [x + 2, -24], [x - 1, -18], [x + 3, -6]]); }
  // 胴
  RF([[-24, -76 + br], [22, -78 + br], [27, -46], [16, -30], [-16, -30], [-27, -48]]);
  RF([[-16, -50], [16, -52], [14, -32], [-14, -32]]);
  crack([[-16, -70], [-8, -60], [-12, -50], [-3, -40]]); crack([[8, -72], [3, -62], [13, -54], [8, -38]]); crack([[-22, -56], [-14, -54]], 1.4); crack([[-4, -74], [0, -66], [6, -64]], 1.4); crack([[-8, -44], [6, -42]], 1.4);
  // 肩の岩
  for (const x of [-24, 22]) { RF([[x - 8, -78], [x + 8, -80], [x + 10, -66], [x - 9, -64]]); crack([[x - 3, -76], [x + 2, -70]], 1.2); }
  // 頭
  RF([[-6, -90 + br], [12, -92 + br], [16, -78 + br], [-8, -76 + br]]);
  P('#140806', () => { c.moveTo(-1, -86 + br); c.lineTo(13, -86 + br); c.lineTo(12, -81 + br); c.lineTo(0, -81 + br); c.closePath(); }, 0);
  eye(2.5, -83.5 + br, 2, '#ffb300'); eye(10, -83.5 + br, 2, '#ffb300'); crack([[1, -79 + br], [11, -79 + br]], 1.4);
  // 拳
  const punch = k === 'atk' ? w : 0, up = k === 'waza' ? (p < .55 ? seg(p, 0, .35) : 1 - seg(p, .55, .7)) : 0;
  for (const side of [1, -1]) {
    const sx = side * 22, ax = side > 0 ? 32 + punch * 20 : -28, ay = side > 0 ? -46 - up * 42 : -44 - up * 42;
    RF([[sx - 7, -72], [sx + 7, -72], [ax + 7, ay - 5], [ax - 7, ay - 2]]); crack([[sx, -68], [(sx + ax) / 2, (ay - 70) / 2]], 1.2);
    c.save(); c.translate(ax, ay); RF([[-12, -9], [11, -12], [14, 9], [-11, 11]]); crack([[-7, -3], [0, 1], [7, -1]], 1.6); for (let i = 0; i < 3; i++) ln(-8 + i * 6, 9, -7 + i * 6, 4, .9, '#2a2220');
    if (at && (side > 0 || up)) { glow('#ff7a1a', 22); dc(0, 0, 5 + w * 5, 'rgba(255,170,60,.55)'); } c.restore();
  }
  c.save(); c.globalAlpha = .9; glow('#ff7a1a', 8); for (let i = 0; i < 6; i++) { const ph = (t * (at ? 1.6 : .7) + i / 6) % 1; dc(-18 + i * 7, -76 - ph * 28, 1.8 * (1 - ph) + .4, '#ff9a3a'); } c.restore();
}) };
// 25 水玉スライム ぷるるん
CH[25] = { h: 54, ic: [0, -26, 22], draw: use((t, k, p, w) => {
  shad(19);
  let sx = 1 + S(t * 3) * .05, sy = 1 - S(t * 3) * .05;
  if (k === 'atk' || k === 'waza') { const sq = p < .3 ? -S(p / .3 * Math.PI) * .25 : p > .55 && p < .8 ? S((p - .55) / .25 * Math.PI) * .3 : 0; sx = 1 + sq; sy = 1 - sq; }
  c.scale(sx, sy);
  c.save(); glow('#4aa8ff', 12);
  P(lg(0, -50, 0, 0, 'rgba(170,230,255,.97)', 'rgba(60,160,255,.97)', 'rgba(30,110,230,.97)'), () => { c.moveTo(-21, 0); c.quadraticCurveTo(-28, -18, -11, -33); c.quadraticCurveTo(0, -45, 7 + S(t * 2) * 2, -50); c.quadraticCurveTo(3, -40, 13, -33); c.quadraticCurveTo(28, -18, 21, 0); c.quadraticCurveTo(0, 3, -21, 0); c.closePath(); }, 1.3, '#1a5ab8');
  c.restore();
  alpha(.3, () => el(4, -10, 14, 6, 0, '#1a5ab8'));
  el(-10, -25, 4.5, 7, -.4, 'rgba(255,255,255,.75)'); el(-4, -37, 2.2, 3.2, -.4, 'rgba(255,255,255,.65)'); dc(12, -10, 1.6, 'rgba(255,255,255,.6)');
  const blink = (t % 2.9) < .12;
  for (const ex of [0, 10]) { if (blink) ln(ex - 2.4, -19, ex + 2.4, -19, 1.5, '#0a3a8a'); else { el(ex, -19, 2.8, 5, 0, '#0a2a6a'); el(ex + .4, -17, 1.6, 2, 0, '#2a6ad8'); dc(ex + .8, -21.5, 1, '#fff'); } }
  alpha(.4, () => { el(-5, -12, 3, 1.4, 0, '#ff8ac8'); el(15, -12, 3, 1.4, 0, '#ff8ac8'); });
  c.save(); c.globalAlpha = .85; for (let i = 0; i < 4; i++) { const ph = (t * .6 + i / 4) % 1; el(18 + i * 3, -30 - ph * 28, 1.8 + i * .7, 1.8 + i * .7, 0, 'rgba(180,230,255,.45)', '#bfefff', .9); } c.restore();
}) };
// 26 紅月の人狼 ガルフ
CH[26] = { h: 90, ic: [11, -70, 15], draw: use((t, k, p, w) => {
  const at = k !== 'idle' && k !== 'hit', br = S(t * 2.2) * 1.2;
  shad(20);
  const furg = lg(-14, -70, 14, -30, '#f0f2f6', '#9a9ea8', '#5a5e68');
  for (const [x, a] of [[-6, 1.75], [7, 1.35]]) { const [fx, fy, kx, ky] = limb2(x, -32, a, 14, 2.0, 15, 8, '#1e1c24', 6); for (let i = 0; i < 3; i++) P('#4a4e58', () => { c.moveTo(kx - 3 + i * 2, ky); c.lineTo(kx - 1 + i * 2, ky + 4); c.lineTo(kx + i * 2, ky); c.closePath(); }, 0); P('#8a8e98', () => { c.ellipse(fx + 2, fy - 1, 5, 2.6, 0, 0, TAU); }, .8); for (let f = 0; f < 3; f++) P('#f0f0f0', () => { c.moveTo(fx + 4 + f * 2, fy - 1); c.lineTo(fx + 8 + f * 2, fy + 1); c.lineTo(fx + 4 + f * 2, fy + 1); c.closePath(); }, .4); }
  P('#1a1820', () => { c.rect(-10, -36, 20, 5); }, .8); dc(0, -33.5, 1.8, '#8a8a90');
  P(furg, () => { c.moveTo(-8, -32); c.quadraticCurveTo(-28, -26 + S(t * 3) * 3, -32, -10); c.lineTo(-26, -14); c.lineTo(-26, -8); c.quadraticCurveTo(-20, -20, -6, -26); c.closePath(); }, 1);
  c.save(); c.translate(0, br); c.rotate(.15 + (k === 'atk' ? w * .15 : 0));
  P(furg, () => { c.moveTo(-15, -66); c.quadraticCurveTo(-20, -46, -10, -32); c.lineTo(10, -32); c.quadraticCurveTo(18, -50, 13, -66); c.closePath(); }, 1.2);
  c.strokeStyle = 'rgba(70,74,84,.6)'; c.lineWidth = .8; for (let i = 0; i < 7; i++) { c.beginPath(); c.moveTo(-12 + i * 3.6, -60 + (i % 2) * 6); c.lineTo(-13 + i * 3.6, -54 + (i % 2) * 6); c.stroke(); }
  c.save(); glow('#ff2a2a', 8); pth(null, '#d4202a', 1.8, () => { c.moveTo(-9, -60); c.lineTo(-4, -54); c.lineTo(-7, -50); c.moveTo(-5, -62); c.lineTo(0, -56); c.moveTo(4, -48); c.lineTo(8, -42); c.lineTo(5, -38); }); c.restore();
  for (let i = 0; i < 8; i++) P('#f6f8fb', () => { c.moveTo(-16 + i * 4, -64); c.lineTo(-14 + i * 4, -72 - (i % 2) * 2); c.lineTo(-12 + i * 4, -64); c.closePath(); }, .6);
  // 腕と爪
  const sw1 = k === 'atk' ? (p < .5 ? lerp(-1.6, .9, seg(p, .1, .35)) : lerp(.9, -1.2, seg(p, .5, .7))) : k === 'waza' ? -1.4 + S(p * 30) * 1.2 * w : .9 + S(t * 2) * .05;
  limb2(-11, -60, 2.0, 12, 1.6, 11, 7, '#8a8e98', 6);
  if (at) trail(11, -60, 28, -1.6, sw1, '#ff2a2a', .65 * (1 - p), 6);
  const [hx, hy, ex, ey] = limb2(11, -60, sw1, 13, sw1 + .3, 12, 7, '#c8ccd4', 6);
  P('#1a1820', () => { c.ellipse(ex + Co(sw1 + .3) * 4, ey + S(sw1 + .3) * 4, 3.6, 2.6, sw1, 0, TAU); }, .7);
  c.save(); glow('#ff2a2a', at ? 16 : 0); for (let f = 0; f < 4; f++) { const fa = sw1 + (f - 1.5) * .32; P('#f6f6f6', () => { c.moveTo(hx + Co(fa - .1) * 1, hy + S(fa - .1) * 1); c.quadraticCurveTo(hx + Co(fa) * 7, hy + S(fa) * 7, hx + Co(fa + .3) * 10, hy + S(fa + .3) * 10); c.lineTo(hx + Co(fa + .15) * 3, hy + S(fa + .15) * 3); c.closePath(); }, .5); } c.restore();
  // 頭
  c.save(); c.translate(11, -72); c.rotate(k === 'waza' ? -.7 * Math.min(1, w * 2) : 0);
  for (let i = 0; i < 4; i++) P('#e6e8ee', () => { c.moveTo(-8, -2 + i * 3); c.lineTo(-14, 0 + i * 3); c.lineTo(-7, 2 + i * 3); c.closePath(); }, .6);
  P(furg, () => { c.moveTo(-8, 6); c.quadraticCurveTo(-10, -8, 0, -9); c.quadraticCurveTo(8, -8, 10, -3); c.lineTo(19, 0); c.lineTo(18, 4); c.lineTo(6, 7); c.closePath(); }, 1.1);
  for (const [x0, col] of [[-6, '#c8ccd4'], [0, '#b8bcc6']]) P(col, () => { c.moveTo(x0, -7); c.lineTo(x0 + 1, -19); c.lineTo(x0 + 6, -7); c.closePath(); }, .9);
  const jaw = at ? .45 * w + (k === 'waza' ? .3 : 0) : .05;
  c.save(); c.translate(5, 5); c.rotate(jaw); P('#9a9ea8', () => { c.moveTo(0, 0); c.lineTo(12, -1); c.lineTo(10, 4); c.lineTo(0, 4); c.closePath(); }, 1); P('#c0394b', () => { c.moveTo(1, 0); c.lineTo(10, -.5); c.lineTo(7, 1.6); c.closePath(); }, 0); for (const x of [3, 7, 10]) pl([[x, -.5], [x + 1, -3.5], [x + 2, -.5]], '#fff', OUT, .4); c.restore();
  for (const x of [6, 10, 14]) pl([[x, 4.2], [x + 1, 7.6], [x + 2, 4.2]], '#fff', OUT, .4);
  dc(18.6, 1.2, 1.5, '#111'); ln(3, -3, 10, -2, 1.3, OUT); eye(6, -1.2, 1.8, '#ff2a2a');
  c.restore();
  c.restore();
}) };
// 27 氷晶の妖精 スノウ
CH[27] = { h: 78, ic: [2, -60, 15], draw: use((t, k, p, w) => {
  const at = k !== 'idle' && k !== 'hit';
  shad(10); c.translate(0, -12 + S(t * 2) * 4);
  const fl = S(t * 9) * .3;
  c.save(); glow('#8fdcff', 12);
  for (const [a, L, Wd] of [[-2.3 - fl, 30, 14], [-1.4 + fl * .6, 26, 12], [-2.9 + fl * .4, 20, 9]]) insectWing(-3, -44, a, L, Wd, 'rgba(150,210,255,.5)', 'rgba(60,150,255,.95)');
  c.restore();
  limb2(-2, -22, 1.85, 9, 1.7, 10, 2.4, '#ffe6d5', 2); limb2(2, -22, 1.5, 9, 1.8 + S(t * 2) * .1, 10, 2.4, '#ffe6d5', 2);
  // ドレス（ギザギザのすそ）
  P(lg(0, -46, 0, -12, '#ffffff', '#cfeaff', '#6ab8f0'), () => { c.moveTo(-5, -46); c.lineTo(5, -46); c.quadraticCurveTo(10, -30, 14, -16); for (let i = 0; i < 7; i++) c.lineTo(14 - (i + .5) * 4, -12 + (i % 2 ? -3 : 3)); c.lineTo(-14, -16); c.quadraticCurveTo(-10, -30, -5, -46); c.closePath(); }, 1);
  c.strokeStyle = 'rgba(90,170,240,.7)'; c.lineWidth = .8; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-3 + i * 2, -40); c.quadraticCurveTo(-6 + i * 4, -26, -10 + i * 6, -15); c.stroke(); }
  P('#bfe9ff', () => { c.moveTo(-6, -46); c.quadraticCurveTo(-10, -42, -9, -38); c.lineTo(-4, -42); c.closePath(); c.moveTo(6, -46); c.quadraticCurveTo(10, -42, 9, -38); c.lineTo(4, -42); c.closePath(); }, .7);
  c.save(); glow('#4aa8ff', 6); P('#4aa8ff', () => { c.moveTo(0, -44); c.lineTo(2, -41); c.lineTo(0, -38); c.lineTo(-2, -41); c.closePath(); }, .6); c.restore();
  const ar = at ? w : 0;
  const [hx, hy] = limb2(4, -44, lerp(1.4, -.4, ar), 8, lerp(1.6, -.6, ar), 8, 2.2, '#ffe6d5', 2);
  if (at) { c.save(); glow('#bfe9ff', 18); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + t * 3; ln(hx + 2, hy, hx + 2 + Co(a) * (4 + w * 6), hy + S(a) * (4 + w * 6), 1.2, '#e8fbff'); } c.restore(); }
  limb2(-4, -44, 2.0 + (k === 'waza' ? -2.5 * w : 0), 8, 1.8 + (k === 'waza' ? -2.6 * w : 0), 7, 2.2, '#ffe6d5', 2);
  animeHead(1, -53, 8.5, { t, hair: '#9ad6ff', hairDark: '#4a9ae8', eye: '#2a7fff', back: true, long: 3.6, flower: '#d8f0ff', ear: true, seed: 6 });
  c.save(); glow('#bfe9ff', 6); for (let i = 0; i < 5; i++) { const a = t * 1.2 + i * 1.26; c.save(); c.translate(Co(a) * 24, -42 + S(a) * 11); c.rotate(t * 2); for (let j = 0; j < 3; j++) ln(-2.8 * Co(j * 1.05), -2.8 * S(j * 1.05), 2.8 * Co(j * 1.05), 2.8 * S(j * 1.05), .9, '#f0fcff'); c.restore(); } c.restore();
}) };
// 28 黒曜の騎士 ノクターン
CH[28] = { h: 94, ic: [3, -74, 15], draw: use((t, k, p, w) => {
  const at = k !== 'idle' && k !== 'hit';
  shad(20);
  const arm = lg(-12, -70, 12, -30, '#3a3448', '#141020', '#08060c');
  const spk = (x, y, a, l, wd) => P(lg(x, y, x + Co(a) * l, y + S(a) * l, '#2a2436', '#5a3a8a'), () => { c.moveTo(x - (wd || 2.4), y); c.lineTo(x + Co(a) * l, y + S(a) * l); c.lineTo(x + (wd || 2.4), y); c.closePath(); }, .7);
  const fl = S(t * 2) * 3;
  P(lg(0, -70, 0, 0, '#4a2280', '#140820'), () => { c.moveTo(-9, -68); c.quadraticCurveTo(-34, -36, -32 + fl, 0); for (let i = 0; i < 5; i++) { c.lineTo(-27 + fl + i * 5, -8); c.lineTo(-23 + fl + i * 5, 2); } c.lineTo(-4, -42); c.closePath(); }, 1.1);
  for (const [x, a] of [[-7, 1.75], [8, 1.4]]) { const [fx, fy, kx, ky] = limb2(x, -34, a, 16, 1.6, 16, 8, '#1e1a28', 7); spk(kx, ky, -.3, 8); spk(kx - 1, ky + 4, .2, 5); P('#0e0a14', () => { c.moveTo(fx - 4, fy - 4); c.lineTo(fx + 7, fy - 2); c.lineTo(fx + 10, fy + 1); c.lineTo(fx - 5, fy + 1); c.closePath(); }, 1); }
  P(lg(0, -38, 0, -16, '#2a1a40', '#100818'), () => { c.moveTo(-11, -36); c.lineTo(11, -36); c.lineTo(9, -16); c.lineTo(4, -20); c.lineTo(0, -14); c.lineTo(-4, -20); c.lineTo(-9, -16); c.closePath(); }, .9);
  P(arm, () => { c.moveTo(-13, -68); c.lineTo(13, -68); c.lineTo(10, -34); c.lineTo(-10, -34); c.closePath(); }, 1.3);
  for (let i = 0; i < 3; i++) spk(-6 + i * 6, -44 - i, -1.57 + (i - 1) * .3, 4, 1.4);
  c.save(); glow('#9b5cff', 10); pth(null, '#a86bff', 1.3, () => { c.moveTo(-7, -62); c.lineTo(0, -50); c.lineTo(7, -62); c.moveTo(0, -50); c.lineTo(0, -38); c.moveTo(-8, -40); c.lineTo(8, -40); }); c.restore();
  for (const [x, y, a, l] of [[-15, -66, -2.4, 12], [-11, -69, -1.9, 10], [-17, -60, -2.8, 8], [15, -66, -.8, 12], [11, -69, -1.25, 10], [17, -60, -.3, 8]]) spk(x, y, a, l, 3);
  P(arm, () => { c.ellipse(-13, -64, 7, 5.5, -.3, 0, TAU); }, 1);
  // かぶと
  P(arm, () => { c.moveTo(-7, -67); c.lineTo(-9, -80); c.lineTo(-3, -90); c.lineTo(3, -84); c.lineTo(11, -88); c.lineTo(11, -74); c.lineTo(7, -67); c.closePath(); }, 1.2);
  spk(-4, -86, -2.1, 10); spk(6, -85, -1.2, 9);
  c.save(); glow('#c06bff', 12); P('#e0c0ff', () => { c.moveTo(1, -78); c.lineTo(10, -77); c.lineTo(9, -75.5); c.lineTo(1, -76.2); c.closePath(); }, 0); c.restore();
  limb2(-11, -62, 2.0, 13, 1.5, 12, 7, '#1e1a28', 6);
  let ang;
  if (k === 'atk') ang = p < .35 ? lerp(-.4, -2.4, seg(p, 0, .35)) : lerp(-2.4, 1.0, seg(p, .35, .55));
  else if (k === 'waza') ang = p < .45 ? lerp(-.4, -1.7, seg(p, 0, .4)) : lerp(-1.7, .3, seg(p, .45, .55));
  else ang = .7 + S(t * 1.2) * .03;
  if (at && p > .35) trail(9, -58, 48, -2.4, ang, '#9b5cff', .85 * (1 - p), 11);
  const hx = 9 + Co(ang) * 13, hy = -58 + S(ang) * 13;
  limb2(9, -58, ang + .4, 7, ang, 7, 7, '#1e1a28', 6);
  blade(hx, hy, ang, 50, 9, lg(0, -5, 0, 5, '#5a4a7a', '#1a1226', '#0a060e'), '#c08bff', at ? '#9b5cff' : '#5a2aa8', '#2a2436');
  c.save(); c.translate(hx, hy); c.rotate(ang); for (let i = 0; i < 4; i++) P('#2a2436', () => { c.moveTo(12 + i * 9, -4); c.lineTo(15 + i * 9, -8); c.lineTo(17 + i * 9, -4); c.closePath(); }, .5); c.restore();
}) };
// 29 不死鳥 フェニクス
CH[29] = { h: 90, ic: [15, -60, 15], draw: use((t, k, p, w) => {
  const at = k !== 'idle' && k !== 'hit';
  shad(18); c.translate(0, -38 + S(t * 2.4) * 5);
  const spread = k === 'waza' ? w : 0, thrust = k === 'atk' ? w : 0;
  const flap = S(t * 4) * .45 * (1 - spread) - spread * .5 + thrust * .8;
  const wing = (x, y, a, s, sd) => { c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s); for (let i = 0; i < 10; i++) feather(0, 0, -1.5 + i * .2 + S(t * 3 + i * .4 + sd) * .03, 46 - i * 2.4, 7, i < 3 ? '#fff3a0' : '#ffb33a', i < 5 ? '#ff5a1a' : '#c2240e'); for (let i = 0; i < 7; i++) feather(3, 2, -1.3 + i * .25, 24 - i * 1.5, 5, '#fff6c0', '#ff9a1a'); c.restore(); };
  wing(-2, -14, -1.1 - flap, 1.05, 0);
  c.save(); glow('#ff7a1a', 12);
  for (let i = 0; i < 6; i++) { const sw = S(t * 2 + i) * 6; const ex = -40 - i * 5 + sw, ey = 10 + i * 5; P(lg(0, 0, ex, ey, '#ffe08a', i % 2 ? '#ff5a1a' : '#d42a10'), () => { c.moveTo(-8, -4); c.quadraticCurveTo(-22 - i * 2, -6 + i * 3, ex, ey); c.quadraticCurveTo(-26 - i * 3, 4 + i * 4, -28 - i * 2 + sw * .5, 8 + i * 4); c.quadraticCurveTo(-16 - i * 2, 4 + i * 2, -4, 2); c.closePath(); }, .6, 'rgba(120,20,0,.6)'); c.save(); glow('#ffd23f', 8); dc(ex, ey, 2.6, '#fff3a0'); c.restore(); }
  c.restore();
  P(lg(0, -16, 0, 4, '#ffb33a', '#c22a10'), () => { c.ellipse(0, -6, 15, 9, -.4, 0, TAU); }, 1.1);
  P('#ffe08a', () => { c.ellipse(5, -6, 8, 6, -.4, 0, TAU); }, 0);
  for (let i = 0; i < 4; i++) pth(null, 'rgba(160,40,0,.55)', .7, () => { c.arc(-6 + i * 4, -6, 3, .3, 2.6); });
  c.save(); c.translate(15, -21); c.rotate(-.2 - thrust * .2);
  P('#ff7a1a', () => { c.moveTo(-9, 9); c.quadraticCurveTo(-7, -2, 0, -5); c.lineTo(7, 2); c.lineTo(1, 9); c.closePath(); }, 1);
  P(lg(0, -8, 0, 5, '#ffb33a', '#e0500e'), () => { c.ellipse(2, -2, 7.5, 6.5, 0, 0, TAU); }, 1.1);
  eye(4.5, -3, 1.8, '#ffe14a'); ln(1, -6, 8, -5, 1.1, OUT);
  P(lg(7, -3, 16, 2, '#ffe36b', '#b07000'), () => { c.moveTo(8, -3); c.quadraticCurveTo(15, -2, 17, 2); c.lineTo(8, 3); c.closePath(); }, .9);
  c.save(); glow('#ffd23f', 10); for (let i = 0; i < 4; i++) feather(-2, -6, -2.4 - i * .28 + S(t * 3 + i) * .08, 14 - i * 2, 3, '#fff3a0', '#ff7a1a'); c.restore();
  c.restore();
  wing(5, -14, -.9 - flap * 1.1, .95, 1);
  if (at) { c.save(); c.globalAlpha = .85; glow('#ff7a1a', 12); for (let i = 0; i < 8; i++) { const ph = (t * 2 + i / 8) % 1; dc(-22 + S(i * 3) * 24, -10 - ph * 34, 2.6 * (1 - ph) + .4, '#ffcf6a'); } c.restore(); }
}) };
// 30 聖機神 アークセイバー
CH[30] = { h: 98, ic: [3, -78, 15], draw: use((t, k, p, w) => {
  const at = k !== 'idle' && k !== 'hit';
  shad(22); c.translate(0, S(t * 1.5) * 1.5 - 2);
  const wht = lg(-12, -80, 12, -30, '#ffffff', '#d8dee8', '#9aa4b4'), blu = lg(0, -80, 0, -20, '#3a7aff', '#1a3aa8'), gold = lg(0, -10, 0, 10, '#fff3a0', '#d89a00');
  // 背中の羽（とげ）
  c.save(); glow('#4aa8ff', at ? 14 : 6);
  for (let i = 0; i < 5; i++) { const a = -2.7 + i * .3 - (k === 'waza' ? w * .25 : 0); c.save(); c.translate(-6, -62); c.rotate(a); P(i % 2 ? wht : blu, () => { c.moveTo(0, -2.5); c.lineTo(34 - i * 3, -3.5); c.lineTo(42 - i * 3, 0); c.lineTo(34 - i * 3, 3.5); c.lineTo(0, 2.5); c.closePath(); }, .9); ln(4, 0, 34 - i * 3, 0, .7, '#ffd23f'); c.restore(); }
  c.restore();
  // 脚
  for (const [x, a] of [[-7, 1.72], [8, 1.42]]) { const [fx, fy, kx, ky] = limb2(x, -36, a, 17, 1.62, 17, 7.5, '#e6ecf4', 6.5); P(blu, () => { c.moveTo(kx - 5, ky - 3); c.lineTo(kx + 5, ky - 4); c.lineTo(kx + 4, ky + 5); c.lineTo(kx - 4, ky + 5); c.closePath(); }, .9); P(gold, () => { c.moveTo(kx - 1, ky - 3); c.lineTo(kx + 6, ky - 8); c.lineTo(kx + 4, ky + 1); c.closePath(); }, .6); P(wht, () => { c.moveTo(fx - 5, fy - 5); c.lineTo(fx + 8, fy - 3); c.lineTo(fx + 10, fy + 1); c.lineTo(fx - 5, fy + 1); c.closePath(); }, 1); P(blu, () => { c.rect(fx - 4, fy - 2, 9, 2); }, 0); }
  P(blu, () => { c.moveTo(-10, -38); c.lineTo(10, -38); c.lineTo(8, -30); c.lineTo(-8, -30); c.closePath(); }, .9);
  // 胴
  P(wht, () => { c.moveTo(-13, -70); c.lineTo(13, -70); c.lineTo(10, -38); c.lineTo(-10, -38); c.closePath(); }, 1.2);
  P(blu, () => { c.moveTo(-7, -66); c.lineTo(7, -66); c.lineTo(0, -52); c.closePath(); }, 1);
  pth(null, '#d89a00', 1.2, () => { c.moveTo(-10, -68); c.lineTo(0, -48); c.lineTo(10, -68); });
  c.save(); glow('#6fc3ff', k === 'waza' ? 24 : 10); P(rg(0, -58, 5, '#ffffff', '#6fc3ff'), () => { c.arc(0, -58, 3 + (k === 'waza' ? w * 3 : 0), 0, TAU); }, .7); c.restore();
  for (let i = 0; i < 3; i++) ln(-7, -46 + i * 3, 7, -46 + i * 3, .7, '#8a94a4');
  // 肩
  P(wht, () => { c.moveTo(-19, -72); c.lineTo(-8, -74); c.lineTo(-9, -62); c.lineTo(-17, -62); c.closePath(); }, 1); P(gold, () => { c.moveTo(-18, -73); c.lineTo(-24, -82); c.lineTo(-14, -74); c.closePath(); }, .7);
  P(blu, () => { c.moveTo(8, -74); c.lineTo(19, -72); c.lineTo(17, -62); c.lineTo(9, -62); c.closePath(); }, 1); P(gold, () => { c.moveTo(14, -74); c.lineTo(22, -84); c.lineTo(18, -72); c.closePath(); }, .7);
  // 頭とV字アンテナ
  P(wht, () => { c.moveTo(-4, -74); c.lineTo(9, -74); c.lineTo(10, -82); c.lineTo(6, -86); c.lineTo(-4, -84); c.closePath(); }, 1.1);
  P('#1a2a4a', () => { c.rect(1, -82, 8, 3); }, 0); c.save(); glow('#6fc3ff', 10); c.fillStyle = '#9fe0ff'; c.fillRect(2, -81.5, 6.5, 1.8); c.restore();
  P(blu, () => { c.rect(-4, -78, 3, 4); }, .6);
  for (const [dx, d] of [[-1, -1], [5, 1]]) P(gold, () => { c.moveTo(dx, -86); c.lineTo(dx + d * 11, -100); c.lineTo(dx + d * 2 + (d > 0 ? 3 : -1), -86); c.closePath(); }, .8);
  P('#d42a2a', () => { c.arc(3, -86, 1.6, 0, TAU); }, .5);
  limb2(-12, -64, 2.0, 12, 1.5, 12, 6, '#e6ecf4', 5.5);
  // セイバー／キャノン
  let ang;
  if (k === 'atk') ang = p < .3 ? lerp(.4, -2.2, seg(p, 0, .3)) : lerp(-2.2, .9, seg(p, .3, .5));
  else if (k === 'waza') ang = lerp(.4, 0, seg(p, 0, .2));
  else ang = .5 + S(t * 1.3) * .03;
  if (k === 'atk' && p > .3) trail(9, -62, 44, -2.2, ang, '#ffe9a0', .85 * (1 - p), 9);
  const [hx, hy] = limb2(9, -62, ang + .35, 7, ang, 7, 6, '#e6ecf4', 5.5);
  if (k === 'waza') { c.save(); c.translate(hx, hy); c.rotate(ang); P(wht, () => { c.moveTo(-2, -5); c.lineTo(18, -6); c.lineTo(22, 0); c.lineTo(18, 6); c.lineTo(-2, 5); c.closePath(); }, 1.1); P(blu, () => { c.rect(4, -6, 4, 12); }, .6); glow('#ffe9a0', 24); dc(23, 0, 3 + w * 7, '#fffbe0'); c.restore(); }
  else { c.save(); c.translate(hx, hy); c.rotate(ang); P('#5a646e', () => { c.rect(-5, -2.4, 10, 4.8); }, .8); P(gold, () => { c.rect(4, -3.4, 2, 6.8); }, .5); glow('#ffd23f', 20); ln(6, 0, 48, 0, 6, '#ffe9a0'); ln(6, 0, 48, 0, 2.4, '#fff'); c.restore(); }
}) };
})();
