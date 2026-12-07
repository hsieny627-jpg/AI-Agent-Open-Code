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
/* 第七十二次 1(6)：in 的 圖示 原本 📍 像 棒棒糖 ➜ 自己 畫：一間 房子，黃色 的 人 在 裡面 ＝ 在…裡面 */
var INIC = '<svg viewBox="0 0 44 40" aria-hidden="true" style="width:1.15em;height:1.05em;vertical-align:middle"><path d="M4 17 L22 3 L40 17" fill="none" stroke="#8FD0FF" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/><rect x="8" y="15" width="28" height="22" rx="2.5" fill="#173049" stroke="#8FD0FF" stroke-width="3.6"/><circle cx="22" cy="22" r="3.6" fill="#FFD24A"/><path d="M16.5 34 Q22 25 27.5 34 Z" fill="#FFD24A"/></svg>';
var IN = function () { return t('in', '在', INIC); };
var THE = function () { return t('the', '這間', '👉'); };
/* 第七十三次 第 2 點：分頁 3 基礎 的「the」單字 卡 中文 ＝ 這（句子 裡 照舊「這間」），多〔📖 說明〕〔⚖️ 比較〕〔🔬 證據〕*/
var THE1 = function () { return t('the', '這', '👉'); };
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
var NOT = function (o) { var x = t('not', '不', '🚫'); if (o) for (var k in o) x[k] = o[k]; return x; };
var CON = [
  mor(function () { return WHERE(); }, IS, 'i', S_, Q, 'is 的 i 不見了 ➜ 換成 ’'),
  mor(function () { return S('I'); }, AM, 'a', M_, DOT, 'am 的 a 不見了 ➜ 換成 ’'),
  mor(function () { return S('you', 'You'); }, ARE, 'a', RE_, DOT, 'are 的 a 不見了 ➜ 換成 ’'),
  mor(function () { return S('he', 'He'); }, IS, 'i', S_, DOT, 'is 的 i 不見了 ➜ 換成 ’'),
  mor(function () { return S('she', 'She'); }, IS, 'i', S_, DOT, 'is 的 i 不見了 ➜ 換成 ’')
];
/* do not ＝ don’t：not 的 o 不見了 ➜ ’（don’t 是 一個 字）*/
/* 第七十二次 1(1)：I do not 這一課 ＝「我 沒有」➜ do 下面 不 寫 字、not 下面 ＝ 沒有（原本「有」「不」拼 起來 看不懂）；
   另外 一種 意思「我 不」放 在 下一張 比較 卡 */
var DONTM = { type: 'morph', rows: 1, a: [S('I'), t('do', '', '', { gl0: 1 }), NOT({ ri: 'o', zh: '沒有' }), BL(), DOT()], b: [S('I'), DONT(), BL(), DOT()], say: "I don't",
  scene: SLOW('I do not', 'I don’t', 'not 的 o 不見了 ➜ 換成 ’；這一課 don’t ＝ 沒有') };
/* don’t 的 兩 種 意思（這一課 ＝ 沒有；別 的 句子 ＝ 不）*/
var DONT2 = { type: 'cmp', title: 'don’t ＝ 沒有／不',
  rows: [[S('I'), kw(t("don't", '沒有', '🚫')), t('have', '養', '🤲'), t('a', '一隻', '1️⃣'), PET('cat'), DOT()], [S('I'), kw(t("don't", '不', '🚫')), t('know', '知道', '🤔'), DOT()]] };
/* 第七十二次 1(10)：老師「You have a dog. ➜ Do you have a dog? 必須 是 最 好玩 最 有趣 的 變身 學習 動畫，一看 就 秒懂、永生 不忘」
   ➜ 🪄 魔法 變身 秀（lesson/_magic.js）：直述句 ➜ 🎩 變出 Do ➜ Do 跳 到 最 前面 ➜ Y 變 y ➜ . 變 ? ➜ 🪞 嗎 飛 到 中文 最 後面 ➜ ↗ 唸 問句 ➜ 魔法 公式；可以 換 寵物、🐢 慢慢 變 */
