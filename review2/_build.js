/* review2/_build.js — 四年級 Review 2「About My Pet」大廳＋秒懂 動畫＋25 題 闖關（2026-12-07 第七十九次，**預覽**：老師 說「同意」才 上架）
 *   TTS_MODELS=<模型> node review2/_build.js
 * 共用 引擎 lesson/（🔒 每 一課 句型 動畫 一律 用 這 一套）；字卡 ＝ review2/cards/（Review 1 同 一套 字卡 引擎）；
 * 寫 短文＋生 圖＋作品牆 ＝ review2/story.html（review2/_story_build.js）。
 * 句子 照 課本 第 69 頁：About My ___／My name is ___.／I have ___.／(His／Her) name is ___.／(He’s／She’s) ___.／(He／She) likes ___.／(He／She) can ___.
 * 🔒 25 題：題目、選項 全 英文（聽 句子 選 中文 意思 例外，照 g3l3）；不 放 錯 的 英文 句子（錯 的 選項 都 是 對 的 英文，只是 意思 不對）。 */
const fs = require('fs'), path = require('path');
const ART = require('./_art.js');
const DATA = require('./cards/_data.js').SUBR2;
const GL = { about: '關於', my: '我的', name: '名字', is: '是', i: '我', have: '養', a: '一隻', his: '牠的', her: '牠的', he: '牠', she: '牠', "'s": '是', likes: '喜歡', like: '喜歡', can: '會',
  ken: 'Ken', amy: 'Amy', leo: 'Leo', mia: 'Mia' };
['pet', 'col', 'lk', 'cn', 'pnm'].forEach(k => DATA[k].basic.concat(DATA[k].adv).forEach(w => { const en = w[0].replace(/^a /, '').toLowerCase(), z = w[1].replace(/^一[隻條] /, '');
  if (!/ /.test(en)) GL[en] = z; }));
GL['play ball'] = '玩 球';
const HL = { i: 'gold', he: 'blue', his: 'blue', she: 'mag', her: 'mag' };
const L = require('../lesson/_lib.js')(GL, HL), R = L.R;
const SEC = ['🐾 7 句 話（課本 第 69 頁）', '👦 男生 His He／👧 女生 Her She', '✂️ He is ＝ He’s', '❤️ likes 的 s、💪 can＋動作', '📝 我 的 小 短文'];
const S = [], sc = o => { S.push(o); return S.length - 1; };
const FZ = { a: '一條' };
/* ── 一 7 句 話 ── */
const P = [
  sc({ id: 'a1', sec: 0, kind: 'rows', pic: 'p_dog', rows: [R('About My Dog')], toc: '① 題目 About My ___', h: '① 題目：About My ______', z: '關於 我的 狗', n: '題目 每 個 字 第一個 字母 大寫' }),
  sc({ id: 'a2', sec: 0, kind: 'rows', rows: [R('My name is Ken.')], toc: '② My name is ___.', h: '② 先 介紹 自己', z: '我的 名字 是 Ken。' }),
  sc({ id: 'a3', sec: 0, kind: 'rows', pic: 'p_dog', rows: [R('{I} have a dog.')], toc: '③ I have ___.', h: '③ 我 養 什麼？', z: '我 養 一隻 狗。' }),
  sc({ id: 'a4', sec: 0, kind: 'rows', pic: 'sx_dog_b', rows: [R('{His} name is Lucky.')], toc: '④ His／Her name is ___.', h: '④ 寵物 的 名字', z: '牠的 名字 是 Lucky。' }),
  sc({ id: 'a5', sec: 0, kind: 'rows', pic: 'co_brown', rows: [R('{He}’s brown.')], toc: '⑤ He’s／She’s ___.', h: '⑤ 寵物 的 顏色', z: '牠 是 咖啡色的。' }),
  sc({ id: 'a6', sec: 0, kind: 'rows', pic: 'lk_dog_balls', rows: [R('{He} likes balls.')], toc: '⑥ He／She likes ___.', h: '⑥ 寵物 喜歡 什麼？', z: '牠 喜歡 球。' }),
  sc({ id: 'a7', sec: 0, kind: 'rows', pic: 'cn_dog_run', rows: [R('{He} can run.')], toc: '⑦ He／She can ___.', h: '⑦ 寵物 會 什麼？', z: '牠 會 跑步。' })
];
/* ── 二 男生／女生 ── */
const pB = sc({ id: 'b1', sec: 1, kind: 'rows', pic: 'sx_dog_b', rows: [R('{His} name is Max.'), R('{He}’s brown.')], toc: '👦 男生：His、He', h: '👦 男生 寵物：His、He', z: '牠的 名字 是 Max。牠 是 咖啡色的。' });
const pG = sc({ id: 'b2', sec: 1, kind: 'rows', pic: 'sx_cat_g', rows: [R('{Her} name is Coco.'), R('{She}’s white.')], toc: '👧 女生：Her、She', h: '👧 女生 寵物：Her、She', z: '牠的 名字 是 Coco。牠 是 白色的。' });
/* ── 三 縮寫 ── */
const eqO = (a, b) => ({ a: R(a), b: R(b), drop: [1, 0], pop: [1, 0] });
const pE = sc({ id: 'c1', sec: 2, kind: 'eq', eqs: [eqO('{He} is', '{He}’s'), eqO('{She} is', '{She}’s')], toc: 'He is ＝ He’s　She is ＝ She’s', h: '✂️ is 的 i 不見了 ➜ 換成 ’' });
const pE2 = sc({ id: 'c2', sec: 2, kind: 'rows', pic: 'co_white', rows: [R('{She} is white.'), R('{She}’s white.')], eqs: 1, dk: [[0, 1, 0]], toc: 'She is white. ＝ She’s white.', h: '句子 等式', z: '牠 是 白色的。' });
/* ── 四 likes、can ── */
const pL = sc({ id: 'd1', sec: 3, kind: 'rows', pic: 'lk_cat_fish', rows: [R('{I} like fish.'), R('{She} likes fish.')], toc: 'I like ➜ She likes', h: '❤️ He、She 後面 的 like 要 加 s', z: '我 喜歡 魚。牠 喜歡 魚。' });
const pC = sc({ id: 'd2', sec: 3, kind: 'rows', pic: 'cn_bird_sing', rows: [R('{He} can sing.'), R('{She} can dance.')], toc: 'can ＋ 動作', h: '💪 can ＋ 動作 ＝ 會 做 什麼（不 加 s）', z: '牠 會 唱歌。牠 會 跳舞。' });
/* ── 五 小 短文（全部 7 句）── */
const pAll = sc({ id: 'e1', sec: 4, kind: 'rows', pic: 'p_rabbit', rows: [R('About My Rabbit'), R('My name is Amy.'), R('{I} have a rabbit.'), R('{Her} name is Lulu.'), R('{She}’s white.'), R('{She} likes carrots.'), R('{She} can hop.')],
  toc: '📝 一篇 小 短文（7 句）', h: '📝 我 的 小 短文', z: '' });
