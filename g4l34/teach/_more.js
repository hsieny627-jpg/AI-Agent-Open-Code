/* g4l34/teach/_more.js — 第七十三次（2026-12-06）老師 第 2、4、6、7、8 點：分頁 1 縮寫等式 多 的 卡＋按鈕 的 大 視窗
 *   _data.js 把 自己 的 小 工具（t、S、HL…）傳 進來：require('./_more.js')(H)
 *   回傳 { A:[比較 第 5 頁 後面 的 卡], B:[don’t 後面 的 卡], SPOT:[小心 陷阱 ➜ 找碴], SUB:{替換字}, GXD:{大 視窗}, SAY:[要 先 做 語音 的 句子] }
 * 出處（每 一條 都 打開 原文 核對 過，2026-12-06）：
 *   C1 Cambridge Dictionary「Contractions」https://dictionary.cambridge.org/grammar/british-grammar/contractions
 *   C2 Cambridge Dictionary「A/an and the」https://dictionary.cambridge.org/grammar/british-grammar/a-an-and-the
 *   C3 Cambridge Dictionary「This, that, these, those」https://dictionary.cambridge.org/grammar/british-grammar/this-that-these-those（沒有 打開 核對：只 用 最 基本 的 意思）
 *   W1 Wikipedia「Most common words in English」https://en.wikipedia.org/wiki/Most_common_words_in_English（Oxford English Corpus：the 是 第 1 名）
 *   W2 Wikipedia「List of highest-grossing media franchises」https://en.wikipedia.org/wiki/List_of_highest-grossing_media_franchises（最愛 角色 名單 的 依據）
 *   O1 Oxford 3000（牛津 學習者 最 重要 的 3000 字）https://www.oxfordlearnersdictionaries.com/wordlists/oxford3000-5000（沒有 逐字 核對）
 */
