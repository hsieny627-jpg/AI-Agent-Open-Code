/* g3l34/teach/_data.js — 三年級 第三、四課「📑 老師 上課 版」字卡（2026-12-03 第六十九次 第 2 點）
 *
 * 老師：老師 上課 版 的 全部 動畫 頁面 100% 參照 G3 Unit 1（G3 - L1 + L2/unit1.html#t0-0）的 字卡 格式 與 全部 功能 按鈕；
 *       縮寫 等式 100% 參照 compare.html（G3 - L1 + L2/compare.html）。優化、加 新 功能 以前 先 問 老師。
 * ➜ 用 同 一套 字卡 引擎（sentences/_build_cards.js），內容 ＝ 學生 版／目次 的 23 頁（g3l34/_build.js）一頁 一頁 搬 過來，
 *   只 用 Unit 1、比較 頁 已經 有 的 卡片 種類（一個 字 一張、句型、縮寫 變身、等句、秒懂 重點 表、比較、一問一答、變身術）。
 *   改 內容 只 改 這 一個 檔 ➜ TTS_MODELS=<模型> node g3l34/teach/_build.js（沒有 新 句子 就 不用 模型）
 *
 * 老師 的 規則（第六十九次）：
 *   主詞 照 老師 Word「主詞 表」：順序 I he she it you we they；you ＝ 你；你們、it ＝ 它；牠；
 *     底色：I／am 金黃、he she it／is 綠（he 字 藍、she 字 紫紅）、you we they／are 粉紅（同 顏色 ＝ 一起 用）；表格 每 一行 第一個 字母 上下 對齊。
 *   直述句 的 縮寫 等式（I am short. ＝ I’m short.）：a／i 和 ’ 紅色、上下 兩句、第一個 字母 對齊、＝ 在 下面 那句 第一個 字母 左邊、獨立 一頁（縮寫 變身 卡）、
 *     句點 問號 靠近 最後 一個 字母。**以後 直述句 動畫 有 縮寫 等式 一律 這樣。**
 *   老師 錄 的 音檔（g3l34/audio/t/）：I you he she it we、I am、I’m、you are、you’re、he is、he’s、she is、she’s、it is、it’s、we are、we’re、they are、they’re 一律 播 老師 的。
 */
var G3 = require('../../G3 - L1 + L2/_data.js');
var ART = require('../../g3mid/_fin_art.js');
var ICON = G3.ICON;

/* 不發音 的 字母 ＝ 淡灰（G3 原本 的＋這兩課 的 字；照 lesson/_zy.js 的 拼法）*/
var SIL = Object.assign({}, G3.SIL, {
  re: [1],        /* ’r(e)：You’re、We’re、They’re */
  fine: [3],      /* fin(e) */
  tired: [3],     /* tir(e)d */
  again: [3],     /* aga(i)n */
  owen: [1],      /* O(w)en */
  christmas: [5]  /* Chris(t)mas */
});
var CONTR = ['s', 'm', 're'];

function t(en, zh, ic, o) { var x = { en: en, zh: zh, ic: ic }; if (o) for (var k in o) x[k] = o[k]; return x; }
var K = { kw: 1 };   /* 比較 卡 的 重點 字：唸到 的 時候 這個 字 和 它 的 中文 稍微 放大、變亮 */
var kw = function (x) { x.kw = 1; return x; };
var BL = function () { return t('______', '______', '', { blank: 1 }); };
var DOT = function () { return t('.', '。', '', { tight: 1 }); };
var Q = function () { return t('?', '？', '', { tight: 1 }); };
var QM = function () { return t('?', '嗎', '', { tight: 1 }); };   /* Are you tired? 的 ? 下面 ＝ 嗎（老師 PPT）*/
var CM = function () { return t(',', '，', '', { tight: 1 }); };

/* 圖：第三、四課 動畫 原本 的 圖（g3mid/_fin_art.js，男生 B／女生 G）；負 的 左右 邊界：圖 再 寬 也 不會 把 字 推開 */
var PIC = function (k) {
  if (!ART.SCENE[k]) throw new Error('沒有 這張 圖：' + k);
  return '<svg class="scv adj" viewBox="0 0 200 130" aria-hidden="true" style="width:2.3em;height:1.5em;vertical-align:middle;margin:0 -.35em;border-radius:.16em">' + ART.SCENE[k] + '</svg>';
};

/* ── 主詞（老師 Word 主詞 表 的 顏色）── */
var HL = { I: 'wy', he: 'wg whe', she: 'wg wshe', it: 'wg', you: 'wp', we: 'wp', they: 'wp', am: 'wy', is: 'wg', are: 'wp' };
var SIC = { I: ICON.i, he: '👦', she: '👧', it: '🧸🐶', you: ICON.you, we: '👫', they: '👨‍👩‍👦' };
/* 表格、一個 字 一張 ＝ Word 的 中文；句子 裡 ＝ 那一句 的 意思（Are you tired? 的 you ＝ 你）*/
var SZ = { I: '我', he: '他', she: '她', it: '它；牠', you: '你；你們', we: '我們', they: '他們' };
var SZ1 = { I: '我', he: '他', she: '她', it: '它', you: '你', we: '我們', they: '他們' };
var S = function (k, en, o) { return t(en || k, (o && o.zh) || SZ1[k], SIC[k], Object.assign({ hl: HL[k] }, o || {}, { zh: (o && o.zh) || SZ1[k] })); };
var IS = function (o) { return t('is', '是', ICON.is, o); };
var AM = function (o) { return t('am', '是', ICON.is, o); };
var ARE = function (o) { return t('are', '是', ICON.is, o); };
var S_ = function (o) { return t("'s", '是', ICON.is, Object.assign({ tight: 1 }, o || {})); };
var M_ = function (o) { return t("'m", '是', ICON.is, Object.assign({ tight: 1 }, o || {})); };
var RE_ = function (o) { return t("'re", '是', ICON.is, Object.assign({ tight: 1 }, o || {})); };
/* 第一百四十六次 第 6 點：#t2 縮寫 的「是」三種 底色（’m 黃、’s 綠、’re 紅；class 在 _be146.js）*/
var M3 = function () { return M_({ hl: 'b1' }); }, S3 = function () { return S_({ hl: 'b2' }); }, RE3 = function () { return RE_({ hl: 'b3' }); };
var CAP = function (k) { return k.charAt(0).toUpperCase() + k.slice(1); };
var ONE = function (tk, kind) { return { type: 'sent', one: 1, tk: tk, kind: kind }; };