S.forEach(x => { delete x.n; });
const STU = P.concat([pB, pG, pE, pL, pC, pAll]);

/* ════ 25 題 闖關 ════ */
const PETS6 = ['cat', 'dog', 'fish', 'turtle', 'bird', 'rabbit'], PETX = ['puppy', 'kitten', 'hamster', 'parrot', 'frog', 'duck', 'mouse', 'hedgehog'];
/* 第八十六次：新 加 的 40 個 字 不 進 25 題（題目 跟 以前 一樣，前後 成績 才 比得 了）＝ 只 用 原本 的 16＋16 */
const LK0 = ['fish', 'balls', 'apples', 'bugs', 'yo-yos', 'carrots', 'bones', 'cookies', 'bananas', 'eggs', 'boxes', 'seeds', 'worms', 'cheese', 'milk', 'grass'], CN0 = ['sing', 'read', 'draw', 'write', 'dance', 'swim', 'run', 'jump', 'fly', 'climb', 'hop', 'dig', 'talk', 'roll', 'play ball', 'play'];
const LKS = LK0.filter(x => x !== 'yo-yos'), CNS = CN0.filter(x => x !== 'play'), COLS = ['red', 'blue', 'green', 'yellow', 'purple', 'orange', 'pink', 'black', 'white', 'brown', 'gray'];
const pk = (arr, n, seed, not) => { const a = arr.filter(x => (not || []).indexOf(x) < 0); const o = []; let k = seed; while (o.length < n && o.length < a.length) { const x = a[k % a.length]; if (o.indexOf(x) < 0) o.push(x); k += 3; } return o; };
const art = (p) => (p === 'fish' || p === 'goldfish' ? { a: '一條' } : null);
const fb = (rows, z, why, fp) => ({ ft: rows, fe: rows.map(r => r.en).join(' '), fz: z, why, fp: fp || '' });
const ZP = p => GL[p], ZL = k => GL[k] || GL[k.split(' ').pop()], ZC = k => k === 'play ball' ? '玩 球' : GL[k];
const Q = { A: [], B: [], C: [], D: [], H: [], E: [], V: [], L: [], G: [], N: [], T: [], W: [], S: [], U: [] };   /* 第九十九次：N T W S 接 在 後面（題號 不 變）*/
/* A 🎧 聽 I have a ___. ➜ 選 寵物 圖 */
PETS6.concat(PETX).forEach((p, k) => { const en = 'I have a ' + p + '.';
  Q.A.push(Object.assign({ ty: 'A', ask: '🎧 聽 ➜ 選 對 的 圖', lis: en, pics: 1, o: ['p_' + p].concat(pk(PETS6.concat(PETX), 3, k + 1, [p, p === 'puppy' ? 'dog' : p === 'dog' ? 'puppy' : p === 'kitten' ? 'cat' : p === 'cat' ? 'kitten' : '']).map(x => 'p_' + x)) },
    fb([R('{I} have a ' + p + '.', { z: art(p) })], '我 養 ' + (art(p) ? '一條 ' : '一隻 ') + ZP(p) + '。', 'a ' + p + ' ＝ ' + (art(p) ? '一條 ' : '一隻 ') + ZP(p), 'p_' + p))); });
/* B 🎧 聽 He／She likes ___. ➜ 選 圖（同 一隻 寵物，東西 不 一樣）*/
LKS.forEach((k, n) => { const p = PETS6[n % 6], s = n % 2 ? 'She' : 'He', en = s + ' likes ' + k + '.';
  Q.B.push(Object.assign({ ty: 'B', ask: '🎧 聽 ➜ 選 對 的 圖', lis: en, pics: 1, o: ['lk_' + p + '_' + k].concat(pk(LKS, 3, n + 2, [k]).map(x => 'lk_' + p + '_' + x)) },
    fb([R('{' + s + '} likes ' + k + '.')], '牠 喜歡 ' + ZL(k) + '。', 'likes ' + k + ' ＝ 喜歡 ' + ZL(k), 'lk_' + p + '_' + k))); });
