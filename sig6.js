// ★6（神話級）のキャラ：振り付け・必殺技シネマ・バトル画面の専用エフェクト・★6の上乗せ演出
(function () {
const V = window.VFX, F = window.VFX_FINE, U = window.SIG_UTIL || {}; if (!V || !F) return;
const E = V.E, { seg, ease, easeIn, bell } = V.util, { dot, fog, add, streak, glint, fly, jag, boltDraw, R, mix, rgba } = F;
const S = Math.sin, Co = Math.cos, PI = Math.PI, TAU = PI * 2, cl = u => Math.max(0, Math.min(1, u)), lerp = (a, b, u) => a + (b - a) * u;
const out = k => 1 - Math.pow(1 - k, 4), back = k => { const c = 1.9; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); };
const RB = ['#ff5a5a', '#ffb33a', '#ffe14a', '#5aff8a', '#5ac8ff', '#8a7bff', '#ff5ac8'];
const SIG = {};
// ---- 形の道具 ----
function ring(g, x, y, r, w, col, a, sy, rot) { if (a <= 0 || r <= 0) return; g.globalAlpha = Math.min(1, a); g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.ellipse(x, y, r, r * (sy || 1), rot || 0, 0, TAU); g.stroke(); }
function dim(g, o, a, col) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.fillStyle = col || '#04030a'; g.fillRect(0, 0, o.W, o.H); g.restore(); }
function poly(g, pts) { g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); }
function flameTongue(g, x, y, h, w, sway, c1, c2, a) { if (a <= 0 || h <= 0) return; g.save(); g.globalAlpha = Math.min(1, a); const gr = g.createLinearGradient(x, y, x, y - h); gr.addColorStop(0, c1); gr.addColorStop(.6, c2); gr.addColorStop(1, rgba(c2, 0)); g.fillStyle = gr; g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x - w * .8 + sway * .3, y - h * .5, x + sway, y - h); g.quadraticCurveTo(x + w * .8 + sway * .3, y - h * .5, x + w, y); g.closePath(); g.fill(); g.restore(); }
function feather(g, x, y, L, rot, c1, c2, a) { if (a <= 0) return; g.save(); g.globalAlpha = Math.min(1, a); g.translate(x, y); g.rotate(rot); const gr = g.createLinearGradient(-L, 0, L, 0); gr.addColorStop(0, c1); gr.addColorStop(1, c2); g.fillStyle = gr; g.beginPath(); g.moveTo(-L, 0); g.quadraticCurveTo(-L * .1, -L * .34, L, -L * .04); g.quadraticCurveTo(-L * .1, L * .26, -L, 0); g.fill(); g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = Math.max(.5, L * .04); g.beginPath(); g.moveTo(-L, 0); g.lineTo(L, -L * .04); for (let i = -3; i <= 3; i++) { const q = i / 4 * L; g.moveTo(q, -L * .02); g.lineTo(q - L * .14, -L * .22); g.moveTo(q, 0); g.lineTo(q - L * .14, L * .16); } g.stroke(); g.restore(); }
function rock(g, x, y, r, rot, sd, glow, a, crack) { if (a <= 0) return; g.save(); g.globalAlpha = Math.min(1, a); g.translate(x, y); g.rotate(rot); const n = 7 + sd % 3, P = []; for (let i = 0; i < n; i++) { const an = i / n * TAU, rr = r * (.72 + R(sd, i) * .38); P.push([Co(an) * rr, S(an) * rr * .85]); } const gr = g.createLinearGradient(-r, -r, r, r); gr.addColorStop(0, '#8a8e98'); gr.addColorStop(.5, '#4a4e5a'); gr.addColorStop(1, '#1e2028'); g.fillStyle = gr; poly(g, P); g.fill(); g.strokeStyle = '#14161c'; g.lineWidth = Math.max(.8, r * .08); g.stroke();
  g.fillStyle = 'rgba(255,255,255,.18)'; g.beginPath(); g.moveTo(P[0][0] * .6, P[0][1] * .6 - r * .3); g.lineTo(P[2][0] * .5, P[2][1] * .5); g.lineTo(0, -r * .1); g.fill();
  if (crack) { g.globalCompositeOperation = 'lighter'; g.strokeStyle = glow; g.lineWidth = Math.max(.8, r * .07); g.shadowColor = glow; g.shadowBlur = r * .5; g.beginPath(); for (let i = 0; i < 3; i++) { const an = R(sd, i, 5) * TAU; g.moveTo(Co(an) * r * .1, S(an) * r * .1); g.lineTo(Co(an + .4) * r * .45, S(an + .4) * r * .4); g.lineTo(Co(an - .2) * r * .75, S(an - .2) * r * .62); } g.stroke(); }
  g.restore(); }
function chainLink(g, x, y, ang, s, col, a) { g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(ang); g.strokeStyle = '#2a2430'; g.lineWidth = 4 * s; g.beginPath(); g.ellipse(0, 0, 9 * s, 4.8 * s, 0, 0, TAU); g.stroke(); g.strokeStyle = col; g.lineWidth = 2 * s; g.stroke(); g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = .8 * s; g.beginPath(); g.ellipse(-1 * s, -1.2 * s, 7 * s, 3 * s, 0, PI * 1.1, PI * 1.9); g.stroke(); g.restore(); }
function bez(p0, p1, p2, t) { const a = 1 - t; return [a * a * p0[0] + 2 * a * t * p1[0] + t * t * p2[0], a * a * p0[1] + 2 * a * t * p1[1] + t * t * p2[1]]; }
function runeCircle(g, x, y, r, rot, col, s, sy, n, a) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(1, sy); g.rotate(rot); g.strokeStyle = col; g.lineWidth = 1.6 * s; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.stroke(); g.lineWidth = .9 * s; g.beginPath(); g.arc(0, 0, r * .86, 0, TAU); g.stroke(); g.beginPath(); g.arc(0, 0, r * .55, 0, TAU); g.stroke();
  for (let i = 0; i < n; i++) { const an = i / n * TAU; g.beginPath(); g.moveTo(Co(an) * r * .86, S(an) * r * .86); g.lineTo(Co(an) * r, S(an) * r); g.stroke(); }
  const m = 7; g.beginPath(); for (let i = 0; i <= m; i++) { const an = i * 3 / m * TAU; i ? g.lineTo(Co(an) * r * .86, S(an) * r * .86) : g.moveTo(Co(an) * r * .86, S(an) * r * .86); } g.stroke();
  g.font = `${Math.round(11 * s)}px serif`; g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; const RU = 'ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ'; for (let i = 0; i < 24; i++) { const an = i / 24 * TAU; g.save(); g.translate(Co(an) * r * .93, S(an) * r * .93); g.rotate(an + PI / 2); g.fillText(RU[i % RU.length], 0, 0); g.restore(); }
  g.restore(); }
function thornRing(g, x, y, r, rot, s, a, sy) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(1, sy || 1); g.rotate(rot); const gr = g.createLinearGradient(-r, -r, r, r); gr.addColorStop(0, '#fff6c0'); gr.addColorStop(.5, '#ffc21a'); gr.addColorStop(1, '#c88a00'); g.strokeStyle = gr; g.lineWidth = 4 * s; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.stroke(); g.strokeStyle = '#fffbe0'; g.lineWidth = 1.2 * s; g.stroke();
  g.fillStyle = '#ffd23f'; for (let i = 0; i < 14; i++) { const an = i / 14 * TAU, L = (i % 2 ? 10 : 18) * s; g.beginPath(); g.moveTo(Co(an - .05) * r, S(an - .05) * r); g.lineTo(Co(an) * (r + L), S(an) * (r + L)); g.lineTo(Co(an + .05) * r, S(an + .05) * r); g.closePath(); g.fill(); g.beginPath(); g.moveTo(Co(an - .04) * r, S(an - .04) * r); g.lineTo(Co(an) * (r - L * .6), S(an) * (r - L * .6)); g.lineTo(Co(an + .04) * r, S(an + .04) * r); g.fill(); } g.restore(); }
function hexStar(g, x, y, r, rot, col, w, a, sy) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(1, sy || 1); g.rotate(rot); g.strokeStyle = col; g.lineWidth = w; for (const o of [0, PI / 3]) { g.beginPath(); for (let i = 0; i < 3; i++) { const an = o + i / 3 * TAU - PI / 2; i ? g.lineTo(Co(an) * r, S(an) * r) : g.moveTo(Co(an) * r, S(an) * r); } g.closePath(); g.stroke(); } g.restore(); }

