/* g3l3/_build.js — 三年級 第三課（We Can Help Lesson 3：I’m tall.／He’s strong.）秒懂 動畫＋25 題 闖關
 * 2026-12-07 第七十八次（老師：明天 上午 三年級 學生 看完 第三課 秒懂 動畫 ➜ 玩 第三課 25 題 ⚔️ 左右 對戰；四年級 也 可以 玩）。
 * 規格 g3l3/CLAUDE.md；共用 引擎 lesson/（🔒 以後 每 一課 句型 動畫 一律 用 這 一套）。
 *   TTS_MODELS=<模型> node g3l3/_build.js
 * 學習 順序（老師 指定）：
 *   一 主詞 三 國：[I]／[He She It]／[We You They]（三 種 顏色）
 *   二 I am ___.／He is ___. She is ___. It is ___.／We are ___. You are ___. They are ___.（為什麼 分 三 國）
 *   三 7 個 縮寫 等式  四 7 句 縮寫 句子 等式（a～g）  五 英文 句子 的 書寫 格式
 * 25 題 闖關：照 上面 的 順序 出（同 一 型 裡 隨機）；聽辨 為 主（聽 句子 ➜ 選 中文／選 圖；看 圖 ➜ 選 句子；看 句子 ➜ 選 圖）。
 * 🔒 嚴禁 wrong input：題目、選項 裡 不 放 錯 的 英文 句子（錯 的 選項 都 是「真的、對 的 英文」，只是 意思 不對）。 */
const fs = require('fs'), path = require('path');
const ART = require('./_art.js');
/* 逐字 中文（照 g3l34 老師 PPT：I am ＝ 我 是）*/
const GL = { i: '我', you: '你（你們）', he: '他', she: '她', it: '它（牠）', we: '我們', they: '他們', am: '是', is: '是', are: '是', "'m": '是', "'re": '是', "'s": '是',
  short: '矮的', tall: '高的', strong: '強壯的', thin: '瘦的', cute: '可愛的', yes: '是的', no: '不', not: '不', ken: 'Ken', emma: 'Emma' };
/* 主詞 三 國 的 顏色（老師：以 三 種 顏色 區分 成 三 國）：I 國 金、He She It 國 綠、We You They 國 粉紅 */
const HL = { i: 'gold', he: 'green', she: 'green', it: 'green', we: 'pink', you: 'pink', they: 'pink', ken: 'green', emma: 'green' };
require('../lesson/_zy.js').W.emma = require('../lesson/_zy.js').W.emma || { g: 'E:EH mm:M a:AH', sy: 'E·mma' };
const L = require('../lesson/_lib.js')(GL, HL), R = L.R, row = L.row;
const T1 = w => row(w)[0];
const ADJ = ['tall', 'short', 'strong', 'thin'];
const ZA = { tall: '高', short: '矮', strong: '強壯', thin: '瘦', cute: '可愛' };
const SEC = ['🌍 主詞 三 國', '🟰 為什麼 分 三 國？am／is／are', '✂️ 7 個 縮寫', '🟰 句子 等式（縮寫 句子）', '✍️ 英文 怎麼 寫？為什麼？'];
const S = [], sc = o => { S.push(o); return S.length - 1; };
const C = (k, t) => '<span class="c-' + k + '">' + t + '</span>';
/* 三 國：[I]、[He She It]、[We You They] */
const NAT = be => [{ c: 'gold', w: [T1('I')], be: be && T1('am'), say: ['I am'] },
  { c: 'green', w: [T1('he'), T1('she'), T1('it')], be: be && T1('is'), say: ['He is', 'She is', 'It is'] },
  { c: 'pink', w: [T1('we'), T1('you'), T1('they')], be: be && T1('are'), say: ['We are', 'You are', 'They are'] }];
['I am', 'He is', 'She is', 'It is', 'We are', 'You are', 'They are', 'I', 'he', 'she', 'it', 'we', 'you', 'they', 'am', 'is', 'are'].forEach(t => L.say(t));
/* ── 一 主詞 三 國 ── */
const p1 = sc({ id: 'n1', sec: 0, kind: 'pron', grp: NAT(false), toc: '主詞 三 國', tocE: 'I｜He She It｜We You They', h: '主詞 三 國（三 種 顏色）',
  z: '我｜他、她、它（牠）｜我們、你（你們）、他們', n: '🟡 我　🟢 一個　🩷 很多＋you' });