/* C 🎧 聽 He／She can ___. ➜ 選 圖 */
CNS.forEach((k, n) => { const p = PETS6[(n + 2) % 6], s = n % 2 ? 'He' : 'She', en = s + ' can ' + k + '.';
  Q.C.push(Object.assign({ ty: 'C', ask: '🎧 聽 ➜ 選 對 的 圖', lis: en, pics: 1, o: ['cn_' + p + '_' + k].concat(pk(CNS, 3, n + 1, [k]).map(x => 'cn_' + p + '_' + x)) },
    fb([R('{' + s + '} can ' + k + '.')], '牠 會 ' + ZC(k) + '。', 'can ' + k + ' ＝ 會 ' + ZC(k), 'cn_' + p + '_' + k))); });
/* D 👀 看 圖 ➜ 選 句子（likes／can 混在 一起；選項 都 是 對 的 英文）*/
LKS.slice(0, 8).forEach((k, n) => { const p = PETS6[(n + 1) % 6], s = n % 2 ? 'He' : 'She', o2 = pk(LKS, 2, n + 4, [k]), c1 = CNS[n % CNS.length];
  Q.D.push(Object.assign({ ty: 'D', ask: '👀 看 圖：哪 一句 對？', pic: 'lk_' + p + '_' + k, o: [s + ' likes ' + k + '.'].concat(o2.map(x => s + ' likes ' + x + '.')).concat([s + ' can ' + c1 + '.']) },
    fb([R('{' + s + '} likes ' + k + '.')], '牠 喜歡 ' + ZL(k) + '。', '❤ ＝ likes；圖 裡 是 ' + ZL(k)))); });
CNS.slice(0, 8).forEach((k, n) => { const p = PETS6[(n + 3) % 6], s = n % 2 ? 'She' : 'He', o2 = pk(CNS, 2, n + 5, [k]), l1 = LKS[n % LKS.length];
  Q.D.push(Object.assign({ ty: 'D', ask: '👀 看 圖：哪 一句 對？', pic: 'cn_' + p + '_' + k, o: [s + ' can ' + k + '.'].concat(o2.map(x => s + ' can ' + x + '.')).concat([s + ' likes ' + l1 + '.']) },
    fb([R('{' + s + '} can ' + k + '.')], '牠 會 ' + ZC(k) + '。', '圖 裡 在 ' + ZC(k) + ' ➜ can ' + k))); });
/* H 👦👧 看 圖（男生／女生 牌子）➜ 選 句子 */
const NMS = DATA.pnm.basic.concat(DATA.pnm.adv).map(w => w[0]);
PETS6.concat(['hamster', 'parrot']).forEach((p, n) => ['b', 'g'].forEach((x, m) => { const nm = NMS[(n * 2 + m) % NMS.length], ok = x === 'b' ? 'His' : 'Her', no = x === 'b' ? 'Her' : 'His', c = COLS[(n + m) % COLS.length];
  const he = x === 'b' ? 'He' : 'She', she = x === 'b' ? 'She' : 'He';
  Q.H.push(Object.assign({ ty: 'H', ask: '👀 看 圖：👦 男生 還是 👧 女生？哪 一句 對？', pic: 'sx_' + p + '_' + x,
    o: (n + m) % 2 ? [ok + ' name is ' + nm + '.', no + ' name is ' + nm + '.', 'My name is ' + nm + '.'] : [he + '’s ' + c + '.', she + '’s ' + c + '.', 'I have a ' + p + '.'], o3: 1 },
    (n + m) % 2 ? fb([R('{' + ok + '} name is ' + nm + '.')], '牠的 名字 是 ' + nm + '。', (x === 'b' ? '👦 男生 ➜ His' : '👧 女生 ➜ Her'), 'sx_' + p + '_' + x)
      : fb([R('{' + he + '}’s ' + c + '.')], '牠 是 ' + GL[c] + '。', (x === 'b' ? '👦 男生 ➜ He’s' : '👧 女生 ➜ She’s'), 'sx_' + p + '_' + x))); }));
/* E ✂️ 縮寫（選項 都 是 真的 縮寫）*/
[['He', 'is', 'He’s'], ['She', 'is', 'She’s']].forEach(([s, b, c]) => { const o = s === 'He' ? ['He’s', 'She’s', 'It’s', 'I’m'] : ['She’s', 'He’s', 'It’s', 'I’m'];
  Q.E.push(Object.assign({ ty: 'E', ask: '✂️ 縮寫：選 一樣 的', q: s + ' ' + b + ' ＝ ?', o }, fb([R('{' + s + '} is'), R('{' + s + '}’s')], '牠 是', 'is 的 i 不見了 ➜ 換成 ’')));
  COLS.slice(0, 5).forEach((c, n) => Q.E.push(Object.assign({ ty: 'E', ask: '✂️ 縮寫：哪 一句 一樣？', q: s + ' is ' + c + '.', o: [s + '’s ' + c + '.', (s === 'He' ? 'She' : 'He') + '’s ' + c + '.', s + '’s ' + COLS[(n + 6) % COLS.length] + '.'], o3: 1 },
    fb([R('{' + s + '} is ' + c + '.'), R('{' + s + '}’s ' + c + '.')], '牠 是 ' + GL[c] + '。', s + ' is ＝ ' + s + '’s')))); });
