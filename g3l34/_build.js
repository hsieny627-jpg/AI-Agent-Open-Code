/* g3l34/_build.js — 三年級 第三、四課 We Can Help（句型 秒懂 動畫：老師 版＋目次、學生 精簡 版；25 題 闖關）
 * 2026-12-02 第六十七次 第 9 點（老師：早上 8 點 師生 要 用，直接 上架）。規格 g3l34/CLAUDE.md；共用 引擎 lesson/
 *   TTS_MODELS=<模型> node g3l34/_build.js   （有 新 句子 才 要 模型）
 * 依據：課本 第 78、79 頁（Lesson 3／4 Words、Sentences、Daily Talk、Story Time）、老師 PPT（逐字 中文 照 老師：I am ＝ 我 是、not ＝ 不、? ＝ 嗎、How ＝ 問程度、fine ＝ 很好的）、
 *   老師 Word 檔（主詞 表＋雙語 注音、am／is／are）。題目、選項 全 英文（🔒 g3mid 永久 原則 1），意思 用 圖（g3mid/_fin_art.js 自己 畫 的）。 */
const ART = require('../g3mid/_fin_art.js');
/* 逐字 中文（老師 PPT ＋ 課本）*/
const GL = { i: '我', you: '你', he: '他', she: '她', it: '它（牠）', we: '我們', they: '他們', am: '是', is: '是', are: '是', "'m": '是', "'re": '是', "'s": '是',
  short: '矮的', tall: '高的', strong: '強壯的', thin: '瘦的', tired: '疲累的', angry: '生氣的', happy: '快樂的', sad: '難過的',
  yes: '是的', no: '不', not: '不', how: '問程度', fine: '很好的', ok: '還好的', good: '好的', job: '工作', try: '試', again: '再一次',
  what: '什麼', mike: 'Mike', owen: 'Owen', ken: 'Ken', emma: 'Emma' };
/* 主詞 顏色（老師 Word 檔：我 金、他／她／它 綠 組（他 藍、她 紫紅）、你／我們／他們 粉紅）*/
const HL = { i: 'gold', you: 'pink', he: 'blue', she: 'mag', it: 'green', we: 'pink', they: 'pink', ken: 'blue', mike: 'blue', owen: 'blue', emma: 'mag' };
require('../lesson/_zy.js').W.emma = { g: 'E:EH mm:M a:AH', sy: 'E·mma' };
const L = require('../lesson/_lib.js')(GL, HL), R = L.R, row = L.row;
const T1 = w => row(w)[0];
const ADJ = ['tall', 'short', 'strong', 'thin', 'tired', 'angry', 'happy', 'sad'];
const ZA = { tall: '高', short: '矮', strong: '強壯', thin: '瘦', tired: '疲累', angry: '生氣', happy: '快樂', sad: '難過' };
const SEC = ['🧍 誰？主詞＋是（am／is／are）', '✂️ 縮寫 等式', '📢 第三課：直述句', '❓ 第四課：問句 和 回答', '💬 每日 對話 Daily Talk'];   /* 2026-12-07 第七十七次 老師 甲：「⚠️ 小心 陷阱」刪除（看 錯句 對 剛 學 的 學生 反而 不好）*/
const S = [], sc = o => { S.push(o); return S.length - 1; };
const C = (k, t) => '<span class="c-' + k + '">' + t + '</span>';
/* ── 🧍 主詞 ── */
const PRON = be => [{ c: 'gold', w: [T1('I')], be: be && T1('am'), say: ['I am'] },
  { c: 'green', w: [T1('he'), T1('she'), T1('it')], be: be && T1('is'), say: ['He is', 'She is', 'It is'] },
  { c: 'pink', w: [T1('you'), T1('we'), T1('they')], be: be && T1('are'), say: ['You are', 'We are', 'They are'] }];
['I am', 'He is', 'She is', 'It is', 'You are', 'We are', 'They are', 'I', 'he', 'she', 'it', 'you', 'we', 'they'].forEach(t => L.say(t));
sc({ id: 'p1', sec: 0, kind: 'pron', grp: PRON(false), toc: '我 你 他 她 它 我們 他們', tocE: 'I you he she it we they', h: '誰？7 個 主詞（字 下面 ＝ 雙語 注音）',
  z: '我、他、她、它（牠）、你（你們）、我們、他們', n: '看 字 下面 的 注音 唸 ➜ 從 聲音 記 單字（點 一個 字 ＝ 再 聽 一次）' });