/* ── 形容詞（課本 Lesson 3／4 Words；中文 照 課本）＋ 這一句 用 的 圖 ── */
var AZ = { short: '矮的', tall: '高的', strong: '強壯的', thin: '瘦的', tired: '疲累的', angry: '生氣的', happy: '快樂的', sad: '難過的' };
var ADJ = function (w, pic) { return t(w, AZ[w], PIC(pic)); };
/* 第七十次 試用 2（老師：要）：替換字 ＝ 卡片 最 下面 點 一個 形容詞，整句（英文、中文、發音）一起 換；男生 圖 B、女生 圖 G */
var SUBX = {};
['3', '4'].forEach(function (L) { ['B', 'G'].forEach(function (g) {
  SUBX['adj' + L + g] = { basic: (L === '3' ? ['short', 'tall', 'strong', 'thin'] : ['tired', 'angry', 'happy', 'sad']).map(function (w) { return [w, AZ[w], PIC(w + g)]; }), adv: [] }; }); });
var ADJS = function (w, pic, L) { var x = ADJ(w, pic); x.slot = 'adj' + L + pic.slice(-1); return x; };

/* 情境（🎞）：跟 Unit 1 一樣 的 寫法 */
function sc(o) { return o; }
var SLOW = function (a, b, use) { return sc({ at: '⚡ 說快一點', bg: '💨', l: '🐢', ln: '慢慢說', b: a, r: '🐇', rn: '說快一點', b2: b, use: use }); };

/* ════════ 分頁 1 主詞（老師 Word 主詞 表）════════ */
var ORD = ['I', 'he', 'she', 'it', 'you', 'we', 'they'];
var T_SUBJ = { type: 'focus', eqRow: 1, left: 1, kind: '主詞 表', title: '誰？（主詞）', note: '🟡 am 國：I　　🟢 is 國：He She It　　🩷 are 國：You We They',
  rows: ORD.map(function (k) { return [CAP(k), SZ[k], SIC[k], undefined, HL[k]]; }) };
var TAB1 = ORD.map(function (k) { return ONE([t(CAP(k), SZ[k], SIC[k], { hl: HL[k] })], '主詞'); }).concat([T_SUBJ]);

/* ════════ 分頁 2 主詞＋是（am／is／are）════════ */
var BE = { I: 'am', he: 'is', she: 'is', it: 'is', you: 'are', we: 'are', they: 'are' };
var BZ = { I: '我 是', he: '他 是', she: '她 是', it: '它 是', you: '你 是；你們 是', we: '我們 是', they: '他們 是' };
/* 比較 卡（compare.html 的 樣子）：同 一個「是」的 放 一起；主詞 和 是 都 上 Word 的 顏色 */
var SB = function (k) { var en = k === 'I' ? 'I' : k.charAt(0).toUpperCase() + k.slice(1); return kw(S(k, en)); };
var BEv = function (k) { return t(BE[k], '是', ICON.is, { hl: HL[BE[k]], kw: 1 }); };
/* 第一百四十六次 第 5 點：每 一個 英文 字 正下方 ＝ 它 的 中文；三欄 ＝ 三國；〔🎨 三國底色〕按 下去 才 有 顏色（_be146.js）*/
var B3 = { am: 'b1', is: 'b2', are: 'b3' };
var T_BE = { type: 'cmp', be3: 1, kind: '主詞＋是 表', title: '誰 配 哪 一個「是」？',
  rows: ORD.map(function (k) { return [kw(S(k, CAP(k), { zh: SZ[k] })), t(BE[k], '是', ICON.is, { hl: B3[BE[k]], kw: 1 })]; }) };
/* 第 7 點：🏰 三國的秘密（基礎 ＝ am／is／are；進階 ＝ ’m／’s／’re）➜ ../be.html */
var B7 = function (adv) { return { type: 'show', fn: 'be7', adv: adv, kind: adv ? '🏰 三國的秘密（進階）' : '🏰 三國的秘密（基礎）', lines: [] }; };
var CMPBE = [['I'], ['he', 'she', 'it'], ['you', 'we', 'they']].map(function (g) {
  return { type: 'cmp', title: g.join(' ／ ') + ' ➜ ' + BE[g[0]], rows: g.map(function (k) { return [SB(k), BEv(k), BL(), DOT()]; }) };
});
var TAB2 = [ONE([t('am', '是', ICON.is, { hl: HL.am })], 'be 動詞（是）'), ONE([t('is', '是', ICON.is, { hl: HL.is })], 'be 動詞（是）'),
  ONE([t('are', '是', ICON.is, { hl: HL.are })], 'be 動詞（是）'), B7(0), T_BE].concat(CMPBE);

/* ════════ 分頁 3 縮寫 等式（compare.html／contract.html 的 縮寫 變身：I am ______. ➜ I’m ______.，兩行、＝ 在 下一行 左邊）════════ */
var mor = function (S0, be, ri, tail, end, use) {
  var a = [S0(), be({ ri: ri }), BL(), end()], b = [S0(), tail(), BL(), end()];
  return { type: 'morph', rows: 1, a: a, b: b, scene: SLOW(a[0].en + ' ' + a[1].en, a[0].en + '’' + tail().en.slice(1), use) };
};
var CON = [
  mor(function () { return S('I'); }, AM, 'a', M3, DOT, 'am 的 a 不見了 ➜ 換成 ’'),
  mor(function () { return S('you', 'You'); }, ARE, 'a', RE3, DOT, 'are 的 a 不見了 ➜ 換成 ’'),
  mor(function () { return S('he', 'He'); }, IS, 'i', S3, DOT, 'is 的 i 不見了 ➜ 換成 ’'),
  mor(function () { return S('she', 'She'); }, IS, 'i', S3, DOT, 'is 的 i 不見了 ➜ 換成 ’'),
  mor(function () { return S('it', 'It'); }, IS, 'i', S3, DOT, 'is 的 i 不見了 ➜ 換成 ’'),
  mor(function () { return S('we', 'We'); }, ARE, 'a', RE3, DOT, 'are 的 a 不見了 ➜ 換成 ’'),
  mor(function () { return S('they', 'They'); }, ARE, 'a', RE3, DOT, 'are 的 a 不見了 ➜ 換成 ’'),
  mor(function () { return t('What', '什麼', ICON.what); }, IS, 'i', S3, Q, 'is 的 i 不見了 ➜ 換成 ’（第一課 What’s your name?）')
];
var CMPC = [
  { type: 'cmp', title: 'I’m ／ You’re ／ He’s ／ She’s',
    rows: [[kw(S('I')), kw(M3()), BL(), DOT()], [kw(S('you', 'You')), kw(RE3()), BL(), DOT()], [kw(S('he', 'He')), kw(S3()), BL(), DOT()], [kw(S('she', 'She')), kw(S3()), BL(), DOT()]] },
  { type: 'cmp', title: 'It’s ／ We’re ／ They’re',
    rows: [[kw(S('it', 'It')), kw(S3()), BL(), DOT()], [kw(S('we', 'We')), kw(RE3()), BL(), DOT()], [kw(S('they', 'They')), kw(RE3()), BL(), DOT()]] }
];
/* 三國的縮寫 表（跟 第 5 點 同 一種 版面）*/
var T_BE3 = { type: 'cmp', be3: 1, tw: 1, kind: '三國的縮寫 表', title: '三國的縮寫',
  rows: ORD.map(function (k) { return [kw(S(k, CAP(k))), kw({ I: M3, he: S3, she: S3, it: S3 }[k] ? { I: M3, he: S3, she: S3, it: S3 }[k]() : RE3())]; }) };
