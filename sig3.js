// ★3 それぞれ専用の必殺技エフェクト（★4・★5と同じく、キャラごとに形と動きを1から作る）
(function () {
const V = window.VFX, F = window.VFX_FINE, U = window.SIG_UTIL || {}; if (!V || !F) return;
const E = V.E, { seg, ease, easeIn, bell } = V.util, { dot, fog, add, streak, glint, fly, jag, boltDraw, R, mix, rgba } = F;
const S = Math.sin, Co = Math.cos, PI = Math.PI, TAU = PI * 2, cl = u => Math.max(0, Math.min(1, u)), lerp = (a, b, u) => a + (b - a) * u;
const out = k => 1 - Math.pow(1 - k, 4), back = k => { const c = 1.9; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); };
const SIG = {};
// ---- 小さな形の道具 ----
function hexPath(g, x, y, r, rot) { g.beginPath(); for (let i = 0; i < 6; i++) { const a = rot + i * PI / 3; i ? g.lineTo(x + Co(a) * r, y + S(a) * r) : g.moveTo(x + Co(a) * r, y + S(a) * r); } g.closePath(); }
function leaf(g, x, y, L, rot, c1, c2, a) { if (a <= 0) return; g.save(); g.globalAlpha = Math.min(1, a); g.translate(x, y); g.rotate(rot); const gr = g.createLinearGradient(-L, 0, L, 0); gr.addColorStop(0, c1); gr.addColorStop(1, c2); g.fillStyle = gr; g.beginPath(); g.moveTo(-L, 0); g.quadraticCurveTo(0, -L * .55, L, 0); g.quadraticCurveTo(0, L * .55, -L, 0); g.fill(); g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = Math.max(.5, L * .06); g.beginPath(); g.moveTo(-L * .9, 0); g.lineTo(L * .9, 0); for (let i = -2; i <= 2; i++) { g.moveTo(i * L * .3, 0); g.lineTo(i * L * .3 + L * .18, -L * .22); g.moveTo(i * L * .3, 0); g.lineTo(i * L * .3 + L * .18, L * .22); } g.stroke(); g.restore(); }
function coin(g, x, y, r, spin, a) { if (a <= 0) return; const w = Math.abs(Co(spin)) * r + r * .08; g.save(); g.globalAlpha = Math.min(1, a); g.translate(x, y); const gr = g.createLinearGradient(-w, -r, w, r); gr.addColorStop(0, '#fff6b0'); gr.addColorStop(.5, '#ffc21a'); gr.addColorStop(1, '#a86a00'); g.fillStyle = gr; g.beginPath(); g.ellipse(0, 0, w, r * 1.25, 0, 0, TAU); g.fill(); g.strokeStyle = '#7a4a00'; g.lineWidth = Math.max(.6, r * .1); g.stroke(); if (w > r * .4) { g.strokeStyle = 'rgba(122,74,0,.8)'; g.beginPath(); for (let i = -1; i <= 1; i++) { g.moveTo(-w * .5, i * r * .45); g.lineTo(w * .5, i * r * .45); } g.stroke(); } g.restore(); }
function star5(g, x, y, r, rot, col, a) { if (a <= 0) return; g.save(); g.globalAlpha = Math.min(1, a); g.translate(x, y); g.rotate(rot); g.fillStyle = col; g.beginPath(); for (let i = 0; i < 10; i++) { const rr = i % 2 ? r * .45 : r, an = -PI / 2 + i * PI / 5; g.lineTo(Co(an) * rr, S(an) * rr); } g.closePath(); g.fill(); g.restore(); }
function shard(g, x, y, r, rot, c1, c2, a, sd) { if (a <= 0) return; g.save(); g.globalAlpha = Math.min(1, a); g.translate(x, y); g.rotate(rot); g.fillStyle = c1; g.beginPath(); const n = 5 + (sd % 3); for (let i = 0; i < n; i++) { const an = i / n * TAU, rr = r * (.6 + R(sd, i) * .5); g.lineTo(Co(an) * rr, S(an) * rr); } g.closePath(); g.fill(); g.strokeStyle = c2; g.lineWidth = Math.max(.6, r * .12); g.stroke(); g.fillStyle = 'rgba(255,255,255,.25)'; g.beginPath(); g.moveTo(-r * .3, -r * .3); g.lineTo(r * .1, -r * .5); g.lineTo(0, 0); g.fill(); g.restore(); }
function ring(g, x, y, r, w, col, a, sy) { if (a <= 0 || r <= 0) return; g.globalAlpha = Math.min(1, a); g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.ellipse(x, y, r, r * (sy || 1), 0, 0, TAU); g.stroke(); }
function plusMark(g, x, y, r, col, a) { if (a <= 0) return; g.globalAlpha = Math.min(1, a); g.fillStyle = col; g.fillRect(x - r, y - r * .3, r * 2, r * .6); g.fillRect(x - r * .3, y - r, r * .6, r * 2); }
function dim(g, o, a, col) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.fillStyle = col || '#04030a'; g.fillRect(0, 0, o.W, o.H); g.restore(); }
const elemBit = U.elemBit || ((g, el, x, y, z, col, a) => dot(g, x, y, z, col, a));

// ===== 1 スティンガー「ギガボルト・スティング」：蜂の巣の光の格子→千本の雷針が降る→巨大な針が雷をまとって突き刺さる =====
SIG[1] = (g, u, o) => { const s = o.s, x = o.x, y = o.y, sd = 1, A = 1 - seg(u, .9, 1), col = '#ffe14a';
  dim(g, o, .35 * bell(u));
  add(g, () => { // 蜂の巣の格子が広がる
    const hg = ease(seg(u, 0, .25)) * A, hr = 20 * s;
    for (let q = -5; q <= 5; q++) for (let r = -4; r <= 4; r++) { const hx = x + (q * 1.5) * hr, hy = y + (r * 1.732 + (q & 1) * .866) * hr, d = Math.hypot(hx - x, hy - y) / (230 * s); if (d > hg) continue; const fl = .35 + .4 * S(u * 30 + q * 2 + r * 3); g.globalAlpha = fl * A * (1 - d * .7); g.strokeStyle = d < .3 ? '#fffbe0' : col; g.lineWidth = 1.1 * s; hexPath(g, hx, hy, hr * .92, 0); g.stroke(); if (R(sd, q * 9 + r) > .84) { g.globalAlpha *= .4; g.fillStyle = col; g.fill(); } }
    // 雷針の雨
    for (let i = 0; i < 90; i++) { const t0 = .12 + R(sd, i) * .55, k = seg(u, t0, t0 + .07); if (k <= 0) continue; const tx = x + (R(sd, i, 1) - .5) * 260 * s, ty = y + (R(sd, i, 2) - .5) * 150 * s, ang = 1.25 + (R(sd, i, 3) - .5) * .3, L = 60 * s, sx = tx - Co(ang) * 420 * s, sy = ty - S(ang) * 420 * s;
      if (k < 1) { const px = lerp(sx, tx, easeIn(k)), py = lerp(sy, ty, easeIn(k)); streak(g, px, py, Co(ang) * L, S(ang) * L, col, 2.2 * s, .9); streak(g, px, py, Co(ang) * L * .5, S(ang) * L * .5, '#ffffff', .9 * s, 1); }
      else { const f = 1 - seg(u, t0 + .07, t0 + .2); if (f <= 0) continue; dot(g, tx, ty, 14 * s * f, col, .8 * f); for (let j = 0; j < 4; j++) { const an = R(sd, i, j + 4) * TAU; streak(g, tx + Co(an) * 9 * s * (1 - f), ty + S(an) * 9 * s * (1 - f), Co(an) * 6 * s, S(an) * 6 * s, '#fffbe0', 1 * s, f); } } }
    // 巨大な雷の針
    const gk = seg(u, .6, .78), gf = 1 - seg(u, .82, 1); if (gk > 0) { const ty = y - 10 * s, top = ty - 380 * s, tip = lerp(top, ty, easeIn(gk)), w = 26 * s;
      g.globalAlpha = gf; const gr = g.createLinearGradient(0, tip - 260 * s, 0, tip); gr.addColorStop(0, rgba(col, 0)); gr.addColorStop(.6, rgba(col, .7)); gr.addColorStop(1, '#ffffff'); g.fillStyle = gr; g.beginPath(); g.moveTo(x - w, tip - 260 * s); g.lineTo(x + w, tip - 260 * s); g.lineTo(x, tip); g.closePath(); g.fill();
      for (let i = 0; i < 6; i++) boltDraw(g, jag(x + (i - 2.5) * 10 * s, tip - 240 * s, x, tip, 4, 18 * s, i + Math.floor(u * 40)), '#fff19a', 1 * s, gf * .8);
      if (gk >= 1) { const b = seg(u, .78, 1); dot(g, x, ty, 160 * s * out(b), col, .7 * (1 - b)); dot(g, x, ty, 60 * s * (1 - b), '#ffffff', 1); g.globalAlpha = 1 - b; g.strokeStyle = '#fffbe0'; g.lineWidth = 3 * s; hexPath(g, x, ty, 220 * s * out(b), u); g.stroke(); g.lineWidth = 1.2 * s; hexPath(g, x, ty, 150 * s * out(b), -u); g.stroke();
        for (let i = 0; i < 14; i++) { const an = i / 14 * TAU + R(sd, i, 9) * .4, L = 200 * s * (.6 + R(sd, i, 8) * .5); boltDraw(g, jag(x, ty, x + Co(an) * L, ty + S(an) * L * .7, 4, 26 * s, i * 5 + Math.floor(u * 30)), col, 1.1 * s, (1 - b)); } } } }); };

// ===== 3 ルミナ「深海の雷網」：深海の闇に光の粒→巨大な海月が降りて触手を垂らす→触手が雷の網になって一斉に放電 =====
SIG[3] = (g, u, o) => { const s = o.s, x = o.x, y = o.y, sd = 3, A = 1 - seg(u, .9, 1), c1 = '#8ae0ff', c2 = '#c9a7ff';
  g.save(); g.globalAlpha = .5 * bell(u); const gd = g.createLinearGradient(0, 0, 0, o.H); gd.addColorStop(0, '#000816'); gd.addColorStop(1, '#021a3a'); g.fillStyle = gd; g.fillRect(0, 0, o.W, o.H); g.restore();
  add(g, () => { for (let i = 0; i < 70; i++) { const ph = (u * .6 + R(sd, i)) % 1; dot(g, R(sd, i, 1) * o.W, o.H * (1 - ph), (1.5 + R(sd, i, 2) * 2.5) * s, i % 3 ? c1 : c2, .7 * A * bell(ph)); }
    const dn = ease(seg(u, 0, .35)), bx = x, by = lerp(y - 360 * s, y - 150 * s, dn), br = 70 * s, pul = 1 + .08 * S(u * 26);
    // 傘
    g.globalAlpha = .55 * A; const gr = g.createRadialGradient(bx, by, 0, bx, by, br * 1.2); gr.addColorStop(0, '#ffffff'); gr.addColorStop(.4, rgba(c2, .8)); gr.addColorStop(1, rgba(c1, 0)); g.fillStyle = gr; g.beginPath(); g.ellipse(bx, by, br * pul, br * .7 / pul, 0, PI, 0); g.quadraticCurveTo(bx + br * .5, by + br * .2, bx, by + br * .1); g.quadraticCurveTo(bx - br * .5, by + br * .2, bx - br * pul, by); g.fill();
    for (let i = 0; i < 9; i++) { const a0 = PI + (i + .5) / 9 * PI; g.globalAlpha = .6 * A; g.strokeStyle = c1; g.lineWidth = 1 * s; g.beginPath(); g.moveTo(bx, by - br * .1); g.lineTo(bx + Co(a0) * br * pul * .95, by + S(a0) * br * .68); g.stroke(); }
    // 触手
    const N = 11, tl = ease(seg(u, .2, .5)), nodes = [];
    for (let i = 0; i < N; i++) { const t = i / (N - 1), sx = bx + (t - .5) * br * 1.8, L = (200 + R(sd, i, 3) * 60) * s * tl; g.globalAlpha = .75 * A; g.strokeStyle = i % 2 ? c1 : c2; g.lineWidth = 1.6 * s; g.beginPath(); let px = sx, py = by + 4 * s; g.moveTo(px, py); for (let j = 1; j <= 14; j++) { const q = j / 14; px = sx + (t - .5) * 120 * s * q + S(q * 7 + u * 10 + i) * 16 * s * q; py = by + 4 * s + L * q; g.lineTo(px, py); if (j % 3 === 0) dot(g, px, py, 3 * s, '#ffffff', .8 * A); } g.stroke(); nodes.push([px, py]); }
    // 雷の網
    const net = seg(u, .45, .9); if (net > 0) { const fl = Math.floor(u * 40); for (let i = 0; i < N - 1; i++) { boltDraw(g, jag(nodes[i][0], nodes[i][1], nodes[i + 1][0], nodes[i + 1][1], 3, 10 * s, i + fl), i % 2 ? c1 : c2, .9 * s, net * A); if (i % 2 === 0) boltDraw(g, jag(nodes[i][0], nodes[i][1], x + (R(sd, i, 5) - .5) * 60 * s, y, 4, 18 * s, i * 3 + fl), '#ffffff', .7 * s, net * A * .8); }
      for (let j = 0; j < 3; j++) { const k = seg(u, .5 + j * .12, .75 + j * .12); if (k > 0 && k < 1) { ring(g, x, y, 230 * s * out(k), 3 * s * (1 - k), j % 2 ? c2 : c1, 1 - k, .55); ring(g, x, y, 230 * s * out(k), .8 * s, '#ffffff', 1 - k, .55); } }
      dot(g, x, y, 120 * s * net, c1, .35 * A * (.6 + .4 * S(u * 50))); } }); };