const iBe = sc({ id: 'p2', sec: 0, kind: 'pron', grp: PRON(true), toc: '我 是、他 是、你 是', tocE: 'I am／he is／you are', h: '誰 配 哪 一個「是」？',
  z: 'am、is、are 都 是「是」', n: 'I ➜ am；he、she、it ➜ is；you、we、they ➜ are' });
/* ── ✂️ 縮寫（i／a 不見了 ➜ ’，都 紅色）── */
const EQ = [['I am', "I'm", '我 是 ＝ 我是', 'am 的 a 不見了 ➜ 換成 ’'], ['You are', "You're", '你 是 ＝ 你是', 'are 的 a 不見了 ➜ 換成 ’'],
  ['He is', "He's", '他 是 ＝ 他是', 'is 的 i 不見了 ➜ 換成 ’'], ['She is', "She's", '她 是 ＝ 她是', 'is 的 i 不見了 ➜ 換成 ’'], ['What is', "What's", '什麼 是 ＝ 什麼是', 'is 的 i 不見了 ➜ 換成 ’（第一課 What’s your name?）']];
const eqO = e => ({ a: R(e[0]), b: R(e[1]), drop: [1, 0], pop: [1, 0] });
EQ.forEach((e, k) => sc({ id: 'e' + k, sec: 1, kind: 'eq', eqs: [eqO(e)], toc: e[0] + ' ＝ ' + e[1].replace("'", '’'), h: '縮寫：' + e[0] + ' ＝ ' + e[1].replace("'", '’'), z: e[2], n: e[3] }));
const iEqAll = sc({ id: 'eall', sec: 1, kind: 'eq', eqs: EQ.slice(0, 4).map(eqO), toc: '4 個 縮寫 一起 看', tocE: 'I’m You’re He’s She’s', h: '縮寫：紅色 的 字母 不見了 ➜ 換成 ’',
  z: '我是、你是、他是、她是', n: 'a 或 i 不見了 ➜ 那裡 放 一個 ’（紅色）' });
/* ── 📢 第三課 直述句 ── */
const L3 = [['{I}’m short.', 'shortB', '我 很 矮。', 'I’m ＝ I am（我 是）；short ＝ 矮的'], ['{You}’re tall.', 'tallB', '你 很 高。', 'You’re ＝ You are（你 是）；tall ＝ 高的'],
  ['{He}’s strong.', 'strongB', '他 很 強壯。', 'He’s ＝ He is（他 是）；strong ＝ 強壯的'], ['{She}’s thin.', 'thinG', '她 很 瘦。', 'She’s ＝ She is（她 是）；thin ＝ 瘦的']];
const iL3 = L3.map((x, k) => sc({ id: 'l3' + k, sec: 2, kind: 'rows', pic: x[1], rows: [R(x[0])], toc: x[0].replace(/[{}]/g, ''), h: '第三課 句型 ' + (k + 1), z: x[2], n: x[3] }));
const iL3all = sc({ id: 'l3all', sec: 2, kind: 'rows', rows: L3.map(x => R(x[0])), toc: '第三課 4 句 一起 看', tocE: 'I’m／You’re／He’s／She’s', h: '第三課：4 句 都 是「誰 ＋ 是 ＋ 怎麼樣」',
  z: '我 很 矮。你 很 高。他 很 強壯。她 很 瘦。', n: '中文 說「很」，英文 要 用 am／are／is（’m ’re ’s）' });
sc({ id: 'l3ken', sec: 2, kind: 'rows', rows: [R('{Ken} is tall.'), R('{He} is tall.'), R('{He}’s tall.')], link: [[0, 0], [1, 0], C('blue', 'Ken') + ' ＝ ' + C('blue', 'He')], eqs: 1, dk: [[1, 1, 0]],
  toc: 'Ken is tall. ＝ He is tall. ＝ He’s tall.', h: '換 名字：Ken ＝ He', z: 'Ken 很 高。', n: '男生 的 名字 ➜ He；He is ＝ He’s' });