/* ── 二 為什麼 分 三 國：每 一國 有 自己 的「是」── */
const p2 = sc({ id: 'n2', sec: 1, kind: 'pron', grp: NAT(true), toc: '每 一國 有 自己 的「是」', tocE: 'I am｜He is｜We are', h: '為什麼 分 三 國？每 一 國 有 自己 的「是」',
  z: 'am、is、are 中文 都 是「是」', n: '🟡 am　🟢 is　🩷 are' });
const p3 = sc({ id: 'n3', sec: 1, kind: 'rows', pic: 'tallB', rows: [R('{I} am tall.')], toc: 'I am tall.', h: '🟡 I 國：I am ______.', z: '我 很 高。', n: 'I ➜ am' });
const p4 = sc({ id: 'n4', sec: 1, kind: 'rows', pic: 'itCute', rows: [R('{He} is tall.'), R('{She} is short.'), R('{It} is cute.')], toc: 'He is／She is／It is', h: '🟢 He She It 國：___ is ______.',
  z: '他 很 高。她 很 矮。它（牠）很 可愛。', n: '一個 ➜ is' });
const p5 = sc({ id: 'n5', sec: 1, kind: 'rows', pic: 'theyTall', rows: [R('{We} are tall.'), R('{You} are strong.'), R('{They} are thin.')], toc: 'We are／You are／They are', h: '🩷 We You They 國：___ are ______.',
  z: '我們 很 高。你 很 強壯。他們 很 瘦。', n: '很多＋you ➜ are' });
/* ── 三 7 個 縮寫 等式（i／a 不見了 ➜ ’，都 紅色）── */
const EQ = [['I am', "I'm", '我 是', 'am 的 a 不見了 ➜ 換成 ’'], ['He is', "He's", '他 是', 'is 的 i 不見了 ➜ 換成 ’'], ['She is', "She's", '她 是', 'is 的 i 不見了 ➜ 換成 ’'],
  ['It is', "It's", '它（牠）是', 'is 的 i 不見了 ➜ 換成 ’'], ['We are', "We're", '我們 是', 'are 的 a 不見了 ➜ 換成 ’'], ['You are', "You're", '你（你們）是', 'are 的 a 不見了 ➜ 換成 ’'], ['They are', "They're", '他們 是', 'are 的 a 不見了 ➜ 換成 ’']];
const eqO = e => ({ a: R(e[0]), b: R(e[1]), drop: [1, 0], pop: [1, 0] });
const iEq = EQ.map((e, k) => sc({ id: 'e' + k, sec: 2, kind: 'eq', eqs: [eqO(e)], toc: e[0] + ' ＝ ' + e[1].replace("'", '’'), h: '縮寫：' + e[0] + ' ＝ ' + e[1].replace("'", '’'), z: e[2], n: e[3] }));
const iEqAll = sc({ id: 'eall', sec: 2, kind: 'eq', eqs: EQ.map(eqO), toc: '7 個 縮寫 一起 看', tocE: 'I’m He’s She’s It’s We’re You’re They’re', h: '✂️ 7 個 縮寫',
  z: '我 是、他 是、她 是、它 是、我們 是、你 是、他們 是', n: '紅 字母 不見 ➜ ’' });
/* ── 四 7 句 縮寫 句子 等式（老師 a～g；🔒 上下 兩 行、＝ 在 下面 那 一句 第一個 字母 左邊、i／a 紅色）── */
const SE = [['{I} am tall.', '{I}’m tall.', 'tallB', '我 很 高。'], ['{You} are strong.', '{You}’re strong.', 'strongG', '你 很 強壯。'], ['{He} is short.', '{He}’s short.', 'shortB', '他 很 矮。'],
  ['{She} is thin.', '{She}’s thin.', 'thinG', '她 很 瘦。'], ['{It} is cute.', '{It}’s cute.', 'itCute', '它（牠）很 可愛。'], ['{We} are tall.', '{We}’re tall.', 'theyTall', '我們 很 高。'], ['{They} are thin.', '{They}’re thin.', 'theyThin', '他們 很 瘦。']];
