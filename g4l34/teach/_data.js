/* g4l34/teach/_data.js — 四年級 第三、四課「📑 老師 上課 版」字卡（2026-12-03 第七十一次 F，**預覽**：老師 說「同意」才 上架）
 *
 * 老師：100% 照 三年級 g3l34 的 標準（g3l34/teach/_data.js：G3 Unit 1 的 字卡 格式＋全部 按鈕、縮寫 等式 照 compare.html、
 *       右上角〔無〕〔雙語注音〕〔KK〕〔IPA〕、每 個 分頁 最後〔📝 複習題 5 題〕、替換字）。g4l3 改成 compare.html 格式 ＝ 這 一頁（第三課＋第四課 一起）。
 *   改 內容 只 改 這 一個 檔 ➜ TTS_MODELS=<模型> node g4l34/teach/_build.js（沒有 新 句子 就 不用 模型）
 * 規則（照 三年級）：主詞 Word 顏色（I 金黃、he she 綠〔he 字 藍、she 字 紫紅〕、you 粉紅）；直述句 縮寫 等式 兩行、a／i 和 ’ 紅色、＝ 在 下一行 左邊；
 *   老師 錄 的 I’m You’re He’s She’s I am …（g3l34/audio/t/）一律 播 老師 的。
 * 逐字 中文（老師 g4l3、期末 解碼 秘笈）：Where ＝ 在哪裡、in ＝ 在、the ＝ 這間、have ＝ 養、a ＝ 一隻、問句 最 前面 的 Do ＝ 嗎、don’t ＝ 沒有。
 */
var G3 = require('../../G3 - L1 + L2/_data.js');
var ART = require('../_art.js');
var ICON = G3.ICON;

/* 不發音 的 字母 ＝ 淡灰 */
var SIL = Object.assign({}, G3.SIL, { re: [1], where: [1, 4], have: [3] });
var CONTR = ['s', 'm', 're'];

function t(en, zh, ic, o) { var x = { en: en, zh: zh, ic: ic }; if (o) for (var k in o) x[k] = o[k]; return x; }
var kw = function (x) { x.kw = 1; return x; };
var BL = function () { return t('______', '______', '', { blank: 1 }); };
var DOT = function () { return t('.', '。', '', { tight: 1 }); };
var Q = function () { return t('?', '？', '', { tight: 1 }); };
var CM = function () { return t(',', '，', '', { tight: 1 }); };

/* 圖：g4l34/_art.js（網站 自己 畫 的 房間、寵物）*/
var PIC = function (k) {
  if (!ART.SCENE[k]) throw new Error('沒有 這張 圖：' + k);
  return '<svg class="scv adj" viewBox="0 0 200 130" aria-hidden="true" style="width:2.3em;height:1.5em;vertical-align:middle;margin:0 -.35em;border-radius:.16em">' + ART.SCENE[k] + '</svg>';
};

/* ── 主詞（三年級 Word 主詞 表 的 顏色）── */
var HL = { I: 'wy', he: 'wg whe', she: 'wg wshe', you: 'wp', am: 'wy', is: 'wg', are: 'wp' };
var SIC = { I: ICON.i, he: '👦', she: '👧', you: ICON.you };
var SZ1 = { I: '我', he: '他', she: '她', you: '你' };
var S = function (k, en, o) { return t(en || k, SZ1[k], SIC[k], Object.assign({ hl: HL[k] }, o || {}, { zh: SZ1[k] })); };
var IS = function (o) { return t('is', '是', ICON.is, o); };
var AM = function (o) { return t('am', '是', ICON.is, o); };
var ARE = function (o) { return t('are', '是', ICON.is, o); };
var S_ = function () { return t("'s", '是', ICON.is, { tight: 1 }); };
var M_ = function () { return t("'m", '是', ICON.is, { tight: 1 }); };
var RE_ = function () { return t("'re", '是', ICON.is, { tight: 1 }); };
var ONE = function (tk, kind) { return { type: 'sent', one: 1, tk: tk, kind: kind }; };
var WHERE = function (o) { return t('Where', '在哪裡', '🔎', o); };
var IN = function () { return t('in', '在', '📍'); };
var THE = function () { return t('the', '這間', '👉'); };
var NM = function (en, ic, hl) { return t(en, en, ic, { hl: hl }); };
var KEN = function () { return NM('Ken', ICON.ken, HL.he); };
var WENDY = function () { return NM('Wendy', ICON.wendy, HL.she); };
var YOUR = function () { return t('your', '你的', ICON.your); };
var MOM = function () { return t('mom', '媽媽', '👩', { hl: HL.she }); };
var DAD = function () { return t('dad', '爸爸', '👨', { hl: HL.he }); };

