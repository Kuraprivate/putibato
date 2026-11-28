// ぽちっとヒーローズ：30体のキャラをキャンバスで描く（右向き・足元が原点）
// draw(t, k, p, w)  t=時間(秒)  k=ポーズ('idle'|'atk'|'waza'|'hit')  p=ポーズの進み0..1  w=sin(πp)
(function () {
let c;
const TAU = Math.PI * 2, OUT = '#1b1426';
const cl = u => Math.max(0, Math.min(1, u));
const lerp = (a, b, u) => a + (b - a) * u;
const seg = (p, a, b) => cl((p - a) / (b - a));
const S = Math.sin, Co = Math.cos;
// ---- 基本の描画 ----
function dc(x, y, r, f) { c.fillStyle = f; c.beginPath(); c.arc(x, y, Math.max(.1, r), 0, TAU); c.fill(); }
function el(x, y, rx, ry, rot, f, s, lw) { c.beginPath(); c.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw || 1; c.stroke(); } }
function pl(p, f, s, lw) { c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length; i++) c.lineTo(p[i][0], p[i][1]); c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw || 1; c.lineJoin = 'round'; c.stroke(); } }
function ln(x0, y0, x1, y1, w, col) { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); }
function pth(f, s, lw, fn) { c.beginPath(); fn(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw || 1; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(); } }
// 輪郭線つきで塗る
function P(f, fn, lw, oc) { pth(f, oc || OUT, lw == null ? 1.1 : lw, fn); }
function lg(x0, y0, x1, y1, ...st) { const g = c.createLinearGradient(x0, y0, x1, y1); st.forEach((s, i) => g.addColorStop(i / (st.length - 1), s)); return g; }
function rg(x, y, r, ...st) { const g = c.createRadialGradient(x, y, 0, x, y, r); st.forEach((s, i) => g.addColorStop(i / (st.length - 1), s)); return g; }
function glow(col, b) { c.shadowColor = col; c.shadowBlur = b; }
function nog() { c.shadowBlur = 0; }
function shad(rx) { el(0, 0, rx, rx * .2, 0, 'rgba(0,0,0,.3)'); }
function alpha(a, fn) { c.save(); c.globalAlpha *= a; fn(); c.restore(); }
function eye(x, y, r, col) { c.save(); glow(col, 10); dc(x, y, r, col); c.restore(); dc(x + r * .25, y - r * .3, r * .35, '#fff'); }
// 輪郭つきの太い線（腕・脚）
function lo(x0, y0, x1, y1, w, col) { ln(x0, y0, x1, y1, w + 2, OUT); ln(x0, y0, x1, y1, w, col); }
function limb2(x0, y0, a1, l1, a2, l2, w, col, w2, noOut) { const x1 = x0 + Co(a1) * l1, y1 = y0 + S(a1) * l1, x2 = x1 + Co(a2) * l2, y2 = y1 + S(a2) * l2; const W2 = w2 || w * .85; if (!noOut) { ln(x0, y0, x1, y1, w + 2, OUT); ln(x1, y1, x2, y2, W2 + 2, OUT); } ln(x0, y0, x1, y1, w, col); ln(x1, y1, x2, y2, W2, col); dc(x1, y1, w / 2, col); return [x2, y2, x1, y1]; }
function trail(x, y, r, a0, a1, col, al, w) { if (al <= 0) return; c.save(); c.globalAlpha *= al; c.lineCap = 'round'; glow(col, 18); c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.arc(x, y, r, Math.min(a0, a1), Math.max(a0, a1)); c.stroke(); c.strokeStyle = '#fff'; c.lineWidth = w * .35; c.stroke(); c.restore(); }
function blade(x, y, ang, len, wd, col, edge, glc, guard) {
  c.save(); c.translate(x, y); c.rotate(ang); if (glc) glow(glc, 14);
  P(col, () => { c.moveTo(4, -wd * .5); c.lineTo(len * .9, -wd * .45); c.lineTo(len, 0); c.lineTo(len * .88, wd * .5); c.lineTo(4, wd * .5); c.closePath(); }, .9);
  nog(); ln(6, -wd * .12, len * .88, -wd * .12, .9, edge || 'rgba(255,255,255,.9)');
  P(guard || '#c9a32a', () => { c.rect(1, -wd * 1.4, 4, wd * 2.8); }, .8);
  ln(-8, 0, 1, 0, 3.4, OUT); ln(-8, 0, 1, 0, 2.2, '#3a2a1a'); dc(-9, 0, 1.8, guard || '#c9a32a');
  c.restore();
}
// アニメ風の顔（右向き3/4）
function animeHead(x, y, r, o) {
  const t = o.t || 0, sway = S(t * 2) * 1.4, hc = o.hair, hd = o.hairDark || 'rgba(0,0,0,.28)', sk = o.skin || '#ffe6d5';
  c.save(); c.translate(x, y);
  if (o.back) {
    const L = o.long || 2.2;
    for (let i = 0; i < 4; i++) {
      const sw = S(t * 2 + i * .8) * 1.6;
      P(i % 2 ? hc : lg(0, -r, 0, r * L, hc, hd === 'rgba(0,0,0,.28)' ? hc : hd), () => { c.moveTo(-r * .4 + i * r * .15, -r * .6); c.quadraticCurveTo(-r * 1.5 - i * r * .15, r * .6 + sway, -r * (.8 + i * .25) + sw, r * (L - i * .25)); c.quadraticCurveTo(-r * .5 + i * r * .2, r * .9, r * .4, r * .3); c.closePath(); }, .8);
    }
  }
  // 首
  P(sk, () => { c.rect(-r * .25, r * .7, r * .5, r * .6); }, .8);
  // 顔
  P(sk, () => { c.moveTo(-r * .95, -r * .1); c.quadraticCurveTo(-r * 1.0, -r * 1.05, r * .1, -r * 1.05); c.quadraticCurveTo(r * 1.05, -r * 1.0, r * 1.0, -r * .05); c.quadraticCurveTo(r * .98, r * .55, r * .45, r * .95); c.quadraticCurveTo(r * .1, r * 1.1, -r * .3, r * .75); c.quadraticCurveTo(-r * .85, r * .45, -r * .95, -r * .1); }, .9);
  if (o.ear) P(sk, () => { c.moveTo(-r * .55, r * .05); c.lineTo(-r * 1.35, -r * .55); c.lineTo(-r * .7, r * .4); c.closePath(); }, .8);
  else el(-r * .55, r * .15, r * .18, r * .26, 0, sk, OUT, .7);
  // 目
  const blink = ((t + (o.seed || 0)) % 3.7) < .12, ec = o.eye || '#3a6fd8';
  for (const [ex, sc] of [[r * .05, .85], [r * .62, 1]]) {
    if (blink) { ln(ex - r * .17 * sc, r * .12, ex + r * .17 * sc, r * .12, 1.1, OUT); continue; }
    el(ex, r * .1, r * .17 * sc, r * .27, 0, '#fff');
    el(ex + r * .02, r * .14, r * .14 * sc, r * .23, 0, lg(0, -r * .1, 0, r * .35, OUT, ec, '#fff'));
    el(ex + r * .02, r * .16, r * .06 * sc, r * .1, 0, OUT);
    dc(ex + r * .07, r * .02, r * .06, '#fff'); dc(ex - r * .04, r * .25, r * .03, '#fff');
    ln(ex - r * .2 * sc, -r * .14, ex + r * .18 * sc, -r * .18, 1.3, OUT);
    ln(ex - r * .12 * sc, -r * .34, ex + r * .16 * sc, -r * .37, .9, o.brow || OUT);
  }
  if (o.blush !== false) { alpha(.45, () => { el(r * .7, r * .48, r * .17, r * .08, 0, '#ff8a9a'); el(r * .05, r * .5, r * .14, r * .07, 0, '#ff8a9a'); }); }
  if (o.grin) P('#fff', () => { c.moveTo(r * .3, r * .62); c.lineTo(r * .75, r * .58); c.quadraticCurveTo(r * .6, r * .78, r * .38, r * .72); c.closePath(); }, .8);
  else ln(r * .42, r * .66, r * .62, r * .63, .9, '#a8404a');
  // 前髪
  P(lg(0, -r * 1.3, 0, r * .4, hc, hc), () => {
    c.moveTo(-r * 1.1, r * .45); c.quadraticCurveTo(-r * 1.25, -r * 1.3, r * .2, -r * 1.25);
    c.quadraticCurveTo(r * 1.2, -r * 1.05, r * 1.08, -r * .05); c.lineTo(r * .82, -r * .45); c.lineTo(r * .68, r * .15); c.lineTo(r * .48, -r * .42);
    c.lineTo(r * .28, -r * .02); c.lineTo(r * .08, -r * .46); c.lineTo(-r * .15, r * .02); c.lineTo(-r * .38, -r * .42); c.lineTo(-r * .62, r * .55); c.closePath();
  }, .9);
  alpha(.5, () => { ln(-r * .6, -r * .85, r * .4, -r * 1.0, r * .12, 'rgba(255,255,255,.7)'); });
  if (o.spiky) for (const q of [[[-r * .9, -r * .5], [-r * 1.9, -r * .7], [-r * 1.0, -r * .1]], [[-r * .6, -r * 1.0], [-r * 1.4, -r * 1.8], [-r * .1, -r * 1.2]], [[-r * .1, -r * 1.2], [r * .3, -r * 2.0], [r * .5, -r * 1.15]], [[r * .5, -r * 1.1], [r * 1.2, -r * 1.6], [r * .9, -r * .7]]]) pl(q, hc, OUT, .9);
  if (o.horn) for (const [hx, sz] of [[-r * .35, 1], [r * .5, .8]]) P(lg(0, -r * 2.4, 0, -r, '#4a3a5a', o.horn), () => { c.moveTo(hx - r * .2, -r * .95); c.quadraticCurveTo(hx - r * 1.1 * sz, -r * 1.9, hx - r * .3 * sz, -r * 2.5 * sz); c.quadraticCurveTo(hx - r * .5 * sz, -r * 1.8, hx + r * .25, -r * 1.0); }, .9);
  if (o.flower) { for (let i = 0; i < 5; i++) el(-r * .55 + Co(i * 1.26) * r * .3, -r * .8 + S(i * 1.26) * r * .3, r * .22, r * .15, i * 1.26, o.flower, OUT, .5); dc(-r * .55, -r * .8, r * .13, '#ffd84a'); }
  if (o.fin) P(lg(-r * 1.6, 0, -r * .5, 0, '#bff6ff', o.fin), () => { c.moveTo(-r * .6, r * .1); c.lineTo(-r * 1.6, -r * .7); c.lineTo(-r * 1.3, -r * .1); c.lineTo(-r * 1.7, r * .2); c.lineTo(-r * .7, r * .45); c.closePath(); }, .7);
  if (o.hood) P(o.hood, () => { c.moveTo(-r * 1.4, r * 1.2); c.quadraticCurveTo(-r * 1.7, -r * 1.6, r * .4, -r * 1.55); c.quadraticCurveTo(r * 1.4, -r * 1.3, r * 1.2, -r * .4); c.lineTo(r * .9, -r * .5); c.quadraticCurveTo(r * .9, -r * 1.15, 0, -r * 1.2); c.quadraticCurveTo(-r * 1.15, -r * 1.0, -r * .95, r * .8); c.closePath(); }, .9);
  c.restore();
}
function insectWing(x, y, a, L, W, fill, edge) {
  c.save(); c.translate(x, y); c.rotate(a);
  P(fill, () => { c.moveTo(0, 0); c.bezierCurveTo(L * .3, -W, L * .9, -W * .8, L, -W * .1); c.bezierCurveTo(L * .9, W * .5, L * .4, W * .7, 0, 0); }, .8, edge);
  c.strokeStyle = edge; c.lineWidth = .6; c.globalAlpha *= .8;
  for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(L * .5, -W * .5 + i * W * .3, L * (.95 - i * .1), -W * .2 + i * W * .22); c.stroke(); }
  for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(L * i * .22, -W * .55); c.lineTo(L * i * .24, W * .3); c.stroke(); }
  c.restore();
}
function batWing(x, y, ang, s, fill, edge, mem) {
  c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s);
  P(fill, () => { c.moveTo(0, 0); c.lineTo(-10, -26); c.lineTo(-36, -31); c.quadraticCurveTo(-31, -19, -40, -12); c.quadraticCurveTo(-29, -11, -29, -2); c.quadraticCurveTo(-19, -6, -17, 4); c.quadraticCurveTo(-8, 0, 0, 7); c.closePath(); }, 1, edge);
  alpha(.5, () => { pth(mem || 'rgba(255,255,255,.15)', null, 0, () => { c.moveTo(-10, -26); c.lineTo(-36, -31); c.quadraticCurveTo(-28, -24, -12, -20); }); });
  for (const [ex, ey] of [[-36, -31], [-40, -12], [-29, -2], [-17, 4]]) ln(-10, -26, ex, ey, 1.2, edge);
  ln(0, 0, -10, -26, 2, edge); dc(-10, -26, 1.6, edge); c.restore();
}
function feather(x, y, ang, L, Wd, c0, c1) {
  c.save(); c.translate(x, y); c.rotate(ang);
  P(lg(0, 0, L, 0, c0, c1), () => { c.moveTo(0, 0); c.quadraticCurveTo(L * .5, -Wd, L, 0); c.quadraticCurveTo(L * .5, Wd * .8, 0, 0); }, .7, 'rgba(90,20,0,.7)');
  ln(1, 0, L * .9, 0, .6, 'rgba(255,240,180,.8)'); c.restore();
}
function gear(x, y, r, rot, col) { c.save(); c.translate(x, y); c.rotate(rot); P(col, () => { for (let i = 0; i < 16; i++) { const a = i / 16 * TAU, rr = i % 2 ? r : r * .78; i ? c.lineTo(Co(a) * rr, S(a) * rr) : c.moveTo(Co(a) * rr, S(a) * rr); } c.closePath(); }, .7); dc(0, 0, r * .35, OUT); c.restore(); }
function rockShape(x, y, r, sd, f1, f2) { P(lg(x - r, y - r, x + r, y + r, f1 || '#b0a088', f2 || '#5f5040'), () => { for (let i = 0; i < 9; i++) { const a = i / 9 * TAU, rr = r * (.78 + ((i * 37 + sd * 11) % 7) / 24); i ? c.lineTo(x + Co(a) * rr, y + S(a) * rr) : c.moveTo(x + Co(a) * rr, y + S(a) * rr); } c.closePath(); }, 1.3); alpha(.35, () => { el(x - r * .3, y - r * .35, r * .4, r * .22, -.4, '#fff'); }); ln(x - r * .2, y + r * .1, x + r * .3, y + r * .35, .8, 'rgba(40,30,20,.6)'); }
function moss(x, y, r, rot) { c.save(); c.translate(x, y); c.rotate(rot || 0); P(lg(0, -r, 0, r, '#9be35a', '#4f9a2a'), () => { c.moveTo(-r, 0); for (let i = 0; i <= 6; i++) c.lineTo(-r + i * r / 3, (i % 2 ? r * .6 : -r * .4) + (i === 3 ? r * .4 : 0)); c.quadraticCurveTo(0, -r * 1.0, -r, 0); }, .6, '#2f5a1a'); c.restore(); }
function leaf(x, y, a, L, col) { c.save(); c.translate(x, y); c.rotate(a); P(lg(0, -L * .3, 0, L * .3, col, '#2f7a24'), () => { c.moveTo(0, 0); c.quadraticCurveTo(L * .5, -L * .38, L, 0); c.quadraticCurveTo(L * .5, L * .38, 0, 0); }, .7, '#1f4a14'); ln(0, 0, L * .9, 0, .6, 'rgba(20,70,10,.7)'); c.restore(); }
function flameLick(x, y, h, w, cIn, cOut, t, sd) { const f = S(t * 9 + sd) * .15; P(lg(x, y - h, x, y, cIn, cOut), () => { c.moveTo(x - w, y); c.quadraticCurveTo(x - w * .9, y - h * .5, x + w * f * 2, y - h); c.quadraticCurveTo(x + w * .9, y - h * .5, x + w, y); c.closePath(); }, 0); }