sc({ id: 'l3emma', sec: 2, kind: 'rows', rows: [R('{Emma} is thin.'), R('{She} is thin.'), R('{She}’s thin.')], link: [[0, 0], [1, 0], C('mag', 'Emma') + ' ＝ ' + C('mag', 'She')], eqs: 1, dk: [[1, 1, 0]],
  toc: 'Emma is thin. ＝ She is thin. ＝ She’s thin.', h: '換 名字：Emma ＝ She', z: 'Emma 很 瘦。', n: '女生 的 名字 ➜ She；She is ＝ She’s' });
/* ── ❓ 第四課 問句 和 回答 ── */
const iMagic = sc({ id: 'mg', sec: 3, kind: 'magic', a: R('{You} are tired.'), b: R('Are {you} tired?', { q: '嗎' }), mv: [1, 0, 2, 3], hot: 0,
  cap: '🪄 are 跳到 最 前面、句點 . 變成 ?（? ＝ 嗎）', toc: 'You are tired. ➜ Are you tired?', h: '問句 魔法：are 跳到 最 前面', z: '你 很 疲累。➜ 你 很 疲累 嗎？', n: '問「你 … 嗎？」＝ Are you …?' });
const QA = [['tired', 'Yes, {I} am.', 'tiredB', '你 很 疲累 嗎？ 是的，我 是。', 'Yes, I am. 最後 不 可以 縮寫（Yes, I’m. ✗）'],
  ['tired', 'No, {I}’m not. {I}’m sad.', 'sadG', '你 很 疲累 嗎？ 不，我 不是。我 很 難過。', 'not ＝ 不：I’m not ＝ 我 是 不（我 不是）'],
  ['angry, Mike', 'No, {I}’m not. {I}’m tired.', 'tiredB', '你 在 生氣 嗎，Mike？ 不，我 沒有。我 累 了。', '課本 故事：Mike 不是 生氣，是 累 了'],
  ['happy, Owen', 'Yes, {I} am.', 'happyB', '你 開心 嗎，Owen？ 是的，我 很 開心。', '課本 故事：Owen 很 開心']];
const LINKC = '問 ' + C('pink', 'you（你）') + ' ➜ 答 ' + C('gold', 'I（我）');
const iQA = QA.map((x, k) => { const a = R('Are {you} ' + x[0] + '?', { sp: 'A', q: '嗎' }), b = R(x[1], { sp: 'B', v: 'm' });
  const bi = b.t.findIndex(t => t.h === 'gold');
  return sc({ id: 'qa' + k, sec: 3, kind: 'rows', pic: x[2], rows: [a, b], link: [[0, 1], [1, bi], LINKC], toc: a.en + ' ' + b.en, h: k < 2 ? '第四課 句型：問 你 ➜ 答 我' : '課本 故事', z: x[3], n: x[4] }); });
/* ── 💬 Daily Talk ── */
const iHow = sc({ id: 'how', sec: 4, kind: 'rows', pic: 'howfine', rows: [R('How are {you}?', { sp: 'A' }), R('{I}’m fine.', { sp: 'B', v: 'm' }), R('{I}’m OK.', { sp: 'B', v: 'm' })], link: [[0, 2], [1, 0], LINKC],
  toc: 'How are you? I’m fine.／I’m OK.', h: '你 好 嗎？', z: '你 好 嗎？ 我 很 好。／我 還 好。', n: 'How ＝ 問 程度（你 怎麼樣？）' });
sc({ id: 'job', sec: 4, kind: 'rows', pic: 'tryagain', rows: [R('Good job.'), R('Try again.')], toc: 'Good job.／Try again.', h: '稱讚 和 加油', z: '做 得 好。／再 試 一次。', n: 'Good job. ＝ 稱讚；Try again. ＝ 沒 成功 ➜ 鼓勵 再 試' });
/* ── ⚠️ 陷阱 ── */
/* 第七十七次：陷阱 頁 刪除（TR 只 留 給 紀錄，不 放 進 頁面）*/
const TR = [['Yes, I’m.', 'Yes, I am.', '回答 Yes 的 最後 不 可以 縮寫', 'm'], ['You are tired?', 'Are you tired?', '問句：are 放 最 前面'], ['Are you tired.', 'Are you tired?', '問句 最後 是 ?'],
  ['I short.', 'I’m short.', '不 可以 少 ’m（是）', 'm'], ['i’m sad.', 'I’m sad.', 'I 永遠 大寫', 'm']];