// ===== 42 ヴァルザード「アビス・ノヴァブレス」 =====
// 口元に冥い炎と竜の紋章→極太の冥焔ブレスが敵を薙ぐ→敵の中心に黒い深淵の球→収縮して冥焔の大爆発、炎の柱と灰
SIG[42] = (g, u, o) => { const s = o.s, x = o.x, y = o.y, sd = 42, A = 1 - seg(u, .93, 1), c1 = '#b06aff', c2 = '#5a1aa0', mx = o.x0 - 40 * s, my = o.y0 - 70 * s, gy = y + 70 * s;
  g.save(); g.globalAlpha = .3 * bell(u); const gd = g.createRadialGradient(x, y, 0, x, y, Math.hypot(o.W, o.H)); gd.addColorStop(0, '#1a0430'); gd.addColorStop(1, '#000000'); g.fillStyle = gd; g.fillRect(0, 0, o.W, o.H); g.restore();
  const ch = seg(u, 0, .28), br = seg(u, .24, .62), bf = 1 - seg(u, .58, .68), vo = seg(u, .6, .82), nv = seg(u, .8, 1);
  add(g, () => {
    // 口元への集束
    if (ch > 0 && u < .62) { for (let i = 0; i < 90; i++) { const k = (R(sd, i) + u * 2.6) % 1, an = R(sd, i, 1) * TAU + k * 3, r = (1 - k) * 170 * s; dot(g, mx + Co(an) * r, my + S(an) * r * .8, (2 + R(sd, i, 2) * 3) * s, i % 3 ? c1 : '#ffffff', k * ch * .9); }
      runeCircle(g, mx - 30 * s, my, 60 * s * ease(ch), u * 3, c1, s, 1, 12, ch * bf * .9); runeCircle(g, mx - 46 * s, my, 38 * s * ease(ch), -u * 4, '#e0c0ff', s * .8, 1, 8, ch * bf * .8);
      dot(g, mx, my, 50 * s * ch, c1, .8); dot(g, mx, my, 20 * s * ch, '#ffffff', 1);
      for (let i = 0; i < 6; i++) boltDraw(g, jag(mx, my, mx + (R(sd, i, 3) - .5) * 160 * s, my + (R(sd, i, 4) - .5) * 120 * s, 4, 20 * s, i + Math.floor(u * 30)), '#d8b0ff', .9 * s, ch * .6 * bf); }
    // ブレス
    if (br > 0 && bf > 0) { const an = Math.atan2(y - my, x - mx), L = Math.hypot(x - mx, y - my) * ease(cl(br * 2.5)) + 60 * s, w0 = 18 * s, w1 = 110 * s;
      g.save(); g.translate(mx, my); g.rotate(an);
      for (const [wm, c, al] of [[1.2, c2, .16], [.85, c1, .2], [.45, '#e8d0ff', .3], [.14, '#ffffff', .75]]) { const gr = g.createLinearGradient(0, 0, L, 0); gr.addColorStop(0, rgba(c, al)); gr.addColorStop(.7, rgba(c, al * .8)); gr.addColorStop(1, rgba(c, 0)); g.globalAlpha = bf * A; g.fillStyle = gr; g.beginPath(); g.moveTo(0, -w0 * wm); for (let j = 1; j <= 12; j++) { const q = j / 12; g.lineTo(L * q, -lerp(w0, w1, q) * wm * (1 + .12 * S(u * 40 + j * 1.7))); } for (let j = 12; j >= 1; j--) { const q = j / 12; g.lineTo(L * q, lerp(w0, w1, q) * wm * (1 + .12 * S(u * 37 + j * 2.1))); } g.lineTo(0, w0 * wm); g.closePath(); g.fill(); }
      for (let b = 0; b < 4; b++) { g.globalAlpha = .55 * bf * A; g.strokeStyle = b % 2 ? '#f0e0ff' : c1; g.lineWidth = (b % 2 ? 1.4 : 3.5) * s; g.beginPath(); for (let j = 0; j <= 40; j++) { const q = j / 40, yy = S(q * 9 - u * 30 + b * 1.6) * lerp(w0, w1, q) * .55; j ? g.lineTo(L * q, yy) : g.moveTo(0, yy); } g.stroke(); }
      for (let i = 0; i < 260; i++) { const ph = (u * 4 + R(sd, i, 5)) % 1, d = ph * L, wd = lerp(w0, w1, ph) * (R(sd, i, 6) - .5) * 1.9, sz = (3 + ph * 13) * s * (.4 + R(sd, i, 7)); dot(g, d, wd + S(ph * 20 + i) * 6 * s, sz, i % 5 ? (i % 2 ? c1 : '#d8a0ff') : '#ffffff', .45 * bf * (1 - ph * .6)); if (i % 7 === 0) streak(g, d, wd, -18 * s, 0, '#f0e0ff', 1 * s, .5 * bf); }
      for (let i = 0; i < 5; i++) { g.save(); g.setTransform(g.getTransform()); boltDraw(g, jag(0, (R(sd, i, 8) - .5) * w0, L, (R(sd, i, 9) - .5) * w1 * 1.4, 5, 28 * s, i * 9 + Math.floor(u * 40)), '#f0e0ff', 1.1 * s, bf * .8); g.restore(); }
      g.restore();
      // 敵の足元に冥焔の壁
      for (let i = 0; i < 22; i++) { const px = x + (i / 21 - .5) * 300 * s, h = (60 + R(sd, i, 10) * 90) * s * bell(cl(br * 1.4)) * (1 + .2 * S(u * 30 + i)); flameTongue(g, px, gy, h, 14 * s, S(u * 20 + i) * 12 * s, '#ffffff', c1, .55 * bf); } }
    // 深淵の球
    if (vo > 0 && nv < 1) { const vr = (20 + 70 * ease(vo)) * s * (1 - easeIn(nv) * .9), rot = u * 8;
      for (let i = 0; i < 120; i++) { const k = (R(sd, i, 11) + u * 3) % 1, an = R(sd, i, 12) * TAU + k * 4, r = vr + (1 - k) * 220 * s; dot(g, x + Co(an) * r, y + S(an) * r * .7, (1.5 + R(sd, i, 13) * 3) * s, i % 2 ? c1 : '#e8d0ff', k * .8 * vo); }
      for (let j = 0; j < 3; j++) ring(g, x, y, vr * (1.35 + j * .3), (3 - j) * s, j ? c1 : '#ffffff', .8 * vo * (1 - nv), .35, rot * (j % 2 ? 1 : -1) * .2);
      g.save(); g.globalCompositeOperation = 'source-over'; g.globalAlpha = A; const gr = g.createRadialGradient(x, y, vr * .1, x, y, vr); gr.addColorStop(0, '#000000'); gr.addColorStop(.85, '#08000f'); gr.addColorStop(1, 'rgba(80,20,140,.0)'); g.fillStyle = gr; g.beginPath(); g.arc(x, y, vr, 0, TAU); g.fill(); g.restore();
      ring(g, x, y, vr, 2.5 * s, '#d8b0ff', vo, 1); }
    // 冥焔の大爆発
    if (nv > 0) { const D = Math.hypot(o.W, o.H); dot(g, x, y, 380 * s * out(nv), c1, .7 * (1 - nv)); dot(g, x, y, 160 * s * (1 - nv), '#ffffff', 1 - nv * .5);
      for (let j = 0; j < 4; j++) { const k = cl(nv * 1.3 - j * .08); ring(g, x, y, D * .5 * out(k), (6 - j) * s * (1 - k), j % 2 ? c1 : '#ffffff', 1 - k, .6); }
      for (let i = 0; i < 18; i++) { const an = i / 18 * TAU + R(sd, i, 14) * .3, L = (220 + R(sd, i, 15) * 160) * s * out(nv); boltDraw(g, jag(x, y, x + Co(an) * L, y + S(an) * L * .7, 5, 30 * s, i * 7 + Math.floor(u * 30)), c1, 1.2 * s, 1 - nv); }
      for (let i = 0; i < 9; i++) { const px = x + (i - 4) * 50 * s, k = seg(u, .82 + i * .008, .98); if (k > 0 && k < 1) for (let j = 0; j < 9; j++) dot(g, px + S(u * 30 + j + i) * 6 * s, gy - j / 9 * 300 * s * bell(k), (22 - j * 2) * s * bell(k), j < 2 ? '#ffffff' : j < 6 ? c1 : c2, .55); }
      for (let i = 0; i < 70; i++) { const an = R(sd, i, 16) * TAU, v = (200 + R(sd, i, 17) * 500) * s, p = fly(x, y, Co(an) * v, S(an) * v - 150 * s, nv * .9, 1.6, 600 * s); dot(g, p[0], p[1], (3 + R(sd, i, 18) * 5) * s * (1 - nv), i % 3 ? c1 : '#ffffff', 1 - nv); } } });
  // 灰
  if (nv > 0) for (let i = 0; i < 40; i++) { const ph = (nv * .8 + R(sd, i, 19)) % 1; g.save(); g.globalAlpha = .7 * (1 - nv) * A; g.fillStyle = i % 2 ? '#2a1a3a' : '#5a4a6a'; g.translate(x + (R(sd, i, 20) - .5) * 400 * s + S(ph * 6 + i) * 20 * s, y - 200 * s + ph * 400 * s); g.rotate(ph * 8 + i); g.fillRect(-3 * s, -2 * s, 6 * s, 4 * s); g.restore(); } };