/* V 選 對 的 字（likes／can／is／have；只 放 單字）*/
LKS.slice(0, 6).forEach((k, n) => { const s = n % 2 ? 'He' : 'She';
  Q.V.push(Object.assign({ ty: 'V', ask: '🧩 空格 放 哪 一個 字？', q: s + ' ______ ' + k + '.', o3: 1, o: ['likes', 'like', 'can'] }, fb([R('{' + s + '} likes ' + k + '.')], '牠 喜歡 ' + ZL(k) + '。', s + ' ＋ likes（要 加 s）'))); });
CNS.slice(0, 6).forEach((k, n) => { const s = n % 2 ? 'She' : 'He';
  Q.V.push(Object.assign({ ty: 'V', ask: '🧩 空格 放 哪 一個 字？', q: s + ' ______ ' + k + '.', o3: 1, o: ['can', 'likes', 'is'] }, fb([R('{' + s + '} can ' + k + '.')], '牠 會 ' + ZC(k) + '。', 'can ＋ 動作 ＝ 會'))); });
PETS6.forEach((p, n) => Q.V.push(Object.assign({ ty: 'V', ask: '🧩 空格 放 哪 一個 字？', q: 'I ______ a ' + p + '.', o3: 1, o: ['have', 'can', 'is'] }, fb([R('{I} have a ' + p + '.', { z: art(p) })], '我 養 ' + (art(p) ? '一條 ' : '一隻 ') + ZP(p) + '。', 'have ＝ 養'))));
/* L 🎧 聽 句子 ➜ 選 中文 意思（照 g3l3 老師 指定）*/
LKS.slice(0, 8).forEach((k, n) => { const s = n % 2 ? 'He' : 'She', d = pk(LKS, 2, n + 3, [k]), c = CNS[(n + 2) % CNS.length];
  Q.L.push(Object.assign({ ty: 'L', ask: '🎧 聽 句子 ➜ 選 中文 意思', lis: s + ' likes ' + k + '.', o: ['牠 喜歡 ' + ZL(k) + '。'].concat(d.map(x => '牠 喜歡 ' + ZL(x) + '。')).concat(['牠 會 ' + ZC(c) + '。']) },
    fb([R('{' + s + '} likes ' + k + '.')], '牠 喜歡 ' + ZL(k) + '。', 'likes ＝ 喜歡；' + k + ' ＝ ' + ZL(k)))); });
/* G 🔓 解碼 */
[['{He} likes apples.', ['會', '球']], ['{She} can swim.', ['喜歡', '跑步']], ['{I} have a rabbit.', ['喜歡', '烏龜']], ['{Her} name is Coco.', ['我的', '顏色']], ['{He} can fly.', ['養', '游泳']], ['{She} likes bones.', ['會', '蛋']]].forEach(([en, d]) => {
  const r = R(en), ans = r.t.filter(t => t.z).map(t => t.z), zz = r.t.filter(t => t.z).map(t => t.z).join(' ') + '。';
  Q.G.push(Object.assign({ ty: 'G', ask: '🔓 解碼：把 中文 方塊 放到 英文 字 的 正下方', dec: r, ans, pool: ans.concat(d), sec: 40 }, fb([r], zz, '一個 字 一個 字 對：' + r.t.filter(t => t.z).map(t => (t.e || t.p) + ' ＝ ' + t.z).join('、')))); });
/* ════ 2026-12-10 第九十九次 第 5 點（老師：25 題 要 平均 有 聽、說、讀、寫、句子 結構、兩種 動詞、名詞 分類）════
   🎧 聽 4（A B C L 各 1）｜🎤 說 3（S）｜👀 讀 4（D H 各 2）｜✍️ 寫 4（W）｜🧩 句子 結構 4（E 1、T 2、G 1）｜❤️ 兩種 動詞 3（V：is／likes／can／have）｜🍎 名詞 分類 3（N）
   新 題 只 用 已經 有 語音 的 句子（寫、說 都 是 原本 25 題 的 句子）；題目、選項 全 英文（說明 用 中文）。*/
/* N 🍎 名詞：一個 ➜ 很多個 加 s；fish、milk、cheese、grass 不 加 s */
[['apples', 'apple', 'an apple'], ['bananas', 'banana', 'a banana'], ['cookies', 'cookie', 'a cookie'], ['eggs', 'egg', 'an egg'], ['carrots', 'carrot', 'a carrot'], ['bones', 'bone', 'a bone'], ['balls', 'ball', 'a ball'], ['boxes', 'boxs', 'box']].forEach(([k, a1, a2], n) => { const s = LKS.indexOf(k) % 2 ? 'She' : 'He', p = PETS6[n % 6];   /* 主詞 跟 B 題 一樣（有 語音）*/
  Q.N.push(Object.assign({ ty: 'N', ask: '🍎 名詞：喜歡 的 東西 ＝ 很多個（加 s）', pic: 'lk_' + p + '_' + k, q: s + ' likes ______.', o3: 1, o: [k, a1, a2] }, fb([R('{' + s + '} likes ' + k + '.')], '牠 喜歡 ' + ZL(k) + '。', k + ' ＝ 很多個 ' + ZL(k) + '（' + (k === 'boxes' ? 'box ＋ es' : a1 + ' ＋ s') + '）'))); });