const STU = [iBe, iEqAll, iL3all, iMagic, iQA[0], iQA[1], iHow];
/* ════ 25 題 闖關（題目、選項 全 英文；意思 用 圖）════ */
const NEAR = { tall: 'short', short: 'tall', strong: 'thin', thin: 'strong', tired: 'sad', sad: 'tired', angry: 'happy', happy: 'angry' };
const NEAR2 = { tall: 'strong', short: 'thin', strong: 'tall', thin: 'short', tired: 'happy', sad: 'angry', angry: 'sad', happy: 'tired' };
const SUB = s => s === 'B' ? ['He', '{He}', '他'] : ['She', '{She}', '她'];
const Q = { A: [], B: [], C: [], D: [], E: [], F: [], G: [], H: [] };
const fb = (rows, z, why, fp) => ({ ft: rows, fe: rows.map(r => r.en).join(' '), fz: z, why, fp: fp || '' });
/* A 看 圖 ➜ 選 句子 */
ADJ.forEach(a => ['B', 'G'].forEach(s => { const [P, H, Z] = SUB(s), O = s === 'B' ? 'She' : 'He';
  Q.A.push(Object.assign({ ty: 'A', ask: '👀 看 圖：哪 一句 對？', pic: a + s, o: [P + '’s ' + a + '.', O + '’s ' + a + '.', P + '’s ' + NEAR[a] + '.', P + ' ' + a + '.'] },
    fb([R(H + '’s ' + a + '.')], Z + ' 很 ' + ZA[a] + '。', (s === 'B' ? '男生 ➜ He’s' : '女生 ➜ She’s') + '；' + a + ' ＝ ' + GL[a] + '；’s 不 可以 少'))); }));
/* B 聽 ➜ 選 圖 */
ADJ.forEach(a => ['B', 'G'].forEach(s => { const [P, H, Z] = SUB(s), O = s === 'B' ? 'G' : 'B', en = P + '’s ' + a + '.';
  Q.B.push(Object.assign({ ty: 'B', ask: '🔊 聽 ➜ 選 對 的 圖', lis: en, pics: 1, sec: 20, o: [a + s, a + O, NEAR[a] + s, NEAR2[a] + s] },
    fb([R(H + '’s ' + a + '.')], Z + ' 很 ' + ZA[a] + '。', (s === 'B' ? 'He ＝ 他（男生）' : 'She ＝ 她（女生）') + '；' + a + ' ＝ ' + GL[a], a + s))); }));
/* C A 問 ➜ B 答（看 B 的 圖）*/
ADJ.forEach((a, k) => { const s = k % 2 ? 'G' : 'B';
  Q.C.push(Object.assign({ ty: 'C', ask: '💬 看 圖：B 要 怎麼 回答？', pic: a + s, dlg: [['A', 'Are you ' + a + '?'], ['B', '____']], o: ['Yes, I am.', 'Yes, you are.', 'Yes, I’m.', 'No, I’m not.'] },
    fb([R('Are {you} ' + a + '?', { sp: 'A', q: '嗎' }), R('Yes, {I} am.', { sp: 'B', v: 'm' })], '你 ' + ZA[a] + ' 嗎？ 是的，我 是。', '問 you（你）➜ 答 I（我）；Yes, I am. 不 可以 縮寫')));
  const y = NEAR[a];
  Q.C.push(Object.assign({ ty: 'C', ask: '💬 看 圖：B 要 怎麼 回答？', pic: y + s, dlg: [['A', 'Are you ' + a + '?'], ['B', '____']], o: ['No, I’m not. I’m ' + y + '.', 'No, I’m not. I’m ' + a + '.', 'Yes, I am.', 'No, I’m not. You’re ' + y + '.'] },
    fb([R('Are {you} ' + a + '?', { sp: 'A', q: '嗎' }), R('No, {I}’m not. {I}’m ' + y + '.', { sp: 'B', v: 'm' })], '你 ' + ZA[a] + ' 嗎？ 不，我 不是。我 很 ' + ZA[y] + '。', '圖 是 ' + y + '（' + GL[y] + '）➜ No, I’m not. I’m ' + y + '.', y + s))); });
