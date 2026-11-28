// 木属性の追加キャラ（★5×4・★6×1）：振り付け・必殺技シネマ・バトル画面の専用エフェクト
(function () {
const V = window.VFX, F = window.VFX_FINE, U = window.SIG_UTIL || {}; if (!V || !F) return;
const E = V.E, { seg, ease, easeIn, bell } = V.util, { dot, fog, add, streak, glint, fly, jag, boltDraw, R, mix, rgba } = F;
const S = Math.sin, Co = Math.cos, PI = Math.PI, TAU = PI * 2, cl = u => Math.max(0, Math.min(1, u)), lerp = (a, b, u) => a + (b - a) * u;
const out = k => 1 - Math.pow(1 - k, 4), back = k => { const c = 1.9; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); };
const G1 = '#6aff5a', G2 = '#2aa83a', G3 = '#d8ff8a', GOLD = '#ffd23f';
const SIG = {};
function ring(g, x, y, r, w, col, a, sy, rot) { if (a <= 0 || r <= 0) return; g.globalAlpha = Math.min(1, a); g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.ellipse(x, y, r, r * (sy || 1), rot || 0, 0, TAU); g.stroke(); }
function dim(g, o, a, col) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.fillStyle = col || '#020a04'; g.fillRect(0, 0, o.W, o.H); g.restore(); }
function bez(p0, p1, p2, t) { const a = 1 - t; return [a * a * p0[0] + 2 * a * t * p1[0] + t * t * p2[0], a * a * p0[1] + 2 * a * t * p1[1] + t * t * p2[1]]; }
function leaf(g, x, y, L, rot, c1, c2, a) { if (a <= 0 || L <= 0) return; g.save(); g.globalAlpha = Math.min(1, a); g.translate(x, y); g.rotate(rot); const gr = g.createLinearGradient(-L, 0, L, 0); gr.addColorStop(0, c1); gr.addColorStop(1, c2); g.fillStyle = gr; g.beginPath(); g.moveTo(-L, 0); g.quadraticCurveTo(0, -L * .55, L, 0); g.quadraticCurveTo(0, L * .55, -L, 0); g.fill(); g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = Math.max(.5, L * .06); g.beginPath(); g.moveTo(-L * .9, 0); g.lineTo(L * .9, 0); for (let i = -2; i <= 2; i++) { g.moveTo(i * L * .3, 0); g.lineTo(i * L * .3 + L * .18, -L * .22); g.moveTo(i * L * .3, 0); g.lineTo(i * L * .3 + L * .18, L * .22); } g.stroke(); g.restore(); }
function petal(g, x, y, r, rot, col, a) { if (a <= 0) return; g.save(); g.globalAlpha = Math.min(1, a); g.translate(x, y); g.rotate(rot); g.fillStyle = col; g.beginPath(); g.moveTo(0, -r); g.quadraticCurveTo(r * .8, -r * .2, 0, r); g.quadraticCurveTo(-r * .8, -r * .2, 0, -r); g.fill(); g.restore(); }
function flower(g, x, y, r, rot, c1, c2, a) { if (a <= 0 || r <= 0) return; g.save(); g.globalAlpha = Math.min(1, a); g.translate(x, y); g.rotate(rot); g.fillStyle = c1; for (let p = 0; p < 5; p++) { g.rotate(TAU / 5); g.beginPath(); g.ellipse(0, -r * .6, r * .38, r * .62, 0, 0, TAU); g.fill(); } g.fillStyle = c2; g.beginPath(); g.arc(0, 0, r * .3, 0, TAU); g.fill(); g.restore(); }
// 枝分かれする光（木の形）
function branchTree(g, x, y, ang, L, depth, w, col, k, sd, a) { if (depth < 0 || k <= 0 || a <= 0) return; const ln = L * Math.min(1, k * (depth + 1) / 3), ex = x + Co(ang) * ln, ey = y + S(ang) * ln; g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); g.lineTo(ex, ey); g.stroke(); if (ln >= L * .98) { const n = 2 + (sd % 2); for (let i = 0; i < n; i++) branchTree(g, ex, ey, ang + (i / (n - 1) - .5) * 1.1 + (R(sd, i, depth) - .5) * .4, L * (.62 + R(sd, i, depth + 3) * .15), depth - 1, w * .65, col, cl(k * 1.3 - .25), sd * 3 + i + 1, a); } else dot(g, ex, ey, w * 2.4, '#ffffff', a); }
// 樹皮つきの太い根
function root(g, pts, w, k, a, glow) { if (k <= 0 || a <= 0) return; const n = Math.max(2, Math.floor(pts.length * k)); g.save(); g.globalAlpha = a; g.lineCap = 'round'; g.lineJoin = 'round'; for (const [ww, c] of [[w, '#3a2410'], [w * .7, '#6a4a24'], [w * .25, '#9a7a4a']]) { g.strokeStyle = c; g.lineWidth = ww; g.beginPath(); for (let i = 0; i < n; i++) { const p = pts[i]; i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); } g.stroke(); } if (glow) { g.globalCompositeOperation = 'lighter'; g.strokeStyle = glow; g.lineWidth = w * .12; g.shadowColor = glow; g.shadowBlur = w; g.beginPath(); for (let i = 0; i < n; i++) { const p = pts[i]; i ? g.lineTo(p[0] + w * .1, p[1]) : g.moveTo(p[0] + w * .1, p[1]); } g.stroke(); } g.restore(); }
function runeCircle(g, x, y, r, rot, col, s, sy, a) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(1, sy); g.rotate(rot); g.strokeStyle = col; g.lineWidth = 1.6 * s; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.stroke(); g.lineWidth = .9 * s; g.beginPath(); g.arc(0, 0, r * .84, 0, TAU); g.stroke(); g.beginPath(); g.arc(0, 0, r * .5, 0, TAU); g.stroke();
  for (let i = 0; i < 8; i++) { const an = i / 8 * TAU; g.beginPath(); g.moveTo(Co(an) * r * .5, S(an) * r * .5); g.quadraticCurveTo(Co(an + .4) * r * .9, S(an + .4) * r * .9, Co(an + .8) * r * .5, S(an + .8) * r * .5); g.stroke(); }
  g.font = `${Math.round(10 * s)}px serif`; g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; const RU = 'ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ'; for (let i = 0; i < 24; i++) { const an = i / 24 * TAU; g.save(); g.translate(Co(an) * r * .92, S(an) * r * .92); g.rotate(an + PI / 2); g.fillText(RU[i], 0, 0); g.restore(); } g.restore(); }