[['fish', 'fishs', 'a fishs'], ['milk', 'milks', 'a milks'], ['cheese', 'cheeses', 'a cheeses'], ['grass', 'grasses', 'a grasses']].forEach(([k, a1, a2], n) => { const s = LKS.indexOf(k) % 2 ? 'She' : 'He', p = ['cat', 'cat', 'mouse', 'rabbit'][n];
  Q.N.push(Object.assign({ ty: 'N', ask: '🍎 名詞：' + k + ' 很多 的 時候 也 一樣（不 加 s）', pic: 'lk_' + p + '_' + k, q: s + ' likes ______.', o3: 1, o: [k, a1, a2] }, fb([R('{' + s + '} likes ' + k + '.')], '牠 喜歡 ' + ZL(k) + '。', k + ' 很多 的 時候 也 是 ' + k + '（不 加 s）'))); });
/* T 🧩 句子 結構：🧠 主詞（頭）、❤️ 動詞（心臟）*/
[['Her name is Coco.', 'Her name', ['is', 'Coco']], ['His name is Max.', 'His name', ['is', 'Max']], ['He likes bones.', 'He', ['likes', 'bones']], ['She can swim.', 'She', ['can swim', 'swim']], ['I have a rabbit.', 'I', ['have', 'a rabbit']], ['She’s white.', 'She', ['’s', 'white']]].forEach(([en, sj, d]) => {
  Q.T.push(Object.assign({ ty: 'T', ask: '🧠 主詞 ＝ 句子 的 頭（誰？）：哪 一個？', q: en, o3: 1, o: [sj].concat(d) }, fb([R(en.replace(/^(Her|His|He|She|I)\b/, '{$1}'))], '', '🧠 主詞 ＝ ' + sj))); });
[['He likes bones.', 'likes', ['He', 'bones']], ['She likes fish.', 'likes', ['She', 'fish']], ['I have a dog.', 'have', ['I', 'a dog']], ['Her name is Lulu.', 'is', ['Her name', 'Lulu']], ['He can run.', 'can run', ['He', 'run']], ['He’s red.', '’s', ['He', 'red']]].forEach(([en, v, d]) => {
  Q.T.push(Object.assign({ ty: 'T', ask: '❤️ 動詞 ＝ 句子 的 心臟：哪 一個？', q: en, o3: 1, o: [v].concat(d) }, fb([R(en.replace(/^(Her|His|He|She|I)\b/, '{$1}'))], '', '❤️ 動詞 ＝ ' + v + (v === 'is' || v === '’s' ? '（＝ 是）' : v === 'can run' ? '（can ＋ 動作）' : '（動作）')))); });
/* U（接 在 最 後面，題號 不 變）＝ V 的 be 動詞 is（兩種 動詞：is ＝ 是、likes／can／have ＝ 動作）*/
COLS.slice(0, 5).forEach((c, n) => { const s = n % 2 ? 'He' : 'She';
  Q.U.push(Object.assign({ ty: 'U', ask: '🧩 空格 放 哪 一個 字？', q: s + ' ______ ' + c + '.', o3: 1, o: ['is', 'likes', 'can'] }, fb([R('{' + s + '} is ' + c + '.')], '牠 是 ' + GL[c] + '。', 'is ＝ 是（be 動詞）；顏色 前面 用 is'))); });
/* W ✍️ 寫：自己 打 空格 的 字 */
PETS6.forEach((p, n) => Q.W.push(Object.assign({ ty: 'W', ask: '✍️ 看 圖：打 出 空格 的 字', pic: 'p_' + p, q: 'I have a ______.', typ: p, sec: 40 }, fb([R('{I} have a ' + p + '.', { z: art(p) })], '我 養 ' + (art(p) ? '一條 ' : '一隻 ') + ZP(p) + '。', p + ' ＝ ' + ZP(p)))));
LKS.slice(0, 6).forEach((k, n) => { const s = n % 2 ? 'He' : 'She', p = PETS6[n % 6];
  Q.W.push(Object.assign({ ty: 'W', ask: '✍️ 看 圖：打 出 空格 的 字', pic: 'lk_' + p + '_' + k, q: s + ' ______ ' + k + '.', typ: 'likes', sec: 40 }, fb([R('{' + s + '} likes ' + k + '.')], '牠 喜歡 ' + ZL(k) + '。', s + ' ＋ likes（要 加 s）'))); });
CNS.filter(k => k.indexOf(' ') < 0).slice(0, 6).forEach((k, n) => { const s = n % 2 ? 'She' : 'He', p = PETS6[(n + 2) % 6];
  Q.W.push(Object.assign({ ty: 'W', ask: '✍️ 看 圖：打 出 空格 的 字', pic: 'cn_' + p + '_' + k, q: s + ' can ______.', typ: k, sec: 40 }, fb([R('{' + s + '} can ' + k + '.')], '牠 會 ' + ZC(k) + '。', 'can ' + k + ' ＝ 會 ' + ZC(k)))); });
/* S 🎤 說：看 圖＋句子 ➜ 大聲 說（沒有 麥克風 ＝ 選 一句 跟 圖 一樣 的）*/
LKS.slice(0, 5).forEach((k, n) => { const s = n % 2 ? 'He' : 'She', p = PETS6[(n + 1) % 6], en = s + ' likes ' + k + '.', o2 = pk(LKS, 2, n + 4, [k]);
  Q.S.push(Object.assign({ ty: 'S', ask: '🎤 看 圖：大聲 說 出 這 一句', pic: 'lk_' + p + '_' + k, spk: en, sec: 45, o: [en].concat(o2.map(x => s + ' likes ' + x + '.')), o3: 1 }, fb([R('{' + s + '} likes ' + k + '.')], '牠 喜歡 ' + ZL(k) + '。', 'likes ' + k + ' ＝ 喜歡 ' + ZL(k)))); });