const iSE = SE.map((x, k) => sc({ id: 's' + k, sec: 3, kind: 'rows', pic: x[2], rows: [R(x[0]), R(x[1])], eqs: 1, dk: [[0, 1, 0]], toc: '(' + 'abcdefg'[k] + ') ' + x[0].replace(/[{}]/g, '') + ' ＝ ' + x[1].replace(/[{}]/g, ''),
  h: '句子 等式 (' + 'abcdefg'[k] + ')', z: x[3], n: '兩句 意思 一樣：' + x[1].replace(/[{}]/g, '').replace(/ .*/, '') + ' ＝ ' + x[0].replace(/[{}]/g, '').split(' ').slice(0, 2).join(' ') }));
/* ── 五 ✍️ 書寫 格式 ── */
/* 老師 2026-12-07：幫 學生 秒懂「為什麼」——每 一條 規則 一頁：🚂 大寫 ＝ 火車頭 拉著 車廂（單字）、1 2 3 數 字、💨 停 一下、🛑 說完／🙋 在 問 你（不 放 錯 的 英文）*/
const WHY = ['🚂 大寫 ＝ 火車頭：新 句子 開始',
  '🚃 空 一格 ＝ 一節 車廂 一個 字',
  '💨 逗號 ＝ 停 一下，再 空 一格',
  '🏁 . ＝ 終點線：說完 了　🙋 ? ＝ 問 你'];
const iF = [
  sc({ id: 'f1', sec: 4, kind: 'fmt', st: [1], rows: [R('{They}’re tall.'), R('{I}’m short.')], marks: [WHY[0]], toc: '為什麼 第一個 字母 大寫？🚂 火車頭', tocE: 'They’re tall. I’m short.', h: '① 為什麼 第一個 字母 要 大寫？', z: '他們 很 高。我 很 矮。', n: 'I 永遠 大寫' }),
  sc({ id: 'f2', sec: 4, kind: 'fmt', st: [2], rows: [R('{We} are tall.')], marks: [WHY[1]], toc: '為什麼 字 和 字 空 一格？', tocE: 'We are tall.', h: '② 為什麼 字 和 字 中間 要 空 一格？', z: '我們 很 高。', n: '' }),
  sc({ id: 'f3', sec: 4, kind: 'fmt', st: [3], rows: [R('Yes, {I} am.', { v: 'm' })], marks: [WHY[2]], toc: '為什麼 逗號 後面 空 一格？', tocE: 'Yes, I am.', h: '③ 為什麼 逗號 後面 要 空 一格？', z: '是的，我 是。', n: '' }),
  sc({ id: 'f4', sec: 4, kind: 'fmt', st: [4], rows: [R('{He}’s strong. Are {you} strong?', { q: '嗎' })], marks: [WHY[3]], toc: '為什麼 要 句點、問號？', tocE: 'He’s strong. Are you strong?', h: '④ 為什麼 句子 最後 要 句點 或 問號？', z: '他 很 強壯。你 很 強壯 嗎？', n: '' }),
  sc({ id: 'f5', sec: 4, kind: 'fmt', rows: [R('Are {you} tall?', { sp: 'A', q: '嗎' }), R('Yes, {I} am.', { sp: 'B', v: 'm' })], marks: WHY.map(x => x.split('：')[0]), toc: '4 條 書寫 規則 一起 看', tocE: 'Are you tall? Yes, I am.', h: '✍️ 4 條 書寫 規則 一起 看', z: '你 很 高 嗎？ 是的，我 是。', n: '' })];
/* 2026-12-07 第七十九次 老師 (1)：每 一頁 刪去 字卡 下方 多餘 的 說明 文字（我、他、我們…一個、很多＋you）＝ 💡 那 一行 全 刪；
   主詞 表、縮寫 頁 的 中文 那 一行 也 刪（每 個 英文 字 正下方 已經 有 中文）；句子 頁 的 整句 中文 留著 */