const CH = {};
// =========================================================================
// 1 雷針の魔蜂 スティンガー
CH[1] = { h: 74, ic: [12, -54, 22], draw(t, k, p, w) {
  const at = k !== 'idle' && k !== 'hit';
  shad(16); c.translate(0, -40 + S(t * 3) * 4);
  const fl = S(t * 48) * .4;
  c.save(); glow('#8fd0ff', 6);
  insectWing(-4, -12, -2.0 + fl, 40, 11, 'rgba(170,220,255,.42)', 'rgba(70,150,230,.95)');
  insectWing(0, -10, -1.55 - fl * .7, 32, 9, 'rgba(190,230,255,.38)', 'rgba(70,150,230,.9)');
  c.restore();
  const rot = at ? (k === 'atk' ? -1.35 * seg(p, .1, .4) + 1.35 * seg(p, .6, .95) : -1.1 * w) : S(t * 2) * .06;
  c.save(); c.translate(-6, -2); c.rotate(rot);
  P(lg(-28, -8, -10, 20, '#ffe86a', '#e4a400'), () => { c.ellipse(-19, 6, 20, 14, .25, 0, TAU); });
  c.save(); c.beginPath(); c.ellipse(-19, 6, 20, 14, .25, 0, TAU); c.clip();
  for (let i = 0; i < 4; i++) { c.save(); c.translate(-6 - i * 8.5, 4 + i * 2); c.rotate(.25); el(0, 0, 3, 16, 0, '#141414'); c.restore(); }
  alpha(.5, () => el(-16, -2, 12, 4, .2, '#fff')); c.restore();
  c.save(); if (at) glow('#fff36b', 16); P('#1b1b1b', () => { c.moveTo(-36, 10); c.lineTo(-51, 20); c.lineTo(-35, 17); c.closePath(); }, .8, at ? '#fff36b' : OUT); c.restore();
  c.restore();
  // 胸（毛のふち）
  P(lg(0, -14, 0, 6, '#3d3d3d', '#0e0e0e'), () => { c.ellipse(3, -4, 11, 10, 0, 0, TAU); });
  for (let i = 0; i < 7; i++) ln(-6 + i * 2.6, -12 - Math.abs(i - 3) * .3, -6.5 + i * 2.6, -15, 1.4, '#e8b800');
  alpha(.4, () => el(0, -9, 5, 2.5, -.3, '#fff'));
  // 脚（黒い節と黄色い関節、かぎ爪）
  for (let i = 0; i < 3; i++) {
    const a = .9 + i * .38 + S(t * 4 + i) * .12 + (at ? w * .6 : 0);
    const [fx, fy, kx, ky] = limb2(i * 5 - 2, 3, a, 11, a + .95 - i * .1, 13, 2.4, '#1b1b1b', 1.7);
    dc(kx, ky, 1.5, '#e8b800'); P('#e8b800', () => { c.moveTo(fx, fy); c.lineTo(fx + 4, fy + 2); c.lineTo(fx + 1, fy - 1); c.closePath(); }, .5);
  }
  // 頭
  c.save(); c.translate(16, -12); c.rotate(at ? w * .2 : S(t * 1.5) * .04);
  P(lg(-8, -8, 8, 8, '#2e2e2e', '#080808'), () => { c.ellipse(0, 0, 9.5, 8.5, 0, 0, TAU); });
  c.save(); glow('#b05cff', 12); P(rg(6, -3, 7, '#f0c8ff', '#a64dff', '#4a0a8a'), () => { c.ellipse(5, -1, 5.5, 6, -.2, 0, TAU); }, .6); c.restore();
  alpha(.6, () => { for (let i = 0; i < 6; i++) dc(3 + (i % 3) * 2, -4 + Math.floor(i / 3) * 2.6, .6, '#fff'); }); dc(6.5, -4, 1.4, '#fff');
  const mj = at ? w * .4 : S(t * 6) * .08;
  c.save(); c.translate(7, 5); c.rotate(mj); P('#111', () => { c.moveTo(0, 0); c.quadraticCurveTo(6, 2, 7, 7); c.quadraticCurveTo(4, 4, 0, 3); }, .5, '#e8b800'); c.restore();
  c.save(); c.translate(8, 4); c.rotate(-mj); P('#111', () => { c.moveTo(0, 0); c.quadraticCurveTo(7, -1, 9, 3); c.quadraticCurveTo(5, 2, 0, 2); }, .5, '#e8b800'); c.restore();
  pth(null, '#111', 1.6, () => { c.moveTo(-1, -8); c.quadraticCurveTo(3, -22 + S(t * 3), 16, -20); c.quadraticCurveTo(19, -19, 17, -16); c.moveTo(-4, -7); c.quadraticCurveTo(-3, -24, 7, -26 + S(t * 3 + 1)); c.quadraticCurveTo(10, -26, 9, -23); });
  c.restore();
  if (at) { c.save(); glow('#fff36b', 12); for (let i = 0; i < 5; i++) { const a = t * 30 + i * 1.3, r = 22 + (i % 2) * 6; pth(null, '#fff36b', 1.4, () => { c.moveTo(Co(a) * r, S(a) * r * .8 - 6); c.lineTo(Co(a + .15) * (r + 5), S(a + .15) * (r + 5) * .8 - 4); c.lineTo(Co(a + .3) * (r + 2), S(a + .3) * (r + 2) * .8 - 6); }); } c.restore(); }
} };
// 2 千年古樹 グランドルイド
CH[2] = { h: 100, ic: [3, -68, 26], draw(t, k, p, w) {
  const at = k !== 'idle' && k !== 'hit', sw = S(t * 1.4) * .03;
  shad(28);
  const raise = k === 'atk' ? (p < .45 ? seg(p, 0, .45) : 1 - seg(p, .45, .7)) : k === 'waza' ? seg(p, 0, .4) - seg(p, .75, 1) : 0;
  const bark = lg(-24, 0, 24, 0, '#5a3c22', '#8a6038', '#4a3018');
  // 根の脚
  for (const [x, d] of [[-10, -1], [10, 1]]) {
    P(bark, () => { c.moveTo(x - 7, -34); c.quadraticCurveTo(x - 9, -14, x - 6 + d * 2, -6); c.lineTo(x - 16, 0); c.lineTo(x - 8, -2); c.lineTo(x - 4, 1); c.lineTo(x + 2, -2); c.lineTo(x + 10 * (d > 0 ? 1.4 : 1), 0); c.lineTo(x + 6, -6); c.quadraticCurveTo(x + 8, -18, x + 7, -34); c.closePath(); }, 1.2);
    ln(x - 2, -30, x - 1, -10, .8, '#3a2614'); ln(x + 3, -28, x + 2, -8, .8, '#3a2614');
  }
  c.save(); c.rotate(sw);
  // 頭上の枝と葉（奥）
  for (const [bx, by, a, L] of [[-10, -88, -2.2, 18], [8, -90, -1.0, 20], [-2, -94, -1.6, 16]]) { const ex = bx + Co(a) * L, ey = by + S(a) * L; lo(bx, by, ex, ey, 4, '#6a4a2a'); for (let i = 0; i < 4; i++) leaf(ex + Co(a + i * .8) * 3, ey + S(a + i * .8) * 3, a - .8 + i * .55 + S(t * 2 + i) * .1, 11, i % 2 ? '#7fd84a' : '#5fbf3a'); }
  // 胴
  P(lg(-24, -90, 24, -30, '#8a6038', '#5a3c22'), () => { c.moveTo(-20, -30); c.quadraticCurveTo(-28, -60, -22, -82); c.quadraticCurveTo(-16, -96, -4, -92); c.lineTo(2, -98); c.lineTo(8, -92); c.quadraticCurveTo(22, -94, 22, -80); c.quadraticCurveTo(28, -60, 20, -30); c.quadraticCurveTo(0, -24, -20, -30); }, 1.4);
  c.strokeStyle = 'rgba(40,24,10,.75)'; c.lineWidth = 1.1;
  for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(-16 + i * 6.5, -32); c.bezierCurveTo(-18 + i * 6.5 + S(i) * 5, -50, -12 + i * 6, -62, -14 + i * 5.5, -86); c.stroke(); }
  alpha(.25, () => el(-10, -70, 6, 18, .1, '#fff'));
  // こけ
  moss(-14, -44, 7, .3); moss(14, -76, 6, -.4); moss(-18, -78, 5, .5); moss(4, -36, 6, 0);
  // 顔：うろの目と口
  P('#1a0e06', () => { c.ellipse(-6, -70, 5.5, 4.5, .2, 0, TAU); }, .8); P('#1a0e06', () => { c.ellipse(9, -70, 5.5, 4.5, -.2, 0, TAU); }, .8);
  eye(-6, -70, 2.6, '#ffd84a'); eye(9, -70, 2.6, '#ffd84a');
  ln(-12, -78, -1, -74, 1.6, '#3a2614'); ln(4, -74, 15, -78, 1.6, '#3a2614');
  const mo = at ? w * 5 : S(t * 2) * .6;
  P('#140a04', () => { c.moveTo(-10, -60); c.quadraticCurveTo(2, -63, 14, -60); c.lineTo(11, -50 - mo); c.quadraticCurveTo(2, -46 - mo, -7, -50 - mo); c.closePath(); }, 1);
  for (let i = 0; i < 6; i++) pl([[-8 + i * 3.6, -61], [-6.2 + i * 3.6, -56], [-4.4 + i * 3.6, -61]], '#efe4c0', OUT, .5);
  for (let i = 0; i < 5; i++) pl([[-6 + i * 3.6, -49 - mo], [-4.2 + i * 3.6, -53 - mo], [-2.4 + i * 3.6, -49 - mo]], '#efe4c0', OUT, .5);
  alpha(.9, () => { pth('#6fcf3f', null, 0, () => { c.moveTo(-8, -50 - mo); c.quadraticCurveTo(-8, -44 - mo + S(t * 2), -6, -42 - mo); c.quadraticCurveTo(-4, -46 - mo, -4, -50 - mo); }); });
  // 枝の腕
  for (const side of [-1, 1]) {
    const up = side > 0 ? raise : raise * (k === 'waza' ? 1 : .3);
    const sx = side * 18, a1 = side > 0 ? lerp(.85, -1.9, up) : lerp(2.3, -2.0, up), a2 = a1 + (side > 0 ? .55 : -.5) * (1 - up);
    const [hx, hy, ex, ey] = limb2(sx, -70, a1 + S(t * 1.5 + side) * .05, 22, a2, 20, 9, '#6a4a2a', 7);
    moss(ex, ey - 3, 4, a1);
    for (let f = 0; f < 4; f++) { const fa = a2 + (f - 1.5) * .45; const mx = hx + Co(fa) * 6, my = hy + S(fa) * 6; lo(hx, hy, mx, my, 2.6, '#5a3c22'); lo(mx, my, mx + Co(fa + .5) * 6, my + S(fa + .5) * 6, 1.8, '#4a3018'); }
    if (side < 0) for (let i = 0; i < 2; i++) leaf(ex - 2, ey - 2, -2.5 + i * .6, 9, '#7fd84a');
  }
  // 手前の葉
  for (let i = 0; i < 7; i++) { const a = -2.5 + i * .33; leaf(Co(a) * 18, -92 + S(a) * 9, a + S(t * 2 + i) * .15, 12, i % 2 ? '#8fe85a' : '#5fbf3a'); }
  c.restore();
  if (at) { c.save(); glow('#8be36b', 10); for (let i = 0; i < 5; i++) { const ph = (t * 1.4 + i / 5) % 1; alpha(1 - ph, () => leaf(-24 + i * 12, -10 - ph * 80, ph * 6, 7, '#8be36b')); } c.restore(); }
} };
// 3 幻光の海月 ルミナ
CH[3] = { h: 80, ic: [0, -58, 22], draw(t, k, p, w) {
  const at = k !== 'idle' && k !== 'hit';
  shad(14); c.translate(0, -30 + S(t * 1.6) * 6);
  const pulse = (k === 'atk' ? w : k === 'waza' ? Math.abs(S(p * Math.PI * 3)) : 0) * .25 + S(t * 2) * .05;
  // 細い触手
  for (let i = 0; i < 9; i++) {
    const x0 = -17 + i * 4.2;
    c.save(); glow('#8fa0ff', 4);
    pth(null, i % 2 ? 'rgba(170,140,255,.85)' : 'rgba(120,180,255,.85)', 1.2, () => { c.moveTo(x0, -4); for (let j = 1; j <= 10; j++) c.lineTo(x0 + S(t * 3 + j * .7 + i) * (1.5 + j * .5) + (at ? w * j * 2.4 : 0), -4 + j * 5.2); });
    c.restore();
  }
  // 口腕（フリル）
  for (let i = 0; i < 4; i++) {
    const x0 = -8 + i * 5.3;
    c.save(); glow('#c9a7ff', 8);
    pth(lg(0, -4, 0, 40, 'rgba(210,180,255,.9)', 'rgba(140,100,255,.35)'), 'rgba(230,210,255,.9)', .8, () => {
      c.moveTo(x0 - 2, -4); for (let j = 1; j <= 7; j++) { const x = x0 + S(t * 2.4 + j * .9 + i) * (2 + j * .6) + (at ? w * j * 1.8 : 0); c.lineTo(x - 2.5 - (j % 2) * 1.5, -4 + j * 5.5); }
      for (let j = 7; j >= 1; j--) { const x = x0 + S(t * 2.4 + j * .9 + i) * (2 + j * .6) + (at ? w * j * 1.8 : 0); c.lineTo(x + 2.5 + (j % 2) * 1.5, -4 + j * 5.5); }
    });
    c.restore();
  }
  c.save(); c.scale(1 + pulse * .5, 1 - pulse); glow('#8fdcff', 20);
  P(lg(0, -38, 0, -2, 'rgba(170,220,255,.95)', 'rgba(110,120,255,.8)'), () => { c.moveTo(-24, -4); c.bezierCurveTo(-27, -36, 27, -36, 24, -4); for (let i = 0; i <= 8; i++) c.quadraticCurveTo(24 - i * 6 + 3, 2 + (i % 2) * 2, 24 - (i + 1) * 6, -3); }, 1, 'rgba(230,245,255,.95)');
  nog();
  el(0, -18, 12, 9, 0, rg(0, -18, 13, '#ffffff', 'rgba(230,160,255,.95)', 'rgba(160,80,255,0)'));
  alpha(.6, () => { for (let i = 0; i < 4; i++) el(Co(i * 1.57 + .4) * 6, -18 + S(i * 1.57 + .4) * 4, 3, 1.8, i * 1.57, '#f6d8ff'); });
  el(-9, -28, 7, 3, -.45, 'rgba(255,255,255,.75)'); el(10, -26, 2.5, 1.2, .4, 'rgba(255,255,255,.6)');
  c.restore();
  c.save(); glow('#c9a7ff', 12); for (let i = 0; i < 6; i++) { const a = t * (at ? 5 : 1.2) + i * 1.05; dc(Co(a) * 30, -16 + S(a) * 20, 1.4 + (i % 2), '#efe0ff'); } c.restore();
} };
// 4 刻の番人 クロノス
CH[4] = { h: 86, ic: [3, -64, 22], draw(t, k, p, w) {
  const at = k !== 'idle' && k !== 'hit';
  shad(20);
  // ブーツと脚（機械）
  for (const [x, a] of [[-8, 1.62], [8, 1.5]]) { const [fx, fy, kx, ky] = limb2(x, -26, a, 11, 1.6, 10, 4, '#6a5030', 3.4); gear(kx, ky, 3, t * 2, '#c9962e'); P(lg(0, fy - 8, 0, fy + 1, '#7a4a24', '#3a2410'), () => { c.moveTo(fx - 5, fy - 8); c.lineTo(fx + 4, fy - 8); c.lineTo(fx + 8, fy - 2); c.lineTo(fx + 8, fy + 1); c.lineTo(fx - 6, fy + 1); c.closePath(); }, 1); ln(fx - 5, fy - 5, fx + 5, fy - 5, 1, '#c9962e'); }
  // 背中の棒
  lo(-14, -78, -4, -30, 2.4, '#5a4020'); dc(-14, -79, 2.4, '#c9962e');
  // マント（ぼろぼろ）
  const fl = S(t * 3) * 2;
  P(lg(0, -70, 0, -16, '#a8302a', '#5a1410'), () => { c.moveTo(-16, -64); c.quadraticCurveTo(-28, -42, -26 + fl, -18); c.lineTo(-21 + fl, -22); c.lineTo(-18 + fl, -12); c.lineTo(-12, -20); c.lineTo(-8, -14); c.lineTo(-2, -22); c.lineTo(6, -16); c.lineTo(12, -22); c.lineTo(20, -18); c.quadraticCurveTo(24, -42, 16, -64); c.closePath(); }, 1.2);
  c.strokeStyle = 'rgba(60,10,8,.6)'; c.lineWidth = 1; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-12 + i * 8, -58); c.quadraticCurveTo(-14 + i * 8 + fl * .5, -40, -12 + i * 8, -22); c.stroke(); }
  ln(-22 + fl, -26, 20, -24, 1.4, '#c9962e');
  // 胸の時計と鎖
  pth(null, '#c9962e', 1, () => { c.moveTo(-10, -50); c.quadraticCurveTo(-4, -44, 1, -46); });
  c.save(); c.translate(2, -40);
  P(rg(-2, -2, 11, '#fff8e0', '#e8dcb8'), () => { c.arc(0, 0, 9.5, 0, TAU); }, 2.4, '#b8862a');
  dc(0, -11, 2, '#c9962e');
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; ln(Co(a) * 6.8, S(a) * 6.8, Co(a) * 8, S(a) * 8, i % 3 ? .6 : 1.2, '#333'); }
  const sp = at ? 16 : 1; ln(0, 0, Co(t * sp - 1.57) * 6.4, S(t * sp - 1.57) * 6.4, 1, '#222'); ln(0, 0, Co(t * sp / 12 - 1) * 4.2, S(t * sp / 12 - 1) * 4.2, 1.6, '#222'); dc(0, 0, 1, '#b8862a');
  c.restore();
  // フード
  P(lg(0, -88, 0, -52, '#b8342a', '#6a1a14'), () => { c.moveTo(-18, -52); c.quadraticCurveTo(-22, -82, 0, -86); c.quadraticCurveTo(22, -84, 20, -56); c.quadraticCurveTo(2, -48, -18, -52); c.closePath(); }, 1.2);
  // 顔板
  P(rg(2, -66, 12, '#2a2018', '#0a0806'), () => { c.arc(3, -66, 11, 0, TAU); }, 2.6, '#c9962e');
  pth(null, '#8a6a20', .8, () => { c.arc(3, -66, 9, 0, TAU); });
  eye(-1, -67, 3, '#ffd84a'); eye(8, -67, 3, '#ffd84a');
  // 帽子のえんとつ
  P('#5a4430', () => { c.rect(-2, -96, 9, 10); }, 1); P('#6a5038', () => { c.rect(-4, -98, 13, 3); }, 1); gear(10, -88, 3.2, -t * 2, '#c9962e');
  // ランタンの腕（機械）
  const sa = at ? lerp(1.3, -.4, seg(p, 0, .4)) + seg(p, .6, 1) * 1.7 : 1.3 + S(t * 1.5) * .08;
  const [hx, hy, ex, ey] = limb2(14, -54, sa, 13, sa + .4, 11, 4.4, '#8a6a3a', 3.8);
  gear(ex, ey, 3, -t * 3, '#c9962e');
  P('#8a6a3a', () => { c.arc(hx, hy, 3, 0, TAU); }, .8);
  ln(hx, hy, hx, hy + 6, 1.2, '#444');
  c.save(); c.translate(hx, hy + 13); const fk = .85 + S(t * 17) * .1 + (at ? .45 : 0);
  P('#3a2a1a', () => { c.moveTo(-6, -7); c.lineTo(6, -7); c.lineTo(4, -10); c.lineTo(-4, -10); c.closePath(); }, .8);
  P('rgba(255,200,120,.25)', () => { c.moveTo(-5, -7); c.lineTo(5, -7); c.lineTo(6, 4); c.lineTo(3, 8); c.lineTo(-3, 8); c.lineTo(-6, 4); c.closePath(); }, 1.2, '#b8862a');
  ln(-2, -7, -2, 8, .8, '#b8862a'); ln(2, -7, 2, 8, .8, '#b8862a');
  glow('#ffb300', 18 * fk); el(0, 1, 3.4 * fk, 5 * fk, 0, rg(0, 1, 5, '#fff7c0', '#ffb300', 'rgba(255,120,0,.2)')); nog();
  P('#3a2a1a', () => { c.rect(-4, 8, 8, 3); }, .8); P('#b8862a', () => { c.moveTo(-1, 11); c.lineTo(1, 11); c.lineTo(0, 15); c.closePath(); }, .5);
  c.restore();
  const [h2x, h2y, e2x, e2y] = limb2(-14, -54, 2.2, 12, 1.7, 10, 4.4, '#8a6a3a', 3.8); gear(e2x, e2y, 3, t * 3, '#c9962e');
  P('#8a6a3a', () => { c.arc(h2x, h2y, 3, 0, TAU); }, .8);
} };
// 5 蒼海竜 リヴァイアス
CH[5] = { h: 96, ic: [24, -74, 22], draw(t, k, p, w) {
  const at = k !== 'idle' && k !== 'hit';
  shad(24);
  const lunge = k === 'atk' ? w * 10 : k === 'waza' ? -6 * seg(p, 0, .3) + 16 * seg(p, .3, .5) : 0;
  const N = 26, pts = [];
  for (let i = 0; i <= N; i++) { const u = i / N; pts.push([lerp(-18, 6, u) + S(u * 7.2 + t * 2) * 17 * (1 - u * .45) + u * lunge, lerp(-6, -72, u) + S(t * 2 + u * 3) * 2]); }
  // 尾びれ
  P(lg(-40, 0, -10, -10, '#2f7fd8', '#bfe9ff'), () => { const [x, y] = pts[0]; c.moveTo(x + 2, y); c.lineTo(x - 22, y + 2 + S(t * 4) * 3); c.lineTo(x - 14, y - 4); c.lineTo(x - 20, y - 14 + S(t * 4) * 3); c.lineTo(x - 2, y - 8); c.closePath(); }, 1);
  // 背びれ
  for (let i = 2; i < N - 2; i += 2) { const [x, y] = pts[i], r = 6.5 + S(i / N * Math.PI) * 3.5; P(lg(x, y - r - 10, x, y - r, '#e8fbff', '#3f93e8'), () => { c.moveTo(x - 5, y - r + 2); c.lineTo(x - 8, y - r - 9); c.lineTo(x + 2, y - r + 1); c.closePath(); }, .7); }
  // 胴（うろこ・白い腹）
  for (let i = 0; i < N; i++) {
    const [x, y] = pts[i], r = 6.5 + S(i / N * Math.PI) * 3.5;
    P(lg(x, y - r, x, y + r, '#6abaff', '#2a6ad0'), () => { c.arc(x, y, r, 0, TAU); }, .8);
    P(lg(x, y - r * .6, x + 6, y, '#ffffff', '#cfe4f8'), () => { c.ellipse(x + 3, y, r * .55, r * .75, 0, 0, TAU); }, .5, '#8aaed0');
    ln(x + 1, y - r * .3, x + 5, y - r * .3, .5, '#9ab8d8');
    alpha(.5, () => dc(x - 2, y - r * .5, 1.6, '#cfe8ff'));
  }
  const [hx, hy] = pts[N];
  c.save(); c.translate(hx, hy); c.rotate(-.15 + (at ? -.2 * w : S(t * 1.6) * .05));
  // 角とたてがみ
  for (let i = 0; i < 3; i++) P(lg(-20, -20, 0, -5, '#ffffff', '#6abaff'), () => { c.moveTo(-6 + i * 3, -6); c.lineTo(-22 + i * 4, -18 - i * 3); c.lineTo(-14 + i * 4, -8 - i); c.lineTo(-2 + i * 3, -8); c.closePath(); }, .8);
  P('#e8fbff', () => { c.moveTo(-2, -7); c.quadraticCurveTo(-8, -22, -2, -26); c.quadraticCurveTo(-2, -16, 4, -9); c.closePath(); }, .8);
  const jaw = at ? .55 * w + .1 : .12 + S(t * 2) * .04;
  c.save(); c.translate(2, 3); c.rotate(jaw);
  P(lg(0, 0, 0, 8, '#3f93e8', '#1f5fa8'), () => { c.moveTo(0, 0); c.lineTo(22, 2); c.lineTo(18, 8); c.lineTo(0, 7); c.closePath(); }, 1);
  for (let i = 0; i < 5; i++) pl([[3 + i * 3.6, 1.5], [5 + i * 3.6, -2.5], [6.6 + i * 3.6, 1.5]], '#fff', OUT, .4);
  c.restore();
  P('#a8204a', () => { c.moveTo(4, 3); c.lineTo(18, 3); c.lineTo(8, 6); c.closePath(); }, 0);
  P(lg(0, -10, 0, 6, '#6abaff', '#2a6ad0'), () => { c.moveTo(-9, 3); c.quadraticCurveTo(-9, -11, 6, -10); c.lineTo(26, -2); c.lineTo(22, 4); c.lineTo(0, 4); c.closePath(); }, 1.1);
  for (let i = 0; i < 4; i++) pl([[5 + i * 4.4, 3.6], [7 + i * 4.4, 7], [9 + i * 4.4, 3.6]], '#fff', OUT, .4);
  pth(null, '#bfe9ff', 1, () => { c.moveTo(22, 0); c.quadraticCurveTo(30, 4 + S(t * 3) * 2, 34, 0); });
  eye(7, -4, 2.4, '#ffe14a'); ln(3, -7, 11, -6, 1.2, OUT);
  if (at) { glow('#8fdcff', 18); dc(24, 4, 3 + w * 6, 'rgba(200,240,255,.85)'); }
  c.restore();
} };
// 6 冥府の影 ネクロシェイド
CH[6] = { h: 84, ic: [3, -66, 20], draw(t, k, p, w) {
  const at = k !== 'idle' && k !== 'hit';
  shad(16); c.translate(0, -6 + S(t * 1.8) * 4);
  c.save(); glow('#b67bff', 16);
  for (let i = 0; i < 8; i++) { const ph = (t * .8 + i / 8) % 1; alpha(.6 * (1 - ph), () => flameLick(-22 + i * 6 + S(t * 3 + i) * 3, -24 - ph * 46, 14 * (1 - ph) + 4, 5 * (1 - ph) + 2, '#e0c0ff', '#7a3cff', t, i)); }
  c.restore();
  // 奥の衣
  P(lg(0, -70, 0, 0, '#2a1650', '#0c0618'), () => { c.moveTo(-10, -60); c.quadraticCurveTo(-30, -30, -28, 0); for (let i = 0; i < 5; i++) { c.lineTo(-24 + i * 6, -8 + S(t * 3 + i) * 2); c.lineTo(-20 + i * 6, 4 + S(t * 4 + i) * 3); } c.lineTo(-4, -40); c.closePath(); }, 1);
  P(lg(0, -72, 0, 0, '#4a2a80', '#160a2a'), () => {
    c.moveTo(-13, -60); c.quadraticCurveTo(-24, -30, -20, -4);
    for (let i = 0; i < 6; i++) { const x = -20 + i * 7.5; c.lineTo(x + 3.5, 4 + S(t * 4 + i) * 4); c.lineTo(x + 7.5, -6 + S(t * 3 + i) * 2); }
    c.quadraticCurveTo(22, -30, 13, -60); c.closePath();
  }, 1.2);
  c.strokeStyle = 'rgba(160,100,255,.35)'; c.lineWidth = 1; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-10 + i * 6, -56); c.quadraticCurveTo(-12 + i * 6 + S(t + i) * 3, -30, -12 + i * 7, -4); c.stroke(); }
  // 鎖
  for (let i = 0; i < 9; i++) { const x = -12 + i * 3.2, y = -42 + i * 1.7 + S(t * 2 + i * .5) * .6; el(x, y, 2, 1.3, i % 2 ? .5 : 1.6, null, '#9a9ab0', 1.1); }
  for (let i = 0; i < 6; i++) el(4 + i * 2.6, -30 + i * 2.2, 1.8, 1.2, i % 2 ? .3 : 1.5, null, '#8a8aa0', 1);
  // 腕と爪
  const reach = at ? w : 0;
  for (const side of [1, -1]) {
    const sx = side * 11, a1 = side > 0 ? lerp(1.1, -.15, reach) : lerp(2, 1.2, reach * .5), a2 = a1 + (side > 0 ? -.2 : .4);
    P('#3a2266', () => { c.moveTo(sx - 4, -56); c.lineTo(sx + Co(a1) * 14 + 5, -56 + S(a1) * 14 - 2); c.lineTo(sx + Co(a1) * 14 - 1, -56 + S(a1) * 14 + 6); c.closePath(); }, .8);
    const [hx, hy] = limb2(sx, -54, a1, 14, a2, 12, 4.4, '#5a3a8a', 3.6);
    c.save(); glow('#b67bff', at ? 16 : 6); for (let f = 0; f < 4; f++) { const fa = a2 + (f - 1.5) * .38; pth(null, '#d8b8ff', 1.4, () => { c.moveTo(hx, hy); c.quadraticCurveTo(hx + Co(fa) * 6, hy + S(fa) * 6, hx + Co(fa + .4) * 10, hy + S(fa + .4) * 10); }); } c.restore();
  }
  // フード
  P(lg(-14, -90, 14, -54, '#3e2470', '#1a0c30'), () => { c.moveTo(-16, -54); c.quadraticCurveTo(-18, -82, -2, -90 + S(t * 2)); c.quadraticCurveTo(-6, -82, 18, -74); c.quadraticCurveTo(20, -60, 15, -52); c.closePath(); }, 1.2);
  P('#050108', () => { c.ellipse(3, -66, 9.5, 10, 0, 0, TAU); }, 0);
  eye(0, -67, 2.6, '#c06bff'); eye(8, -67, 2.6, '#c06bff');
  ln(-14, -58, 12, -56, 1, 'rgba(160,100,255,.6)');
} };
// 7 氷牙狼 フロストファング
CH[7] = { h: 66, ic: [28, -40, 18], draw(t, k, p, w) {
  const at = k !== 'idle' && k !== 'hit', run = at ? t * 18 : 0, br = S(t * 2) * .8;
  shad(28);
  const crouch = k === 'atk' ? (p < .3 ? seg(p, 0, .3) : 1 - seg(p, .3, .5)) : 0, howl = k === 'waza' ? Math.min(seg(p, 0, .25), 1 - seg(p, .8, 1)) : 0;
  c.translate(0, crouch * 6); c.rotate(-howl * .2 + (k === 'atk' ? -.15 * seg(p, .3, .5) + .15 * seg(p, .6, 1) : 0));
  const fur = lg(0, -40, 0, -10, '#ffffff', '#c6d4e6');
  const legs = [[-16, 0, '#c9d6e8'], [12, .5, '#c9d6e8'], [-10, 1, '#eef4fb'], [18, 1.5, '#eef4fb']];
  legs.forEach(([x, ph, col], i) => { const a = 1.4 + (at ? S(run + ph * 2) * .5 : 0); const [fx, fy] = limb2(x, -22, a, 11, 1.7 - (i % 2 ? .3 : 0), 12, 7, col, 5.5); P(col, () => { c.ellipse(fx + 2, fy - 1, 4.5, 2.5, 0, 0, TAU); }, .8); for (let f = 0; f < 3; f++) P('#3f8cff', () => { c.moveTo(fx + 2 + f * 2, fy); c.lineTo(fx + 5 + f * 2, fy + 2.5); c.lineTo(fx + 3 + f * 2, fy - .5); c.closePath(); }, .4); });
  // しっぽ
  P(fur, () => { c.moveTo(-20, -30); c.quadraticCurveTo(-38, -38 + S(t * 3) * 4, -44, -24 + S(t * 3) * 5); c.lineTo(-38, -26); c.lineTo(-40, -20); c.quadraticCurveTo(-30, -24, -18, -22); c.closePath(); }, 1);
  // 体（毛並み）
  P(fur, () => { c.moveTo(-22, -24); c.quadraticCurveTo(-26, -38 + br, -10, -38 + br); c.lineTo(14, -38 + br); c.quadraticCurveTo(26, -38, 24, -22); c.quadraticCurveTo(18, -14, 8, -16); c.lineTo(6, -12); c.lineTo(2, -16); c.lineTo(-6, -12); c.lineTo(-10, -16); c.quadraticCurveTo(-20, -14, -22, -24); c.closePath(); }, 1.2);
  c.strokeStyle = 'rgba(120,150,190,.7)'; c.lineWidth = .8; for (let i = 0; i < 8; i++) { c.beginPath(); c.moveTo(-18 + i * 5, -30); c.quadraticCurveTo(-16 + i * 5, -26, -19 + i * 5, -22); c.stroke(); }
  // 背中の氷の結晶
  c.save(); glow('#6fc3ff', 10);
  for (let i = 0; i < 9; i++) { const x = -18 + i * 5, h = 11 + S(i * 1.7) * 5 + (at ? 4 : 0) + (i > 5 ? 4 : 0), lean = -.15 + i * .03; P(lg(x, -38 - h, x, -36, '#eaffff', i % 2 ? '#4aa8ff' : '#2a7fe8'), () => { c.moveTo(x - 3.5, -35); c.lineTo(x + Co(-1.57 + lean) * h + 1, -36 - h); c.lineTo(x + 3.5, -35); c.closePath(); }, .7, '#1a5ab8'); ln(x - .5, -37, x + Co(-1.57 + lean) * h * .8, -36 - h * .8, .6, 'rgba(255,255,255,.9)'); }
  c.restore();
  // 頭
  c.save(); c.translate(23, -34); c.rotate(-howl * .9 + (k === 'atk' ? -.2 * w : 0));
  P(fur, () => { c.moveTo(-8, 6); c.quadraticCurveTo(-10, -8, 0, -9); c.quadraticCurveTo(8, -8, 10, -3); c.lineTo(20, -1); c.lineTo(19, 3); c.lineTo(6, 6); c.closePath(); }, 1.1);
  for (const [x0, col] of [[-4, '#e8f0fa'], [2, '#d0dcec']]) P(col, () => { c.moveTo(x0, -7); c.lineTo(x0 + 2, -18); c.lineTo(x0 + 6, -6); c.closePath(); }, .9);
  P('#ffb8c8', () => { c.moveTo(0, -8); c.lineTo(1.6, -15); c.lineTo(3.6, -8); c.closePath(); }, 0);
  for (let i = 0; i < 3; i++) P('#fff', () => { c.moveTo(-9, -2 + i * 3); c.lineTo(-14, -1 + i * 3); c.lineTo(-8, 1 + i * 3); c.closePath(); }, .6);
  const jaw = at ? .55 * w + howl * .4 : .05;
  c.save(); c.translate(5, 4); c.rotate(jaw);
  P('#c8d4e4', () => { c.moveTo(0, 0); c.lineTo(13, -1); c.lineTo(11, 4); c.lineTo(0, 4); c.closePath(); }, 1);
  P('#c0394b', () => { c.moveTo(1, 0); c.lineTo(11, -.5); c.lineTo(8, 1.5); c.closePath(); }, 0);
  for (const x of [4, 8, 11]) pl([[x, -.5], [x + 1, -3.5], [x + 2, -.5]], '#fff', OUT, .4);
  c.restore();
  for (const x of [7, 11, 15]) pl([[x, 3.6], [x + 1, 7], [x + 2, 3.6]], '#fff', OUT, .4);
  dc(19.5, .6, 1.6, '#111'); ln(4, -3, 11, -2.5, 1.2, OUT);
  c.save(); glow('#6fc3ff', 8); P('#bfefff', () => { c.ellipse(7, -1.2, 2, 1.4, -.2, 0, TAU); }, .6); dc(7.5, -1.4, .7, OUT); c.restore();
  c.restore();
} };
// 8 若葉の妖精 シルフィ
CH[8] = { h: 74, ic: [2, -56, 15], draw(t, k, p, w) {
  const at = k !== 'idle' && k !== 'hit';
  shad(10); c.translate(0, -14 + S(t * 2.2) * 4);
  const fl = S(t * 14) * .35;
  c.save(); glow('#c8ffb0', 8);
  insectWing(-3, -40, -2.4 - fl, 36, 13, 'rgba(200,255,180,.45)', 'rgba(100,200,80,.95)');
  insectWing(-3, -38, -1.6 + fl * .6, 30, 11, 'rgba(210,255,190,.4)', 'rgba(100,200,80,.9)');
  insectWing(-3, -36, -3.1 + fl * .5, 24, 8, 'rgba(210,255,190,.4)', 'rgba(100,200,80,.9)');
  c.restore();
  // 脚とつる
  const [f1x, f1y] = limb2(-2, -20, 1.9, 9, 1.75, 10, 2.6, '#ffe6d5', 2.2);
  const [f2x, f2y] = limb2(2, -20, 1.45 + S(t * 2) * .1, 9, 1.95, 10, 2.6, '#ffe6d5', 2.2);
  for (const [fx, fy] of [[f1x, f1y], [f2x, f2y]]) { P('#5fbf3f', () => { c.ellipse(fx + 1, fy, 3, 1.6, 0, 0, TAU); }, .6); pth(null, '#3f9f2f', .8, () => { c.moveTo(fx, fy - 2); for (let i = 1; i < 5; i++) c.quadraticCurveTo(fx + (i % 2 ? 3 : -3), fy - 2 - i * 2.5, fx, fy - 2 - i * 3.2); }); }
  // 葉っぱのドレス（何枚も重ねる）
  for (let i = 0; i < 9; i++) { const a = 1.2 + (i - 4) * .2 + S(t * 3 + i) * .06; leaf(-1 + (i - 4) * 1.2, -24, a, 12 - Math.abs(i - 4) * .8, i % 2 ? '#7fd84a' : '#4faf2f'); }
  P(lg(0, -42, 0, -22, '#8fe05a', '#4f9f2f'), () => { c.moveTo(-6, -42); c.lineTo(6, -42); c.lineTo(8, -24); c.quadraticCurveTo(0, -21, -8, -24); c.closePath(); }, .9);
  ln(-6, -36, 6, -34, .7, '#2f6a1a'); pth(null, '#3f9f2f', .9, () => { c.moveTo(-7, -26); c.quadraticCurveTo(0, -30, 7, -26); });
  // 腕
  const thr = at ? w : 0;
  const [hx, hy] = limb2(5, -40, lerp(1.4, -.3, thr), 8, lerp(1.6, -.4, thr), 8, 2.4, '#ffe6d5', 2.1);
  limb2(-5, -40, 2.1 + (k === 'waza' ? -2.5 * w : 0), 8, 2.0 + (k === 'waza' ? -2.4 * w : 0), 7, 2.4, '#ffe6d5', 2.1);
  if (at) { c.save(); glow('#8be36b', 16); dc(hx + 2, hy, 2.5 * w + 1, '#e6ffd8'); c.restore(); }
  animeHead(1, -50, 8, { t, hair: '#8fe05a', hairDark: '#4f9f2f', eye: '#2f9f3f', back: true, long: 3, flower: '#fff', ear: true, seed: 1 });
  for (let i = 0; i < 3; i++) leaf(-5 + i * 3, -60, -2.4 + i * .5, 6, '#5fbf3f');
} };
// 9 氷原の皇帝 ペンギュラス
CH[9] = { h: 80, ic: [8, -56, 20], draw(t, k, p, w) {
  const at = k !== 'idle' && k !== 'hit', wad = S(t * 3) * .05;
  shad(20);
  const slide = k === 'atk' ? Math.min(seg(p, 0, .25), 1 - seg(p, .75, 1)) : 0;
  c.translate(0, -slide * 4); c.rotate(slide * 1.35 + wad);
  if (!slide) for (const x of [-7, 8]) P('#ff9a1a', () => { c.moveTo(x - 6, 0); c.lineTo(x + 7, 0); c.lineTo(x + 5, -3); c.lineTo(x - 4, -3); c.closePath(); }, .9);
  // マント（裏地と表）
  const fl = S(t * 2) * 2;
  P('#7a0a0a', () => { c.moveTo(-8, -58); c.quadraticCurveTo(-34, -40, -28 + fl, 0); c.lineTo(10, -2); c.lineTo(2, -54); c.closePath(); }, 1);
  P(lg(-26, -60, -6, 0, '#e03a3a', '#9a1414'), () => { c.moveTo(-8, -58); c.quadraticCurveTo(-32, -40, -26 + fl, -1); c.lineTo(-6, -3); c.lineTo(-2, -54); c.closePath(); }, 1.1);
  ln(-26 + fl, -1, -6, -3, 2.2, '#e0a800'); c.strokeStyle = 'rgba(255,220,120,.8)'; c.lineWidth = .7; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-10 - i * 4, -50); c.quadraticCurveTo(-18 - i * 4 + fl * .3, -26, -16 - i * 3 + fl, -4); c.stroke(); }
  // 体
  P(lg(-16, -50, 16, 0, '#2e3448', '#121624'), () => { c.ellipse(1, -26, 18, 26, 0, 0, TAU); }, 1.2);
  P(lg(0, -46, 0, -2, '#ffffff', '#dfe4ee'), () => { c.ellipse(5, -24, 12.5, 20, 0, 0, TAU); }, .8);
  alpha(.35, () => el(1, -36, 5, 8, .2, '#fff'));
  // 毛皮の襟（白と黒の点）
  for (let i = 0; i < 9; i++) P('#fbfbff', () => { c.arc(-14 + i * 3.6, -50 + Math.abs(i - 4) * .9, 3.8, 0, TAU); }, .6);
  for (let i = 0; i < 4; i++) P(OUT, () => { c.moveTo(-10 + i * 7, -50); c.lineTo(-9 + i * 7, -46); c.lineTo(-8 + i * 7, -50); c.closePath(); }, 0);
  pth(null, '#e0a800', 1, () => { c.moveTo(-6, -46); c.quadraticCurveTo(3, -38, 12, -46); });
  c.save(); glow('#ff3a3a', 6); P('#c22', () => { c.arc(3, -42, 2.4, 0, TAU); }, .7); c.restore(); P('#ffd23f', () => { c.arc(3, -42, 3.4, 0, TAU); c.arc(3, -42, 2.2, 0, TAU, true); }, 0);
  // 頭
  P(lg(0, -66, 0, -46, '#2e3448', '#121624'), () => { c.ellipse(3, -56, 12.5, 10.5, 0, 0, TAU); }, 1.2);
  P('#fff', () => { c.ellipse(9, -56, 5.5, 4.5, 0, 0, TAU); }, 0);
  dc(10, -57, 2.1, OUT); dc(10.6, -57.8, .8, '#fff'); ln(5, -61, 13, -60, 1.3, OUT);
  P(lg(0, -56, 0, -50, '#ffb33a', '#e06a00'), () => { c.moveTo(12, -54); c.lineTo(24, -51); c.lineTo(12, -48.5); c.closePath(); }, 1);
  // 王冠
  c.save(); glow('#ffd23f', at ? 14 : 4);
  P(lg(0, -80, 0, -63, '#fff6b0', '#d89a00'), () => { c.moveTo(-9, -64); c.lineTo(-11, -76); c.lineTo(-5, -69); c.lineTo(0, -80); c.lineTo(5, -69); c.lineTo(11, -76); c.lineTo(9, -64); c.closePath(); }, 1, '#7a4a00');
  nog(); P('#d42a2a', () => { c.rect(-9, -66, 18, 2.6); }, 0);
  dc(0, -70, 1.7, '#2a7fff'); dc(-6, -68, 1.1, '#3fc15a'); dc(6, -68, 1.1, '#d42a2a'); for (const x of [-11, 0, 11]) dc(x, x ? -76 : -80, 1.2, '#fff6b0');
  c.restore();
  // 杖
  const ra = k === 'waza' ? lerp(.3, -1.4, seg(p, 0, .35)) : .3 + S(t * 1.5) * .05;
  c.save(); c.translate(16, -32); c.rotate(ra - 1.57);
  lo(0, 12, 0, -40, 2.6, lg(0, -40, 0, 10, '#ffe36b', '#b8860b'));
  for (const y of [-6, -20, -32]) P('#e0a800', () => { c.rect(-2.2, y, 4.4, 2.4); }, .6);
  P('#e0a800', () => { c.moveTo(-6, -38); c.quadraticCurveTo(-9, -46, -4, -50); c.lineTo(-3, -44); c.lineTo(3, -44); c.lineTo(4, -50); c.quadraticCurveTo(9, -46, 6, -38); c.closePath(); }, .8);
  c.save(); glow('#4aa8ff', at ? 22 : 10); P(rg(-1.5, -47, 6, '#e8f6ff', '#2a7fff', '#0a2a7a'), () => { c.arc(0, -46, 5, 0, TAU); }, .8); c.restore();
  dc(-1.6, -47.6, 1.2, '#fff'); c.restore();
  P(lg(0, -40, 0, -24, '#2e3448', '#121624'), () => { c.ellipse(15, -32, 4.5, 8, -.5, 0, TAU); }, 1);
} };
// 10 死神騎士 グリムリーパー
CH[10] = { h: 90, ic: [4, -72, 17], draw(t, k, p, w) {
  const at = k !== 'idle' && k !== 'hit';
  shad(20);
  const steel = lg(-10, -70, 10, -30, '#e6eaf0', '#8a929e', '#4a525e');
  // マント
  const fl = S(t * 2.4) * 3;
  P(lg(0, -74, 0, 0, '#5a3290', '#1c0e30'), () => { c.moveTo(-12, -68); c.quadraticCurveTo(-32, -36, -30 + fl, -2); for (let i = 0; i < 5; i++) { c.lineTo(-25 + fl + i * 5, -9); c.lineTo(-21 + fl + i * 5, 1); } c.lineTo(-4, -52); c.closePath(); }, 1.1);
  c.strokeStyle = 'rgba(20,6,40,.6)'; c.lineWidth = 1; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-12 - i * 4, -60); c.quadraticCurveTo(-22 - i * 3 + fl * .4, -30, -20 - i * 2 + fl, -4); c.stroke(); }
  // 脚（すね当て）
  for (const [x, a] of [[-6, 1.7], [7, 1.45]]) {
    const [fx, fy, kx, ky] = limb2(x, -32, a, 15, 1.6, 16, 7, '#7a828e', 6);
    P(steel, () => { c.moveTo(kx - 4, ky - 2); c.lineTo(kx + 5, ky - 3); c.lineTo(kx + 3, ky + 4); c.lineTo(kx - 3, ky + 4); c.closePath(); }, .8);
    P('#5a606b', () => { c.moveTo(fx - 4, fy - 3); c.lineTo(fx + 7, fy - 2); c.lineTo(fx + 9, fy + 1); c.lineTo(fx - 5, fy + 1); c.closePath(); }, .9);
  }
  // 腰布と腰当て
  P(lg(0, -36, 0, -14, '#4a2a7a', '#22103a'), () => { c.moveTo(-9, -34); c.lineTo(9, -34); c.lineTo(6, -14); c.lineTo(2, -18); c.lineTo(-2, -12); c.lineTo(-6, -18); c.closePath(); }, .9);
  P(steel, () => { c.moveTo(-12, -38); c.lineTo(12, -38); c.lineTo(13, -30); c.lineTo(-13, -30); c.closePath(); }, .9);
  // 胴の鎧（あばら模様）
  P(steel, () => { c.moveTo(-12, -66); c.lineTo(12, -66); c.lineTo(10, -38); c.lineTo(-10, -38); c.closePath(); }, 1.2);
  for (let i = 0; i < 4; i++) pth(null, '#3a3f48', 1, () => { c.moveTo(-8, -60 + i * 5); c.quadraticCurveTo(0, -57 + i * 5, 8, -60 + i * 5); });
  ln(0, -64, 0, -40, 1.2, '#3a3f48');
  // 肩のとげ
  for (const [x, d] of [[-14, -1], [14, 1]]) { P(steel, () => { c.ellipse(x, -64, 7, 5, d * .3, 0, TAU); }, 1); P(lg(0, -80, 0, -64, '#ffffff', '#8a929e'), () => { c.moveTo(x - 3, -66); c.lineTo(x + d * 5, -80); c.lineTo(x + 3, -66); c.closePath(); }, .8); }
  // 頭（どくろとかぶと）
  P('#f1ebdd', () => { c.ellipse(3, -74, 8, 8.5, 0, 0, TAU); }, 1);
  P('#140818', () => { c.ellipse(0, -75, 2.4, 2.8, 0, 0, TAU); }, 0); P('#140818', () => { c.ellipse(7, -75, 2.4, 2.8, 0, 0, TAU); }, 0);
  eye(0, -75, 1.3, '#8fffd0'); eye(7, -75, 1.3, '#8fffd0');
  P('#140818', () => { c.moveTo(3, -71); c.lineTo(5, -71); c.lineTo(4, -69); c.closePath(); }, 0);
  for (let i = 0; i < 5; i++) ln(-1 + i * 2, -67.5, -1 + i * 2, -65.5, .8, '#140818'); ln(-2, -66.5, 8, -66.5, .5, '#140818');
  P(steel, () => { c.moveTo(-6, -74); c.quadraticCurveTo(-7, -86, 3, -86); c.quadraticCurveTo(13, -86, 12, -76); c.lineTo(10, -78); c.quadraticCurveTo(3, -82, -3, -77); c.closePath(); }, 1);
  P(lg(0, -96, 0, -84, '#ffffff', '#8a929e'), () => { c.moveTo(0, -85); c.lineTo(3, -96); c.lineTo(6, -85); c.closePath(); }, .8);
  P(steel, () => { c.moveTo(-6, -74); c.lineTo(-9, -66); c.lineTo(-4, -68); c.closePath(); }, .7);
  // 大鎌
  const a0 = -2.4, a1 = .9;
  const ang = at ? (k === 'atk' ? lerp(a0, a1, seg(p, .1, .5)) : lerp(a0 - .6, a1 + .3, seg(p, .2, .55))) : -1.2 + S(t * 1.5) * .05;
  if (at && p > .15) trail(6, -58, 48, a0, ang, '#c9a7ff', .7 * (1 - p), 7);
  const hx = 7 + Co(ang) * 14, hy = -58 + S(ang) * 14;
  lo(7, -58, hx, hy, 5, '#7a828e');
  c.save(); c.translate(hx, hy); c.rotate(ang + 1.57);
  lo(0, 30, 0, -40, 2.6, lg(0, -40, 0, 30, '#5a3a22', '#2a1a0a'));
  for (const y of [-30, -8, 14]) P('#8a929e', () => { c.rect(-2, y, 4, 3); }, .6);
  P('#8a929e', () => { c.moveTo(-3, -40); c.lineTo(3, -40); c.lineTo(2, -44); c.lineTo(-2, -44); c.closePath(); }, .7);
  glow('#c9a7ff', at ? 16 : 4);
  P(lg(0, -44, 34, -18, '#ffffff', '#b8c0cc', '#6a727e'), () => { c.moveTo(0, -42); c.quadraticCurveTo(30, -48, 42, -16); c.quadraticCurveTo(26, -34, 0, -34); c.closePath(); }, 1);
  nog(); pth(null, 'rgba(255,255,255,.9)', .8, () => { c.moveTo(4, -41); c.quadraticCurveTo(28, -45, 39, -19); });
  c.restore();
  // 手
  P('#7a828e', () => { c.arc(hx, hy, 3.2, 0, TAU); }, .9);
} };
// 11 芽吹く岩人 ロックバド
CH[11] = { h: 84, ic: [0, -50, 24], draw(t, k, p, w) {
  const at = k !== 'idle' && k !== 'hit';
  shad(22);
  for (let i = 0; i < 6; i++) { const a = t * .8 + i * 1.05; const r = 2.5 + (i % 3) * 1.2, x = Co(a) * 32, y = -42 + S(a) * 12 + S(t * 2 + i) * 2; if (S(a) < 0) rockShape(x, y, r, i); }
  rockShape(-2, -8 + S(t * 1.5) * 2, 9, 4); moss(-4, -15 + S(t * 1.5) * 2, 4, .2);
  rockShape(8, -18 + S(t * 1.5 + 1) * 2, 5, 6);
  const bob = S(t * 1.8) * 3;
  rockShape(0, -48 + bob, 21, 1);
  c.strokeStyle = 'rgba(40,30,20,.7)'; c.lineWidth = 1.1; c.beginPath(); c.moveTo(-14, -54 + bob); c.lineTo(-8, -48 + bob); c.lineTo(-12, -40 + bob); c.moveTo(12, -36 + bob); c.lineTo(16, -42 + bob); c.stroke();
  moss(-6, -64 + bob, 9, 0); moss(12, -60 + bob, 5, .5); moss(-16, -44 + bob, 4, -.6);
  P('#140c06', () => { c.ellipse(4, -48 + bob, 13, 8, 0, 0, TAU); }, 0);
  eye(-1, -48 + bob, 3.2, '#ffe14a'); eye(10, -48 + bob, 3.2, '#ffe14a');
  // 芽
  c.save(); c.translate(-2, -70 + bob); c.rotate(S(t * 2) * .15);
  lo(0, 0, 0, -11, 1.6, '#4a9f2f');
  leaf(0, -11, -2.6, 9, '#7fe04a'); leaf(0, -11, -.5, 10, '#5fcf3a');
  c.restore();
  // 浮く拳
  const punch = k === 'atk' ? w : 0, lift = k === 'waza' ? w : 0;
  for (const [x, y, sd, ph] of [[26 + punch * 18, -38, 2, 0], [-26, -36, 3, 1]]) { const yy = y - lift * 22 + S(t * 2 + ph) * 2; rockShape(x, yy, 10, sd); rockShape(x + (x > 0 ? 6 : -6), yy - 6, 4, sd + 3); moss(x - 2, yy - 8, 4, .3); }
  for (let i = 0; i < 6; i++) { const a = t * .8 + i * 1.05; const r = 2.5 + (i % 3) * 1.2, x = Co(a) * 32, y = -42 + S(a) * 12 + S(t * 2 + i) * 2; if (S(a) >= 0) rockShape(x, y, r, i); }
} };
// 12 蒼炎の導師 ソウルランタン
CH[12] = { h: 88, ic: [3, -70, 18], draw(t, k, p, w) {
  const at = k !== 'idle' && k !== 'hit';
  shad(18); c.translate(0, S(t * 1.6) * 2);
  // 青い炎の髪
  c.save(); glow('#6be3ff', 18);
  for (let i = 0; i < 7; i++) { const ph = (t * 1.4 + i / 7) % 1; alpha(1 - ph * .6, () => flameLick(-6 + i * 3 + S(t * 4 + i) * 2, -76 - ph * 14, 14 * (1 - ph) + 6, 4 * (1 - ph) + 1.5, '#ffffff', '#3ab8ff', t, i)); }
  c.restore();
  // ローブ（ぼろぼろ）
  P(lg(0, -66, 0, 0, '#34466a', '#0c1220'), () => { c.moveTo(-13, -62); c.quadraticCurveTo(-24, -30, -21, -6); for (let i = 0; i < 7; i++) { c.lineTo(-18 + i * 6, 3 + S(t * 3 + i) * 3); c.lineTo(-15 + i * 6, -6); } c.quadraticCurveTo(22, -30, 13, -62); c.closePath(); }, 1.2);
  c.save(); glow('#6be3ff', 8); c.strokeStyle = 'rgba(110,220,255,.55)'; c.lineWidth = 1; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-14 + i * 8, -2); c.quadraticCurveTo(-10 + i * 8 + S(t * 3 + i) * 2, -14, -12 + i * 7, -26); c.stroke(); } c.restore();
  // 鎖とベルト
  for (let i = 0; i < 8; i++) el(-10 + i * 3, -38 + i * .6, 1.8, 1.2, i % 2 ? .4 : 1.5, null, '#8a9ab0', 1);
  P(lg(0, -68, 0, -52, '#2a3a5a', '#141c30'), () => { c.moveTo(-15, -66); c.lineTo(1, -58); c.lineTo(15, -66); c.lineTo(12, -52); c.lineTo(-12, -52); c.closePath(); }, 1);
  pth(null, '#6be3ff', .8, () => { c.moveTo(-12, -54); c.lineTo(12, -54); });
  // どくろ
  P('#eaf6ff', () => { c.ellipse(3, -70, 8.5, 9, 0, 0, TAU); }, 1);
  P('#0a1420', () => { c.ellipse(0, -71, 2.6, 3, 0, 0, TAU); }, 0); P('#0a1420', () => { c.ellipse(7, -71, 2.6, 3, 0, 0, TAU); }, 0);
  eye(0, -71, 1.5, '#6be3ff'); eye(7, -71, 1.5, '#6be3ff');
  for (let i = 0; i < 5; i++) ln(-1 + i * 2, -63.5, -1 + i * 2, -61.5, .8, '#0a1420');
  // ランタンを持つ腕
  const ra = k === 'atk' ? lerp(1.2, -.2, seg(p, 0, .35)) + seg(p, .65, 1) * 1.4 : k === 'waza' ? lerp(1.2, -1.4, seg(p, 0, .3)) : 1.2 + S(t * 1.4) * .08;
  P('#2a3a5a', () => { c.moveTo(8, -60); c.lineTo(10 + Co(ra) * 12, -56 + S(ra) * 12 - 3); c.lineTo(8 + Co(ra) * 12, -56 + S(ra) * 12 + 5); c.lineTo(6, -52); c.closePath(); }, .9);
  const [hx, hy] = limb2(10, -56, ra, 12, ra - .3, 10, 2.6, '#d8ecf6', 2.2);
  ln(hx, hy, hx, hy + 5, 1, '#555');
  c.save(); c.translate(hx, hy + 12);
  P('#1a2438', () => { c.moveTo(-3, -9); c.lineTo(3, -9); c.lineTo(5, -6); c.lineTo(-5, -6); c.closePath(); }, .8);
  P('rgba(40,90,150,.45)', () => { c.moveTo(-5, -6); c.lineTo(5, -6); c.lineTo(6, 1); c.lineTo(4, 8); c.lineTo(-4, 8); c.lineTo(-6, 1); c.closePath(); }, 1.2, '#8fbfd8');
  ln(-5, 1, 5, 1, .8, '#8fbfd8'); ln(0, -6, 0, 8, .8, '#8fbfd8');
  glow('#6be3ff', at ? 24 : 14); el(0, 1, 3.5, 4.8, 0, rg(0, 1, 5, '#ffffff', '#6be3ff', 'rgba(60,180,255,.2)')); nog();
  P('#1a2438', () => { c.rect(-4, 8, 8, 2.5); }, .8); c.restore();
  limb2(-10, -56, 2.0, 11, 1.4, 9, 2.6, '#d8ecf6', 2.2);
  c.save(); glow('#6be3ff', 12); const lx = -10 + Co(2) * 11 + Co(1.4) * 9, ly = -56 + S(2) * 11 + S(1.4) * 9; flameLick(lx, ly, 9 + S(t * 8), 3, '#fff', '#3ab8ff', t, 3); c.restore();
} };
// 13 福招きの猫 マネキ丸
CH[13] = { h: 70, ic: [3, -48, 17], draw(t, k, p, w) {
  const at = k !== 'idle' && k !== 'hit', W = '#fbf5ea', B = '#b07a3e', D = '#5a3a1e';
  shad(18);
  // しっぽ（赤としま）
  c.save(); c.translate(-14, -6); c.rotate(S(t * 3) * .15);
  P(lg(-20, 0, 0, 0, '#c2402a', W), () => { c.moveTo(0, 0); c.quadraticCurveTo(-18, 4, -22, -10); c.quadraticCurveTo(-24, -16, -18, -16); c.quadraticCurveTo(-14, -8, 0, -6); c.closePath(); }, 1);
  for (let i = 0; i < 3; i++) ln(-8 - i * 4, 1 - i, -10 - i * 4, -6 - i, 2, D);
  c.restore();
  // 体
  P(lg(0, -40, 0, 0, W, '#efe2cc'), () => { c.moveTo(-14, -4); c.quadraticCurveTo(-18, -34, 0, -38); c.quadraticCurveTo(18, -34, 15, -4); c.quadraticCurveTo(0, 2, -14, -4); c.closePath(); }, 1.2);
  P(B, () => { c.moveTo(-14, -16); c.quadraticCurveTo(-16, -30, -6, -32); c.quadraticCurveTo(-4, -22, -10, -14); c.closePath(); }, 0);
  P(D, () => { c.ellipse(-7, -8, 5, 3.5, .2, 0, TAU); }, 0);
  for (const x of [-7, 7]) P(W, () => { c.ellipse(x, -1.5, 6.5, 3.2, 0, 0, TAU); }, .9);
  // ばんざいの手（後ろ）
  if (k === 'waza') { c.save(); c.translate(-11, -30); c.rotate(-1.4 - S(t * 8) * .2); P(W, () => { c.ellipse(0, -8, 4.5, 8, 0, 0, TAU); }, 1); c.restore(); }
  // 頭
  c.save(); c.translate(3, -46); c.rotate(S(t * 2) * .05);
  for (const [x0, col] of [[-12, B], [4, W]]) P(col, () => { c.moveTo(x0, -6); c.lineTo(x0 + 2, -19); c.lineTo(x0 + 10, -9); c.closePath(); }, 1);
  P('#ffb8c8', () => { c.moveTo(6, -8); c.lineTo(7, -16); c.lineTo(11, -10); c.closePath(); }, 0);
  P(W, () => { c.ellipse(0, 0, 14, 11.5, 0, 0, TAU); }, 1.2);
  P(B, () => { c.moveTo(-14, 0); c.quadraticCurveTo(-13, -11, -2, -11); c.quadraticCurveTo(-3, -4, -7, 2); c.closePath(); }, 0);
  P(D, () => { c.ellipse(-8, -6, 3, 2, -.4, 0, TAU); }, 0);
  pth(null, OUT, 1.5, () => { c.arc(-3, 0, 2.8, Math.PI * 1.1, Math.PI * 1.9); c.moveTo(8.6, 0); c.arc(6, 0, 2.8, Math.PI * 1.1, Math.PI * 1.9); });
  P('#ff8aa0', () => { c.moveTo(1, 2); c.lineTo(3, 2); c.lineTo(2, 3.4); c.closePath(); }, 0);
  P(at || k === 'idle' ? '#c0394b' : null, () => { c.moveTo(-1.5, 5); c.quadraticCurveTo(2, 12 + (at ? w * 2 : 0), 5.5, 5); c.quadraticCurveTo(2, 7, -1.5, 5); }, 1);
  alpha(.5, () => { el(-6, 4, 2.4, 1.2, 0, '#ff8aa0'); el(9, 4, 2.4, 1.2, 0, '#ff8aa0'); });
  P('#ff9aa0', () => { c.ellipse(-3, -8, 1.2, 1.2, 0, 0, TAU); }, 0);
  for (const s of [-1, 1]) for (let i = 0; i < 2; i++) ln(s > 0 ? 11 : -9, 2 + i * 2, s > 0 ? 17 : -15, 1 + i * 3, .6, OUT);
  c.restore();
  // バンダナと鈴
  P(lg(0, -36, 0, -28, '#e83a3a', '#a01414'), () => { c.moveTo(-13, -36); c.quadraticCurveTo(2, -29, 15, -36); c.lineTo(13, -31); c.quadraticCurveTo(2, -25, -11, -31); c.closePath(); }, 1);
  P('#d42a2a', () => { c.moveTo(-12, -35); c.lineTo(-24, -42 + S(t * 4) * 2); c.lineTo(-20, -35); c.lineTo(-25, -30 + S(t * 4 + 1) * 2); c.lineTo(-11, -31); c.closePath(); }, 1);
  c.save(); glow('#ffd23f', 6); P(rg(1, -28, 4, '#fff6b0', '#e0a800'), () => { c.arc(2, -27, 3.2, 0, TAU); }, .8); c.restore(); ln(0, -26.5, 4, -26.5, .6, '#7a5000'); dc(2, -25.4, .6, '#7a5000');
  // 招く手
  const beck = k === 'atk' ? lerp(-1.6, .4, seg(p, .1, .45)) : k === 'waza' ? -1.8 : -1.5 + S(t * 4) * .35;
  c.save(); c.translate(12, -30); c.rotate(beck); P(W, () => { c.ellipse(0, -8, 4.8, 8.5, 0, 0, TAU); }, 1); for (let i = 0; i < 3; i++) dc(-2.2 + i * 2.2, -15, 1.1, '#ff9ab0'); dc(0, -12, 1.8, '#ff9ab0'); c.restore();
} };
// 14 強欲の宝箱 ミミクロス
CH[14] = { h: 66, ic: [0, -38, 22], draw(t, k, p, w) {
  const at = k !== 'idle' && k !== 'hit';
  shad(24);
  const legc = lg(0, -20, 0, 0, '#8a3ac0', '#4a1a6a');
  for (let i = 0; i < 4; i++) { const x = -15 + i * 10, a = 1.1 + (i < 2 ? .6 : -.3) + S(t * 6 + i * 1.7) * (at ? .3 : .08); const [fx, fy] = limb2(x, -12, a - 1, 11, a + .5, 13, 3.4, '#7a2aa8', 2.4); P('#c08bff', () => { c.moveTo(fx, fy); c.lineTo(fx + 3, fy + 3); c.lineTo(fx - 1, fy + 1); c.closePath(); }, .5); }
  // 箱
  P(lg(0, -32, 0, -8, '#c43c30', '#6a1a14'), () => { c.rect(-21, -32, 42, 22); }, 1.4);
  c.strokeStyle = 'rgba(60,10,8,.7)'; c.lineWidth = 1; for (const y of [-25, -18]) { c.beginPath(); c.moveTo(-20, y); c.lineTo(20, y); c.stroke(); }
  for (const x of [-21, 17]) P(lg(0, -33, 0, -9, '#ffe36b', '#b8860b'), () => { c.rect(x, -33, 4, 24); }, .8);
  P(lg(0, -33, 0, -9, '#ffe36b', '#b8860b'), () => { c.rect(-22, -13, 44, 4); }, .8);
  for (const [x, y] of [[-19, -11], [19, -11]]) dc(x, y, 1, '#7a5000');
  c.save(); glow('#ffd23f', 5); P(lg(0, -26, 0, -16, '#fff3a0', '#d89a00'), () => { c.moveTo(-4, -26); c.lineTo(4, -26); c.lineTo(5, -18); c.quadraticCurveTo(0, -15, -5, -18); c.closePath(); }, .9); c.restore(); P(OUT, () => { c.arc(0, -22, 1.2, 0, TAU); c.rect(-.5, -22, 1, 3); }, 0);
  // 口の中と下の歯
  const open = (k === 'atk' ? (p < .5 ? seg(p, 0, .4) : 1 - seg(p, .5, .65)) : k === 'waza' ? Math.min(seg(p, 0, .2), 1 - seg(p, .85, 1)) : 0) * .9 + .3 + S(t * 3) * .05;
  P(rg(2, -33, 18, '#5a1a40', '#1a0612'), () => { c.ellipse(1, -33, 19, 3 + open * 9, 0, Math.PI, TAU); c.closePath(); }, 0);
  for (let i = 0; i < 8; i++) P('#fff8e8', () => { c.moveTo(-18 + i * 5, -32); c.lineTo(-16 + i * 5, -39 - (i % 2) * 2); c.lineTo(-14 + i * 5, -32); c.closePath(); }, .6);
  // 舌
  const tongue = (k === 'waza' ? w * 28 : at ? w * 10 : 0) + S(t * 4) * 2;
  P(lg(0, -42, 20, -10, '#f0a0ff', '#b040e0', '#7a1aa8'), () => { c.moveTo(-4, -33); c.quadraticCurveTo(14 + tongue * .5, -44, 22 + tongue, -28 + S(t * 5) * 3); c.quadraticCurveTo(26 + tongue, -20, 18 + tongue * .7, -22); c.quadraticCurveTo(10, -26, 6, -29); c.quadraticCurveTo(2, -31, -4, -30); c.closePath(); }, 1.1);
  pth(null, 'rgba(90,10,120,.7)', .8, () => { c.moveTo(0, -32); c.quadraticCurveTo(12 + tongue * .4, -36, 20 + tongue * .9, -26); });
  alpha(.5, () => el(8 + tongue * .3, -36, 4, 1.2, -.3, '#fff'));
  // ふた
  c.save(); c.translate(-21, -33); c.rotate(-open);
  P(lg(0, -16, 0, 0, '#d0483a', '#7a1a14'), () => { c.moveTo(0, 0); c.lineTo(0, -8); c.quadraticCurveTo(21, -19, 42, -8); c.lineTo(42, 0); c.closePath(); }, 1.3);
  P(lg(0, -16, 0, 0, '#ffe36b', '#b8860b'), () => { c.rect(0, -3, 42, 3); c.rect(19.5, -15, 3, 13); }, .7);
  for (const x of [0, 38]) P(lg(0, -12, 0, 0, '#ffe36b', '#b8860b'), () => { c.rect(x, -9, 4, 9); }, .7);
  for (let i = 0; i < 8; i++) P('#fff8e8', () => { c.moveTo(3 + i * 5, 0); c.lineTo(5 + i * 5, 7 + (i % 2) * 2); c.lineTo(7 + i * 5, 0); c.closePath(); }, .6);
  c.restore();
  c.save(); glow('#c06bff', 6); for (let i = 0; i < 2; i++) { const dr = (t * .9 + i * .5) % 1; P('#c06bff', () => { c.ellipse(4 + i * 10, -26 + dr * 26, 1.6 * (1 - dr) + .5, 2.4 * (1 - dr) + .6, 0, 0, TAU); }, 0); } c.restore();
} };
// 15 疾風の射手 ケイローン
CH[15] = { h: 90, ic: [15, -74, 14], draw(t, k, p, w) {
  const at = k !== 'idle' && k !== 'hit', gal = S(t * 2) * .08;
  shad(26);
  const horse = lg(0, -48, 0, -24, '#b07038', '#6a3e1a');
  // 脚
  [[-17, 0, '#7a4824'], [9, .5, '#7a4824'], [-11, 1, '#8f5a2c'], [15, 1.5, '#8f5a2c']].forEach(([x, ph, col], i) => { const a = 1.5 + gal * (i % 2 ? 1 : -1) + (i === 3 && k === 'atk' ? -.3 * w : 0); const [fx, fy] = limb2(x, -32, a, 14, 1.62, 15, 5, col, 3.6); P('#2a1a0a', () => { c.moveTo(fx - 3, fy - 2); c.lineTo(fx + 3, fy - 2); c.lineTo(fx + 3.5, fy + 1); c.lineTo(fx - 3.5, fy + 1); c.closePath(); }, .7); el(fx, fy - 4, 3, 1.4, 0, '#c8a070'); });
  // しっぽ
  P(lg(-34, -40, -20, -10, '#5a3418', '#2a1608'), () => { c.moveTo(-21, -40); c.quadraticCurveTo(-36, -36 + S(t * 3) * 3, -34, -14 + S(t * 3) * 2); c.quadraticCurveTo(-30, -18, -28, -14); c.quadraticCurveTo(-28, -28, -19, -34); c.closePath(); }, 1);
  P(horse, () => { c.ellipse(-2, -38, 22, 11, 0, 0, TAU); }, 1.2);
  alpha(.3, () => el(-6, -44, 12, 3, 0, '#fff'));
  // 人の上半身
  c.save(); c.translate(15, -42); c.rotate(k === 'waza' ? -.35 * w : 0);
  // マント
  P(lg(-20, -24, 0, 4, '#3f8f3f', '#1f4a24'), () => { c.moveTo(-5, -24); c.quadraticCurveTo(-24, -18 + S(t * 3) * 2, -22, 6); c.lineTo(-14, 2); c.lineTo(-10, 6); c.lineTo(-4, -4); c.closePath(); }, 1);
  // 矢筒
  P('#6a4a2a', () => { c.save(); c.translate(-8, -12); c.rotate(-.5); c.rect(-2.5, -10, 5, 18); c.restore(); }, .8);
  for (let i = 0; i < 3; i++) { ln(-9 + i * 2, -22 - i, -8 + i * 2, -27 - i, 1, '#c8a878'); pl([[-9 + i * 2, -27 - i], [-11 + i * 2, -31 - i], [-7 + i * 2, -30 - i]], '#fff', OUT, .4); }
  // 胴（革よろい）
  P(lg(0, -26, 0, 0, '#7a5030', '#4a2a14'), () => { c.moveTo(-6, 0); c.lineTo(-7, -23); c.lineTo(7, -23); c.lineTo(6, 0); c.closePath(); }, 1);
  ln(-6, -18, 6, -6, 1.6, '#3a2010'); ln(-6, -3, 6, -3, 2, '#3a2010'); dc(0, -3, 1, '#c9a32a');
  P('#2f6a30', () => { c.moveTo(-7, -23); c.quadraticCurveTo(0, -18, 7, -23); c.lineTo(5, -26); c.lineTo(-5, -26); c.closePath(); }, .8);
  // 弓
  const draw = at ? (k === 'atk' ? (p < .5 ? seg(p, 0, .4) : 0) : (p < .6 ? seg(p, .1, .5) : 0)) : 0;
  const aim = k === 'waza' ? -.6 : 0;
  c.save(); c.translate(4, -18); c.rotate(aim);
  limb2(0, 0, 0, 10, 0, 8, 2.6, '#ffe6d5', 2.2);
  P('#4a2a14', () => { c.rect(14, -2, 4, 4); }, .6);
  c.save(); c.translate(18, 0);
  pth(null, OUT, 3.4, () => { c.moveTo(-3, -20); c.quadraticCurveTo(9, 0, -3, 20); }); pth(null, lg(0, -20, 0, 20, '#a87a4a', '#5a3a1a'), 2.2, () => { c.moveTo(-3, -20); c.quadraticCurveTo(9, 0, -3, 20); });
  ln(-3, -20, -3 - draw * 15, 0, .7, '#f0f0f0'); ln(-3 - draw * 15, 0, -3, 20, .7, '#f0f0f0');
  if (draw > 0 || (at && p < .55)) { ln(-3 - draw * 15, 0, 18, 0, 1.4, '#c8a878'); P('#7bd36b', () => { c.moveTo(16, -2.4); c.lineTo(22, 0); c.lineTo(16, 2.4); c.closePath(); }, .5); pl([[-3 - draw * 15, 0], [-7 - draw * 15, -2], [-6 - draw * 15, 0], [-7 - draw * 15, 2]], '#fff', OUT, .4); }
  c.restore();
  limb2(-4, 0, .3, 7, -.1, 6 + 9 * (1 - draw), 2.4, '#ffe6d5', 2.1);
  P('#5a3a1a', () => { c.rect(4, -1.6, 5, 3.2); }, .5);
  c.restore();
  animeHead(1, -30, 6.5, { t, hair: '#8a5428', hairDark: '#5a3418', eye: '#3a6a2a', seed: 2, hood: null });
  P('#2f6a30', () => { c.moveTo(-8, -26); c.quadraticCurveTo(-10, -42, 2, -40); c.quadraticCurveTo(-6, -38, -4, -26); c.closePath(); }, .8);
  c.restore();
} };

window.CHARS = CH;
window.__CH_HELP = { get c() { return c; }, set c(v) { c = v; }, TAU, OUT, cl, lerp, seg, S, Co, dc, el, pl, ln, pth, P, lg, rg, glow, nog, shad, alpha, eye, lo, limb2, trail, blade, animeHead, insectWing, batWing, feather, gear, rockShape, moss, leaf, flameLick, setC: v => { c = v; } };
window.drawChar = function (ctx, n, t, k, p) { c = ctx; const ch = CH[n]; if (!ch) return; c.save(); c.lineCap = 'round'; c.lineJoin = 'round'; try { ch.draw(t, k, p, Math.sin(Math.PI * Math.max(0, Math.min(1, p)))); } catch (e) { console.error('char', n, e); } c.restore(); };
})();