[['I’m fine.', '我 很 好。'], ['I’m OK.', '我 還 好。']].forEach(([en, z]) => Q.C.push(Object.assign({ ty: 'C', ask: '💬 B 要 怎麼 回答？', pic: 'howfine', dlg: [['A', 'How are you?'], ['B', '____']], o: [en, 'I’m Ken.', 'I’m ten.', 'Yes, I am.'] },
  fb([R('How are {you}?', { sp: 'A' }), R('{I}’m ' + en.slice(4), { sp: 'B', v: 'm' })], '你 好 嗎？ ' + z, 'How are you? 問 好不好 ➜ ' + en))));
/* D B 的 回答 ➜ A 問 了 什麼 */
ADJ.forEach((a, k) => { const s = k % 2 ? 'B' : 'G';
  Q.D.push(Object.assign({ ty: 'D', ask: '💬 看 圖：A 問 了 什麼？', pic: a + s, dlg: [['A', '____'], ['B', 'Yes, I am.']], o: ['Are you ' + a + '?', 'Are you ' + NEAR[a] + '?', 'Am I ' + a + '?', 'How are you?'] },
    fb([R('Are {you} ' + a + '?', { sp: 'A', q: '嗎' }), R('Yes, {I} am.', { sp: 'B', v: 'm' })], '你 ' + ZA[a] + ' 嗎？ 是的，我 是。', 'B 說 I am（我）➜ A 問 的 是 you（你）；圖 是 ' + a)));
  const y = NEAR[a];
  Q.D.push(Object.assign({ ty: 'D', ask: '💬 看 圖：A 問 了 什麼？', pic: y + s, dlg: [['A', '____'], ['B', 'No, I’m not. I’m ' + y + '.']], o: ['Are you ' + a + '?', 'Are you ' + y + '?', 'How are you?', 'Am I ' + a + '?'] },
    fb([R('Are {you} ' + a + '?', { sp: 'A', q: '嗎' }), R('No, {I}’m not. {I}’m ' + y + '.', { sp: 'B', v: 'm' })], '你 ' + ZA[a] + ' 嗎？ 不，我 不是。我 很 ' + ZA[y] + '。', 'B 說 No（不是）➜ A 問 的 不是 ' + y + '（' + y + ' 是 B 真的 樣子）'))); });
/* E 縮寫 */
[['I am', 'I’m', ['Im', 'I’am', 'I’re']], ['You are', 'You’re', ['Your', 'Youre', 'You’s']], ['He is', 'He’s', ['His', 'Hes', 'He’re']], ['She is', 'She’s', ['Shes', 'She’re', 'He’s']]].forEach(([a, b, d], k) => {
  const e = EQ[k];
  Q.E.push(Object.assign({ ty: 'E', ask: '✂️ 縮寫：選 一樣 的', q: a + ' ＝ ?', o: [b].concat(d) }, fb([R(a), R(b)], e[2], e[3])));
  const rv = { 'I’m': ['I is', 'I are', 'I’m am'], 'You’re': ['You is', 'Your are', 'You am'], 'He’s': ['He are', 'His is', 'He am'], 'She’s': ['She are', 'He is', 'She am'] }[b];
  Q.E.push(Object.assign({ ty: 'E', ask: '✂️ 縮寫：選 一樣 的', q: b + ' ＝ ?', o: [a].concat(rv) }, fb([R(b), R(a)], e[2], e[3]))); });