function claw(g, x, y, ang, L, k, col, s, a) { if (k <= 0 || a <= 0) return; for (let j = -1; j <= 1; j++) { const ox = Co(ang + PI / 2) * j * 16 * s, oy = S(ang + PI / 2) * j * 16 * s, sx = x - Co(ang) * L / 2 + ox, sy = y - S(ang) * L / 2 + oy, e = ease(k), ex = sx + Co(ang) * L * e, ey = sy + S(ang) * L * e; for (const [w, c, al] of [[9, col, .3], [3.5, col, .9], [1.2, '#ffffff', 1]]) { g.globalAlpha = a * al; g.strokeStyle = c; g.lineWidth = w * s * (1 - Math.abs(j) * .2); g.lineCap = 'round'; g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo((sx + ex) / 2 + Co(ang + PI / 2) * 10 * s, (sy + ey) / 2 + S(ang + PI / 2) * 10 * s, ex, ey); g.stroke(); } } }

// ===== 47 シルヴァン「翠嵐穿神矢」：弓に翠の光が集まり風の輪が重なる→木の葉の螺旋をまとった神矢が放たれ敵を貫く→光の枝が樹のように広がって葉が炸裂 =====
SIG[47] = (g, u, o) => { const s = o.s, x = o.x, y = o.y, sd = 47, A = 1 - seg(u, .92, 1), bx = o.x0 - 30 * s, by = o.y0 - 60 * s, ch = seg(u, 0, .35), fl = seg(u, .35, .5), hit = seg(u, .48, 1);
  dim(g, o, .3 * bell(u));
  const an = Math.atan2(y - by, x - bx);
  add(g, () => { // 引き絞り
    if (ch > 0 && fl < 1) { for (let j = 0; j < 4; j++) { const rr = (30 + j * 22) * s * ease(ch), px = bx + Co(an) * (20 + j * 26) * s, py = by + S(an) * (20 + j * 26) * s; g.save(); g.translate(px, py); g.rotate(an); ring(g, 0, 0, rr * .35, 2 * s, j % 2 ? G3 : G1, ch * (1 - fl), 1, 0); g.restore(); }
      for (let i = 0; i < 60; i++) { const k = (R(sd, i) + u * 3) % 1, a2 = R(sd, i, 1) * TAU, r = (1 - k) * 120 * s; dot(g, bx + Co(a2) * r, by + S(a2) * r, 2.5 * s, i % 3 ? G1 : '#ffffff', k * ch); }
      dot(g, bx, by, 40 * s * ch, G1, .7); dot(g, bx, by, 14 * s * ch, '#ffffff', 1); for (let i = 0; i < 10; i++) { const ph = (u * 6 + i / 10) % 1; leaf(g, bx + Co(i / 10 * TAU + u * 9) * 50 * s * (1 - ph), by + S(i / 10 * TAU + u * 9) * 50 * s * (1 - ph), 7 * s, u * 10 + i, G3, G2, ch * (1 - fl)); } }
    // 神矢の飛翔
    if (fl > 0 && hit < .3) { const k = easeIn(fl), hx = lerp(bx, x + Co(an) * 60 * s, k), hy = lerp(by, y + S(an) * 60 * s, k), L = 200 * s;
      g.save(); g.translate(hx, hy); g.rotate(an); for (const [w, c, al] of [[26, G2, .3], [12, G1, .7], [4, '#ffffff', 1]]) { const gr = g.createLinearGradient(-L, 0, 0, 0); gr.addColorStop(0, rgba(c, 0)); gr.addColorStop(1, rgba(c, al)); g.globalAlpha = A; g.fillStyle = gr; g.beginPath(); g.moveTo(-L, -w * s * .3); g.lineTo(0, -w * s * .5); g.lineTo(12 * s, 0); g.lineTo(0, w * s * .5); g.lineTo(-L, w * s * .3); g.closePath(); g.fill(); }
      for (let i = 0; i < 24; i++) { const q = i / 24, a2 = q * 14 - u * 40; leaf(g, -q * L, S(a2) * 18 * s, (8 - q * 4) * s, a2, G3, G2, A * (1 - q)); } g.restore(); dot(g, hx, hy, 36 * s, G1, .8); dot(g, hx, hy, 14 * s, '#ffffff', 1); }
    // 貫通と光の樹
    if (hit > 0) { const f = 1 - hit; dot(g, x, y, 220 * s * out(cl(hit * 2)), G1, .6 * f); dot(g, x, y, 70 * s * f, '#ffffff', f);
      for (let i = 0; i < 7; i++) branchTree(g, x, y, i / 7 * TAU + .3, (60 + R(sd, i, 2) * 30) * s, 3, 4 * s, i % 2 ? G1 : G3, cl(hit * 2.2), sd + i, f * A);
      for (let j = 0; j < 3; j++) { const k = cl(hit * 1.4 - j * .12); ring(g, x, y, 260 * s * out(k), (5 - j) * s * (1 - k), j % 2 ? G3 : G1, 1 - k, .55); }
      // 貫いた先に伸びる光の線
      const pl = 1 - seg(hit, 0, .4); if (pl > 0) { const ex = x + Co(an) * 600 * s, ey = y + S(an) * 600 * s; for (const [w, c] of [[14, G1], [4, '#ffffff']]) { g.globalAlpha = pl; g.strokeStyle = c; g.lineWidth = w * s * pl; g.beginPath(); g.moveTo(x, y); g.lineTo(ex, ey); g.stroke(); } } } });
  if (hit > 0) for (let i = 0; i < 60; i++) { const a2 = R(sd, i, 4) * TAU, v = (200 + R(sd, i, 5) * 380) * s, p = fly(x, y, Co(a2) * v, S(a2) * v - 120 * s, hit * .9, 1.6, 300 * s); leaf(g, p[0], p[1], (6 + R(sd, i, 6) * 6) * s, u * 10 + i, i % 3 ? G3 : '#ffffff', G2, (1 - hit) * A); } };

