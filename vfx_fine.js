// 細かく派手なエフェクト：たくさんの光の粒・尾を引く火花・細く明るい線・やわらかい光と煙
// vfx.js の同じ名前のエフェクトを上書きする（必殺技シーンとバトル画面の両方に効く）
(function () {
const V = window.VFX; if (!V) return;
const E = V.E, { seg, ease, easeIn, bell } = V.util;
const S = Math.sin, Co = Math.cos, PI = Math.PI, TAU = PI * 2, cl = u => Math.max(0, Math.min(1, u)), lerp = (a, b, u) => a + (b - a) * u;
const hs = i => { const x = S(i * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };
const R = (sd, i, k) => hs(sd * 13.7 + i * 7.13 + (k || 0) * 3.31);
const hx = c => { const n = parseInt(c.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const toHex = a => '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
const mix = (a, b, t) => { const A = hx(a), B = hx(b); return toHex(A.map((v, i) => v + (B[i] - v) * t)); };
const rgba = (c, a) => { const v = hx(c); return `rgba(${v[0]},${v[1]},${v[2]},${Math.max(0, a)})`; };
// [白に近い芯, 明るい, 主色, 暗い]
const PAL = { fire: ['#fff6d8', '#ffc84a', '#ff5a14', '#8a1404'], blue: ['#f0fcff', '#8ae0ff', '#2a8cff', '#0a2a8a'], green: ['#f6ffe0', '#b8ff6a', '#3ad01a', '#0a5a08'],
  purple: ['#fbf0ff', '#d6a8ff', '#9a4aff', '#3a0a7a'], gold: ['#fffbe8', '#ffe680', '#ffb81a', '#8a5a00'], crimson: ['#fff0ec', '#ff9a8a', '#ff2a3a', '#6a0010'],
  ice: ['#ffffff', '#cff4ff', '#6ac8ff', '#1a5ab0'], toxic: ['#f6ffe0', '#d0ff6a', '#8a3aff', '#2a0a4a'], pink: ['#fff4fb', '#ffb0e0', '#ff4ab0', '#6a0a40'] };
const rampOf = c => [mix(c, '#ffffff', .85), mix(c, '#ffffff', .45), c, mix(c, '#000000', .55)];
const palOf = (o, d) => o.pal ? (typeof o.pal === 'string' ? PAL[o.pal] : o.pal) : o.col ? rampOf(o.col) : PAL[d || 'fire'];
// ---- 光の玉（キャッシュした画像を重ねるので軽い） ----
const SPR = {}, SOFT = {};
function spr(col) { if (SPR[col]) return SPR[col]; const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.18, rgba(col, .95)); g.addColorStop(.5, rgba(col, .35)); g.addColorStop(1, rgba(col, 0)); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return SPR[col] = c; }
function soft(col) { if (SOFT[col]) return SOFT[col]; const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, rgba(col, .9)); g.addColorStop(.55, rgba(col, .45)); g.addColorStop(1, rgba(col, 0)); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return SOFT[col] = c; }
function dot(g, x, y, r, col, a) { if (r <= .3 || a <= 0) return; g.globalAlpha = Math.min(1, a); g.drawImage(spr(col), x - r, y - r, r * 2, r * 2); }
function fog(g, x, y, r, col, a) { if (r <= .5 || a <= 0) return; g.globalAlpha = Math.min(1, a); g.drawImage(soft(col), x - r, y - r, r * 2, r * 2); }
function add(g, f) { g.save(); g.globalCompositeOperation = 'lighter'; f(); g.restore(); }
function streak(g, x, y, dx, dy, col, w, a) { if (a <= 0) return; g.globalAlpha = Math.min(1, a); g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - dx, y - dy); g.lineTo(x, y); g.stroke(); }
function glint(g, x, y, r, col, a, rot) { if (r <= .5 || a <= 0) return; g.globalAlpha = Math.min(1, a); g.strokeStyle = col; g.lineCap = 'round'; for (let i = 0; i < 2; i++) { const an = (rot || 0) + i * PI / 2; g.lineWidth = Math.max(.8, r * .09); g.beginPath(); g.moveTo(x - Co(an) * r, y - S(an) * r); g.lineTo(x + Co(an) * r, y + S(an) * r); g.stroke(); } dot(g, x, y, r * .45, col, a); }
// 抵抗のある飛び方：p0 + v*(1-e^-dt)/d + 重力
function fly(x0, y0, vx, vy, t, d, gr) { const k = d ? (1 - Math.exp(-d * t)) / d : t; return [x0 + vx * k, y0 + vy * k + .5 * (gr || 0) * t * t]; }
// 細かいギザギザ（中点を何度もずらす）
function jag(x0, y0, x1, y1, depth, amp, sd) { let p = [[x0, y0], [x1, y1]]; for (let d = 0; d < depth; d++) { const q = [p[0]]; for (let i = 1; i < p.length; i++) { const a = p[i - 1], b = p[i], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, nx = -(b[1] - a[1]), ny = b[0] - a[0], L = Math.hypot(nx, ny) || 1, o = (R(sd, i, d) - .5) * amp * Math.pow(.55, d); q.push([mx + nx / L * o, my + ny / L * o], b); } p = q; } return p; }
function path(g, p) { g.beginPath(); p.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); }
function boltDraw(g, p, col, w, a) { g.lineJoin = 'round'; g.lineCap = 'round'; path(g, p); g.globalAlpha = .18 * a; g.strokeStyle = col; g.lineWidth = w * 6; g.stroke(); g.globalAlpha = .55 * a; g.lineWidth = w * 2.4; g.stroke(); g.globalAlpha = a; g.strokeStyle = '#ffffff'; g.lineWidth = w; g.stroke(); }
const temp = (P, k) => k < .15 ? P[0] : k < .4 ? P[1] : k < .75 ? P[2] : P[3];

// ===== 炎：何百もの炎の粒が立ちのぼり、火の粉が尾を引く =====
E.flames = (g, u, o) => { const s = o.s, P = palOf(o), sp = (o.w || 120) * s, a = (1 - seg(u, .8, 1)) * ease(seg(u, 0, .12)), sd = o.seed || 1, H = 170 * s;
  add(g, () => { fog(g, o.x, o.y - 20 * s, sp * 1.3, P[2], .35 * a);
    for (let i = 0; i < 140; i++) { const ph = (u * (2.2 + R(sd, i) * 1.4) + R(sd, i, 1)) % 1, x0 = o.x + (R(sd, i, 2) - .5) * sp * 2, cen = 1 - Math.abs(x0 - o.x) / (sp * 1.2), x = x0 + S(ph * 7 + i) * 8 * s * ph - (x0 - o.x) * ph * .45, y = o.y - ph * H * (.5 + cen * .7), r = (14 + R(sd, i, 3) * 12) * s * (1 - ph * .85); dot(g, x, y, r, temp(P, ph), (1 - ph) * .55 * a); }
    for (let i = 0; i < 40; i++) { const ph = (u * 1.6 + R(sd, i, 5)) % 1, x = o.x + (R(sd, i, 6) - .5) * sp * 2 + S(ph * 11 + i) * 14 * s, y = o.y - ph * H * 1.6, vx = Co(ph * 11 + i) * 14 * s, vy = -40 * s; streak(g, x, y, vx * .3, vy * .3, P[1], 1.6 * s, (1 - ph) * a); dot(g, x, y, 2.5 * s, P[0], (1 - ph) * a); } });
  g.save(); for (let i = 0; i < 6; i++) { const k = (u * .8 + i / 6) % 1; fog(g, o.x + (R(sd, i, 8) - .5) * sp, o.y - H - k * 90 * s, (30 + k * 40) * s, '#2a2228', .25 * bell(k) * a); } g.restore(); };
// ===== 爆発：閃光→火球の粒→火花の雨→衝撃の輪→煙→破片 =====
E.explosion = (g, u, o) => { const s = o.s, Rr = (o.r || 110) * s, P = palOf(o), sd = o.seed || 1;
  add(g, () => {
    if (u < .14) { const k = u / .14; dot(g, o.x, o.y, Rr * (1.2 + k * 1.6), '#ffffff', 1 - k); dot(g, o.x, o.y, Rr * 3.2 * (1 - k * .5), P[1], .5 * (1 - k)); }
    for (let i = 0; i < 90; i++) { const an = R(sd, i) * TAU, sp = (.4 + R(sd, i, 1) * .9) * Rr * 5, p = fly(o.x, o.y, Co(an) * sp, S(an) * sp * .8, u * .9, 5, -60 * s), k = cl(u * (1.4 + R(sd, i, 2))); dot(g, p[0], p[1], (12 + R(sd, i, 3) * 16) * s * (1 - k * .6), temp(P, k), (1 - k) * .55); }
    for (let i = 0; i < 70; i++) { const an = R(sd, i, 4) * TAU, v = (300 + R(sd, i, 5) * 600) * s, t = u * 1.1, p = fly(o.x, o.y, Co(an) * v, S(an) * v - 120 * s, t, 2.2, 700 * s), q = fly(o.x, o.y, Co(an) * v, S(an) * v - 120 * s, Math.max(0, t - .04), 2.2, 700 * s), al = 1 - cl(u * (1.1 + R(sd, i, 6))); streak(g, p[0], p[1], p[0] - q[0], p[1] - q[1], i % 3 ? P[1] : P[0], 1.6 * s, al); dot(g, p[0], p[1], 2.4 * s, P[0], al); }
    if (u < .6) { const k = ease(u / .6); g.globalAlpha = 1 - k; g.strokeStyle = P[0]; g.lineWidth = 3 * s * (1 - k) + .5; g.beginPath(); g.ellipse(o.x, o.y + Rr * .3, Rr * 2.6 * k, Rr * .6 * k, 0, 0, TAU); g.stroke(); g.lineWidth = 1; g.beginPath(); g.ellipse(o.x, o.y, Rr * 2 * k, Rr * 2 * k, 0, 0, TAU); g.stroke(); }
  });
  const sm = seg(u, .2, 1); if (sm > 0) for (let i = 0; i < 22; i++) { const an = R(sd, i, 7) * TAU, d = Rr * (.4 + R(sd, i, 8) * .9) * (.6 + ease(sm) * .7), x = o.x + Co(an) * d, y = o.y + S(an) * d * .6 - ease(sm) * 70 * s; fog(g, x, y, (26 + R(sd, i, 9) * 26) * s * (1 + sm), o.smoke || '#3a3038', .4 * bell(sm)); }
  if (u < .95) for (let i = 0; i < 14; i++) { const an = -PI * R(sd, i, 10) - .1, v = (260 + R(sd, i, 11) * 300) * s, p = fly(o.x, o.y, Co(an) * v, S(an) * v, u * 1.1, .6, 900 * s); g.save(); g.globalAlpha = 1 - u; g.translate(p[0], p[1]); g.rotate(u * 20 + i); g.fillStyle = '#2a201a'; g.fillRect(-3 * s, -2 * s, 6 * s, 4 * s); g.globalCompositeOperation = 'lighter'; dot(g, 0, 0, 5 * s, P[2], .7 * (1 - u)); g.restore(); } };
// ===== 衝撃波：細い光の輪が重なって広がり、土けむりと小石が舞う =====
E.shockwave = (g, u, o) => { const s = o.s, Rm = (o.r || 200) * s, col = o.col || '#ffe0a0', sd = o.seed || 1;
  add(g, () => { for (let j = 0; j < 3; j++) { const k = ease(cl(u * 1.2 - j * .08)); if (k <= 0) continue; const r = Rm * k; g.globalAlpha = (1 - k) * (j ? .5 : 1); g.strokeStyle = j ? col : '#ffffff'; g.lineWidth = (j ? 2 : 3.5) * s * (1 - k) + .6; g.beginPath(); g.ellipse(o.x, o.y, r, r * .26, 0, 0, TAU); g.stroke(); }
    const k = ease(u); for (let i = 0; i < 40; i++) { const an = i / 40 * TAU, x = o.x + Co(an) * Rm * k, y = o.y + S(an) * Rm * k * .26; dot(g, x, y, 4 * s, col, (1 - u) * .8); } });
  for (let i = 0; i < 24; i++) { const an = R(sd, i) * TAU, k = ease(u), x = o.x + Co(an) * Rm * k * (.8 + R(sd, i, 1) * .3), y = o.y + S(an) * Rm * k * .26; fog(g, x, y - 12 * s, (18 + R(sd, i, 2) * 18) * s * (1 + u), o.dust || '#b8a080', .45 * (1 - u)); }
  g.fillStyle = '#4a3a2a'; for (let i = 0; i < 26; i++) { const an = R(sd, i, 3) * TAU, v = (120 + R(sd, i, 4) * 200) * s, p = fly(o.x, o.y, Co(an) * v, -(150 + R(sd, i, 5) * 250) * s, u * .9, .8, 900 * s); if (p[1] > o.y + 10 * s) continue; g.globalAlpha = 1 - u; g.fillRect(p[0], p[1], 3 * s, 3 * s); } g.globalAlpha = 1; };
// ===== 雷：細かく枝分かれする本流＋はい回る放電＋地面の火花 =====
E.lightning = (g, u, o) => { const s = o.s, n = o.n || 3, col = o.col || '#ffe14a', sd = o.seed || 1;
  add(g, () => { for (let i = 0; i < n; i++) { const t0 = i / n * .7, k = seg(u, t0, t0 + .25); if (k <= 0 || k >= 1) continue; const fl = Math.floor(u * 50), on = k < .12 || R(sd, fl, i) > .25; const x0 = o.x + (R(sd, i) - .5) * 280 * s, x1 = o.x + (R(sd, i, 1) - .5) * 50 * s, y0 = o.top == null ? -20 : o.top;
      dot(g, x1, o.y, 160 * s * (1 - k), col, .5); if (!on) continue;
      const p = jag(x0, y0, x1, o.y, 6, 120 * s, sd + i * 13 + fl); boltDraw(g, p, col, 2.2 * s, 1);
      for (let b = 0; b < 7; b++) { const st = p[Math.floor(R(sd, b, fl) * (p.length - 8)) + 4], an = Math.atan2(o.y - y0, x1 - x0) + (R(sd, b, fl + 1) - .5) * 2, L = (50 + R(sd, b, 2) * 90) * s; boltDraw(g, jag(st[0], st[1], st[0] + Co(an) * L, st[1] + S(an) * L, 4, 30 * s, b + fl), col, .9 * s, .8); }
      for (let j = 0; j < 30; j++) { const an = -PI * R(sd, j, fl) , v = (150 + R(sd, j, 3) * 350) * s, tt = k * .6, pp = fly(x1, o.y, Co(an) * v, S(an) * v, tt, 3, 800 * s); dot(g, pp[0], pp[1], 2.2 * s, '#ffffff', 1 - k); streak(g, pp[0], pp[1], Co(an) * 10 * s, S(an) * 10 * s, col, 1.2 * s, 1 - k); } }
    for (let j = 0; j < 6; j++) { const k = (u * 4 + j / 6) % 1, an = R(sd, j, Math.floor(u * 20)) * TAU, L = 40 * s; boltDraw(g, jag(o.x, o.y, o.x + Co(an) * L, o.y + S(an) * L * .7, 3, 18 * s, j + Math.floor(u * 30)), col, .7 * s, bell(u) * .8 * (1 - k)); } }); };
// ===== 竜巻：何百もの風の粒がらせんを描き、細い風の線と破片が巻き上がる =====
E.tornado = (g, u, o) => { const s = o.s, H = (o.h || 280) * s * ease(seg(u, 0, .3)), a = 1 - seg(u, .82, 1), col = o.col || '#e8f0f8', sd = o.seed || 1, tt = u * 5;
  g.save(); for (let i = 0; i < 14; i++) { const k = R(sd, i, 9); fog(g, o.x + (R(sd, i, 8) - .5) * 160 * s, o.y - 10 * s, (30 + k * 30) * s, o.dust || '#b8a888', .35 * a); } g.restore();
  add(g, () => { for (let i = 0; i < 170; i++) { const k = (R(sd, i) + u * (.8 + R(sd, i, 1) * .6)) % 1, ang = tt * (8 + R(sd, i, 2) * 4) + i * .7, r = (12 + k * k * 120) * s * (.85 + R(sd, i, 3) * .3), sw = S(tt * 3 + k * 5) * 16 * s * k, x = o.x + sw + Co(ang) * r, y = o.y - k * H + S(ang) * r * .22, front = S(ang) > 0; const dx = -S(ang) * r * .25, dy = Co(ang) * r * .05; streak(g, x, y, dx, dy, col, (front ? 1.6 : 1) * s, (front ? .55 : .25) * a); }
    for (let j = 0; j < 7; j++) { g.globalAlpha = .35 * a; g.strokeStyle = '#ffffff'; g.lineWidth = .9 * s; g.beginPath(); for (let i = 0; i <= 40; i++) { const k = i / 40, ang = tt * 7 + k * 9 + j, r = (12 + k * k * 120) * s; const x = o.x + S(tt * 3 + k * 5) * 16 * s * k + Co(ang) * r, y = o.y - k * H + S(ang) * r * .22; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); } });
  for (let i = 0; i < 24; i++) { const k = (R(sd, i, 5) + u * 1.3) % 1, ang = tt * 9 + i, r = (14 + k * k * 120) * s, x = o.x + Co(ang) * r, y = o.y - k * H + S(ang) * r * .22; g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(ang * 2); if (o.leaf) { g.fillStyle = o.leaf; g.beginPath(); g.ellipse(0, 0, 6 * s, 2.5 * s, 0, 0, TAU); g.fill(); } else { g.fillStyle = i % 3 ? '#5a4a3a' : '#8a7a68'; g.fillRect(-2.5 * s, -2 * s, 5 * s, 4 * s); } g.restore(); } };
// ===== 隕石：光るひびの入った岩＋長い炎の尾と火の粉＋着弾の大爆発 =====
E.meteors = (g, u, o) => { const s = o.s, n = o.n || 5, P = palOf(o), rock = o.rock || '#3a2a20', sd = o.seed || 1;
  for (let i = 0; i < n; i++) { const t0 = i / n * .55, k = seg(u, t0, t0 + .2), tx = o.x + (R(sd, i) - .5) * 220 * s, ty = o.y + (R(sd, i, 1) - .5) * 60 * s, sx = tx + 300 * s, sy = ty - 460 * s, r = (16 + R(sd, i, 2) * 10) * s;
    if (k > 0 && k < 1) { const e = easeIn(k), x = lerp(sx, tx, e), y = lerp(sy, ty, e);
      add(g, () => { for (let j = 0; j < 40; j++) { const kk = Math.max(0, e - j * .012), px = lerp(sx, tx, kk) + (R(sd, j, i) - .5) * r * .8, py = lerp(sy, ty, kk) + (R(sd, j, i + 5) - .5) * r * .8; dot(g, px, py, r * (1.5 - j * .03), temp(P, j / 40), .35 * (1 - j / 40)); }
        for (let j = 0; j < 14; j++) { const ph = (u * 6 + R(sd, j, i + 9)) % 1, px = x - (sx - tx) * .12 * ph + (R(sd, j, i) - .5) * 40 * s * ph, py = y - (sy - ty) * .12 * ph + 30 * s * ph * ph; dot(g, px, py, 2.5 * s, P[1], 1 - ph); } dot(g, x, y, r * 2.4, P[1], .7); });
      g.save(); g.translate(x, y); g.rotate(u * 8 + i); g.fillStyle = rock; g.beginPath(); for (let j = 0; j < 10; j++) { const a2 = j / 10 * TAU, rr = r * (.8 + R(sd, j, i + 3) * .3); j ? g.lineTo(Co(a2) * rr, S(a2) * rr) : g.moveTo(Co(a2) * rr, S(a2) * rr); } g.closePath(); g.fill(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = P[1]; g.lineWidth = 1.4 * s; for (let j = 0; j < 4; j++) { const a2 = R(sd, j, i) * TAU; g.beginPath(); g.moveTo(0, 0); g.lineTo(Co(a2) * r * .5, S(a2) * r * .5); g.lineTo(Co(a2 + .5) * r * .85, S(a2 + .5) * r * .85); g.stroke(); } g.restore(); }
    else if (k >= 1) { const v = seg(u, t0 + .2, t0 + .62); if (v < 1) E.explosion(g, v, { x: tx, y: ty, s: s * .6, pal: P, seed: i * 17 + 3 }); } } };
// ===== 斬撃：細く鋭い光の弧＋重なる残光＋弧から散る火花 =====
E.crescent = (g, u, o) => { const s = o.s, col = o.col || '#ff5a2a', Rr = (o.r || 170) * s, a0 = o.a0 == null ? -2.4 : o.a0, sweep = o.sweep || 2.6, k = ease(seg(u, 0, .25)), fade = 1 - seg(u, .4, .85), sd = o.seed || 1, sy = o.sy || .7, rot = o.rot || 0, Wd = (o.w || 34) * s;
  if (k <= 0 || fade <= 0) return; const a1 = a0 + sweep * k;
  add(g, () => { g.save(); g.translate(o.x, o.y); g.rotate(rot); g.scale(1, sy);
    for (let j = 0; j < 7; j++) { const off = (j - 3) * Wd * .09, w = j === 3 ? 4 : 1.2; g.globalAlpha = fade * (j === 3 ? 1 : .45); g.strokeStyle = j === 3 ? '#ffffff' : col; g.lineWidth = w * s; g.beginPath(); g.arc(0, 0, Rr + off, a0 + sweep * .05 * Math.abs(j - 3), a1); g.stroke(); }
    const N = 30; for (let i = 0; i < N; i++) { const t = i / N, an = a0 + (a1 - a0) * t, w = S(PI * t); g.globalAlpha = fade * .35 * w; g.drawImage(spr(col), Co(an) * Rr - Wd * w, S(an) * Rr - Wd * w, Wd * 2 * w, Wd * 2 * w); }
    g.restore();
    for (let i = 0; i < 50; i++) { const t = R(sd, i), an = a0 + sweep * k * t, bx = o.x + (Co(an + rot) * Rr), by = o.y + S(an + rot) * Rr * sy, tg = an + PI / 2 * Math.sign(sweep), v = (80 + R(sd, i, 1) * 260) * s, ph = cl((u - .05) * 2.2 - t * .3), p = fly(bx, by, Co(tg) * v + Co(an) * v * .4, S(tg) * v + S(an) * v * .4, ph * .5, 2, 600 * s); if (ph <= 0) continue; dot(g, p[0], p[1], 2 * s, i % 3 ? col : '#ffffff', (1 - ph) * fade); streak(g, p[0], p[1], Co(tg) * 8 * s, S(tg) * 8 * s, col, 1 * s, (1 - ph) * fade); } }); };
// ===== 爪：細く鋭い3本の傷＋芯の光＋飛び散る火花 =====
E.claws = (g, u, o) => { const s = o.s, n = o.n || 2, col = o.col || '#ff3a3a', sd = o.seed || 1;
  add(g, () => { for (let c = 0; c < n; c++) { const t0 = c * (.5 / n), k = seg(u, t0, t0 + .1), fade = 1 - seg(u, t0 + .25, t0 + .55); if (k <= 0 || fade <= 0) continue; const a = (o.ang || .9) * (c % 2 ? -1 : 1) + (R(sd, c) - .5) * .4, L = (o.L || 300) * s, e = ease(k), dx = Co(a), dy = S(a), nx = -dy, ny = dx;
    for (let j = 0; j < 3; j++) { const off = (j - 1) * 30 * s, x0 = o.x - dx * L / 2 + nx * off, y0 = o.y - dy * L / 2 + ny * off, x1 = x0 + dx * L * e, y1 = y0 + dy * L * e;
      for (let p = 0; p < 3; p++) { g.globalAlpha = fade * [.18, .5, 1][p]; g.strokeStyle = p === 2 ? '#ffffff' : col; g.lineWidth = [14, 5, 1.6][p] * s; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0 + dx * L * e * .08, y0 + dy * L * e * .08); g.lineTo(x1, y1); g.stroke(); }
      for (let i = 0; i < 12; i++) { const t = R(sd, i, c * 3 + j) * e, bx = x0 + dx * L * t, by = y0 + dy * L * t, v = (60 + R(sd, i, j + 7) * 200) * s, sg = R(sd, i, 4) > .5 ? 1 : -1, ph = cl((u - t0) * 3), pp = fly(bx, by, nx * v * sg + dx * v * .3, ny * v * sg + dy * v * .3, ph * .4, 2, 500 * s); dot(g, pp[0], pp[1], 1.8 * s, i % 2 ? col : '#ffffff', (1 - ph) * fade); } } } }); };
// ===== ビーム：何層もの光の帯＋まわりを回るエネルギーの粒＋着弾の火花 =====
E.beam = (g, u, o) => { const s = o.s, P = palOf(o, 'blue'), x0 = o.x0, y0 = o.y0, ang = Math.atan2(o.y - y0, o.x - x0), D = Math.hypot(o.x - x0, o.y - y0), k = ease(seg(u, 0, .12)), Wd = (o.w || 46) * s * (1 - seg(u, .75, 1)) * (.92 + .08 * S(u * 80)), sd = o.seed || 1;
  if (Wd <= 0) return; const L = D * k;
  add(g, () => { dot(g, x0, y0, Wd * 2.2, P[1], .8); dot(g, x0, y0, Wd * 1.1, '#ffffff', .9);
    g.save(); g.translate(x0, y0); g.rotate(ang);
    for (const [w, c, al] of [[2.2, P[3], .35], [1.4, P[2], .55], [.8, P[1], .8], [.32, '#ffffff', 1]]) { const gr = g.createLinearGradient(0, -Wd * w, 0, Wd * w); gr.addColorStop(0, rgba(c, 0)); gr.addColorStop(.5, rgba(c, al)); gr.addColorStop(1, rgba(c, 0)); g.fillStyle = gr; g.globalAlpha = 1; g.fillRect(0, -Wd * w, L, Wd * w * 2); }
    for (let i = 0; i < 70; i++) { const ph = (u * (2 + R(sd, i)) + R(sd, i, 1)) % 1, x = ph * L, sp = u * 30 + i, r = Wd * (1 + R(sd, i, 2) * .6); dot(g, x, Co(sp) * r * .9, (2 + R(sd, i, 3) * 3) * s, S(sp) > 0 ? '#ffffff' : P[1], .8); }
    for (let i = 0; i < 6; i++) { const x = ((u * 4 + i / 6) % 1) * L; g.globalAlpha = .6; g.strokeStyle = P[0]; g.lineWidth = 1.2 * s; g.beginPath(); g.ellipse(x, 0, 5 * s, Wd * 1.25, 0, 0, TAU); g.stroke(); }
    g.restore();
    if (k >= 1) { dot(g, o.x, o.y, Wd * 3, P[1], .8); dot(g, o.x, o.y, Wd * 1.3, '#ffffff', 1); for (let i = 0; i < 40; i++) { const an = ang + PI + (R(sd, i, 5) - .5) * 2.6, v = (200 + R(sd, i, 6) * 400) * s, ph = (u * 3 + R(sd, i, 7)) % 1, p = fly(o.x, o.y, Co(an) * v, S(an) * v, ph * .35, 2, 600 * s); streak(g, p[0], p[1], Co(an) * 12 * s, S(an) * 12 * s, i % 2 ? P[1] : '#ffffff', 1.4 * s, 1 - ph); } } }); };
// ===== 氷：光を反射する結晶が生え、粉々のきらめく破片と冷気になる =====
E.ice = (g, u, o) => { const s = o.s, n = o.n || 12, grow = ease(seg(u, 0, .42)), br = seg(u, .62, 1), P = palOf(o, 'ice'), sd = o.seed || 1;
  for (let i = 0; i < 10; i++) fog(g, o.x + (R(sd, i, 30) - .5) * 200 * s, o.y + 40 * s - R(sd, i, 31) * 80 * s, (40 + R(sd, i, 32) * 30) * s, '#d8f4ff', .25 * bell(u));
  if (br <= 0) { for (let i = 0; i < n; i++) { const a = (R(sd, i) - .5) * 2.4, L = (60 + R(sd, i, 1) * 100) * s * grow, w = (9 + R(sd, i, 2) * 10) * s, x = o.x + (R(sd, i, 3) - .5) * 80 * s, y = o.y + 60 * s;
      g.save(); g.translate(x, y); g.rotate(a); const gr = g.createLinearGradient(-w, 0, w, 0); gr.addColorStop(0, rgba(P[2], .85)); gr.addColorStop(.45, rgba(P[0], .95)); gr.addColorStop(.55, rgba(P[1], .9)); gr.addColorStop(1, rgba(P[3], .85)); g.fillStyle = gr; g.beginPath(); g.moveTo(-w, 0); g.lineTo(-w * .8, -L * .8); g.lineTo(0, -L); g.lineTo(w * .8, -L * .8); g.lineTo(w, 0); g.closePath(); g.fill();
      g.globalCompositeOperation = 'lighter'; g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = .9 * s; g.stroke(); g.beginPath(); g.moveTo(0, -L); g.lineTo(0, 0); g.stroke(); const sh = (u * 3 + R(sd, i, 4)) % 1; g.globalAlpha = bell(sh); g.fillStyle = '#fff'; g.fillRect(-w, -L * sh, w * 2, 2 * s); g.restore(); }
    add(g, () => { for (let i = 0; i < 40; i++) { const an = R(sd, i, 6) * TAU + u * 3, r = (60 + R(sd, i, 7) * 90) * s; glint(g, o.x + Co(an) * r, o.y + S(an) * r * .6, (2 + R(sd, i, 8) * 5) * s, '#ffffff', bell((u * 4 + R(sd, i, 9)) % 1) * grow, u * 4); } }); }
  else add(g, () => { dot(g, o.x, o.y, 200 * s * (1 - br * .4), P[1], .6 * (1 - br)); for (let i = 0; i < 90; i++) { const a = R(sd, i, 10) * TAU, v = (120 + R(sd, i, 11) * 420) * s, p = fly(o.x, o.y, Co(a) * v, S(a) * v - 100 * s, br * .8, 2.5, 500 * s), z = (2 + R(sd, i, 12) * 6) * s * (1 - br * .6), rot = br * 14 + i; if (i % 3) { g.save(); g.globalAlpha = 1 - br; g.translate(p[0], p[1]); g.rotate(rot); g.fillStyle = i % 2 ? P[0] : P[1]; g.beginPath(); g.moveTo(0, -z); g.lineTo(z * .5, z * .4); g.lineTo(-z * .5, z * .4); g.fill(); g.restore(); } else glint(g, p[0], p[1], z * 1.6, '#ffffff', 1 - br, rot); } }); };
// ===== しぶき：きらめく水滴と細かいしぶき、広がる波紋 =====
E.splash = (g, u, o) => { const s = o.s, P = palOf(o, 'blue'), sd = o.seed || 1, n = (o.n || 24) * 3;
  for (let i = 0; i < n; i++) { const a = -PI / 2 + (R(sd, i) - .5) * 2.6, v = (160 + R(sd, i, 1) * 360) * s, p = fly(o.x, o.y, Co(a) * v, S(a) * v, u * .9, .6, 900 * s), q = fly(o.x, o.y, Co(a) * v, S(a) * v, Math.max(0, u * .9 - .03), .6, 900 * s), r = (1.5 + R(sd, i, 2) * 4) * s * (1 - u * .5), al = 1 - seg(u, .5, 1);
    streak(g, p[0], p[1], p[0] - q[0], p[1] - q[1], rgba(P[1], .6), r * .9, al); g.globalAlpha = al; g.fillStyle = P[2]; g.beginPath(); g.arc(p[0], p[1], r, 0, TAU); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(p[0] - r * .3, p[1] - r * .3, r * .35, 0, TAU); g.fill(); }
  for (let i = 0; i < 10; i++) fog(g, o.x + (R(sd, i, 5) - .5) * 160 * s, o.y - R(sd, i, 6) * 70 * s * ease(u), (30 + 30 * u) * s, '#e8f8ff', .35 * (1 - u));
  for (let j = 0; j < 3; j++) { const k = seg(u, j * .15, .7 + j * .15); g.globalAlpha = .7 * (1 - k); g.strokeStyle = '#ffffff'; g.lineWidth = 1.5 * s; g.beginPath(); g.ellipse(o.x, o.y + 10 * s, 180 * s * k, 40 * s * k, 0, 0, TAU); g.stroke(); } g.globalAlpha = 1; };
// ===== 煙玉：やわらかく渦巻く煙と、中の小さな光 =====
E.smokebomb = (g, u, o) => { const s = o.s, k = ease(seg(u, 0, .3)), sh = 1 - easeIn(seg(u, .55, 1)), col = o.col || '#c8b898', sd = o.seed || 3;
  if (u < .1) add(g, () => dot(g, o.x, o.y, 120 * s, '#ffffff', 1 - u / .1));
  for (let i = 0; i < 34; i++) { const an = R(sd, i) * TAU + u * (R(sd, i, 1) - .5) * 4, d = 130 * s * k * Math.sqrt(R(sd, i, 2)); fog(g, o.x + Co(an) * d, o.y + S(an) * d * .6 - u * 30 * s, (36 + R(sd, i, 3) * 30) * s * (.6 + k * .6), i % 4 ? col : mix(col, '#000000', .35), .5 * sh); } };
// ===== ブレス：数百の粒が円すい状に流れ出し、火花と（雷なら）放電が走る =====
E.breath = (g, u, o) => { const s = o.s, P = palOf(o), ang = Math.atan2(o.y - o.y0, o.x - o.x0), D = Math.hypot(o.x - o.x0, o.y - o.y0) * 1.1, a = 1 - seg(u, .8, 1), on = seg(u, 0, .15), sd = o.seed || 1;
  add(g, () => { for (let i = 0; i < 160; i++) { const k = (R(sd, i) + u * (2 + R(sd, i, 1))) % 1; if (k > on * 1.2) continue; const sp = (R(sd, i, 2) - .5) * .55 * (.2 + k), d = D * k, x = o.x0 + Co(ang + sp) * d, y = o.y0 + S(ang + sp) * d; dot(g, x, y, (5 + k * 24) * s, temp(P, k), .5 * a * (1 - k * .6)); }
    for (let i = 0; i < 30; i++) { const k = (R(sd, i, 4) + u * 3) % 1, sp = (R(sd, i, 5) - .5) * .8, d = D * k * 1.1, x = o.x0 + Co(ang + sp) * d, y = o.y0 + S(ang + sp) * d; streak(g, x, y, Co(ang + sp) * 18 * s, S(ang + sp) * 18 * s, '#ffffff', 1.2 * s, a * (1 - k)); }
    if (o.bolt) for (let i = 0; i < 3; i++) boltDraw(g, jag(o.x0, o.y0, o.x + (R(sd, i, Math.floor(u * 20)) - .5) * 80 * s, o.y + (R(sd, i, 9) - .5) * 60 * s, 5, 60 * s, i * 9 + Math.floor(u * 25)), o.col || P[1], 1.2 * s, a);
    dot(g, o.x, o.y, 110 * s * on, P[1], .5 * a); }); };
// ===== 光のはじけ：細く長い光線＋レンズの輪＋小さな星 =====
E.starburst = (g, u, o) => { const s = o.s, col = o.col || '#ffe14a', k = ease(seg(u, 0, .2)), a = 1 - seg(u, .45, 1), sd = o.seed || 1;
  if (a <= 0) return; add(g, () => { dot(g, o.x, o.y, 90 * s * k, col, a); dot(g, o.x, o.y, 40 * s * k, '#ffffff', a);
    g.save(); g.translate(o.x, o.y); g.rotate(u * .8); for (let i = 0; i < 28; i++) { const an = R(sd, i) * TAU, L = (90 + R(sd, i, 1) * 220) * s * k, w = (.6 + R(sd, i, 2) * 2.2) * s; const gr = g.createLinearGradient(0, 0, Co(an) * L, S(an) * L); gr.addColorStop(0, rgba('#ffffff', a)); gr.addColorStop(.3, rgba(col, a * .8)); gr.addColorStop(1, rgba(col, 0)); g.strokeStyle = gr; g.lineWidth = w; g.globalAlpha = 1; g.beginPath(); g.moveTo(0, 0); g.lineTo(Co(an) * L, S(an) * L); g.stroke(); } g.restore();
    for (let j = 1; j <= 3; j++) { g.globalAlpha = a * .4; g.strokeStyle = col; g.lineWidth = 1 * s; g.beginPath(); g.arc(o.x, o.y, 40 * j * s * k, 0, TAU); g.stroke(); }
    for (let i = 0; i < 26; i++) { const an = R(sd, i, 3) * TAU, r = (40 + R(sd, i, 4) * 200) * s * ease(seg(u, .05, .8)); glint(g, o.x + Co(an) * r, o.y + S(an) * r, (3 + R(sd, i, 5) * 7) * s, i % 2 ? col : '#ffffff', a, u * 3 + i); } }); };
// ===== 当たった瞬間：白い閃光と、細い光の放射線 =====
E.impact = (g, u, o) => { const s = o.s, Rr = (o.r || 200) * s, a = 1 - seg(u, 0, .55), sd = o.seed || 1; if (a <= 0) return;
  add(g, () => { dot(g, o.x, o.y, Rr * 1.4, '#ffffff', a * .9); for (let i = 0; i < 40; i++) { const an = R(sd, i, Math.floor(u * 6)) * TAU, L = Rr * (1 + R(sd, i, 1) * 1.2); g.globalAlpha = a; g.strokeStyle = '#ffffff'; g.lineWidth = (.5 + R(sd, i, 2) * 2) * s; g.beginPath(); g.moveTo(o.x + Co(an) * Rr * .2, o.y + S(an) * Rr * .2); g.lineTo(o.x + Co(an) * L, o.y + S(an) * L); g.stroke(); } }); };
// ===== 集中線：画面の外から、細く淡い線 =====
E.speed = (g, u, o) => { const s = o.s, W = o.W, H = o.H, Rr = Math.hypot(W, H), a = bell(u) * (o.a || .5) * .6, fl = Math.floor(u * 30), sd = o.seed || 1;
  g.save(); g.globalAlpha = a; g.strokeStyle = '#ffffff'; for (let i = 0; i < 60; i++) { const an = R(sd, i, fl) * TAU, r0 = Rr * (.25 + R(sd, i, fl + 1) * .2); g.lineWidth = (.5 + R(sd, i, 2) * 1.5) * s; g.beginPath(); g.moveTo(o.x + Co(an) * r0, o.y + S(an) * r0); g.lineTo(o.x + Co(an) * Rr, o.y + S(an) * Rr); g.stroke(); } g.restore(); };
// ===== 渦潮：何本もの細い水の流れが渦を巻き、泡がきらめく =====
E.whirlpool = (g, u, o) => { const s = o.s, Rr = (o.r || 150) * s * ease(seg(u, 0, .3)), a = 1 - seg(u, .85, 1), P = palOf(o, 'blue'), sd = o.seed || 1;
  g.save(); g.globalAlpha = a; g.translate(o.x, o.y); g.scale(1, .42); const gr = g.createRadialGradient(0, 0, 0, 0, 0, Rr); gr.addColorStop(0, 'rgba(0,10,40,.9)'); gr.addColorStop(.6, rgba(P[3], .6)); gr.addColorStop(1, rgba(P[2], 0)); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, Rr, 0, TAU); g.fill();
  g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 16; i++) { g.strokeStyle = i % 3 ? rgba(P[1], .5) : 'rgba(255,255,255,.7)'; g.lineWidth = (.8 + R(sd, i) * 1.6) * s; g.beginPath(); for (let j = 0; j <= 30; j++) { const k = j / 30, an = i / 16 * TAU + k * 4.5 - u * 12, r = Rr * (1 - k * .93); j ? g.lineTo(Co(an) * r, S(an) * r) : g.moveTo(Co(an) * r, S(an) * r); } g.stroke(); } g.restore();
  add(g, () => { for (let i = 0; i < 40; i++) { const an = R(sd, i, 3) * TAU - u * 8 * (1 + R(sd, i, 4)), r = Rr * (.4 + R(sd, i, 5) * .7); glint(g, o.x + Co(an) * r, o.y + S(an) * r * .42, (2 + R(sd, i, 6) * 3) * s, '#ffffff', a * bell((u * 3 + R(sd, i, 7)) % 1), 0); } }); };