/* ── 房間（課本 第三課 Words）＋ 替換字（卡片 最 下面 點 一個 房間，整句 英文、中文、發音 一起 換）── */
var RM = { bath: ['bathroom', '浴室'], bed: ['bedroom', '臥室'], kit: ['kitchen', '廚房'], din: ['dining room', '飯廳'], liv: ['living room', '客廳'] };
var RK = ['bath', 'bed', 'kit', 'din', 'liv'];
var ROOM = function (k) { return t(RM[k][0], RM[k][1], PIC('r_' + k)); };
var ROOMS = function (k) { var x = ROOM(k); x.slot = 'room'; return x; };
/* ── 寵物（課本 第四課 Words）── fish 的 a ＝ 一條（不是 一隻）➜ 替換字 只 放 一隻 的 五種 */
var PZ = { dog: '狗', cat: '貓', bird: '鳥', rabbit: '兔子', turtle: '烏龜', fish: '魚' };
var PE = { dog: '🐶', cat: '🐱', bird: '🐦', rabbit: '🐰', turtle: '🐢', fish: '🐟' };
var PET = function (p) { return t(p, PZ[p], PIC('pt_' + p)); };
var PETS = function (p) { var x = PET(p); x.slot = 'pet'; return x; };
var SUBX = {
  room: { basic: RK.map(function (k) { return [RM[k][0], RM[k][1], PIC('r_' + k)]; }), adv: [] },
  pet: { basic: ['dog', 'cat', 'bird', 'rabbit', 'turtle'].map(function (p) { return [p, PZ[p], PIC('pt_' + p)]; }), adv: [] }
};

function sc(o) { return o; }
var SLOW = function (a, b, use) { return sc({ at: '⚡ 說快一點', bg: '💨', l: '🐢', ln: '慢慢說', b: a, r: '🐇', rn: '說快一點', b2: b, use: use }); };

/* ════════ 分頁 1 縮寫 等式（老師 g4l3 順序：Where’s ➜ I’m ➜ You’re ➜ He’s ➜ She’s；第四課 don’t）════════ */
var mor = function (S0, be, ri, tail, end, use) {
  var a = [S0(), be({ ri: ri }), BL(), end()], b = [S0(), tail(), BL(), end()];
  return { type: 'morph', rows: 1, a: a, b: b, scene: SLOW(a[0].en + ' ' + a[1].en, a[0].en + '’' + tail().en.slice(1), use) };
};
var DONT = function () { return t("don't", '沒有', '🚫'); };
var DO = function (o) { return t('do', '有', '✅', o); };
var NOT = function (o) { return t('not', '不', '🚫', o); };
var CON = [
  mor(function () { return WHERE(); }, IS, 'i', S_, Q, 'is 的 i 不見了 ➜ 換成 ’'),
  mor(function () { return S('I'); }, AM, 'a', M_, DOT, 'am 的 a 不見了 ➜ 換成 ’'),
  mor(function () { return S('you', 'You'); }, ARE, 'a', RE_, DOT, 'are 的 a 不見了 ➜ 換成 ’'),
  mor(function () { return S('he', 'He'); }, IS, 'i', S_, DOT, 'is 的 i 不見了 ➜ 換成 ’'),
  mor(function () { return S('she', 'She'); }, IS, 'i', S_, DOT, 'is 的 i 不見了 ➜ 換成 ’')
];
/* do not ＝ don’t：not 的 o 不見了 ➜ ’（don’t 是 一個 字）*/
var DONTM = { type: 'morph', rows: 1, a: [S('I'), DO(), NOT({ ri: 'o' }), BL(), DOT()], b: [S('I'), DONT(), BL(), DOT()], say: "I don't",
  scene: SLOW('I do not', 'I don’t', 'not 的 o 不見了 ➜ 換成 ’；don’t ＝ 沒有') };
var CMPC = [{ type: 'cmp', title: 'I’m ／ You’re ／ He’s ／ She’s',
  rows: [[kw(S('I')), kw(M_()), BL(), DOT()], [kw(S('you', 'You')), kw(RE_()), BL(), DOT()], [kw(S('he', 'He')), kw(S_()), BL(), DOT()], [kw(S('she', 'She')), kw(S_()), BL(), DOT()]] }];
var TAB1 = CON.concat(CMPC, [DONTM]);