// ===== 48 エルダーグラン「大地鳴動・グランドルーツ」：巨人が大地を叩く→地面を割って巨大な根が敵へ走り、真下から突き上げて締め上げる→苔と若葉が噴き出し、味方に大地の加護 =====
SIG[48] = (g, u, o) => { const s = o.s, x = o.x, y = o.y, sd = 48, A = 1 - seg(u, .93, 1), gy = y + 70 * s, ax = o.x0, agy = o.y0 + 60 * s, sm = seg(u, 0, .2), run = seg(u, .15, .45), up = seg(u, .42, .6), sq = seg(u, .6, .78), bst = seg(u, .74, .9), aura = seg(u, .8, 1);
  dim(g, o, .28 * bell(u), '#040a02');
  add(g, () => { if (sm > 0 && sm < 1) { ring(g, ax, agy, 160 * s * out(sm), 5 * s * (1 - sm), '#d8c08a', 1 - sm, .25); dot(g, ax, agy, 100 * s * bell(sm), '#b8ff6a', .4); } });
  // 地面を走る根（3本）
  for (let r = 0; r < 3; r++) { const off = (r - 1) * 26 * s, P = []; for (let i = 0; i <= 30; i++) { const q = i / 30; P.push([lerp(ax, x, q) + S(q * 9 + r * 2) * 10 * s, lerp(agy, gy, q) + off * (1 - q) + S(q * 14 + r) * 4 * s]); } root(g, P, (30 - r * 4) * s, ease(run), A * (1 - seg(u, .7, .8)), G1);
    if (run > 0 && run < 1) { const p = P[Math.floor(29 * ease(run))]; for (let j = 0; j < 4; j++) { const q = fly(p[0], p[1], (R(sd, r * 4 + j) - .5) * 160 * s, -150 * s, (u * 8 + j * .2) % .4, 1, 800 * s); dot(g, q[0], q[1], 3 * s, '#8a7452', .8); } } }
  // 真下から突き上げる根
  const N = 7; for (let i = 0; i < N; i++) { const t = i / (N - 1), bx0 = x + (t - .5) * 220 * s, H = (120 + R(sd, i, 2) * 90) * s * back(cl(up * 1.3 - i * .04)), lean = (t - .5) * -1.2, tight = ease(sq), tx = lerp(bx0 + Co(-PI / 2 + lean) * H, x + (t - .5) * 30 * s, tight), ty = lerp(gy - H, y - 30 * s + (t - .5) * 20 * s, tight), P = []; if (up <= 0) continue;
    for (let j = 0; j <= 16; j++) { const q = j / 16, p = bez([bx0, gy], [bx0 + (t - .5) * 40 * s, gy - H * .6], [tx, ty], q); P.push([p[0] + S(q * 8 + i) * 4 * s, p[1]]); } root(g, P, (34 - Math.abs(t - .5) * 18) * s, 1, A * (1 - bst), G1); }
  add(g, () => { if (sq > 0 && bst < 1) { dot(g, x, y, 120 * s * sq, G1, .35); for (let j = 0; j < 3; j++) ring(g, x, y, (100 - j * 20) * s * (1 - sq * .4), 2 * s, j % 2 ? G3 : G1, .7 * (1 - bst), .8); }
    if (bst > 0) { const f = 1 - bst; dot(g, x, y, 260 * s * out(bst), G1, .6 * f); dot(g, x, y, 80 * s * f, '#ffffff', f); for (let j = 0; j < 3; j++) { const k = cl(bst * 1.3 - j * .1); ring(g, x, y, 280 * s * out(k), (5 - j) * s * (1 - k), j % 2 ? G3 : '#d8c08a', 1 - k, .6); } }
    if (aura > 0) { runeCircle(g, ax, agy, 140 * s * ease(cl(aura * 2)), u, G1, s, .3, bell(aura) * A); for (let i = 0; i < 30; i++) { const ph = (aura * 1.4 + R(sd, i, 7)) % 1; leaf(g, ax + (R(sd, i, 8) - .5) * 240 * s, agy - ph * 220 * s, 7 * s, ph * 8 + i, G3, G2, bell(ph) * A); } } });
  if (bst > 0) for (let i = 0; i < 44; i++) { const a2 = -PI / 2 + (R(sd, i, 3) - .5) * 2.6, v = (250 + R(sd, i, 4) * 380) * s, p = fly(x, y, Co(a2) * v, S(a2) * v, bst * .9, 1.4, 900 * s); if (i % 2) leaf(g, p[0], p[1], (6 + R(sd, i, 5) * 6) * s, u * 12 + i, G3, G2, (1 - bst) * A); else { g.save(); g.globalAlpha = (1 - bst) * A; g.fillStyle = i % 4 ? '#6a4a24' : '#9a7a4a'; g.translate(p[0], p[1]); g.rotate(u * 10 + i); g.fillRect(-5 * s, -2.5 * s, 10 * s, 5 * s); g.restore(); } } };