// ===== 聖なる光：光の柱と十字、舞い落ちる羽、光の輪 =====
E.holy = (g, u, o) => { const s = o.s, col = o.col || '#ffe9a0', k = ease(seg(u, 0, .25)), a = 1 - seg(u, .85, 1), sd = o.seed || 1;
  add(g, () => { for (const [w, c, al] of [[60, col, .25], [30, col, .5], [10, '#ffffff', .9]]) { const ww = w * s * k, gr = g.createLinearGradient(o.x - ww, 0, o.x + ww, 0); gr.addColorStop(0, rgba(c, 0)); gr.addColorStop(.5, rgba(c, al * a)); gr.addColorStop(1, rgba(c, 0)); g.fillStyle = gr; g.globalAlpha = 1; g.fillRect(o.x - ww, -40, ww * 2, o.y + 100 * s); }
    const cy = o.y - 70 * s; for (const [h, c, al] of [[26, col, .4], [8, '#ffffff', .9]]) { const hh = h * s * k, gr = g.createLinearGradient(0, cy - hh, 0, cy + hh); gr.addColorStop(0, rgba(c, 0)); gr.addColorStop(.5, rgba(c, al * a)); gr.addColorStop(1, rgba(c, 0)); g.fillStyle = gr; g.fillRect(o.x - 190 * s * k, cy - hh, 380 * s * k, hh * 2); }
    dot(g, o.x, cy, 80 * s * k, col, a); g.globalAlpha = a * .8; g.strokeStyle = col; g.lineWidth = 1.5 * s; g.beginPath(); g.ellipse(o.x, o.y - 170 * s, 40 * s * k, 10 * s * k, 0, 0, TAU); g.stroke();
    for (let i = 0; i < 40; i++) { const ph = (u * 1.2 + R(sd, i)) % 1; glint(g, o.x + (R(sd, i, 1) - .5) * 320 * s, o.y - 280 * s + ph * 380 * s, (2 + R(sd, i, 2) * 5) * s, i % 2 ? col : '#ffffff', a * bell(ph), ph * 4); } });
  for (let i = 0; i < 18; i++) { const ph = (u * .8 + R(sd, i, 5)) % 1, x = o.x + (R(sd, i, 6) - .5) * 300 * s + S(ph * 8 + i) * 20 * s, y = o.y - 260 * s + ph * 340 * s; g.save(); g.globalAlpha = a * bell(ph) * .9; g.translate(x, y); g.rotate(S(ph * 6 + i) * .8); g.fillStyle = '#fffbf0'; g.beginPath(); g.moveTo(-9 * s, 0); g.quadraticCurveTo(0, -4 * s, 9 * s, 0); g.quadraticCurveTo(0, 2.5 * s, -9 * s, 0); g.fill(); g.restore(); } };
