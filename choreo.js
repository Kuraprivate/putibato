// キャラごとの必殺技の振り付け（どのエフェクトを、いつ、どこに出すか）
// fx: [エフェクト名, 開始, 終了, {at:'T'敵の中心|'G'敵の足元|'A'自分|'S'敵の上空|'C'画面中央, dx,dy, ...}]
// c:1 = 必殺技シーンだけ（バトル画面では出さない）、bf:1 = バトル画面だけ、b:1 = 敵より奥に描く
(function () {
const C = {};
C[1] = { mv: 'fly', bg: ['#2a2200', '#5a4a00'], hits: [.3, .45, .6, .78], words: ['チクッ', 'ズドド', 'バリッ', 'ピシャーン!!'], col: '#ffe14a',
  fx: [['volley', 0, .45, { at: 'T', n: 18, col: '#ffe14a' }], ['lightning', .35, .85, { at: 'T', n: 3, col: '#ffe14a' }], ['starburst', .7, 1, { at: 'T', col: '#ffe14a' }]] };
C[2] = { mv: 'stand', bg: ['#0a2a0a', '#2a5a1a'], hits: [.2, .35, .55, .75], words: ['ゴゴッ', 'メキメキ', 'ギュウッ', '大地の力!!'], col: '#8be36b',
  fx: [['pillars', 0, .45, { at: 'T', col: '#6a4a2a', top: '#a08050' }], ['vines', .15, .8, { at: 'T', flower: '#ff8ad6' }], ['storm', .4, 1, { at: 'T', kind: 'leaf' }], ['heal', .6, 1, { at: 'A', leaf: true }], ['impact', 0.73, 0.85, { at: 'T', r: 150 }], ['speed', 0.50, 0.80, { at: 'T', a: .7 }]] };
C[3] = { mv: 'fly', bg: ['#02102a', '#0a3a6a'], hits: [.3, .45, .6, .72], words: ['ビリッ', 'ビリビリ', 'バチッ', 'パァン!!'], col: '#c9a7ff',
  fx: [['bubble', 0, .8, { at: 'T', r: 115, col: '#c9a7ff' }], ['lightning', .25, .7, { at: 'T', n: 4, col: '#c9a7ff' }], ['storm', .5, 1, { at: 'T', kind: 'snow', n: 30 }]] };
C[4] = { mv: 'stand', bg: ['#2a1a0a', '#5a3a1a'], hits: [.6, .68, .76, .86], words: ['カチッ', 'ゴォッ', 'ボォン', 'ドガァン!!'], col: '#ffb33a',
  fx: [['timestop', 0, .58, { at: 'T', col: '#ffb33a', c: 1 }], ['flames', .5, 1, { at: 'G', dy: -.02, pal: 'fire' }], ['explosion', .62, 1, { at: 'T', r: 130 }], ['flames', 0, .6, { at: 'G', bf: 1 }]] };
C[5] = { mv: 'stand', bg: ['#0a3a7a', '#021028'], hits: [.35, .5, .62, .74, .86], words: ['ザバッ', 'ゴォォ', 'ザザァ', 'ドドッ', '大海嘯!!'], col: '#3fa9ff',
  fx: [['whirlpool', 0, .95, { at: 'G', b: 1, r: 190 }], ['serpent', .05, .82, { at: 'T', col: '#3fa9ff' }], ['splash', .7, 1, { at: 'T', n: 40 }], ['beam', .2, .6, { at: 'T', pal: 'blue', w: 50 }], ['impact', 0.84, 0.96, { at: 'T', r: 150 }], ['speed', 0.61, 0.91, { at: 'T', a: .7 }]] };
C[6] = { mv: 'vanish', bg: ['#05000c', '#1a0a30'], hits: [.4, .55, .7, .86], words: ['ズズッ', 'グッ', 'ズズズ', '奪う…'], col: '#b67bff',
  fx: [['hands', 0, .8, { at: 'T' }], ['wisps', .3, .95, { at: 'T', col: '#c9a7ff' }], ['blackhole', .55, 1, { at: 'T', r: 55 }]] };
C[7] = { mv: 'dash', bg: ['#bfe9ff', '#1a4ab0'], hits: [.15, .3, .45, .62, .86], words: ['ザシュ', 'ズバッ', 'ザッ', 'ヒュオォ', 'パキィン!!'], col: '#bfefff',
  fx: [['claws', 0, .5, { at: 'T', col: '#8fdcff', n: 3 }], ['breath', .3, .62, { at: 'T', pal: 'ice' }], ['ice', .45, 1, { at: 'T' }], ['impact', 0.84, 0.96, { at: 'T', r: 150 }], ['speed', 0.61, 0.91, { at: 'T', a: .7 }]] };
C[8] = { mv: 'fly', bg: ['#d8ffc8', '#3a8a3a'], hits: [.3, .5, .72], words: ['ヒュルル', 'サァッ', 'ふわっ'], col: '#8be36b',
  fx: [['storm', 0, .85, { at: 'T', kind: 'petal', col: '#ffd0f0' }], ['tornado', .15, .85, { at: 'G', col: '#d6ffc2', leaf: '#8be36b', h: 220 }], ['heal', .5, 1, { at: 'A', leaf: true }]] };
C[9] = { mv: 'leap', bg: ['#dff6ff', '#3a6aa0'], hits: [.3, .55], words: ['ズシャ', '皇帝の号令!!'], col: '#ffd23f',
  fx: [['crystals', 0, .55, { at: 'T', col: '#9fdcff' }], ['starburst', .4, .85, { at: 'T', col: '#ffd23f' }], ['power', .5, 1, { at: 'A', dy: .12, col: '#ffd23f' }]] };
C[10] = { mv: 'dash', bg: ['#0a0010', '#2a0a3a'], hits: [.15, .35, .55, .78], words: ['ザンッ', 'ズバァ', 'ヒュゥ', '断罪!!'], col: '#b67bff',
  fx: [['crescent', .05, .45, { at: 'T', col: '#b67bff', rot: .3 }], ['crescent', .25, .65, { at: 'T', col: '#7a3cff', rot: -.5, a0: -.6, sweep: -2.6 }], ['wisps', .4, .9, { at: 'T', col: '#c9a7ff' }], ['kanji', .6, 1, { at: 'T', dx: .14, dy: -.12, t: '断', bg: '#3a0a4a', c: 1 }], ['impact', 0.76, 0.88, { at: 'T', r: 150 }], ['speed', 0.53, 0.83, { at: 'T', a: .7 }]] };
C[11] = { mv: 'leap', bg: ['#2a1a0a', '#5a4a2a'], hits: [.35, .5, .66], words: ['ドスン', 'ゴゴゴ', 'ドガッ!!'], col: '#c8a870',
  fx: [['shockwave', .3, .8, { at: 'G' }], ['pillars', .32, .92, { at: 'T', n: 6 }], ['storm', .5, 1, { at: 'T', kind: 'leaf' }]] };
C[12] = { mv: 'stand', bg: ['#020818', '#0a2a4a'], hits: [.4, .6, .82], words: ['ゆらっ', 'ボウッ', '冥界の灯!!'], col: '#6be3ff',
  fx: [['circle', 0, .85, { at: 'G', col: '#6be3ff', b: 1 }], ['wisps', .15, .8, { at: 'T', col: '#6be3ff', n: 10 }], ['explosion', .75, 1, { at: 'T', pal: 'blue', smoke: '#0a2a4a' }], ['impact', 0.80, 0.92, { at: 'T', r: 150 }], ['speed', 0.57, 0.87, { at: 'T', a: .7 }]] };
C[13] = { mv: 'leap', bg: ['#c81e1e', '#7a0a0a'], hits: [.3, .55], words: ['チャリン', '大福招き!!'], col: '#ffd23f',
  fx: [['coins', 0, .75, { at: 'G' }], ['starburst', .35, .8, { at: 'T', col: '#ffd23f' }], ['power', .5, 1, { at: 'A', dy: .12, col: '#ffd23f' }]] };
C[14] = { mv: 'leap', bg: ['#2a1a08', '#6a4a10'], hits: [.45, .6, .82], words: ['ガブッ', 'ガリガリ', 'ゴクン!!'], col: '#e07bff',
  fx: [['coins', 0, .45, { at: 'T' }], ['jaws', .2, .8, { at: 'T', c: 1 }], ['poison', .55, 1, { at: 'T', col: '#e07bff' }], ['explosion', .3, .8, { at: 'T', col: '#e07bff', r: 70, bf: 1 }]] };
C[15] = { mv: 'stand', bg: ['#1a3a1a', '#7ab06a'], hits: [.3, .4, .5, .6, .82], words: ['ヒュン', 'ヒュヒュン', 'ズドド', 'ドドド', '千矢の嵐!!'], col: '#b6ff8a',
  fx: [['circle', 0, .45, { at: 'G', col: '#b6ff8a', b: 1 }], ['volley', .15, .7, { at: 'T', from: 'S', n: 26, shape: 'arrow', col: '#b6ff8a', spread0: 320 }], ['tornado', .55, 1, { at: 'G', col: '#d6ffc2', leaf: '#8be36b' }], ['impact', 0.80, 0.92, { at: 'T', r: 150 }], ['speed', 0.57, 0.87, { at: 'T', a: .7 }]] };
C[16] = { mv: 'fly', bg: ['#2a5aa0', '#0a1a4a'], hits: [.3, .5, .74], words: ['ラ〜♪', 'ルル〜♪', 'パシャン!!'], col: '#ff9fd0',
  fx: [['sound', 0, .6, { at: 'T', col: '#ff9fd0' }], ['whirlpool', .1, .9, { at: 'G', b: 1 }], ['bubble', .3, .95, { at: 'T' }], ['heal', .6, 1, { at: 'A', col: '#8fdcff' }], ['impact', 0.72, 0.84, { at: 'T', r: 150 }], ['speed', 0.49, 0.79, { at: 'T', a: .7 }]] };
C[17] = { mv: 'leap', bg: ['#2a1a3a', '#5a4a2a'], hits: [.3, .55, .72], words: ['ポフッ', 'モワァ', 'ボフン!!'], col: '#c9ff6a',
  fx: [['smokebomb', 0, .6, { at: 'T', col: '#b78bd6' }], ['poison', .2, 1, { at: 'T', col: '#c9ff6a' }], ['explosion', .6, 1, { at: 'T', pal: 'toxic', smoke: '#5a3a6a' }]] };
C[18] = { mv: 'fly', bg: ['#0a1a2a', '#1a4a6a'], hits: [.45, .55, .65, .82], words: ['ロックオン', 'ドン', 'ドドン', '破壊完了'], col: '#44ccff',
  fx: [['missiles', 0, .75, { at: 'T', col: '#44ccff', n: 8 }], ['starburst', .65, 1, { at: 'T', col: '#44ccff' }], ['beam', .55, .85, { at: 'T', from: 'S', pal: 'blue', w: 40 }]] };
C[19] = { mv: 'fly', bg: ['#1a0010', '#4a0a2a'], hits: [.4, .55, .82], words: ['ふふっ', 'ザクッ', '魅了の宴!!'], col: '#ff6bd6',
  fx: [['moon', 0, 1, { at: 'S', dx: .15, dy: .2, col: '#ff6bd6', b: 1, c: 1 }], ['storm', 0, .8, { at: 'T', kind: 'bat', col: '#2a0a3a' }], ['claws', .35, .75, { at: 'T', col: '#ff6bd6', n: 2 }], ['storm', .3, .95, { at: 'T', kind: 'petal', col: '#c81e4a' }], ['power', .6, 1, { at: 'A', dy: .12, col: '#ff6bd6' }], ['impact', 0.80, 0.92, { at: 'T', r: 150 }], ['speed', 0.57, 0.87, { at: 'T', a: .7 }]] };
C[20] = { mv: 'leap', bg: ['#3a1a0a', '#7a3a1a'], hits: [.42, .58], words: ['ドゴォッ', '鬼神の一撃!!'], col: '#ffcf8a',
  fx: [['shockwave', .35, .85, { at: 'G' }], ['pillars', .38, .92, { at: 'T', col: '#6a3a2a', top: '#a06040' }], ['explosion', .45, 1, { at: 'T' }]] };
C[21] = { mv: 'fly', bg: ['#020a2a', '#0a2a6a'], hits: [.35, .45, .55, .65, .86], words: ['ゴォ', 'バリッ', 'ズガァ', 'バリバリ', 'アズール・ノヴァ!!'], col: '#5ab0ff',
  fx: [['circle', 0, .4, { at: 'A', col: '#5ab0ff', sy: .9, r: 70, c: 1 }], ['breath', .22, .75, { at: 'T', pal: 'blue', col: '#8fdcff', bolt: 1 }], ['lightning', .45, .95, { at: 'T', col: '#8fdcff', n: 5 }], ['shockwave', .7, 1, { at: 'G', col: '#8fdcff' }], ['beam', .3, .7, { at: 'T', pal: 'blue', w: 60 }], ['impact', 0.84, 0.96, { at: 'T', r: 150 }], ['speed', 0.61, 0.91, { at: 'T', a: .7 }]] };
C[22] = { mv: 'dash', bg: ['#2a0404', '#5a0a0a'], hits: [.12, .28, .45, .68], words: ['ザンッ', 'ズバッ', 'ゴォッ', '煉獄・千刃!!'], col: '#ff4b2a',
  fx: [['crescent', .05, .4, { at: 'T', col: '#ff4b2a', rot: .4 }], ['crescent', .2, .55, { at: 'T', col: '#ff8a2a', rot: -.5, a0: -.6, sweep: -2.6 }], ['ink', .35, .8, { at: 'T', col: '#1a0000', edge: '#ff5a2a', ang: .3, c: 1 }], ['flames', .42, 1, { at: 'G' }], ['kanji', .62, 1, { at: 'T', dx: .12, dy: -.15, t: '斬', c: 1 }], ['impact', 0.66, 0.78, { at: 'T', r: 150 }], ['speed', 0.43, 0.73, { at: 'T', a: .7 }]] };
C[23] = { mv: 'stand', bg: ['#05000a', '#1a0a20'], hits: [.4, .5, .6, .7, .86], words: ['ひれ伏せ', 'ドォン', 'ズドン', 'ドガァ', '死霊の大魔法陣!!'], col: '#7aff5a',
  fx: [['circle', 0, .6, { at: 'G', col: '#9bff6a', pillar: 1, b: 1, r: 150 }], ['hands', .1, .6, { at: 'T', col: '#7aff5a' }], ['meteors', .35, 1, { at: 'T', pal: 'toxic', rock: '#1a1a2a', n: 6 }], ['impact', 0.84, 0.96, { at: 'T', r: 150 }], ['speed', 0.61, 0.91, { at: 'T', a: .7 }]] };
C[24] = { mv: 'stand', bg: ['#2a0a00', '#5a1a00'], hits: [.3, .45, .6, .75, .88], words: ['ゴゴゴ', 'ドォン', 'ズドン', 'ドドォ', '大噴火!!'], col: '#ff7a1a',
  fx: [['lava', 0, .8, { at: 'T', c: 1 }], ['flames', 0, .7, { at: 'G', bf: 1 }], ['meteors', .25, .95, { at: 'T', n: 5, pal: 'fire' }], ['shockwave', .6, 1, { at: 'G', col: '#ff9a3a' }], ['impact', 0.86, 0.98, { at: 'T', r: 150 }], ['speed', 0.63, 0.93, { at: 'T', a: .7 }]] };
C[25] = { mv: 'leap', bg: ['#bfe9ff', '#3fa9ff'], hits: [.32, .72], words: ['ぷるん', 'パシャーン!!'], col: '#8fdcff',
  fx: [['bubble', 0, .9, { at: 'T' }], ['splash', .4, .9, { at: 'G', n: 30 }], ['heal', .5, 1, { at: 'A', col: '#8fdcff' }]] };
C[26] = { mv: 'dash', bg: ['#0a0000', '#3a0404'], hits: [.15, .27, .39, .51, .78], words: ['ガルッ', 'ザシュ', 'ズバァ', 'ガアッ', '狂月の咆哮!!'], col: '#ff2a2a',
  fx: [['moon', 0, 1, { at: 'S', dx: .2, dy: .2, col: '#ff2a2a', b: 1, c: 1 }], ['claws', .1, .7, { at: 'T', col: '#ff2a2a', n: 4, L: 340 }], ['shockwave', .6, 1, { at: 'G', col: '#ff6a6a' }], ['power', .6, 1, { at: 'A', dy: .12, col: '#ff2a2a' }], ['impact', 0.76, 0.88, { at: 'T', r: 150 }], ['speed', 0.53, 0.83, { at: 'T', a: .7 }]] };
C[27] = { mv: 'fly', bg: ['#e8fbff', '#6ab0e8'], hits: [.3, .6, .82], words: ['ヒュウ', 'ピキピキ', 'パキーン!!'], col: '#bfe9ff',
  fx: [['storm', 0, 1, { at: 'T', kind: 'snow', r: 220 }], ['breath', .1, .5, { at: 'T', pal: 'ice' }], ['ice', .35, 1, { at: 'T' }], ['impact', 0.80, 0.92, { at: 'T', r: 150 }], ['speed', 0.57, 0.87, { at: 'T', a: .7 }]] };
C[28] = { mv: 'vanish', bg: ['#000000', '#1a0a2a'], hits: [.3, .45, .62, .86], words: ['ギリッ', 'ズン', '…', '虚無の断罪!!'], col: '#9b5cff',
  fx: [['gravity', 0, .6, { at: 'G', col: '#7a3cff' }], ['chains', 0, .55, { at: 'T', glow: '#7a3cff' }], ['crescent', .55, .88, { at: 'T', col: '#9b5cff', r: 260, w: 60, sweep: 3, rot: .1 }], ['ink', .58, .95, { at: 'T', col: '#000000', edge: '#9b5cff', ang: -.1, L: 520, c: 1 }], ['kanji', .66, 1, { at: 'T', dx: .14, dy: -.14, t: '滅', bg: '#2a0a4a', c: 1 }], ['impact', 0.84, 0.96, { at: 'T', r: 150 }], ['speed', 0.61, 0.91, { at: 'T', a: .7 }]] };
C[29] = { mv: 'fly', bg: ['#3a0a00', '#ff7a1a'], hits: [.45, .6, .78], words: ['ゴォッ', 'ボォォ', '転生の炎!!'], col: '#ffb347',
  fx: [['firebird', 0, .75, { at: 'T' }], ['flames', .4, 1, { at: 'G', pal: 'fire' }], ['heal', .55, 1, { at: 'A', col: '#ffb347' }], ['impact', 0.76, 0.88, { at: 'T', r: 150 }], ['speed', 0.53, 0.83, { at: 'T', a: .7 }]] };
C[30] = { mv: 'stand', bg: ['#dfeeff', '#4a7ad8'], hits: [.35, .45, .55, .65, .86], words: ['ズン', 'ザクッ', 'ズガッ', 'ズドン', 'ジャッジメント!!'], col: '#ffd23f',
  fx: [['holy', 0, .82, { at: 'T' }], ['swords', .2, .88, { at: 'G', dy: -.02, n: 11, w: 360 }], ['starburst', .7, 1, { at: 'T', col: '#ffd23f' }], ['beam', .55, .9, { at: 'T', from: 'S', pal: 'gold', w: 64 }], ['impact', 0.84, 0.96, { at: 'T', r: 150 }], ['speed', 0.61, 0.91, { at: 'T', a: .7 }]] };
C[31] = { mv: 'fly', bg: ['#2a1a40', '#6a4a1a'], hits: [.6, .7, .84], words: ['カチッ', 'チクタク', '時を駆けろ!!'], col: '#ffd27a',
  fx: [['timestop', 0, .62, { at: 'T', col: '#ffd27a', c: 1 }], ['volley', .4, .78, { at: 'T', shape: 'hand', col: '#ffd27a', n: 16 }], ['starburst', .72, 1, { at: 'T', col: '#ffd27a' }], ['power', .6, 1, { at: 'A', dy: .12, col: '#ffd27a' }], ['impact', 0.82, 0.94, { at: 'T', r: 150 }], ['speed', 0.59, 0.89, { at: 'T', a: .7 }]] };
C[32] = { mv: 'leap', bg: ['#0a0614', '#2a1a40'], hits: [.36, .58], words: ['ドォン', '晶光の共鳴!!'], col: '#c08aff',
  fx: [['shockwave', .3, .8, { at: 'G', col: '#c08aff' }], ['crystals', .32, .92, { at: 'T', col: '#c08aff', n: 10 }], ['power', .55, 1, { at: 'A', dy: .12, col: '#c08aff' }], ['impact', 0.56, 0.68, { at: 'T', r: 150 }], ['speed', 0.33, 0.63, { at: 'T', a: .7 }]] };
C[33] = { mv: 'leap', bg: ['#0a1a04', '#2a4a0a'], hits: [.45, .62, .82], words: ['ゴボッ', 'バクンッ', 'ゴクリ…'], col: '#9bff3a',
  fx: [['poison', 0, .65, { at: 'T', col: '#9bff3a' }], ['jaws', .25, .8, { at: 'T', gum: '#2a4a0a', col: '#f0ffd8', c: 1 }], ['splash', .6, 1, { at: 'T', col: '#9bff3a' }], ['explosion', .35, .9, { at: 'T', col: '#9bff3a', smoke: '#2a4a0a', r: 70, bf: 1 }]] };
C[34] = { mv: 'stand', bg: ['#05050f', '#1a1a3a'], hits: [.25, .35, .45, .55, .65, .86], words: ['ドン', 'ピシャ', 'ドドン', 'ゴロゴロ', 'バリバリ', '天鳴雷霆!!'], col: '#ffe14a',
  fx: [['drums', 0, .6, { at: 'T' }], ['lightning', .2, .9, { at: 'T', n: 6 }], ['shockwave', .74, 1, { at: 'G', col: '#ffe14a' }], ['kanji', .7, 1, { at: 'T', dx: .14, dy: -.15, t: '雷', bg: '#1a1a3a', c: 1 }], ['impact', 0.84, 0.96, { at: 'T', r: 150 }], ['speed', 0.61, 0.91, { at: 'T', a: .7 }]] };
C[35] = { mv: 'vanish', bg: ['#c88a3a', '#5a2a0a'], hits: [.32, .42, .52, .62, .82], words: ['シュッ', 'ザッ', 'シュン', 'ズバ', '…砂に還れ'], col: '#ffcf8a',
  fx: [['storm', 0, .95, { at: 'T', kind: 'sand', r: 220, n: 70 }], ['smokebomb', .05, .5, { at: 'T' }], ['claws', .3, .78, { at: 'T', col: '#ffcf8a', n: 4, L: 260, ang: .6 }], ['crescent', .66, .95, { at: 'T', col: '#ff6a3a', r: 150, rot: -.3 }], ['impact', 0.80, 0.92, { at: 'T', r: 150 }], ['speed', 0.57, 0.87, { at: 'T', a: .7 }]] };
C[36] = { mv: 'fly', bg: ['#02010a', '#140a3a'], hits: [.4, .5, .6, .7, .95], words: ['ドォン', 'ズドン', 'ドゴォ', 'ズゥン', 'ビッグバン!!'], col: '#b67bff',
  fx: [['warp', 0, .4, { at: 'T', c: 1 }], ['planets', 0, .82, { at: 'T' }], ['blackhole', .6, 1, { at: 'T', r: 70 }], ['impact', 0.93, 1.05, { at: 'T', r: 150 }], ['speed', 0.70, 1.00, { at: 'T', a: .7 }]] };
C[37] = { mv: 'stand', bg: ['#8a1a0a', '#2a0404'], hits: [.25, .4, .55, .78], words: ['ビュオッ', 'ゴォォ', 'ビュウ', '神風!!'], col: '#eafff0',
  fx: [['moon', 0, 1, { at: 'S', dx: -.15, dy: .15, col: '#fff3c0', b: 1, c: 1 }], ['tornado', .1, .88, { at: 'G' , col: '#eafff0' }], ['storm', .1, .92, { at: 'T', kind: 'feather' }], ['ink', .5, .9, { at: 'T', ang: .5, L: 420, c: 1 }], ['kanji', .62, 1, { at: 'T', dx: .14, dy: -.15, t: '風', c: 1 }], ['impact', 0.76, 0.88, { at: 'T', r: 150 }], ['speed', 0.53, 0.83, { at: 'T', a: .7 }]] };
C[38] = { mv: 'dash', bg: ['#5ac8ff', '#0a3a8a'], hits: [.4, .56, .78], words: ['ザバッ', 'ザザァ', '癒やしの潮騒!!'], col: '#5ac8ff',
  fx: [['serpent', 0, .78, { at: 'T', col: '#5ac8ff', col2: '#e8fbff' }], ['splash', .6, 1, { at: 'T', n: 36 }], ['heal', .6, 1, { at: 'A', col: '#8fdcff' }], ['beam', .1, .45, { at: 'T', pal: 'blue', w: 38 }], ['impact', 0.76, 0.88, { at: 'T', r: 150 }], ['speed', 0.53, 0.83, { at: 'T', a: .7 }]] };
C[39] = { mv: 'stand', bg: ['#ffb36b', '#5a1a1a'], hits: [.2, .35, .5, .72], words: ['チクッ', 'チクチク', 'ズドド', '千本トゲ!!'], col: '#8be36b',
  fx: [['volley', 0, .5, { at: 'T', col: '#8be36b', n: 22 }], ['crystals', .35, .82, { at: 'T', col: '#6ad04a' }], ['storm', .5, 1, { at: 'T', kind: 'petal', col: '#ff8ad6' }]] };
C[40] = { mv: 'fly', bg: ['#02051a', '#0a1a4a'], hits: [.5, .62, .78], words: ['ピピッ', 'ドン', 'リペア完了!!'], col: '#5ac8ff',
  fx: [['warp', 0, .5, { at: 'T', col: '#5ac8ff', c: 1 }], ['missiles', .1, .72, { at: 'T', col: '#ffe14a', ex: '#5ac8ff', n: 5 }], ['heal', .55, 1, { at: 'A', col: '#5ac8ff' }], ['beam', .6, .82, { at: 'T', pal: 'blue', w: 34 }]] };
C[41] = { mv: 'stand', bg: ['#0a0006', '#3a0a1a'], hits: [.22, .36, .5, .64, .9], words: ['焔', '水', '樹', '光', '終焉!!'], col: '#ff2a5a', fx: [] };
const LONG = new Set([41, 21, 22, 23, 28, 29, 30, 31, 34, 36]);
Object.keys(C).forEach(n => { C[n].d = LONG.has(+n) ? 3.1 : 2.6; });
window.CHOREO = C;

// ---- 必殺技シーンの「敵に当たる場面」として登録 ----
const U = window.SCENE_UTIL, V = window.VFX; if (!U || !V) return;
const { bg, im, ghosts } = U, { seg, ease, easeIn } = V.util;
function pos(f, W, H, tx, ty, ax, ay, gy) { const o = f[3]; let x, y; switch (o.at) { case 'G': x = tx; y = gy; break; case 'A': x = ax; y = ay; break; case 'S': x = tx; y = 0; break; case 'C': x = W / 2; y = H / 2; break; default: x = tx; y = ty; } return [x + (o.dx || 0) * W, y + (o.dy || 0) * H]; }
// 攻撃する側の立ち位置（バトル画面の上で、敵の前まで行く）
function stand(F, mv, k) {
  const side = F.ax > F.ex ? 1 : -1, Sx = F.ex + side * F.eh * .55, Sy = F.ey, back = seg(k, .86, 1), go = ease(seg(k, 0, .16));
  let x = lerp(F.ax, Sx, go), y = lerp(F.ay, Sy, go), a = 1, ghost = go > 0 && go < 1, fl = F.flip, lift = 0;
  if (mv === 'fly') lift = F.eh * .3 * go;
  if (mv === 'leap') { const u = seg(k, 0, .3); x = lerp(F.ax, Sx, ease(u)); y = lerp(F.ay, Sy, u) - Math.sin(Math.PI * u) * F.eh * .9; ghost = u > 0 && u < 1; }
  if (mv === 'dash') { const d1 = seg(k, .1, .28), d2 = seg(k, .28, .44), Ox = F.ex - side * F.eh * .55; if (k > .1 && k < .44) { x = d2 > 0 ? lerp(Ox, Sx, ease(d2)) : lerp(Sx, Ox, ease(d1)); ghost = true; if (d1 > 0 && d2 <= 0) fl = !fl; } }
  if (mv === 'vanish') { const Ox = F.ex - side * F.eh * .55; a = k < .14 ? 1 : k < .22 ? 1 - seg(k, .14, .22) : k < .3 ? 0 : k < .78 ? seg(k, .3, .38) : 1 - seg(k, .78, .86); if (k >= .22 && k < .86) { x = Ox; y = F.ey; fl = !fl; } else if (k < .22) { x = F.ax; y = F.ay; } }
  if (back > 0) { const bx = x, by = y; x = lerp(bx, F.ax, ease(back)); y = lerp(by, F.ay, ease(back)) - Math.sin(Math.PI * back) * F.eh * .25; lift *= 1 - back; ghost = true; }
  return { x, y: y - lift, a, ghost, flip: fl };
}
function drawFx(list, g, W, H, t, k, tx, ty, back, F) {
  const s = F ? Math.max(.55, F.eh / 175) : W / 400 * 1.7, gy = F ? F.ey : H * .78;
  let ax = W * .8, ay = H * .66, src = [ax - 20, ay - 30];
  if (F) { const st = stand(F, '', Math.min(k, .5)); ax = F.ax; ay = F.ay - F.ah * .5; src = [st.x, st.y - F.ah * .55]; }
  list.forEach(f => { const o = f[3]; if (o.bf || !!o.b !== back) return; const u = (k - f[1]) / (f[2] - f[1]); if (u < 0 || u > 1) return; const [x, y] = pos(f, W, H, tx, ty, ax, ay, gy); const sr = o.from === 'S' ? [tx + W * .3, -40] : src;
    V.draw(f[0], g, u, { ...o, x, y, x0: sr[0], y0: sr[1], s: s * (o.sc || 1), W, H, seed: (f[1] * 100 | 0) + 3 }); });
}
function actor(g, W, H, t, k, A, mv, hits, col, F) {
  if (!A) return; const hitNow = hits.some(h => k > h && k < h + .06), recoil = hitNow ? 10 : 0;
  if (F) { const st = stand(F, mv, k), side = F.ax > F.ex ? 1 : -1; if (st.a <= 0) return;
    if (st.ghost) ghosts(g, A, st.x, st.y, F.ah, side * 22, 0, 3, { flip: st.flip, a: st.a }); else im(g, A, st.x + side * recoil, st.y, F.ah, { flip: st.flip, a: st.a, glow: hitNow ? col : null }); return; }
  const ah = H * .5;
  if (mv === 'fly') { im(g, A, lerp(W * 1.3, W * .8, ease(seg(k, 0, .2))) + recoil, H * (.72 + Math.sin(t * 3) * .02), ah, { flip: true, glow: hitNow ? col : null }); }
  else if (mv === 'dash') { if (k < .1) im(g, A, lerp(W * 1.3, W * .8, ease(seg(k, 0, .1))), H * .98, ah, { flip: true }); else if (k < .3) ghosts(g, A, lerp(W * .8, -W * .25, ease(seg(k, .1, .3))), H * .98, ah, 60, 0, 4, { flip: true }); else if (k < .45) ghosts(g, A, lerp(-W * .25, W * .8, ease(seg(k, .3, .45))), H * .98, ah, -60, 0, 4, { flip: true }); else im(g, A, W * .8 + recoil, H * .98, ah, { flip: true, glow: hitNow ? col : null }); }
  else if (mv === 'leap') { const u = seg(k, .1, .35), up = Math.sin(Math.PI * u); if (k < .35) im(g, A, lerp(W * 1.2, W * .55, ease(u)), H * .98 - up * H * .35, ah, { flip: true }); else { const back = ease(seg(k, .5, .7)); im(g, A, lerp(W * .55, W * .82, back), H * .98, ah, { flip: true, sx: k < .42 ? 1.15 : 1, sy: k < .42 ? .85 : 1, glow: hitNow ? col : null }); } }
  else if (mv === 'vanish') { const a = k < .2 ? 1 : k < .3 ? 1 - seg(k, .2, .3) : k < .7 ? 0 : seg(k, .7, .8); if (k < .3) im(g, A, lerp(W * 1.3, W * .8, ease(seg(k, 0, .15))), H * .98, ah, { flip: true, a }); else if (k > .7) im(g, A, W * .8, H * .98, ah, { flip: true, a }); else if (k > .4 && k < .7) { g.save(); g.globalAlpha = .25; im(g, A, W * .1, H * .98, ah, { a: .6 }); g.restore(); } }
  else { const enter = ease(seg(k, 0, .2)); im(g, A, lerp(W * 1.3, W * .8, enter) - recoil, H * .99, ah * 1.05, { flip: true, glow: hitNow ? col : null }); }
}
const lerp = (a, b, u) => a + (b - a) * u;
const BI = window.BIG_IMPACT || (window.BIG_IMPACT = {});
Object.keys(C).forEach(n => { const c = C[n];
  BI[n] = { hits: c.hits, d: c.d, words: c.words, col: c.col,
    bg(g, W, H, t, k) { bg(g, W, H, c.bg[0], c.bg[1]); g.save(); g.globalAlpha = .25; g.strokeStyle = c.col; g.lineWidth = 2; for (let i = 0; i < 18; i++) { const y = (i * 53 + t * 700) % (H + 100) - 50, x = W * ((i * 0.618) % 1); g.beginPath(); g.moveTo(x, y); g.lineTo(x - 30, y - 110); g.stroke(); } g.restore(); },
    back(g, W, H, t, k, A, tx, ty, F) { drawFx(c.fx, g, W, H, t, k, tx, ty, true, F); },
    front(g, W, H, t, k, A, tx, ty, F) { drawFx(c.fx, g, W, H, t, k, tx, ty, false, F); actor(g, W, H, t, k, A, c.mv, c.hits, c.col, F); } };
});
})();