/* ════════ 分頁 2 第三課 直述句：誰 ＋ 是 ＋ 在 這間 ＋ 房間 ════════ */
var L3 = [
  { k: 'I', en: 'I', be: AM, ri: 'a', tail: M_, rm: 'bed', zh: '我 在 臥室。' },
  { k: 'you', en: 'You', be: ARE, ri: 'a', tail: RE_, rm: 'kit', zh: '你 在 廚房。' },
  { k: 'he', en: 'He', be: IS, ri: 'i', tail: S_, rm: 'liv', zh: '他 在 客廳。' },
  { k: 'she', en: 'She', be: IS, ri: 'i', tail: S_, rm: 'bath', zh: '她 在 浴室。' }
];
var l3full = function (x) { return { type: 'sent', zh: x.zh, slot: 'room', tk: [S(x.k, x.en), x.be(), IN(), THE(), ROOMS(x.rm), DOT()] }; };
var l3con = function (x) { return { type: 'sent', zh: x.zh, slot: 'room', tk: [S(x.k, x.en), x.tail(), IN(), THE(), ROOMS(x.rm), DOT()] }; };
var l3mor = function (x) {
  var a = [S(x.k, x.en), x.be({ ri: x.ri }), IN(), THE(), ROOM(x.rm), DOT()], b = [S(x.k, x.en), x.tail(), IN(), THE(), ROOM(x.rm), DOT()];
  var two = x.en + ' ' + a[1].en + ' in the ' + RM[x.rm][0] + '.', one = x.en + "'" + x.tail().en.slice(1) + ' in the ' + RM[x.rm][0] + '.';
  return { type: 'morph', rows: 1, a: a, b: b, say: one, scene: SLOW(two.replace("'", '’'), one.replace("'", '’'), '意思 一模一樣，只是 說 得 比較 快。') };
};
var L3M = L3.map(l3mor);
var L3ALL = { type: 'cmp', title: '第三課：誰 ＋ 是 ＋ 在 這間 ＋ 房間',
  rows: L3.map(function (x) { return [kw(S(x.k, x.en)), kw(x.tail()), IN(), THE(), ROOM(x.rm), DOT()]; }) };
/* 換 名字：Ken ＝ He、Wendy ＝ She（三行 靠 左；＝ 在 下面 兩行 的 左邊）*/
var KENEQ = { type: 'eq', left: 1, kind: '等句', zh: 'Ken 在 飯廳。', slot: 'room',
  a: [KEN(), IS(), IN(), THE(), ROOMS('din'), DOT()], b: [S('he', 'He'), IS({ ri: 'i' }), IN(), THE(), ROOMS('din'), DOT()], c: [S('he', 'He'), S_(), IN(), THE(), ROOMS('din'), DOT()],
  scene: sc({ at: '👦 換 名字', bg: '🔁', l: '🧒', ln: 'Ken', b: 'Ken is in the dining room.', r: '🧒', rn: 'He', b2: 'He’s in the dining room.', use: '男生 的 名字 ➜ He；He is ＝ He’s' }) };
var WENDYEQ = { type: 'eq', left: 1, kind: '等句', zh: 'Wendy 在 臥室。', slot: 'room',
  a: [WENDY(), IS(), IN(), THE(), ROOMS('bed'), DOT()], b: [S('she', 'She'), IS({ ri: 'i' }), IN(), THE(), ROOMS('bed'), DOT()], c: [S('she', 'She'), S_(), IN(), THE(), ROOMS('bed'), DOT()],
  scene: sc({ at: '👧 換 名字', bg: '🔁', l: '🧒', ln: 'Wendy', b: 'Wendy is in the bedroom.', r: '🧒', rn: 'She', b2: 'She’s in the bedroom.', use: '女生 的 名字 ➜ She；She is ＝ She’s' }) };
var TAB2B = RK.map(function (k) { return ONE([ROOM(k)], '單字'); })
  .concat([].concat.apply([], L3.map(function (x, k) { return [l3full(x), L3M[k], l3con(x)]; }))).concat([L3ALL, KENEQ, WENDYEQ]);
var TAB2A = L3M.concat([L3ALL, KENEQ, WENDYEQ]);