var TAB3 = CON.concat([B7(1), T_BE3], CMPC);

/* ════════ 分頁 4 第三課 直述句（I’m short.／You’re tall.／He’s strong.／She’s thin.）════════
   每 一句：整句（I am short.）➜ 縮寫 變身 獨立 一頁（I am short. ➜ I’m short.，兩行、＝ 在 下一行 左邊、a／i 和 ’ 紅色）➜ 縮寫 句（I’m short.）*/
var L3 = [
  { k: 'I', en: 'I', be: AM, ri: 'a', tail: M_, adj: 'short', pic: 'shortB', zh: '我 很 矮。' },
  { k: 'you', en: 'You', be: ARE, ri: 'a', tail: RE_, adj: 'tall', pic: 'tallB', zh: '你 很 高。' },
  { k: 'he', en: 'He', be: IS, ri: 'i', tail: S_, adj: 'strong', pic: 'strongB', zh: '他 很 強壯。' },
  { k: 'she', en: 'She', be: IS, ri: 'i', tail: S_, adj: 'thin', pic: 'thinG', zh: '她 很 瘦。' }
];
var l3full = function (x) { return { type: 'sent', zh: x.zh, slot: 'adj3' + x.pic.slice(-1), tk: [S(x.k, x.en), x.be(), ADJS(x.adj, x.pic, 3), DOT()] }; };
var l3con = function (x) { return { type: 'sent', zh: x.zh, slot: 'adj3' + x.pic.slice(-1), tk: [S(x.k, x.en), x.tail(), ADJS(x.adj, x.pic, 3), DOT()] }; };
var l3mor = function (x) {
  var a = [S(x.k, x.en), x.be({ ri: x.ri }), ADJ(x.adj, x.pic), DOT()], b = [S(x.k, x.en), x.tail(), ADJ(x.adj, x.pic), DOT()];
  var two = x.en + ' ' + a[1].en + ' ' + x.adj + '.', one = x.en + "'" + x.tail().en.slice(1) + ' ' + x.adj + '.';
  return { type: 'morph', rows: 1, a: a, b: b, say: one, scene: SLOW(two.replace("'", '’'), one.replace("'", '’'), '意思 一模一樣，只是 說 得 比較 快。') };
};
var L3M = L3.map(l3mor);
var L3ALL = { type: 'cmp', title: '第三課：誰 ＋ 是 ＋ 怎麼樣',
  rows: L3.map(function (x) { return [kw(S(x.k, x.en)), kw(x.tail()), ADJ(x.adj, x.pic), DOT()]; }) };
/* 換 名字：Ken ＝ He、Emma ＝ She（三行 靠 左；＝ 在 下面 兩行 的 左邊）*/
var NM = function (en, ic, hl) { return t(en, en, ic, { hl: hl }); };
var KEN = { type: 'eq', left: 1, kind: '等句', zh: 'Ken 很 高。', slot: 'adj3B',
  a: [NM('Ken', ICON.ken, HL.he), IS({ ri: 'i' }), ADJS('tall', 'tallB', 3), DOT()], b: [S('he', 'He'), IS({ ri: 'i' }), ADJS('tall', 'tallB', 3), DOT()], c: [S('he', 'He'), S_(), ADJS('tall', 'tallB', 3), DOT()],
  scene: sc({ at: '👦 換 名字', bg: '🔁', l: '🧒', ln: 'Ken', b: 'Ken is tall.', r: '🧒', rn: 'He', b2: 'He’s tall.', use: '男生 的 名字 ➜ He；He is ＝ He’s' }) };
var EMMA = { type: 'eq', left: 1, kind: '等句', zh: 'Emma 很 瘦。', slot: 'adj3G',
  a: [NM('Emma', ICON.emma, HL.she), IS({ ri: 'i' }), ADJS('thin', 'thinG', 3), DOT()], b: [S('she', 'She'), IS({ ri: 'i' }), ADJS('thin', 'thinG', 3), DOT()], c: [S('she', 'She'), S_(), ADJS('thin', 'thinG', 3), DOT()],
  scene: sc({ at: '👧 換 名字', bg: '🔁', l: '🧒', ln: 'Emma', b: 'Emma is thin.', r: '🧒', rn: 'She', b2: 'She’s thin.', use: '女生 的 名字 ➜ She；She is ＝ She’s' }) };
var TAB4B = [ONE([ADJ('short', 'shortB')], '單字'), ONE([ADJ('tall', 'tallB')], '單字'), ONE([ADJ('strong', 'strongB')], '單字'), ONE([ADJ('thin', 'thinG')], '單字')]
  .concat([].concat.apply([], L3.map(function (x, k) { return [l3full(x), L3M[k], l3con(x)]; }))).concat([L3ALL, KEN, EMMA]);
var TAB4A = L3M.concat([L3ALL, KEN, EMMA]);

/* ════════ 分頁 5 第四課 問句 和 回答 ════════ */
var YES = function () { return t('Yes', '是的', ICON.yes); };
var NO = function () { return t('No', '不', ICON.no); };
var NOT = function () { return t('not', '不', '🚫'); };
var ARE1 = function () { return t('Are', '是', ICON.is); };
var YOU = function () { return S('you'); };
var EMO = { tired: '😴', angry: '😠', happy: '😊', sad: '😢' };
var MG = { type: 'swapdemo', kind: '🪄 問句 魔法',
  st: [S('you', 'You'), ARE(), ADJ('tired', 'tiredB'), DOT()], qu: [ARE1(), YOU(), ADJ('tired', 'tiredB'), QM()],
  stzh: '你 很 疲累。', quzh: '你 很 疲累 嗎？', note: '🪄 are 跳到 最 前面、句點 . 變成 ?（? ＝ 嗎）' };