S.forEach(x => { delete x.n; if (x.kind === 'pron' || x.kind === 'eq') delete x.z; });
const STU = [p1, p2, p3, p4, p5, iEqAll, iSE[0], iSE[4], iSE[5]].concat(iF.slice(0, 4));

/* ════ 25 題 闖關（題目、選項 全 英文；中文 意思 題 例外：老師 指定「聽 英文 句子 選 正確 的 中文 意思」）════ */
const SUBJ = { I: ['I', '{I}', '我', 'am', "I'm"], He: ['He', '{He}', '他', 'is', "He's"], She: ['She', '{She}', '她', 'is', "She's"], It: ['It', '{It}', '它（牠）', 'is', "It's"],
  We: ['We', '{We}', '我們', 'are', "We're"], You: ['You', '{You}', '你（你們）', 'are', "You're"], They: ['They', '{They}', '他們', 'are', "They're"] };
const NEARS = { I: 'You', You: 'I', He: 'She', She: 'He', It: 'He', We: 'They', They: 'We' };
const OPP = { tall: 'short', short: 'tall', strong: 'thin', thin: 'strong', cute: 'tall' };
const sent = (s, a, full) => (full ? SUBJ[s][0] + ' ' + SUBJ[s][3] : SUBJ[s][4].replace("'", '’')) + ' ' + a + '.';
const rowOf = (s, a, full) => R(full ? SUBJ[s][1] + ' ' + SUBJ[s][3] + ' ' + a + '.' : SUBJ[s][1] + SUBJ[s][4].slice(SUBJ[s][0].length).replace("'", '’') + ' ' + a + '.');
const zOf = (s, a) => SUBJ[s][2] + ' 很 ' + ZA[a] + '。';
const Q = { U: [], N: [], E: [], L: [], B: [], P: [], S: [], W: [], G: [] };
const fb = (rows, z, why, fp) => ({ ft: rows, fe: rows.map(r => r.en).join(' '), fz: z, why, fp: fp || '' });
const NATN = s => s === 'I' ? '🟡 I 國' : /He|She|It/.test(s) ? '🟢 He She It 國' : '🩷 We You They 國';
/* U 🎧 聽 主詞 ➜ 選 中文（學習 順序 一）*/
Object.keys(SUBJ).forEach(s => { const w = s === 'I' ? 'I' : s.toLowerCase(), d = Object.keys(SUBJ).filter(x => x !== s);
  const far = [NEARS[s]].concat(d.filter(x => x !== NEARS[s]).sort(() => .5 - (s.length % 2 ? .3 : .7)).slice(0, 2));
  Q.U.push(Object.assign({ ty: 'U', ask: '🎧 聽 ➜ 選 中文 意思', lis: w, o: [SUBJ[s][2]].concat(far.map(x => SUBJ[x][2])) },
    fb([R(SUBJ[s][1].replace(/^\{I\}$/, '{I}'))], SUBJ[s][2], s + ' ＝ ' + SUBJ[s][2] + '（' + NATN(s) + '）'))); });
/* N 🌍 選 對 的「是」（學習 順序 二）*/
Object.keys(SUBJ).forEach(s => ADJ.forEach(a => { if ((s + a).length % 2 && s !== 'I') return;
  Q.N.push(Object.assign({ ty: 'N', ask: '🌍 ' + s + ' 是 哪 一國？選 對 的「是」', q: s + ' ______ ' + a + '.', o3: 1, o: [SUBJ[s][3]].concat(['am', 'is', 'are'].filter(x => x !== SUBJ[s][3])) },
    fb([rowOf(s, a, 1)], zOf(s, a), NATN(s) + ' ➜ ' + SUBJ[s][3]))); }));