// ===== 49 エルミナス「翠玉の聖樹陣」：敵の足元に翠玉の魔法陣→陣から光の聖樹が伸び、枝先に翠玉の葉が実る→聖樹が輝いて敵を焼き、光の葉と花びらが味方に降って癒す =====
SIG[49] = (g, u, o) => { const s = o.s, x = o.x, y = o.y, sd = 49, A = 1 - seg(u, .93, 1), gy = y + 70 * s, mc = ease(seg(u, 0, .2)), gr0 = seg(u, .15, .55), sh = seg(u, .55, .75), hl = seg(u, .7, 1);
  dim(g, o, .28 * bell(u), '#020a06');
  add(g, () => { runeCircle(g, x, gy, 170 * s * mc, u * 1.2, G1, s, .3, A * (1 - seg(u, .85, .97))); runeCircle(g, x, gy, 110 * s * mc, -u * 1.6, '#8affd0', s * .9, .3, A * .8 * (1 - seg(u, .85, .97)));
    for (let i = 0; i < 30; i++) { const ph = (u * 1.5 + R(sd, i)) % 1, a2 = R(sd, i, 1) * TAU; dot(g, x + Co(a2) * 160 * s * mc * R(sd, i, 2), gy + S(a2) * 46 * s - ph * 140 * s, 3 * s, i % 2 ? G1 : '#8affd0', mc * bell(ph) * A); }
    // 聖樹
    if (gr0 > 0) { const tf = A * (1 - seg(u, .82, .95)), H = 200 * s * ease(gr0); g.globalAlpha = tf; for (const [w, c] of [[36, G2], [16, G1], [5, '#ffffff']]) { g.strokeStyle = c; g.lineWidth = w * s; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, gy); g.quadraticCurveTo(x + S(u * 3) * 8 * s, gy - H * .5, x, gy - H); g.stroke(); }
      for (let i = 0; i < 6; i++) branchTree(g, x, gy - H * (.55 + i * .07), -PI / 2 + (i % 2 ? 1 : -1) * (.6 + i * .08), (50 + i * 7) * s, 2, 7 * s, i % 2 ? G1 : '#8affd0', cl(gr0 * 1.6 - .3 - i * .05), sd + i, tf);
      // 翠玉の葉
      for (let i = 0; i < 22; i++) { const k = seg(u, .35 + i * .008, .5 + i * .008); if (k <= 0) continue; const a2 = -PI / 2 + (R(sd, i, 3) - .5) * 2.4, r = (40 + R(sd, i, 4) * 80) * s, px = x + Co(a2) * r, py = gy - H * .78 + S(a2) * r * .6; g.save(); g.globalAlpha = tf * k; g.translate(px, py); g.rotate(a2); const gg = g.createLinearGradient(-6 * s, 0, 6 * s, 0); gg.addColorStop(0, '#d8ffe8'); gg.addColorStop(1, '#1ad06a'); g.fillStyle = gg; g.beginPath(); g.moveTo(0, -9 * s * back(k)); g.lineTo(5 * s, 0); g.lineTo(0, 9 * s * back(k)); g.lineTo(-5 * s, 0); g.closePath(); g.fill(); g.restore(); glint(g, px, py, 6 * s, '#ffffff', tf * k * (.5 + .5 * S(u * 30 + i)), u * 4); }
      dot(g, x, gy - H * .7, 140 * s * ease(gr0), G1, .25 * tf); }
    // 輝いて焼く
    if (sh > 0) { const f = 1 - sh; dot(g, x, y, 240 * s * out(sh), '#8affd0', .6 * f); dot(g, x, y, 80 * s * f, '#ffffff', f); for (let i = 0; i < 12; i++) { const a2 = i / 12 * TAU + u; streak(g, x + Co(a2) * 40 * s, y + S(a2) * 40 * s, Co(a2) * 160 * s * sh, S(a2) * 160 * s * sh, i % 2 ? G1 : '#ffffff', 2 * s, f); } for (let j = 0; j < 3; j++) { const k = cl(sh * 1.4 - j * .12); ring(g, x, y, 250 * s * out(k), (5 - j) * s * (1 - k), j % 2 ? '#8affd0' : G1, 1 - k, .55); } }
    // 味方への癒し
    if (hl > 0) { const cx = o.x0, cy = o.y0; for (let i = 0; i < 40; i++) { const t0 = R(sd, i, 5) * .4, k = cl((hl - t0) / .6); if (k <= 0) continue; const p = bez([x + (R(sd, i, 6) - .5) * 100 * s, y - 120 * s], [lerp(x, cx, .5), Math.min(y, cy) - 200 * s], [cx + (R(sd, i, 7) - .5) * 240 * s, cy - 80 * s + R(sd, i, 8) * 140 * s], ease(k)); dot(g, p[0], p[1], 4 * s, i % 2 ? '#8affd0' : '#ffffff', bell(k) * A); }
      for (let j = 0; j < 3; j++) { const k = cl(hl * 1.4 - j * .15); ring(g, cx, cy + 50 * s, 160 * s * out(k), 2.5 * s, j % 2 ? '#ffffff' : G1, bell(k), .32); } dot(g, cx, cy, 140 * s * bell(hl), G1, .3); } });
  if (hl > 0) for (let i = 0; i < 26; i++) { const ph = (hl * 1.2 + R(sd, i, 9)) % 1; petal(g, o.x0 + (R(sd, i, 10) - .5) * 260 * s + S(ph * 6 + i) * 14 * s, o.y0 - 140 * s + ph * 200 * s, 5 * s, ph * 8 + i, i % 2 ? '#ffd0e8' : '#e8fff0', bell(ph) * A); } };