/* F 哪 一句 完全 正確 */
[['{I}’m short.', 'shortB', ['I short.', 'i’m short.', 'I’m shorts.'], '我 很 矮。', 'I 大寫、’m 不 可以 少'], ['{You}’re tall.', 'tallG', ['Your tall.', 'You tall.', 'you’re tall.'], '你 很 高。', 'You’re ＝ You are（Your ＝ 你的 ✗）'],
 ['{He}’s strong.', 'strongB', ['His strong.', 'He strong.', 'He’s strongs.'], '他 很 強壯。', 'He’s ＝ He is（His ✗）'], ['{She}’s thin.', 'thinG', ['Shes thin.', 'She thin.', 'she’s thin.'], '她 很 瘦。', 'She’s 一定 要 有 ’，句子 第一個 字母 大寫'],
 ['Are {you} tired?', 'tiredG', ['You are tired?', 'Are you tired.', 'Is you tired?'], '你 很 疲累 嗎？', '問句：Are 放 最 前面、最後 ?'], ['Are {you} happy?', 'happyB', ['Are you happy.', 'You are happy?', 'Am you happy?'], '你 快樂 嗎？', 'you 配 are；問句 最後 ?'],
 ['Yes, {I} am.', 'tiredB', ['Yes, I’m.', 'Yes, I is.', 'Yes, I are.'], '是的，我 是。', 'Yes, I am. 最後 不 可以 縮寫；I 配 am'], ['No, {I}’m not.', 'sadB', ['No, I not.', 'No, I’m no.', 'No, I’re not.'], '不，我 不是。', 'I’m not ＝ I am not（我 是 不）']].forEach(([en, p, d, z, why]) => {
  const r = R(en, { q: '嗎', v: /^(Yes|No)/.test(en) ? 'm' : '' });
  Q.F.push(Object.assign({ ty: 'F', ask: '✅ 哪 一句 英文 完全 正確？', pic: p, o: [r.en].concat(d) }, fb([r], z, why))); });
/* G 🔓 解碼（中文 方塊 放到 英文 字 正下方）*/
[['{I}’m short.', ['你', '高的']], ['{You}’re tall.', ['我', '矮的']], ['{He}’s strong.', ['她', '瘦的']], ['{She}’s thin.', ['他', '強壯的']], ['Are {you} tired?', ['我', '難過的']], ['Are {you} angry?', ['我', '快樂的']],
 ['Yes, {I} am.', ['你', '不']], ['No, {I}’m not.', ['你', '是的']], ['{I}’m sad.', ['你', '疲累的']], ['{She}’s happy.', ['他', '生氣的']], ['{He}’s tired.', ['她', '難過的']], ['How are {you}?', ['我', '什麼']]].forEach(([en, d]) => {
  const r = R(en, { q: '嗎', v: /^(Yes|No)/.test(en) ? 'm' : '' }), ans = r.t.filter(t => t.z).map(t => t.z);
  const zz = { "I’m short.": '我 很 矮。', "You’re tall.": '你 很 高。', "He’s strong.": '他 很 強壯。', "She’s thin.": '她 很 瘦。', 'Are you tired?': '你 很 疲累 嗎？', 'Are you angry?': '你 在 生氣 嗎？', 'Yes, I am.': '是的，我 是。',
    'No, I’m not.': '不，我 不是。', "I’m sad.": '我 很 難過。', "She’s happy.": '她 很 快樂。', "He’s tired.": '他 很 疲累。', 'How are you?': '你 好 嗎？' }[r.en];
  Q.G.push(Object.assign({ ty: 'G', ask: '🔓 解碼：把 中文 方塊 放到 英文 字 的 正下方', dec: r, ans, pool: ans.concat(d), sec: 40 }, fb([r], zz, '照 英文 的 順序 一個 字 一個 字 對：' + r.t.filter(t => t.z).map(t => (t.e || t.p) + ' ＝ ' + t.z).join('、')))); });
/* H 🧩 排 句子（看 圖＋對話）*/
[['tiredB', ['Are', 'you', 'tired?'], ['Is'], 'A', 'Yes, I am.'], ['angryG', ['Are', 'you', 'angry?'], ['Am'], 'A', 'Yes, I am.'], ['happyB', ['Yes,', 'I', 'am.'], ['I’m.'], 'B', 'Are you happy?'],
 ['sadG', ['No,', 'I’m', 'not.'], ['no.'], 'B', 'Are you happy?'], ['howfine', ['How', 'are', 'you?'], ['is'], 'A', 'I’m fine.'], ['strongB', ['He’s', 'strong.'], ['His'], '', '']].forEach(([p, ord, ex, who, other]) => {
  const sen = ord.join(' '), dlg = who === 'A' ? [['A', '____'], ['B', other]] : who === 'B' ? [['A', other], ['B', '____']] : null;
  const rows = who === 'A' ? [R(sen.replace(/\byou\b/, '{you}'), { sp: 'A', q: /^Are/.test(sen) ? '嗎' : '' }), R(other.replace(/\bI\b/, '{I}'), { sp: 'B', v: 'm' })] : who === 'B' ? [R(other.replace(/\byou\b/, '{you}'), { sp: 'A', q: '嗎' }), R(sen.replace(/\bI\b/, '{I}'), { sp: 'B', v: 'm' })] : [R('{He}’s strong.')];
  const z = { tiredB: '你 很 疲累 嗎？ 是的，我 是。', angryG: '你 在 生氣 嗎？ 是的，我 是。', happyB: '你 快樂 嗎？ 是的，我 是。', sadG: '你 快樂 嗎？ 不，我 不是。', howfine: '你 好 嗎？ 我 很 好。', strongB: '他 很 強壯。' }[p];
  Q.H.push(Object.assign({ ty: 'H', ask: '🧩 看 圖：點 字，照 順序 排 出 句子', pic: p, dlg, ord, extra: ex, sec: 35 }, fb(rows, z, '問句 Are 在 最 前面；回答 Yes, I am.／No, I’m not.'))); });