var DOSW = { type: 'show', fn: 'doq', kind: '🪄 魔法 變身', say: 'You have a dog. Do you have a dog?',
  pets: ['dog', 'cat', 'bird', 'rabbit', 'turtle'].map(function (p) { return [p, PZ[p], '一隻', PE[p], '<svg viewBox="0 0 200 130" aria-hidden="true">' + ART.SCENE['pt_' + p] + '</svg>']; }),
  lines: [[S('you', 'You'), t('have', '養', ''), t('a', '一隻', ''), PET('dog'), DOT()], [t('Do', '嗎', ''), S('you'), t('have', '養', ''), t('a', '一隻', ''), PET('dog'), Q()]].concat(['cat', 'bird', 'rabbit', 'turtle'].map(function (p) { return [PET(p)]; })) };
var CMPC = [{ type: 'cmp', title: 'I’m ／ You’re ／ He’s ／ She’s',
  rows: [[kw(S('I')), kw(M_()), BL(), DOT()], [kw(S('you', 'You')), kw(RE_()), BL(), DOT()], [kw(S('he', 'He')), kw(S_()), BL(), DOT()], [kw(S('she', 'She')), kw(S_()), BL(), DOT()]] }];
/* 第七十三次 第 4、6、7、8 點：g4l34/teach/_more.js */
var MORE = require('./_more.js')({ t: t, S: S, HL: HL, DOT: DOT, Q: Q, CM: CM, BL: BL, kw: kw });
var SST = require('../../lesson/_sstruct.js');   /* 2026-12-07 第七十九次 老師 第 5 點：#t0 新 主題「🧩 句子 結構 的 秘密」5 張（放 最 後面）*/
var TAB1 = CON.concat(CMPC, MORE.A, [DONTM, DONT2], MORE.B, SST.CARDS);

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
var TAB3B = [ONE([WHERE()], '單字'), ONE([IN()], '單字'), Object.assign(ONE([THE1()], '單字'), { gx: [['📖 說明', 'the-info'], ['⚖️ 比較', 'the-cmp'], ['🔬 證據', 'the-ev']] })].concat(QA3);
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
  .concat([ONE([HAVE()], '單字'), ONE([YES()], '單字'), ONE([NO()], '單字'), HAVES, DOSW, DONTM, DONT2]).concat(QA4);
var TAB4A = [HAVES, DOSW, DONTM, DONT2].concat(QA4);

/* ════════ 分頁 5 ⚠️ 小心 陷阱（錯 的 英文 只 寫 在 上面、劃掉、不 唸；唸 的 是 對 的）════════ */
/* 第七十二次 1(11)：老師「學生 看不懂 意思，版面、文字、動線 雜亂」➜ 一張 卡 只 有 三 行、由 上 往 下 看：
   ① ❌ 錯（錯 的 地方 紅 框；少 了 字 ＝ 紅 框 空格）② ✅ 對（＝ 中文 意思，會 唸）③ 💡 一句話 為什麼。問答 的 陷阱 先 放 問句（👧）。錯 的 英文 不 唸。*/
var TRAP = function (bad, good, zh, why, q) {
  return { type: 'focus', eqRow: 1, kind: '⚠️ 小心 陷阱', trap: 1,
    title: (q ? '<span class="tpq">👧 ' + q + '</span>' : '') + '<span class="tpb"><b class="tpl">❌ 錯</b><span class="tpw">' + bad + '</span></span><i class="tp"></i>',
    rows: [[good, zh, '✅']], note: '💡 ' + why };
};
var X = function (w) { return '<b class="tpx">' + (w || '&nbsp;?&nbsp;') + '</b>'; };
var TAB5OLD = [
  TRAP('Where are you' + X(), 'Where are you?', '你 在 哪裡？', '問 問題，最後 一定 要 有 ?'),
  TRAP('I’m in ' + X() + ' kitchen.', 'I’m in the kitchen.', '我 在 廚房。', 'in 後面 要 有 the：in the kitchen'),
  TRAP('He ' + X('are') + ' in the kitchen.', 'He is in the kitchen.', '他 在 廚房。', 'He 要 配 is'),
  TRAP('Yes, I ' + X('am') + '.', 'Yes, I do.', '是的，我 有。', 'Do 問 ➜ do 答', 'Do you have a dog?'),
  TRAP('I have ' + X() + ' turtle.', 'I have a turtle.', '我 養 一隻 烏龜。', '一隻 ＝ a，不 可以 少'),
  { type: 'focus', eqRow: 1, left: 1, kind: '✅ 寫完 檢查', title: '✅ 寫完 檢查<i class="tp"></i>',
    rows: [['Where are you?', '你 在 哪裡？', '✅'], ['I’m in the kitchen.', '我 在 廚房。', '✅'], ['He is in the kitchen.', '他 在 廚房。', '✅'], ['Yes, I do.', '是的，我 有。', '✅']],
    note: '💡 ? 不 可以 少　in the 不 可以 少　He 配 is　Do 問 ➜ do 答' }
];