var QA = function (adj, pic, name, atk, azh, aic, qzh, use, sl) {
  var q = [ARE1(), YOU(), sl ? ADJS(adj, pic, 4) : ADJ(adj, pic)].concat(name ? [CM(), t(name, name, name === 'Mike' ? ICON.mike : '🧒')] : []).concat([QM()]);
  var qs = 'Are you ' + adj + (name ? ', ' + name : '') + '?';
  var as = atk.map(function (x, n) { return (x.tight || !n ? '' : ' ') + x.en; }).join('').replace(/'/g, '’');
  return { type: 'pair', qic: EMO[adj], aic: aic, qtk: q, atk: atk, qzh: qzh, azh: azh,
    scene: sc({ at: name ? '📖 課本 故事' : '🗣 問 你 ➜ 答 我', bg: '💬', l: '👧', b: qs, r: name === 'Mike' ? ICON.mike : '👦', rn: name || '', b2: as, use: use }) };
};
var A_YES = function () { return [YES(), CM(), S('I'), AM(), DOT()]; };
var A_NO = function (adj, pic) { return [NO(), CM(), S('I'), M_(), NOT(), DOT(), S('I'), M_(), ADJ(adj, pic), DOT()]; };
var QA4 = [
  Object.assign(QA('tired', 'tiredB', '', A_YES(), '是的，我 是。', ICON.yes, '你 很 疲累 嗎？', 'Yes, I am. 最後 不 可以 縮寫（Yes, I’m. ✗）', 1), { slot: 'adj4B' }),
  QA('tired', 'tiredB', '', A_NO('sad', 'sadB'), '不，我 不是。我 很 難過。', ICON.no, '你 很 疲累 嗎？', 'not ＝ 不：I’m not ＝ 我 是 不（我 不是）'),
  QA('angry', 'angryB', 'Mike', A_NO('tired', 'tiredB'), '不，我 沒有。我 累 了。', ICON.no, '你 在 生氣 嗎，Mike？', '課本 故事：Mike 不是 生氣，是 累 了'),
  QA('happy', 'happyB', 'Owen', A_YES(), '是的，我 很 開心。', ICON.yes, '你 開心 嗎，Owen？', '課本 故事：Owen 很 開心')
];
var TAB5B = [ONE([ADJ('tired', 'tiredB')], '單字'), ONE([ADJ('angry', 'angryB')], '單字'), ONE([ADJ('happy', 'happyB')], '單字'), ONE([ADJ('sad', 'sadB')], '單字'),
  ONE([YES()], '單字'), ONE([NO()], '單字'), ONE([NOT()], '單字'),
  { type: 'sent', zh: '你 很 疲累。', slot: 'adj4B', tk: [S('you', 'You'), ARE(), ADJS('tired', 'tiredB', 4), DOT()] }, MG].concat(QA4);
var TAB5A = [MG].concat(QA4);

/* ════════ 分頁 6 每日 對話 Daily Talk ════════ */
var HOW = function () { return t('How', '問程度', ICON.how); };
var HP = function (adj, zh, ic, azh) {
  return { type: 'pair', qic: '🤔', aic: ic, qtk: [HOW(), ARE(), YOU(), Q()], atk: [S('I'), M_(), t(adj, zh, ic), DOT()], qzh: '你 好 嗎？', azh: azh,
    scene: sc({ at: '👋 見面 打招呼', bg: '💬', l: '👧', b: 'How are you?', r: '👦', b2: 'I’m ' + adj + '.', use: 'How ＝ 問 程度（你 怎麼樣？）' }) };
};
var TAB6 = [HP('fine', '很好的', '😊', '我 很 好。'), HP('OK', '還好的', '👌', '我 還 好。'),
  { type: 'sent', zh: '做 得 好。', tk: [t('Good', '好的', '👍'), t('job', '工作', '💼'), DOT()],
    scene: sc({ at: '👏 稱讚', bg: '🎉', l: '👩‍🏫', b: 'Good job.', r: '👦', rt: '😄', use: 'Good job. ＝ 稱讚' }) },
  { type: 'sent', zh: '再 試 一次。', tk: [t('Try', '試', '💪'), t('again', '再一次', '🔁'), DOT()],
    scene: sc({ at: '💪 加油', bg: '🔁', l: '👩‍🏫', b: 'Try again.', r: '👧', rt: '💪', use: 'Try again. ＝ 沒 成功 ➜ 鼓勵 再 試' }) }];

/* ════════ 分頁 7 ⚠️ 小心 陷阱（錯 的 英文 只 寫 在 上面、劃掉、不 唸；唸 的 是 對 的）════════ */
var TRAP = function (bad, good, zh, why) {
  return { type: 'focus', eqRow: 1, kind: '⚠️ 小心 陷阱', title: '✗ <s class="wrong">' + bad + '</s><i class="tp"></i>', rows: [[good, zh, '✅']], note: why };
};
/* 2026-12-06 第七十六次 老師 6：小心 陷阱 ➜ 🔍 找碴 大師（跟 四年級 g4l34/teach 同 一套 lesson/_gx.js gxspot）。
   錯 的 英文 不 唸；點 到 錯 的 字 ＝ 紅底＋為什麼；全部 找到 ＝ 對 的 句子 金色＋唸。原本 的 5 張 陷阱 都 在 裡面（第 1～5 關），「寫完 檢查」卡 留著 */
var SPOT3 = [
  { w: ['Yes,', 'I’m.'], err: [[1, '回答 Yes 的 最後 不 可以 縮寫：Yes, I am.']], ok: ['Yes,', 'I', 'am.'], g: [1, 2], zh: '是的，我 是。' },
  { w: ['You', 'are', 'tired?'], err: [[1, '問句：Are 放 最 前面（Are you…?）']], ok: ['Are', 'you', 'tired?'], g: [0], zh: '你 很 疲累 嗎？' },
  { w: ['Are', 'you', 'tired.'], err: [[2, '問句 最後 是 ?']], ok: ['Are', 'you', 'tired?'], g: [2], zh: '你 很 疲累 嗎？' },
  { w: ['I', 'short.'], err: [[0, 'I 後面 少 了 ’m（是）：I’m']], ok: ['I’m', 'short.'], g: [0], zh: '我 很 矮。' },
  { w: ['i’m', 'sad.'], err: [[0, 'I（我）永遠 大寫']], ok: ['I’m', 'sad.'], g: [0], zh: '我 很 難過。' },
  { w: ['Im', 'happy.'], err: [[0, 'Im 少 了 ’：要 寫 I’m']], ok: ['I’m', 'happy.'], g: [0], zh: '我 很 快樂。' },
  { w: ['He', 'are', 'tall.'], err: [[1, 'He 要 配 is（He’s）']], ok: ['He’s', 'tall.'], g: [0], zh: '他 很 高。' },
  { w: ['I’m', 'Tall.'], err: [[1, 'tall 不是 名字，不 大寫']], ok: ['I’m', 'tall.'], g: [1], zh: '我 很 高。' },
  { w: ['she’s', 'thin'], err: [[0, '句子 第一個 字母 大寫'], [1, '句子 最後 要 有 句點 .']], ok: ['She’s', 'thin.'], g: [0, 1], zh: '她 很 瘦。' },
  { w: ['Are', 'you', 'tired?', 'No,', 'I', 'not.'], err: [[4, 'I 後面 少 了 ’m：No, I’m not.']], ok: ['Are', 'you', 'tired?', 'No,', 'I’m', 'not.'], g: [4], zh: '你 很 疲累 嗎？不，我 不 是。' },
  { w: ['Are', 'you', 'sad?', 'Yes,', 'I', 'are.'], err: [[5, 'I 要 配 am：Yes, I am.']], ok: ['Are', 'you', 'sad?', 'Yes,', 'I', 'am.'], g: [5], zh: '你 很 難過 嗎？是的，我 是。' },
  { w: ['Ken', 'is', 'strong'], err: [[2, '句子 最後 要 有 句點 .']], ok: ['Ken', 'is', 'strong.'], g: [2], zh: 'Ken 很 強壯。' }
];
SPOT3.forEach(function (r, n) { r.err.forEach(function (e) { if (e[0] >= r.w.length) throw new Error('三年級 找碴 第 ' + (n + 1) + ' 關 錯 的 位置 不 對'); }); if (r.ok.join(' ') === r.w.join(' ')) throw new Error('三年級 找碴 第 ' + (n + 1) + ' 關 沒有 錯'); });
var SAY3 = SPOT3.map(function (r) { return r.ok.join(' ').replace(/’/g, "'"); });
var TAB7 = [{ type: 'show', fn: 'gxspot', kind: '🔍 找碴 大師', rounds: SPOT3, lines: [] },
  { type: 'focus', eqRow: 1, left: 1, kind: '✅ 寫完 檢查', title: '✅ 寫完 檢查<i class="tp"></i>',
    rows: [['Yes, I am.', '是的，我 是。', '✅'], ['Are you tired?', '你 很 疲累 嗎？', '✅'], ['I’m short.', '我 很 矮。', '✅'], ['I’m sad.', '我 很 難過。', '✅']],
    note: '’m ’s ’re 不 可以 少、問句 Are 在 最 前面 最後 ?、I 永遠 大寫、Yes 的 回答 不 縮寫' }
];

/* ════════ 分頁（跟 Unit 1 一樣：上面 一排 按鈕；第三課、第四課 分〔基礎｜進階〕）════════ */
var TABS1 = [
  { n: '1', lb: '主詞', cards: TAB1 },
  { n: '2', lb: '主詞＋是', cards: TAB2 },
  { n: '3', lb: '縮寫等式', cards: TAB3 },
  { n: '4', lb: '第三課', sub: [{ lb: '基礎', cards: TAB4B }, { lb: '進階', cards: TAB4A }] },
  { n: '5', lb: '第四課', sub: [{ lb: '基礎', cards: TAB5B }, { lb: '進階', cards: TAB5A }] },
  { n: '6', lb: 'Daily Talk', cards: TAB6.concat([TAB7[1]]) }   /* 2026-12-07 第七十七次 老師 甲：「小心 陷阱」分頁（找碴 大師）刪除；「寫完 檢查」搬 到 這 一個 分頁 最後面 */,
  { n: '7', lb: '🎄 聖誕節', cards: require('./_xm148.js').TAB }   /* 2026-12-24 第一百四十八次 老師 第 12 點：第四課 之後 加 Merry Christmas */
];

/* 頁面 放 在 g3l34/teach/：字型、頭像、首頁 的 路徑 換 一下；引擎 的 兩個 小 地方（只 這一頁）：
   ① 主詞 表 每 一行 的 底色（focus 卡 第 5 格）② 表 的〔🔊 唸 1 次〕一行 一行 唸（每 一行 播 老師 的 錄音，不是 一整串 電腦 語音）③ 唸到 的 那 一行 放大 1.14 倍，排版 先 留 空間 */
var G3D = '../../G3%20-%20L1%20+%20L2/';
var REP = [
  ['url(../words/fonts/', 'url(../../words/fonts/', 2],
  ['<a href="index.html">🏠 首頁</a>', '<a href="../../index.html">🏠 總首頁</a>', 1],
  ["'<span class=\"fa en fh\" data-r=\"'", "'<span class=\"fa en fh'+(r[4]?' '+r[4]:'')+'\" data-r=\"'", 1],
  ["  if(c.type==='focus'){sayEls(A(c.eqRow?'.fgrid .fa':'.frow .fa'),opt);return}",
   "  if(c.type==='focus'&&c.eqRow){var rs=A('.fgrid .fa'),k=0,myI=i;var nx=function(){if(i!==myI)return;if(k>=rs.length){if(opt.done)opt.done();return}" +
   "var r=rs[k++];sayOne(r,r.getAttribute('data-say'),{keep:k>1?1:opt.keep,done:function(){morT.push(setTimeout(nx,380))}})};nx();return}\n" +
   "  if(c.type==='focus'){sayEls(A(c.eqRow?'.fgrid .fa':'.frow .fa'),opt);return}", 1],
  /* ③ 2026-12-03 直立 iPad：表、陷阱 卡 的 每 一格 一開始 是 縮小 0.7 倍 藏著（.fh），唸到 的 那 一行 又 會 放大 1.14 倍（.fa.spk，出現 時 還 會 彈 一下）➜ 排版 時 用「真正 的 大小」量，而且 英文 那 一格 先 留 1.18 倍 的 空間，才 不會 壓到 翻頁 箭頭 */
  ["  $$('.ordgrid>*,.fgrid>*,.eqrow .line,.eqmark,.crow .line,.moreq.rows>*,.mqrow>*',inn).forEach(function(x){var r=x.getBoundingClientRect();if(!r.width)return;\n    if(r.left<mn)mn=r.left;if(r.right>mx)mx=r.right});",
   "  $$('.ordgrid>*,.fgrid>*,.eqrow .line,.eqmark,.crow .line,.moreq.rows>*,.mqrow>*',inn).forEach(function(x){var r=x.getBoundingClientRect();if(!r.width)return;\n    var L=r.left,R=r.right;if(x.parentNode&&x.parentNode.classList&&x.parentNode.classList.contains('fgrid')){var c=(L+R)/2,hw=x.offsetWidth*(x.classList.contains('fa')?1.18:1)/2;L=c-hw;R=c+hw}\n    if(L<mn)mn=L;if(R>mx)mx=R});", 1]
];
var TP = '<script>/* 老師 2026-12-03 第 2-(4)-6 點：句點、問號 緊 靠 最後 一個 字母。上面 那個 字 的 中文 比 英文 寬（例：OK ＝ 還好的）時，把 英文 旁邊 空 的 那 一段 收 回來；下面 的「。」「？」跟著 中文 走，不 疊 在 一起 */\n(function(){var PU=/^[.?,!]$/;function tp(){var cd=document.getElementById(\'card\');if(!cd)return;[].forEach.call(cd.querySelectorAll(\'.tk.tight\'),function(t){if(!PU.test(t.getAttribute(\'data-w\')||\'\'))return;t.style.marginLeft=\'\';var z=t.querySelector(\'.zh\');if(z)z.style.transform=\'\';var pv=t.previousElementSibling;if(!pv||!pv.classList||!pv.classList.contains(\'tk\'))return;if(pv.classList.contains(\'glw\'))return;var en=pv.querySelector(\'.en\');if(!en||!en.offsetWidth)return;var cs=getComputedStyle(pv),s=(pv.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight)-en.offsetWidth)/2;if(s<=.5)return;var base=parseFloat(getComputedStyle(t).marginLeft)||0;t.style.marginLeft=(base-s).toFixed(1)+\'px\';var pz=pv.querySelector(\'.zh\'),zs=pz&&pz.offsetWidth?Math.max(0,(pz.offsetWidth-en.offsetWidth)/2):0;if(z&&zs>.5)z.style.transform=\'translateX(\'+zs.toFixed(1)+\'px)\'})}var q=0;function later(){if(q)return;q=requestAnimationFrame(function(){q=0;tp()})}var cd=document.getElementById(\'card\');if(cd&&window.MutationObserver)new MutationObserver(later).observe(cd,{childList:true,subtree:true,attributes:true,attributeFilter:[\'class\']});addEventListener(\'resize\',later);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(later);later()})();</script>';
/* 第七十次 第 2 點：右上角〔無〕〔雙語注音〕〔KK〕〔IPA〕（lesson/_cardzy.js；每 一張 卡 的 每 一個 英文 字）*/
var ALLW = [];
(function walk(o) { if (!o || typeof o !== 'object') return; if (Array.isArray(o)) { o.forEach(walk); return; }
  if (typeof o.en === 'string' && !o.blank) ALLW.push(o.en);
  /* 第七十二次 C1：主詞 表（focus）每 一行 的 英文 字 也 要 有 雙語 注音／KK／IPA */
  if (o.type === 'focus' && o.rows) o.rows.forEach(function (r) { String(r[0]).split(/\s+/).forEach(function (w) { w = w.replace(/[.,?!]/g, '').replace(/’/g, "'"); if (/^[A-Za-z']+$/.test(w)) w.split(/(?=')/).forEach(function (x) { ALLW.push(x); }); }); });
  for (var k in o) if (k !== 'scene') walk(o[k]); })([].concat(TAB1, TAB2, TAB3, TAB4B, TAB4A, TAB5B, TAB5A, TAB6, TAB7, require('./_xm148.js').TAB, require('./_xm148.js').W.map(function (w) { return w[1]; }), require('./_xm148.js').SC.map(function (x) { return x.tk; })));
var CZ = require('../../lesson/_cardzy.js')(ALLW);
/* 第七十一次：四年級 g4l34/teach 也 用 同 一份（mkFix）➜ REP 先 不 放 </body>，各 頁 自己 放 自己 的〔無〕〔雙語注音〕… */
/* 替換字：整句 中文 是「我 很 矮。」（不是「矮的」）➜ 換 不到 就 換「矮」➜「高」（把 字尾 的「的」拿掉 再 換）*/
REP.push(["    if(c[k]){c[k]=rep(c[k],oldZh,z)}", "    if(c[k]){var o0=c[k];c[k]=rep(c[k],oldZh,z);if(c[k]===o0&&/的$/.test(oldZh))c[k]=rep(c[k],oldZh.replace(/的$/,''),String(z).replace(/的$/,''))}", 1]);
/* 第七十二次 1(9)：〔📑 目次〕搬到 畫面 左上角（分頁 那 一排 的 左邊；金框，最 明顯；不 在 字卡 裡，不 搶 學習 重點，按鈕列 也 不 多 一排）*/
/* 第七十六次（量測 抓到 的 明顯 錯誤）：直立 iPad〔📑 目次〕蓋住 分頁「1 主詞」的 1 ➜ 分頁 那 一排 左右 各 留 目次 的 寬度（置中 不 變；真的 蓋到 才 留，橫 的 螢幕 照舊 一排）*/
var TOCMV = '<script>(function(){var t=document.getElementById("tocBtn");if(t){document.body.appendChild(t);t.classList.add("tocbig");var tb=document.getElementById("tabs");function f(){if(!tb)return;tb.style.paddingLeft=tb.style.paddingRight="";var r=t.getBoundingClientRect(),hit=[].some.call(tb.querySelectorAll("button"),function(b){var q=b.getBoundingClientRect();return q.left<r.right+4&&q.top<r.bottom&&q.bottom>r.top});if(!hit)return;var w=Math.ceil(r.right)+6;tb.style.paddingLeft=tb.style.paddingRight=w+"px";tb.style.boxSizing="border-box"}f();addEventListener("resize",f)}})()</script>';
var T175 = require('../../lesson/_tch175.js');   /* 2026-12-28 老師訊息 126-1：老師的電腦（1080×466）字放大、按鈕一排（三、四年級共用）*/
var T75 = require('../../lesson/_t75.js');   /* 第七十五次 ⑪⑫⑬（三、四年級 共用）*/
var mkFix = function (czHTML) { var RP = REP.concat([['</body>', TP + czHTML + TOCMV + T75.HTML + T175.HTML + '</body>', 1]]); return function (h) {
  RP.forEach(function (r) { var n = h.split(r[0]).length - 1; if (n !== r[2]) throw new Error('老師 上課 版：引擎 變了，找不到（' + n + ' 個）' + r[0].slice(0, 60)); h = h.split(r[0]).join(r[1]); });
  return h.split('src="avatars/').join('src="' + G3D + 'avatars/').split('src=\\"avatars/').join('src=\\"' + G3D + 'avatars/');
}; };
/* 第七十五次 第 21、22 點：主詞 表、主詞＋是 表（7 行）＝ 左半 I he she it、右半 you we they；主詞＋是 的 am／is／are 上下 對齊 */
var H2CSS = '@media (min-aspect-ratio:1/1){.fgrid:has(>:nth-child(28)):not(:has(>:nth-child(29))){grid-template-columns:repeat(4,auto) clamp(24px,3.4vw,70px) repeat(4,auto)}.fgrid:has(>:nth-child(28)):not(:has(>:nth-child(29)))>.gi{display:none}';
for (var hk = 0; hk < 28; hk++) { var hr = Math.floor(hk / 4), hc = hk % 4; H2CSS += '.fgrid:has(>:nth-child(28)):not(:has(>:nth-child(29)))>:nth-child(' + (hk + 1) + '){grid-row:' + (hr < 4 ? hr + 1 : hr - 3) + ';grid-column:' + (hr < 4 ? hc + 1 : hc + 6) + '}'; }
H2CSS += '}';   /* 橫 的 螢幕 才 分 兩半（直立 iPad 照 原本 一 欄）；兩半 時 收起 小 圖示（字 才 不 會 被 縮 小、不 壓到 翻頁 箭頭）*/
H2CSS += '.fgrid:has(>:nth-child(28)):not(:has(>:nth-child(29))){width:max-content;max-width:none}#card:has(.fgrid>:nth-child(28)) .note{font-size:clamp(22px,3.2vh,32px)!important;color:#fff;font-weight:800}';
/* 第七十五次：左右 兩半 的 主詞 表 很 寬 ➜ 卡片 左右 留 出 翻頁 箭頭 的 位置（1024 橫 放 量到 壓到 箭頭）*/
H2CSS += '@media (min-aspect-ratio:1/1) and (max-width:1300px){#card:has(.fgrid>:nth-child(28)):not(:has(.fgrid>:nth-child(29))){padding-left:11vw!important;padding-right:11vw!important}}';
H2CSS += '.fgrid .fa .h2b .sil{color:rgba(0,0,0,.45)!important}';
H2CSS += '.fgrid .fa .h2s{display:inline-block;min-width:2.35em}.fgrid .fa .h2b{display:inline-block}';
var H2JS = '<script>(function(){function go(){var g=document.querySelector("#card .fgrid");if(!g||g.children.length!==28||(window.ZYMD&&ZYMD()!=="0"))return;[].forEach.call(g.querySelectorAll(".fa"),function(f){if(f.querySelector(".h2s"))return;var m=/^(\\S+) (am|is|are)$/.exec(f.textContent.trim());if(!m)return;f.innerHTML="<span class=\\"h2s\\">"+m[1]+"</span><span class=\\"h2b\\">"+(m[2]==="are"?"ar<span class=\\"sil\\">e</span>":m[2])+"</span>"})}var c=document.getElementById("card");if(c&&window.MutationObserver)new MutationObserver(function(){requestAnimationFrame(go)}).observe(c,{childList:true,subtree:true});go()})()</script>';
/* 第七十五次 第 23、24、26、27 點（三年級 老師 版 自己 的）：
   23 底色 上 的 灰色 不發音 字母（You 的 o、are 的 e）太 淡 ➜ 深 一點；24 第三課 4 句：I’m／You’re 左半、He’s／She’s 右半；
   26 每 一句 下面 加 整句 中文（詞 和 詞 空 一格）；27 第四課：tired 的 i、No 的 o 黃底（唸 字母 本來 的 名字）*/
H2CSS += '#card .tk.wy .en .sil,#card .tk.wg .en .sil,#card .tk.wp .en .sil{color:rgba(0,0,0,.5)!important}' +
  '@media (min-aspect-ratio:1/1){#card .cg.l3two{grid-template-columns:auto auto;grid-auto-flow:column;grid-template-rows:repeat(2,auto);column-gap:clamp(30px,5vw,90px)}#card .cg.l3two .tk .ic{display:none}}' +
  '#card .l3fz{font-size:clamp(22px,3.6vh,36px);color:#FFE9A8;font-weight:800;margin-top:.15em;text-align:left;white-space:nowrap}' +
  '#card .nmy{display:inline-block;line-height:1;color:#D00000;background:#FFE14A;border-radius:.12em;padding:0 .02em}';
var L3FZ = ['我 很 矮。', '你 很 高。', '他 很 強壯。', '她 很 瘦。'];
var H3JS = '<script>(function(){var FZ=' + JSON.stringify(L3FZ) + ';function go(){var cd=document.getElementById("card");if(!cd)return;var h=cd.querySelector(".cmp h2"),cg=cd.querySelector(".cmp .cg");' +
  'if(h&&cg&&/第三課：誰/.test(h.textContent)&&!cg.classList.contains("l3two")){cg.classList.add("l3two");[].forEach.call(cg.querySelectorAll(".crow"),function(r,k){if(FZ[k])r.insertAdjacentHTML("beforeend","<div class=\\"l3fz\\">"+FZ[k]+"</div>")});if(window.fit)try{fit()}catch(e){}}' +
  'if(window.ZYMD&&ZYMD()!=="0")return;[].forEach.call(cd.querySelectorAll(".tk[data-w=\\"tired\\"] .en,.tk[data-w=\\"No\\"] .en"),function(e){if(e.querySelector(".nmy"))return;var j=1,tw=document.createTreeWalker(e,NodeFilter.SHOW_TEXT),nd,pos=0;while(nd=tw.nextNode()){var L=nd.nodeValue.length;if(j<pos+L){var r=document.createRange();r.setStart(nd,j-pos);r.setEnd(nd,j-pos+1);var sp=document.createElement("span");sp.className="nmy";r.surroundContents(sp);break}pos+=L}})}' +
  'var c=document.getElementById("card");if(c&&window.MutationObserver)new MutationObserver(function(){requestAnimationFrame(go)}).observe(c,{childList:true,subtree:true});go()})()</script>';
var GX = require('../../lesson/_gx.js');
/* 第七十六次（老師 回答 第七十五次 第 2 題 A）：〔⬅ 回到 上一頁〕＝ 回到 上一張 字卡（跟 左邊 ◀ 一樣，可以 跨 分頁）；放 在〔⬅ 第三、四課 大廳〕左邊。只 三年級 這一頁 */
var BACKJS = '<script>(function(){var b=document.getElementById("pgBack"),p=document.getElementById("prev");if(!b||!p)return;b.onclick=function(){if(!p.disabled)p.click()};function s(){b.disabled=p.disabled}s();if(window.MutationObserver)new MutationObserver(s).observe(p,{attributes:true})})()</script>';
var WP = require('../../lesson/_wpop.js');   /* 第七十七次 老師：秒懂 頁 也 放 三年級 老師 版 */
var XM = require('./_xm148.js');   /* 第一百四十八次 老師 第 12 點：🎄 Merry Christmas（第四課 之後、最後 一個 分頁）*/
var B146 = require('./_be146.js');   /* 第一百四十六次 第 4～7 點 */
var FIX3 = mkFix(CZ.HTML + H2JS + H3JS + GX.html({}) + B146.HTML + BACKJS + WP.html('../../phonics/au/') + XM.HTML);
var FIX = function (h) { XM.REP.forEach(function (q) { if (h.split(q[0]).length - 1 !== q[2]) throw new Error('老師 上課 版：聖誕 圖 接 不 上'); h = h.split(q[0]).join(q[1]); }); h = FIX3(h); var a = '<a href="../index.html">⬅ 第三、四課 大廳</a>'; if (h.split(a).length !== 2) throw new Error('老師 上課 版：找不到 大廳 按鈕'); return h.replace(a, '<button id="pgBack">⬅ 回到 上一頁</button>\n ' + a); };
var PAGES = [{ file: 'index.html', unit: '第三、四課', tqUnit: 34, title: '三年級 第三、四課｜老師 上課 版', other: '../index.html', otherName: '⬅ 第三、四課 大廳', tabs: TABS1, noRv: 1, fix: FIX }];

/* 這一頁 自己 的 版面：Word 主詞 顏色、第三、四課 的 圖、陷阱 卡 劃掉 的 錯 句 */
var CSS = G3.CSS + ART.CSS +
  '.tk.wy .en,.fgrid .fa.wy{background:#FFD84A;color:#2B1D00;border-radius:10px;padding:0 .18em}' +
  '.tk.wg .en,.fgrid .fa.wg{background:#CDF3A6;color:#173300;border-radius:10px;padding:0 .18em}' +
  '.tk.wg.whe .en,.fgrid .fa.wg.whe{color:#0036B0}.tk.wg.wshe .en,.fgrid .fa.wg.wshe{color:#8E006C}' +
  '.tk.wp .en,.fgrid .fa.wp{background:#FFCCFF;color:#5A0A44;border-radius:10px;padding:0 .18em}' +
  '.tk.wy .en .sil,.tk.wg .en .sil,.tk.wp .en .sil,.fgrid .fa.wy .sil,.fgrid .fa.wg .sil,.fgrid .fa.wp .sil{color:rgba(0,0,0,.34)}' +
  '.fgrid .fa.wy,.fgrid .fa.wg,.fgrid .fa.wp{margin:.06em 0}' +
  '.focus h2 s.wrong{color:#FF6B6B;text-decoration-thickness:.09em}' +
  /* 第七十二次 1(11)：小心 陷阱 ＝ 三 行（❌ 錯 ➜ ✅ 對 ➜ 💡 為什麼），一行 一件 事 */
  '.focus h2 .tpq{display:block;font-size:.72em;color:#BFD8F2;font-weight:700;margin-bottom:.3em}' +
  '.focus h2 .tpb{display:inline-flex;align-items:center;gap:.4em;padding:.12em .5em .12em .2em;border-radius:.4em;background:rgba(255,80,80,.12);border:2px solid rgba(255,107,107,.55)}' +
  '.focus h2 .tpl{font-size:.68em;color:#fff;background:#D93030;border-radius:.35em;padding:.06em .4em;white-space:nowrap}' +
  '.focus h2 .tpw{color:#FFB3B3;white-space:nowrap}' +
  '.focus h2 .tpx{color:#fff;background:#E0242B;border-radius:.2em;padding:0 .12em;margin:0 .05em;box-shadow:0 0 .3em rgba(255,60,60,.6)}' +
  '.focus:has(.tpb) .fgrid{margin-top:clamp(10px,2.2vh,26px)}' +
  '.focus:has(.tpb) .note{font-size:clamp(22px,3.6vh,36px);color:#FFE27A;font-weight:700;margin-top:clamp(12px,2.4vh,28px)}' +
  /* 老師 第 2-(4)-6 點：句點、問號、逗號 靠近 最後 一個 字母（下面 的「。」「？」不 撐 寬 那一格，置中 在 標點 正下方）*/
  '.tk.tight[data-w="."] .zh,.tk.tight[data-w="?"] .zh,.tk.tight[data-w=","] .zh,.tk.tight[data-w="."] .ic,.tk.tight[data-w="?"] .ic,.tk.tight[data-w=","] .ic' +
  '{width:0;display:flex;justify-content:center;overflow:visible;white-space:nowrap}' +
  '.tk:has(+.tk.tight[data-w="."]),.tk:has(+.tk.tight[data-w="?"]),.tk:has(+.tk.tight[data-w=","]),.tk:has(+.tk.tight[data-w="!"]){padding-right:0}' +
  '.tk.tight[data-w="."],.tk.tight[data-w="?"],.tk.tight[data-w=","],.tk.tight[data-w="!"]{padding-left:0}' +
  /* 2026-12-03 直立 iPad：表格 裡 的「我／你」圖示（頭上 💬）不 凸出 格子，才 不會 壓到 翻頁 箭頭 */
  '.fgrid .gi .pi{margin:0 .06em 0 .34em}' +
  /* 2026-12-03 直立 iPad：小心 陷阱 的 一行 太 長（字 被 縮 到 一半）➜ 中文 放 到 英文 正下方（兩行）*/
  '@media (max-aspect-ratio:1/1){.focus:has(h2 .tp) .fgrid{grid-template-columns:auto auto;row-gap:clamp(2px,.5vh,6px)}.focus:has(h2 .tp) .fgrid .fb{margin-bottom:clamp(8px,1.8vh,20px)}}' +
  'svg.adj{background:#FFF3E3;box-shadow:0 0 0 2px rgba(255,255,255,.18)}' +
  /* 第七十次：替換字 按鈕 上 的 小 圖 不 蓋到 字 */
  '.sub svg.scv{margin:0 .3em 0 0!important}' +
  /* 第七十二次 1(8)：字卡 下面 按鈕 的 字 放大（看得 清楚）*/
  '#bar.cbar .r2 button,#bar.cbar .r2 a,#bar.cbar .r2 .grp button{font-size:clamp(14.5px,2.05vh,18px);padding:clamp(6px,.95vh,9px) clamp(6px,.8vw,11px)}' +
  '#bar.cbar .r1 button{font-size:clamp(16px,2.3vh,19px)}' +
  /* 1(9)：〔📑 目次〕畫面 左上角、金框 */
  '#tocBtn.tocbig{position:fixed;z-index:37;top:calc(var(--safeT,0px) + 6px);left:calc(var(--edge,16px) + var(--safeL,0px));font-size:clamp(18px,2.7vh,23px);font-weight:700;color:#FFE27A;background:#2A2208;border:2px solid #FFD24A;border-radius:14px;padding:clamp(8px,1.2vh,12px) clamp(12px,1.6vw,20px)}' +
  /* 1(2)：比較 卡 的 中文 放大 */
  '.cmp .tk .zh{font-size:clamp(23px,4.4vh,42px)}' +
  /* 1(2) 量測：四 行 的 比較 卡 整張 被 縮 到 一半 以下 ➜ 四 行 的 英文 小 一點，整張 就 不用 縮 那麼 多（中文 實際 看起來 反而 更 大）*/
  '.cmp .cg:has(>.crow:nth-child(4)) .tk .en{font-size:clamp(30px,6.8vh,58px)}' +
  /* 1(7)：比較 卡 唸到 的 每 一個 字 都 稍微 放大、稍微 發光（老師 上課 版）*/
  'body .cmp .tk.spk:not(.kw) .en{transform:scale(1.12);filter:brightness(1.35)}body .cmp .tk.spk:not(.kw) .zh{color:#fff}' +
  /* 1(5)：一個 字 一張 的 單字 卡，注音 方塊 不 用 那麼 大 */
  '#card.one .zqz{font-size:.3em}';
CSS += T75.CSS + '#card.no-en .tk.tight .zh{width:auto!important;display:block!important}';
var baseCSS = CSS; CSS = baseCSS + CZ.CSS + H2CSS + GX.CSS + '#pgBack:disabled{opacity:.35}' + WP.CSS + B146.CSS + XM.CSS;

/* 量測、語音 收集 用：全部 的 卡 */
var ALL = [].concat(TAB1, TAB2, TAB3, TAB4B, TAB4A, TAB5B, TAB5A, TAB6, TAB7, XM.TAB);

module.exports = { SIL: SIL, CONTR: CONTR, ICON: ICON, SUB: SUBX, TABS34: TABS1, U1: [], U2: [], RV1: [], RV2: [], TABS1: TABS1, PAGES: PAGES, CSS: CSS, TRX: require('./_tq_data.js').TRX, GLX: Object.assign({}, XM.GLX, { we: '我們', they: '他們', good: '好的', job: '工作', try: '試', again: '再一次' }), ALL: ALL, SAY3: SAY3, mkFix: mkFix, baseCSS: baseCSS };