const QUOTA = { A: 4, B: 3, C: 4, D: 3, E: 3, F: 3, G: 3, H: 2 };
const err = []; Object.keys(QUOTA).forEach(k => { if (Q[k].length < QUOTA[k] * 2) err.push('題型 ' + k + ' 題目 太 少：' + Q[k].length);
  Q[k].forEach(q => { if (q.o && new Set(q.o).size !== q.o.length) err.push('選項 重複：' + JSON.stringify(q.o)); if (q.o && !q.pics && q.o.some(o => /[一-鿿]/.test(o))) err.push('選項 有 中文：' + JSON.stringify(q.o));
    if (q.q && /[一-鿿]/.test(q.q)) err.push('題目 有 中文：' + q.q); if (q.dlg && q.dlg.some(d => /[一-鿿]/.test(d[1]))) err.push('對話 有 中文'); }); });
if (err.length) { console.error(err.join('\n')); process.exit(1); }
const art = {}; Object.keys(ART.SCENE).forEach(k => { art[k] = ART.SCENE[k]; });
const r = L.out({ dir: __dirname, title: '三年級 第三、四課 We Can Help', css: ART.CSS, art,
  cfg: { id: 'g3l34', set: 'g3gm_l34-x25', kn: '📗 三年級 第三、四課｜25 題 闖關', home: '../g3-review/index.html', teach: 'teach/index.html', t1: '📗 三年級 第三、四課', t2: 'We Can Help', t3: '我們 可以 幫忙：I’m tall.／Are you happy?', stuMin: 3, gameName: '題目 每 次 都 不一樣・答錯 有 綠底 解說',
    note: '老師 依 課本、上課 PPT 設計 的 練習。每 個 英文 字 下面：雙語 注音（子音 藍、母音 紅、不 發音 灰、唸 字母 名字 黃底）＋中文；點 一個 字 ＝ 再 聽 一次。',
    trail: ['💪', '📏', '😊', '😢', '😠', '😴', '🙋', '⭐'] },
  scenes: S, stu: STU, secs: SEC, qb: Q, quota: QUOTA });
/* 2026-12-24 第一百四十六次 老師第 7 點：學生大廳多一顆〔🏰 三國的秘密〕（be.html）；第一百四十八次 第 12 點：〔🎄 Merry Christmas〕（teach/ 最後一個分頁）*/
{ const fs = require('fs'), f = require('path').join(__dirname, 'index.html'), h = fs.readFileSync(f, 'utf8'), k = '<button class="big b4" id="goR" hidden></button>'; if (h.indexOf(k) < 0) throw new Error('大廳找不到放按鈕的地方'); fs.writeFileSync(f, h.replace(k, '<button class="big b2" id="goBE" onclick="location.href=\'be.html\'">🏰 三國的秘密：am・is・are<small>自己發現秘密・秒懂表格・圖表</small></button>\n  <button class="big b2" id="goXM" onclick="location.href=\'teach/index.html#t6\'">🎄 Merry Christmas<small>單字・句子・3D 秒懂動畫</small></button>\n  ' + k)); }
console.log('g3l34 ok：動畫 ' + S.length + ' 頁（學生 版 ' + STU.length + ' 頁）、題庫 ' + Object.keys(Q).map(k => k + ' ' + Q[k].length).join('、') + '、語音 ' + r.say + ' 句');