// ===== ブラックホール：吸いこまれる粒と光の降着円盤 =====
E.blackhole = (g, u, o) => { const s = o.s, Rr = (o.r || 80) * s * ease(seg(u, 0, .3)) * (1 - easeIn(seg(u, .85, 1))), col = o.col || '#b67bff', sd = o.seed || 1;
  add(g, () => { dot(g, o.x, o.y, Rr * 3.5, col, .45); for (let i = 0; i < 160; i++) { const k = (R(sd, i) + u * (1 + R(sd, i, 1))) % 1, r = Rr * (1.1 + 3 * (1 - k)), an = R(sd, i, 2) * TAU + k * 7; const x = o.x + Co(an) * r, y = o.y + S(an) * r * .38; streak(g, x, y, -S(an) * 6 * s, Co(an) * 2 * s, i % 3 ? col : '#ffffff', 1.2 * s, k * .9); }
    g.save(); g.translate(o.x, o.y); g.scale(1, .32); for (let j = 0; j < 5; j++) { g.globalAlpha = .5; g.strokeStyle = j % 2 ? col : '#fff0d8'; g.lineWidth = (1 + j) * s; g.beginPath(); g.arc(0, 0, Rr * (1.2 + j * .18), u * 12 + j, u * 12 + j + 4.6); g.stroke(); } g.restore(); });
  g.fillStyle = '#000'; g.beginPath(); g.arc(o.x, o.y, Rr * .95, 0, TAU); g.fill(); add(g, () => { g.globalAlpha = .9; g.strokeStyle = '#ffffff'; g.lineWidth = 1.2 * s; g.beginPath(); g.arc(o.x, o.y, Rr, 0, TAU); g.stroke(); if (u > .85) dot(g, o.x, o.y, 320 * s * seg(u, .85, 1), '#ffffff', 1 - seg(u, .9, 1)); }); };