// ===== 43 セラフィエル「天輪聖剣・セラフィックジャッジ」 =====
// 敵の上に茨の天輪が幾重にも重なる→光の羽が降る→天空に巨大な聖剣が線から描かれ顕現→垂直に突き刺さり十字の閃光と六芒の聖印→光の柱が立ち並び、剣は羽となって散る
SIG[43] = (g, u, o) => { const s = o.s, x = o.x, y = o.y, sd = 43, A = 1 - seg(u, .93, 1), gold = '#ffd23f', gy = y + 70 * s, hr = ease(seg(u, 0, .25)), sw = seg(u, .22, .5), dr = seg(u, .5, .6), im = seg(u, .6, 1);
  g.save(); g.globalAlpha = .22 * bell(u); const gd = g.createLinearGradient(0, 0, 0, o.H); gd.addColorStop(0, '#1a2050'); gd.addColorStop(1, '#05030c'); g.fillStyle = gd; g.fillRect(0, 0, o.W, o.H); g.restore();
  add(g, () => { // 天から差す光
    for (let i = 0; i < 7; i++) { const px = x + (i - 3) * 50 * s + S(u * 2 + i) * 10 * s, w = (14 + R(sd, i) * 20) * s, a = .18 * bell(u) * (.6 + .4 * S(u * 8 + i)); const gr = g.createLinearGradient(px, 0, px, gy); gr.addColorStop(0, rgba('#fff6d0', a)); gr.addColorStop(1, rgba('#fff6d0', 0)); g.fillStyle = gr; g.beginPath(); g.moveTo(px - w * .4, 0); g.lineTo(px + w * .4, 0); g.lineTo(px + w, gy); g.lineTo(px - w, gy); g.closePath(); g.fill(); } });
  // 茨の天輪
  const hy = y - 150 * s; for (let j = 0; j < 3; j++) thornRing(g, x, hy - j * 18 * s, (70 + j * 26) * s * hr * (1 - seg(u, .85, 1) * .4), u * (j % 2 ? -1.5 : 1.2), s, A * hr * (1 - seg(u, .88, .98)), .32);
  add(g, () => { for (let i = 0; i < 30; i++) { const an = i / 30 * TAU + u * 2; glint(g, x + Co(an) * 120 * s * hr, hy + S(an) * 38 * s * hr, (3 + R(sd, i) * 4) * s, '#fffbe0', A * hr * (.4 + .6 * S(u * 25 + i)), u * 4 + i); } });
  // 光の羽が降る
  for (let i = 0; i < 46; i++) { const ph = (u * .9 + R(sd, i, 1)) % 1, px = x + (R(sd, i, 2) - .5) * 420 * s + S(ph * 8 + i) * 24 * s, py = y - 300 * s + ph * 420 * s; feather(g, px, py, (9 + R(sd, i, 3) * 7) * s, S(ph * 6 + i) * .9 + 1.2, '#ffffff', i % 3 ? '#b8c4ff' : '#ffe9a0', A * bell(ph) * .85 * seg(u, .05, .2)); }
  // 聖剣
  const L = 320 * s, top = y - 60 * s - L, bw = 26 * s, tip = dr > 0 ? lerp(top + L, y + 40 * s, easeIn(dr)) : top + L, base = tip - L, sa = A * (1 - seg(u, .72, .86));
  if (sw > 0 && sa > 0) {
    const draw = ease(sw); g.save(); g.globalAlpha = sa;
    // 刃
    const gr = g.createLinearGradient(x - bw, 0, x + bw, 0); gr.addColorStop(0, '#c88a00'); gr.addColorStop(.45, '#fff6c0'); gr.addColorStop(.55, '#ffffff'); gr.addColorStop(1, '#a87000'); g.fillStyle = gr;
    const bl = base + 60 * s; g.beginPath(); g.moveTo(x - bw, bl); g.lineTo(x + bw, bl); g.lineTo(x + bw * .7, tip - 40 * s); g.lineTo(x, tip); g.lineTo(x - bw * .7, tip - 40 * s); g.closePath(); g.save(); g.clip(); g.fillRect(x - bw - 2, lerp(tip, bl, 1 - draw) - 2, bw * 2 + 4, (tip - bl) * draw + 4); g.restore();
    g.strokeStyle = '#fffbe0'; g.lineWidth = 1.4 * s; g.beginPath(); g.moveTo(x - bw, bl); g.lineTo(x - bw * .7, tip - 40 * s); g.lineTo(x, tip); g.lineTo(x + bw * .7, tip - 40 * s); g.lineTo(x + bw, bl); g.stroke(); g.beginPath(); g.moveTo(x, bl + 6 * s); g.lineTo(x, tip - 20 * s); g.stroke();
    // 鍔と柄
    g.fillStyle = '#ffc21a'; g.strokeStyle = '#7a4a00'; g.lineWidth = 1.2 * s; g.beginPath(); g.moveTo(x - 62 * s, bl - 6 * s); g.quadraticCurveTo(x, bl - 24 * s, x + 62 * s, bl - 6 * s); g.lineTo(x + 50 * s, bl + 6 * s); g.quadraticCurveTo(x, bl - 6 * s, x - 50 * s, bl + 6 * s); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#3a5ad0'; g.beginPath(); g.arc(x, bl - 6 * s, 8 * s, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.8)'; g.beginPath(); g.arc(x - 2.5 * s, bl - 8.5 * s, 2.5 * s, 0, TAU); g.fill();
    g.fillStyle = '#e8e0d0'; g.fillRect(x - 6 * s, base, 12 * s, 54 * s); g.fillStyle = '#ffc21a'; g.beginPath(); g.arc(x, base - 4 * s, 10 * s, 0, TAU); g.fill();
    g.restore();
    add(g, () => { g.font = `${Math.round(10 * s)}px serif`; g.textAlign = 'center'; const RU = 'ᛉᛊᛏᛒᛖᛗᛚᛜ'; for (let i = 0; i < 8; i++) { const py = lerp(bl + 16 * s, tip - 48 * s, i / 7); if ((tip - py) / (tip - bl) > draw) continue; g.globalAlpha = sa * (.6 + .4 * S(u * 30 + i)); g.fillStyle = '#5a8aff'; g.fillText(RU[i], x, py); }
      dot(g, x, lerp(bl, tip, .5), 120 * s * draw, gold, .25 * sa); if (dr > 0 && dr < 1) for (let i = 0; i < 12; i++) streak(g, x + (i - 5.5) * 6 * s, tip - 160 * s, 0, 140 * s, '#fffbe0', 1.4 * s, .5 * sa);
      if (sw < 1) { const ey = lerp(tip, bl, 1 - draw); dot(g, x, ey, 30 * s, '#ffffff', .9); for (let i = 0; i < 8; i++) { const an = R(sd, i + Math.floor(u * 40), 4) * TAU; streak(g, x + Co(an) * 10 * s, ey + S(an) * 10 * s, Co(an) * 14 * s, S(an) * 14 * s, gold, 1.2 * s, .9); } } }); }
  // 着弾：十字の閃光・聖印・光の柱
  if (im > 0) add(g, () => { const f = 1 - im; const cr = 1 - seg(im, 0, .35);
    if (cr > 0) { g.globalAlpha = cr; for (const [w, c] of [[30, gold], [10, '#ffffff']]) { const gr = g.createLinearGradient(x - o.W, 0, x + o.W, 0); gr.addColorStop(0, rgba(c, 0)); gr.addColorStop(.5, rgba(c, .9)); gr.addColorStop(1, rgba(c, 0)); g.fillStyle = gr; g.fillRect(x - o.W, y - w * s / 2 * cr, o.W * 2, w * s * cr); const gv = g.createLinearGradient(0, y - o.H, 0, y + o.H); gv.addColorStop(0, rgba(c, 0)); gv.addColorStop(.5, rgba(c, .9)); gv.addColorStop(1, rgba(c, 0)); g.fillStyle = gv; g.fillRect(x - w * s / 2 * cr, 0, w * s * cr, o.H); } dot(g, x, y, 200 * s * cr, '#ffffff', .9 * cr); }
    hexStar(g, x, gy, 160 * s * out(cl(im * 2)), u * .6, gold, 2.4 * s, f * A, .3); runeCircle(g, x, gy, 180 * s * out(cl(im * 2)), -u * .8, '#fff6c0', s, .3, 16, f * A);
    for (let j = 0; j < 3; j++) { const k = cl(im * 1.4 - j * .12); ring(g, x, y, 300 * s * out(k), (5 - j) * s * (1 - k), j % 2 ? '#b8c4ff' : gold, 1 - k, .55); }
    for (let i = 0; i < 8; i++) { const an = i / 8 * TAU, px = x + Co(an) * 150 * s, py = gy + S(an) * 45 * s, k = seg(im, .1 + i * .03, .5 + i * .03); if (k <= 0 || k >= 1) continue; const h = 320 * s * bell(k), w = 16 * s * bell(k); const gr = g.createLinearGradient(px, py, px, py - h); gr.addColorStop(0, rgba('#ffffff', .9)); gr.addColorStop(1, rgba(gold, 0)); g.globalAlpha = 1; g.fillStyle = gr; g.fillRect(px - w, py - h, w * 2, h); dot(g, px, py, 30 * s * bell(k), gold, .7); }
    for (let i = 0; i < 50; i++) { const an = R(sd, i, 5) * TAU, v = (150 + R(sd, i, 6) * 350) * s, p = fly(x, y, Co(an) * v, S(an) * v - 160 * s, im * .9, 1.5, 300 * s); glint(g, p[0], p[1], (4 + R(sd, i, 7) * 6) * s, i % 2 ? '#ffffff' : gold, f, u * 6 + i); } });
  // 剣が羽になって散る
  const fd = seg(u, .72, 1); if (fd > 0) for (let i = 0; i < 30; i++) { const t = R(sd, i, 8), px = x + (R(sd, i, 9) - .5) * 20 * s, py = lerp(y - 220 * s, y, t), p = fly(px, py, (R(sd, i, 10) - .5) * 300 * s, -120 * s * R(sd, i, 11), fd, 1.2, -60 * s); feather(g, p[0], p[1], (8 + R(sd, i, 12) * 6) * s, fd * 6 + i, '#ffffff', '#ffe9a0', (1 - fd) * A); } };