// ===== 4 クロノス「クロノ・インフェルノ」：巨大な時計盤と歯車→針が狂ったように回る→時が止まる→12の刻が炎の柱になって収束 =====
SIG[4] = (g, u, o) => { const s = o.s, x = o.x, y = o.y, sd = 4, A = 1 - seg(u, .9, 1), col = '#ffb33a', R0 = 150 * s, ap = ease(seg(u, 0, .25)), fz = seg(u, .45, .6);
  dim(g, o, .4 * bell(u), '#0a0602');
  if (fz > 0 && fz < 1) { g.save(); g.globalAlpha = .25 * bell(fz); g.fillStyle = '#d8e4ff'; g.fillRect(0, 0, o.W, o.H); g.restore(); }
  add(g, () => { const gearF = U.gear;
    if (gearF) { g.globalAlpha = .55 * A * ap; gearF(g, x - R0 * .95, y - R0 * .6, 46 * s, 12, u * 6, rgba('#8a5a1a', .8), '#ffd27a', s); gearF(g, x + R0 * 1.0, y + R0 * .55, 38 * s, 10, -u * 7, rgba('#8a5a1a', .8), '#ffd27a', s); gearF(g, x + R0 * .8, y - R0 * .9, 26 * s, 8, u * 9, rgba('#8a5a1a', .8), '#ffd27a', s); }
    g.globalAlpha = A * ap; g.strokeStyle = col; g.lineWidth = 3 * s; g.beginPath(); g.arc(x, y, R0 * ap, 0, TAU); g.stroke(); g.lineWidth = 1 * s; g.strokeStyle = '#ffe9c0'; g.beginPath(); g.arc(x, y, R0 * .86 * ap, 0, TAU); g.stroke();
    for (let i = 0; i < 60; i++) { const an = i / 60 * TAU, r0 = R0 * (i % 5 ? .9 : .82) * ap; g.globalAlpha = A * ap * .8; g.lineWidth = (i % 5 ? .8 : 2) * s; g.beginPath(); g.moveTo(x + Co(an) * r0, y + S(an) * r0); g.lineTo(x + Co(an) * R0 * .95 * ap, y + S(an) * R0 * .95 * ap); g.stroke(); }
    const NUM = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'], ig = seg(u, .58, .8);
    g.font = `700 ${14 * s}px serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (let i = 0; i < 12; i++) { const an = -PI / 2 + i / 12 * TAU, r = R0 * .7 * ap * (1 - ease(ig) * .9), px = x + Co(an) * r, py = y + S(an) * r; g.globalAlpha = A * ap * (1 - ig); g.fillStyle = '#ffe9c0'; g.fillText(NUM[i], px, py);
      if (ig > 0) { const L = 120 * s * bell(ig); for (let j = 0; j < 4; j++) dot(g, px, py - j * L * .25, (16 - j * 3) * s * bell(ig), j ? col : '#fff3c0', .7 * A); } }
    // 針（速く回って、止まる）
    const spin = u < .45 ? u * u * 90 : 9.1 + seg(u, .6, .85) * 3, hA = A * ap * (1 - ig * .8);
    for (const [L, w, sp] of [[R0 * .55, 5, 1], [R0 * .8, 3, 12]]) { const an = -PI / 2 + spin * sp; g.globalAlpha = hA; g.strokeStyle = '#fff3c0'; g.lineWidth = w * s; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Co(an) * L, y + S(an) * L); g.stroke(); if (u < .45) for (let k = 1; k < 6; k++) { const a2 = an - k * .12 * sp * .4; g.globalAlpha = hA * (1 - k / 6) * .4; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Co(a2) * L, y + S(a2) * L); g.stroke(); } }
    dot(g, x, y, 10 * s, '#ffffff', A * ap);
    // 業火の収束と爆発
    const bl = seg(u, .78, 1); if (bl > 0) { dot(g, x, y, 220 * s * out(bl), '#ff5a14', .6 * (1 - bl)); dot(g, x, y, 90 * s * (1 - bl), '#fff3c0', 1); ring(g, x, y, R0 * 1.6 * out(bl), 5 * s * (1 - bl), col, 1 - bl); for (let i = 0; i < 40; i++) { const an = R(sd, i) * TAU, p = fly(x, y, Co(an) * 500 * s, S(an) * 500 * s - 120 * s, bl * .7, 2.5, 700 * s); dot(g, p[0], p[1], (5 + R(sd, i, 1) * 6) * s * (1 - bl), i % 3 ? col : '#ff5a14', 1 - bl); } } }); };

// ===== 6 ネクロシェイド「魂の簒奪」：足元に影の沼→黒い手が這い上がり掴む→青白い魂が引き抜かれ、こちらへ吸い込まれる =====
SIG[6] = (g, u, o) => { const s = o.s, x = o.x, y = o.y, sd = 6, A = 1 - seg(u, .9, 1), gy = y + 70 * s, col = '#b67bff';
  dim(g, o, .45 * bell(u), '#050008');
  // 影の沼
  const pd = ease(seg(u, 0, .25)) * A; g.save(); g.globalAlpha = pd * .9; const gr = g.createRadialGradient(x, gy, 0, x, gy, 180 * s); gr.addColorStop(0, '#000000'); gr.addColorStop(.7, 'rgba(20,0,30,.8)'); gr.addColorStop(1, 'rgba(20,0,30,0)'); g.fillStyle = gr; g.beginPath(); g.ellipse(x, gy, 180 * s * pd, 40 * s * pd, 0, 0, TAU); g.fill(); g.restore();
  // 影の手
  const hr = seg(u, .15, .45), grab = seg(u, .45, .55), rel = seg(u, .75, .9);
  for (let i = 0; i < 7; i++) { const bx = x + (i - 3) * 34 * s, L = (110 + R(sd, i) * 70) * s * ease(hr) * (1 - rel), tx = lerp(bx, x + (i - 3) * 8 * s, grab), ty = gy - L; if (L <= 1) continue;
    g.save(); g.globalAlpha = .92 * A; g.fillStyle = '#0c0012'; g.strokeStyle = col; g.lineWidth = 1.2 * s; g.beginPath(); g.moveTo(bx - 9 * s, gy); for (let j = 0; j <= 10; j++) { const q = j / 10; g.lineTo(lerp(bx, tx, q) - 9 * s * (1 - q * .5) + S(q * 6 + u * 12 + i) * 6 * s, lerp(gy, ty, q)); } for (let f = 0; f < 4; f++) { const an = -PI / 2 + (f - 1.5) * .35 + grab * (f - 1.5) * -.25, fl = 22 * s; g.lineTo(tx + Co(an) * fl, ty + S(an) * fl); g.lineTo(tx + Co(an + .12) * fl * .4, ty + S(an + .12) * fl * .4); } for (let j = 10; j >= 0; j--) { const q = j / 10; g.lineTo(lerp(bx, tx, q) + 9 * s * (1 - q * .5) + S(q * 6 + u * 12 + i) * 6 * s, lerp(gy, ty, q)); } g.closePath(); g.fill(); g.stroke(); g.restore(); }
  add(g, () => { // 魂が抜かれてこちらへ
    const sk = seg(u, .5, .95); for (let i = 0; i < 26; i++) { const t0 = R(sd, i, 2) * .5, k = cl((sk - t0) / .5); if (k <= 0 || k >= 1) continue; const e = ease(k), cx = lerp(x, o.x0, .5) + (R(sd, i, 3) - .5) * 140 * s, cy = Math.min(y, o.y0) - 160 * s * (R(sd, i, 4) + .4), px = (1 - e) * (1 - e) * (x + (R(sd, i, 5) - .5) * 40 * s) + 2 * (1 - e) * e * cx + e * e * o.x0, py = (1 - e) * (1 - e) * y + 2 * (1 - e) * e * cy + e * e * o.y0;
      for (let j = 0; j < 6; j++) { const k2 = Math.max(0, k - j * .03), e2 = ease(k2), qx = (1 - e2) * (1 - e2) * x + 2 * (1 - e2) * e2 * cx + e2 * e2 * o.x0, qy = (1 - e2) * (1 - e2) * y + 2 * (1 - e2) * e2 * cy + e2 * e2 * o.y0; dot(g, qx, qy, (9 - j) * s, j ? '#6a8aff' : '#e8f0ff', .5 * (1 - j / 6) * bell(k)); }
      dot(g, px, py, 5 * s, '#ffffff', bell(k)); }
    const dr = seg(u, .55, .85); if (dr > 0) { for (let j = 0; j < 3; j++) { const k = cl(dr * 1.4 - j * .2); ring(g, x, y, 140 * s * (1 - k), 2 * s, col, bell(k) * A, .8); } dot(g, x, y, 70 * s * bell(dr), '#3a1a6a', .5); }
    const ab = seg(u, .85, 1); if (ab > 0) { dot(g, o.x0, o.y0, 90 * s * bell(ab), '#8a9aff', .7); ring(g, o.x0, o.y0, 80 * s * out(ab), 2 * s, '#e8f0ff', 1 - ab); } }); };

// ===== 8 シルフィ「妖精のいやし」：葉の竜巻が敵を包む→葉が花びらに変わって舞い上がり→味方に光の花と鱗粉が降る =====
SIG[8] = (g, u, o) => { const s = o.s, x = o.x, y = o.y, sd = 8, A = 1 - seg(u, .9, 1);
  const tw = seg(u, 0, .6), tf = 1 - seg(u, .55, .7);
  for (let i = 0; i < 110; i++) { const h = R(sd, i), an = R(sd, i, 1) * TAU + u * (9 + h * 5), r = (30 + h * 90) * s * ease(tw), lx = x + Co(an) * r, ly = y + 70 * s - h * 230 * s + S(an) * r * .25, depth = S(an); leaf(g, lx, ly, (10 + R(sd, i, 2) * 9) * s, an + u * 8, depth > 0 ? '#c8ff8a' : '#3a9a2a', '#1a6a1a', tf * A * (depth > 0 ? 1 : .55)); }
  add(g, () => { if (tf > 0) for (let j = 0; j < 7; j++) { const yy = y + 70 * s - j * 34 * s, rr = (30 + j * 14) * s * ease(tw); g.globalAlpha = .35 * tf * A; g.strokeStyle = '#e0ffc0'; g.lineWidth = 1.4 * s; g.beginPath(); g.ellipse(x, yy, rr, rr * .22, 0, u * 20 + j, u * 20 + j + 4.2); g.stroke(); }
    for (let i = 0; i < 40; i++) { const an = R(sd, i, 3) * TAU + u * 12, r = (40 + R(sd, i, 4) * 60) * s, ph = (u * 2 + R(sd, i, 5)) % 1; glint(g, x + Co(an) * r, y + 60 * s - ph * 220 * s, (2 + R(sd, i, 6) * 3) * s, '#f0ffd0', tf * bell(ph) * A, ph * 6); }
    const hk = seg(u, .25, .5); if (hk > 0 && hk < 1) { dot(g, x, y, 100 * s * bell(hk), '#8be36b', .4); }
    // 花びらが味方へ
    const fl = seg(u, .5, 1), cx = o.x0, cy = o.y0; if (fl > 0) { for (let i = 0; i < 50; i++) { const t0 = R(sd, i, 7) * .4, k = cl((fl - t0) / .6); if (k <= 0) continue; const e = ease(k), sx = x + (R(sd, i, 8) - .5) * 100 * s, sy = y - 40 * s, tx = cx + (R(sd, i, 9) - .5) * 240 * s, ty = cy - 120 * s + R(sd, i, 10) * 140 * s, px = lerp(sx, tx, e), py = lerp(sy, ty, e) - S(e * PI) * 120 * s;
        g.save(); g.globalAlpha = bell(k) * .9; g.translate(px, py); g.rotate(u * 6 + i); g.fillStyle = i % 2 ? '#ffd0f0' : '#fff6c0'; for (let p = 0; p < 5; p++) { g.rotate(TAU / 5); g.beginPath(); g.ellipse(0, -4 * s, 2.4 * s, 4.2 * s, 0, 0, TAU); g.fill(); } g.restore(); dot(g, px, py, 6 * s, '#ffffff', .5 * bell(k)); }
      const bloom = seg(u, .7, 1); for (let j = 0; j < 3; j++) { const k = cl(bloom * 1.3 - j * .15); ring(g, cx, cy + 40 * s, 140 * s * out(k), 2.5 * s, j % 2 ? '#ffd0f0' : '#b8ff6a', bell(k), .35); } dot(g, cx, cy, 130 * s * bell(bloom), '#b8ff6a', .3); } }); };

// ===== 9 ペンギュラス「皇帝の号令」：玉座の王冠が輝く→金の旗と光の行進→氷の柱が一列に並んで突き上げ、号令の波紋 =====
SIG[9] = (g, u, o) => { const s = o.s, x = o.x, y = o.y, sd = 9, A = 1 - seg(u, .9, 1), cx = o.x0, cy = o.y0 - 110 * s, cr = ease(seg(u, 0, .3)), col = '#ffd23f';
  dim(g, o, .3 * bell(u), '#020818');
  add(g, () => { // 後光
    g.save(); g.translate(cx, cy); g.rotate(u * .8); for (let i = 0; i < 16; i++) { const an = i / 16 * TAU, L = 260 * s * cr * A; const gr = g.createLinearGradient(0, 0, Co(an) * L, S(an) * L); gr.addColorStop(0, rgba('#fffbe0', .5)); gr.addColorStop(1, rgba(col, 0)); g.fillStyle = gr; g.beginPath(); g.moveTo(0, 0); g.lineTo(Co(an - .07) * L, S(an - .07) * L); g.lineTo(Co(an + .07) * L, S(an + .07) * L); g.closePath(); g.fill(); } g.restore(); });
  // 王冠
  g.save(); g.globalAlpha = A * cr; g.translate(cx, cy - (1 - back(cr)) * 40 * s); const cw = 48 * s, ch = 30 * s; const gg = g.createLinearGradient(0, -ch, 0, ch * .6); gg.addColorStop(0, '#fff6b0'); gg.addColorStop(1, '#c88a00'); g.fillStyle = gg; g.strokeStyle = '#6a4200'; g.lineWidth = 1.4 * s; g.beginPath(); g.moveTo(-cw, ch * .5); g.lineTo(-cw, -ch * .2); g.lineTo(-cw * .5, ch * .05); g.lineTo(0, -ch); g.lineTo(cw * .5, ch * .05); g.lineTo(cw, -ch * .2); g.lineTo(cw, ch * .5); g.closePath(); g.fill(); g.stroke(); for (const [gx, gc] of [[-cw * .55, '#3fa9ff'], [0, '#ff4a6a'], [cw * .55, '#3fa9ff']]) { g.fillStyle = gc; g.beginPath(); g.arc(gx, ch * .25, 5 * s, 0, TAU); g.fill(); } g.restore();
  add(g, () => { for (let i = 0; i < 6; i++) glint(g, cx + (R(sd, i) - .5) * 110 * s, cy + (R(sd, i, 1) - .5) * 60 * s, (6 + R(sd, i, 2) * 8) * s * (.5 + .5 * S(u * 20 + i)), '#ffffff', A * cr, u * 3 + i);
    // 氷の柱が並ぶ
    const N = 7; for (let i = 0; i < N; i++) { const t = (i + 1) / N, t0 = .3 + i * .055, k = seg(u, t0, t0 + .1), f = 1 - seg(u, .82, .95); if (k <= 0) continue; const px = lerp(o.x0 + 30 * s, x, t), py = lerp(o.y0 + 60 * s, y + 70 * s, t), H = (60 + t * 90) * s * back(k), w = (12 + t * 10) * s;
      g.globalAlpha = .9 * f; const gr = g.createLinearGradient(px - w, 0, px + w, 0); gr.addColorStop(0, 'rgba(120,200,255,.5)'); gr.addColorStop(.5, 'rgba(240,252,255,.95)'); gr.addColorStop(1, 'rgba(60,140,255,.5)'); g.fillStyle = gr; g.beginPath(); g.moveTo(px - w, py); g.lineTo(px - w * .7, py - H * .8); g.lineTo(px, py - H); g.lineTo(px + w * .7, py - H * .8); g.lineTo(px + w, py); g.closePath(); g.fill(); g.strokeStyle = '#ffffff'; g.lineWidth = 1 * s; g.stroke(); g.beginPath(); g.moveTo(px, py); g.lineTo(px, py - H); g.stroke();
      if (k < 1) for (let j = 0; j < 6; j++) { const an = -PI / 2 + (R(sd, i * 6 + j, 3) - .5) * 2, p = fly(px, py - H * .3, Co(an) * 220 * s, S(an) * 220 * s, k * .5, 2, 500 * s); dot(g, p[0], p[1], 2.4 * s, '#e0f6ff', 1 - k); } }
    const cm = seg(u, .72, 1); for (let j = 0; j < 3; j++) { const k = cl(cm * 1.4 - j * .2); if (k > 0 && k < 1) { ring(g, x, y + 30 * s, 260 * s * out(k), 4 * s * (1 - k), col, 1 - k, .5); ring(g, x, y + 30 * s, 260 * s * out(k), 1 * s, '#ffffff', 1 - k, .5); } } dot(g, x, y, 130 * s * bell(cm), col, .4); }); };

// ===== 11 ロックバド「大地の怒り」：地割れが走る→岩の柱が次々突き上がり、苔とつるが巻きつく→岩が砕け散る =====
SIG[11] = (g, u, o) => { const s = o.s, x = o.x, y = o.y, sd = 11, A = 1 - seg(u, .9, 1), gy = y + 70 * s;
  // 地割れ
  const cr = seg(u, 0, .35); if (cr > 0) { g.save(); g.globalAlpha = A; for (let i = 0; i < 5; i++) { const p = jag(o.x0, o.y0 + 60 * s, x + (i - 2) * 60 * s, gy + (R(sd, i) - .5) * 20 * s, 5, 24 * s, i * 3 + 11), n = Math.max(2, Math.floor(p.length * ease(cr))); g.strokeStyle = '#1a0e04'; g.lineWidth = 4 * s; g.beginPath(); for (let j = 0; j < n; j++) j ? g.lineTo(p[j][0], p[j][1]) : g.moveTo(p[j][0], p[j][1]); g.stroke(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = '#ff9a3a'; g.lineWidth = 1.2 * s; g.stroke(); g.globalCompositeOperation = 'source-over'; } g.restore(); }
  // 岩の柱
  const P = [[-1.1, .38], [-.55, .44], [0, .5], [.55, .44], [1.1, .38], [-.3, .58], [.3, .6]];
  P.forEach(([dx, t0], i) => { const k = seg(u, t0, t0 + .1), f = 1 - seg(u, .8, .9); if (k <= 0 || f <= 0) return; const px = x + dx * 90 * s, H = (90 + R(sd, i, 1) * 80) * s * back(k), w = (22 + R(sd, i, 2) * 12) * s;
    g.save(); g.globalAlpha = f; const gr = g.createLinearGradient(px - w, 0, px + w, 0); gr.addColorStop(0, '#5a4a32'); gr.addColorStop(.45, '#b09468'); gr.addColorStop(1, '#3a2e1e'); g.fillStyle = gr; g.beginPath(); g.moveTo(px - w, gy); g.lineTo(px - w * .8, gy - H * .7); g.lineTo(px - w * .2, gy - H); g.lineTo(px + w * .5, gy - H * .9); g.lineTo(px + w, gy - H * .5); g.lineTo(px + w * .9, gy); g.closePath(); g.fill(); g.strokeStyle = '#2a1e0e'; g.lineWidth = 1.4 * s; g.stroke();
    g.strokeStyle = 'rgba(40,28,14,.7)'; g.lineWidth = 1 * s; g.beginPath(); g.moveTo(px - w * .4, gy - H * .2); g.lineTo(px, gy - H * .5); g.lineTo(px - w * .2, gy - H * .8); g.stroke();
    // つる
    const vk = seg(u, t0 + .08, t0 + .3); g.strokeStyle = '#3ad01a'; g.lineWidth = 2 * s; g.beginPath(); for (let j = 0; j <= 20 * vk; j++) { const q = j / 20; const vx = px + S(q * 12 + i) * w * .9, vy = gy - q * H * .95; j ? g.lineTo(vx, vy) : g.moveTo(vx, vy); } g.stroke(); for (let j = 0; j < 5 * vk; j++) { const q = (j + .5) / 5; leaf(g, px + S(q * 12 + i) * w * .9, gy - q * H * .95, 6 * s, q * 5 + i, '#b8ff6a', '#2a8a1a', f); } g.restore();
    if (k < 1) for (let j = 0; j < 5; j++) { const an = -PI / 2 + (R(sd, i * 5 + j, 3) - .5) * 1.6, p = fly(px, gy - H, Co(an) * 260 * s, S(an) * 260 * s, k * .6, 1.5, 900 * s); shard(g, p[0], p[1], (4 + R(sd, i, j) * 4) * s, u * 10 + j, '#8a7452', '#3a2e1e', 1 - k, i * 5 + j); } });
  // 砕け散る
  const br = seg(u, .8, 1); if (br > 0) { for (let i = 0; i < 46; i++) { const an = -PI / 2 + (R(sd, i, 5) - .5) * 2.6, v = (200 + R(sd, i, 6) * 360) * s, p = fly(x + (R(sd, i, 7) - .5) * 160 * s, gy - 60 * s, Co(an) * v, S(an) * v, br * .8, 1.2, 1100 * s); shard(g, p[0], p[1], (5 + R(sd, i, 8) * 8) * s, u * 12 + i, '#9a8460', '#3a2e1e', 1 - br, i); }
    for (let i = 0; i < 10; i++) fog(g, x + (R(sd, i, 9) - .5) * 260 * s, gy - 20 * s - br * 60 * s * R(sd, i, 10), (40 + br * 60) * s, '#a89070', .5 * (1 - br)); }
  add(g, () => { const sh = seg(u, .45, .7); if (sh > 0 && sh < 1) { ring(g, x, gy, 240 * s * out(sh), 4 * s, '#ffd08a', 1 - sh, .25); dot(g, x, gy, 120 * s * bell(sh), '#ff9a3a', .4); } }); };

// ===== 13 マネキ丸「大福招き」：「福」の金印が押される→小判が噴水のように舞う→紅白の紙吹雪と縁起の光輪 =====
SIG[13] = (g, u, o) => { const s = o.s, sd = 13, A = 1 - seg(u, .9, 1), cx = o.x0, cy = o.y0 - 60 * s, st = seg(u, .05, .25);
  add(g, () => { g.save(); g.translate(cx, cy); g.rotate(u * 1.5); for (let i = 0; i < 24; i++) { const an = i / 24 * TAU, L = 300 * s * ease(seg(u, 0, .3)) * A; g.globalAlpha = .12 * A * (1 - seg(u, .6, .9) * .6); g.fillStyle = i % 2 ? '#ffd23f' : '#ff4a4a'; g.beginPath(); g.moveTo(0, 0); g.lineTo(Co(an - .06) * L, S(an - .06) * L); g.lineTo(Co(an + .06) * L, S(an + .06) * L); g.closePath(); g.fill(); } g.restore(); });
  // 金印「福」
  if (st > 0) { const sc = st < 1 ? 2.2 - 1.2 * easeIn(st) : 1 + .04 * S(u * 30), a = A * (st < 1 ? st : 1) * (1 - seg(u, .7, .85)); g.save(); g.globalAlpha = a; g.translate(cx, cy - 70 * s); g.scale(sc, sc); g.rotate(-.08); const r = 34 * s; g.fillStyle = '#c81e1e'; g.strokeStyle = '#ffd23f'; g.lineWidth = 3 * s; g.beginPath(); g.rect(-r, -r, r * 2, r * 2); g.fill(); g.stroke(); g.lineWidth = 1 * s; g.strokeRect(-r * .84, -r * .84, r * 1.68, r * 1.68); g.fillStyle = '#ffe9a0'; g.font = `900 ${40 * s}px serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('福', 0, 2 * s); g.restore();
    if (st >= 1) add(g, () => { const k = seg(u, .25, .5); ring(g, cx, cy - 70 * s, 140 * s * out(k), 3 * s, '#ffd23f', 1 - k); dot(g, cx, cy - 70 * s, 100 * s * (1 - k), '#ffd23f', .5 * (1 - k)); }); }
  // 小判の噴水
  for (let i = 0; i < 46; i++) { const t0 = .2 + R(sd, i) * .45, k = seg(u, t0, t0 + .4); if (k <= 0 || k >= 1) continue; const an = -PI / 2 + (R(sd, i, 1) - .5) * 1.7, v = (380 + R(sd, i, 2) * 260) * s, p = fly(cx, cy, Co(an) * v, S(an) * v, k * 1.1, .5, 1100 * s); coin(g, p[0], p[1], (6 + R(sd, i, 3) * 4) * s, u * 20 + i, A * (1 - seg(k, .8, 1)));
    if (R(sd, i, 4) > .6) add(g, () => glint(g, p[0], p[1], 8 * s, '#ffffff', bell(k * 3 % 1) * A, u * 5)); }
  // 紙吹雪
  for (let i = 0; i < 60; i++) { const ph = (u * 1.3 + R(sd, i, 5)) % 1, px = R(sd, i, 6) * o.W + S(ph * 8 + i) * 20 * s, py = -20 + ph * o.H * .9, fa = A * seg(u, .3, .5) * bell(ph); if (fa <= 0) continue; g.save(); g.globalAlpha = fa; g.translate(px, py); g.rotate(ph * 10 + i); g.scale(1, Co(ph * 14 + i)); g.fillStyle = i % 3 === 0 ? '#ffffff' : i % 3 === 1 ? '#ff3a3a' : '#ffd23f'; g.fillRect(-4 * s, -2.5 * s, 8 * s, 5 * s); g.restore(); }
  add(g, () => { const hl = seg(u, .55, 1); for (let j = 0; j < 3; j++) { const k = cl(hl * 1.4 - j * .2); ring(g, cx, cy + 60 * s, 160 * s * out(k), 2.5 * s, j % 2 ? '#ff6a6a' : '#ffd23f', bell(k) * A, .35); } }); };

// ===== 14 ミミクロス「宝物庫の罠」：鎖が敵を縛る→巨大な宝箱の口が上下から噛み砕く→宝石と金貨が飛び散る =====
SIG[14] = (g, u, o) => { const s = o.s, x = o.x, y = o.y, sd = 14, A = 1 - seg(u, .9, 1), col = '#e07bff';
  dim(g, o, .4 * bell(u), '#080208');
  // 鎖
  const ch = seg(u, .05, .35), cf = 1 - seg(u, .6, .7); if (ch > 0 && cf > 0) { for (let c = 0; c < 4; c++) { const an = c / 4 * TAU + .4, sx = x + Co(an) * 320 * s, sy = y + S(an) * 220 * s, n = 16; for (let i = 0; i < n * ease(ch); i++) { const q = i / n, px = lerp(sx, x, q), py = lerp(sy, y, q) + S(q * PI) * 30 * s; g.save(); g.globalAlpha = cf * A; g.translate(px, py); g.rotate(Math.atan2(y - sy, x - sx) + (i % 2) * PI / 2); g.strokeStyle = '#c8b8d8'; g.lineWidth = 2.4 * s; g.beginPath(); g.ellipse(0, 0, 8 * s, 4.5 * s, 0, 0, TAU); g.stroke(); g.strokeStyle = '#ffffff'; g.lineWidth = .8 * s; g.beginPath(); g.ellipse(-1 * s, -1 * s, 6 * s, 3 * s, 0, PI, TAU); g.stroke(); g.restore(); } } }
  // 大口
  const op = seg(u, .25, .45), cls = seg(u, .45, .55), jf = 1 - seg(u, .72, .85), gap = (150 * ease(op) * (1 - easeIn(cls)) + 6) * s, W2 = 210 * s;
  if (op > 0 && jf > 0) for (const sg of [-1, 1]) { const ey = y + sg * gap; g.save(); g.globalAlpha = jf * A; const gr = g.createLinearGradient(0, ey, 0, ey + sg * 90 * s); gr.addColorStop(0, '#5a2a0a'); gr.addColorStop(1, '#2a1004'); g.fillStyle = gr; g.beginPath(); g.moveTo(x - W2, ey); g.lineTo(x + W2, ey); g.lineTo(x + W2, ey + sg * 90 * s); g.lineTo(x - W2, ey + sg * 90 * s); g.closePath(); g.fill(); g.fillStyle = '#d8a83a'; g.fillRect(x - W2, ey + sg * 8 * s - 4 * s, W2 * 2, 8 * s); g.fillRect(x - 14 * s, ey + sg * 20 * s - 12 * s, 28 * s, 24 * s);
    g.fillStyle = '#fff6e8'; g.strokeStyle = '#8a7a6a'; g.lineWidth = 1 * s; for (let i = 0; i < 12; i++) { const tx = x - W2 + (i + .5) / 12 * W2 * 2, tl = (18 + (i % 3) * 8) * s; g.beginPath(); g.moveTo(tx - 9 * s, ey); g.lineTo(tx, ey - sg * tl); g.lineTo(tx + 9 * s, ey); g.closePath(); g.fill(); g.stroke(); } g.restore(); }
  add(g, () => { if (op > 0 && cls < 1) dot(g, x, y, 80 * s * ease(op), col, .3 * A * (.6 + .4 * S(u * 40)));
    const bt = seg(u, .55, 1); if (bt > 0) { dot(g, x, y, 200 * s * out(bt), col, .6 * (1 - bt)); dot(g, x, y, 70 * s * (1 - bt), '#ffffff', 1); ring(g, x, y, 260 * s * out(bt), 4 * s * (1 - bt), col, 1 - bt, .6);
      for (let i = 0; i < 30; i++) { const an = R(sd, i) * TAU, v = (260 + R(sd, i, 1) * 300) * s, p = fly(x, y, Co(an) * v, S(an) * v - 200 * s, bt * .9, 1.5, 900 * s), gc = ['#ff4a8a', '#3fa9ff', '#6aff8a', '#ffd23f', '#e07bff'][i % 5]; g.save(); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1 - bt; g.translate(p[0], p[1]); g.rotate(u * 12 + i); g.fillStyle = gc; g.beginPath(); g.moveTo(0, -7 * s); g.lineTo(5 * s, 0); g.lineTo(0, 7 * s); g.lineTo(-5 * s, 0); g.closePath(); g.fill(); g.fillStyle = 'rgba(255,255,255,.7)'; g.beginPath(); g.moveTo(0, -7 * s); g.lineTo(2 * s, -1 * s); g.lineTo(-2 * s, -1 * s); g.fill(); g.restore(); glint(g, p[0], p[1], 6 * s, '#ffffff', (1 - bt) * .8, u * 9 + i); } } });
  const bt2 = seg(u, .55, 1); for (let i = 0; i < 20; i++) { const an = R(sd, i, 3) * TAU, v = (220 + R(sd, i, 4) * 260) * s, p = fly(x, y, Co(an) * v, S(an) * v - 260 * s, bt2 * .9, 1.4, 1000 * s); coin(g, p[0], p[1], 6 * s, u * 25 + i, bt2 > 0 ? 1 - bt2 : 0); } };

// ===== 17 マッシュ「毒胞子の嵐」：敵のまわりに毒キノコが一斉に生える→傘がはじけて胞子の雲→渦を巻く毒の嵐と泡 =====
SIG[17] = (g, u, o) => { const s = o.s, x = o.x, y = o.y, sd = 17, A = 1 - seg(u, .9, 1), gy = y + 70 * s, c1 = '#c9ff6a', c2 = '#b06aff';
  const M = 9; for (let i = 0; i < M; i++) { const t0 = .05 + i * .03, k = seg(u, t0, t0 + .15), pop = seg(u, .35 + i * .02, .42 + i * .02); if (k <= 0 || pop >= 1) continue; const px = x + (i - (M - 1) / 2) * 34 * s + (R(sd, i) - .5) * 14 * s, H = (30 + R(sd, i, 1) * 26) * s * back(k), cw = (18 + R(sd, i, 2) * 10) * s * (1 + pop * .6);
    g.save(); g.globalAlpha = A * (1 - pop); g.fillStyle = '#f0e8d0'; g.fillRect(px - 4 * s, gy - H, 8 * s, H); const gr = g.createRadialGradient(px, gy - H, 0, px, gy - H, cw); gr.addColorStop(0, i % 2 ? '#d86aff' : '#9aff4a'); gr.addColorStop(1, i % 2 ? '#5a1a8a' : '#2a6a0a'); g.fillStyle = gr; g.beginPath(); g.ellipse(px, gy - H, cw, cw * .6, 0, PI, 0); g.closePath(); g.fill(); g.fillStyle = 'rgba(255,255,255,.8)'; for (let j = 0; j < 4; j++) { g.beginPath(); g.arc(px + (j - 1.5) * cw * .4, gy - H - cw * (.2 + (j % 2) * .15), 2.4 * s, 0, TAU); g.fill(); } g.restore(); }
  // 胞子の雲
  const cl0 = seg(u, .38, .6), cf = 1 - seg(u, .85, 1); if (cl0 > 0) for (let i = 0; i < 22; i++) { const an = R(sd, i, 3) * TAU + u * 2, r = (40 + R(sd, i, 4) * 120) * s * ease(cl0); fog(g, x + Co(an) * r, y + 20 * s + S(an) * r * .5 - cl0 * 30 * s, (40 + R(sd, i, 5) * 40) * s, i % 2 ? '#5a8a1a' : '#5a2a8a', .45 * cf); }
  add(g, () => { const sw = seg(u, .38, 1); if (sw > 0) for (let i = 0; i < 140; i++) { const h = R(sd, i, 6), an = R(sd, i, 7) * TAU + u * (6 + h * 6), r = (20 + h * 160) * s * ease(sw), ph = (u * 1.5 + R(sd, i, 8)) % 1; dot(g, x + Co(an) * r, y + 40 * s - ph * 200 * s + S(an) * r * .3, (1.5 + R(sd, i, 9) * 2.5) * s, i % 3 ? c1 : c2, cf * .9 * bell(ph)); }
    for (let i = 0; i < 18; i++) { const t0 = .45 + R(sd, i, 10) * .4, k = seg(u, t0, t0 + .12); if (k <= 0 || k >= 1) continue; const bx = x + (R(sd, i, 11) - .5) * 200 * s, by = y + (R(sd, i, 12) - .5) * 120 * s, br = (6 + R(sd, i, 13) * 10) * s; if (k < .8) { ring(g, bx, by, br * ease(k / .8), 1.2 * s, c1, .9); dot(g, bx - br * .3, by - br * .3, br * .3, '#ffffff', .8); } else { for (let j = 0; j < 6; j++) { const an = j / 6 * TAU; streak(g, bx + Co(an) * br * 1.2, by + S(an) * br * 1.2, Co(an) * 4 * s, S(an) * 4 * s, c1, 1 * s, (1 - k) * 5); } } }
    const hit = seg(u, .5, .75); if (hit > 0 && hit < 1) { dot(g, x, y, 140 * s * bell(hit), c2, .35); ring(g, x, y, 200 * s * out(hit), 3 * s, c1, 1 - hit, .5); } }); };

// ===== 18 ピコ「オービタル・ストライク」：照準が敵をロックオン→宇宙から細いガイド光→極太の衛星レーザーが降り注ぐ→六角の衝撃波とデータ片 =====
SIG[18] = (g, u, o) => { const s = o.s, x = o.x, y = o.y, sd = 18, A = 1 - seg(u, .9, 1), col = '#44ccff', lk = seg(u, 0, .3);
  dim(g, o, .4 * bell(u), '#000814');
  add(g, () => { // 照準
    const rr = lerp(140, 56, ease(lk)) * s, rot = lk < 1 ? (1 - ease(lk)) * 3 : 0, la = A * (1 - seg(u, .55, .65)); g.save(); g.translate(x, y); g.rotate(rot); g.strokeStyle = lk >= 1 ? '#ff4a5a' : col; g.lineWidth = 2 * s; g.globalAlpha = la; for (let i = 0; i < 4; i++) { g.rotate(PI / 2); g.beginPath(); g.moveTo(rr, -rr * .45); g.lineTo(rr, -rr); g.lineTo(rr * .45, -rr); g.stroke(); } g.lineWidth = 1 * s; g.beginPath(); g.arc(0, 0, rr * .6, 0, TAU); g.stroke(); for (let i = 0; i < 4; i++) { g.rotate(PI / 2); g.beginPath(); g.moveTo(rr * .2, 0); g.lineTo(rr * .5, 0); g.stroke(); } g.restore();
    g.globalAlpha = la; g.fillStyle = lk >= 1 ? '#ff8a9a' : col; g.font = `700 ${10 * s}px monospace`; g.textAlign = 'left'; g.fillText(lk >= 1 ? 'LOCK ON' : 'TRACKING' + '.'.repeat(Math.floor(u * 20) % 4), x + rr + 6 * s, y - rr * .6); g.fillText(`X ${(x | 0)}  Y ${(y | 0)}`, x + rr + 6 * s, y - rr * .6 + 12 * s);
    for (let i = 0; i < 6; i++) { g.globalAlpha = la * .5; g.fillRect(x + rr + 6 * s, y - rr * .6 + 20 * s + i * 4 * s, (20 + R(sd, i + Math.floor(u * 15)) * 40) * s, 1.5 * s); }
    // ガイド光
    const gl = seg(u, .3, .45); if (gl > 0 && u < .5) { g.globalAlpha = .8 * gl; g.strokeStyle = '#ffffff'; g.lineWidth = 1.2 * s; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, y); g.stroke(); dot(g, x, y, 20 * s * gl, col, .8); }
    // 極太レーザー
    const bm = seg(u, .45, .5), bf = 1 - seg(u, .8, .92); if (bm > 0 && bf > 0) { const w = 46 * s * ease(bm) * bf * (1 + .1 * S(u * 90)); for (const [ww, c, a] of [[3.2, col, .45], [1.6, col, .8], [.7, '#e8faff', 1], [.28, '#ffffff', 1]]) { const hw = w * ww, gr = g.createLinearGradient(x - hw, 0, x + hw, 0); gr.addColorStop(0, rgba(c, 0)); gr.addColorStop(.5, rgba(c, a * A)); gr.addColorStop(1, rgba(c, 0)); g.globalAlpha = 1; g.fillStyle = gr; g.fillRect(x - hw, 0, hw * 2, y); }
      for (let i = 0; i < 20; i++) { const ph = (u * 4 + i / 20) % 1; g.globalAlpha = .6 * A * bf; g.fillStyle = '#ffffff'; g.fillRect(x - w, y * ph, w * 2, 1.2 * s); }
      dot(g, x, y, 130 * s * bf, col, .8); dot(g, x, y, 60 * s * bf, '#ffffff', 1);
      for (let i = 0; i < 3; i++) { const k = ((u - .5) * 4 + i / 3) % 1; g.globalAlpha = (1 - k) * bf; g.strokeStyle = col; g.lineWidth = 2 * s; hexPath(g, x, y, 60 * s + k * 200 * s, PI / 6); g.stroke(); }
      for (let i = 0; i < 40; i++) { const k = ((u - .5) * 3 + R(sd, i)) % 1, an = R(sd, i, 1) * TAU, v = (120 + R(sd, i, 2) * 200) * s; g.globalAlpha = (1 - k) * bf; g.fillStyle = i % 2 ? col : '#ffffff'; const sz = (3 + R(sd, i, 3) * 4) * s; g.fillRect(x + Co(an) * v * k - sz / 2, y + S(an) * v * k * .6 - sz / 2, sz, sz); } }
    const ex = seg(u, .85, 1); if (ex > 0) { ring(g, x, y, 260 * s * out(ex), 4 * s, col, 1 - ex, .5); dot(g, x, y, 200 * s * (1 - ex), col, .4 * (1 - ex)); } }); };