// ===== 剣の雨：光る剣が降り注ぎ、刺さると光の柱と火花 =====
const _swords = E.swords;
E.swords = (g, u, o) => { _swords(g, u, o); const s = o.s, n = o.n || 9, col = o.col || '#ffd23f', sd = o.seed || 1;
  add(g, () => { for (let i = 0; i < n; i++) { const t0 = hs(o.seed * 13.7 + i) * .45, k = seg(u, t0 + .18, t0 + .5); if (k <= 0 || k >= 1) continue; const x = o.x + (i / (n - 1) - .5) * (o.w || 300) * s + (hs(i + 3) - .5) * 30 * s, gy = o.y + (hs(i + 6) - .5) * 30 * s; dot(g, x, gy - 40 * s, 60 * s * (1 - k), col, 1 - k); for (let j = 0; j < 10; j++) { const an = -PI * R(sd, j, i), v = (100 + R(sd, j, i + 3) * 200) * s, p = fly(x, gy, Co(an) * v, S(an) * v, k * .5, 2, 600 * s); dot(g, p[0], p[1], 2 * s, '#ffffff', 1 - k); } } }); };

// ---- バトル画面の小さな演出（プチがはじける・技プチが爆ぜる）で使う道具 ----
window.VFX_FINE = { PAL, spr, soft, dot, fog, add, streak, glint, fly, jag, boltDraw, R, mix, rgba };
})();