/* 第七十三次 第 8 點：小心 陷阱 ➜ 🔍 找碴 大師（舊 的 5 張 陷阱 卡 的 句子 都 放 進 找碴 裡；最後 一張「寫完 檢查」留著）*/
var TAB5 = [MORE.SPOTC, TAB5OLD[TAB5OLD.length - 1]];
SUBX = Object.assign(SUBX, MORE.SUB);

var TABS1 = [
  { n: '1', lb: '縮寫等式', cards: TAB1 },
  { n: '2', lb: '第三課 句子', sub: [{ lb: '基礎', cards: TAB2B }, { lb: '進階', cards: TAB2A }] },
  { n: '3', lb: '第三課 問答', sub: [{ lb: '基礎', cards: TAB3B }, { lb: '進階', cards: TAB3A }] },
  { n: '4', lb: '第四課', sub: [{ lb: '基礎', cards: TAB4B }, { lb: '進階', cards: TAB4A.concat([TAB5[TAB5.length - 1]]) }] }   /* 2026-12-07 第七十七次 老師 甲：「小心 陷阱」分頁（找碴 大師）刪除；「寫完 檢查」搬 到 第四課 進階 最後面 */
];

/* 頁面 的 路徑、引擎 的 小 地方：跟 三年級 g3l34/teach 完全 一樣（那 一份 的 REP、TP、FIX 直接 拿 來 用）*/
var G3T = require('../../g3l34/teach/_data.js');
var ALLW = [];
(function walk(o) { if (!o || typeof o !== 'object') return; if (Array.isArray(o)) { o.forEach(walk); return; }
  if (typeof o.en === 'string' && !o.blank) ALLW.push(o.en);
  /* 第七十二次 C1：主詞 表（focus）每 一行 的 英文 字 也 要 有 雙語 注音／KK／IPA */
  if (o.type === 'focus' && o.rows) o.rows.forEach(function (r) { String(r[0]).split(/\s+/).forEach(function (w) { w = w.replace(/[.,?!]/g, '').replace(/’/g, "'"); if (/^[A-Za-z']+$/.test(w)) w.split(/(?=')/).forEach(function (x) { ALLW.push(x); }); }); });
  /* 第七十三次：🎰 拉霸機 造 出來 的 句子 每 個 字 也 要 有 注音（Spider-Man ＝ Spider＋Man）*/
  if (o.fn === 'gxslot') { o.reel.forEach(function (L) { L.forEach(function (x) { (x[0] + ' ' + (x[3] || '')).split(/[\s-]+/).forEach(function (w) { if (w) ALLW.push(w); }); }); }); o.cols.forEach(function (x) { if (x.w) ALLW.push(x.w); }); }
  for (var k in o) if (k !== 'scene' && k !== 'reel') walk(o[k]); })([].concat(TAB1, TAB2B, TAB2A, TAB3B, TAB3A, TAB4B, TAB4A, TAB5));