// ===== 20 ガルムンド「鬼神の一撃」：「鬼」の字が燃え上がる→金棒の巨大な振り下ろし→地面が陥没、放射状のひびから火柱 =====
SIG[20] = (g, u, o) => { const s = o.s, x = o.x, y = o.y, sd = 20, A = 1 - seg(u, .9, 1), gy = y + 70 * s, col = '#ff6a1a';
  dim(g, o, .4 * bell(u), '#0a0200');
  // 鬼の字
  const kj = seg(u, 0, .2), kf = 1 - seg(u, .35, .45); if (kj > 0 && kf > 0) { g.save(); g.globalAlpha = kf * A * ease(kj); g.translate(x, y - 150 * s); g.scale(1.6 - .6 * ease(kj), 1.6 - .6 * ease(kj)); g.font = `900 ${110 * s}px serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = 'rgba(0,0,0,.6)'; g.fillText('鬼', 4 * s, 4 * s); g.fillStyle = '#ff3a1a'; g.fillText('鬼', 0, 0); g.globalCompositeOperation = 'lighter'; g.fillStyle = 'rgba(255,200,80,.6)'; g.fillText('鬼', 0, -2 * s); g.restore();
    add(g, () => { for (let i = 0; i < 30; i++) { const ph = (u * 3 + R(sd, i)) % 1; dot(g, x + (R(sd, i, 1) - .5) * 120 * s, y - 120 * s - ph * 100 * s, 5 * s * (1 - ph), i % 2 ? col : '#ffd08a', kf * bell(ph)); } }); }
  // 金棒の振り下ろし
  const sw = seg(u, .3, .42), sf = 1 - seg(u, .45, .6); if (sw > 0 && sf > 0) { const px = x - 40 * s, py = y - 230 * s, a0 = -2.6, a1 = -.2, an = lerp(a0, a1, easeIn(sw)), L = 230 * s;
    add(g, () => { g.globalAlpha = .7 * sf; g.fillStyle = col; g.beginPath(); g.moveTo(px, py); g.arc(px, py, L * 1.05, a0, an); g.arc(px, py, L * .4, an, a0, true); g.closePath(); g.fill(); g.globalAlpha = sf; g.strokeStyle = '#fff3c0'; g.lineWidth = 3 * s; g.beginPath(); g.arc(px, py, L * 1.02, Math.max(a0, an - .6), an); g.stroke(); });
    g.save(); g.globalAlpha = sf; g.translate(px, py); g.rotate(an); g.fillStyle = '#3a3036'; g.beginPath(); g.moveTo(L * .3, -6 * s); g.lineTo(L * 1.05, -16 * s); g.lineTo(L * 1.08, 16 * s); g.lineTo(L * .3, 6 * s); g.closePath(); g.fill(); g.fillStyle = '#c8c0b8'; for (let i = 0; i < 6; i++) { const q = .5 + i * .1; g.beginPath(); g.arc(L * q, (i % 2 ? -1 : 1) * 10 * s * q, 3.5 * s, 0, TAU); g.fill(); } g.restore(); }
  // 陥没と火柱
  const sm = seg(u, .42, 1); if (sm > 0) { g.save(); g.globalAlpha = A * .85; const gr = g.createRadialGradient(x, gy, 0, x, gy, 170 * s); gr.addColorStop(0, '#000000'); gr.addColorStop(.6, 'rgba(40,10,0,.7)'); gr.addColorStop(1, 'rgba(40,10,0,0)'); g.fillStyle = gr; g.beginPath(); g.ellipse(x, gy, 170 * s * out(cl(sm * 3)), 40 * s * out(cl(sm * 3)), 0, 0, TAU); g.fill(); g.restore();
    add(g, () => { for (let i = 0; i < 10; i++) { const an = PI + i / 9 * PI + (R(sd, i, 2) - .5) * .2, L = 220 * s * out(cl(sm * 2.5)), p = jag(x, gy, x + Co(an) * L, gy - S(an) * L * .22, 4, 12 * s, i * 7), fl = 1 - seg(u, .8, 1); g.globalAlpha = fl; g.strokeStyle = '#ff9a3a'; g.lineWidth = 2.4 * s; g.beginPath(); p.forEach((q, j) => j ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.stroke();
        const ek = seg(u, .5 + i * .02, .8 + i * .02); if (ek > 0 && ek < 1) { const ex = p[p.length - 1][0], ey = p[p.length - 1][1], H = 160 * s * bell(ek); for (let j = 0; j < 8; j++) dot(g, ex + S(u * 30 + j) * 5 * s, ey - j / 8 * H, (16 - j * 1.4) * s, j < 2 ? '#fff3c0' : j < 5 ? col : '#8a1a04', .7 * bell(ek)); } }
      const im = seg(u, .42, .6); if (im < 1) { dot(g, x, gy - 20 * s, 220 * s * out(im), col, .7 * (1 - im)); dot(g, x, gy - 20 * s, 80 * s * (1 - im), '#ffffff', 1); ring(g, x, gy, 300 * s * out(im), 6 * s * (1 - im), '#ffd08a', 1 - im, .3); } });
    for (let i = 0; i < 34; i++) { const an = -PI / 2 + (R(sd, i, 4) - .5) * 2.4, v = (300 + R(sd, i, 5) * 400) * s, p = fly(x, gy, Co(an) * v, S(an) * v, sm * .9, 1.2, 1200 * s); shard(g, p[0], p[1], (4 + R(sd, i, 6) * 6) * s, u * 10 + i, '#6a4a32', '#2a1a0a', 1 - seg(sm, .6, 1), i); }
    for (let i = 0; i < 8; i++) fog(g, x + (R(sd, i, 7) - .5) * 260 * s, gy - 30 * s - sm * 50 * s, (50 + sm * 50) * s, '#3a2a20', .45 * (1 - seg(u, .7, 1))); } };

// ===== 25 ぷるるん「ぷるぷるヒール」：巨大な水玉がぷるんと跳ねて敵にダイブ→大きな水しぶきと泡→味方に癒しの水の輪 =====
SIG[25] = (g, u, o) => { const s = o.s, x = o.x, y = o.y, sd = 25, A = 1 - seg(u, .9, 1), c1 = '#8fdcff';
  const jm = seg(u, .05, .32), bx = lerp(o.x0, x, ease(jm)), by = lerp(o.y0 - 40 * s, y, jm) - S(jm * PI) * 200 * s, sq = jm < 1 ? 1 + .15 * S(u * 40) : 1;
  if (jm > 0 && jm < 1) { const r = 44 * s; g.save(); g.translate(bx, by); g.rotate(Math.atan2(y - o.y0, x - o.x0) * .3); g.scale(sq, 1 / sq); const gr = g.createRadialGradient(-r * .3, -r * .35, r * .1, 0, 0, r); gr.addColorStop(0, 'rgba(255,255,255,.95)'); gr.addColorStop(.35, 'rgba(160,230,255,.85)'); gr.addColorStop(1, 'rgba(40,140,230,.75)'); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fill(); g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 1.5 * s; g.stroke(); g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.ellipse(-r * .35, -r * .45, r * .25, r * .14, -.6, 0, TAU); g.fill(); g.restore();
    add(g, () => { for (let i = 0; i < 10; i++) { const k = Math.max(0, jm - i * .025), tx = lerp(o.x0, x, ease(k)), ty = lerp(o.y0 - 40 * s, y, k) - S(k * PI) * 200 * s; dot(g, tx, ty, (14 - i) * s, c1, .25 * A); } }); }
  // 着水のしぶき
  const sp = seg(u, .32, .8); if (sp > 0) { const f = 1 - seg(sp, .6, 1);
    g.save(); g.globalAlpha = f * A; for (let i = 0; i < 18; i++) { const an = -PI + i / 17 * PI, h = (60 + R(sd, i) * 90) * s * bell(cl(sp * 1.4)); g.fillStyle = 'rgba(150,220,255,.6)'; g.beginPath(); g.moveTo(x + Co(an) * 40 * s - 6 * s, y + 40 * s); g.quadraticCurveTo(x + Co(an) * 70 * s, y + 40 * s - h, x + Co(an) * 50 * s + 6 * s, y + 40 * s); g.fill(); } g.restore();
    for (let i = 0; i < 50; i++) { const an = -PI / 2 + (R(sd, i, 1) - .5) * 2.6, v = (200 + R(sd, i, 2) * 300) * s, p = fly(x, y + 20 * s, Co(an) * v, S(an) * v, sp * .9, 1, 1000 * s), r = (3 + R(sd, i, 3) * 5) * s; g.save(); g.globalAlpha = f * A; g.fillStyle = 'rgba(170,230,255,.9)'; g.beginPath(); g.arc(p[0], p[1], r, 0, TAU); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(p[0] - r * .3, p[1] - r * .3, r * .35, 0, TAU); g.fill(); g.restore(); }
    add(g, () => { ring(g, x, y + 40 * s, 220 * s * out(sp), 3 * s, c1, f, .3); ring(g, x, y + 40 * s, 150 * s * out(sp), 1.4 * s, '#ffffff', f, .3); dot(g, x, y, 120 * s * bell(cl(sp * 2)), c1, .5);
      for (let i = 0; i < 24; i++) { const ph = (sp * 1.2 + R(sd, i, 4)) % 1; ring(g, x + (R(sd, i, 5) - .5) * 160 * s, y + 30 * s - ph * 140 * s, (3 + R(sd, i, 6) * 6) * s, 1 * s, '#e0f6ff', f * bell(ph)); } }); }
  // 味方へ癒しの水の輪
  const hl = seg(u, .6, 1); if (hl > 0) add(g, () => { for (let j = 0; j < 4; j++) { const k = cl(hl * 1.5 - j * .15); ring(g, o.x0, o.y0 + 50 * s, 170 * s * out(k), 2.5 * s, j % 2 ? '#ffffff' : c1, bell(k), .32); } for (let i = 0; i < 30; i++) { const ph = (hl * 1.5 + R(sd, i, 7)) % 1; dot(g, o.x0 + (R(sd, i, 8) - .5) * 260 * s, o.y0 + 50 * s - ph * 200 * s, 4 * s, i % 2 ? '#ffffff' : c1, bell(ph) * A); } dot(g, o.x0, o.y0, 140 * s * bell(hl), c1, .3); }); };

// ===== 33 ヴェノムーチョ「暴食の大口」：酸の塊が弧を描いて降り注ぐ→ジュウジュウ溶ける煙と泡→巨大な唇が閉じて丸のみ =====
SIG[33] = (g, u, o) => { const s = o.s, x = o.x, y = o.y, sd = 33, A = 1 - seg(u, .9, 1), c1 = '#9bff3a', c2 = '#3a8a0a';
  // 酸の塊
  for (let i = 0; i < 12; i++) { const t0 = .03 + i * .03, k = seg(u, t0, t0 + .2); if (k <= 0) continue; const tx = x + (R(sd, i) - .5) * 160 * s, ty = y + (R(sd, i, 1) - .5) * 90 * s;
    if (k < 1) { const px = lerp(o.x0, tx, k), py = lerp(o.y0 - 40 * s, ty, k) - S(k * PI) * 160 * s, r = (10 + R(sd, i, 2) * 8) * s; g.save(); g.globalAlpha = A; const gr = g.createRadialGradient(px - r * .3, py - r * .3, 0, px, py, r); gr.addColorStop(0, '#f0ffb0'); gr.addColorStop(.5, c1); gr.addColorStop(1, c2); g.fillStyle = gr; g.beginPath(); g.arc(px, py, r, 0, TAU); g.fill(); g.restore(); for (let j = 1; j < 5; j++) { const k2 = Math.max(0, k - j * .04); dot(g, lerp(o.x0, tx, k2), lerp(o.y0 - 40 * s, ty, k2) - S(k2 * PI) * 160 * s, r * (1 - j * .18), c1, .3 * A); } }
    else { const f = 1 - seg(u, t0 + .2, t0 + .5); if (f <= 0) continue; g.save(); g.globalAlpha = f * A; g.fillStyle = 'rgba(140,240,40,.7)'; g.beginPath(); for (let j = 0; j < 10; j++) { const an = j / 10 * TAU, rr = (16 + R(sd, i, j + 3) * 12) * s * ease(cl((u - t0 - .2) * 8)); g.lineTo(tx + Co(an) * rr, ty + S(an) * rr * .6); } g.closePath(); g.fill(); g.restore();
      for (let j = 0; j < 3; j++) { const ph = ((u - t0) * 3 + j / 3) % 1; fog(g, tx + S(ph * 5 + i) * 8 * s, ty - ph * 60 * s, (10 + ph * 14) * s, '#a8c890', .4 * f * bell(ph)); } } }
  add(g, () => { for (let i = 0; i < 26; i++) { const t0 = .25 + R(sd, i, 4) * .35, k = seg(u, t0, t0 + .1); if (k <= 0 || k >= 1) continue; const bx = x + (R(sd, i, 5) - .5) * 180 * s, by = y + (R(sd, i, 6) - .5) * 100 * s, r = (3 + R(sd, i, 7) * 5) * s; ring(g, bx, by, r * ease(k), 1 * s, c1, 1 - k * k); } });
  // 巨大な唇
  const op = seg(u, .45, .6), cs = seg(u, .62, .7), lf = 1 - seg(u, .78, .9); if (op > 0 && lf > 0) { const gap = 120 * s * ease(op) * (1 - easeIn(cs)) + 4 * s, Wl = 190 * s;
    for (const sg of [-1, 1]) { const ey = y + sg * gap; g.save(); g.globalAlpha = lf * A; const gr = g.createLinearGradient(0, ey, 0, ey + sg * 60 * s); gr.addColorStop(0, '#6ad01a'); gr.addColorStop(1, '#1a4a04'); g.fillStyle = gr; g.beginPath(); g.moveTo(x - Wl, ey + sg * 10 * s); g.quadraticCurveTo(x - Wl * .5, ey - sg * 14 * s, x, ey); g.quadraticCurveTo(x + Wl * .5, ey - sg * 14 * s, x + Wl, ey + sg * 10 * s); g.quadraticCurveTo(x, ey + sg * 80 * s, x - Wl, ey + sg * 10 * s); g.fill(); g.strokeStyle = '#d0ff8a'; g.lineWidth = 1.4 * s; g.stroke(); g.fillStyle = '#ffffff'; for (let i = 0; i < 8; i++) { const tx = x + (i - 3.5) * Wl * .22; g.beginPath(); g.moveTo(tx - 7 * s, ey); g.lineTo(tx, ey - sg * 14 * s); g.lineTo(tx + 7 * s, ey); g.fill(); } for (let i = 0; i < 4; i++) { const dx = x + (i - 1.5) * 50 * s, dl = 30 * s * ease(op) * (1 - cs); if (sg < 0) { g.globalAlpha = lf * .8; g.fillStyle = c1; g.beginPath(); g.ellipse(dx, ey + dl * .5, 3 * s, dl * .5, 0, 0, TAU); g.fill(); g.fillStyle = '#ffffff'; } } g.restore(); } }
  add(g, () => { const gk = seg(u, .7, 1); if (gk > 0) { dot(g, x, y, 200 * s * out(gk), c1, .6 * (1 - gk)); dot(g, x, y, 60 * s * (1 - gk), '#ffffff', 1); ring(g, x, y, 240 * s * out(gk), 4 * s * (1 - gk), c1, 1 - gk, .55); for (let i = 0; i < 40; i++) { const an = R(sd, i, 8) * TAU, p = fly(x, y, Co(an) * 420 * s, S(an) * 420 * s - 100 * s, gk * .8, 2, 800 * s); dot(g, p[0], p[1], (4 + R(sd, i, 9) * 5) * s * (1 - gk), i % 2 ? c1 : '#f0ffb0', 1 - gk); } } }); };

// ===== 39 トゲトゲン「千本トゲ大砲」：無数のトゲが弾幕になって刺さる→敵がハリネズミ状態に→巨大トゲ弾が砂嵐ごと貫き、花が咲く =====
SIG[39] = (g, u, o) => { const s = o.s, x = o.x, y = o.y, sd = 39, A = 1 - seg(u, .9, 1), c1 = '#8be36b', sand = '#e8c88a';
  const stuck = [];
  for (let i = 0; i < 110; i++) { const t0 = .05 + R(sd, i) * .5, k = seg(u, t0, t0 + .09); if (k <= 0) continue; const tx = x + (R(sd, i, 1) - .5) * 120 * s, ty = y + (R(sd, i, 2) - .5) * 110 * s, sx = o.x0 + (R(sd, i, 3) - .5) * 40 * s, sy = o.y0 - 30 * s + (R(sd, i, 4) - .5) * 40 * s, ang = Math.atan2(ty - sy, tx - sx), L = 16 * s;
    if (k < 1) { const px = lerp(sx, tx, k), py = lerp(sy, ty, k) - S(k * PI) * 30 * s; g.save(); g.globalAlpha = A; g.strokeStyle = '#f6f0c8'; g.lineWidth = 1.6 * s; g.lineCap = 'round'; g.beginPath(); g.moveTo(px - Co(ang) * L, py - S(ang) * L); g.lineTo(px, py); g.stroke(); g.restore(); add(g, () => streak(g, px - Co(ang) * L, py - S(ang) * L, Co(ang) * L * 1.5, S(ang) * L * 1.5, c1, 1 * s, .4 * A)); }
    else stuck.push([tx, ty, ang, t0]); }
  const sf = 1 - seg(u, .62, .7); stuck.forEach(([tx, ty, ang, t0], i) => { g.save(); g.globalAlpha = sf * A; g.strokeStyle = '#f6f0c8'; g.lineWidth = 1.6 * s; g.beginPath(); g.moveTo(tx - Co(ang) * 14 * s, ty - S(ang) * 14 * s); g.lineTo(tx, ty); g.stroke(); g.restore(); const k = seg(u, t0 + .09, t0 + .16); if (k < 1) add(g, () => dot(g, tx, ty, 8 * s * (1 - k), '#ffffff', .8)); });
  // 巨大トゲ弾と砂嵐
  const cn = seg(u, .55, .7), cf = 1 - seg(u, .72, .82); if (cn > 0 && cf > 0) { const px = lerp(o.x0, x + 40 * s, easeIn(cn)), py = lerp(o.y0 - 30 * s, y, easeIn(cn)), ang = Math.atan2(y - o.y0 + 30 * s, x - o.x0), L = 70 * s;
    for (let i = 0; i < 14; i++) { const q = i / 14; fog(g, px - Co(ang) * L * 2 * q + (R(sd, i, 5) - .5) * 40 * s * q, py - S(ang) * L * 2 * q + (R(sd, i, 6) - .5) * 40 * s * q, (20 + q * 30) * s, sand, .4 * cf * (1 - q)); }
    g.save(); g.globalAlpha = cf; g.translate(px, py); g.rotate(ang); const gr = g.createLinearGradient(-L, 0, L, 0); gr.addColorStop(0, '#3a8a1a'); gr.addColorStop(1, '#fffbe0'); g.fillStyle = gr; g.beginPath(); g.moveTo(L, 0); g.lineTo(-L, -13 * s); g.lineTo(-L * .7, 0); g.lineTo(-L, 13 * s); g.closePath(); g.fill(); g.restore(); add(g, () => dot(g, px, py, 40 * s, c1, .6 * cf)); }
  const bt = seg(u, .7, 1); if (bt > 0) { add(g, () => { dot(g, x, y, 220 * s * out(bt), c1, .6 * (1 - bt)); dot(g, x, y, 70 * s * (1 - bt), '#ffffff', 1); ring(g, x, y, 260 * s * out(bt), 4 * s * (1 - bt), '#f6f0c8', 1 - bt, .6); });
    for (let i = 0; i < 40; i++) { const an = R(sd, i, 7) * TAU, v = (200 + R(sd, i, 8) * 320) * s, p = fly(x, y, Co(an) * v, S(an) * v, bt * .8, 2, 300 * s); g.save(); g.globalAlpha = 1 - bt; g.strokeStyle = '#f6f0c8'; g.lineWidth = 1.4 * s; g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(p[0] - Co(an) * 12 * s, p[1] - S(an) * 12 * s); g.stroke(); g.restore(); }
    for (let i = 0; i < 12; i++) fog(g, x + (R(sd, i, 9) - .5) * 280 * s, y + (R(sd, i, 10) - .5) * 120 * s, (40 + bt * 50) * s, sand, .4 * (1 - bt));
    // 花が咲く
    for (let i = 0; i < 9; i++) { const k = seg(u, .75 + i * .015, .88 + i * .015); if (k <= 0) continue; const fx = x + (R(sd, i, 11) - .5) * 200 * s, fy = y - 40 * s + (R(sd, i, 12) - .5) * 120 * s, r = 9 * s * back(k); g.save(); g.globalAlpha = A; g.translate(fx, fy); g.rotate(u * 2 + i); g.fillStyle = i % 2 ? '#ff6ab0' : '#ffd23f'; for (let p = 0; p < 6; p++) { g.rotate(TAU / 6); g.beginPath(); g.ellipse(0, -r, r * .45, r * .8, 0, 0, TAU); g.fill(); } g.fillStyle = '#fff6c0'; g.beginPath(); g.arc(0, 0, r * .4, 0, TAU); g.fill(); g.restore(); } } };

// ===== 40 コスモ「リペアビーム」：星空が広がり流れ星が敵へ降る→味方へ修理ビーム、ワイヤーフレームの六角格子と＋の光 =====
SIG[40] = (g, u, o) => { const s = o.s, x = o.x, y = o.y, sd = 40, A = 1 - seg(u, .9, 1), c1 = '#5ac8ff';
  g.save(); g.globalAlpha = .5 * bell(u); g.fillStyle = '#02051a'; g.fillRect(0, 0, o.W, o.H); g.restore();
  add(g, () => { for (let i = 0; i < 90; i++) { const tw = .5 + .5 * S(u * 20 + i * 3); dot(g, R(sd, i) * o.W, R(sd, i, 1) * o.H * .7, (1 + R(sd, i, 2) * 2) * s, i % 5 ? '#ffffff' : c1, .8 * bell(u) * tw); }
    // 流れ星
    for (let i = 0; i < 14; i++) { const t0 = .08 + i * .028, k = seg(u, t0, t0 + .14); if (k <= 0) continue; const tx = x + (R(sd, i, 3) - .5) * 100 * s, ty = y + (R(sd, i, 4) - .5) * 80 * s, sx = tx + 260 * s + R(sd, i, 5) * 120 * s, sy = ty - 320 * s;
      if (k < 1) { const px = lerp(sx, tx, easeIn(k)), py = lerp(sy, ty, easeIn(k)); streak(g, px, py, (sx - tx) * .25, (sy - ty) * .25, c1, 3 * s, .8); streak(g, px, py, (sx - tx) * .1, (sy - ty) * .1, '#ffffff', 1.4 * s, 1); star5(g, px, py, 7 * s, u * 10, '#fffbe0', 1); }
      else { const f = 1 - seg(u, t0 + .14, t0 + .3); dot(g, tx, ty, 30 * s * f, c1, .7 * f); star5(g, tx, ty, 12 * s * (1 + (1 - f)), u * 4 + i, '#ffffff', f); } }
    // 修理ビーム
    const bm = seg(u, .5, .58), bf = 1 - seg(u, .85, .95); if (bm > 0 && bf > 0) { const sx = x, sy = y - 30 * s, tx = o.x0, ty = o.y0, an = Math.atan2(ty - sy, tx - sx), L = Math.hypot(tx - sx, ty - sy) * ease(bm), w = 16 * s * bf; g.save(); g.translate(sx, sy); g.rotate(an); for (const [ww, c, a] of [[2.4, c1, .3], [1, c1, .8], [.35, '#ffffff', 1]]) { g.globalAlpha = a * A; g.fillStyle = c; g.fillRect(0, -w * ww / 2, L, w * ww); } for (let i = 0; i < 12; i++) { const ph = (u * 3 + i / 12) % 1; g.globalAlpha = A * bf; g.strokeStyle = '#ffffff'; g.lineWidth = 1 * s; g.beginPath(); g.ellipse(L * ph, 0, 3 * s, w * 1.3, 0, 0, TAU); g.stroke(); } g.restore(); }
    const rp = seg(u, .58, 1); if (rp > 0) { const cx = o.x0, cy = o.y0; g.globalAlpha = A * bell(rp) * .7; g.strokeStyle = c1; g.lineWidth = 1 * s; for (let q = -3; q <= 3; q++) for (let r = -2; r <= 2; r++) { const hx = cx + q * 30 * s, hy = cy + (r + (q & 1) * .5) * 34 * s, d = Math.hypot(q, r) / 4; if (d > ease(rp) * 1.2) continue; hexPath(g, hx, hy, 17 * s, 0); g.stroke(); }
      for (let i = 0; i < 24; i++) { const ph = (rp * 1.4 + R(sd, i, 6)) % 1; plusMark(g, cx + (R(sd, i, 7) - .5) * 220 * s, cy + 60 * s - ph * 200 * s, (4 + R(sd, i, 8) * 4) * s, i % 2 ? '#ffffff' : '#6aff9a', bell(ph) * A); }
      for (let j = 0; j < 3; j++) { const k = cl(rp * 1.4 - j * .2); ring(g, cx, cy + 50 * s, 160 * s * out(k), 2 * s, c1, bell(k), .3); } dot(g, cx, cy, 120 * s * bell(rp), c1, .35); } }); };


// ===== 29 フェニクス「転生の炎」（作り直し）：敵の足元に炎の輪→爆発しながら渦巻く火炎竜巻→竜巻が弾けて炎の羽が舞い、味方に再生の炎 =====
SIG[29] = (g, u, o) => { const s = o.s, x = o.x, y = o.y, sd = 29, A = 1 - seg(u, .92, 1), gy = y + 70 * s, Ht = Math.min(330 * s, gy - 30), grw = ease(seg(u, .1, .3)), tw = seg(u, .1, .86), tf = 1 - seg(u, .8, .88);
  dim(g, o, .45 * bell(u), '#0a0200');
  add(g, () => { // 足元の炎の輪
    const r0 = ease(seg(u, 0, .15)); for (let i = 0; i < 40; i++) { const an = i / 40 * TAU + u * 4, rr = 120 * s * r0; dot(g, x + Co(an) * rr, gy + S(an) * rr * .25, (8 + 5 * S(u * 40 + i)) * s, i % 3 ? '#ff6a1a' : '#ffd08a', .7 * A * (1 - seg(u, .3, .5) * .5)); }
    if (tw > 0 && tf > 0) { // 竜巻本体：らせんの炎の帯
      const hgt = Ht * grw;
      for (let b = 0; b < 4; b++) { g.globalAlpha = .75 * tf; g.strokeStyle = b % 2 ? '#ff7a1a' : '#ffe0a0'; g.lineWidth = (b % 2 ? 6 : 2.2) * s; g.beginPath(); for (let j = 0; j <= 60; j++) { const q = j / 60, rr = (22 + q * 95) * s * (1 + .08 * S(u * 30 + q * 9)), an = q * 14 + u * 34 + b * PI / 2, px = x + Co(an) * rr, py = gy - q * hgt + S(an) * rr * .18; j ? g.lineTo(px, py) : g.moveTo(px, py); } g.stroke(); }
      for (let i = 0; i < 220; i++) { const q = R(sd, i), an = R(sd, i, 1) * TAU + u * (30 + q * 10), rr = (20 + q * 100) * s, px = x + Co(an) * rr, py = gy - q * hgt + S(an) * rr * .18, fr = S(an) > 0 ? 1 : .5, c = q < .25 ? '#fff3c0' : q < .6 ? '#ffb33a' : '#ff4a0a'; dot(g, px, py, (5 + R(sd, i, 2) * 8) * s * (1 - q * .4), c, .55 * tf * fr); }
      dot(g, x, gy - hgt * .45, 110 * s * grw, '#ff5a14', .35 * tf); dot(g, x, gy - hgt * .3, 40 * s * grw, '#fff3c0', .7 * tf);
      // 竜巻の中で起きる爆発
      for (let e = 0; e < 9; e++) { const t0 = .25 + e * .065, k = seg(u, t0, t0 + .12); if (k <= 0 || k >= 1) continue; const q = R(sd, e, 4) * .8 + .1, an = R(sd, e, 5) * TAU, ex = x + Co(an) * (25 + q * 80) * s, ey = gy - q * hgt; dot(g, ex, ey, 70 * s * out(k), '#ff7a1a', .8 * (1 - k)); dot(g, ex, ey, 26 * s * (1 - k), '#ffffff', 1); ring(g, ex, ey, 80 * s * out(k), 3 * s * (1 - k), '#ffe0a0', 1 - k);
        for (let j = 0; j < 10; j++) { const a2 = R(sd, e * 10 + j, 6) * TAU, p = fly(ex, ey, Co(a2) * 300 * s, S(a2) * 300 * s, k * .5, 3, 400 * s); dot(g, p[0], p[1], 3.5 * s * (1 - k), '#ffd08a', 1 - k); } }
      for (let i = 0; i < 60; i++) { const ph = (u * 2 + R(sd, i, 7)) % 1, an = R(sd, i, 8) * TAU + u * 20; dot(g, x + Co(an) * (40 + ph * 160) * s, gy - ph * hgt * 1.2, 2.5 * s, '#ffe0a0', tf * bell(ph)); } }
    // 竜巻が弾ける
    const bt = seg(u, .82, 1); if (bt > 0) { dot(g, x, gy - 120 * s, 260 * s * out(bt), '#ff6a1a', .7 * (1 - bt)); dot(g, x, gy - 120 * s, 90 * s * (1 - bt), '#ffffff', 1); ring(g, x, gy - 100 * s, 300 * s * out(bt), 6 * s * (1 - bt), '#ffd08a', 1 - bt, .7); ring(g, x, gy, 340 * s * out(bt), 3 * s * (1 - bt), '#ff7a1a', 1 - bt, .25); } });
  // 炎の羽が舞う
  const bt = seg(u, .82, 1); if (bt > 0 && U.featherShape) for (let i = 0; i < 26; i++) { const an = R(sd, i, 9) * TAU, v = (250 + R(sd, i, 10) * 300) * s, p = fly(x, gy - 120 * s, Co(an) * v, S(an) * v - 100 * s, bt * .9, 2, 200 * s); g.save(); g.globalAlpha = 1 - bt; U.featherShape(g, p[0], p[1], an + u * 6, (12 + R(sd, i, 11) * 8) * s, '#ff4a0a', '#ffe0a0'); g.restore(); }
  // 味方に再生の炎
  const hl = seg(u, .7, 1); if (hl > 0) add(g, () => { for (let i = 0; i < 40; i++) { const ph = (hl * 1.6 + R(sd, i, 12)) % 1; dot(g, o.x0 + (R(sd, i, 13) - .5) * 220 * s, o.y0 + 60 * s - ph * 200 * s, (5 + R(sd, i, 14) * 5) * s * (1 - ph), i % 2 ? '#ffd08a' : '#ff7a1a', bell(ph) * A * .8); } for (let j = 0; j < 3; j++) { const k = cl(hl * 1.4 - j * .2); ring(g, o.x0, o.y0 + 50 * s, 160 * s * out(k), 2.5 * s, '#ffb33a', bell(k), .3); } }); };

// ===== 31 クロッカ「時を駆けるワルツ」（作り直し）：画面右に巨大な時計→針が一周し、通り過ぎた数字が次々に外れて敵へ降りそそぐ =====
const C31 = { t0: .2, t1: .82, fall: .12 };
SIG[31] = (g, u, o) => { const s = o.s, sd = 31, A = 1 - seg(u, .93, 1), col = '#ffd27a', R0 = Math.min(o.W * .3, 140 * s), cx = o.W - R0 - 14, cy = Math.max(R0 + 50, o.y - 10 * s), ap = back(cl(seg(u, 0, .16))), br = seg(u, .88, 1), x = o.x, y = o.y;
  const hand = cl((u - C31.t0) / (C31.t1 - C31.t0)), NUM = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  dim(g, o, .38 * bell(u), '#08040e');
  const RA = R0 * ap, CA = A * (1 - br);
  if (CA > 0 && ap > 0) {
    // 文字盤
    g.save(); g.globalAlpha = CA * .85; const gr = g.createRadialGradient(cx, cy, 0, cx, cy, RA); gr.addColorStop(0, 'rgba(60,40,90,.9)'); gr.addColorStop(.8, 'rgba(30,18,50,.9)'); gr.addColorStop(1, 'rgba(120,80,20,.9)'); g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, RA, 0, TAU); g.fill(); g.restore();
    add(g, () => { if (U.gear) { g.globalAlpha = .4 * CA; U.gear(g, cx - RA * .35, cy + RA * .3, RA * .32, 12, u * 5, rgba('#8a6a2a', .5), '#ffd27a', s); U.gear(g, cx + RA * .38, cy - RA * .2, RA * .22, 9, -u * 7, rgba('#8a6a2a', .5), '#ffd27a', s); }
      g.globalAlpha = CA; g.strokeStyle = col; g.lineWidth = 4 * s; g.beginPath(); g.arc(cx, cy, RA, 0, TAU); g.stroke(); g.strokeStyle = '#fff6d8'; g.lineWidth = 1.2 * s; g.beginPath(); g.arc(cx, cy, RA * .93, 0, TAU); g.stroke(); g.beginPath(); g.arc(cx, cy, RA * .62, 0, TAU); g.stroke();
      for (let i = 0; i < 60; i++) { const an = i / 60 * TAU, r0 = RA * (i % 5 ? .88 : .8); g.globalAlpha = CA * .8; g.lineWidth = (i % 5 ? .8 : 2.4) * s; g.beginPath(); g.moveTo(cx + Co(an) * r0, cy + S(an) * r0); g.lineTo(cx + Co(an) * RA * .93, cy + S(an) * RA * .93); g.stroke(); }
      for (let i = 0; i < 40; i++) { const an = R(sd, i) * TAU + u * 2, rr = RA * (1.05 + R(sd, i, 1) * .3); glint(g, cx + Co(an) * rr, cy + S(an) * rr, (2 + R(sd, i, 2) * 3) * s, '#fff6d8', CA * (.4 + .6 * S(u * 20 + i)), u * 4 + i); }
      dot(g, cx, cy, RA * 1.3, '#b67bff', .18 * CA); });
    // 数字（針が通るまで盤上に、通ったら外れて敵へ）
    g.font = `900 ${Math.round(17 * s)}px serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (let i = 1; i <= 12; i++) { const idx = i % 12, an = -PI / 2 + idx / 12 * TAU, px = cx + Co(an) * RA * .72, py = cy + S(an) * RA * .72, tp = C31.t0 + i / 12 * (C31.t1 - C31.t0); if (u < tp) { g.globalAlpha = CA * ap; g.fillStyle = '#fff6d8'; g.fillText(NUM[idx], px, py); } else { g.globalAlpha = CA * .25; g.fillStyle = '#8a7a9a'; g.fillText(NUM[idx], px, py); } }
    // 針
    const anM = -PI / 2 + hand * TAU, anH = -PI / 2 + hand * TAU / 12 + PI * .3;
    for (const [an, L, w] of [[anH, RA * .45, 6], [anM, RA * .84, 3.5]]) { g.save(); g.globalAlpha = CA; g.strokeStyle = '#2a1a0a'; g.lineWidth = (w + 2) * s; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Co(an) * L, cy + S(an) * L); g.stroke(); g.strokeStyle = col; g.lineWidth = w * s; g.stroke(); g.restore(); }
    add(g, () => { if (hand > 0 && hand < 1) for (let k = 1; k < 10; k++) { const a2 = anM - k * .06; g.globalAlpha = CA * (1 - k / 10) * .5; g.strokeStyle = '#fff6d8'; g.lineWidth = 2 * s; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Co(a2) * RA * .84, cy + S(a2) * RA * .84); g.stroke(); } dot(g, cx + Co(anM) * RA * .84, cy + S(anM) * RA * .84, 10 * s, '#ffffff', CA * .9); dot(g, cx, cy, 12 * s, '#fff6d8', CA); });
  }
  // 外れた数字が敵へ降りる
  add(g, () => { for (let i = 1; i <= 12; i++) { const idx = i % 12, an = -PI / 2 + idx / 12 * TAU, sx = cx + Co(an) * R0 * .72, sy = cy + S(an) * R0 * .72, tp = C31.t0 + i / 12 * (C31.t1 - C31.t0), k = seg(u, tp, tp + C31.fall), tx = x + (R(sd, i, 3) - .5) * 70 * s, ty = y + (R(sd, i, 4) - .5) * 60 * s; if (k <= 0) continue;
      if (k < 1) { const e = easeIn(k), px = lerp(sx, tx, e), py = lerp(sy, ty, e) - S(k * PI) * 90 * s, sc = 1 + k * 1.2;
        for (let j = 1; j < 7; j++) { const k2 = Math.max(0, k - j * .05), e2 = easeIn(k2); dot(g, lerp(sx, tx, e2), lerp(sy, ty, e2) - S(k2 * PI) * 90 * s, (12 - j) * s, col, .4 * (1 - j / 7)); }
        g.save(); g.globalAlpha = 1; g.translate(px, py); g.rotate(k * 6 * (i % 2 ? 1 : -1)); g.scale(sc, sc); g.font = `900 ${Math.round(18 * s)}px serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(NUM[idx], 0, 0); g.fillStyle = '#ffffff'; g.globalAlpha = .7; g.fillText(NUM[idx], 0, -1); g.restore(); dot(g, px, py, 22 * s, col, .5); }
      else { const f = seg(u, tp + C31.fall, tp + C31.fall + .14); if (f >= 1) continue; dot(g, tx, ty, 80 * s * out(f), col, .8 * (1 - f)); dot(g, tx, ty, 28 * s * (1 - f), '#ffffff', 1); ring(g, tx, ty, 90 * s * out(f), 3 * s * (1 - f), '#fff6d8', 1 - f, .7);
        for (let j = 0; j < 12; j++) { const a2 = j / 12 * TAU + i; g.globalAlpha = 1 - f; g.strokeStyle = '#ffd27a'; g.lineWidth = 1.4 * s; g.beginPath(); g.moveTo(tx + Co(a2) * 20 * s * out(f), ty + S(a2) * 20 * s * out(f)); g.lineTo(tx + Co(a2) * 60 * s * out(f), ty + S(a2) * 60 * s * out(f)); g.stroke(); } } }
    // 最後に時計が光の欠片になって散る
    if (br > 0) { dot(g, cx, cy, R0 * 1.6 * out(br), col, .6 * (1 - br)); for (let i = 0; i < 50; i++) { const an = R(sd, i, 5) * TAU, p = fly(cx + Co(an) * R0 * .8, cy + S(an) * R0 * .8, Co(an) * 300 * s, S(an) * 300 * s, br * .7, 2, 500 * s); glint(g, p[0], p[1], (4 + R(sd, i, 6) * 5) * s, i % 2 ? '#fff6d8' : col, 1 - br, u * 8 + i); }
      dot(g, x, y, 220 * s * out(br), '#b67bff', .5 * (1 - br)); ring(g, x, y, 260 * s * out(br), 4 * s * (1 - br), col, 1 - br, .6); } }); };

// ===== 23 リッチロード「死霊の大魔法陣」（作り直し）：手の中の魂が10体、生き物のようにうねって飛び出し、何度も敵に体当たりして手元へ戻る =====
const SOULS = 10;
function cr(p0, p1, p2, p3, t) { const t2 = t * t, t3 = t2 * t; return .5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3); }
function soulPath(o, i, s) { const sd = 23, hx = o.x0 - 34 * s, hy = o.y0 - 30 * s, P = [[hx, hy]]; const bump = 3; for (let b = 0; b < bump; b++) { P.push([o.x + (R(sd, i, b * 4) - .5) * 60 * s, o.y + (R(sd, i, b * 4 + 1) - .5) * 70 * s]); const an = R(sd, i, b * 4 + 2) * TAU, rr = (90 + R(sd, i, b * 4 + 3) * 90) * s; P.push([o.x + Co(an) * rr, o.y + S(an) * rr * .8 - 40 * s]); } P.push([hx, hy]); return P; }
function soulAt(P, k) { const n = P.length - 1, f = k * n, i = Math.min(n - 1, Math.floor(f)), t = f - i, p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(n, i + 2)]; return [cr(p0[0], p1[0], p2[0], p3[0], t), cr(p0[1], p1[1], p2[1], p3[1], t)]; }
const ST = i => ({ a: .14 + i * .028, b: .14 + i * .028 + .58 });
SIG[23] = (g, u, o) => { const s = o.s, sd = 23, A = 1 - seg(u, .93, 1), hx = o.x0 - 34 * s, hy = o.y0 - 30 * s, c1 = '#7aff5a', c2 = '#b06aff';
  dim(g, o, .5 * bell(u), '#04000a');
  add(g, () => { // 手元の魔法陣と、手に集まる魂
    const mc = ease(seg(u, 0, .15)) * A; if (U.ringRunes) { g.globalAlpha = mc; U.ringRunes(g, hx, hy, 46 * s * mc, u * 2, c1, s * .8, 1, 18); }
    ring(g, hx, hy, 52 * s * mc, 1.6 * s, c2, mc); ring(g, hx, hy, 36 * s * mc, 1 * s, c1, mc); dot(g, hx, hy, 60 * s * mc, c2, .35 * (.7 + .3 * S(u * 30)));
    // 敵のまわりの紫の輪（ぶつかるたびに光る）
    ring(g, o.x, o.y + 60 * s, 130 * s * ease(seg(u, .1, .3)), 2 * s, c2, .6 * A, .3);
    for (let i = 0; i < SOULS; i++) { const { a, b } = ST(i), P = soulPath(o, i, s); let k = (u - a) / (b - a), px, py;
      if (k < 0) { const an = i / SOULS * TAU + u * 9; px = hx + Co(an) * 22 * s; py = hy + S(an) * 14 * s; dot(g, px, py, 10 * s, c1, .5 * A); dot(g, px, py, 4 * s, '#ffffff', .9 * A); continue; }
      if (k > 1) { const ab = seg(u, b, b + .06); if (ab < 1) dot(g, hx, hy, 40 * s * (1 - ab), c1, .8); continue; }
      [px, py] = soulAt(P, ease(k) * .15 + k * .85); px += S(u * 40 + i * 2) * 5 * s; py += Co(u * 34 + i) * 5 * s;
      // しっぽ（揺らめく炎の尾）
      for (let j = 1; j <= 14; j++) { const k2 = Math.max(0, k - j * .012), q = soulAt(P, ease(k2) * .15 + k2 * .85), wob = S(u * 50 - j * .8 + i) * j * .9 * s; dot(g, q[0] + wob, q[1] - wob * .4, (15 - j * .8) * s, j < 4 ? '#e0ffd0' : i % 2 ? c1 : c2, .55 * (1 - j / 15)); }
      // 頭（顔つきの魂）
      dot(g, px, py, 30 * s, i % 2 ? c1 : c2, .75); dot(g, px, py, 13 * s, '#f0fff0', 1);
      g.save(); g.globalCompositeOperation = 'source-over'; g.globalAlpha = .85; g.fillStyle = '#10001a'; for (const ex of [-1, 1]) { g.beginPath(); g.ellipse(px + ex * 4.6 * s, py - 1.5 * s, 2.3 * s, 3.4 * s, 0, 0, TAU); g.fill(); } g.beginPath(); g.ellipse(px, py + 4.6 * s, 2.6 * s, 1.6 * s + 1.6 * s * (S(u * 40 + i) * .5 + .5), 0, 0, TAU); g.fill(); g.restore();
      // 体当たり（敵のところを通る瞬間）
      for (let bp = 0; bp < 3; bp++) { const kh = (1 + bp * 2) / (P.length - 1), d = Math.abs(k - kh); if (d < .05) { const f = d / .05, q = P[1 + bp * 2]; dot(g, q[0], q[1], 60 * s * (1 - f), i % 2 ? c1 : c2, .7 * (1 - f)); dot(g, q[0], q[1], 22 * s * (1 - f), '#ffffff', 1 - f); ring(g, q[0], q[1], 60 * s * (1 - f * .5), 2 * s, '#e0ffd0', 1 - f, .7);
          for (let j = 0; j < 8; j++) { const a2 = j / 8 * TAU + i; streak(g, q[0] + Co(a2) * 30 * s * (1 - f), q[1] + S(a2) * 30 * s * (1 - f), Co(a2) * 10 * s, S(a2) * 10 * s, c1, 1.4 * s, 1 - f); } } } }
    // 全員が戻った最後の閃光
    const fin = seg(u, .86, 1); if (fin > 0) { dot(g, o.x, o.y, 220 * s * out(fin), c2, .5 * (1 - fin)); ring(g, o.x, o.y, 260 * s * out(fin), 4 * s * (1 - fin), c1, 1 - fin, .6); dot(g, hx, hy, 90 * s * bell(fin), c1, .6); } }); };

Object.keys(SIG).forEach(n => { E['sig' + n] = (g, u, o) => { try { SIG[n](g, u, o); } catch (e) { console.error('sig' + n, e); } }; });
const C = window.CHOREO; if (C) { if (C[31]) { C[31].d = 3.9; C[31].mv = 'stand'; C[31].hits = Array.from({ length: 12 }, (_, i) => +(C31.t0 + (i + 1) / 12 * (C31.t1 - C31.t0) + C31.fall).toFixed(3)); }
  if (C[23]) { C[23].d = 3.9; C[23].hits = Array.from({ length: 9 }, (_, i) => +(.24 + i * .075).toFixed(3)); }
  if (C[29]) { C[29].d = 3.5; C[29].mv = 'stand'; C[29].hits = [.3, .4, .5, .6, .7, .86]; } }
if (C) Object.keys(SIG).forEach(n => { const c = C[n]; if (!c) return; const last = c.hits[c.hits.length - 1];
  c.fx = [['sig' + n, 0, 1, { at: 'T' }], ['impact', last - .02, Math.min(1, last + .1), { at: 'T', r: 130 }]]; });
Object.assign(window.SIG_FX || (window.SIG_FX = {}), SIG);
})();
