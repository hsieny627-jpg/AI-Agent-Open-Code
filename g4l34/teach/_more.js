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
module.exports = function (H) {
  var t = H.t, S = H.S, HL = H.HL, DOT = H.DOT, Q = H.Q, CM = H.CM, BL = H.BL, kw = H.kw;
  var A = [], B = [], SAY = [], SUB = {}, GXD = {};
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); };
  var plain = function (r) { return r.map(function (x, n) { return (x.tight || !n ? '' : ' ') + x.en; }).join('').replace(/’/g, "'"); };
  var C1 = 'https://dictionary.cambridge.org/grammar/british-grammar/contractions';
  var C2 = 'https://dictionary.cambridge.org/grammar/british-grammar/a-an-and-the';
  var W2 = 'https://en.wikipedia.org/wiki/List_of_highest-grossing_media_franchises';
  var src = function (who, url, ok) { return '<span class="sm">📚 出處：' + who + '<br><a href="' + url + '" target="_blank" rel="noopener">' + url + '</a>' + (ok ? '　✅ 打開 原文 核對 過（2026-12-06）' : '　⚠ 沒有 打開 核對') + '</span>'; };
  var en = function (s, red) { return '<span class="en gxsay" data-say="' + esc(s.replace(/’/g, "'")) + '">' + esc(s).replace(/\[(.)\]/g, '<span class="ri">$1</span>') + '</span>'; };

  /* ── 主詞 ── */
  var EMMA = function () { return t('Emma', 'Emma', '👧', { hl: HL.she }); };
  var MY = function () { return t('My', '我的', '🫵'); };
  var YOURC = function () { return t('Your', '你的', '🫵'); };
  var YOUR = function () { return t('your', '你的', '🫵'); };
  var FATHER = function () { return t('father', '爸爸', '👨', { hl: HL.he }); };
  var IT = function (cap) { return t(cap ? 'It' : 'it', '它／牠', '🐾', { hl: 'wg' }); };
  var SJ = {
    I: [function () { return [S('I')]; }, 'am', "'m"], You: [function () { return [S('you', 'You')]; }, 'are', "'re"],
    He: [function () { return [S('he', 'He')]; }, 'is', "'s"], She: [function () { return [S('she', 'She')]; }, 'is', "'s"],
    Emma: [function () { return [EMMA()]; }, 'is', "'s"], Dad: [function () { return [MY(), FATHER()]; }, 'is', "'s"],
    YDad: [function () { return [YOURC(), FATHER()]; }, 'is', "'s"], It: [function () { return [IT(1)]; }, 'is', "'s"]
  };
  var BE = function (w, zh) { return t(w, zh === undefined ? '是' : zh, '🟰'); };
  var CT = function (w, zh) { return t(w, zh === undefined ? '是' : zh, '🟰', { tight: 1 }); };
  var SL = function (k, w) { return t(w[0], w[1], w[2] || '', { slot: k }); };
  var row = function (sk, rest, bez) { var s = SJ[sk]; return s[0]().concat([BE(s[1], bez)], rest); };
  var crow = function (sk, rest, bez) { var s = SJ[sk]; return s[0]().concat([CT(s[2], bez)], rest); };
  /* 縮寫：I am ➜ I’m（只 換 第一個 am／is／are）*/
  var contract = function (s) { return s.replace(/\b(am|is|are)\b/, function (m) { return { am: "'m", is: "'s", are: "'re" }[m]; }).replace(/ '/, "'"); };

  /* ════ 第 4 點：I am ___. … My father is ___.（比較 第 5 頁 的 後面）════ */
  var SIX = ['I', 'You', 'He', 'She', 'Emma', 'Dad'];
  A.push({ type: 'cmp', title: '誰 ＋ 是 ＋ ______', gx: [['🪄 縮寫 魔法', 'magic']],
    rows: SIX.map(function (k) { return row(k, [BL(), DOT()]).map(function (x, n) { return n < (k === 'Dad' ? 3 : 2) ? kw(x) : x; }); }) });

  /* 替換字（第 4 點 (2)）：一種 一頁；基礎 ＝ 精華、進階 ＝ 更多 */
  var mkSub = function (k, lb, basic, adv) { SUB[k] = { basic: basic, adv: adv || [], lb: '精華', la: '更多' }; return k; };
  mkSub('nb', '男生 名字', [['Ken', 'Ken', '👦'], ['Ben', 'Ben', '👦'], ['Tom', 'Tom', '👦'], ['Sam', 'Sam', '👦'], ['Leo', 'Leo', '👦']]);
  mkSub('ng', '女生 名字', [['Wendy', 'Wendy', '👧'], ['Amy', 'Amy', '👧'], ['Lily', 'Lily', '👧'], ['Mia', 'Mia', '👧'], ['Anna', 'Anna', '👧']]);
  mkSub('age', '年紀', ['six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'].map(function (w, n) { return [w, '六七八九十'.charAt(n) ? ['六', '七', '八', '九', '十', '十一', '十二'][n] + ' 歲' : '', String(n + 6)]; }));
  mkSub('adj', '外表', [['tall', '高的', '🦒'], ['short', '矮的', '🐿️'], ['thin', '瘦的', '🥢'], ['strong', '強壯的', '💪'], ['cute', '可愛的', '🥰'], ['big', '大的', '🐘'], ['small', '小的', '🐭'], ['young', '年輕的', '🌱']]);
  mkSub('emo', '心情', [['happy', '快樂的', '😄'], ['sad', '難過的', '😢'], ['tired', '累的', '😩'], ['angry', '生氣的', '😠'], ['hungry', '餓的', '😋'], ['thirsty', '渴的', '🥤'], ['sleepy', '想睡的', '😴'], ['scared', '害怕的', '😨'], ['excited', '興奮的', '🤩'], ['hot', '熱的', '🥵'], ['cold', '冷的', '🥶']]);
  mkSub('job', '身分、職業', [['a student', '一位 學生', '🎒'], ['a teacher', '一位 老師', '🧑‍🏫'], ['a doctor', '一位 醫生', '🩺'], ['a nurse', '一位 護理師', '💉'], ['a cook', '一位 廚師', '🍳'], ['a farmer', '一位 農夫', '🌾'], ['a singer', '一位 歌手', '🎤'], ['a firefighter', '一位 消防員', '🚒'], ['a police officer', '一位 警察', '👮'], ['an artist', '一位 畫家', '🎨']]);
  mkSub('ing', '正在 做', [['singing', '唱歌', '🎤'], ['dancing', '跳舞', '💃'], ['reading', '讀書', '📖'], ['drawing', '畫畫', '🖍️'], ['cooking', '煮飯', '🍳'], ['swimming', '游泳', '🏊'], ['sleeping', '睡覺', '😴'], ['eating', '吃東西', '🍙'], ['running', '跑步', '🏃'], ['jumping', '跳', '🦘']]);
  mkSub('plc', '在 哪裡', [['in the kitchen', '在 廚房', '🍳'], ['in the bedroom', '在 臥室', '🛏️'], ['in the bathroom', '在 浴室', '🛁'], ['in the living room', '在 客廳', '🛋️'], ['in the dining room', '在 飯廳', '🍽️'], ['at school', '在 學校', '🏫'], ['at home', '在 家', '🏠'], ['in the park', '在 公園', '🌳']]);
  var SPG = [
    ['替換字 1：名字', [['I', 'nb'], ['You', 'nb'], ['He', 'nb'], ['She', 'ng']], ['nb', 'ng'], '名字 有 男生、女生：He 配 男生 名字、She 配 女生 名字（Emma、My father 這 一頁 不 放）'],
    ['替換字 2：幾 歲（six～twelve）', ['I', 'You', 'He', 'She', 'Emma'].map(function (k) { return [k, 'age']; }), 'age', 'My father 不 會 是 十 歲 ➜ 這 一頁 不 放'],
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
    A.push({ type: 'cmp', title: '統整：' + (k === 'Dad' ? 'My father' : k), gxs: { g: 'tz4', lb: k === 'Dad' ? 'My father' : k }, gx: [['🪄 縮寫 魔法', 'magic']], rows: R });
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
    { h: '⑥ 小心：考卷、寫 正式 的 信 ➜ 照 老師 說 的 寫；<b>說話、聊天</b> ➜ 用 縮寫' }] };
  GXD['con-ev'] = { t: '🔬 證據：縮寫 從 哪裡 來？', s: [
    { h: '英國 劍橋 字典 的 文法 書（English Grammar Today）寫：' },
    { h: '「We use contractions (I’m, we’re) in everyday speech and informal writing.」<br>＝ 每天 說話、輕鬆 的 書寫 都 用 縮寫。' },
    { h: '「we commonly put an apostrophe in place of a missing letter」<br>＝ 不見 的 字母 ➜ 換成 <b class="ri">’</b>（就是 我們 的 紅色 ’）' },
    { h: '「’m = am (I’m)　’re = are (you’re)　’s = is (he’s, she’s, it’s)」' },
    { h: '「Contractions are usually not appropriate in formal writing.」＝ 很 正式 的 文章 不 用。' },
    { h: src('Cambridge Dictionary, English Grammar Today：Contractions', C1, 1) }] };

  /* ════ 第 6 點 (1)：Are you ___? 比 Do you ___? ════ */
  var ARE = function () { return t('Are', '', '🟰'); }, DOQ = function () { return t('Do', '嗎', '❓'); };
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
      var x = t(w, Z[w] !== undefined ? Z[w] : w, '', hl ? { hl: hl } : null); if (/^(not|isn't|aren't|don't|doesn't|'m|'s|'re)$/.test(w)) x = kw(x); o.push(x); });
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
    B.push({ type: 'cmp', title: '🚫 ' + lb + '：' + (/^(I|You)$/.test(n[0]) ? 'not ⚖️ don’t' : 'not ⚖️ doesn’t'), gxs: { g: 'dneg', lb: lb }, gx: [['⚖️ 什麼 時候 用 do／does？', 'dodoes']], rows: n[1].map(tok) });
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
  /* 第七十三次 老師 第 7 點：每 一類 依 「真的 使用 次數」排（SUBTLEX-US：美國 電影、電視 字幕 5,100 萬 字，Brysbaert & New 2009；
     打開 原始 資料 查 過，數字 ＝ 每 一百萬 字 出現 幾 次）。課本 第三課 的 5 個 房間 放 最 前面。數字 寫 在 證據 視窗 */
  var R20 = ['bedroom', '臥室', 'bathroom', '浴室', 'kitchen', '廚房', 'living room', '客廳', 'dining room', '飯廳', 'garage', '車庫', 'closet', '衣櫥', 'garden', '花園', 'yard', '院子', 'basement', '地下室',
    'study', '書房', 'laundry room', '洗衣間', 'hallway', '走廊', 'porch', '門廊', 'attic', '閣樓', 'balcony', '陽台', 'family room', '家庭 起居室', 'guest room', '客房', 'home office', '家裡 的 辦公室', 'playroom', '遊戲室'];
  var pairs = function (a, ic) { var o = []; for (var n = 0; n < a.length; n += 2) o.push([a[n], a[n + 1], ic ? ic[n / 2] || '' : '']); return o; };
  var ROOMS = pairs(R20, ['🛏️', '🛁', '🍳', '🛋️', '🍽️', '🚗', '👕', '🌷', '🌳', '🪜', '📚', '🧺', '🚪', '🏡', '🏚️', '🌇', '📺', '🛌', '💻', '🧸']);
  mkSub('rm7', '房間', ROOMS.slice(0, 10), ROOMS.slice(10));
  /* 動作：要 能 直接 接 在「I'm ___ in the kitchen.」裡（going、doing、looking 後面 一定 要 再 接 字 ➜ 不 放）；哭 不 放（只 放 正向）*/
  var A20 = ['talking', '說話', 'running', '跑步', 'playing', '玩', 'walking', '走路', 'reading', '讀書', 'eating', '吃東西', 'sleeping', '睡覺', 'writing', '寫字', 'dancing', '跳舞', 'drinking', '喝東西',
    'laughing', '笑', 'singing', '唱歌', 'shopping', '買東西', 'painting', '畫畫（顏料）', 'cooking', '煮飯', 'cleaning', '打掃', 'swimming', '游泳', 'studying', '念書', 'drawing', '畫畫', 'jumping', '跳',
    'watching TV', '看 電視', 'doing homework', '寫 功課', 'listening to music', '聽 音樂', 'playing the piano', '彈 鋼琴', 'taking a bath', '洗澡'];
  var ACTS = pairs(A20, ['💬', '🏃', '🧸', '🚶', '📖', '🍙', '😴', '✏️', '💃', '🥤', '😂', '🎤', '🛍️', '🎨', '🍳', '🧹', '🏊', '📚', '🖍️', '🦘', '📺', '📝', '🎧', '🎹', '🛁']);
  mkSub('ac7', '正在 做', ACTS.slice(0, 10), ACTS.slice(10));
  /* 🗺️ 日常 生活 的 地點（老師 第 7 點 B(2)）：at ＋ 地方（in the ___ 只 適合 房間）；大人 才 常 去 的（bank、hotel、office、church）不 放 */
  var L20 = ['at home', '在 家', 'at school', '在 學校', 'at the hospital', '在 醫院', 'at the store', '在 商店', 'at the train station', '在 火車站', 'at the park', '在 公園', 'at the beach', '在 海邊', 'at the pool', '在 游泳池', 'at the restaurant', '在 餐廳', 'at the movies', '在 電影院',
    'at the airport', '在 機場', 'at the night market', '在 夜市', 'at the farm', '在 農場', 'at the library', '在 圖書館', 'at the mall', '在 購物中心', 'at the museum', '在 博物館', 'at the zoo', '在 動物園', 'at the playground', '在 遊樂場', 'at the supermarket', '在 超市', 'at the convenience store', '在 便利商店（7-11）'];
  var PLS = pairs(L20, ['🏠', '🏫', '🏥', '🏪', '🚉', '🌳', '🏖️', '🏊', '🍽️', '🎬', '✈️', '🏮', '🐄', '📚', '🛍️', '🏛️', '🦁', '🛝', '🛒', '🏪']);
  mkSub('pl7', '日常 地點', PLS.slice(0, 10), PLS.slice(10));
  /* 國家：台灣（自己 的 國家）放 第一，其他 照 使用 次數；洲（Africa）不是 國家 不 放 */
  var C20 = ['Taiwan', '台灣', 'America', '美國', 'England', '英格蘭（英國）', 'Mexico', '墨西哥', 'France', '法國', 'China', '中國', 'Vietnam', '越南', 'Japan', '日本', 'Germany', '德國', 'Korea', '韓國',
    'Russia', '俄羅斯', 'Spain', '西班牙', 'Canada', '加拿大', 'Australia', '澳洲', 'Egypt', '埃及', 'Brazil', '巴西', 'Singapore', '新加坡', 'Thailand', '泰國', 'Sweden', '瑞典', 'New Zealand', '紐西蘭', 'Italy', '義大利', 'India', '印度'];
  var CTS = pairs(C20, ['🏝️', '🗽', '💂', '🌮', '🗼', '🐼', '🍜', '🗻', '🥨', '🏯', '🪆', '💃', '🍁', '🦘', '🐫', '⚽', '🦁', '🐘', '🦌', '🥝', '🍕', '🕌']);
  mkSub('ct7', '國家', CTS.slice(0, 10), CTS.slice(10));
  var CH = ['Pikachu', '皮卡丘', 'Mickey Mouse', '米奇', 'Winnie the Pooh', '小熊維尼', 'Elsa', '艾莎', 'Anpanman', '麵包超人', 'Spider-Man', '蜘蛛人', 'Harry Potter', '哈利波特', 'Hello Kitty', '凱蒂貓', 'Batman', '蝙蝠俠', 'Naruto', '鳴人',
    'Woody', '胡迪', 'SpongeBob', '海綿寶寶', 'Simba', '辛巴', 'Dora', '朵拉', 'Snoopy', '史努比', 'Pac-Man', '小精靈', 'Barbie', '芭比', 'Lightning McQueen', '閃電麥坤', 'Bugs Bunny', '兔巴哥', 'Optimus Prime', '柯博文'];
  mkSub('ch7', '最愛 角色', pairs(CH).slice(0, 10), pairs(CH).slice(10));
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
  var room0 = function () { return SL('rm7', SUB.rm7.basic[0]); }, act0 = function () { return SL('ac7', SUB.ac7.basic[4]); }, ct0 = function () { return SL('ct7', SUB.ct7.basic[0]); }, pl0 = function () { return SL('pl7', SUB.pl7.basic[0]); };   /* 動作 預設 reading（課本 學過）*/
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
    B.push({ type: 'cmp', title: '🧩 統整：' + p[1], gxs: { g: 'tz7', lb: p[1] }, gx: [['📚 替換字 從 哪裡 來？', 'w-ev']], slots: sl, tabs: sl.map(function (k) { return [k, TB[k]]; }), rows: R });
    /* 語音：精華 替換字 的 每 一句（更多 的 字 用 平板 自己 的 聲音）*/
    var sub0 = function (r, k, w) { return r.map(function (x) { return x.slot === k ? Object.assign({}, x, { en: w[0] }) : x; }); };
    var each = function (r, ks) { var L = [r]; ks.forEach(function (k) { var o = []; L.forEach(function (rr) { if (!rr.some(function (x) { return x.slot === k; })) { o.push(rr); return; } SUB[k].basic.forEach(function (w) { o.push(sub0(rr, k, w)); }); }); L = o; }); return L; };
    /* 語音 檔 不 可以 太 多（repo 會 太 大）：一次 只 換 一種 替換字 的 句子 先 做好（其他 組合 ＝ 平板 自己 的 聲音）*/
    R.forEach(function (r) { SAY.push(plain(r)); sl.forEach(function (k) { if (!r.some(function (x) { return x.slot === k; })) return; SUB[k].basic.forEach(function (w) { SAY.push(plain(sub0(r, k, w))); }); }); });
  });
  /* 第七十三次 老師 第 7 點：每 一類 的 證據（SUBTLEX-US 原始 資料 下載 下來 查 的 數字，2026-12-06）*/
  var FQ = {"rm": [["bedroom", 36.7], ["bathroom", 61.7], ["kitchen", 58.3], ["garage", 27.2], ["closet", 27.1], ["garden", 26.6], ["yard", 25.1], ["basement", 21.1], ["study", 49.0], ["hallway", 9.6], ["porch", 9.6], ["attic", 7.8], ["balcony", 7.3], ["playroom", 0.8]], "pl": [["home", 774.3], ["school", 333.1], ["hospital", 124.2], ["store", 81.9], ["park", 72.1], ["beach", 56.6], ["pool", 47.0], ["restaurant", 46.5], ["movies", 46.0], ["library", 22.9], ["station", 79.1], ["airport", 38.0], ["market", 36.2], ["farm", 30.0], ["mall", 18.9], ["museum", 18.5], ["zoo", 13.7], ["playground", 5.1], ["supermarket", 5.0], ["convenience", 4.8]], "ac": [["talking", 497.8], ["running", 157.9], ["playing", 147.3], ["walking", 75.0], ["reading", 61.4], ["eating", 60.8], ["sleeping", 59.4], ["writing", 55.9], ["dancing", 54.4], ["singing", 44.7], ["drinking", 52.6], ["laughing", 52.3], ["shopping", 30.0], ["painting", 29.2], ["cooking", 25.6], ["cleaning", 22.7], ["swimming", 20.0], ["studying", 19.4], ["drawing", 16.0], ["jumping", 14.3]], "ct": [["Taiwan", 3.4], ["America", 77.9], ["England", 35.2], ["Mexico", 31.0], ["France", 27.1], ["China", 24.9], ["Vietnam", 16.0], ["Japan", 15.5], ["Germany", 13.7], ["Korea", 12.5], ["Russia", 12.3], ["Spain", 11.0], ["Canada", 10.8], ["Australia", 8.4], ["Egypt", 5.3], ["Brazil", 5.2], ["Singapore", 3.5], ["Thailand", 3.0], ["Sweden", 2.6], ["Zealand", 2.2], ["Italy", 1.5], ["India", 1.4]]};
  var SXU = 'https://www.ugent.be/pp/experimentele-psychologie/en/research/documents/subtlexus';
  var bars = function (L, zh) { var mx = Math.max.apply(null, L.map(function (x) { return x[1]; }));
    return '<div class="fqb">' + L.map(function (x) { return '<div><b>' + x[0] + '</b><i style="width:' + Math.max(2, Math.round(x[1] / mx * 100)) + '%"></i><em>' + x[1] + '</em></div>'; }).join('') + '</div>'; };
  GXD['w-ev'] = { t: '📚 替換字 從 哪裡 來？', s: [
    { h: '🔬 怎麼 知道「最 常用」？科學家 把 美國 電影、電視 的 字幕（5,100 萬 個 字）全部 數 一次：每 個 字 在 <b>一百萬 個 字</b> 裡 出現 幾 次。<b>次數 愈 多 ＝ 愈 常用</b>，替換字 就 照 這個 排' +
      '<br>' + src('Brysbaert & New（2009）SUBTLEX-US，Behavior Research Methods 41(4)（原始 資料 下載 下來 查）', SXU, 1) },
    { h: '🏠 房間（in the ___）：課本 第三課 的 5 個 放 最 前面，後面 照 次數' + bars(FQ.rm) },
    { h: '🗺️ 日常 地點（at ___）：照 次數（兩 個 字 的 地點 看 最後 那 個 字：train station ➜ station）' + bars(FQ.pl) +
      '<span class="sm">⭐ 夜市、便利商店（7-11）＝ 台灣 小朋友 每天 會 去，雖然 美國 字幕 少 也 放 進 更多；銀行、飯店、辦公室 ＝ 大人 去 的，不 放</span>' },
    { h: '🏃 動作：照 次數（只 放 可以 直接 說「I’m ___.」的；going、doing、looking 後面 還要 接 字 ➜ 不 放）' + bars(FQ.ac) },
    { h: '🌍 國家：台灣 ＝ 自己 的 國家 放 第一，其他 照 次數（New Zealand 看 Zealand）' + bars(FQ.ct) },
    { h: '⭐ 最愛 角色：全世界 最 受歡迎 ＝ 全球 最 賣座 的 系列（Pokémon 第 1、Mickey Mouse 第 2、Winnie the Pooh 第 3…），只 放 適合 小學生 的' + '<br>' + src('Wikipedia：List of highest-grossing media franchises', W2, 1) },
    { h: '⚠ 要 誠實 說 的 地方：① 字幕 是 美國 的 電影、電視，不是 台灣 小學生 的 調查（找不到 台灣 小學生 的 研究）② 一 個 字 有 好幾 個 意思 會 一起 算（park 也是「停車」、study 也是「念書」、store 也是「存」）③ 角色 是「全世界 賣 最 多」，不是「最 喜歡」的 問卷' },
    { h: '🔊 精華 10 個 字 都 有 先 做好 的 美式 語音；「更多」的 字 用 平板 自己 的 聲音 唸' }] };

  /* 🎰 句型 拉霸機（全部 都是 好事、好笑）*/
  var RS = [["I'm", '我'], ["You're", '你'], ["He's", '他'], ["She's", '她'], ['Pikachu is', '皮卡丘'], ['Snoopy is', '史努比']];
  var RA = [['dancing', '跳舞', '💃'], ['singing', '唱歌', '🎤'], ['reading', '讀書', '📖'], ['drawing', '畫畫', '🖍️'], ['cooking', '煮飯', '🍳'], ['sleeping', '睡覺', '😴']];
  var RP = [['kitchen', '廚房', '🍳'], ['bedroom', '臥室', '🛏️'], ['bathroom', '浴室', '🛁'], ['living room', '客廳', '🛋️'], ['dining room', '飯廳', '🍽️']];
  B.push({ type: 'show', fn: 'gxslot', kind: '🎰 句型 拉霸機', reel: [RS.map(function (x) { return [x[0].replace(/'/g, '’'), x[1], '']; }), RA, RP], lines: [] });
  RS.forEach(function (s) { RA.forEach(function (a) { RP.forEach(function (p) { SAY.push(s[0] + ' ' + a[0] + ' in the ' + p[0] + '.'); }); }); });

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
