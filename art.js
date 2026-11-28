// イラストを使った動き（短冊に切ってずらす疑似リグ）と、必殺技のシネマ演出
(function () {
const S = Math.sin, Co = Math.cos, TAU = Math.PI * 2;
const cl = u => Math.max(0, Math.min(1, u)), seg = (p, a, b) => cl((p - a) / (b - a)), lerp = (a, b, u) => a + (b - a) * u;
const ease = k => 1 - (1 - k) * (1 - k), easeIn = k => k * k, back = k => 1 + 2.2 * Math.pow(k - 1, 3) + 1.2 * Math.pow(k - 1, 2);
const pad = n => String(n).padStart(2, '0');
const FLY = new Set([1, 3, 6, 8, 12, 16, 18, 19, 27, 29, 31, 36, 38, 40]);
const FACEC={47:[0.534,0.19,0.15],48:[0.46,0.29,0.18],49:[0.47,0.135,0.13],50:[0.585,0.14,0.17],51:[0.344,0.19,0.18],42:[0.86,0.25,0.2],43:[0.47,0.235,0.13],44:[0.455,0.15,0.17],45:[0.47,0.175,0.17],46:[0.515,0.245,0.17],1:[0.624,0.381,0.586],2:[0.466,0.321,0.542],3:[0.506,0.17,0.84],4:[0.441,0.2,0.5],5:[0.753,0.199,0.523],6:[0.426,0.218,0.535],7:[0.644,0.549,0.447],8:[0.465,0.17,0.388],9:[0.473,0.196,0.384],10:[0.504,0.188,0.397],11:[0.5,0.38,0.75],12:[0.42,0.158,0.45],13:[0.38,0.3,0.65],14:[0.495,0.4,0.836],15:[0.43,0.15,0.4],16:[0.5,0.133,0.5],17:[0.481,0.42,0.865],18:[0.45,0.5,0.8],19:[0.5,0.13,0.383],20:[0.5,0.2,0.5],21:[0.84,0.19,0.34],22:[0.5,0.15,0.45],23:[0.465,0.17,0.428],24:[0.427,0.18,0.411],25:[0.5,0.5,0.72],26:[0.511,0.162,0.418],27:[0.508,0.157,0.444],28:[0.45,0.154,0.378],29:[0.68,0.3,0.4],30:[0.565,0.157,0.348],31:[0.512,0.23,0.354],32:[0.549,0.14,0.37],33:[0.506,0.388,0.736],34:[0.462,0.128,0.331],35:[0.557,0.15,0.393],36:[0.406,0.25,0.361],37:[0.599,0.13,0.387],38:[0.328,0.202,0.361],39:[0.397,0.217,0.447],40:[0.484,0.28,0.434],41:[0.507,0.167,0.2]};
const ART = {}, HD = {};
function tintOf(img, col) { const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const g = c.getContext('2d'); g.drawImage(img, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = col; g.fillRect(0, 0, c.width, c.height); return c; }
// ---- パーツ分けしたキャラ（武器を別パーツにして振る） ----
// body/part は hd 画像と同じ座標。hand=握り、sh=肩、tip=剣先、base=刃の根元、off=パーツ画像の左上
const RIG = {
  22: { body: 'rig/c22_body.webp', part: 'rig/c22_sword.webp', off: [70, 180], hand: [93, 196], sh: [115, 130], tip: [298, 466], base: [118, 236], hip: [190, 320], trail: '#ff6a2a' },
};
function load(n, col) {
  const a = ART[n] = { ok: false, col };
  const img = new Image(); img.onload = () => { a.img = img; a.white = tintOf(img, '#ffffff'); a.tint = tintOf(img, col); a.red = tintOf(img, '#ff2a3a'); a.ok = true; }; img.src = `sprites/c${pad(n)}.webp`;
  const hd = new Image(); hd.onload = () => { HD[n] = hd; if (!RIG[n]) setSkin(a, hd, col); }; hd.src = `hd/c${pad(n)}.webp`;
  const R = RIG[n]; if (R) { const b = new Image(), p = new Image(); b.onload = () => setSkin(a, b, col); b.src = R.body; p.onload = () => { a.part = p; a.partW = tintOf(p, '#ffffff'); a.partR = tintOf(p, '#ff2a3a'); a.partT = tintOf(p, col); }; p.src = R.part; }
}
function setSkin(a, im, col) { a.skin = im; a.sW = tintOf(im, '#ffffff'); a.sR = tintOf(im, '#ff2a3a'); a.sT = tintOf(im, col); }
// ---- 骨（ボーン）：絵を切らずに、その部分の網だけを回して動かす ----
// p=根元、e=先端、r=影響する太さ、k=種類（wing:翼 arm:腕・武器 raise:かかげる手 head:頭 sway:しっぽ・鎖など）、a=大きさ
const BONES = {
  47: [{ p: [180, 150], e: [60, 60], r: 60, k: 'arm', a: .5 }, { p: [260, 160], e: [420, 250], r: 50, k: 'raise' }, { p: [230, 280], e: [120, 360], r: 90, k: 'sway' }],
  48: [{ p: [160, 170], e: [70, 330], r: 90, k: 'arm', a: .5 }, { p: [360, 170], e: [440, 340], r: 80, k: 'raise' }, { p: [280, 90], e: [300, 5], r: 70, k: 'head' }],
  49: [{ p: [150, 170], e: [70, 40], r: 60, k: 'arm', a: .5 }, { p: [300, 120], e: [380, 80], r: 50, k: 'raise' }, { p: [240, 330], e: [240, 500], r: 110, k: 'sway' }],
  50: [{ p: [240, 110], e: [270, 30], r: 55, k: 'head' }, { p: [130, 140], e: [60, 230], r: 70, k: 'arm', a: .5 }, { p: [330, 150], e: [390, 230], r: 60, k: 'raise' }],
  51: [{ p: [120, 180], e: [20, 300], r: 90, k: 'wing' }, { p: [290, 150], e: [390, 250], r: 90, k: 'wing' }, { p: [140, 140], e: [80, 80], r: 50, k: 'head' }, { p: [230, 420], e: [140, 560], r: 100, k: 'sway' }],
  42: [{ p: [280, 140], e: [70, 40], r: 110, k: 'wing' }, { p: [430, 170], e: [530, 95], r: 60, k: 'head' }, { p: [250, 220], e: [60, 260], r: 90, k: 'sway' }],
  43: [{ p: [260, 120], e: [70, 50], r: 110, k: 'wing' }, { p: [350, 120], e: [560, 60], r: 110, k: 'wing' }, { p: [270, 170], e: [30, 320], r: 50, k: 'arm', a: .5 }],
  44: [{ p: [150, 170], e: [90, 50], r: 55, k: 'arm', a: .6 }, { p: [330, 160], e: [430, 195], r: 55, k: 'raise' }, { p: [260, 330], e: [250, 540], r: 110, k: 'sway' }],
  45: [{ p: [180, 140], e: [110, 330], r: 75, k: 'arm', a: .5 }, { p: [360, 140], e: [460, 320], r: 75, k: 'raise' }, { p: [270, 120], e: [270, 55], r: 40, k: 'head' }],
  46: [{ p: [210, 170], e: [20, 70], r: 110, k: 'wing' }, { p: [290, 150], e: [470, 40], r: 110, k: 'wing' }, { p: [250, 290], e: [170, 490], r: 90, k: 'sway' }],
  41: [{ p: [216, 121], e: [41, 16], r: 92, k: 'wing' }, { p: [403, 121], e: [573, 22], r: 92, k: 'wing' }, { p: [178, 181], e: [8, 93], r: 52, k: 'arm', a: .6 }, { p: [447, 181], e: [518, 132], r: 46, k: 'raise' }],
  21: [{ p: [190, 175], e: [40, 90], r: 135, k: 'wing' }, { p: [270, 260], e: [360, 90], r: 62, k: 'head' }, { p: [240, 430], e: [330, 492], r: 50, k: 'sway' }],
  23: [{ p: [207, 205], e: [254, 78], r: 58, k: 'raise' }, { p: [152, 205], e: [84, 268], r: 42, k: 'arm' }],
  28: [{ p: [107, 178], e: [32, 473], r: 40, k: 'arm', a: .8 }, { p: [272, 203], e: [332, 423], r: 70, k: 'sway', a: .6 }],
  29: [{ p: [199, 180], e: [67, 70], r: 100, k: 'wing' }, { p: [254, 170], e: [341, 28], r: 85, k: 'wing' }, { p: [249, 330], e: [189, 505], r: 72, k: 'sway' }],
  30: [{ p: [104, 140], e: [63, 318], r: 47, k: 'arm', a: .8 }, { p: [287, 140], e: [333, 310], r: 47, k: 'arm', a: .8 }],
  31: [{ p: [140, 140], e: [38, 66], r: 62, k: 'sway', a: 1.2 }, { p: [120, 330], e: [68, 462], r: 46, k: 'sway', a: 1.3 }, { p: [248, 152], e: [292, 108], r: 36, k: 'raise' }],
  34: [{ p: [237, 142], e: [287, 78], r: 48, k: 'raise' }, { p: [125, 200], e: [67, 192], r: 42, k: 'arm' }],
  36: [{ p: [132, 172], e: [70, 108], r: 58, k: 'raise' }, { p: [230, 300], e: [300, 470], r: 70, k: 'sway', a: .7 }],
  2: [{ p: [75, 232], e: [33, 422], r: 52, k: 'arm', a: .45 }, { p: [263, 232], e: [317, 422], r: 52, k: 'arm', a: .45 }, { p: [165, 150], e: [165, 18], r: 92, k: 'sway', a: .5 }],
  5: [{ p: [237, 252], e: [319, 168], r: 72, k: 'head' }, { p: [267, 392], e: [317, 495], r: 62, k: 'sway' }, { p: [167, 82], e: [115, 38], r: 50, k: 'sway' }],
  7: [{ p: [248, 199], e: [332, 249], r: 62, k: 'head' }, { p: [220, 299], e: [302, 451], r: 46, k: 'arm', a: .45 }],
  10: [{ p: [123, 141], e: [47, 441], r: 36, k: 'arm', a: .55 }],
  12: [{ p: [110, 214], e: [68, 321], r: 56, k: 'sway', a: 1.3 }, { p: [222, 199], e: [272, 167], r: 42, k: 'raise' }],
  15: [{ p: [100, 160], e: [38, 168], r: 46, k: 'arm', a: .7 }, { p: [278, 300], e: [300, 402], r: 32, k: 'sway' }],
  16: [{ p: [200, 330], e: [58, 432], r: 72, k: 'sway', a: 1.2 }],
  19: [{ p: [137, 110], e: [15, 60], r: 72, k: 'wing' }, { p: [227, 110], e: [319, 60], r: 72, k: 'wing' }, { p: [117, 300], e: [65, 422], r: 32, k: 'sway' }],
  24: [{ p: [116, 132], e: [72, 292], r: 62, k: 'arm', a: .5 }, { p: [334, 132], e: [386, 242], r: 62, k: 'arm', a: .5 }],
  26: [{ p: [80, 183], e: [38, 315], r: 52, k: 'arm', a: .55 }, { p: [260, 223], e: [302, 355], r: 52, k: 'arm', a: .55 }, { p: [200, 173], e: [252, 133], r: 50, k: 'head' }],
  27: [{ p: [169, 127], e: [87, 33], r: 72, k: 'wing' }, { p: [209, 127], e: [281, 33], r: 72, k: 'wing' }],
  32: [{ p: [76, 142], e: [24, 282], r: 56, k: 'arm', a: .45 }, { p: [254, 132], e: [296, 262], r: 56, k: 'arm', a: .45 }],
  35: [{ p: [100, 162], e: [43, 252], r: 46, k: 'arm' }, { p: [245, 60], e: [297, 200], r: 62, k: 'sway', a: 1.2 }],
  37: [{ p: [106, 122], e: [34, 252], r: 82, k: 'wing' }, { p: [256, 112], e: [328, 252], r: 82, k: 'wing' }, { p: [206, 170], e: [128, 120], r: 46, k: 'raise', a: .6 }],
  38: [{ p: [124, 173], e: [72, 141], r: 62, k: 'head' }, { p: [214, 183], e: [316, 131], r: 82, k: 'wing' }, { p: [214, 351], e: [132, 473], r: 72, k: 'sway' }],
};
// ---- メッシュ変形（絵に網をかけて曲げる） ----
let GC = 7, GR = 11;
function tri(g, img, s0, s1, s2, d0, d1, d2) {
  const u0 = s0[0], v0 = s0[1], u1 = s1[0], v1 = s1[1], u2 = s2[0], v2 = s2[1], x0 = d0[0], y0 = d0[1], x1 = d1[0], y1 = d1[1], x2 = d2[0], y2 = d2[1];
  const det = (u1 - u0) * (v2 - v0) - (u2 - u0) * (v1 - v0); if (!det) return;
  const a = ((x1 - x0) * (v2 - v0) - (x2 - x0) * (v1 - v0)) / det, b = ((x2 - x0) * (u1 - u0) - (x1 - x0) * (u2 - u0)) / det, c = ((y1 - y0) * (v2 - v0) - (y2 - y0) * (v1 - v0)) / det, d = ((y2 - y0) * (u1 - u0) - (y1 - y0) * (u2 - u0)) / det;
  const cx = (x0 + x1 + x2) / 3, cy = (y0 + y1 + y2) / 3, E = (x, y) => [x + (x - cx) * .05 + Math.sign(x - cx) * .7, y + (y - cy) * .05 + Math.sign(y - cy) * .7];
  const q0 = E(x0, y0), q1 = E(x1, y1), q2 = E(x2, y2);
  g.save(); g.beginPath(); g.moveTo(q0[0], q0[1]); g.lineTo(q1[0], q1[1]); g.lineTo(q2[0], q2[1]); g.closePath(); g.clip(); g.transform(a, c, b, d, x0 - a * u0 - b * v0, y0 - c * u0 - d * v0); g.drawImage(img, 0, 0); g.restore();
}
function mesh(g, img, iw, ih, f, alpha) {
  if (!img) return; g.save(); if (alpha != null) g.globalAlpha *= alpha;
  const src = [], dst = [];
  for (let r = 0; r <= GR; r++) for (let c = 0; c <= GC; c++) { const x = c / GC * iw, y = r / GR * ih; src.push([x, y]); dst.push(f(x, y)); }
  for (let r = 0; r < GR; r++) for (let c = 0; c < GC; c++) { const i = r * (GC + 1) + c, j = i + 1, k = i + GC + 1, l = k + 1; tri(g, img, src[i], src[j], src[k], dst[i], dst[j], dst[k]); tri(g, img, src[j], src[l], src[k], dst[j], dst[l], dst[k]); }
  g.restore();
}
function segT(px, py, ax, ay, bx, by) { const vx = bx - ax, vy = by - ay, t = cl(((px - ax) * vx + (py - ay) * vy) / (vx * vx + vy * vy)); return [Math.hypot(px - (ax + t * vx), py - (ay + t * vy)), t]; }
const ease2 = k => k * k * (3 - 2 * k);
function boneSign(b, face) { const fx = face === 'r' ? 1 : -1, vx = b.e[0] - b.p[0], vy = b.e[1] - b.p[1];
  if (b.k === 'wing') return vx < 0 ? 1 : -1; if (b.k === 'raise') return vx < 0 ? 1 : -1; return Math.sign(-vy * fx + vx * .001) || 1; }
function boneAng(b, k, p, t, ph) {
  const A = b.a || 1, wnd = ease2(seg(p, 0, .3)), st = ease2(seg(p, .3, .42)), rec = ease2(seg(p, .62, 1)), ch = ease2(seg(p, 0, .35)), go = ease2(seg(p, .35, .5)), rc = ease2(seg(p, .78, 1)), hw = S(Math.PI * cl(p));
  if (b.k === 'wing') { let a = S(t * 3.2 + ph) * .09; if (k === 'atk') a += (.42 * wnd * (1 - st) - .36 * st) * (1 - rec); if (k === 'waza') a += (S(t * 16 + ph) * .3 + .15 * ch) * (1 - rc); if (k === 'hit') a -= .2 * hw; return a * A; }
  if (b.k === 'arm' || b.k === 'head') { const m = b.k === 'head' ? .45 : 1; let a = S(t * 1.6 + ph) * .04; if (k === 'atk') a += (-.75 * wnd * (1 - st) + .6 * st) * (1 - rec) * m; if (k === 'waza') a += (-.95 * ch * (1 - go) + .75 * go) * (1 - rc) * m; if (k === 'hit') a -= .25 * hw * m; return a * A; }
  if (b.k === 'raise') { let a = S(t * 1.8 + ph) * .05; if (k === 'atk') a += (.5 * wnd * (1 - st) + .2 * st) * (1 - rec); if (k === 'waza') a += .85 * ch * (1 - rc); return a * A; }
  let a = S(t * 2.6 + ph) * .12; if (k === 'atk') a += S(t * 9 + ph) * .12 * (1 - rec); if (k === 'waza') a += S(t * 12 + ph) * .25 * (1 - rc); if (k === 'hit') a += .2 * hw; return a * A;
}
function drawArt(g, n, face, t, k, p, side, box, dpr) {
  const A = ART[n]; if (!A || !A.ok) return false;
  const im = A.skin || A.img, iw = im.width, ih = im.height, R = RIG[n] && A.part && A.skin ? RIG[n] : null;
  const tgtH = box * 1.48 * dpr, tgtW = box * 2.05 * dpr, s = Math.min(tgtH / ih, tgtW / iw);
  const flip = ((side === 'left' && face === 'r') || (side === 'right' && face === 'l')) ? -1 : 1;
  const dir = side === 'left' ? -1 : 1, U = dpr, w = S(Math.PI * cl(p)), fly = FLY.has(n);
  // 姿勢パラメータ
  let lean = S(t * 1.3 + n) * .03, breath = (S(t * 2.2 + n) + 1) / 2, sq = 0, dx = 0, dy = 0, flash = 0, ghost = 0, aura = 0, red = 0, wind = S(t * .9 + n) * .25, flow = 1;
  let phi = 0, th = 0;                                   // 武器：腕の角度の変化・武器の回転
  if (fly) dy -= (6 + S(t * 2 + n) * 5) * U;
  if (k === 'atk') {
    const wnd = ease2(seg(p, 0, .3)), st = ease2(seg(p, .3, .42)), rec = ease2(seg(p, .62, 1));
    lean = (.22 * wnd * (1 - st) - .32 * st) * (1 - rec); sq = (.07 * wnd * (1 - st) - .06 * st) * (1 - rec);
    dx = dir * (22 * st * (1 - rec) - 8 * wnd * (1 - st)) * U; wind = (-.6 * wnd + 1.2 * st) * (1 - rec); flow = 1.6;
    phi = (2.36 * wnd * (1 - st) + .66 * st) * (1 - rec); th = (-2.05 * wnd * (1 - st) + .75 * st) * (1 - rec);
    flash = st * (1 - seg(p, .42, .58)); ghost = st * (1 - rec);
  } else if (k === 'waza') {
    const ch = ease2(seg(p, 0, .35)), go = ease2(seg(p, .35, .5)), rec = ease2(seg(p, .78, 1));
    aura = Math.min(1, p * 4) * (1 - rec);
    lean = (.2 * ch * (1 - go) - .4 * go) * (1 - rec); sq = (.1 * ch * (1 - go) - .08 * go) * (1 - rec);
    dx = dir * 28 * go * (1 - rec) * U; dy -= 10 * go * (1 - rec) * U; wind = (-.8 * ch + 1.6 * go) * (1 - rec); flow = 2.4;
    phi = (2.1 * ch * (1 - go) + .5 * go) * (1 - rec); th = (-1.6 * ch * (1 - go) + 1.05 * go) * (1 - rec);
    flash = go * (1 - seg(p, .5, .66)); ghost = go * (1 - rec);
  } else if (k === 'hit') { lean = .3 * w; dx = -dir * 10 * w * U; red = w; sq = .06 * w; wind = -.8 * w; }
  if (window.__noFx) { flash = 0; ghost = 0; aura = 0; red = 0; }
  // 変形：画像の座標 (x,y) → 描く位置
  const hipY = R ? R.hip[1] : ih * (fly ? .55 : .64), hipX = R ? R.hip[0] : iw * .5, fx = iw / 2;
  let hand = null, hd = [0, 0];
  const BN = BONES[n], mir = face === 'f' && side === 'right' ? -1 : 1;
  const bs = BN ? BN.map((b, i) => { const sg = b._s || (b._s = boneSign(b, face)); const raw = boneAng(b, k, p, t, i * 1.7 + n); return { b, a: raw * (b.k === 'arm' || b.k === 'head' ? sg * mir : b.k === 'sway' ? 1 : sg), r2: b.r * .55 }; }) : null;
  if (R) { const a0 = Math.atan2(R.hand[1] - R.sh[1], R.hand[0] - R.sh[0]), L = Math.hypot(R.hand[0] - R.sh[0], R.hand[1] - R.sh[1]), a1 = a0 + phi; hd = [R.sh[0] + Co(a1) * L - R.hand[0], R.sh[1] + S(a1) * L - R.hand[1]]; }
  const def = (x, y) => {
    if (bs) { const ox = x, oy = y; for (const q of bs) { const b = q.b, r = segT(ox, oy, b.p[0], b.p[1], b.e[0], b.e[1]); if (r[0] > b.r) continue; let w = r[0] < q.r2 ? 1 : 1 - (r[0] - q.r2) / (b.r - q.r2); w *= b.k === 'sway' ? Math.pow(r[1], 1.3) : ease2(seg(r[1], 0, .3)); const a = q.a * w; if (!a) continue; const dx0 = x - b.p[0], dy0 = y - b.p[1], c = Co(a), sn = S(a); x = b.p[0] + dx0 * c - dy0 * sn; y = b.p[1] + dx0 * sn + dy0 * c; } }
    if (R) { const r = segT(x, y, R.sh[0], R.sh[1], R.hand[0], R.hand[1]), aw = cl(1 - r[0] / 30) * r[1]; x += hd[0] * aw; y += hd[1] * aw; }
    // すそ・髪・マントなど外側と下の方がなびく
    const ex = Math.pow(Math.abs(x - fx) / (iw / 2), 1.4), lw = Math.pow(cl(y / ih), 1.3), fw = ex * lw;
    x += (S(t * 4 + y * .04 + n) * .012 * iw * flow + wind * .06 * iw * lw * ex) * fw * -dir * flip;
    if (y < hipY) { const kk = (hipY - y) / hipY; y -= breath * .012 * ih * kk; x += (x - fx) * breath * .01 * kk; }
    const wl = cl((hipY + ih * .05 - y) / (hipY * .8)), a = -lean * wl * dir * flip;
    if (a) { const ddx = x - hipX, ddy = y - hipY; x = hipX + ddx * Co(a) - ddy * S(a); y = hipY + ddx * S(a) + ddy * Co(a); }
    x = fx + (x - fx) * (1 + sq * .5); y = ih + (y - ih) * (1 - sq);
    return [dx + (x - fx) * s * flip, dy + (y - ih) * s];
  };
  // 影
  g.save(); g.globalAlpha = .3; g.fillStyle = '#000'; g.beginPath(); g.ellipse(dx * .6, 0, iw * s * .32, iw * s * .06 + 2, 0, 0, TAU); g.fill(); g.restore();
  // 武器パーツの位置
  let wpn = null;
  if (R) { const hp = def(R.hand[0], R.hand[1]), wl = cl((hipY + ih * .05 - R.hand[1]) / (hipY * .8)), ang = (th - lean * wl * dir * flip) * flip; wpn = { x: hp[0], y: hp[1], ang };
    const rot = (px, py) => { const lx = (px - R.hand[0]) * s * flip, ly = (py - R.hand[1]) * s; return [hp[0] + lx * Co(ang) - ly * S(ang), hp[1] + lx * S(ang) + ly * Co(ang)]; };
    wpn.tip = rot(R.tip[0], R.tip[1]); wpn.base = rot(R.base[0], R.base[1]); }
  let drawWpn = (src, alpha) => { if (!wpn || !src) return; g.save(); g.globalAlpha *= alpha; g.translate(wpn.x, wpn.y); g.rotate(wpn.ang); g.scale(s * flip, s); g.drawImage(src, R.off[0] - R.hand[0], R.off[1] - R.hand[1]); g.restore(); };
  // 剣の軌跡
  if (R) { const tr = g.canvas._tr || (g.canvas._tr = []), fast = (k === 'atk' && p > .28 && p < .5) || (k === 'waza' && p > .33 && p < .56); if (fast) tr.push({ tip: wpn.tip, base: wpn.base, t }); while (tr.length && t - tr[0].t > .14) tr.shift();
    if (tr.length > 1) { g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 1; i < tr.length; i++) { const a = tr[i - 1], b = tr[i], kk = 1 - (t - b.t) / .14; g.fillStyle = `rgba(255,${130 + kk * 110 | 0},${50 + kk * 60 | 0},${kk * .7})`; g.beginPath(); g.moveTo(a.base[0], a.base[1]); g.lineTo(a.tip[0], a.tip[1]); g.lineTo(b.tip[0], b.tip[1]); g.lineTo(b.base[0], b.base[1]); g.closePath(); g.fill(); } g.restore(); } }
  const fine = (BN || R) && k !== 'idle'; if (window.LITE) { GC = fine ? 6 : 4; GR = fine ? 9 : 6; } else { GC = fine ? 10 : 7; GR = fine ? 15 : 11; }
  // いったん1枚に描いてから、色をつけた残像・光を重ねる（網目が出ないように）
  const cv = g.canvas, B = cv._buf || (cv._buf = document.createElement('canvas')), T2 = cv._tb || (cv._tb = document.createElement('canvas'));
  if (B.width !== cv.width || B.height !== cv.height) { B.width = T2.width = cv.width; B.height = T2.height = cv.height; }
  const b = B.getContext('2d'); b.setTransform(1, 0, 0, 1, 0, 0); b.clearRect(0, 0, B.width, B.height); b.setTransform(g.getTransform());
  mesh(b, im, iw, ih, def, 1); if (wpn) { const gg = g; g = b; drawWpn(A.part, 1); g = gg; }
  const tinted = (col) => { const tb = T2.getContext('2d'); tb.setTransform(1, 0, 0, 1, 0, 0); tb.globalCompositeOperation = 'copy'; tb.drawImage(B, 0, 0); tb.globalCompositeOperation = 'source-atop'; tb.fillStyle = col; tb.fillRect(0, 0, T2.width, T2.height); tb.globalCompositeOperation = 'source-over'; return T2; };
  const put = (src, alpha, ox, scl) => { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = alpha; if (scl) { const m = g.canvas, cx = m.width / 2, cy = m.height * .9; g.translate(cx, cy); g.scale(scl, scl); g.translate(-cx, -cy); } g.drawImage(src, ox || 0, 0); g.restore(); };
  if (aura > 0) { const tc = tinted(A.col || '#ffffff'); g.save(); if (!window.LITE) g.filter = `blur(${6 * U}px)`; put(tc, .7 * aura, 0, 1.07 + .04 * S(t * 12)); g.filter = 'none'; g.restore(); }
  if (ghost > 0) { const tc = tinted(A.col || '#ffffff'); put(tc, .32 * ghost, -dir * 18 * U); put(tc, .16 * ghost, -dir * 36 * U); }
  put(B, 1, 0);
  if (flash > 0) put(tinted('#ffffff'), .8 * flash, 0);
  if (red > 0) put(tinted('#ff2a3a'), .45 * red, 0);
  return true;
}
// ---- 漫画風（白黒＋スクリーントーン）に加工 ----
const MANGA = {};
function mangaOf(n, src) {
  if (MANGA[n]) return MANGA[n];
  const W = src.width, H = src.height, c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d');
  let d;
  try { g.drawImage(src, 0, 0); d = g.getImageData(0, 0, W, H); } catch (e) { g.clearRect(0, 0, W, H); g.filter = 'grayscale(1) contrast(1.9) brightness(1.15)'; g.drawImage(src, 0, 0); g.filter = 'none'; return MANGA[n] = c; }
  const a = d.data;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = (y * W + x) * 4; if (a[i + 3] < 10) continue;
    const L = (a[i] * .3 + a[i + 1] * .55 + a[i + 2] * .15) / 255;
    // 輪郭（明るさが急に変わる所）を黒く
    const j = i + 4 * 2, Lr = x < W - 2 ? (a[j] * .3 + a[j + 1] * .55 + a[j + 2] * .15) / 255 : L;
    const k2 = i + W * 4 * 2, Ld = y < H - 2 ? (a[k2] * .3 + a[k2 + 1] * .55 + a[k2 + 2] * .15) / 255 : L;
    const edge = Math.abs(L - Lr) + Math.abs(L - Ld) > .34;
    let v;
    if (edge || L < .13) v = 15;
    else if (L < .36) v = ((x + y) % 4 < 1 || (x % 4 === 0 && y % 4 === 0)) ? 20 : 245;       // 細かい網点
    else if (L < .58) v = ((x % 5 === 0) && (y % 5 === 0)) ? 40 : 250;                    // 薄い網点
    else v = 255;
    a[i] = a[i + 1] = a[i + 2] = v;
  }
  g.putImageData(d, 0, 0);
  return MANGA[n] = c;
}
// ---- テキスト（縦書き・擬音） ----
function vtext(g, str, x, y, size, fill, stroke, sw) {
  g.font = `900 ${size}px "M PLUS Rounded 1c","Hiragino Sans","Noto Sans JP",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
  [...str].forEach((ch, i) => { const yy = y + i * size * 1.02; const rot = 'ー〜…'.includes(ch); g.save(); g.translate(x, yy); if (rot) g.rotate(Math.PI / 2); if (stroke) { g.lineJoin = 'round'; g.strokeStyle = stroke; g.lineWidth = sw; g.strokeText(ch, 0, 0); } g.fillStyle = fill; g.fillText(ch, 0, 0); g.restore(); });
}
function sfx(g, str, x, y, size, col, rot, sc) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(sc, sc);
  g.font = `900 ${size}px "M PLUS Rounded 1c","Hiragino Sans",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  g.strokeStyle = '#000'; g.lineWidth = size * .22; g.strokeText(str, 0, 0);
  g.strokeStyle = '#fff'; g.lineWidth = size * .1; g.strokeText(str, 0, 0);
  const gr = g.createLinearGradient(0, -size / 2, 0, size / 2); gr.addColorStop(0, '#fff'); gr.addColorStop(.5, col); gr.addColorStop(1, '#000'); g.fillStyle = gr; g.fillText(str, 0, 0);
  g.restore();
}
function bubble(g, x, y, w, h, spiky) {
  g.save(); g.beginPath();
  const N = spiky ? 28 : 40;
  for (let i = 0; i <= N; i++) { const a = i / N * TAU, r = spiky && i % 2 ? 1.18 : 1; const px = x + Co(a) * w / 2 * r, py = y + S(a) * h / 2 * r; i ? g.lineTo(px, py) : g.moveTo(px, py); }
  g.closePath(); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 3; g.strokeStyle = '#000'; g.stroke(); g.restore();
}
function speedRadial(g, W, H, cx, cy, col, t, dens, alpha) {
  g.save(); g.translate(cx, cy); g.globalAlpha = alpha;
  for (let i = 0; i < dens; i++) {
    const a = (i * 2.399 + Math.floor(t * 18) * .37) % TAU, r0 = 60 + ((i * 97) % 90), r1 = Math.max(W, H) * 1.1, wd = 1 + (i % 4) * 1.6;
    g.fillStyle = typeof col === 'string' ? col : col[i % col.length];
    g.beginPath(); g.moveTo(Co(a - .004 * wd) * r0, S(a - .004 * wd) * r0); g.lineTo(Co(a) * r1 - S(a) * wd * 4, S(a) * r1 + Co(a) * wd * 4); g.lineTo(Co(a) * r1 + S(a) * wd * 4, S(a) * r1 - Co(a) * wd * 4); g.closePath(); g.fill();
  }
  g.restore();
}
const PAL = { fire: ['#fff3a0', '#ffb33a', '#ff5a1a', '#c81e0e'], water: ['#ffffff', '#9fe6ff', '#3fa9ff', '#1a4ad0'], wood: ['#f0ffd8', '#9be35a', '#3fbf3a', '#1f6a24'], light: ['#ffffff', '#fff3a0', '#ffd23f', '#ff9d00'], dark: ['#f0d8ff', '#c08bff', '#7a2cff', '#2a0a5a'] };
const SFX = { fire: ['ゴォォッ!!', 'ドゴォン!!'], water: ['ザバァッ!!', 'ドドォン!!'], wood: ['ズガガッ!!', 'メキメキッ!!'], light: ['キィィン!!', 'ズドォン!!'], dark: ['ズォォッ!!', 'ドォン!!'] };

// ---- 必殺技のシネマ演出（レア度で豪華さが変わる） ----
// o: {n, el, name, skill, line, rarity, getSrc(), scene}
function cinematic(o) {
  return new Promise(res => {
    const app = document.getElementById('app'), cv = document.getElementById('cine');
    const R = app.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
    const W = R.width, H = R.height; cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px'; cv.style.display = 'block';
    const g = cv.getContext('2d');
    const src = o.getSrc(), manga = src && (o.rarity >= 4 || (o.rarity >= 3 && !o.foe)) ? mangaOf(o.n + (o.proc ? 'p' : ''), src) : null;
    const pal = PAL[o.el], sc = o.scene;
    const MD = o.rarity >= 5 ? 1.6 : o.rarity >= 4 ? 1.25 : (o.rarity >= 3 && !o.foe) ? 1.05 : 0, SD = o.rarity >= 6 ? 2.9 : o.rarity >= 5 ? 2.4 : o.rarity >= 4 ? 2.1 : 1.8, ID = o.impact ? ((window.BIG_IMPACT && window.BIG_IMPACT[o.n]) ? window.BIG_IMPACT[o.n].d : (o.rarity >= 5 ? 2.1 : 1.8)) : 0, D = MD + SD + ID + .25;
    const T0 = performance.now();
    function drawSrc(img, x, y, h, flip) { if (!img) return; const s = h / img.height; g.save(); g.translate(x, y); g.scale(flip ? -s : s, s); g.drawImage(img, -img.width / 2, -img.height); g.restore(); }
    function frame(now) { try { frame2(now); } catch (e) { console.error(e); g.restore && g.setTransform(1, 0, 0, 1, 0, 0); } if ((now - T0) / 1000 < D) requestAnimationFrame(frame); else { cv.style.display = 'none'; if (o._hid && !o._shown) { o._shown = 1; o.impact.hide && o.impact.hide(false); } res(); } }
    function frame2(now) {
      const t = (now - T0) / 1000; g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
      if (t < MD) {
        // ===== 漫画のコマ =====
        const k = t / MD;
        g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
        speedRadial(g, W, H, W * .5, H * .38, '#000', 0, 90, .5);
        const s1 = ease(seg(k, 0, .2));
        g.save(); g.translate(lerp(-W, 0, s1), 0);
        g.beginPath(); g.moveTo(W * .04, H * .08); g.lineTo(W * .96, H * .05); g.lineTo(W * .96, H * .56); g.lineTo(W * .04, H * .62); g.closePath();
        g.fillStyle = '#fff'; g.fill(); g.save(); g.clip();
        speedRadial(g, W, H, W * .5, H * .34, '#000', 0, 60, .8);
        if (manga) drawSrc(manga, W * .5, H * (.62 + .015 * S(t * 3)), H * .52 * (1 + k * .06), true);
        g.restore(); g.lineWidth = 5; g.strokeStyle = '#000'; g.stroke(); g.restore();
        const s2 = ease(seg(k, .22, .4));
        if (s2 > 0) {
          g.save(); g.translate(lerp(W, 0, s2), 0);
          g.beginPath(); g.moveTo(W * .3, H * .6); g.lineTo(W * .96, H * .57); g.lineTo(W * .96, H * .92); g.lineTo(W * .3, H * .95); g.closePath();
          g.fillStyle = '#fff'; g.fill(); g.save(); g.clip();
          if (manga) { const fc = FACEC[o.n] || [.5, .2, .5], mw = manga.width, mh = manga.height, sz = fc[2] * mw * .8, sx = fc[0] * mw - sz / 2, sy = fc[1] * mh - sz / 2, bw = W * .7, bh = H * .38, sc = Math.max(bw / sz, bh / sz); g.save(); g.translate(W * .63, H * .76); g.scale(-1, 1); g.drawImage(manga, sx, sy, sz, sz, -sz * sc / 2, -sz * sc / 2, sz * sc, sz * sc); g.restore(); }
          g.restore(); g.lineWidth = 5; g.strokeStyle = '#000'; g.stroke(); g.restore();
        }
        const s3 = seg(k, .38, .5);
        if (s3 > 0) { const bs = .6 + .4 * ease(s3); g.save(); g.translate(W * .17, H * .76); g.scale(bs, bs); bubble(g, 0, 0, W * .27, H * .3, true); vtext(g, o.line.slice(0, 8), 8, -H * .1, 15, '#000'); if (o.line.length > 8) vtext(g, o.line.slice(8, 16), -12, -H * .1, 15, '#000'); g.restore(); }
        const s4 = seg(k, .52, .65);
        if (s4 > 0) for (let i = 0; i < 4; i++) sfx(g, 'ゴ', W * (.12 + i * .05), H * (.14 + i * .07), 40 + i * 6, '#555', -.2, .6 + .4 * ease(s4) + .04 * S(t * 30 + i));
        if (o.rarity >= 5 && k > .6) { const u = ease(seg(k, .6, .75)); g.save(); g.translate(W * .78, H * .5); g.rotate(-.15); g.scale(2 - u, 2 - u); g.globalAlpha = u; if (o.rarity >= 6) { const rg = g.createLinearGradient(-34, -34, 34, 34); ['#ff5a5a', '#ffe14a', '#5aff8a', '#5ac8ff', '#ff5ac8'].forEach((c, i) => rg.addColorStop(i / 4, c)); g.fillStyle = rg; g.shadowColor = '#fff'; g.shadowBlur = 16; } else g.fillStyle = '#c8960a'; g.strokeStyle = '#000'; g.lineWidth = 4; g.beginPath(); g.rect(-34, -34, 68, 68); g.fill(); g.stroke(); g.shadowBlur = 0; g.fillStyle = '#fff'; g.font = '900 26px serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 3; g.strokeStyle = '#000'; const L = o.rarity >= 6 ? ['神', '話'] : ['伝', '説']; g.strokeText(L[0], 0, -14); g.strokeText(L[1], 0, 15); g.fillText(L[0], 0, -14); g.fillText(L[1], 0, 15); g.restore(); }
        // 次の場面へのワイプ（斜めの黒帯）
        if (k > .9) { const u = seg(k, .9, 1); g.fillStyle = '#000'; g.beginPath(); g.moveTo(W * (1.4 - u * 2.2), 0); g.lineTo(W * (1.9 - u * 2.2), 0); g.lineTo(W * (1.4 - u * 2.2), H); g.lineTo(W * (.9 - u * 2.2), H); g.fill(); }
      } else if (t < MD + SD) {
        // ===== キャラ専用の場面 =====
        const k = (t - MD) / SD;
        g.save(); try { sc.f(g, W, H, t, k, src); } catch (e) { console.error(e); } g.restore();
        // 擬音（キャラ専用）
        const u = seg(k, .05, .2); if (u > 0) { g.font = '900 48px "M PLUS Rounded 1c",sans-serif'; const mw = g.measureText(sc.sfx).width; sfx(g, sc.sfx, W * .5, H * .12, Math.min(52, 48 * W * .86 / mw), pal[2], -.08, .7 + .3 * back(u)); }
        // 技名の帯
        const nb = ease(seg(k, 0, .12));
        g.save(); g.translate(lerp(-W, 0, nb), 0); g.fillStyle = 'rgba(0,0,0,.65)'; g.beginPath(); g.moveTo(0, H * .9); g.lineTo(W * .86, H * .9); g.lineTo(W * .8, H * .97); g.lineTo(0, H * .97); g.fill();
        g.font = '900 13px "M PLUS Rounded 1c",sans-serif'; g.textBaseline = 'middle'; g.fillStyle = pal[1]; g.fillText(o.name, 12, H * .915);
        g.font = '900 20px "M PLUS Rounded 1c",sans-serif'; g.fillStyle = '#fff'; g.fillText(o.skill, 12, H * .95);
        g.fillStyle = o.rarity >= 6 ? '#ff9df0' : o.rarity >= 5 ? '#ffd23f' : o.rarity >= 4 ? '#d8b8ff' : '#bfe9ff'; g.font = '900 12px sans-serif'; g.fillText('★'.repeat(o.rarity), W * .62, H * .93); g.restore();
        if (o.rarity === 5) { g.save(); g.strokeStyle = '#ffd23f'; g.lineWidth = 6; g.shadowColor = '#ffd23f'; g.shadowBlur = 16; g.strokeRect(3, 3, W - 6, H - 6); g.restore(); }
      } else if (t < MD + SD + ID) {
        // ===== 敵に当たる場面 =====
        const k = (t - MD - SD) / ID;
        if (o.impact.field) { g.clearRect(0, 0, W, H); if (!o._hid) { o._hid = 1; o.impact.hide && o.impact.hide(true); } }
        g.save(); try { window.IMPACT(g, W, H, t, k, { ...o.impact, ref: o.impact, n: o.n, rarity: o.rarity, attacker: src }); } catch (e) { console.error(e); } g.restore();
        if (k < .08) { g.fillStyle = `rgba(0,0,0,${1 - k / .08})`; g.fillRect(0, 0, W, H); }
        if (o.rarity === 5) { g.save(); g.strokeStyle = '#ffd23f'; g.lineWidth = 6; g.shadowColor = '#ffd23f'; g.shadowBlur = 16; g.strokeRect(3, 3, W - 6, H - 6); g.restore(); }
      } else {
        const k = (t - MD - SD - ID) / .25; if (o.impact && o.impact.field) { g.clearRect(0, 0, W, H); g.fillStyle = `rgba(6,4,16,${.4 * (1 - k)})`; g.fillRect(0, 0, W, H); if (o._hid && !o._shown) { o._shown = 1; o.impact.hide && o.impact.hide(false); } } else { g.fillStyle = `rgba(0,0,0,${1 - k})`; g.fillRect(0, 0, W, H); }
      }
    }
    requestAnimationFrame(frame);
  });
}
window.ART_API = { ART, HD, load, drawArt, cinematic, mangaOf };
})();