CNS.slice(0, 5).forEach((k, n) => { const s = n % 2 ? 'She' : 'He', p = PETS6[(n + 2) % 6], en = s + ' can ' + k + '.', o2 = pk(CNS, 2, n + 5, [k]);
  Q.S.push(Object.assign({ ty: 'S', ask: '🎤 看 圖：大聲 說 出 這 一句', pic: 'cn_' + p + '_' + k, spk: en, sec: 45, o: [en].concat(o2.map(x => s + ' can ' + x + '.')), o3: 1 }, fb([R('{' + s + '} can ' + k + '.')], '牠 會 ' + ZC(k) + '。', 'can ' + k + ' ＝ 會 ' + ZC(k)))); });
const QUOTA = { A: 1, B: 1, C: 1, L: 1, D: 2, H: 2, V: 2, U: 1, N: 3, E: 1, T: 2, G: 1, W: 4, S: 3 };
const SKILL = { A: '🎧 聽', B: '🎧 聽', C: '🎧 聽', L: '🎧 聽', S: '🎤 說', D: '👀 讀', H: '👀 讀', W: '✍️ 寫', E: '🧩 結構', T: '🧩 結構', G: '🧩 結構', V: '❤️ 兩種 動詞', U: '❤️ 兩種 動詞', N: '🍎 名詞 分類' };
{ const sum = {}; Object.keys(QUOTA).forEach(k => { sum[SKILL[k]] = (sum[SKILL[k]] || 0) + QUOTA[k]; }); const tot = Object.values(sum).reduce((a, b) => a + b, 0);
  if (tot !== 25 || Object.values(sum).some(v => v < 3 || v > 4)) throw new Error('25 題 沒有 平均：' + JSON.stringify(sum)); }
const err = []; Object.keys(QUOTA).forEach(k => { if (Q[k].length < QUOTA[k] * 2) err.push('題型 ' + k + ' 題目 太 少：' + Q[k].length);
  Q[k].forEach(q => { if (q.o && new Set(q.o).size !== q.o.length) err.push('選項 重複：' + JSON.stringify(q.o)); if (q.o && (q.o.length < 3 || q.o.length > 4)) err.push('選項 數 不對：' + JSON.stringify(q.o));
    if (q.o && !q.pics && k !== 'L' && q.o.some(o => /[一-鿿]/.test(o))) err.push('選項 有 中文：' + JSON.stringify(q.o));
    if (q.pics && q.o.some(o => !ART.SCENE[o])) err.push('沒有 圖：' + q.o.join(','));
    if (q.pic && !ART.SCENE[q.pic]) err.push('沒有 圖：' + q.pic);
    if (q.q && /[一-鿿]/.test(q.q)) err.push('題目 有 中文：' + q.q); }); });
if (err.length) { console.error(err.join('\n')); process.exit(1); }
/* 第八十六次：圖 只 放 用得到 的（新 字 加進來 以後 全部 放 會 變 4 倍 大）*/
const USED = JSON.stringify([S, STU, Q]); const ARTU = {}; Object.keys(ART.SCENE).forEach(k => { if (USED.indexOf('"' + k + '"') >= 0) ARTU[k] = ART.SCENE[k]; });
const r = L.out({ dir: __dirname, title: '四年級 Review 2 About My Pet', css: ART.CSS, art: ARTU, artLabel: ART.LABEL, tdir: path.join(__dirname, '..', 'g3l34', 'audio', 't'),
  cfg: { id: 'review2', set: 'g4gm_r2-x25', inOrder: 1, kn: '🐾 四年級 Review 2｜25 題 闖關', home: '../g4-review/index.html', t1: '🐾 四年級 Review 2', t2: 'About My Pet', t3: '介紹 我 的 寵物：名字、顏色、喜歡 的 東西、會 做 的 事', stuMin: 3,
    gameName: '照 學習 順序 出題・每 次 都 不一樣・答錯 有 綠底 解說', note: '老師 依 課本 Review 2（第 69 頁）設計 的 練習（預覽）。右上角〔雙語注音〕〔KK〕〔IPA〕可以 切換；點 一個 英文 字 ＝ 秒懂 頁。',
    trail: ['🐶', '❤️', '💪', '👀', '👦', '✂️', '🧩', '🎧', '⭐'] },
  scenes: S, stu: STU, secs: SEC, qb: Q, quota: QUOTA });