// ===== 50 フェンリーフ「翠牙千裂」：翠の風をまとって一瞬で間合いに→四方から爪痕が次々と刻まれる→最後に翠風の大狼の顎が敵を噛み砕く =====
SIG[50] = (g, u, o) => { const s = o.s, x = o.x, y = o.y, sd = 50, A = 1 - seg(u, .93, 1), cs = seg(u, .1, .6), jaw = seg(u, .6, .78), bt = seg(u, .76, 1);
  dim(g, o, .3 * bell(u), '#020a04');
  add(g, () => { // 風の筋
    for (let i = 0; i < 30; i++) { const ph = (u * 3 + R(sd, i)) % 1, yy = y + (R(sd, i, 1) - .5) * 200 * s, xx = x + (ph - .5) * 500 * s; streak(g, xx, yy, 60 * s, 0, i % 2 ? G1 : G3, 1.4 * s, .4 * bell(ph) * A * (1 - jaw)); }
    // 爪痕
    const N = 9; for (let i = 0; i < N; i++) { const t0 = .1 + i / N * .48, k = seg(u, t0, t0 + .06), f = 1 - seg(u, t0 + .06, t0 + .22); if (k <= 0 || f <= 0) continue; const ang = R(sd, i, 2) * PI, cx = x + (R(sd, i, 3) - .5) * 70 * s, cy = y + (R(sd, i, 4) - .5) * 80 * s; claw(g, cx, cy, ang, 150 * s, k, i % 2 ? G1 : G3, s, f * A);
      if (k >= 1) for (let j = 0; j < 8; j++) { const a2 = ang + PI / 2 + (R(sd, i * 8 + j, 5) - .5) * 1.2, p = fly(cx, cy, Co(a2) * 260 * s * (j % 2 ? 1 : -1), S(a2) * 260 * s * (j % 2 ? 1 : -1), (u - t0 - .06) * .8, 3, 300 * s); dot(g, p[0], p[1], 2.4 * s, G3, f); } }
    // 大狼の顎
    if (jaw > 0 && bt < 1) { const gap = 110 * s * (1 - easeIn(jaw)) + 6 * s, wA = 1 - bt; for (const sg of [-1, 1]) { const ey = y + sg * gap; g.globalAlpha = .85 * wA * A; const gr = g.createLinearGradient(0, ey, 0, ey + sg * 80 * s); gr.addColorStop(0, rgba(G1, .9)); gr.addColorStop(1, rgba(G2, 0)); g.fillStyle = gr; g.beginPath(); g.moveTo(x - 190 * s, ey + sg * 30 * s); g.quadraticCurveTo(x, ey - sg * 30 * s, x + 190 * s, ey + sg * 30 * s); g.lineTo(x + 170 * s, ey + sg * 90 * s); g.quadraticCurveTo(x, ey + sg * 50 * s, x - 170 * s, ey + sg * 90 * s); g.closePath(); g.fill(); g.fillStyle = '#ffffff'; for (let i = 0; i < 9; i++) { const tx = x + (i - 4) * 36 * s, tl = (i === 1 || i === 7 ? 34 : 18) * s, base = ey + sg * (10 - Math.abs(i - 4) * 4) * s; g.beginPath(); g.moveTo(tx - 9 * s, base); g.lineTo(tx, base - sg * tl); g.lineTo(tx + 9 * s, base); g.closePath(); g.fill(); } }
      dot(g, x - 120 * s, y - gap - 40 * s, 10 * s, '#ffffff', wA); dot(g, x - 120 * s, y - gap - 40 * s, 24 * s, G1, wA * .7); }
    if (bt > 0) { const f = 1 - bt; dot(g, x, y, 260 * s * out(bt), G1, .6 * f); dot(g, x, y, 80 * s * f, '#ffffff', f); for (let j = 0; j < 3; j++) { const k = cl(bt * 1.4 - j * .12); ring(g, x, y, 270 * s * out(k), (5 - j) * s * (1 - k), j % 2 ? G3 : G1, 1 - k, .6); } for (let i = 0; i < 14; i++) { const a2 = i / 14 * TAU; streak(g, x + Co(a2) * 30 * s, y + S(a2) * 30 * s, Co(a2) * 200 * s * bt, S(a2) * 200 * s * bt, G3, 2 * s, f); } } });
  if (bt > 0) for (let i = 0; i < 40; i++) { const a2 = R(sd, i, 6) * TAU, v = (200 + R(sd, i, 7) * 360) * s, p = fly(x, y, Co(a2) * v, S(a2) * v - 100 * s, bt * .9, 1.5, 400 * s); leaf(g, p[0], p[1], (6 + R(sd, i, 8) * 5) * s, u * 12 + i, G3, G2, (1 - bt) * A); } };