// ===== 44 グリモア・レクス「冥鎖の大葬列」 =====
// 杖の宝玉に冥い雷→敵の足元に冥府の門（魔法陣）→地の底から鎖が何本も伸びて縛る→骸骨の魂の葬列が門から湧き、敵へ行進→鎖が締まって砕け、味方に冥王の加護
SIG[44] = (g, u, o) => { const s = o.s, x = o.x, y = o.y, sd = 44, A = 1 - seg(u, .93, 1), c1 = '#b06aff', c2 = '#ff3a5a', gy = y + 70 * s, sx = o.x0 - 55 * s, sy = o.y0 - 120 * s;
  dim(g, o, .28 * bell(u), '#05000a');
  const orb = seg(u, 0, .2), gate = ease(seg(u, .1, .3)), chn = seg(u, .25, .55), tight = seg(u, .55, .7), brk = seg(u, .7, .82), aura = seg(u, .78, 1);
  add(g, () => { // 杖の宝玉
    const oa = A * (1 - seg(u, .8, .95)); dot(g, sx, sy, 60 * s * ease(orb), c1, .5 * oa); dot(g, sx, sy, 22 * s * ease(orb), '#f0d8ff', oa);
    for (let i = 0; i < 12; i++) { const an = i / 12 * TAU + u * 3; streak(g, sx + Co(an) * 28 * s, sy + S(an) * 28 * s, Co(an) * 14 * s, S(an) * 14 * s, '#d8b0ff', 1.6 * s, orb * oa); }
    for (let i = 0; i < 4; i++) boltDraw(g, jag(sx, sy, sx + (R(sd, i) - .5) * 120 * s, sy + (R(sd, i, 1) - .5) * 100 * s, 4, 16 * s, i + Math.floor(u * 30)), '#e0c0ff', .9 * s, orb * oa * .8);
    if (orb > .5 && u < .35) boltDraw(g, jag(sx, sy, x, gy, 5, 40 * s, 7 + Math.floor(u * 25)), c1, 1.6 * s, (1 - seg(u, .25, .35)) * A);
    // 冥府の門
    if (gate > 0) { runeCircle(g, x, gy, 170 * s * gate, u * 1.2, c1, s, .3, 18, A); runeCircle(g, x, gy, 110 * s * gate, -u * 1.8, c2, s * .9, .3, 12, A * .9); hexStar(g, x, gy, 150 * s * gate, u * .5, c1, 1.6 * s, A * .8, .3);
      g.save(); g.globalCompositeOperation = 'source-over'; g.globalAlpha = .7 * A * gate; const gr = g.createRadialGradient(x, gy, 0, x, gy, 150 * s); gr.addColorStop(0, '#000000'); gr.addColorStop(1, 'rgba(10,0,20,0)'); g.fillStyle = gr; g.beginPath(); g.ellipse(x, gy, 150 * s * gate, 45 * s * gate, 0, 0, TAU); g.fill(); g.restore();
      for (let i = 0; i < 40; i++) { const ph = (u * 1.5 + R(sd, i, 2)) % 1, an = R(sd, i, 3) * TAU; dot(g, x + Co(an) * 150 * s * gate * R(sd, i, 4), gy + S(an) * 40 * s - ph * 160 * s, (3 + R(sd, i, 5) * 4) * s * (1 - ph), i % 3 ? c1 : c2, .7 * A * bell(ph)); } } });
  // 骸骨の葬列（門から湧いて敵へ）
  const pr = seg(u, .35, .8); if (pr > 0) add(g, () => { for (let i = 0; i < 16; i++) { const t0 = R(sd, i, 6) * .5, k = cl((pr - t0) / .5); if (k <= 0 || k >= 1) continue; const an = R(sd, i, 7) * TAU, sx0 = x + Co(an) * 140 * s, sy0 = gy + S(an) * 40 * s, px = lerp(sx0, x + (R(sd, i, 8) - .5) * 50 * s, ease(k)), py = lerp(sy0, y + (R(sd, i, 9) - .5) * 50 * s, ease(k)) - S(k * PI) * 60 * s, sz = (10 + R(sd, i, 10) * 5) * s;
      for (let j = 1; j < 9; j++) { const k2 = Math.max(0, k - j * .03); dot(g, lerp(sx0, x, ease(k2)) + S(u * 30 - j + i) * j * s, lerp(sy0, y, ease(k2)) - S(k2 * PI) * 60 * s, sz * (1 - j / 10) * 1.3, j < 3 ? '#e8d8ff' : c1, .4 * (1 - j / 9)); }
      dot(g, px, py, sz * 2, c1, .6 * bell(k)); if (U.skull) { g.save(); g.globalCompositeOperation = 'source-over'; U.skull(g, px, py - sz * .3, sz, .9 * bell(k), '#ece4ff'); g.restore(); } } });
  // 鎖
  if (chn > 0 && brk < 1) { const N = 6; for (let c = 0; c < N; c++) { const an = c / N * TAU + .3, ex = x + Co(an) * 240 * s, ey = gy + S(an) * 70 * s + 10 * s, ctrl = [lerp(ex, x, .5) + Co(an + 1.6) * 60 * s, lerp(ey, y, .5) - 100 * s], tgt = [x + Co(an) * 30 * s * (1 - tight), y + S(an) * 40 * s * (1 - tight)], n = 22, m = Math.floor(n * ease(cl(chn * 1.3 - c * .04)));
      for (let i = 0; i < m; i++) { const t = i / n, p = bez([ex, ey], ctrl, tgt, t), q = bez([ex, ey], ctrl, tgt, Math.min(1, t + .02)), shake = tight > 0 ? S(u * 90 + i) * 2 * s : 0; chainLink(g, p[0] + shake, p[1], Math.atan2(q[1] - p[1], q[0] - p[0]) + (i % 2) * PI / 2, s * .9, i % 2 ? '#b8a8c8' : '#8a7aa8', A * (1 - brk)); }
      add(g, () => { const p = bez([ex, ey], ctrl, tgt, m / n); dot(g, p[0], p[1], 14 * s, c1, .6 * (1 - brk)); dot(g, ex, ey, 26 * s, c1, .5 * (1 - brk)); }); } }
  add(g, () => { if (tight > 0 && tight < 1) { dot(g, x, y, 120 * s * tight, c1, .4); for (let j = 0; j < 3; j++) ring(g, x, y, (90 - j * 20) * s * (1 - tight * .5), 2 * s, j % 2 ? c2 : '#e0c0ff', .7, .9); }
    if (brk > 0) { dot(g, x, y, 260 * s * out(brk), c1, .6 * (1 - brk)); dot(g, x, y, 90 * s * (1 - brk), '#ffffff', 1); for (let j = 0; j < 3; j++) { const k = cl(brk * 1.3 - j * .1); ring(g, x, y, 280 * s * out(k), (5 - j) * s * (1 - k), j % 2 ? c2 : c1, 1 - k, .6); }
      for (let i = 0; i < 40; i++) { const an = R(sd, i, 11) * TAU, v = (200 + R(sd, i, 12) * 360) * s, p = fly(x, y, Co(an) * v, S(an) * v - 100 * s, brk, 1.5, 700 * s); dot(g, p[0], p[1], 4 * s * (1 - brk), i % 2 ? c1 : c2, 1 - brk); } }
    // 味方へ冥王の加護
    if (aura > 0) { const ax = o.x0, ay = o.y0; runeCircle(g, ax, ay + 60 * s, 130 * s * ease(cl(aura * 2)), u * 2, c1, s, .3, 12, A * bell(aura)); for (let i = 0; i < 40; i++) { const ph = (aura * 1.4 + R(sd, i, 13)) % 1; flameTongue(g, ax + (R(sd, i, 14) - .5) * 240 * s, ay + 60 * s - ph * 40 * s, (40 + R(sd, i, 15) * 50) * s * bell(ph), 8 * s, S(u * 20 + i) * 8 * s, '#ffffff', i % 2 ? c1 : c2, .5 * A * bell(aura)); } } });
  // 鎖の破片
  if (brk > 0) for (let i = 0; i < 24; i++) { const an = R(sd, i, 16) * TAU, v = (220 + R(sd, i, 17) * 300) * s, p = fly(x, y, Co(an) * v, S(an) * v - 160 * s, brk * .9, 1.2, 1000 * s); chainLink(g, p[0], p[1], u * 12 + i, s * .8, '#a898b8', (1 - brk) * A); } };