/* 大廳 多 一排：〔🃏 句型 字卡〕〔✍️ 寫 我 的 寵物 短文〕〔🖼 全班 作品牆〕*/
const ip = path.join(__dirname, 'index.html'); let h = fs.readFileSync(ip, 'utf8');
const MK = '<button class="big b4" id="goR" hidden></button>';
if (h.split(MK).length !== 2) throw new Error('大廳 找不到 位置');
h = h.replace(MK, MK + '\n  <div class="r2x"><a class="r2b1" href="cards/index.html">🃏 句型 字卡<small>選 單字、秒懂 頁</small></a><a class="r2b2" href="story.html?pre=1">✍️ 寫 我 的 寵物 短文<small>打字 ➜ 生 圖 ➜ 心智圖</small></a><a class="r2b3" href="wall.html">📱 班級 動態牆<small>看 同學 的 影片，按 ❤</small></a></div>\n  <a class="r2ss" id="goSS" href="secret.html">🧩 句子 的 秘密<small>⚔️ 句子 ＝ 戰士：秒懂 動畫＋12 個 遊戲（建議 寫 短文 以前 看）</small></a>');
h = h.replace('</style>', '.r2x{display:flex;gap:10px;width:min(100%,900px);justify-content:center;flex-wrap:wrap;margin:4px auto}.r2x a{flex:1 1 200px;min-height:70px;border-radius:20px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-decoration:none;font-weight:900;font-size:clamp(20px,2.8vh,26px);color:#2A1300;padding:6px 10px}.r2x a small{font-size:.6em;font-weight:700;opacity:.85}.r2b1{background:linear-gradient(#FFD1E8,#FF8DC0);box-shadow:0 6px 0 #B24C7E}.r2b2{background:linear-gradient(#C8F7C5,#5BD86A);box-shadow:0 6px 0 #2E8B3A}.r2b3{background:linear-gradient(#D6E4FF,#7FA6FF);box-shadow:0 6px 0 #3B5FB5}.r2ss{display:flex;flex-direction:column;align-items:center;justify-content:center;width:min(100%,900px);min-height:70px;margin:6px auto;border-radius:20px;text-decoration:none;font-weight:900;font-size:clamp(20px,2.8vh,26px);color:#fff;background:linear-gradient(135deg,#3A2A8F,#6A3FD0);box-shadow:0 6px 0 #241A5C;padding:6px 10px}.r2ss small{font-size:.58em;font-weight:700;opacity:.9}</style>');
/* 2026-12-24 第一百五十次：25 題兩人輪流以前的 ⚖️ 公平動畫（_fair.js）要用 〔⏸️ 暫停〕〔🔁 再播一次〕〔🐢 慢速〕*/
const ACTL = require('../score/_actl.js'); h = h.replace('</style>', () => ACTL.css + '</style>');
/* 2026-12-07 第七十九次 老師：Review 2 登入 不用 密碼 */
if (!/<body[^>]*>/.test(h)) throw new Error('沒有 body');
h = h.replace(/<body([^>]*)>/, '<body$1><script>window.SCNOPW=1</script>');
/* 2026-12-08 第八十四次（老師：學生 登入 以後 都 沒 看見 前測、後測、問卷）：大廳 登入 以後，這 位 還 沒 做 前測 ＝ 自動 去 😊 問卷＋🎯 前測（做完 回 大廳）。
 * 別 台 平板 做過：test.html 查 Firebase ➜「✅ 已經 做過」＋記 在 這 台，下次 不再 跳。 */