// ===== 51 ユグドラシオン（★6）「神樹降臨・ユグドラシル」 =====
// 空に翠のオーロラ→竜の咆哮で木の葉の大旋風→敵の背後に天を衝く世界樹が生え、黄金の角のような枝が広がる→光の根が敵を何本も貫く→世界樹が満開になり、無数の花びらと翠の衝撃波
SIG[51] = (g, u, o) => { const s = o.s, x = o.x, y = o.y, sd = 51, A = 1 - seg(u, .94, 1), gy = y + 70 * s, W = o.W, H = o.H, au = seg(u, 0, .25), wh = seg(u, .1, .45), tr = seg(u, .25, .6), rt = seg(u, .55, .75), bl = seg(u, .72, 1);
  g.save(); g.globalAlpha = .3 * bell(u); g.fillStyle = '#010a04'; g.fillRect(0, 0, W, H); g.restore();
  add(g, () => { // オーロラ
    for (let b = 0; b < 4; b++) { g.globalAlpha = .28 * bell(u) * ease(au); const gr = g.createLinearGradient(0, 0, 0, H * .5); gr.addColorStop(0, rgba(b % 2 ? '#3affb0' : G1, 0)); gr.addColorStop(.5, rgba(b % 2 ? '#3affb0' : G1, .8)); gr.addColorStop(1, rgba(GOLD, 0)); g.fillStyle = gr; g.beginPath(); g.moveTo(0, H * .05 + b * 20); for (let i = 0; i <= 20; i++) { const xx = i / 20 * W; g.lineTo(xx, H * (.08 + b * .04) + S(i * .7 + u * 6 + b) * 30); } for (let i = 20; i >= 0; i--) { const xx = i / 20 * W; g.lineTo(xx, H * (.2 + b * .05) + S(i * .6 + u * 5 + b * 2) * 40); } g.closePath(); g.fill(); }
    // 木の葉の大旋風（敵のまわり）
    if (wh > 0) for (let i = 0; i < 120; i++) { const h = R(sd, i), a2 = R(sd, i, 1) * TAU + u * (10 + h * 6), r = (40 + h * 180) * s * ease(wh), lx = x + Co(a2) * r, ly = gy - h * 300 * s + S(a2) * r * .25; leaf(g, lx, ly, (6 + R(sd, i, 2) * 8) * s, a2 + u * 6, S(a2) > 0 ? G3 : '#3aa83a', G2, .8 * A * (1 - seg(u, .6, .75)) * (S(a2) > 0 ? 1 : .6)); }
    // 世界樹
    if (tr > 0) { const tf = A * (1 - seg(u, .88, .98)), tx = x + 30 * s, H0 = Math.min(gy - 10, 480 * s) * ease(tr), w0 = 50 * s;
      g.save(); g.globalCompositeOperation = 'source-over'; g.globalAlpha = tf; const tg = g.createLinearGradient(tx - w0, 0, tx + w0, 0); tg.addColorStop(0, '#2a1a08'); tg.addColorStop(.4, '#7a5a2a'); tg.addColorStop(1, '#1a1004'); g.fillStyle = tg; g.beginPath(); g.moveTo(tx - w0 * 1.6, gy); g.quadraticCurveTo(tx - w0 * .6, gy - H0 * .3, tx - w0 * .4, gy - H0); g.lineTo(tx + w0 * .4, gy - H0); g.quadraticCurveTo(tx + w0 * .6, gy - H0 * .3, tx + w0 * 1.6, gy); g.closePath(); g.fill();
      g.strokeStyle = 'rgba(20,10,0,.6)'; g.lineWidth = 2 * s; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(tx + (i - 2.5) * 12 * s, gy); g.quadraticCurveTo(tx + (i - 2.5) * 6 * s + S(i) * 8 * s, gy - H0 * .5, tx + (i - 2.5) * 4 * s, gy - H0); g.stroke(); } g.restore();
      g.globalCompositeOperation = 'lighter'; g.strokeStyle = G1; g.lineWidth = 2 * s; g.globalAlpha = tf * .8; g.beginPath(); g.moveTo(tx, gy); g.quadraticCurveTo(tx + 6 * s, gy - H0 * .5, tx, gy - H0); g.stroke();
      // 黄金の枝（角のように広がる）
      for (let i = 0; i < 8; i++) branchTree(g, tx, gy - H0 * (.6 + (i % 4) * .1), -PI / 2 + (i % 2 ? 1 : -1) * (.5 + (i >> 1) * .22), (70 + i * 8) * s, 3, 5 * s, i % 2 ? GOLD : '#fff3a0', cl(tr * 1.5 - .3), sd + i * 5, tf);
      // 葉の冠
      for (let i = 0; i < 40; i++) { const a2 = -PI / 2 + (R(sd, i, 3) - .5) * 2.8, r = (80 + R(sd, i, 4) * 150) * s * ease(cl(tr * 1.4 - .3)); fog(g, tx + Co(a2) * r, gy - H0 * .85 + S(a2) * r * .5, (30 + R(sd, i, 5) * 30) * s, i % 2 ? '#2aa83a' : '#6aff5a', .18 * tf); } }
    // 光の根が貫く
    if (rt > 0 && bl < .6) { for (let i = 0; i < 12; i++) { const k = seg(u, .55 + i * .012, .65 + i * .012); if (k <= 0) continue; const a2 = -PI / 2 + (i / 11 - .5) * 2.4, sx = x + 30 * s + Co(a2) * 260 * s, sy = Math.max(0, gy - 300 * s + S(a2) * 100 * s), ex = x + (R(sd, i, 6) - .5) * 60 * s, ey = y + (R(sd, i, 7) - .5) * 60 * s, px = lerp(sx, ex, ease(k)), py = lerp(sy, ey, ease(k)); for (const [w, c] of [[14, G1], [5, G3], [1.6, '#ffffff']]) { g.globalAlpha = A * (1 - bl); g.strokeStyle = c; g.lineWidth = w * s; g.lineCap = 'round'; g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo(lerp(sx, ex, .5) + S(i) * 40 * s, lerp(sy, ey, .5), px, py); g.stroke(); } dot(g, px, py, 24 * s, '#ffffff', A * (1 - bl)); }
      dot(g, x, y, 160 * s * rt, G1, .4 * (1 - bl)); }
    // 満開と衝撃波
    if (bl > 0) { const f = 1 - bl, D = Math.hypot(W, H); dot(g, x, y, 360 * s * out(bl), G1, .6 * f); dot(g, x, y, 120 * s * f, '#ffffff', f); for (let j = 0; j < 5; j++) { const k = cl(bl * 1.3 - j * .08); ring(g, x, y, D * .55 * out(k), (6 - j) * s * (1 - k), [G1, GOLD, '#ffffff', G3, '#ff9fd0'][j], 1 - k, .6); } } });
  if (bl > 0) { for (let i = 0; i < 30; i++) { const k = seg(u, .72 + R(sd, i, 8) * .12, .9 + R(sd, i, 8) * .08), a2 = -PI / 2 + (R(sd, i, 9) - .5) * 2.8, r = (80 + R(sd, i, 10) * 160) * s; flower(g, x + 30 * s + Co(a2) * r, gy - 340 * s * ease(cl(tr)) * .85 + S(a2) * r * .5, 9 * s * back(cl(k)), u * 2 + i, i % 2 ? '#ffb0d8' : '#fff0f8', '#ffe14a', A * cl(k * 3) * (1 - seg(u, .9, 1))); }
    for (let i = 0; i < 80; i++) { const ph = (bl * 1.1 + R(sd, i, 11)) % 1; petal(g, R(sd, i, 12) * W + S(ph * 6 + i) * 30 * s, -20 + ph * H * .8, (4 + R(sd, i, 13) * 3) * s, ph * 10 + i, i % 3 ? '#ffc0e0' : '#ffffff', bell(ph) * A * .9); }
    for (let i = 0; i < 50; i++) { const a2 = R(sd, i, 14) * TAU, v = (250 + R(sd, i, 15) * 450) * s, p = fly(x, y, Co(a2) * v, S(a2) * v - 120 * s, bl * .9, 1.6, 300 * s); leaf(g, p[0], p[1], (7 + R(sd, i, 16) * 6) * s, u * 10 + i, G3, G2, (1 - bl) * A); } } };