// ===== 45 ティタノス「タイタンフォール」 =====
// 巨神のまわりを浮岩と蒼雷の輪がめぐる→岩が天へ打ち上がり、敵の真上で合体して蒼く光る大岩塊に→落下して大地を砕き、割れ目から水柱と蒼雷→岩片と水しぶき、蒼い霧
SIG[45] = (g, u, o) => { const s = o.s, x = o.x, y = o.y, sd = 45, A = 1 - seg(u, .93, 1), c1 = '#3fd0ff', c2 = '#1a6aff', ax = o.x0, ay = o.y0 - 40 * s, gy = y + 70 * s;
  dim(g, o, .22 * bell(u), '#000814');
  const orb = ease(seg(u, 0, .2)), launch = seg(u, .2, .42), merge = seg(u, .38, .58), fall = seg(u, .58, .68), hit = seg(u, .68, 1), N = 16, my = y - 280 * s;
  // 浮岩
  for (let i = 0; i < N; i++) { const an = i / N * TAU + u * 3, rr = (90 + R(sd, i) * 50) * s, ox = ax + Co(an) * rr, oy = ay + S(an) * rr * .4, t0 = .2 + R(sd, i, 1) * .1, k = seg(u, t0, t0 + .16), sz = (9 + R(sd, i, 2) * 9) * s;
    if (merge >= 1) continue; let px, py; if (k <= 0) { px = ox; py = oy; } else { const tx = x + Co(i * 2.4) * 60 * s * (1 - merge), ty = my + S(i * 2.4) * 40 * s * (1 - merge), cpx = lerp(ox, tx, .5), cpy = Math.min(oy, ty) - 200 * s; [px, py] = bez([ox, oy], [cpx, cpy], [tx, ty], ease(k)); }
    rock(g, px, py, sz * (1 - merge * .5), u * (3 + R(sd, i, 3) * 4) + i, i, c1, A * orb, true);
    if (k > 0 && k < 1) add(g, () => { for (let j = 1; j < 6; j++) { const k2 = Math.max(0, k - j * .03), tx = x + Co(i * 2.4) * 60 * s, ty = my + S(i * 2.4) * 40 * s, q = bez([ox, oy], [lerp(ox, tx, .5), Math.min(oy, ty) - 200 * s], [tx, ty], ease(k2)); dot(g, q[0], q[1], sz * (1 - j / 7), c1, .3); } }); }
  add(g, () => { // 巨神のまわりの蒼雷の輪
    const ra = A * orb * (1 - seg(u, .4, .55)); for (let j = 0; j < 3; j++) { g.save(); g.translate(ax, ay + (j - 1) * 40 * s); g.rotate(-.2 + j * .2); ring(g, 0, 0, (110 + j * 18) * s, 3 * s, c1, ra * .8, .28, 0); ring(g, 0, 0, (110 + j * 18) * s, 1 * s, '#e0f8ff', ra, .28, 0); g.restore(); }
    for (let i = 0; i < 6; i++) { const an = R(sd, i, 4) * TAU + u * 6, an2 = an + .8; boltDraw(g, jag(ax + Co(an) * 110 * s, ay + S(an) * 30 * s, ax + Co(an2) * 120 * s, ay + S(an2) * 34 * s, 3, 12 * s, i + Math.floor(u * 40)), '#bff0ff', .9 * s, ra); }
    // 合体して大岩塊
    if (merge > 0 && fall < 1) { const by = fall > 0 ? lerp(my, gy - 60 * s, easeIn(fall)) : my, br = 70 * s * ease(merge); dot(g, x, by, br * 2.2, c2, .35 * A); for (let i = 0; i < 10; i++) boltDraw(g, jag(x, by, x + (R(sd, i + Math.floor(u * 20), 5) - .5) * 260 * s, by + (R(sd, i, 6) - .5) * 160 * s, 4, 20 * s, i * 3 + Math.floor(u * 30)), '#bff0ff', .9 * s, merge * .7 * A); if (fall > 0) for (let i = 0; i < 14; i++) streak(g, x + (i - 6.5) * 10 * s, by - br - 60 * s, 0, 90 * s * fall, '#e0f8ff', 1.4 * s, .5 * A); } });
  if (merge > 0 && fall < 1) { const by = fall > 0 ? lerp(my, gy - 60 * s, easeIn(fall)) : my, br = 70 * s * ease(merge); rock(g, x, by, br, u * 1.5, 7, c1, A, true); add(g, () => { g.save(); g.translate(x, by); g.font = `${Math.round(18 * s)}px serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#bff0ff'; g.globalAlpha = .9 * A * merge; for (let i = 0; i < 5; i++) { const an = i / 5 * TAU + u; g.fillText('ᛟᛞᛉᛊᛏ'[i], Co(an) * br * .5, S(an) * br * .4); } g.restore(); }); }
  // 着地：大地を砕く
  if (hit > 0) { const f = 1 - hit;
    g.save(); g.globalAlpha = A * .9 * (1 - seg(hit, .7, 1)); for (let i = 0; i < 14; i++) { const an = PI + i / 13 * PI + (R(sd, i, 7) - .5) * .15, L = 260 * s * out(cl(hit * 3)), p = jag(x, gy, x + Co(an) * L, gy - S(an) * L * .25, 4, 14 * s, i * 5); g.strokeStyle = '#0a1420'; g.lineWidth = 5 * s; g.beginPath(); p.forEach((q, j) => j ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.stroke(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = c1; g.lineWidth = 1.8 * s; g.stroke(); g.globalCompositeOperation = 'source-over'; } g.restore();
    add(g, () => { const im = 1 - seg(hit, 0, .3); dot(g, x, gy - 30 * s, 300 * s * out(cl(hit * 2)), c1, .6 * im); dot(g, x, gy - 30 * s, 110 * s * im, '#ffffff', im);
      for (let j = 0; j < 3; j++) { const k = cl(hit * 1.4 - j * .12); ring(g, x, gy, 360 * s * out(k), (6 - j) * s * (1 - k), j % 2 ? '#ffffff' : c1, 1 - k, .26); }
      for (let i = 0; i < 8; i++) { const px = x + (i - 3.5) * 55 * s, k = seg(hit, .05 + i * .03, .6 + i * .03); if (k <= 0 || k >= 1) continue; const h = (180 + R(sd, i, 8) * 140) * s * bell(k); for (let j = 0; j < 10; j++) dot(g, px + S(u * 40 + j + i) * 6 * s, gy - j / 10 * h, (18 - j * 1.2) * s, j < 2 ? '#ffffff' : j < 6 ? '#8fe6ff' : c2, .6 * bell(k)); for (let j = 0; j < 6; j++) { const p = fly(px, gy - h, (R(sd, i * 6 + j, 9) - .5) * 200 * s, -80 * s, k * .6, 1, 900 * s); dot(g, p[0], p[1], 3 * s, '#e0f8ff', bell(k)); } }
      for (let i = 0; i < 12; i++) { const a0 = R(sd, i, 10) * TAU, a1 = a0 + (R(sd, i, 11) - .5) * 2; boltDraw(g, jag(x + Co(a0) * 80 * s, gy + S(a0) * 20 * s, x + Co(a1) * 240 * s * out(hit), gy - 60 * s + S(a1) * 100 * s, 4, 24 * s, i * 4 + Math.floor(u * 30)), '#bff0ff', 1.1 * s, f); } });
    for (let i = 0; i < 40; i++) { const an = -PI / 2 + (R(sd, i, 12) - .5) * 2.6, v = (300 + R(sd, i, 13) * 400) * s, p = fly(x, gy - 30 * s, Co(an) * v, S(an) * v, hit * .9, 1.1, 1200 * s); rock(g, p[0], p[1], (4 + R(sd, i, 14) * 7) * s, u * 12 + i, i + 3, c1, f * A, i % 3 === 0); }
    for (let i = 0; i < 12; i++) fog(g, x + (R(sd, i, 15) - .5) * 360 * s, gy - 20 * s - hit * 70 * s * R(sd, i, 16), (50 + hit * 70) * s, '#9fd8ff', .35 * f); } };

// ===== 46 アグニ・フェネクス「輪廻天焔・鳳凰陣」 =====
// 敵の足元に鳳凰の陣（炎の曼荼羅）→炎の巨鳥が翼を広げて舞い上がり、弧を描いて敵へ急降下→黄金の業火の柱と炎の羽の嵐→炎が天に昇り、金色の火の粉となって味方に降り注ぐ（再生）
SIG[46] = (g, u, o) => { const s = o.s, x = o.x, y = o.y, sd = 46, A = 1 - seg(u, .94, 1), c1 = '#ff7a1a', c2 = '#ffd23f', gy = y + 70 * s;
  g.save(); g.globalAlpha = .25 * bell(u); const gd = g.createLinearGradient(0, 0, 0, o.H); gd.addColorStop(0, '#2a0600'); gd.addColorStop(1, '#0a0200'); g.fillStyle = gd; g.fillRect(0, 0, o.W, o.H); g.restore();
  const ma = ease(seg(u, 0, .2)), fl = seg(u, .18, .6), dv = seg(u, .55, .66), ex = seg(u, .64, .86), rb = seg(u, .78, 1);
  add(g, () => { // 鳳凰の陣
    if (ma > 0) { const ra = A * (1 - seg(u, .85, .98)); runeCircle(g, x, gy, 170 * s * ma, u, c2, s, .3, 20, ra); for (let i = 0; i < 12; i++) { const an = i / 12 * TAU + u * .8; g.save(); g.translate(x + Co(an) * 120 * s * ma, gy + S(an) * 36 * s * ma); g.scale(1, .3); g.rotate(an + PI / 2); g.globalAlpha = ra * .9; const gr = g.createLinearGradient(0, -30 * s, 0, 30 * s); gr.addColorStop(0, '#fff3c0'); gr.addColorStop(1, c1); g.fillStyle = gr; g.beginPath(); g.moveTo(0, -34 * s); g.quadraticCurveTo(14 * s, 0, 0, 34 * s); g.quadraticCurveTo(-14 * s, 0, 0, -34 * s); g.fill(); g.restore(); }
      for (let i = 0; i < 36; i++) { const an = i / 36 * TAU + u * 3; flameTongue(g, x + Co(an) * 170 * s * ma, gy + S(an) * 50 * s * ma, (20 + 12 * S(u * 30 + i)) * s, 6 * s, S(u * 20 + i) * 5 * s, '#ffffff', c1, .5 * ra); } }
    // 炎の巨鳥
    if (fl > 0 && dv < 1) { const P0 = [o.x0, o.y0 - 40 * s], P1 = [lerp(o.x0, x, .5), Math.min(o.y0, y) - 300 * s], P2 = [x, y - 20 * s], k = ease(fl) * .8 + easeIn(dv) * .2, [bx, by] = bez(P0, P1, P2, k), q = bez(P0, P1, P2, Math.min(1, k + .02)), ang = Math.atan2(q[1] - by, q[0] - bx), flap = S(u * 30) * .5, sc = 1 + dv * .4;
      // 尾（長い炎の帯）
      for (let j = 0; j < 40; j++) { const k2 = Math.max(0, k - j * .012), p = bez(P0, P1, P2, k2), wob = S(u * 24 - j * .4) * j * .7 * s; dot(g, p[0] + wob, p[1] - wob * .4, (24 - j * .45) * s * sc, j < 6 ? '#fff3c0' : j < 20 ? c1 : '#c81e0e', .35 * (1 - j / 40)); }
      g.save(); g.translate(bx, by); g.rotate(ang); g.scale(sc, sc);
      for (const sg of [-1, 1]) for (let f = 0; f < 9; f++) { const a = sg * (1.2 + f * .14 + flap * .5), L = (60 + f * 9) * s; for (let j = 0; j < 5; j++) dot(g, Co(a + PI) * L * (j / 5) * .2 + Co(a) * L * j / 5 - 10 * s, S(a) * L * j / 5, (12 - j * 1.5) * s, f < 3 ? c2 : c1, .45); g.globalAlpha = .9; feather(g, Co(a) * L * .55 - 10 * s, S(a) * L * .55, L * .5, a, '#fff3c0', f % 2 ? c1 : '#ff3a1a', .85); }
      dot(g, 0, 0, 36 * s, c1, .9); dot(g, 14 * s, 0, 18 * s, '#fff3c0', 1); dot(g, 30 * s, -4 * s, 10 * s, '#ffffff', 1);
      for (let i = 0; i < 5; i++) flameTongue(g, 26 * s, -6 * s, (18 + i * 5) * s, 3 * s, -10 * s, '#ffffff', c2, .7);
      g.restore();
      for (let i = 0; i < 30; i++) { const ph = (u * 3 + R(sd, i)) % 1; dot(g, bx - Co(ang) * ph * 160 * s + (R(sd, i, 1) - .5) * 60 * s, by - S(ang) * ph * 160 * s + (R(sd, i, 2) - .5) * 60 * s, 3 * s, c2, (1 - ph) * .9); } }
    // 業火の柱と炎の羽の嵐
    if (ex > 0) { const f = 1 - ex; dot(g, x, y, 260 * s * out(ex), c1, .7 * f); dot(g, x, y, 110 * s * f, '#ffffff', f);
      const H = 420 * s; for (let j = 0; j < 24; j++) { const q = j / 24; dot(g, x + S(u * 30 + j) * 10 * s * q, gy - q * H * bell(cl(ex * 1.2)), (50 - q * 26) * s, q < .2 ? '#ffffff' : q < .5 ? c2 : c1, .45 * f); }
      for (let j = 0; j < 3; j++) { const k = cl(ex * 1.4 - j * .12); ring(g, x, y, 320 * s * out(k), (6 - j) * s * (1 - k), j % 2 ? c2 : '#ffffff', 1 - k, .5); } } });
  if (ex > 0) for (let i = 0; i < 40; i++) { const an = R(sd, i, 3) * TAU + ex * 4, r = (40 + ex * 260) * s * R(sd, i, 4), px = x + Co(an) * r, py = y - ex * 100 * s * R(sd, i, 5) + S(an) * r * .5; feather(g, px, py, (10 + R(sd, i, 6) * 8) * s, an + PI / 2, '#fff3c0', i % 2 ? c1 : '#ff3a1a', (1 - ex) * A); }
  // 再生の炎が味方へ
  if (rb > 0) add(g, () => { const cx = o.x0, cy = o.y0; for (let i = 0; i < 60; i++) { const t0 = R(sd, i, 7) * .4, k = cl((rb - t0) / .6); if (k <= 0) continue; const sx = x + (R(sd, i, 8) - .5) * 80 * s, syy = y - 300 * s, tx = cx + (R(sd, i, 9) - .5) * 260 * s, ty = cy - 100 * s + R(sd, i, 10) * 160 * s, p = bez([sx, syy], [lerp(sx, tx, .5), syy - 80 * s], [tx, ty], ease(k)); dot(g, p[0], p[1], (4 + R(sd, i, 11) * 4) * s, i % 3 ? c2 : '#ffffff', bell(k) * A); }
    for (let j = 0; j < 4; j++) { const k = cl(rb * 1.5 - j * .15); ring(g, cx, cy + 50 * s, 170 * s * out(k), 2.5 * s, j % 2 ? '#ffffff' : c2, bell(k), .32); } dot(g, cx, cy, 160 * s * bell(rb), c1, .35);
    if (U.featherShape) for (let i = 0; i < 12; i++) { const ph = (rb * 1.2 + R(sd, i, 12)) % 1; g.save(); g.globalAlpha = bell(ph) * A; U.featherShape(g, cx + (R(sd, i, 13) - .5) * 200 * s, cy + 40 * s - ph * 180 * s, ph * 6 + i, 10 * s, '#ff4a0a', '#ffe0a0'); g.restore(); } }); };

// ===== ★6の上乗せ：画面全体を虹の光が貫き、神話の枠で縁取る =====
E.rare6 = (g, u, o) => { const W = o.W, H = o.H, x = o.x, y = o.y, sd = 66, A = 1 - seg(u, .9, 1), D = Math.hypot(W, H);
  add(g, () => { g.save(); g.translate(x, y); g.rotate(u * .6); for (let i = 0; i < 14; i++) { const an = i / 14 * TAU, L = D * ease(seg(u, .05, .35)) * A, w = .012; const gr = g.createLinearGradient(0, 0, Co(an) * L, S(an) * L); gr.addColorStop(0, rgba(RB[i % 7], .22 * A)); gr.addColorStop(1, rgba(RB[i % 7], 0)); g.fillStyle = gr; g.beginPath(); g.moveTo(0, 0); g.lineTo(Co(an - w) * L, S(an - w) * L); g.lineTo(Co(an + w) * L, S(an + w) * L); g.closePath(); g.fill(); } g.restore();
    for (let j = 0; j < 7; j++) { const k = seg(u, .1 + j * .05, .55 + j * .05); if (k <= 0 || k >= 1) continue; g.globalAlpha = (1 - k) * .8; g.strokeStyle = RB[j]; g.lineWidth = 3 * (1 - k); g.beginPath(); g.arc(x, y, D * .6 * out(k), 0, TAU); g.stroke(); }
    for (let i = 0; i < 70; i++) { const ph = (u * (.6 + R(sd, i)) + R(sd, i, 1)) % 1; glint(g, R(sd, i, 2) * W, R(sd, i, 3) * H, (3 + R(sd, i, 4) * 6) * (.5 + .5 * S(u * 20 + i)), RB[i % 7], A * bell(ph) * seg(u, .1, .3), u * 4 + i); }
    const fin = seg(u, .74, .86); if (fin > 0 && fin < 1) { g.globalAlpha = .35 * (1 - fin); g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H); }
    // 虹の枠
    const fa = A * ease(seg(u, 0, .1)); g.lineWidth = 4; const gr = g.createLinearGradient(0, 0, W, H), off = (u * 3) % 1; RB.forEach((c, i) => gr.addColorStop(((i / 7) + off) % 1, c)); g.globalAlpha = fa; g.strokeStyle = gr; g.strokeRect(4, 4, W - 8, H - 8); g.lineWidth = 1.2; g.strokeStyle = '#ffffff'; g.strokeRect(10, 10, W - 20, H - 20);
    for (const [cx, cy] of [[10, 10], [W - 10, 10], [10, H - 10], [W - 10, H - 10]]) glint(g, cx, cy, 14, '#ffffff', fa, u * 6); }); };

Object.keys(SIG).forEach(n => { E['sig' + n] = (g, u, o) => { try { SIG[n](g, u, o); } catch (e) { console.error('sig' + n, e); } }; });
Object.assign(window.SIG_FX || (window.SIG_FX = {}), SIG);

// ===== 振り付け（バトル画面の動きとヒット） =====
const C = window.CHOREO; if (C) {
  C[42] = { mv: 'stand', bg: ['#05000c', '#2a0a40'], hits: [.34, .42, .5, .58, .84, .9], words: [], col: '#b06aff' };
  C[43] = { mv: 'fly', bg: ['#1a2050', '#fff6d0'], hits: [.6, .64, .7, .78, .86], words: [], col: '#ffd23f' };
  C[44] = { mv: 'stand', bg: ['#05000a', '#2a0a20'], hits: [.4, .5, .6, .66, .74, .78], words: [], col: '#b06aff' };
  C[45] = { mv: 'stand', bg: ['#000814', '#0a2a4a'], hits: [.68, .72, .78, .84, .9], words: [], col: '#3fd0ff' };
  C[46] = { mv: 'stand', bg: ['#2a0600', '#ff7a1a'], hits: [.62, .66, .7, .76, .82], words: [], col: '#ff7a1a' };
  [42, 43, 44, 45, 46].forEach(n => { const c = C[n]; c.d = 4.4; const last = c.hits[c.hits.length - 1]; c.fx = [['sig' + n, 0, 1, { at: 'T' }], ['impact', last - .02, Math.min(1, last + .1), { at: 'T', r: 170 }]]; });
}

// ===== 必殺技シネマ（漫画のコマのあと、キャラ専用の場面） =====
const SC = window.SCENES, SU = window.SCENE_UTIL; if (!SC || !SU) return;
const { bg, im } = SU;
const hs = i => { const v = S(i * 12.9898) * 43758.5453; return v - Math.floor(v); };
function glow(g, x, y, r, c, a) { if (r <= 0 || a <= 0) return; g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = Math.min(1, a); const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, c); gr.addColorStop(1, rgba(c.length === 7 ? c : '#ffffff', 0)); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.restore(); }
function rays(g, x, y, n, L, rot, c, a) { g.save(); g.globalCompositeOperation = 'lighter'; g.translate(x, y); g.rotate(rot); for (let i = 0; i < n; i++) { const an = i / n * TAU, gr = g.createLinearGradient(0, 0, Co(an) * L, S(an) * L); gr.addColorStop(0, rgba(c, a)); gr.addColorStop(1, rgba(c, 0)); g.fillStyle = gr; g.beginPath(); g.moveTo(0, 0); g.lineTo(Co(an - .05) * L, S(an - .05) * L); g.lineTo(Co(an + .05) * L, S(an + .05) * L); g.closePath(); g.fill(); } g.restore(); }
function sparks(g, W, H, t, n, cols, up) { g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < n; i++) { const ph = (t * (.3 + hs(i) * .5) + hs(i + 7)) % 1, x = hs(i + 3) * W + S(t * 2 + i) * 20, y = up ? H * (1 - ph) : H * ph; g.globalAlpha = S(ph * PI); g.fillStyle = cols[i % cols.length]; g.beginPath(); g.arc(x, y, 1.5 + hs(i + 9) * 3, 0, TAU); g.fill(); } g.restore(); }
function mythFrame(g, W, H, t) { g.save(); const gr = g.createLinearGradient(0, 0, W, H), off = (t * .8) % 1; RB.forEach((c, i) => gr.addColorStop(((i / 7) + off) % 1, c)); g.strokeStyle = gr; g.lineWidth = 6; g.shadowColor = '#fff'; g.shadowBlur = 14; g.strokeRect(3, 3, W - 6, H - 6); g.restore(); }

SC[42] = { sfx: 'グォォォォ……ドォォン!!', f(g, W, H, t, k, img) {
  bg(g, W, H, '#000000', '#1a0430', '#05000a'); rays(g, W * .5, H * .45, 16, H, t * .2, '#7a2acf', .25);
  for (let i = 0; i < 26; i++) { const ph = (t * .5 + hs(i)) % 1; g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = .5 * S(ph * PI); g.fillStyle = '#9b5cff'; g.beginPath(); g.ellipse(W * hs(i + 2), H * (1 - ph), 20 + hs(i) * 30, 60 + hs(i + 1) * 60, 0, 0, TAU); g.fill(); g.restore(); }
  const rise = ease(seg(k, 0, .3)); im(g, img, W * .5 + S(t * 2) * 6, lerp(H * 1.2, H * .78, rise), H * .55, { glow: '#b06aff' });
  const ch = seg(k, .3, .6); glow(g, W * .82, H * .36, 120 * ch, '#b06aff', .9); glow(g, W * .82, H * .36, 40 * ch, '#ffffff', 1);
  if (k > .6) { const u = seg(k, .6, .8); g.save(); g.globalCompositeOperation = 'lighter'; const gr = g.createLinearGradient(W * .82, 0, -W * .2, 0); gr.addColorStop(0, 'rgba(240,220,255,.95)'); gr.addColorStop(1, 'rgba(120,40,200,.6)'); g.fillStyle = gr; g.beginPath(); g.moveTo(W * .82, H * .33); g.lineTo(lerp(W * .82, -W * .3, u), H * .1); g.lineTo(lerp(W * .82, -W * .3, u), H * .7); g.lineTo(W * .82, H * .39); g.closePath(); g.fill(); g.restore(); }
  if (k > .82) { const u = seg(k, .82, 1); glow(g, W * .5, H * .45, W * 1.2 * u, '#b06aff', 1 - u); glow(g, W * .5, H * .45, W * .5 * (1 - u), '#ffffff', 1 - u); }
  sparks(g, W, H, t, 50, ['#b06aff', '#ffffff', '#ff5ac8'], true); mythFrame(g, W, H, t); } };

SC[43] = { sfx: 'キィィィン……ズドォォン!!', f(g, W, H, t, k, img) {
  bg(g, W, H, '#fff6e0', '#a8b8ff', '#1a2050'); rays(g, W * .5, H * .3, 24, H * 1.2, t * .15, '#ffd23f', .35);
  for (let j = 0; j < 3; j++) { g.save(); g.globalAlpha = .8; g.translate(W * .5, H * .22 - j * 16); g.scale(1, .3); g.strokeStyle = '#ffd23f'; g.lineWidth = 6; g.shadowColor = '#fff'; g.shadowBlur = 20; g.beginPath(); g.arc(0, 0, (90 + j * 30) * ease(seg(k, 0, .3)), 0, TAU); g.stroke(); g.restore(); }
  for (let i = 0; i < 30; i++) { const ph = (t * .4 + hs(i)) % 1; feather(g, W * hs(i + 4) + S(t + i) * 20, H * ph, 10 + hs(i) * 8, S(t + i) + 1.2, '#ffffff', '#ffe9a0', S(ph * PI) * .9); }
  const rise = ease(seg(k, 0, .3)); im(g, img, W * .5, lerp(H * 1.15, H * .82, rise), H * .6, { glow: '#ffd23f' });
  if (k > .55) { const u = easeIn(seg(k, .55, .72)), sy = lerp(-H * .5, H * .55, u); g.save(); g.globalCompositeOperation = 'lighter'; const gr = g.createLinearGradient(W * .5 - 22, 0, W * .5 + 22, 0); gr.addColorStop(0, '#ffc21a'); gr.addColorStop(.5, '#ffffff'); gr.addColorStop(1, '#ffc21a'); g.fillStyle = gr; g.beginPath(); g.moveTo(W * .5 - 22, sy - H * .5); g.lineTo(W * .5 + 22, sy - H * .5); g.lineTo(W * .5, sy); g.closePath(); g.fill(); g.restore(); }
  if (k > .72) { const u = seg(k, .72, 1); g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = 1 - u; g.fillStyle = '#fff6c0'; g.fillRect(0, H * .55 - 30 * (1 - u), W, 60 * (1 - u)); g.fillRect(W * .5 - 30 * (1 - u), 0, 60 * (1 - u), H); g.restore(); glow(g, W * .5, H * .55, W * u * 1.3, '#ffd23f', 1 - u); }
  sparks(g, W, H, t, 50, ['#ffd23f', '#ffffff', '#8ab0ff'], false); mythFrame(g, W, H, t); } };

SC[44] = { sfx: 'ジャラララ……ガシャァァン!!', f(g, W, H, t, k, img) {
  bg(g, W, H, '#05000a', '#2a0a20', '#000000');
  g.save(); g.globalAlpha = .9; g.translate(W * .5, H * .86); g.scale(1, .3); for (let j = 0; j < 3; j++) { g.strokeStyle = j % 2 ? '#ff3a5a' : '#b06aff'; g.lineWidth = 3; g.shadowColor = g.strokeStyle; g.shadowBlur = 16; g.beginPath(); g.arc(0, 0, W * (.25 + j * .1) * ease(seg(k, 0, .3)), 0, TAU); g.stroke(); } g.restore();
  for (let i = 0; i < 8; i++) { const u = ease(seg(k, .15 + i * .03, .5 + i * .03)), a0 = i / 8 * TAU; g.save(); g.strokeStyle = '#8a7aa8'; g.lineWidth = 5; g.setLineDash([12, 6]); g.shadowColor = '#b06aff'; g.shadowBlur = 10; g.beginPath(); g.moveTo(W * .5 + Co(a0) * W, H * .5 + S(a0) * H); g.lineTo(lerp(W * .5 + Co(a0) * W, W * .5, u), lerp(H * .5 + S(a0) * H, H * .5, u)); g.stroke(); g.restore(); }
  const rise = ease(seg(k, 0, .3)); im(g, img, W * .5, lerp(H * 1.15, H * .9, rise), H * .7, { glow: '#b06aff' });
  for (let i = 0; i < 14; i++) { const ph = (t * .6 + hs(i)) % 1; g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = .6 * S(ph * PI); g.fillStyle = '#d8c8ff'; const x = W * hs(i + 5), y = H * (1 - ph); g.beginPath(); g.arc(x, y, 10, 0, TAU); g.fill(); g.fillStyle = '#000'; g.globalCompositeOperation = 'source-over'; g.fillRect(x - 4, y - 2, 2.5, 3); g.fillRect(x + 1.5, y - 2, 2.5, 3); g.restore(); }
  glow(g, W * .25, H * .35, 70 * (.7 + .3 * S(t * 10)), '#b06aff', .9 * seg(k, .1, .3));
  if (k > .8) { const u = seg(k, .8, 1); glow(g, W * .5, H * .5, W * 1.3 * u, '#b06aff', 1 - u); }
  sparks(g, W, H, t, 40, ['#b06aff', '#ff3a5a'], true); mythFrame(g, W, H, t); } };

SC[45] = { sfx: 'ゴゴゴゴ……ドゴォォォン!!', f(g, W, H, t, k, img) {
  bg(g, W, H, '#000814', '#0a2a4a', '#02060c');
  for (let i = 0; i < 18; i++) { const an = i / 18 * TAU + t * .8, r = W * (.38 + hs(i) * .12), up = seg(k, .55, .8); rock(g, W * .5 + Co(an) * r, H * .5 + S(an) * r * .4 - up * H * (.4 + hs(i) * .3), 10 + hs(i + 1) * 12, t * 2 + i, i, '#3fd0ff', 1 - seg(k, .8, .9), true); }
  for (let j = 0; j < 3; j++) { g.save(); g.translate(W * .5, H * (.5 + (j - 1) * .1)); g.scale(1, .28); g.strokeStyle = '#3fd0ff'; g.lineWidth = 4; g.shadowColor = '#3fd0ff'; g.shadowBlur = 18; g.beginPath(); g.arc(0, 0, W * (.42 + j * .04), t * 2, t * 2 + 5); g.stroke(); g.restore(); }
  const rise = ease(seg(k, 0, .3)); im(g, img, W * .5 + S(t * 30) * (k > .8 ? 6 : 0), lerp(H * 1.15, H * .9, rise), H * .66, { glow: '#3fd0ff' });
  if (hs(Math.floor(t * 14)) > .7) SU.bolt(g, W * hs(Math.floor(t * 14) + 1), 0, W * hs(Math.floor(t * 14) + 2), H * .5, '#bff0ff', Math.floor(t * 14), 3);
  if (k > .8) { const u = seg(k, .8, 1); glow(g, W * .5, H * .95, W * 1.4 * u, '#3fd0ff', 1 - u); }
  sparks(g, W, H, t, 40, ['#3fd0ff', '#ffffff'], true); mythFrame(g, W, H, t); } };

SC[46] = { sfx: 'ゴォォォッ……バサァァッ!!', f(g, W, H, t, k, img) {
  bg(g, W, H, '#ffb33a', '#c81e0e', '#2a0600'); rays(g, W * .5, H * .45, 20, H, t * .3, '#ffd23f', .35);
  for (let i = 0; i < 40; i++) { const ph = (t * .7 + hs(i)) % 1; flameTongue(g, W * hs(i + 3), H * (1.05 - ph * .2), (60 + hs(i) * 120) * S(ph * PI), 16, S(t * 4 + i) * 10, '#ffffff', '#ff7a1a', .5); }
  const rise = ease(seg(k, 0, .35)); im(g, img, W * .5, lerp(H * 1.2, H * .86, rise) - S(t * 3) * 8, H * .66, { glow: '#ffd23f' });
  g.save(); g.translate(W * .5, H * .5); g.scale(1, .35); g.strokeStyle = '#ffd23f'; g.lineWidth = 3; g.shadowColor = '#fff'; g.shadowBlur = 16; g.beginPath(); g.arc(0, 0, W * .45 * ease(seg(k, .2, .5)), 0, TAU); g.stroke(); g.restore();
  if (k > .78) { const u = seg(k, .78, 1); glow(g, W * .5, H * .4, W * 1.3 * u, '#ffd23f', 1 - u); glow(g, W * .5, H * .4, W * .5 * (1 - u), '#ffffff', 1 - u); }
  sparks(g, W, H, t, 60, ['#ffd23f', '#ff7a1a', '#ffffff'], true); mythFrame(g, W, H, t); } };
})();