/* ════════ 分頁 3 第三課 問答：… 在 哪裡？ ➜ 回答 ════════ */
var QP = function (qtk, atk, qzh, azh, qic, aic, at, use, r) {
  var str = function (a) { return a.map(function (x, n) { return (x.tight || !n ? '' : ' ') + x.en; }).join('').replace(/'/g, '’'); };
  return { type: 'pair', qic: qic, aic: aic, qtk: qtk, atk: atk, qzh: qzh, azh: azh, scene: sc({ at: at, bg: '💬', l: '👧', b: str(qtk), r: r || '👦', b2: str(atk), use: use }) };
};
var QA3 = [
  Object.assign(QP([WHERE(), ARE(), S('you'), Q()], [S('I'), M_(), IN(), THE(), ROOMS('kit'), DOT()], '你 在 哪裡？', '我 在 廚房。', '🔎', PIC('r_kit_I'), '🗣 問 你 ➜ 答 我', '別人 問 you（你）➜ 你 回答 I’m（我）'), { slot: 'room' }),
  QP([WHERE(), S_(), KEN(), Q()], [S('he', 'He'), S_(), IN(), THE(), ROOM('liv'), DOT()], 'Ken 在 哪裡？', '他 在 客廳。', '🔎', PIC('r_liv_B'), '👦 問 男生', 'Ken 是 男生 ➜ He’s（他）'),
  QP([WHERE(), S_(), WENDY(), Q()], [S('she', 'She'), S_(), IN(), THE(), ROOM('bed'), DOT()], 'Wendy 在 哪裡？', '她 在 臥室。', '🔎', PIC('r_bed_G'), '👧 問 女生', 'Wendy 是 女生 ➜ She’s（她）'),
  QP([WHERE(), S_(), YOUR(), MOM(), Q()], [S('she', 'She'), S_(), IN(), THE(), ROOM('bath'), DOT()], '你的 媽媽 在 哪裡？', '她 在 浴室。', '🔎', PIC('r_bath_mom'), '👩 問 家人', 'mom 是 女生 ➜ She’s；不是 He’s'),
  QP([WHERE(), S_(), YOUR(), DAD(), Q()], [S('he', 'He'), S_(), IN(), THE(), ROOM('din'), DOT()], '你的 爸爸 在 哪裡？', '他 在 飯廳。', '🔎', PIC('r_din_dad'), '👨 問 家人', 'dad 是 男生 ➜ He’s')
];
var TAB3B = [ONE([WHERE()], '單字'), ONE([IN()], '單字'), ONE([THE()], '單字')].concat(QA3);
var TAB3A = QA3.slice();

/* ════════ 分頁 4 第四課：你 養 … 嗎？ 回答 Yes／No ════════ */
var YES = function () { return t('Yes', '是的', ICON.yes); };
var NO = function () { return t('No', '不', ICON.no); };
var DOQ = function () { return t('Do', '嗎', '❓'); };   /* 問句 最 前面 的 Do ＝ 嗎（期末 解碼 秘笈）*/
var HAVE = function () { return t('have', '養', '🤲'); };
var A = function (fish) { return t('a', fish ? '一條' : '一隻', '1️⃣'); };
var QD = function (p, slot) { return [DOQ(), S('you'), HAVE(), A(p === 'fish'), slot ? PETS(p) : PET(p), Q()]; };
var A_YES = function () { return [YES(), CM(), S('I'), DO(), DOT()]; };
var A_NO = function (h) { return [NO(), CM(), S('I'), DONT(), DOT(), S('I'), HAVE(), A(h === 'fish'), PET(h), DOT()]; };
var QA4 = [
  Object.assign(QP(QD('dog', 1), A_YES(), '你 養 狗 嗎？', '是的，我 有。', PE.dog, PIC('pt_dog'), '🐶 問 你 養 什麼', 'Do 在 最 前面 ＝ 問句；Do 問 ➜ do 答：Yes, I do.'), { slot: 'pet' }),
  QP(QD('cat'), A_NO('turtle'), '你 養 貓 嗎？', '不，我 沒有。我 養 烏龜。', PE.cat, PIC('px_cat_turtle'), '🐱 沒有 養', 'No, I don’t.（我 沒有）➜ 再 說 真的 養 什麼'),
  QP(QD('bird'), A_NO('rabbit'), '你 養 鳥 嗎？', '不，我 沒有。我 養 兔子。', PE.bird, PIC('px_bird_rabbit'), '🐦 沒有 養', 'don’t ＝ do not（沒有）'),
  QP(QD('fish'), A_YES().concat([S('I'), HAVE(), A(1), PET('fish'), DOT()]), '你 養 魚 嗎？', '是的，我 有。我 養 一條 魚。', PE.fish, PIC('pt_fish'), '🐟 有 養', 'a fish ＝ 一條 魚')
];
var HAVES = { type: 'sent', zh: '我 養 一隻 狗。', slot: 'pet', tk: [S('I'), HAVE(), A(), PETS('dog'), DOT()] };
var TAB4B = ['dog', 'cat', 'bird', 'rabbit', 'turtle', 'fish'].map(function (p) { return ONE([PET(p)], '單字'); })
  .concat([ONE([HAVE()], '單字'), ONE([YES()], '單字'), ONE([NO()], '單字'), HAVES, DONTM]).concat(QA4);
var TAB4A = [HAVES, DONTM].concat(QA4);

/* ════════ 分頁 5 ⚠️ 小心 陷阱（錯 的 英文 只 寫 在 上面、劃掉、不 唸；唸 的 是 對 的）════════ */
var TRAP = function (bad, good, zh, why) {
  return { type: 'focus', eqRow: 1, kind: '⚠️ 小心 陷阱', title: '✗ <s class="wrong">' + bad + '</s><i class="tp"></i>', rows: [[good, zh, '✅']], note: why };
};
var TAB5 = [
  TRAP('Where are you', 'Where are you?', '你 在 哪裡？', '問句 最後 要 有 ?'),
  TRAP('I’m in kitchen.', 'I’m in the kitchen.', '我 在 廚房。', 'in the 都 要 有'),
  TRAP('He are in the kitchen.', 'He is in the kitchen.', '他 在 廚房。', 'He 配 is'),
  TRAP('Yes, I am.', 'Yes, I do.', '是的，我 有。', 'Do you have …? ➜ 回答 Yes, I do.'),
  TRAP('I have turtle.', 'I have a turtle.', '我 養 烏龜。', '不 可以 少 a'),
  { type: 'focus', eqRow: 1, left: 1, kind: '⚠️ 小心 陷阱', title: '✅ 寫完 檢查<i class="tp"></i>',
    rows: [['Where are you?', '你 在 哪裡？', '✅'], ['I’m in the kitchen.', '我 在 廚房。', '✅'], ['He is in the kitchen.', '他 在 廚房。', '✅'], ['Yes, I do.', '是的，我 有。', '✅']],
    note: '問句 最後 ?、in the 不 可以 少、He 配 is、Do 問 ➜ do 答、I have a ___.' }
];

var TABS1 = [
  { n: '1', lb: '縮寫等式', cards: TAB1 },
  { n: '2', lb: '第三課 句子', sub: [{ lb: '基礎', cards: TAB2B }, { lb: '進階', cards: TAB2A }] },
  { n: '3', lb: '第三課 問答', sub: [{ lb: '基礎', cards: TAB3B }, { lb: '進階', cards: TAB3A }] },
  { n: '4', lb: '第四課', sub: [{ lb: '基礎', cards: TAB4B }, { lb: '進階', cards: TAB4A }] },
  { n: '5', lb: '小心陷阱', cards: TAB5 }
];

/* 頁面 的 路徑、引擎 的 小 地方：跟 三年級 g3l34/teach 完全 一樣（那 一份 的 REP、TP、FIX 直接 拿 來 用）*/
var G3T = require('../../g3l34/teach/_data.js');
var ALLW = [];
(function walk(o) { if (!o || typeof o !== 'object') return; if (Array.isArray(o)) { o.forEach(walk); return; }
  if (typeof o.en === 'string' && !o.blank) ALLW.push(o.en); for (var k in o) if (k !== 'scene') walk(o[k]); })([].concat(TAB1, TAB2B, TAB2A, TAB3B, TAB3A, TAB4B, TAB4A, TAB5));
var CZ = require('../../lesson/_cardzy.js')(ALLW);
var FIX = G3T.mkFix(CZ.HTML);
var PAGES = [{ file: 'index.html', unit: '第三、四課', tqUnit: 34, title: '四年級 第三、四課｜老師 上課 版', other: '../index.html', otherName: '⬅ 第三、四課 大廳', tabs: TABS1, noRv: 1, fix: FIX }];
var CSS = G3T.baseCSS + CZ.CSS;
var ALL = [].concat(TAB1, TAB2B, TAB2A, TAB3B, TAB3A, TAB4B, TAB4A, TAB5);

module.exports = { SIL: SIL, CONTR: CONTR, ICON: ICON, SUB: SUBX, TABS34: TABS1, U1: [], U2: [], RV1: [], RV2: [], TABS1: TABS1, PAGES: PAGES, CSS: CSS, TRX: require('./_tq_data.js').TRX,
  GLX: { where: '在哪裡', in: '在', the: '這間', have: '養', a: '一隻', do: '有', "don't": '沒有', your: '你的', mom: '媽媽', dad: '爸爸', yes: '是的', no: '不' }, ALL: ALL };