/* 第七十六次 老師 4：統整 頁「更多」替換字 換 進來 也 要 有 雙語 注音／KK／IPA（以前 只 收 卡片 一 開始 的 字）*/
Object.keys(MORE.SUB).forEach(function (k) { MORE.SUB[k].basic.concat(MORE.SUB[k].adv).forEach(function (w) { ALLW.push(w[0]); String(w[0]).split(/[\s-]+/).forEach(function (x) { if (x) ALLW.push(x); }); }); });
SST.WORDS.forEach(function (w) { ALLW.push(w); });
var CZ = require('../../lesson/_cardzy.js')(ALLW);
var MAGIC = require('../../lesson/_magic.js');
var GX = require('../../lesson/_gx.js');
/* 第七十三次：比較 卡（cmp）也 可以 放 替換字（只 這 一頁：字卡 引擎 不 改，build 好 以後 換 兩個 地方）*/
var CMPSUB = [["      '</div><button class=\"swapbtn\" id=\"cmpGo\">🔁 再唸一次</button></div>';", "      '</div><button class=\"swapbtn\" id=\"cmpGo\">🔁 再唸一次</button></div>';\n    subs=c.slots?subsHTML(c.slots):(c.slot?subsHTML(c.slot):'');"],
  ["  if(c.type==='eq')return [c.a,c.b].concat(c.c?[c.c]:[]);\n  return c.tk?[c.tk]:[];", "  if(c.type==='eq')return [c.a,c.b].concat(c.c?[c.c]:[]);\n  if(c.type==='cmp')return c.rows.concat(c.ex||[]);\n  return c.tk?[c.tk]:[];"]];
var WP = require('../../lesson/_wpop.js');   /* 第七十六次 老師 2：點 英文 字 ＝ 那 個 字 的 秒懂 頁 */
var FIX0 = G3T.mkFix(CZ.HTML + MAGIC.HTML + GX.html(MORE.GXD) + WP.HTML + SST.HTML);
var FIX = function (h) { h = FIX0(h); CMPSUB.forEach(function (r) { var n = h.split(r[0]).length - 1; if (n !== 1) throw new Error('第七十三次 比較 卡 替換字：引擎 變了（' + n + '）' + r[0].slice(0, 50)); h = h.split(r[0]).join(r[1]); }); return h; };
var PAGES = [{ file: 'index.html', unit: '第三、四課', tqUnit: 34, title: '四年級 第三、四課｜老師 上課 版', other: '../index.html', otherName: '⬅ 第三、四課 大廳', tabs: TABS1, noRv: 1, fix: FIX }];
var CSS = G3T.baseCSS + CZ.CSS + MAGIC.CSS + GX.CSS + WP.CSS + SST.CSS;
var ALL = [].concat(TAB1, TAB2B, TAB2A, TAB3B, TAB3A, TAB4B, TAB4A, TAB5);

/* 第七十五次 老師 第 3、4 點：替換字 片語 每 一個 字 正下方 對齊 它 自己 的 中文（引擎 GLMAP：一格 拆 成 好幾 個 字）*/
var GL = { 'in the kitchen': [['in', '在'], ['the', '這間'], ['kitchen', '廚房']], 'in the bedroom': [['in', '在'], ['the', '這間'], ['bedroom', '臥室']],
  'in the bathroom': [['in', '在'], ['the', '這間'], ['bathroom', '浴室']], 'in the living room': [['in', '在'], ['the', '這間'], ['living room', '客廳']],
  'in the dining room': [['in', '在'], ['the', '這間'], ['dining room', '飯廳']], 'at school': [['at', '在'], ['school', '學校']], 'at home': [['at', '在'], ['home', '家']],
  'in the park': [['in', '在'], ['the', '這座'], ['park', '公園']], 'an artist': [['an', '一位'], ['artist', '畫家']], 'a police officer': [['a', '一位'], ['police officer', '警察']] };
['student 學生', 'teacher 老師', 'doctor 醫生', 'nurse 護理師', 'cook 廚師', 'farmer 農夫', 'singer 歌手', 'firefighter 消防員'].forEach(function (x) { var p = x.split(' '); GL['a ' + p[0]] = [['a', '一位'], [p[0], p[1]]]; });
module.exports = { GL: GL, GLON: 1, SIL: SIL, CONTR: CONTR, ICON: ICON, SUB: SUBX, TABS34: TABS1, U1: [], U2: [], RV1: [], RV2: [], TABS1: TABS1, PAGES: PAGES, CSS: CSS, TRX: require('./_tq_data.js').TRX,
  MORE: MORE, GLX: { where: '在哪裡', in: '在', the: '這間', have: '養', a: '一隻', do: '有', "don't": '沒有', your: '你的', mom: '媽媽', dad: '爸爸', yes: '是的', no: '不' }, ALL: ALL, SST: SST };