Object.keys(SIG).forEach(n => { E['sig' + n] = (g, u, o) => { try { SIG[n](g, u, o); } catch (e) { console.error('sig' + n, e); } }; });
Object.assign(window.SIG_FX || (window.SIG_FX = {}), SIG);

const C = window.CHOREO; if (C) {
  C[47] = { mv: 'stand', bg: ['#02140a', '#1a5a2a'], hits: [.5, .56, .64, .74], words: [], col: G1 };
  C[48] = { mv: 'stand', bg: ['#0a1404', '#4a3a1a'], hits: [.46, .52, .62, .7, .8], words: [], col: G1 };
  C[49] = { mv: 'stand', bg: ['#02140a', '#0a5a3a'], hits: [.56, .62, .68, .74], words: [], col: '#8affd0' };
  C[50] = { mv: 'dash', bg: ['#02140a', '#2a4a1a'], hits: [.16, .22, .28, .34, .4, .46, .52, .66, .8], words: [], col: G1 };
  C[51] = { mv: 'stand', bg: ['#010a04', '#1a5a2a'], hits: [.58, .62, .66, .7, .76, .84, .9], words: [], col: G1 };
  [47, 48, 49, 50, 51].forEach(n => { const c = C[n]; c.d = n === 51 ? 4.4 : 3.6; const last = c.hits[c.hits.length - 1]; c.fx = [['sig' + n, 0, 1, { at: 'T' }], ['impact', last - .02, Math.min(1, last + .1), { at: 'T', r: 160 }]]; });
}

// ===== 必殺技シネマ =====
const SC = window.SCENES, SU = window.SCENE_UTIL; if (!SC || !SU) return;
const { bg, im } = SU;
const hs = i => { const v = S(i * 12.9898) * 43758.5453; return v - Math.floor(v); };
function glow(g, x, y, r, c, a) { if (r <= 0 || a <= 0) return; g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = Math.min(1, a); const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, c); gr.addColorStop(1, rgba(c, 0)); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.restore(); }
function leaves(g, W, H, t, n, a) { for (let i = 0; i < n; i++) { const ph = (t * (.25 + hs(i) * .3) + hs(i + 5)) % 1; leaf(g, W * hs(i + 2) + S(t * 2 + i) * 30, H * ph, 8 + hs(i) * 8, t * 3 + i, '#d8ff8a', '#2aa83a', a * S(ph * PI)); } }
function rays(g, x, y, n, L, rot, c, a) { g.save(); g.globalCompositeOperation = 'lighter'; g.translate(x, y); g.rotate(rot); for (let i = 0; i < n; i++) { const an = i / n * TAU, gr = g.createLinearGradient(0, 0, Co(an) * L, S(an) * L); gr.addColorStop(0, rgba(c, a)); gr.addColorStop(1, rgba(c, 0)); g.fillStyle = gr; g.beginPath(); g.moveTo(0, 0); g.lineTo(Co(an - .05) * L, S(an - .05) * L); g.lineTo(Co(an + .05) * L, S(an + .05) * L); g.closePath(); g.fill(); } g.restore(); }
function mythFrame(g, W, H, t) { const RB = ['#ff5a5a', '#ffb33a', '#ffe14a', '#5aff8a', '#5ac8ff', '#8a7bff', '#ff5ac8']; g.save(); const gr = g.createLinearGradient(0, 0, W, H), off = (t * .8) % 1; RB.forEach((c, i) => gr.addColorStop(((i / 7) + off) % 1, c)); g.strokeStyle = gr; g.lineWidth = 6; g.shadowColor = '#fff'; g.shadowBlur = 14; g.strokeRect(3, 3, W - 6, H - 6); g.restore(); }

SC[47] = { sfx: 'キリリ……シュバァッ!!', f(g, W, H, t, k, img) { bg(g, W, H, '#02140a', '#1a5a2a', '#020a04'); rays(g, W * .5, H * .5, 14, H, t * .2, '#6aff5a', .2); leaves(g, W, H, t, 30, .9);
  im(g, img, W * .5, lerp(H * 1.15, H * .9, ease(seg(k, 0, .3))), H * .66, { glow: '#6aff5a' });
  const ch = seg(k, .3, .6); glow(g, W * .2, H * .45, 90 * ch, '#6aff5a', .9); glow(g, W * .2, H * .45, 30 * ch, '#ffffff', 1);
  if (k > .65) { const u = seg(k, .65, .8); g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = '#d8ff8a'; g.lineWidth = 14 * (1 - seg(k, .85, 1)); g.shadowColor = '#6aff5a'; g.shadowBlur = 20; g.beginPath(); g.moveTo(W * .2, H * .45); g.lineTo(lerp(W * .2, -W * .2, u), H * .45); g.stroke(); g.restore(); }
  if (k > .8) glow(g, W * .5, H * .45, W * seg(k, .8, 1) * 1.2, '#6aff5a', 1 - seg(k, .8, 1)); } };