const PRE84 = `<script>${fs.readFileSync(path.join(__dirname, '_toff.js'), 'utf8')}</script><script>(function(){if(window.R2TOFF)return;var did={};function ok(i){return /^4\\d{2}(0[1-9]|[12]\\d|30)$/.test(String(i||''))}
setInterval(function(){var id=window.SCID;if(!ok(id)||did[id]||document.getElementById('r2pre84'))return;if(window.R2M&&R2M.wait(id))return;/* 第一百四十九次：先 知道 第二位 是 誰，兩個 人 一起 去 前測 */var ov=document.getElementById('scov');if(ov&&getComputedStyle(ov).display!=='none')return;var IDS=window.R2M?R2M.ids(id):[id];did[id]=1;var d=1;var ND=[];IDS.forEach(function(x){try{if(!localStorage.getItem('r2t2:pre:'+x)){d=0;ND.push(x)}}catch(e){}});var RQ=d&&window.R2M&&R2M.needRe?IDS.filter(R2M.needRe):[];if(d&&!RQ.length)return;var HF=window.R2M&&R2M.hp&&ND.every(function(x){return R2M.hp(x)});/* 第一百五十次（402 班彩排）：只寫還沒做完的人；上次做到一半 ＝「接著做」 */
var o=document.createElement('div');o.id='r2pre84';o.setAttribute('style','position:fixed;inset:0;z-index:90;background:rgba(5,8,20,.93);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:20px;text-align:center;color:#fff;font-family:inherit');
o.innerHTML='<div style="font-size:clamp(34px,6vh,56px);font-weight:900;color:#FFE38A">'+(HF?'💾 前測 上次 做到 一半':'🌟 第一次 進來')+'</div><div style="font-size:clamp(24px,3.6vh,34px);font-weight:900">'+(ND.length>1?'👥 '+ND.join(' ＋ '):'🙋 '+ND[0])+(HF?'：接著 上次 停 的 地方<br>做完 ':'：開始 學 Review 2 以前<br>先 做 ')+'<b style="color:#FFE38A">😊 英文 心情 問卷</b>＋<b style="color:#7CE0FF">🎯 暖身 挑戰（前測）</b><br><small style="font-size:.75em;color:#BFD3FF">'+(HF?'前面 做過 的 不用 再 做':ND.length>1?'兩個 人 輪流，各 約 6 分鐘':'約 6 分鐘')+'・做完 自動 回 這裡</small></div><button id="r2pre84go" style="min-height:84px;width:min(100%,560px);border:0;border-radius:24px;font-size:clamp(26px,3.8vh,34px);font-weight:900;color:#05301A;background:linear-gradient(#9BF5B8,#2BCB6C);box-shadow:0 8px 0 #12783C">👉 現在 去（<span id="r2pre84n">5</span>）</button>';
if(RQ.length)/* 2026-12-27 老師：402 班前測只重做聽、讀 7 題 */o.innerHTML='<div style="font-size:clamp(34px,6vh,56px);font-weight:900;color:#FFE38A">📝 先做 7 題新題目</div><div style="font-size:clamp(24px,3.6vh,34px);font-weight:900;line-height:1.5">'+(RQ.length>1?'👥 '+RQ.join(' ＋ '):'🙋 '+RQ[0])+'<br>前測：<b style="color:#7CE0FF">🎧 聽 4 題 ➜ 📖 讀 3 題</b><br><small style="font-size:.75em;color:#BFD3FF">約 3 分鐘・自己一個人做・打字和說上次做過了，不用再做</small></div><button id="r2pre84go" style="min-height:84px;width:min(100%,560px);border:0;border-radius:24px;font-size:clamp(26px,3.8vh,34px);font-weight:900;color:#05301A;background:linear-gradient(#9BF5B8,#2BCB6C);box-shadow:0 8px 0 #12783C">👉 現在去（<span id="r2pre84n">5</span>）</button>';
document.body.appendChild(o);var n=5,u=RQ.length?'test.html?f=re&back=2&ids='+RQ.join(','):'test.html?f=pre&back=2&ids='+IDS.join(','),go=function(){clearInterval(t);location.href=u};document.getElementById('r2pre84go').onclick=go;
var t=setInterval(function(){n--;var e=document.getElementById('r2pre84n');if(e)e.textContent=n;if(n<=0)go()},1000)},700)})()</script>`;
h = h.replace('</body>', () => '<script>' + fs.readFileSync(path.join(__dirname, '_fastin.js'), 'utf8') + '</script>' + PRE84 + '<script>' + fs.readFileSync(path.join(__dirname, '_x85.js'), 'utf8') + '</script><script>' + ACTL.js + '\n' + fs.readFileSync(path.join(__dirname, '_fair.js'), 'utf8') + '</script><script>' + fs.readFileSync(path.join(__dirname, '_pair149.js'), 'utf8') + '</script><script>/* 🧩 句子 的 秘密 第 12 個 遊戲 ＝ ?go=g 直接 開 25 題 */if(/[?&]go=g\\b/.test(location.search))setTimeout(function(){var b=document.getElementById(\'goG\');if(b)b.click()},300);</script></body>');   /* 第八十五次 */
/* 第九十九次：25 題 的 🎤 說 ＝ 用 寫 短文 一樣 的 錄音 計分（_rec.js）*/
/* 第一百零二次 ②：大廳 隔天 再 背 一次 提醒 */
h = h.replace('</body>', () => '<script>' + fs.readFileSync(path.join(__dirname, '_rc102.js'), 'utf8') + '</script><script>' + require('./_hw150.js').src() + '</script><script>' + require('./_score150.js').src() + '</script><script>' + fs.readFileSync(path.join(__dirname, '_map121.js'), 'utf8') + '</script>\n</body>');   /* 第一百二十一次：🗺 任務 地圖 */
if (h.indexOf('var REC = (function') < 0) h = h.replace('</body>', () => '<script>' + fs.readFileSync(path.join(__dirname, '_rec.js'), 'utf8') + '</script>\n</body>');
/* ════ 2026-12-18 第一百二十八次：25 題「帶著 寵物 闖關」外殼（_petrun.js＋_petrun.css，疊 在 lesson 引擎 上面）。PETRUN 改 0 重 build ＝ 整個 退回 舊版 ════ */
const PETRUN = 1;
if (PETRUN) {
  const PHC = JSON.parse(fs.readFileSync(path.join(__dirname, 'ph', 'credits.json'), 'utf8')), PRD = { P: {}, NM: NMS, LK: {}, CN: {}, COL: ART.COL, SK: SKILL, SN: {} };
  DATA.pet.basic.concat(DATA.pet.adv).forEach(w => { const k = w[0].replace(/^an? /, ''); if (PHC[k] && PHC[k].length) PRD.P[k] = [w[1].replace(/^一[隻條匹頭] /, ''), ART.PET[k] || '🐾', PHC[k].map(c => [c.f, c.by, c.lic])]; });
  DATA.lk.basic.concat(DATA.lk.adv).forEach(w => { PRD.LK[w[0]] = w[2]; }); DATA.cn.basic.concat(DATA.cn.adv).forEach(w => { PRD.CN[w[0]] = w[2]; });
  Object.values(SKILL).forEach(s => { const m = s.split(' '); PRD.SN[s] = [m[0], m[m.length - 1].replace('分類', '名詞')]; });
  if (Object.keys(PRD.P).length < 40) throw new Error('帶著 寵物 闖關：有 照片 的 寵物 太 少 ' + Object.keys(PRD.P).length);
  Object.keys(PRD.P).forEach(k => PRD.P[k][2].forEach(c => { if (!fs.existsSync(path.join(__dirname, 'ph', c[0]))) throw new Error('沒有 照片 檔 ' + c[0]); }));
  if (h.indexOf('var FX3 = (function') < 0) h = h.replace('</body>', () => '<script>' + fs.readFileSync(path.join(__dirname, '_fx3d.js'), 'utf8') + '</script>\n</body>');
  h = h.replace('</style>', () => fs.readFileSync(path.join(__dirname, '_petrun.css'), 'utf8') + '</style>');
  h = h.replace('</body>', () => '<script>' + fs.readFileSync(path.join(__dirname, '_petrun.js'), 'utf8').replace('/*__PRD__*/null', () => JSON.stringify(PRD)) + '</script>\n</body>');
}
fs.writeFileSync(ip, h);
console.log('review2 ok：動畫 ' + S.length + ' 頁（學生 版 ' + STU.length + ' 頁）、題庫 ' + Object.keys(Q).map(k => k + ' ' + Q[k].length).join('、') + '、語音 ' + r.say + ' 句');
require('./_andika.js')();