var FLAG = require('../../lesson/_flags.js').flag;
module.exports = function (H) {
  var t = H.t, S = H.S, HL = H.HL, DOT = H.DOT, Q = H.Q, CM = H.CM, BL = H.BL, kw = H.kw;
  var A = [], B = [], SAY = [], SUB = {}, GXD = {};
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); };
  var plain = function (r) { return r.map(function (x, n) { return (x.tight || !n ? '' : ' ') + x.en; }).join('').replace(/’/g, "'"); };
  var C1 = 'https://dictionary.cambridge.org/grammar/british-grammar/contractions';
  var C2 = 'https://dictionary.cambridge.org/grammar/british-grammar/a-an-and-the';
  var W2 = 'https://en.wikipedia.org/wiki/List_of_highest-grossing_media_franchises';
  var src = function (who, url, ok) { return '<span class="sm">📚 出處：' + who + '<br><a href="' + url + '" target="_blank" rel="noopener">' + url + '</a>' + (ok ? '　✅ 打開 原文 核對 過（2026-12-06）' : '　⚠ 沒有 打開 核對') + '</span>'; };
  var en = function (s, red) { return '<span class="en gxsay" data-say="' + esc(s.replace(/’/g, "'")) + '">' + esc(s).replace(/\[(.)\]/g, '<span class="ri">$1</span>').replace(/’/g, '<span class="ri">’</span>') + '</span>'; };   /* 第七十五次 第 10 點：’ 一律 紅色 */

  /* ── 主詞 ── */
  var EMMA = function () { return t('Emma', 'Emma', '👧', { hl: HL.she }); };
  var MY = function () { return t('My', '我的', '🫵'); };
  var YOURC = function () { return t('Your', '你的', '🫵'); };
  var YOUR = function () { return t('your', '你的', '🫵'); };
  var FATHER = function () { return t('father', '爸爸', '👨', { hl: HL.he }); };
  var DAD = function () { return t('dad', '爸爸', '👨', { hl: HL.he }); };   /* 2026-12-07 第七十八次 老師：比較 頁 My father ➜ My dad */
  var IT = function (cap) { return t(cap ? 'It' : 'it', '它／牠', '🐾', { hl: 'wg' }); };
  var SJ = {
    I: [function () { return [S('I')]; }, 'am', "'m"], You: [function () { return [S('you', 'You')]; }, 'are', "'re"],
    He: [function () { return [S('he', 'He')]; }, 'is', "'s"], She: [function () { return [S('she', 'She')]; }, 'is', "'s"],
    Emma: [function () { return [EMMA()]; }, 'is', "'s"], Dad: [function () { return [MY(), DAD()]; }, 'is', "'s"],
    YDad: [function () { return [YOURC(), FATHER()]; }, 'is', "'s"], It: [function () { return [IT(1)]; }, 'is', "'s"]
  };
  var BE = function (w, zh) { return t(w, zh === undefined ? '是' : zh, '🟰'); };
  var CT = function (w, zh) { return t(w, zh === undefined ? '是' : zh, '🟰', { tight: 1 }); };
  var SL = function (k, w) { return t(w[0], w[1], w[2] || '', { slot: k }); };
  var row = function (sk, rest, bez) { var s = SJ[sk]; return s[0]().concat([BE(s[1], bez)], rest); };
  var crow = function (sk, rest, bez) { var s = SJ[sk]; return s[0]().concat([CT(s[2], bez)], rest); };
  /* 縮寫：I am ➜ I’m（只 換 第一個 am／is／are）*/
  var contract = function (s) { return s.replace(/\b(am|is|are)\b/, function (m) { return { am: "'m", is: "'s", are: "'re" }[m]; }).replace(/ '/, "'"); };

  /* ════ 第 4 點：I am ___. … My dad is ___.（比較 第 5 頁 的 後面）════ */
  var SIX = ['I', 'You', 'He', 'She', 'Emma', 'Dad'];
  A.push({ type: 'cmp', title: '誰 ＋ 是 ＋ ______', gx: [['🪄 縮寫 魔法', 'magic']],
    rows: SIX.map(function (k) { return row(k, [BL(), DOT()]).map(function (x, n) { return n < (k === 'Dad' ? 3 : 2) ? kw(x) : x; }); }) });

  /* 替換字（第 4 點 (2)）：一種 一頁；基礎 ＝ 精華、進階 ＝ 更多 */
  var mkSub = function (k, lb, basic, adv) { SUB[k] = { basic: basic, adv: adv || [], lb: '精華', la: '更多', nm: lb }; return k; };
  mkSub('nb', '男生 名字', [['Ken', 'Ken', '👦'], ['Ben', 'Ben', '👦'], ['Tom', 'Tom', '👦'], ['Sam', 'Sam', '👦'], ['Leo', 'Leo', '👦']]);
  mkSub('ng', '女生 名字', [['Wendy', 'Wendy', '👧'], ['Amy', 'Amy', '👧'], ['Lily', 'Lily', '👧'], ['Mia', 'Mia', '👧'], ['Anna', 'Anna', '👧']]);
  mkSub('age', '年紀', ['six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'].map(function (w, n) { return [w, '六七八九十'.charAt(n) ? ['六', '七', '八', '九', '十', '十一', '十二'][n] + ' 歲' : '', String(n + 6)]; }));
  mkSub('adj', '外表', [['tall', '高的', '🦒'], ['short', '矮的', '🐿️'], ['thin', '瘦的', '🥢'], ['strong', '強壯的', '💪'], ['cute', '可愛的', '🥰'], ['big', '大的', '🐘'], ['small', '小的', '🐭'], ['young', '年輕的', '🌱']]);
  mkSub('emo', '心情', [['happy', '快樂的', '😄'], ['sad', '難過的', '😢'], ['tired', '累的', '😩'], ['angry', '生氣的', '😠'], ['hungry', '餓的', '😋'], ['thirsty', '渴的', '🥤'], ['sleepy', '想睡的', '😴'], ['scared', '害怕的', '😨'], ['excited', '興奮的', '🤩'], ['hot', '熱的', '🥵'], ['cold', '冷的', '🥶']]);
  mkSub('job', '身分、職業', [['a student', '一位 學生', '🎒'], ['a teacher', '一位 老師', '🧑‍🏫'], ['a doctor', '一位 醫生', '🩺'], ['a nurse', '一位 護理師', '💉'], ['a cook', '一位 廚師', '🍳'], ['a farmer', '一位 農夫', '🌾'], ['a singer', '一位 歌手', '🎤'], ['a firefighter', '一位 消防員', '🚒'], ['a police officer', '一位 警察', '👮'], ['an artist', '一位 畫家', '🎨']]);
  mkSub('ing', '正在 做', [['singing', '唱歌', '🎤'], ['dancing', '跳舞', '💃'], ['reading', '讀書', '📖'], ['drawing', '畫畫', '🖍️'], ['cooking', '煮飯', '🍳'], ['swimming', '游泳', '🏊'], ['sleeping', '睡覺', '😴'], ['eating', '吃東西', '🍙'], ['running', '跑步', '🏃'], ['jumping', '跳', '🦘']]);
  mkSub('plc', '在 哪裡', [['in the kitchen', '在 廚房', '🍳'], ['in the bedroom', '在 臥室', '🛏️'], ['in the bathroom', '在 浴室', '🛁'], ['in the living room', '在 客廳', '🛋️'], ['in the dining room', '在 飯廳', '🍽️'], ['at school', '在 學校', '🏫'], ['at home', '在 家', '🏠'], ['in the park', '在 公園', '🌳']]);
  var SPG = [
    ['替換字 1：名字', [['I', 'nb'], ['You', 'nb'], ['He', 'nb'], ['She', 'ng']], ['nb', 'ng'], '名字 有 男生、女生：He 配 男生 名字、She 配 女生 名字（Emma、My dad 這 一頁 不 放）'],
    ['替換字 2：幾 歲（six～twelve）', ['I', 'You', 'He', 'She', 'Emma'].map(function (k) { return [k, 'age']; }), 'age', 'My dad 不 會 是 十 歲 ➜ 這 一頁 不 放'],
    ['替換字 3：外表', SIX.map(function (k) { return [k, 'adj']; }), 'adj'],
    ['替換字 4：心情', SIX.map(function (k) { return [k, 'emo']; }), 'emo'],
    ['替換字 5：身分、職業', SIX.map(function (k) { return [k, 'job']; }), 'job'],
    ['替換字 6：正在 做 什麼（-ing）', SIX.map(function (k) { return [k, 'ing']; }), 'ing', '-ing：am／is／are 下面 ＝ 正在'],
    ['替換字 7：在 哪裡（第三課 學 過 的 in the ＋ 房間）', SIX.map(function (k) { return [k, 'plc']; }), 'plc', '老師 的 建議 由 我 來：把 第三課 的 地方 接 上 去']
  ];
  SPG.forEach(function (g) {
    var c = { type: 'cmp', title: g[0], gx: [['🪄 縮寫 魔法', 'magic']], rows: g[1].map(function (x) {
      var w = SUB[x[1]].basic[0]; return row(x[0], [SL(x[1], w), DOT()], x[1] === 'ing' ? '正在' : undefined); }) };
    if (Array.isArray(g[2])) c.slots = g[2]; else c.slot = g[2];
    if (g[2] === 'ing') c.ingf = 1; if (Array.isArray(g[2])) c.two2 = 1;   /* 第七十五次 第 2、3 點 */
    A.push(c);
    /* 語音：每 一個 替換字 ✕ 每 一行，完整＋縮寫 */
    g[1].forEach(function (x) { var s = SUB[x[1]]; s.basic.concat(s.adv).forEach(function (w) { var r = row(x[0], [SL(x[1], w), DOT()]), p = plain(r); SAY.push(p, contract(p)); }); });
  });

  /* 統整（第 4 點）：一個 主詞 一頁，上面 一排 主詞 按鈕 切換 */
  var ZH = function (k) { return k; };
  var TZ = [['I', 'Ken'], ['You', 'Ken'], ['He', 'Ken'], ['She', 'Wendy'], ['Emma', null], ['Dad', null]];
  TZ.forEach(function (x) {
    var k = x[0], R = [];
    if (x[1]) R.push(row(k, [t(x[1], x[1], ''), DOT()]));
    R.push(row(k, [t('a', '一位', ''), t(k === 'Dad' ? 'doctor' : 'student', k === 'Dad' ? '醫生' : '學生', ''), DOT()]));
    if (k !== 'Dad') R.push(row(k, [t('ten', '十 歲', ''), DOT()]));
    R.push(row(k, [t('tall', '高的', ''), DOT()]), row(k, [t('happy', '快樂的', ''), DOT()]), row(k, [t('singing', '唱歌', ''), DOT()], '正在'),
      row(k, [t('singing', '唱歌', ''), t('in', '在', ''), t('the', '這間', ''), t('bathroom', '浴室', ''), DOT()], '正在'));
    A.push({ type: 'cmp', title: '統整：' + (k === 'Dad' ? 'My dad' : k), gxs: { g: 'tz4', lb: k === 'Dad' ? 'My dad' : k }, gx: [['🪄 縮寫 魔法', 'magic']], rows: R });
    R.forEach(function (r) { var p = plain(r); SAY.push(p, contract(p)); });
  });

  /* 第 4 點 (3)：縮寫 祕笈 */
  A.push({ type: 'cmp', title: '📜 縮寫 祕笈：為什麼 要 縮寫？', gx: [['📜 打開 祕笈', 'sec'], ['🔬 證據', 'con-ev']],
    rows: [[S('I'), CT("'m"), t('Ken', 'Ken', ''), DOT()], [S('I'), t("don't", '沒有', '🚫'), t('have', '養', '🤲'), t('a', '一隻', ''), t('dog', '狗', '🐶'), DOT()]] });
  SAY.push("I'm Ken.", "I am Ken.", "I don't have a dog.", "I do not have a dog.");
  GXD.sec = { t: '📜 縮寫 祕笈', s: [
    { h: '① 兩個 字 ➜ 一個 字：' + en('I [a]m') + ' ➜ ' + en('I’m'), say: "I am. I'm." },
    { h: '② 不見 的 字母 ＝ 換成 <b class="ri">’</b>：' + en('do n[o]t') + ' ➜ ' + en('don’t'), say: "do not. don't." },
    { h: '③ 好處 一：<b>說 得 快</b>，聽起來 跟 外國 小朋友 一樣 自然 🗣️' },
    { h: '④ 好處 二：<b>聽 得 懂</b>：每天 說話 的 時候 大家 都 說 ' + en('I’m') + '、' + en('don’t') + '，學 過 就 聽得出來 👂' },
    { h: '⑤ 意思 一模一樣：' + en('I am Ken.') + ' ＝ ' + en('I’m Ken.') + '　' + en('I do not have a dog.') + ' ＝ ' + en('I don’t have a dog.') },
    { h: '⑥ 什麼 時候 <b>不</b> 縮寫？寫 很 正式 的 文章（例如 寫 給 校長 的 信）➜ 寫 完整 的 ' + en('I am') + '、' + en('do not') + '；平常 <b>說話、聊天、寫 卡片</b> ➜ 用 縮寫 ' + en('I’m') + '、' + en('don’t') + '（劍橋 字典：很 正式 的 文章 不 用 縮寫）' }] };
  GXD['con-ev'] = { t: '🔬 證據：縮寫 從 哪裡 來？', s: [
    { h: '英國 劍橋 字典 的 文法 書（English Grammar Today）寫：' },
    { h: '「We use contractions (I’m, we’re) in everyday speech and informal writing.」<br>＝ 每天 說話、輕鬆 的 書寫 都 用 縮寫。' },
    { h: '「we commonly put an apostrophe in place of a missing letter」<br>＝ 不見 的 字母 ➜ 換成 <b class="ri">’</b>（就是 我們 的 紅色 ’）' },
    { h: '「’m = am (I’m)　’re = are (you’re)　’s = is (he’s, she’s, it’s)」' },
    { h: '「Contractions are usually not appropriate in formal writing.」＝ 很 正式 的 文章 不 用。' },
    { h: src('Cambridge Dictionary, English Grammar Today：Contractions', C1, 1) }] };

  /* ════ 第 6 點 (1)：Are you ___? 比 Do you ___? ════ */
  /* 第七十五次 第 6 點：Are 天藍 框、Do 橘 框（一眼 看出 兩種 問句 開頭 不一樣）*/
  var ARE = function () { return t('Are', '', '🟰', { hl: 'fra' }); }, DOQ = function () { return t('Do', '嗎', '❓', { hl: 'frd' }); };
  B.push({ type: 'cmp', title: 'Are you ___? ⚖️ Do you ___?', gx: [['🪄 變 問句', 'qmagic'], ['⚖️ 比較 表', 'aredo']],
    mg: [['You are happy.', 'Are you happy?', '你 快樂 嗎？'], ['You have a dog.', 'Do you have a dog?', '你 養 一隻 狗 嗎？', 'do']],
    rows: [[kw(ARE()), S('you'), t('happy', '快樂的', '😄'), t('?', '嗎？', '', { tight: 1 })], [kw(t('Yes', '是的', '')), CM(), S('I'), kw(t('am', '是', '')), DOT()], [t('No', '不', ''), CM(), S('I'), kw(CT("'m", '')), kw(t('not', '不是', '')), DOT()],
      [kw(DOQ()), S('you'), t('have', '養', '🤲'), t('a', '一隻', ''), t('dog', '狗', '🐶'), Q()], [t('Yes', '是的', ''), CM(), S('I'), kw(t('do', '有', '')), DOT()], [t('No', '不', ''), CM(), S('I'), kw(t("don't", '沒有', '🚫')), DOT()]] });
  SAY.push('You are happy.', 'Are you happy?', 'You have a dog.', 'Do you have a dog?', 'Are you happy?', 'Yes, I am.', "No, I'm not.", 'Yes, I do.', "No, I don't.");
  GXD.aredo = { t: '⚖️ Are you ___? 比 Do you ___?', s: [
    { h: '<table><tr><th></th><th>🟰 Are you …?</th><th>🤲 Do you …?</th></tr>' +
      '<tr><td>後面 接</td><td class="y">心情、外表、身分<br>' + en('happy') + ' ' + en('tall') + ' ' + en('a student') + '</td><td class="y">動作<br>' + en('have a dog') + ' ' + en('like cats') + '</td></tr>' +
      '<tr><td>怎麼 變 出來</td><td>' + en('You are happy.') + '<br>➜ ' + en('Are you happy?') + '<br>are 跳 到 最 前面</td><td>' + en('You have a dog.') + '<br>➜ ' + en('Do you have a dog?') + '<br>前面 多 一個 Do</td></tr>' +
      '<tr><td>✅ 回答</td><td>' + en('Yes, I am.') + '</td><td>' + en('Yes, I do.') + '</td></tr>' +
      '<tr><td>❌ 回答</td><td>' + en('No, I’m not.') + '</td><td>' + en('No, I don’t.') + '</td></tr></table>', ms: 2500 },
    { h: '💡 口訣：<b>Are 問 ➜ am 答</b>；<b>Do 問 ➜ do 答</b>（問 什麼 就 用 什麼 回答）' },
    { h: '💡 Yes, I am. 最後 <b>不 可以</b> 縮寫 成 I’m（劍橋：句子 最 後面 不 用 縮寫）', say: 'Yes, I am.' },
    { h: src('Cambridge Dictionary：Contractions（We don’t use affirmative contractions at the end of clauses）', C1, 1) }] };

  /* 第 6 點 (2)：直述句 ➜ 問句（am／is／are 跳 到 最 前面）*/
  var QS = [['I', 'Am I happy?', '我 快樂 嗎？'], ['You', 'Are you happy?', '你 快樂 嗎？'], ['He', 'Is he happy?', '他 快樂 嗎？'], ['She', 'Is she happy?', '她 快樂 嗎？'],
    ['Emma', 'Is Emma happy?', 'Emma 快樂 嗎？'], ['YDad', 'Is your father happy?', '你的 爸爸 快樂 嗎？'], ['It', 'Is it happy?', '牠 快樂 嗎？']];
  var lowS = function (k) { var s = SJ[k][0](); s.forEach(function (x) { if (x.en !== 'I' && x.en !== 'Emma') x.en = x.en.charAt(0).toLowerCase() + x.en.slice(1); }); return s; };
  B.push({ type: 'cmp', title: '❓ 變 問句：am／is／are 跳 到 最 前面', gx: [['❓ 問句 魔法', 'qmagic'], ['📋 統整 表', 'qtab']],
    mg: QS.map(function (q) { var st = plain(row(q[0], [t('happy', '', ''), DOT()])); return [st, q[1], q[2]]; }),
    rows: QS.map(function (q) { var b = SJ[q[0]][1]; return [kw(t(b.charAt(0).toUpperCase() + b.slice(1), '', '🟰'))].concat(lowS(q[0]), [t('happy', '快樂的', '😄'), t('?', '嗎？', '', { tight: 1 })]); }) });
  QS.forEach(function (q) { SAY.push(plain(row(q[0], [t('happy', '', ''), DOT()])), q[1]); });
  GXD.qtab = { t: '📋 統整：直述句 ➜ 問句', s: [{ h: '<table><tr><th>直述句</th><th>➜</th><th>問句</th><th>中文</th></tr>' + QS.map(function (q) {
    var st = plain(row(q[0], [t('happy', '', ''), DOT()])); return '<tr><td>' + en(st) + '</td><td>➜</td><td class="y">' + en(q[1]) + '</td><td>' + q[2] + '</td></tr>'; }).join('') + '</table>', ms: 2000 },
    { h: '💡 I 永遠 大寫：' + en('Am I happy?') + '　名字 也 大寫：' + en('Is Emma happy?') + '　其他 變 小寫：He ➜ ' + en('Is he happy?') }] };

  /* 第 6 點 (3)：否定（一個 主詞 一頁）＋ 統整 */
  var NG = [
    ['I', ['I am not happy.', "I'm not happy."], '我 不 快樂。', 'I am not 只 有 一種 縮寫：I’m not（沒有 I amn’t）'],
    ['You', ['You are not happy.', "You're not happy.", "You aren't happy."], '你 不 快樂。'],
    ['He', ['He is not happy.', "He's not happy.", "He isn't happy."], '他 不 快樂。'],
    ['She', ['She is not happy.', "She's not happy.", "She isn't happy."], '她 不 快樂。'],
    ['Emma', ['Emma is not happy.', "Emma isn't happy."], 'Emma 不 快樂。', '名字 後面：說 isn’t 比較 常見（劍橋）'],
    ['YDad', ['Your father is not happy.', "Your father isn't happy."], '你的 爸爸 不 快樂。', '名詞 後面：說 isn’t 比較 常見（劍橋）'],
    ['It', ['It is not big.', "It's not big.", "It isn't big."], '它（牠）不 大。', 'it ＝ 東西（它）或 動物（牠）']
  ];
  var tok = function (s) {   /* 一句 英文 ➜ 字卡 的 字（逐字 中文）*/
    var Z = { I: '我', You: '你', He: '他', She: '她', Emma: 'Emma', Your: '你的', father: '爸爸', It: '它（牠）', am: '', is: '', are: '', not: '不', happy: '快樂的', big: '大的', "isn't": '不是', "aren't": '不是', "'m": '', "'s": '', "'re": '',
      do: '', does: '', "don't": '沒有', "doesn't": '沒有', have: '養', a: '一隻', dog: '狗' };
    var o = []; s.replace(/\.$/, '').split(' ').forEach(function (w) {
      var m = /^(I|You|He|She|It)('m|'s|'re)$/.exec(w);
      if (m) { o.push(t(m[1], Z[m[1]], '', { hl: HL[m[1] === 'I' ? 'I' : m[1].toLowerCase()] || 'wg' }), CT(m[2], '')); return; }
      var hl = { I: HL.I, You: HL.you, He: HL.he, She: HL.she, Emma: HL.she, father: HL.he, It: 'wg' }[w];
      var x = t(w, Z[w] !== undefined ? Z[w] : w, '', hl ? { hl: hl } : null); if (/^(not|isn't|aren't|don't|doesn't|'m|'s|'re)$/.test(w)) x = kw(x);
      /* 第七十五次 第 5、8 點：not 的 o 紅色（＝ 縮寫 時 不見 的 o）；not、n’t 和 下面 的「不」「沒有」一起 用 紅框 框 起來 */
      if (w === 'not') x.ri = 'o'; if (/^(not|isn't|aren't|don't|doesn't)$/.test(w)) x.hl = (x.hl ? x.hl + ' ' : '') + 'ngf'; o.push(x); });
    /* not 前面 的 am／is／are ＝ 中文 空白；not 一個 字 ＝ 不 是（這一頁 的 意思）*/
    o.forEach(function (x, n) { if (x.en === 'not' && o[n + 1] && /happy|big/.test(o[n + 1].en)) x.zh = '不'; });
    o.push(DOT()); return o; };
  NG.forEach(function (n) {
    B.push({ type: 'cmp', title: '🚫 否定：' + (n[0] === 'YDad' ? 'Your father' : n[0]) + '　' + n[2], gxs: { g: 'neg', lb: n[0] === 'YDad' ? 'Your father' : n[0] }, gx: [['🔬 哪一個 常用？', 'neg-ev']], rows: n[1].map(tok) });
    SAY.push.apply(SAY, n[1]);
  });
  B.push({ type: 'cmp', title: '🚫 否定 統整：說話 最 常 用 的', gxs: { g: 'neg', lb: '📋 統整' }, gx: [['🔬 哪一個 常用？', 'neg-ev']],
    rows: ["I'm not happy.", "You're not happy.", "He's not happy.", "She's not happy.", "Emma isn't happy.", "Your father isn't happy.", "It's not big."].map(tok) });
  GXD['neg-ev'] = { t: '🔬 is not 要 說 isn’t 還是 ’s not？', s: [
    { h: '劍橋 字典：「She is not ➜ she isn’t 或 she’s not（兩種 都 對）」', say: "She isn't. She's not." },
    { h: '「I am not is only contracted to I’m not.」＝ I am not 只 有 <b>I’m not</b> 一種', say: "I'm not." },
    { h: '「The isn’t／aren’t contractions are more common after nouns.」<br>＝ <b>名字、名詞</b> 後面（Emma、your father、the cakes）➜ <b>isn’t／aren’t</b> 比較 常見', say: "Emma isn't happy." },
    { h: '「The ’s／’re not contractions are more common after pronouns.」<br>＝ <b>I you he she it</b> 後面 ➜ <b>’s not／’re not</b> 比較 常見', say: "He's not happy." },
    { h: '<table><tr><th>主詞</th><th>比較 常見</th><th>也 對</th></tr><tr><td>I</td><td class="y">I’m not</td><td>—</td></tr><tr><td>you</td><td class="y">you’re not</td><td>you aren’t</td></tr><tr><td>he／she／it</td><td class="y">he’s not</td><td>he isn’t</td></tr><tr><td>Emma、your father</td><td class="y">Emma isn’t</td><td>Emma is not</td></tr></table>', ms: 2200 },
    { h: '📊 百分比：老師 問 的「幾 %」——劍橋 只 寫「比較 常見」，沒有 寫 數字；有 數字 的 研究（Biber 等 1999《Longman Grammar of Spoken and Written English》）是 一本 書，<b>打不開 原文 核對</b> ➜ 照 規則 不 寫 數字。' },
    { h: src('Cambridge Dictionary, English Grammar Today：Contractions', C1, 1) }] };

  /* 第 6 點 (4)：do／does 的 否定（跟 be 的 否定 比）＋ 統整 */
  var DN = [
    ['I', ["I'm not happy.", 'I do not have a dog.', "I don't have a dog."]], ['You', ["You're not happy.", 'You do not have a dog.', "You don't have a dog."]],
    ['He', ["He's not happy.", 'He does not have a dog.', "He doesn't have a dog."]], ['She', ["She's not happy.", 'She does not have a dog.', "She doesn't have a dog."]],
    ['Emma', ["Emma isn't happy.", 'Emma does not have a dog.', "Emma doesn't have a dog."]], ['YDad', ["Your father isn't happy.", 'Your father does not have a dog.', "Your father doesn't have a dog."]],
    ['It', ["It's not big.", 'It does not have a dog.', "It doesn't have a dog."]]
  ];
  DN.forEach(function (n) {
    var lb = n[0] === 'YDad' ? 'Your father' : n[0];
    B.push({ type: 'cmp', title: '🚫 ' + lb + '：' + (/^(I|You)$/.test(n[0]) ? 'not ⚖️ don’t' : 'not ⚖️ doesn’t'), gxs: { g: 'dneg', lb: lb }, eq3: 1, gx: [['⚖️ 什麼 時候 用 do／does？', 'dodoes']], rows: n[1].map(tok) });
    SAY.push.apply(SAY, n[1]);
  });
  B.push({ type: 'cmp', title: '🚫 don’t ⚖️ doesn’t 統整', gxs: { g: 'dneg', lb: '📋 統整' }, gx: [['⚖️ 什麼 時候 用 do／does？', 'dodoes']],
    rows: ["I don't have a dog.", "You don't have a dog.", "He doesn't have a dog.", "She doesn't have a dog.", "Emma doesn't have a dog.", "Your father doesn't have a dog.", "It doesn't have a dog."].map(tok) });
  GXD.dodoes = { t: '⚖️ not ／ don’t ／ doesn’t', s: [
    { h: '<table><tr><th></th><th>🟰 心情、外表、身分</th><th>🤲 動作（have、like…）</th></tr>' +
      '<tr><td>I</td><td>' + en('I’m not happy.') + '</td><td class="y">' + en('I don’t have a dog.') + '</td></tr>' +
      '<tr><td>you</td><td>' + en('You’re not happy.') + '</td><td class="y">' + en('You don’t have a dog.') + '</td></tr>' +
      '<tr><td>he／she／it／Emma</td><td>' + en('He’s not happy.') + '</td><td class="y">' + en('He doesn’t have a dog.') + '</td></tr></table>', ms: 2600 },
    { h: '💡 動作 的 句子：I、you ➜ <b>don’t</b>；he、she、it、一個 人 的 名字 ➜ <b>doesn’t</b>', say: "I don't. He doesn't." },
    { h: '💡 don’t ＝ do n<span class="ri">o</span>t　doesn’t ＝ does n<span class="ri">o</span>t（o 不見 ➜ ’）' },
    { h: '⭐ doesn’t 是 五年級 以後 才 學 的（課本 第四課 只 學 I don’t），今天 先 認識 就好' }] };

  /* ════ 第 7 點：統整（一個 主詞 一頁）＋ 替換字（精華 10／更多 ≧ 20）＋ 🎰 拉霸機 ════ */
  /* 第七十三次 老師 第 7 點（2026-12-06 第二次 說明）：五類 替換字 全部「照 使用 次數 從 高 到 低」排（#1 ＝ 最 常用）。
     🏠 房間「in the ___」、🗺️ 地點「at ___」、🌍 國家「in ___」＝ Google Books Ngram（美國 英文 2019 版，2015～2019 平均，每 百萬 個 詞 幾 次）；
     🏃 動作 ＝ SUBTLEX-US（美國 電影 電視 字幕，口語；Brysbaert & New 2009）；⭐ 角色 ＝ 全球 最 賣座 系列 的 金額（Wikipedia）。
     數字 ＝ 下面 FQ（量 的 程式：scratchpad 查 完 直接 寫 進 來）；證據 視窗 `w-ev` 有 長條圖＋網址 */
  var pairs = function (a, ic) { var o = []; for (var n = 0; n < a.length; n += 2) o.push([a[n], a[n + 1], ic ? ic[n / 2] || '' : '']); return o; };
  mkSub('rm7', '房間', [["kitchen", "廚房", "🍳", "#1"], ["living room", "客廳", "🛋️", "#2"], ["garden", "花園", "🌷", "#3"], ["hallway", "走廊", "🚪", "#4"], ["bathroom", "浴室", "🛁", "#5"], ["basement", "地下室", "🪜", "#6"], ["yard", "院子", "🌳", "#7"], ["bedroom", "臥室", "🛏️", "#8"], ["dining room", "飯廳", "🍽️", "#9"], ["garage", "車庫", "🚗", "#10"]],
    [["backyard", "後院", "🏡", "#11"], ["closet", "衣櫥", "👕", "#12"], ["attic", "閣樓", "🏚️", "#13"], ["cellar", "地窖", "🍷", "#14"], ["nursery", "嬰兒房", "🍼", "#15"], ["den", "小 起居室", "📺", "#16"], ["pantry", "食物 儲藏室", "🥫", "#17"], ["family room", "家庭 起居室", "🛋️", "#18"], ["guest room", "客房", "🛌", "#19"], ["laundry room", "洗衣間", "🧺", "#20"], ["playroom", "遊戲室", "🧸", "#21"]]);
  mkSub('pl7', '日常 地點', [["at home", "在 家", "🏠", "#1"], ["at school", "在 學校", "🏫", "#2"], ["at the hospital", "在 醫院", "🏥", "#3"], ["at the airport", "在 機場", "✈️", "#4"], ["at the hotel", "在 飯店", "🏨", "#5"], ["at the station", "在 車站", "🚉", "#6"], ["at the beach", "在 海邊", "🏖️", "#7"], ["at the store", "在 商店", "🏪", "#8"], ["at the restaurant", "在 餐廳", "🍽️", "#9"], ["at the park", "在 公園", "🌳", "#10"]],
    [["at the library", "在 圖書館", "📚", "#11"], ["at the market", "在 市場", "🧺", "#12"], ["at the farm", "在 農場", "🐄", "#13"], ["at the gym", "在 體育館", "🏀", "#14"], ["at the mall", "在 購物中心", "🛍️", "#15"], ["at the museum", "在 博物館", "🏛️", "#16"], ["at the pool", "在 游泳池", "🏊", "#17"], ["at the theater", "在 劇院", "🎭", "#18"], ["at the zoo", "在 動物園", "🦁", "#19"], ["at the bus stop", "在 公車站", "🚏", "#20"], ["at the supermarket", "在 超市", "🛒", "#21"], ["at the movies", "在 電影院", "🎬", "#22"], ["at the bakery", "在 麵包店", "🥐", "#23"], ["at the stadium", "在 體育場", "🏟️", "#24"], ["at the bookstore", "在 書店", "📖", "#25"], ["at the playground", "在 遊樂場", "🛝", "#26"], ["at the dentist", "在 牙醫 診所", "🦷", "#27"], ["at the convenience store", "在 便利商店（7-11）", "🏪", "#28"], ["at the night market", "在 夜市", "🏮", "#29"]]);
  mkSub('ac7', '正在 做', [["talking", "說話", "💬", "#1"], ["thinking", "想", "🤔", "#2"], ["working", "工作", "🔨", "#3"], ["waiting", "等", "⏳", "#4"], ["running", "跑步", "🏃", "#5"], ["playing", "玩", "🧸", "#6"], ["sitting", "坐著", "🪑", "#7"], ["walking", "走路", "🚶", "#8"], ["reading", "讀書", "📖", "#9"], ["eating", "吃東西", "🍙", "#10"]],
    [["sleeping", "睡覺", "😴", "#11"], ["writing", "寫字", "✏️", "#12"], ["dancing", "跳舞", "💃", "#13"], ["drinking", "喝東西", "🥤", "#14"], ["laughing", "笑", "😂", "#15"], ["helping", "幫忙", "🤝", "#16"], ["singing", "唱歌", "🎤", "#17"], ["shopping", "買東西", "🛍️", "#18"], ["painting", "畫畫（顏料）", "🎨", "#19"], ["cooking", "煮飯", "🍳", "#20"], ["cleaning", "打掃", "🧹", "#21"], ["learning", "學習", "🧠", "#22"], ["swimming", "游泳", "🏊", "#23"], ["studying", "念書", "📚", "#24"], ["smiling", "微笑", "😊", "#25"], ["drawing", "畫畫", "🖍️", "#26"], ["jumping", "跳", "🦘", "#27"]]);
  mkSub('ct7', '國家', [["America", "美國", FLAG("America"), "#1"], ["China", "中國", FLAG("China"), "#2"], ["England", "英格蘭（英國）", FLAG("England"), "#3"], ["France", "法國", FLAG("France"), "#4"], ["India", "印度", FLAG("India"), "#5"], ["Germany", "德國", FLAG("Germany"), "#6"], ["Japan", "日本", FLAG("Japan"), "#7"], ["Mexico", "墨西哥", FLAG("Mexico"), "#8"], ["Canada", "加拿大", FLAG("Canada"), "#9"], ["Italy", "義大利", FLAG("Italy"), "#10"]],
    [["Egypt", "埃及", FLAG("Egypt"), "#11"], ["Israel", "以色列", FLAG("Israel"), "#12"], ["Russia", "俄羅斯", FLAG("Russia"), "#13"], ["Vietnam", "越南", FLAG("Vietnam"), "#14"], ["Australia", "澳洲", FLAG("Australia"), "#15"], ["Spain", "西班牙", FLAG("Spain"), "#16"], ["Brazil", "巴西", FLAG("Brazil"), "#17"], ["Ireland", "愛爾蘭", FLAG("Ireland"), "#18"], ["Turkey", "土耳其", FLAG("Turkey"), "#19"], ["Korea", "韓國", FLAG("Korea"), "#20"], ["the Philippines", "菲律賓", FLAG("the Philippines"), "#21"], ["Greece", "希臘", FLAG("Greece"), "#22"], ["Argentina", "阿根廷", FLAG("Argentina"), "#23"], ["Sweden", "瑞典", FLAG("Sweden"), "#24"], ["Indonesia", "印尼", FLAG("Indonesia"), "#25"], ["Thailand", "泰國", FLAG("Thailand"), "#26"], ["Taiwan", "台灣", FLAG("Taiwan"), "#27"], ["Singapore", "新加坡", FLAG("Singapore"), "#28"], ["New Zealand", "紐西蘭", FLAG("New Zealand"), "#29"]]);
  mkSub('ch7', '最愛 角色', [["Pikachu", "皮卡丘", "⚡", "#1"], ["Mickey Mouse", "米奇", "🐭", "#2"], ["Winnie the Pooh", "小熊維尼", "🐻", "#3"], ["Anpanman", "麵包超人", "🍞", "#4"], ["Barbie", "芭比", "👗", "#5"], ["Harry Potter", "哈利波特", "🧙", "#6"], ["Hello Kitty", "凱蒂貓", "🎀", "#7"], ["Batman", "蝙蝠俠", "🦇", "#8"], ["Spider-Man", "蜘蛛人", "🕷️", "#9"], ["Optimus Prime", "柯博文", "🤖", "#10"]],
    [["Naruto", "鳴人", "🍥", "#11"], ["Lightning McQueen", "閃電麥坤", "🏎️", "#12"], ["Bugs Bunny", "兔巴哥", "🐰", "#13"], ["SpongeBob", "海綿寶寶", "🧽", "#14"], ["Woody", "胡迪", "🤠", "#15"], ["Simba", "辛巴", "🦁", "#16"], ["Dora", "朵拉", "🎒", "#17"], ["Pac-Man", "小精靈", "🟡", "#18"], ["Snoopy", "史努比", "🐶", "#19"], ["Elsa", "艾莎", "❄️", "#20"], ["Mario", "瑪利歐", "🍄", "#21"], ["Stitch", "史迪奇", "👽", "#22"]]);
  var FQ = {"rm": [["kitchen", 9.5], ["living room", 3.86], ["garden", 3.79], ["hallway", 2.79], ["bathroom", 2.65], ["basement", 2.58], ["yard", 1.9], ["bedroom", 1.58], ["dining room", 1.24], ["garage", 1.19], ["backyard", 1.16], ["closet", 1.16], ["attic", 0.86], ["cellar", 0.56], ["nursery", 0.37], ["den", 0.35], ["pantry", 0.34], ["family room", 0.23], ["guest room", 0.18], ["laundry room", 0.14], ["playroom", 0.09]], "pl": [["at home", 33.46], ["at school", 8.58], ["at the hospital", 3.35], ["at the airport", 2.1], ["at the hotel", 1.86], ["at the station", 1.35], ["at the beach", 1.18], ["at the store", 0.91], ["at the restaurant", 0.9], ["at the park", 0.81], ["at the library", 0.77], ["at the market", 0.63], ["at the farm", 0.63], ["at the gym", 0.6], ["at the mall", 0.48], ["at the museum", 0.47], ["at the pool", 0.4], ["at the theater", 0.38], ["at the zoo", 0.27], ["at the bus stop", 0.25], ["at the supermarket", 0.23], ["at the movies", 0.2], ["at the bakery", 0.17], ["at the stadium", 0.14], ["at the bookstore", 0.11], ["at the playground", 0.1], ["at the dentist", 0.07], ["at the convenience store", 0.04], ["at the night market", 0.01]], "ac": [["talking", 497.75], ["thinking", 281.43], ["working", 250.49], ["waiting", 211.12], ["running", 157.92], ["playing", 147.35], ["sitting", 94.39], ["walking", 75.02], ["reading", 61.43], ["eating", 60.82], ["sleeping", 59.35], ["writing", 55.92], ["dancing", 54.39], ["drinking", 52.65], ["laughing", 52.29], ["helping", 50.75], ["singing", 44.73], ["shopping", 30.0], ["painting", 29.2], ["cooking", 25.63], ["cleaning", 22.69], ["learning", 20.31], ["swimming", 19.98], ["studying", 19.35], ["smiling", 17.2], ["drawing", 16.02], ["jumping", 14.27]], "ct": [["America", 21.66], ["China", 16.14], ["England", 11.89], ["France", 11.73], ["India", 11.09], ["Germany", 9.81], ["Japan", 8.33], ["Mexico", 7.14], ["Canada", 6.17], ["Italy", 5.92], ["Egypt", 5.62], ["Israel", 5.55], ["Russia", 5.39], ["Vietnam", 4.8], ["Australia", 4.57], ["Spain", 4.41], ["Brazil", 4.31], ["Ireland", 3.08], ["Turkey", 2.61], ["Korea", 2.57], ["the Philippines", 2.18], ["Greece", 2.11], ["Argentina", 1.92], ["Sweden", 1.9], ["Indonesia", 1.88], ["Thailand", 1.64], ["Taiwan", 1.61], ["Singapore", 1.43], ["New Zealand", 1.41]], "ch": [["Pikachu（Pokémon）", 130.7], ["Mickey Mouse（Mickey Mouse & Friends）", 61.2], ["Winnie the Pooh（Winnie-the-Pooh）", 50.2], ["Anpanman（Anpanman）", 38.4], ["Barbie（Barbie）", 36.3], ["Harry Potter（Wizarding World）", 35.1], ["Hello Kitty（Hello Kitty）", 33.5], ["Batman（Batman）", 29.9], ["Spider-Man（Spider-Man）", 26.8], ["Optimus Prime（Transformers）", 25], ["Naruto（Naruto）", 22.8], ["Lightning McQueen（Cars）", 21.5], ["Bugs Bunny（Looney Tunes）", 17.46], ["SpongeBob（SpongeBob SquarePants）", 16.6], ["Woody（Toy Story）", 16], ["Simba（The Lion King）", 15.9], ["Dora（Dora the Explorer）", 15.8], ["Pac-Man（Pac-Man）", 15.43], ["Snoopy（Peanuts）", 14.4], ["Elsa（Frozen）", 13.9], ["Mario（Mario）", 9.74], ["Stitch（Lilo & Stitch）", 7.92]]};
  mkSub('nm7', '名字', [['Ken', 'Ken', '👦'], ['Wendy', 'Wendy', '👧'], ['Ben', 'Ben', '👦'], ['Amy', 'Amy', '👧'], ['Tom', 'Tom', '👦'], ['Lily', 'Lily', '👧'], ['Sam', 'Sam', '👦'], ['Mia', 'Mia', '👧'], ['Leo', 'Leo', '👦'], ['Anna', 'Anna', '👧']],
    [['Jack', 'Jack', '👦'], ['Lucy', 'Lucy', '👧'], ['Max', 'Max', '👦'], ['Emily', 'Emily', '👧'], ['Eric', 'Eric', '👦'], ['Grace', 'Grace', '👧'], ['Kevin', 'Kevin', '👦'], ['Judy', 'Judy', '👧'], ['Peter', 'Peter', '👦'], ['Sally', 'Sally', '👧']]);
  mkSub('nb7', '男生 名字', SUB.nm7.basic.concat(SUB.nm7.adv).filter(function (x) { return x[2] === '👦'; }));
  mkSub('ng7', '女生 名字', SUB.nm7.basic.concat(SUB.nm7.adv).filter(function (x) { return x[2] === '👧'; }));
  var PT = [['dog', '狗', '🐶'], ['cat', '貓', '🐱'], ['bird', '鳥', '🐦'], ['rabbit', '兔子', '🐰'], ['turtle', '烏龜', '🐢'], ['fish', '魚', '🐟'], ['hamster', '倉鼠', '🐹'], ['frog', '青蛙', '🐸'], ['duck', '鴨子', '🦆'], ['horse', '馬', '🐴'],
    ['pig', '豬', '🐷'], ['goat', '山羊', '🐐'], ['sheep', '綿羊', '🐑'], ['cow', '牛', '🐮'], ['chicken', '雞', '🐔'], ['mouse', '老鼠', '🐭'], ['monkey', '猴子', '🐵'], ['panda', '貓熊', '🐼'], ['lion', '獅子', '🦁'], ['tiger', '老虎', '🐯']];
  mkSub('pt7', '寵物、動物', PT.slice(0, 10), PT.slice(10));

  var IN = function () { return t('in', '在', ''); }, THE = function () { return t('the', '這間', ''); };
  var P7 = [
    ['I', 'I', 'nm7', '我'], ['You', 'You', 'nm7', '你'], ['He', 'He', 'nb7', '他'], ['She', 'She', 'ng7', '她'],
    ['Emma', 'Emma', null, 'Emma'], ['YDad', 'Your father', null, '你的 爸爸'], ['It', 'It', 'pt7', '牠'], ['CH', '最愛 角色', 'ch7', '']
  ];
  var subjOf = function (p) {   /* 主詞 ＋ 是（代名詞 縮寫、名字 不 縮寫）*/
    if (p[0] === 'CH') return [SL('ch7', SUB.ch7.basic[0]), BE('is')];
    if (p[0] === 'Emma' || p[0] === 'YDad') return row(p[0], []);
    return crow(p[0], []);
  };
  var pk = function (k, w) { var L = SUB[k].basic.concat(SUB[k].adv); return L.filter(function (x) { return x[0] === w; })[0] || L[0]; };
  /* 卡片 一 開始 的 字 ＝ 課本 學過 的（bedroom、reading、at home、Taiwan），替換字 照 次數 排 */
  var room0 = function () { return SL('rm7', pk('rm7', 'bedroom')); }, act0 = function () { return SL('ac7', pk('ac7', 'reading')); }, ct0 = function () { return SL('ct7', pk('ct7', 'Taiwan')); }, pl0 = function () { return SL('pl7', pk('pl7', 'at home')); };
  P7.forEach(function (p) {
    var first;
    if (p[0] === 'Emma' || p[0] === 'YDad') first = [t('This', '這', '👉'), BE('is')].concat(p[0] === 'Emma' ? [EMMA()] : [YOUR(), FATHER()], [DOT()]);
    else if (p[0] === 'It') first = crow('It', [t('my', '我的', ''), SL('pt7', SUB.pt7.basic[0]), DOT()]);
    else if (p[0] === 'CH') first = [t('This', '這', '👉'), BE('is'), SL('ch7', SUB.ch7.basic[0]), DOT()];
    else first = crow(p[0], [SL(p[2], SUB[p[2]].basic[0]), DOT()]);
    var R = [first, subjOf(p).concat([IN(), THE(), room0(), DOT()]), subjOf(p).concat([act0(), IN(), THE(), room0(), DOT()]), subjOf(p).concat([act0(), pl0(), DOT()]), subjOf(p).concat([act0(), IN(), ct0(), DOT()])];
    R.forEach(function (r) { r.forEach(function (x) { if (/^(am|is|are|'m|'s|'re)$/.test(x.en) && r.indexOf(x) > 0 && r.some(function (y) { return y.slot === 'ac7'; })) x.zh = '正在'; }); });
    var sl = (p[2] ? [p[2]] : []).filter(function (k) { return k !== 'ch7'; }).concat(p[0] === 'CH' ? ['ch7'] : [], ['rm7', 'pl7', 'ac7', 'ct7']);
    var TB = { nm7: '🙂 名字', nb7: '👦 名字', ng7: '👧 名字', pt7: '🐾 動物', ch7: '⭐ 角色', rm7: '🏠 房間', pl7: '🗺️ 地點', ac7: '🏃 動作', ct7: '🌍 國家' };
    B.push({ type: 'cmp', title: '🧩 統整：' + p[1], gxs: { g: 'tz7', lb: p[1] }, gx: [['📚 出處', 'w-ev']], slots: sl, tabs: sl.map(function (k) { return [k, TB[k]]; }), rows: R });
    /* 語音：精華＋更多 替換字 的 每 一句 */
    var sub0 = function (r, k, w) { return r.map(function (x) { return x.slot === k ? Object.assign({}, x, { en: w[0] }) : x; }); };
    var each = function (r, ks) { var L = [r]; ks.forEach(function (k) { var o = []; L.forEach(function (rr) { if (!rr.some(function (x) { return x.slot === k; })) { o.push(rr); return; } SUB[k].basic.forEach(function (w) { o.push(sub0(rr, k, w)); }); }); L = o; }); return L; };
    /* 語音 檔 不 可以 太 多（repo 會 太 大）：一次 只 換 一種 替換字 的 句子 先 做好（其他 組合 ＝ 平板 自己 的 聲音）*/
    /* 第七十六次 老師 4：「更多」的 字 也 做 美式 語音（以前 只 做 精華 10 個）*/
    R.forEach(function (r) { SAY.push(plain(r)); sl.forEach(function (k) { if (!r.some(function (x) { return x.slot === k; })) return; SUB[k].basic.concat(SUB[k].adv).forEach(function (w) { SAY.push(plain(sub0(r, k, w))); }); }); });
  });
  /* 第七十三次 老師 第 7 點：每 一類 的 證據（SUBTLEX-US 原始 資料 下載 下來 查 的 數字，2026-12-06）*/
  var SXU = 'https://www.ugent.be/pp/experimentele-psychologie/en/research/documents/subtlexus';
  var bars = function (L, zh) { var mx = Math.max.apply(null, L.map(function (x) { return x[1]; }));
    return '<div class="fqb">' + L.map(function (x) { return '<div><b>' + x[0] + '</b><i style="width:' + Math.max(2, Math.round(x[1] / mx * 100)) + '%"></i><em>' + x[1] + '</em></div>'; }).join('') + '</div>'; };
  var NGU = 'https://books.google.com/ngrams/', NGJ = function (q) { return 'https://books.google.com/ngrams/graph?content=' + encodeURIComponent(q) + '&year_start=2015&year_end=2019&corpus=en-US-2019&smoothing=0'; };
  GXD['w-ev'] = { t: '📚 替換字 為什麼 這樣 排？', s: [
    { h: '🏆 每 一類 都 照「<b>真的 被 用 了 幾 次</b>」從 高 排到 低：<b>#1 ＝ 最 常用</b>。數字 ＝ 每 <b>一百萬 個 字</b> 裡 出現 幾 次（角色 ＝ 賺 了 幾 億 美元）' },
    { h: '🏠 房間：查 學生 要 說 的 整句 片語「<span class="en">in the ___</span>」' + bars(FQ.rm) +
      '<span class="sm">📚 出處：Google Books Ngram（Google 圖書 美國 英文 2019 版，2015～2019 年 平均）　✅ 打開 查 過（2026-12-06）<br><a href="' + NGJ('in the kitchen,in the living room,in the bedroom') + '" target="_blank" rel="noopener">' + NGU + '</a><br>' +
      '⚠ 不 放：in the study（大多 是「在 這個 研究 裡」）、in the hall（大多 是 大禮堂）、balcony／porch（要 說 on the，不是 in the）</span>' },
    { h: '🗺️ 日常 地點：查「<span class="en">at ___</span>」' + bars(FQ.pl) +
      '<span class="sm">📚 出處：Google Books Ngram（同上）<br><a href="' + NGJ('at home,at school,at the park') + '" target="_blank" rel="noopener">' + NGU + '</a><br>⚠ 不 放：at work、at the office、at the bank（大人 的）、at church、at the temple（宗教）、at the party（不是 地方）</span>' },
    { h: '🏃 動作：一 個 字 ➜ 查「說話」的 資料（美國 電影、電視 字幕 5,100 萬 字，比 書本 更 像 每天 說 的 話）' + bars(FQ.ac) +
      '<br>' + src('Brysbaert & New（2009）SUBTLEX-US，Behavior Research Methods 41(4)（原始 資料 下載 下來 查）', SXU, 1) +
      '<span class="sm">⚠ 不 放：going、doing、looking（後面 一定 還要 接 字）、crying（只 放 正向 的）</span>' },
    { h: '🌍 國家：查「<span class="en">in ___</span>」' + bars(FQ.ct) +
      '<span class="sm">📚 出處：Google Books Ngram（同上）<br><a href="' + NGJ('in America,in China,in Taiwan') + '" target="_blank" rel="noopener">' + NGU + '</a><br>' +
      '⚠ 為什麼 不 用 字幕：字幕 常 把 大寫 I 看成 小寫 l（Italy ➜ ltaly），Italy、India 會 被 算 太少；Africa 是 洲 不 放。卡片 一 開始 用 我們 的 Taiwan（第 27 名）</span>' },
    { h: '⭐ 最愛 角色：全世界 最 受歡迎 ＝ 全球 最 賣座 的 系列（電影、卡通、玩具、遊戲 加 起來，單位 ＝ 十億 美元）' + bars(FQ.ch) + '<br>' + src('Wikipedia：List of highest-grossing media franchises', W2, 1) +
      '<span class="sm">⚠ 只 放 有 一個 主角 的 系列（Star Wars、Call of Duty 這種 沒有 單 一 主角 或 不 適合 小學生 的 不 放）</span>' },
    { h: '⚠ 要 誠實 說 的 地方：① 書本 和 字幕 都 是 美國 的 英文，不是 台灣 小學生 的 調查（找不到 台灣 小學生 的 研究）② 一 個 字 有 好幾 個 意思 會 一起 算（store 也是「存」）③ 角色 是「全世界 賣 最 多」，不是「最 喜歡」的 問卷' },
    { h: '🔊 精華 和「更多」的 字 都 有 先 做好 的 美式 語音（一次 換 一種 替換字 的 句子）' }] };

  /* 🎰 句型 拉霸機（全部 都是 好事、好笑）*/
  /* 老師 2026-12-06：拉霸機 ＝ 四種 關鍵字（A 人物、C 動作、B 地點〔房間 in the／日常 地點 at〕、D 國家），每 一類 用 排名 前 10 名；
     小字（is、in the、at、in）＝ 不 強調。句子 組合 太 多（2 萬 多 句）➜ 用 平板 自己 的 聲音 唸 */
  var top = function (k) { return SUB[k].basic.map(function (x) { return [x[0], x[1], x[2]]; }); };
  /* 第 5 格 ＝ 小字 每 一個 字 的 中文（in ＝ 在、the ＝ 這間／這個／這條；老師 這 一課 the 在 句子 裡 ＝ 這間）*/
  var THE = { garden: '這個', hallway: '這條', yard: '這個', airport: '這個', station: '這個', beach: '這個', park: '這個' };
  var RB = top('rm7').map(function (x) { return [x[0], x[1], x[2], 'in the', ['在', THE[x[0]] || '這間']]; }).concat(top('pl7').map(function (x) {
    var m = /^(at(?: the)?) (.+)$/.exec(x[0]); return [m[2], x[1].replace(/^在 /, ''), x[2], m[1], m[1] === 'at' ? ['在'] : ['在', THE[m[2]] || '這間']]; }));
  var RD = top('ct7'); if (!RD.some(function (x) { return x[0] === 'Taiwan'; })) RD.push(pk('ct7', 'Taiwan').slice(0, 3));
  B.push({ type: 'show', fn: 'gxslot', kind: '🎰 句型 拉霸機', reel: [top('ch7'), top('ac7'), RB, RD],
    /* 2026-12-06 第七十四次 老師 6：上方 標題 ＝ 主角 動作 地點 國家 */ cols: [{ r: 0, lb: '主角' }, { w: 'is', z: '正在' }, { r: 1, lb: '動作' }, { r: 2, lb: '地點' }, { w: 'in', z: '在' }, { r: 3, lb: '國家' }], lines: [] });

  /* ════ 第 8 點：小心 陷阱 ➜ 🔍 找碴 大師（錯 的 英文 不 唸；找到 以後 唸 對 的）════ */
  var SPOT = [
    { w: ['I', 'in', 'bedroom.'], err: [[0, 'I 後面 少 了 ’m（我 是）'], [2, 'bedroom 前面 少 了 the']], ok: ['I’m', 'in', 'the', 'bedroom.'], g: [0, 2], zh: '我 在 臥室。' },
    { w: ['Im', 'in', 'bedroom.'], err: [[0, 'Im 少 了 ’：要 寫 I’m'], [2, 'bedroom 前面 少 了 the']], ok: ['I’m', 'in', 'the', 'bedroom.'], g: [0, 2], zh: '我 在 臥室。' },
    { w: ['I’m', 'in', 'bedroom.'], err: [[2, 'bedroom 前面 少 了 the']], ok: ['I’m', 'in', 'the', 'bedroom.'], g: [2], zh: '我 在 臥室。' },
    { w: ['i’m', 'in', 'the', 'bedroom.'], err: [[0, 'I（我）永遠 大寫']], ok: ['I’m', 'in', 'the', 'bedroom.'], g: [0], zh: '我 在 臥室。' },
    { w: ['I’m', 'in', 'the', 'Bedroom.'], err: [[3, 'bedroom 不是 名字，不 大寫']], ok: ['I’m', 'in', 'the', 'bedroom.'], g: [3], zh: '我 在 臥室。' },
    { w: ['I’m', 'in', 'the', 'bed room.'], err: [[3, 'bedroom 是 一個 字，中間 不 空格']], ok: ['I’m', 'in', 'the', 'bedroom.'], g: [3], zh: '我 在 臥室。' },
    { w: ['I’m', 'in', 'the', 'bedroom'], err: [[3, '句子 最後 要 有 句點 .']], ok: ['I’m', 'in', 'the', 'bedroom.'], g: [3], zh: '我 在 臥室。' },
    { w: ['He', 'are', 'in', 'the', 'kitchen.'], err: [[1, 'He 要 配 is（He’s）']], ok: ['He’s', 'in', 'the', 'kitchen.'], g: [0], zh: '他 在 廚房。' },
    { w: ['Where', 'are', 'you.'], err: [[2, '問 問題 最後 是 ?']], ok: ['Where', 'are', 'you?'], g: [2], zh: '你 在 哪裡？' },
    { w: ['Do', 'you', 'have', 'a', 'dog?', 'Yes,', 'I', 'am.'], err: [[7, 'Do 問 ➜ do 答：Yes, I do.']], ok: ['Do', 'you', 'have', 'a', 'dog?', 'Yes,', 'I', 'do.'], g: [7], zh: '你 養 狗 嗎？是的，我 有。' },
    { w: ['I', 'have', 'turtle.'], err: [[2, 'turtle 前面 少 了 a（一隻）']], ok: ['I', 'have', 'a', 'turtle.'], g: [2, 3], zh: '我 養 一隻 烏龜。' },
    { w: ['she’s', 'in', 'the', 'living', 'room'], err: [[0, '句子 第一個 字母 大寫'], [4, '句子 最後 要 有 句點 .']], ok: ['She’s', 'in', 'the', 'living', 'room.'], g: [0, 4], zh: '她 在 客廳。' }
  ];
  SPOT.forEach(function (r) { SAY.push(r.ok.join(' ').replace(/’/g, "'")); });
  /* 量 一下：每 一關 的 錯 的 位置 都 在 句子 裡、對 的 句子 跟 錯 的 不 一樣 */
  SPOT.forEach(function (r, n) { r.err.forEach(function (e) { if (e[0] >= r.w.length) throw new Error('找碴 第 ' + (n + 1) + ' 關 錯 的 位置 不 對'); }); if (r.ok.join(' ') === r.w.join(' ')) throw new Error('找碴 第 ' + (n + 1) + ' 關 沒有 錯'); });
  var SPOTC = { type: 'show', fn: 'gxspot', kind: '🔍 找碴 大師', rounds: SPOT, lines: [] };

  /* ════ 第 2 點：the ＝ 這（說明／比較／證據）════ */
  GXD['the-info'] = { t: '📖 the 是 什麼？', s: [
    { h: '<span class="big">' + en('the') + '</span>　＝ <b>這個／那個</b>（大家 都 知道 是 哪 一個）', say: 'the' },
    { h: '👉 ' + en('the kitchen') + '：說 的 是 <b>我們 家 的 那 一間</b> 廚房（不是 隨便 一間）', say: 'the kitchen' },
    { h: '🏠 課本：' + en('I’m in the kitchen.') + ' 我 在 （我們 家 這間）廚房。', say: "I'm in the kitchen." },
    { h: '🌞 全世界 只有 一個 的 東西 也 用 the：' + en('the sun') + '（太陽）' + en('the moon') + '（月亮）', say: 'the sun. the moon.' },
    { h: '🚪 教室 裡 大家 看得到 的：' + en('Close the door, please.') + '（請 關 門 ➜ 這 扇 門）', say: 'Close the door, please.' },
    { h: '🔊 the 有 兩 種 唸法：子音 前面 ' + en('the dog') + ' 唸「ㄉㄜ」；母音 前面 ' + en('the apple') + ' 唸「ㄉ一」', say: 'the dog. the apple.' }] };
  GXD['the-cmp'] = { t: '⚖️ a／an、the、this、that', s: [
    { h: '<table><tr><th>字</th><th>意思</th><th>什麼 時候 用</th><th>例子</th></tr>' +
      '<tr><td>' + en('a') + '</td><td>一個</td><td>隨便 一個、第一次 說</td><td>' + en('a dog') + '</td></tr>' +
      '<tr><td>' + en('an') + '</td><td>一個</td><td>後面 是 母音 的 聲音</td><td>' + en('an apple') + '</td></tr>' +
      '<tr><td class="y">' + en('the') + '</td><td class="y">這個／那個</td><td class="y">大家 都 知道 是 哪 一個</td><td class="y">' + en('the kitchen') + '</td></tr>' +
      '<tr><td>' + en('this') + '</td><td>這個</td><td>近的、手 摸得到 👇</td><td>' + en('this book') + '</td></tr>' +
      '<tr><td>' + en('that') + '</td><td>那個</td><td>遠的、要 用 手 指 👉</td><td>' + en('that bird') + '</td></tr></table>', ms: 2600 },
    { h: '🐶 ' + en('I have a dog.') + '（第一次 說：一隻 狗）➜ ' + en('The dog is cute.') + '（剛剛 說 的 那 一隻）', say: 'I have a dog. The dog is cute.' },
    { h: '👇 ' + en('this book') + '（我 手上 這 本）　👉 ' + en('that bird') + '（樹上 那 隻）', say: 'this book. that bird.' },
    { h: '💡 the 不 指 遠近，只 說「大家 知道 是 哪 一個」；this／that 才 分 近 和 遠' }] };
  GXD['the-ev'] = { t: '🔬 證據：the 為什麼 ＝ 這（那）個？', s: [
    { h: '劍橋 字典：「The before a noun shows that what is referred to is already known to the speaker, listener」<br>＝ the 放 在 名詞 前面，表示 <b>說 的 人、聽 的 人 都 知道 是 哪 一個</b>。' },
    { h: '「A/an … shows that what is referred to is not already known」＝ a／an ＝ 還 不 知道 是 哪 一個（隨便 一個）。' },
    { h: '「/ðiː/ before vowel sounds（the apple）、/ðə/ before consonant sounds（the team）」＝ 兩 種 唸法。', say: 'the apple. the team.' },
    { h: src('Cambridge Dictionary, English Grammar Today：A/an and the', C2, 1) },
    { h: '📊 the 是 英文 裡 <b>最 常 出現 的 字（第 1 名）</b>：牛津 英文 語料庫（20 億 字 以上）' + '<br>' + src('Wikipedia：Most common words in English（Oxford English Corpus）', 'https://en.wikipedia.org/wiki/Most_common_words_in_English', 1) }] };

  return { A: A, B: B, SPOTC: SPOTC, SUB: SUB, GXD: GXD, SAY: SAY, contract: contract };
};