SC[48] = { sfx: 'ゴゴゴ……ズドドォン!!', f(g, W, H, t, k, img) { bg(g, W, H, '#0a1404', '#3a2a10', '#050802'); leaves(g, W, H, t, 20, .7);
  for (let i = 0; i < 6; i++) { const u = ease(seg(k, .35 + i * .04, .7 + i * .04)), P = []; for (let j = 0; j <= 20; j++) { const q = j / 20; P.push([W * (i / 5) + S(q * 6 + i) * 20, H * 1.05 - q * H * .7 * u]); } root(g, P, 26, 1, u > 0 ? 1 : 0, '#6aff5a'); }
  im(g, img, W * .5 + S(t * 40) * (k > .3 && k < .4 ? 6 : 0), lerp(H * 1.15, H * .94, ease(seg(k, 0, .3))), H * .7, { glow: '#6aff5a' });
  if (k > .78) glow(g, W * .5, H * .9, W * 1.3 * seg(k, .78, 1), '#b8ff6a', 1 - seg(k, .78, 1)); } };
SC[49] = { sfx: 'シャラン……キィィン!!', f(g, W, H, t, k, img) { bg(g, W, H, '#02140a', '#0a5a3a', '#020a06'); rays(g, W * .5, H * .3, 18, H, t * .25, '#8affd0', .25);
  runeCircle(g, W * .5, H * .88, W * .4 * ease(seg(k, 0, .3)), t, '#6aff5a', 1.6, .3, 1);
  for (let i = 0; i < 26; i++) { const ph = (t * .5 + hs(i)) % 1; petal(g, W * hs(i + 9) + S(t + i) * 20, H * ph, 6, t * 3 + i, i % 2 ? '#ffd0e8' : '#e8fff0', S(ph * PI)); }
  im(g, img, W * .5, lerp(H * 1.15, H * .9, ease(seg(k, 0, .3))), H * .68, { glow: '#8affd0' });
  glow(g, W * .25, H * .3, 70 * (.7 + .3 * S(t * 10)), '#6aff5a', seg(k, .1, .3));
  if (k > .78) glow(g, W * .5, H * .5, W * 1.3 * seg(k, .78, 1), '#8affd0', 1 - seg(k, .78, 1)); } };
SC[50] = { sfx: 'ガルルル……ザシュシュッ!!', f(g, W, H, t, k, img) { bg(g, W, H, '#02140a', '#2a4a1a', '#000'); g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 30; i++) { const ph = (t * 1.5 + hs(i)) % 1; g.strokeStyle = 'rgba(160,255,120,.4)'; g.lineWidth = 2; g.beginPath(); g.moveTo(W * (1 - ph * 1.5), H * hs(i + 3)); g.lineTo(W * (1 - ph * 1.5) + 80, H * hs(i + 3)); g.stroke(); } g.restore();
  im(g, img, lerp(W * 1.2, W * .5, ease(seg(k, 0, .25))), H * .95, H * .66, { glow: '#6aff5a' });
  for (let i = 0; i < 4; i++) { const u = seg(k, .35 + i * .1, .45 + i * .1); if (u > 0) { g.save(); g.globalCompositeOperation = 'lighter'; claw(g, W * (.3 + hs(i) * .4), H * (.3 + hs(i + 2) * .3), -.8 + hs(i + 4) * 1.6, W * .7, u, '#6aff5a', 1.6, 1 - seg(k, .45 + i * .1, .7 + i * .1)); g.restore(); } }
  if (k > .82) glow(g, W * .5, H * .5, W * 1.3 * seg(k, .82, 1), '#6aff5a', 1 - seg(k, .82, 1)); } };
SC[51] = { sfx: 'グォォォン……ザワワワァッ!!', f(g, W, H, t, k, img) { bg(g, W, H, '#010a04', '#0a3a1a', '#1a5a2a');
  g.save(); g.globalCompositeOperation = 'lighter'; for (let b = 0; b < 3; b++) { g.globalAlpha = .4; const gr = g.createLinearGradient(0, 0, 0, H * .5); gr.addColorStop(0, 'rgba(60,255,160,0)'); gr.addColorStop(.5, b % 2 ? 'rgba(60,255,160,.7)' : 'rgba(106,255,90,.7)'); gr.addColorStop(1, 'rgba(255,210,63,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(0, H * .05); for (let i = 0; i <= 16; i++) g.lineTo(i / 16 * W, H * (.1 + b * .06) + S(i * .8 + t * 2 + b) * 26); for (let i = 16; i >= 0; i--) g.lineTo(i / 16 * W, H * (.24 + b * .06) + S(i * .7 + t * 1.6 + b) * 30); g.closePath(); g.fill(); } g.restore();
  leaves(g, W, H, t, 50, 1); im(g, img, W * .5 + S(t * 2) * 6, lerp(H * 1.2, H * .9, ease(seg(k, 0, .3))), H * .72, { glow: '#6aff5a' });
  if (k > .45) { const u = ease(seg(k, .45, .8)); g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 8; i++) branchTree(g, W * .5, H * .15, -PI / 2 + (i - 3.5) * .3, W * .18, 3, 6, i % 2 ? '#ffd23f' : '#fff3a0', u, 51 + i, .9); g.restore(); }
  if (k > .8) { const u = seg(k, .8, 1); for (let i = 0; i < 40; i++) petal(g, W * hs(i + 20), H * (hs(i + 30) * .8) + u * 60, 7, i + t * 4, '#ffc0e0', 1 - u); glow(g, W * .5, H * .5, W * 1.4 * u, '#6aff5a', 1 - u); }
  mythFrame(g, W, H, t); } };
})();