/* E ✂️ 縮寫（學習 順序 三）：選項 都 是 真的 縮寫 */
Object.keys(SUBJ).forEach(s => { const o = [s, NEARS[s]].concat(Object.keys(SUBJ).filter(x => x !== s && x !== NEARS[s]).slice(0, 2));
  Q.E.push(Object.assign({ ty: 'E', ask: '✂️ 縮寫：選 一樣 的', q: SUBJ[s][0] + ' ' + SUBJ[s][3] + ' ＝ ?', o: o.map(x => SUBJ[x][4].replace("'", '’')) },
    fb([R(SUBJ[s][1] + ' ' + SUBJ[s][3]), R(SUBJ[s][1] + SUBJ[s][4].slice(s.length).replace("'", '’'))], SUBJ[s][2] + ' 是', SUBJ[s][3] + ' 的 ' + SUBJ[s][3][0] + ' 不見了 ➜ 換成 ’')));
  Q.E.push(Object.assign({ ty: 'E', ask: '✂️ 縮寫：選 一樣 的', q: SUBJ[s][4].replace("'", '’') + ' ＝ ?', o: o.map(x => SUBJ[x][0] + ' ' + SUBJ[x][3]) },
    fb([R(SUBJ[s][1] + SUBJ[s][4].slice(s.length).replace("'", '’')), R(SUBJ[s][1] + ' ' + SUBJ[s][3])], SUBJ[s][2] + ' 是', SUBJ[s][4].replace("'", '’') + ' ＝ ' + SUBJ[s][0] + ' ' + SUBJ[s][3]))); });
/* L 🎧 聽 句子 ➜ 選 中文 意思（學習 順序 四；老師 指定）。一半 縮寫、一半 完整 */
const LS = []; Object.keys(SUBJ).forEach(s => (s === 'It' ? ['cute', 'tall', 'short', 'strong'] : ADJ).forEach(a => LS.push([s, a])));
LS.forEach(([s, a], k) => { const full = k % 2, en = sent(s, a, full);
  const d1 = [NEARS[s], a], d2 = [s, OPP[a]], d3 = [Object.keys(SUBJ).find(x => x !== s && x !== NEARS[s] && NATN(x) !== NATN(s)) || 'They', a];
  Q.L.push(Object.assign({ ty: 'L', ask: '🎧 聽 句子 ➜ 選 中文 意思', lis: en.replace(/’/g, "'"), o: [zOf(s, a), zOf(...d1), zOf(...d2), zOf(...d3)] },
    fb([rowOf(s, a, full)], zOf(s, a), s + ' ＝ ' + SUBJ[s][2] + '；' + a + ' ＝ ' + GL[a]))); });
/* B 🎧 聽 ➜ 選 圖（he she it they 才 畫 得 出 來）*/
const PIC = (s, a) => s === 'He' ? a + 'B' : s === 'She' ? a + 'G' : s === 'It' ? 'it' + a[0].toUpperCase() + a.slice(1) : 'they' + a[0].toUpperCase() + a.slice(1);
const PS = [['He', 'tall'], ['He', 'short'], ['He', 'strong'], ['He', 'thin'], ['She', 'tall'], ['She', 'short'], ['She', 'strong'], ['She', 'thin'], ['It', 'cute'], ['It', 'tall'], ['It', 'short'], ['It', 'strong'],
  ['They', 'tall'], ['They', 'short'], ['They', 'strong'], ['They', 'thin']];
const has = (s, a) => !!ART.SCENE[PIC(s, a)];
const dPics = (s, a) => { const c = [[s === 'He' ? 'She' : s === 'She' ? 'He' : s === 'It' ? 'He' : 'She', a], [s, OPP[a]], [s === 'They' ? 'He' : 'They', a === 'cute' ? 'tall' : a], [s === 'It' ? 'They' : 'It', a === 'thin' ? 'cute' : a]];
  /* 2026-12-07 量測：It 的 圖 只 有 3 個 選項 ➜ 補 到 4 個（不 放「也 可能 對」的 圖：小狗 矮 也 可能 可愛）*/
  const ok = x => has(...x) && PIC(...x) !== PIC(s, a) && !(a === 'cute' && x[0] === 'It') && !(x[1] === a && x[0] === s);
  const fill = PS.filter(x => x[0] !== s && x[1] !== a).concat(PS.filter(x => x[0] !== s));
  return c.concat(fill).filter(ok).map(x => PIC(...x)).filter((x, i, A) => A.indexOf(x) === i).slice(0, 3); };
PS.forEach(([s, a], k) => { if (!has(s, a)) throw new Error('沒有 圖：' + s + a); const en = sent(s, a, k % 3 === 0);
  Q.B.push(Object.assign({ ty: 'B', ask: '🎧 聽 ➜ 選 對 的 圖', lis: en.replace(/’/g, "'"), pics: 1, sec: 20, o: [PIC(s, a)].concat(dPics(s, a)) }, fb([rowOf(s, a, k % 3 === 0)], zOf(s, a), s + ' ＝ ' + SUBJ[s][2] + '；' + a + ' ＝ ' + GL[a], PIC(s, a)))); });
/* P 👀 看 圖 ➜ 選 句子（選項 都 是 對 的 英文，只是 意思 不 一樣）*/
PS.forEach(([s, a]) => { const o = [[s, a], [s === 'He' ? 'She' : s === 'She' ? 'He' : s === 'It' ? 'He' : 'We', a], [s, OPP[a]], [s === 'They' ? 'It' : 'They', a]];
  const ot = o.map(x => sent(...x)).filter((x, i, A) => A.indexOf(x) === i);
  Q.P.push(Object.assign({ ty: 'P', ask: '👀 看 圖：哪 一句 對？', pic: PIC(s, a), o: ot }, fb([rowOf(s, a)], zOf(s, a), (s === 'They' ? '兩個 人 ➜ They' : s === 'It' ? '動物 ➜ It' : s === 'He' ? '男生 ➜ He' : '女生 ➜ She') + '；' + a + ' ＝ ' + GL[a]))); });
/* S 👀 看 句子 ➜ 選 圖 */
PS.forEach(([s, a], k) => { const full = k % 2 === 1;
  Q.S.push(Object.assign({ ty: 'S', ask: '👀 看 句子 ➜ 選 對 的 圖', q: sent(s, a, full), pics: 1, o: [PIC(s, a)].concat(dPics(s, a)) }, fb([rowOf(s, a, full)], zOf(s, a), s + ' ＝ ' + SUBJ[s][2] + '；' + a + ' ＝ ' + GL[a], PIC(s, a)))); });
/* W ✍️ 書寫 格式（選 標點；選項 只有 標點 ＝ 不 放 錯 的 句子）*/
[['{They}’re tall', '.', '他們 很 高。', '直述句 最後 ＝ 句點 .'], ['{She}’s strong', '.', '她 很 強壯。', '直述句 最後 ＝ 句點 .'], ['{It}’s cute', '.', '它（牠）很 可愛。', '直述句 最後 ＝ 句點 .'],
 ['Are {you} tall', '?', '你 很 高 嗎？', '問句 最後 ＝ 問號 ?'], ['Are {you} strong', '?', '你 很 強壯 嗎？', '問句 最後 ＝ 問號 ?'], ['Yes| {I} am.', ',', '是的，我 是。', 'Yes 後面 ＝ 逗號 , 再 空 一格'], ['No| {I}’m not.', ',', '不，我 不是。', 'No 後面 ＝ 逗號 , 再 空 一格']].forEach(([s, m, z, why]) => {
  const full = s.indexOf('|') >= 0 ? s.replace('|', m) : s + m, plain = full.replace(/[{}]/g, '');
  const q = s.indexOf('|') >= 0 ? s.replace(/[{}]/g, '').replace('|', ' __') : plain.slice(0, -1) + ' __';
  Q.W.push(Object.assign({ ty: 'W', ask: '✍️ 空格 要 放 哪 一個 符號？', q, o3: 1, o: [m].concat(['.', '?', ','].filter(x => x !== m)) }, fb([R(full, { q: m === '?' ? '嗎' : '', v: /^(Yes|No)/.test(plain) ? 'm' : '' })], z, why))); });
/* G 🔓 解碼（中文 方塊 放到 英文 字 正下方）*/
[['{They}’re thin.', ['我們', '高的']], ['{We}’re tall.', ['他們', '矮的']], ['{It}’s cute.', ['他', '高的']], ['{He}’s strong.', ['她', '瘦的']], ['{She}’s short.', ['他', '高的']], ['{You}’re tall.', ['我', '強壯的']], ['{I}’m strong.', ['你（你們）', '瘦的']]].forEach(([en, d]) => {
  const r = R(en), ans = r.t.filter(t => t.z).map(t => t.z);
  const zz = { "They’re thin.": '他們 很 瘦。', "We’re tall.": '我們 很 高。', "It’s cute.": '它（牠）很 可愛。', "He’s strong.": '他 很 強壯。', "She’s short.": '她 很 矮。', "You’re tall.": '你 很 高。', "I’m strong.": '我 很 強壯。' }[r.en];
  Q.G.push(Object.assign({ ty: 'G', ask: '🔓 解碼：把 中文 方塊 放到 英文 字 的 正下方', dec: r, ans, pool: ans.concat(d), sec: 40 }, fb([r], zz, '一個 字 一個 字 對：' + r.t.filter(t => t.z).map(t => (t.e || t.p) + ' ＝ ' + t.z).join('、')))); });
/* 每 一回 25 題：照 學習 順序 */
const QUOTA = { U: 3, N: 3, E: 3, L: 5, B: 3, P: 3, S: 2, W: 2, G: 1 };
const err = []; Object.keys(QUOTA).forEach(k => { if (Q[k].length < QUOTA[k] * 2) err.push('題型 ' + k + ' 題目 太 少：' + Q[k].length);
  Q[k].forEach(q => { if (q.o && new Set(q.o).size !== q.o.length) err.push('選項 重複：' + JSON.stringify(q.o)); if (q.o && (q.o.length < 3 || q.o.length > 4)) err.push('選項 數 不對：' + JSON.stringify(q.o));
    if (q.o && !q.pics && !/^[UL]$/.test(k) && q.o.some(o => /[一-鿿]/.test(o))) err.push('選項 有 中文：' + JSON.stringify(q.o));
    if (q.pics && q.o.some(o => !ART.SCENE[o])) err.push('沒有 圖：' + q.o.join(','));
    if (q.q && /[一-鿿]/.test(q.q)) err.push('題目 有 中文：' + q.q); }); });
if (err.length) { console.error(err.join('\n')); process.exit(1); }
const r = L.out({ dir: __dirname, title: '三年級 第三課 I’m tall.', css: ART.CSS, art: ART.SCENE, artLabel: ART.LABEL, tdir: path.join(__dirname, '..', 'g3l34', 'audio', 't'),
  cfg: { id: 'g3l3', set: 'g3gm_l3-x25', inOrder: 1, kn: '📗 三年級 第三課｜25 題 闖關', home: '../g3-review/index.html', t1: '📗 三年級 第三課', t2: 'I’m tall.', t3: '主詞 三 國＋am／is／are＋縮寫', stuMin: 3, gameName: '照 學習 順序 出題・每 次 都 不一樣・答錯 有 綠底 解說',
    note: '老師 依 課本 第三課 設計 的 練習。右上角〔雙語注音〕〔KK〕〔IPA〕可以 切換；點 一個 英文 字 ＝ 秒懂 頁。',
    trail: ['🟡', '🟢', '🩷', '✂️', '🎧', '👀', '✍️', '⭐'] },
  scenes: S, stu: STU, secs: SEC, qb: Q, quota: QUOTA });
console.log('g3l3 ok：動畫 ' + S.length + ' 頁（學生 版 ' + STU.length + ' 頁）、題庫 ' + Object.keys(Q).map(k => k + ' ' + Q[k].length).join('、') + '、語音 ' + r.say + ' 句');
/* 2026-12-13 第一百一十七次：〔基本〕6 個 主題（g3l3/b1～b6、入口 g3l3/b/）——題目 g3l3/_basic.js */
require('./_basic.js')({ L, S, SEC, ART, GL, HL, STUS: { 1: [p1], 2: [p2, p3, p4, p5], 3: iEq.concat([iEqAll]), 4: iSE.slice(0, 5), 5: iSE, 6: STU } });
