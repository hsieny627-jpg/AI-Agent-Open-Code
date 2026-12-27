/* g4sent/_build.js — 四年級 期末句型：看中文，寫英文句子（秒懂動畫＋25 題闖關）
 * 2026-12-25 第一百五十次 第 8 點。規格 ../g3sent/CLAUDE.md（兩個年級同一份）；頁型 ../lesson/_sent.js
 *   TTS_MODELS=<模型> node g4sent/_build.js （有新句子才要模型）
 * 依據：課本第 3、4 課（Where are you? I’m in the living room. Where’s Ken? He’s in the kitchen.／Do you have a turtle? Yes, I do. No, I don’t. I have a dog.）、老師雲端資料夾「四年級 上學期 - 期末 句型」的逐字中文和公式。
 * 🔒 不放學生寫錯的句子（老師第七十七次）；選項只有正確的英文；題目用中文句子 ＝ 老師這一點自己指定的（看中文題目，寫英文句子）。考卷內容、人名不進這裡。 */
const path = require('path');
const ART = require('../g4l34/_art.js'), SENT = require('../lesson/_sent.js');
const GL = { where: '在哪裡', who: '誰', am: '是', is: '是', are: '是', "'m": '是', "'re": '是', "'s": '是', in: '在', the: '這間', i: '我', you: '你', he: '他', she: '她', it: '它（牠）', we: '我們', they: '他們',
  your: '你的', mom: '媽媽', dad: '爸爸', grandpa: '爺爺', grandma: '奶奶', father: '爸爸', mother: '媽媽', brother: '哥哥', sister: '姊姊', bathroom: '浴室', bedroom: '臥室', kitchen: '廚房', 'dining room': '飯廳', 'living room': '客廳', do: '有', "don't": '沒有', have: '養', a: '一隻', not: '不', yes: '是的', no: '不',
  bird: '鳥', rabbit: '兔子', turtle: '烏龜', cat: '貓', dog: '狗', fish: '魚', ken: 'Ken' };
const HL = { i: 'gold', you: 'pink', he: 'blue', she: 'mag', it: 'green', we: 'pink', they: 'pink', dad: 'blue', mom: 'mag', grandpa: 'blue', grandma: 'mag', father: 'blue', mother: 'mag', brother: 'blue', sister: 'mag', ken: 'blue' };
const L = require('../lesson/_lib.js')(GL, HL), T1 = w => L.row(w)[0];
/* a fish ＝ 一條；問句最前面的 Do ＝ 嗎（照四年級第三、四課的網頁）*/
const R = (en, o) => { o = Object.assign({}, o || {}); const z = {}; if (/\ba fish\b/.test(en)) z.a = '一條'; if (/^Do /.test(en)) z.do = '嗎'; o.z = Object.assign(z, o.z || {}); return L.R(en, o); };
const RM = { bath: ['bathroom', '浴室'], bed: ['bedroom', '臥室'], kit: ['kitchen', '廚房'], din: ['dining room', '飯廳'], liv: ['living room', '客廳'] }, RK = Object.keys(RM);
const PZ = { cat: '貓', dog: '狗', bird: '鳥', fish: '魚', rabbit: '兔子', turtle: '烏龜' }, PK = Object.keys(PZ);
/* 誰：英文（句首）、中文、是、縮寫、中文塊的顏色、圖用誰、問句裡怎麼寫、上色的字 */
const WHO = { I: ['I', '我', 'am', 'I’m', 's1', 'I'], You: ['You', '你', 'are', 'You’re', 's2', 'B'], He: ['He', '他', 'is', 'He’s', 's3', 'B'], She: ['She', '她', 'is', 'She’s', 's4', 'G'] };
const W4 = ['I', 'You', 'He', 'She'];
/* 誰在哪裡 */
const FL = (w, r) => `${w} ${WHO[w][2]} in the ${RM[r][0]}.`, CT = (w, r) => `${WHO[w][3]} in the ${RM[r][0]}.`;
const RF = (w, r, o) => R(`{${w}} ${WHO[w][2]} in the ${RM[r][0]}.`, o), RC = (w, r, o) => R(`{${w}}${WHO[w][3].slice(w.length)} in the ${RM[r][0]}.`, o);
const zst = (w, r) => WHO[w][1] + '在' + RM[r][1] + '。', SP = (w, r) => WHO[w][1] + ' 在 ' + RM[r][1] + '。';
/* 問在哪裡：[問句完整, 問句縮寫, 中文塊, 顏色, 回答的人] */
const ASK = { you: ['Where are {you}?', '', '你', 's2', 'I'], he: ['Where is {he}?', 'Where’s {he}?', '他', 's3', 'He'], she: ['Where is {she}?', 'Where’s {she}?', '她', 's4', 'She'],
  mom: ['Where is {your mom}?', 'Where’s {your mom}?', '你的媽媽', 's4', 'She'], dad: ['Where is {your dad}?', 'Where’s {your dad}?', '你的爸爸', 's3', 'He'] };
const pl = s => s.replace(/[{}]/g, ''), AK = Object.keys(ASK);
const RA = (k, o) => R(ASK[k][0], o), RAC = (k, o) => R(ASK[k][1] || ASK[k][0], o);
const zqa = k => ASK[k][2] + '在哪裡？', SQA = k => ({ mom: '你的 媽媽', dad: '你的 爸爸' }[k] || ASK[k][2]) + ' 在 哪裡？';
/* 養寵物 */
const RD = (p, o) => R(`Do {you} have a ${p}?`, o), RH = (w, p, o) => R(`{${w}} have a ${p}.`, o);
const zqd = p => '你養' + PZ[p] + '嗎？', SQD = p => '你 養 ' + PZ[p] + ' 嗎？', CL = p => (p === 'fish' ? '一條' : '一隻');
const zsh = (w, p) => WHO[w][1] + '養' + PZ[p] + '。', SPH = (w, p) => WHO[w][1] + ' 養 ' + PZ[p] + '。';
const nP = (p, k) => PK[(PK.indexOf(p) + k) % 6], nR = (r, k) => RK[(RK.indexOf(r) + k) % 5];
/* 順序 ＝ 老師 2026-12-26 訊息 51 指定 */
const SEC = ['👑 我、你、他、她配哪一個「是」', '🏠 5 個房間', '✍️ 誰在哪裡', '❓ 問「在哪裡」', '🐶 你養…嗎？', '💬 問和答', '✅ 標點和檢查', '🧩 意思完整嗎？in the＋房間'];
const S = [], sc = o => { S.push(o); return S.length - 1; };
const C = (k, t) => '<span class="c-' + k + '">' + t + '</span>';
/* ── 👑 我、你、他、她 ➜ 誰配哪一個「是」➜ 四個縮寫 ── */
const eqO = (a, b, d, p) => ({ a: R(a), b: R(b), drop: d || [1, 0], pop: p || [1, 0] });
const iHs = sc({ id: 'hs', sec: 0, kind: 'cards', cols: 4, it: [['我', '#FFD84D', 'I'], ['你', '#C3A0FF', 'you'], ['他', '#7FC8FF', 'he'], ['她', '#FF9A9A', 'she']].map((x, k) => ({ ch: k < 2 ? [x[0]] : [x[0], x[1]], r: R('{' + x[2] + '}'), tag: ['永遠大寫', '', '男生', '女生'][k] })),
  toc: '我、你、他、她', tocE: 'I　you　he　she', h: '先看中文：我、你、他、她', z: '「他」是男生 ➜ he；「她」是女生 ➜ she' });

const iBe = sc({ id: 'be', sec: 0, kind: 'pron', be: 1, grp: [{ c: 'gold', w: [T1('I')], be: T1('am'), say: ['I am'] }, { c: 'green', w: [T1('he'), T1('she'), T1('it')], be: T1('is'), say: ['He is', 'She is', 'It is'] },
  { c: 'pink', w: [T1('you'), T1('we'), T1('they')], be: T1('are'), say: ['You are', 'We are', 'They are'] }], toc: '我是、他是、你是', tocE: 'I am／he is／you are', h: '誰配哪一個「是」？', z: 'am、is、are 都是「是」', n: 'I 配 am；he、she、it 配 is；you、we、they 配 are' });
['I am', 'He is', 'She is', 'It is', 'You are', 'We are', 'They are', 'I', 'he', 'she', 'it', 'you', 'we', 'they'].forEach(t => L.say(t));
const iEq = sc({ id: 'eq', sec: 0, kind: 'eq', be: 1, eqs: W4.map(w => eqO(`${w} ${WHO[w][2]}`, WHO[w][3])), toc: '縮寫：我是、你是、他是、她是', tocE: 'I’m You’re He’s She’s', h: '縮寫：紅色的字母不見了 ➜ 換成 ’', z: '我是、你是、他是、她是', n: 'a 或 i 不見了，那裡放一個 ’' });
/* ── 🏠 5 個房間：一間一頁、真的照片（老師：圖案不夠清楚、5 個擠在同一頁、看不到中間空一格）── 照片出處 g4sent/ph/credits.json */
[['bed', 3, '[bed]（床）＋[room]（房間）➜ 1 個字，連在一起寫'], ['bath', 4, '[bath]（洗澡）＋[room]（房間）➜ 1 個字，連在一起寫'], ['kit', 0, '1 個字，連在一起寫'], ['din', 6, '2 個字 ➜ 中間[空一格]', 1], ['liv', 6, '2 個字 ➜ 中間[空一格]', 1]]
  .forEach(([k, cut, t, two]) => sc({ id: 'rm_' + k, sec: 1, kind: 'room', p: 'ph/' + k + '.jpg', zh: RM[k][1], r: R(RM[k][0]), cut, two: two || 0, t, pt: 1, toc: RM[k][1], tocE: RM[k][0], h: '房間：' + RM[k][1] }));
/* ── ✍️ 誰在哪裡 ── */
/* 中文塊：[字, 顏色]；在、養 ＝ 薄荷綠（v）*/
const ZTF = (w, r) => [[WHO[w][1], WHO[w][4]], ['在', 'v'], [RM[r][1], 'a'], ['。', 'p']], ZTH = (w, p) => [[WHO[w][1], WHO[w][4]], ['養', 'v'], [PZ[p], 'a'], ['。', 'p']], ZTD = p => [['你', 's2'], ['養', 'v'], [PZ[p], 'a'], ['嗎', 'q'], ['？', 'p']];
const bst = (w, r, o) => { const x = WHO[w], two = / /.test(RM[r][0]); return Object.assign({ sec: 2, kind: 'build', zt: ZTF(w, r), r: RF(w, r), sh: RC(w, r),
  st: [{ z: 0, e: 0, t: x[1] + ' ➜ [' + w + ']　' + (w === 'I' ? 'I 永遠大寫' : '第一個字母大寫') }, { e: 1, gap: 1, t: '中文沒有寫「是」，英文一定要寫：[' + w + '] 配 [' + x[2] + ']', w: 2100 }, { z: 1, e: 2, t: '在 ➜ [in]' },
    { e: 3, gap: 1, t: '房間前面一定要寫 [the]（這間）', w: 2000 }, { z: 2, e: 4, t: RM[r][1] + ' ➜ [' + RM[r][0] + ']　' + (two ? '2 個字，中間空一格' : '1 個字，連在一起寫') }, { z: 3, e: 5, t: '說完了 ➜ 最後寫句點' }],
  toc: zst(w, r), tocE: FL(w, r), h: '看中文，寫英文' }, o || {}); };
/* 老師 2026-12-26 訊息 51 指定的四頁和順序：我在浴室 ➜ 你在客廳 ➜ 他在臥室 ➜ 她在廚房 */
sc(bst('I', 'bath', { id: 'b5' })); sc(bst('You', 'liv', { id: 'b6' })); sc(bst('He', 'bed', { id: 'b1' })); sc(bst('She', 'kit', { id: 'b7' }));
/* ── ❓ 問「在哪裡」── */
const bqw = (k, o) => { const x = ASK[k], fam = k === 'mom' || k === 'dad', be = k === 'you' ? 'are' : 'is';
  return Object.assign({ sec: 3, kind: 'build', zt: (fam ? [['你的', 's2'], [x[2].slice(2), x[3]]] : [[x[2], x[3]]]).concat([['在哪裡', 'q'], ['？', 'p']]), r: RA(k), sh: x[1] ? RAC(k) : null,
    st: [{ fl: [[fam ? 2 : 1, 0], [fam ? 3 : 2, fam ? 4 : 3, 1]], t: '問「在哪裡」➜ 最前面 [Where]，最後面 [?]' }, { e: 1, gap: 1, t: '中文沒有寫「是」，英文一定要寫：[' + (fam ? k : k) + '] 配 [' + be + ']', w: 2100 }].concat(fam ? [{ z: 0, e: 2, t: '你的 ➜ [your]' }, { z: 1, e: 3, t: x[2].slice(2) + ' ➜ [' + k + ']' }] : [{ z: 0, e: 2, t: x[2] + ' ➜ [' + k + ']　不是第一個字，小寫' }])
      .concat([{ z: fam ? 3 : 2, e: fam ? 4 : 3, t: '在問人 ➜ 最後寫問號 [?]' }]), toc: zqa(k), tocE: pl(x[0]), h: '看中文，寫英文' }, o || {}); };
const iW3 = sc({ id: 'w3', sec: 3, kind: 'rows', rows: [RA('you'), RA('he'), RA('she')], toc: '你、他、她在哪裡？', tocE: 'Where are you?／Where is he?', h: '3 句一起看：Where 的後面是哪一個「是」？', z: '你 在 哪裡？ 他 在 哪裡？ 她 在 哪裡？', n: 'you 配 are；he、she 配 is' });
/* 老師 2026-12-26 訊息 51 重點 6：Where is he? ➜ Where’s he?。真的常不常用（電影對話 617 部：Where is he? 102 次、Where’s he? 1 次；Where’s＋人名 307 次、Where is＋人名 50 次）➜ g3sent/2026-12-26_訊息51_查證.md */
const EV = require('./_ev.js')(R);   /* 〔📊 為什麼？看研究證據〕（老師 2026-12-27 訊息 92 第 5、40、41 點）*/
sc({ id: 'ws', sec: 3, kind: 'cut', it: [[RA('he'), RAC('he')], [RA('she'), RAC('she')]], best: { t: '平常最常說', rows: [RA('he'), RA('she')] }, ev: EV.wis, toc: '縮寫：他在哪裡？她在哪裡？', tocE: 'Where is he? ＝ Where’s he?', h: '縮寫：Where is ＝ Where’s', z: '' });
sc(bqw('he', { id: 'q1' })); sc(bqw('you', { id: 'q2' })); sc(bqw('mom', { id: 'q3' }));
const iEq2 = sc({ id: 'eq2', sec: 3, kind: 'eq', be: 1, eqs: [eqO('Where is', 'Where’s'), eqO('do not', 'don’t', [1, 1], [0, 3])], toc: '縮寫：在哪裡是、沒有', tocE: 'Where’s　don’t', h: '縮寫：紅色的字母不見了 ➜ 換成 ’', z: '在哪裡是、沒有', n: 'i 或 o 不見了，那裡放一個 ’' });
/* 老師 2026-12-26 訊息 51 重點 9：「為何上面是直述句、下面是問句？」➜ 改成跟真的對話一樣：上面問、下面答，一條一條線連下來 */
sc({ id: 'fw', sec: 3, kind: 'ask', rows: [R(ASK.he[0], { sp: 'A' }), R(`{He} is in the ${RM.bed[0]}.`, { sp: 'B', v: 'm' })],
  lk: [[2, [0], '回答的時候 [he] 跑到最前面，變大寫 [He]', '#7FC8FF'], [1, [1], '[is] 跟在後面', '#FFFFFF'], [0, [2, 3, 4], '問 [Where]（在哪裡）➜ 回答地方：[in the bedroom]', '#22C55E'], [3, [5], '問號 ➜ 變成句點', '#FAFF2B']],
  toc: '他在哪裡？➜ 他在臥室。', tocE: 'Where is he? ➜ He is …', h: '先問，再回答', z: '他 在 哪裡？ 他 在 臥室。', n: '問 Where ➜ 回答地方；問句寫問號，回答寫句點' });
/* ── 🐶 你養…嗎？── */
const iPt = sc({ id: 'pt', sec: 4, kind: 'cards', cols: 3, colp: 2, it: PK.map(p => ({ p: 'pt_' + p, r: R('a ' + p) })), sm: 1, toc: '6 種寵物', tocE: 'a cat　a dog　a bird…', h: '6 種寵物：前面都有 a', z: '一隻 貓、一隻 狗、一隻 鳥、一條 魚、一隻 兔子、一隻 烏龜' });
const bqd = (p, o) => Object.assign({ sec: 4, kind: 'build', zt: ZTD(p), r: RD(p),
  st: [{ fl: [[3, 0], [3, 5, 1]], t: '有「嗎」＝在問人 ➜ 最前面 [Do]，最後面 [?]' }, { z: 0, e: 1, t: '你 ➜ [you]' }, { z: 1, e: 2, t: '養 ➜ [have]' }, { e: 3, gap: 1, t: '中文沒有寫「' + CL(p) + '」，英文一定要寫 [a]', w: 2100 }, { z: 2, e: 4, t: PZ[p] + ' ➜ [' + p + ']' }, { z: 4, e: 5, t: '在問人 ➜ 最後寫問號 [?]' }],
  toc: zqd(p), tocE: `Do you have a ${p}?`, h: '看中文，寫英文' }, o || {});
const iD1 = sc(bqd('cat', { id: 'd1' })), iD2 = sc(bqd('turtle', { id: 'd2' }));
/* 「嗎」的魔法（老師訊息 41，跟三年級一樣）：加上「嗎」➜ 最前面多一個 Do，句點變問號；拿掉「嗎」➜ Do 不見了。下面的按鈕可以一直按 */
const iFd = sc({ id: 'fd', sec: 4, kind: 'ma', toc: '「嗎」的魔法', tocE: 'You have … ⇄ Do you have …?', h: '「嗎」的魔法：加上去，再拿掉', a: RH('You', 'dog'), b: RD('dog'), mv: [-1, 0, 1, 2, 3, 4], hot: 0, za: ZTH('You', 'dog'), zb: ZTD('dog'),
  t0: '有「嗎」➜ [Do] 在最前面，最後是 [?]', t1: '加上「嗎」＝在問人', t2: '「嗎」變成 [Do]，放在最前面；[you] 變小寫', t3: '句點變成問號：[?]', t4: '拿掉「嗎」＝沒有在問', t5: '[Do] 不見了，[You] 變大寫', t6: '問號變成句點' });
/* ── 💬 問和答 ── */
const LK = '問 ' + C('pink', 'you（你）') + ' ➜ 答 ' + C('gold', 'I（我）');
const iYn = sc({ id: 'yn', sec: 5, kind: 'rows', rows: [RD('dog', { sp: 'A' }), R('Yes, {I} do.', { sp: 'B', v: 'm' }), R('No, {I} don’t.', { sp: 'B', v: 'm' })], link: [[0, 1], [1, 2], LK], toc: '是的，我有。／不，我沒有。', tocE: 'Yes, I do.／No, I don’t.', h: '用 Do 問 ➜ 用 do 回答', z: '你 養 狗 嗎？ 是的，我 有。／不，我 沒有。', n: 'Yes、No 後面有逗號；don’t ＝ do not' });
/* 老師 2026-12-26 訊息 51：重點 13 的前一頁。同一頁先看回答說問句，再反過來 */
sc({ id: 'qa0', sec: 5, kind: 'qa', blank: 0, zq: '你在哪裡？', rows: [RA('you', { sp: 'A' }), RC('I', 'din', { sp: 'B', v: 'm' })],
  cl: [{ g: [2, 3, 4], f: [0], t: '回答的是「哪一間」➜ 問 [Where]' }, { g: [0, 1], f: [1, 2], t: '回答 [I’m]（我是）➜ 問 [are you]' }, { g: [], f: [3], t: '在問人 ➜ 最後寫問號 [?]' }],
  rev: { zq: '我在飯廳。', cl: [{ g: [2], f: [0, 1], t: '問 [you]（你）➜ 回答 [I’m]（我是）' }, { g: [0], f: [2, 3, 4, 5], t: '問 [Where]（在哪裡）➜ 回答 [in the dining room]，最後是句點' }] },
  toc: '看回答說問句 ⇄ 看問句說答句', tocE: 'Where are you? ⇄ I’m in …', h: '看回答，說問句 ➜ 再反過來', z: '你 在 哪裡？ 我 在 飯廳。' });
const iQa1 = sc({ id: 'qa1', sec: 5, kind: 'qa', blank: 0, zq: '他在哪裡？', rows: [RA('he', { sp: 'A' }), RC('He', 'kit', { sp: 'B', v: 'm' })],
  cl: [{ g: [2, 3, 4], f: [0], t: '回答的是「哪一間」➜ 問 [Where]' }, { g: [0, 1], f: [1, 2], t: '回答 [He’s]（他是）➜ 問 [is he]' }, { g: [], f: [3], t: '在問人 ➜ 最後寫問號 [?]' }],
  toc: '看回答，說問句', tocE: 'A: ________', h: '看回答，說問句', z: '他 在 哪裡？ 他 在 廚房。' });
const iQa2 = sc({ id: 'qa2', sec: 5, kind: 'qa', blank: 1, zq: '她在廚房。', rows: [RAC('mom', { sp: 'A' }), RC('She', 'kit', { sp: 'B', v: 'm' })],
  cl: [{ g: [2, 3], f: [0], t: '[mom]（媽媽）是女生 ➜ 回答 [She]（她）' }, { g: [1], f: [1], t: 'She 配 is ➜ 縮寫 [She’s]' }, { g: [0], f: [2, 3, 4, 5], t: '問「在哪裡」➜ 回答 [in the kitchen]，最後是句點' }],
  ans: { He: RC('He', 'kit', { sp: 'B', v: 'm' }), She: RC('She', 'kit', { sp: 'B', v: 'm' }) },
  fam: [['dad', '爸爸', 'He'], ['father', '爸爸', 'He'], ['brother', '哥哥', 'He'], ['grandpa', '爺爺', 'He'], ['mom', '媽媽', 'She'], ['mother', '媽媽', 'She'], ['sister', '姊姊', 'She'], ['grandma', '奶奶', 'She']].map(([e, z, g]) => ({ e, z, g, r: R(`Where’s {your ${e}}?`, { sp: 'A' }) })),
  toc: '看問句，說答句（換家人練習）', tocE: 'B: He’s … ／ She’s …', h: '看問句，說答句', z: '' });
const iQa3 = sc({ id: 'qa3', sec: 5, kind: 'qa', blank: 1, zq: '不，我沒有。我養魚。', rows: [RD('cat', { sp: 'A' }), R('No, {I} don’t. {I} have a fish.', { sp: 'B', v: 'm' })],
  cl: [{ g: [0], f: [0, 1], t: '「不」➜ 先寫 [No]，再寫逗號' }, { g: [0, 1], f: [2, 3, 4], t: '用 [Do] 問 ➜ 回答 [I don’t]（我沒有）' }, { g: [2, 3], f: [5, 6, 7, 8, 9], t: '再說真的養什麼：[I have a fish]' }],
  toc: '不，我沒有。我養魚。', tocE: 'No, I don’t. I have …', h: '少一句回答：看問句，補回來', z: '你 養 貓 嗎？ 不，我 沒有。我 養 魚。' });
/* ── ✅ 標點、檢查 ── */
const iPu = sc({ id: 'pu', sec: 6, kind: 'pun', it: [{ m: '.', n: '句點', r: RH('I', 'dog'), t: '說完了', at: [4] }, { m: '?', n: '問號', r: RA('you'), t: '在問人', at: [3] }, { m: ',', n: '逗號', r: R('Yes, {I} do.', { v: 'm' }), t: 'Yes、No 後面，停一下', at: [1] }, { m: '’', n: '撇號', r: RAC('he'), t: '字母不見了，放在那裡', ap: 1 }],
  toc: '4 個標點', tocE: '.　?　,　’', h: '4 個標點：什麼時候寫？' });
const iCk = sc({ id: 'ck', sec: 6, kind: 'chk', rows: [RF('She', 'bath'), RA('he'), RD('bird')], toc: '寫完檢查 5 件事', tocE: '✔✔✔✔✔', h: '寫完，自己檢查 5 件事', z: '她 在 浴室。他 在 哪裡？你 養 鳥 嗎？' });
/* ── 🧩 意思完整嗎？（老師 2026-12-26 訊息 76，放在最後一頁）── 老師的 6 步照原來的順序：bedroom ➜ the bedroom ➜ in the bedroom ➜ I’m ➜ I’m in the bedroom ➜ I’m in the bedroom.
   預設英文字下面沒有中文，按〔中文〕才有（老師指定）。寫「還不完整」不寫「錯」：回答 Where are you? 只說 In the bedroom. 也可以（電影對白常有）。
   依據：617 部電影對白 in the＋五個房間 148 次、沒有 the 只有 1 次；一塊一塊學 https://doi.org/10.1002/rev3.3413 ；the 是中文母語的人最容易漏的字 https://doi.org/10.1191/026765800672262975 */
sc({ id: 'mw', sec: 7, kind: 'whole', ev: EV.art, toc: '意思完整嗎？一塊一塊接起來', tocE: 'bedroom ➜ I’m in the bedroom.', h: '意思完整嗎？',
  st: [{ r: R('bedroom'), ok: 0, q: '哪一間？', t: '哪一間臥室？｜➜ 前面要加 [the]（這間）' },
    { r: R('the bedroom'), ok: 0, q: '裡面？｜外面？', pz: '裡面？', q2: '外面？', t: '在臥室裡面？還是外面？｜➜ 前面要加 [in]', fr: [0, [0, 0]] },
    { r: R('in the bedroom'), ok: 0, q: '誰？', pz: '誰？', t: '<u class="uv">in the bedroom</u> ＝ 一個組合。｜誰在臥室？ ➜ 前面要加「誰」', fr: [0, [1, 0], [1, 1]], bx: [[0, 2, '']], w: 3200 },
    { r: R('{I}’m'), ok: 0, q: '在哪裡？', pz: '我在哪裡？', t: '我在哪裡？｜➜ 後面要加「地方」', bx: [[0, 1, 'gd']] },
    { r: R('{I}’m in the bedroom'), ok: 2, q: '還少句點', pz: '意思完整了！', t: '意思完整了！｜➜ 最後還少一個句點 [.]', fr: [[3, 0], [3, 1], [2, 0], [2, 1], [2, 2]], bx: [[0, 1, 'gd'], [2, 4, '']], bi: 1, w: 3000 },
    { r: R('{I}’m in the bedroom.'), ok: 1, q: '完整！', pz: '完整的一句！', t: '大寫、’、空一格、句點都有｜➜ 完整的一句！', fr: [[4, 0], [4, 1], [4, 2], [4, 3], [4, 4], 0], bx: [[0, 1, 'gd'], [2, 4, '']], bi: 1 }],
  end: '<u class="u1">I’m</u> 誰＋是｜<u class="uv">in the bedroom</u> 在哪裡｜<u>.</u> 句點' });
/* ── 🧩 還要加什麼字？（老師 2026-12-27 訊息 92 第 20 點：「請引導學生逐步思考，請問學生：還需要加什麼英文單字，讓整句話的意思更完整並且不會造成溝通上的誤解」）──
   ① 少了「誰」② 少了「在…裡面」「這間」③ 自己說整句，字一個一個不見。左邊 ＝ 我想說的，右邊 ＝ 別人聽到的；兩張照片一樣了 ＝ 別人聽懂了。照片出處 ph/credits.json */
const NB = { 'Where': '[Where] ＝ 在哪裡，是在問別人', 'Do': '[Do] ＝「嗎」，是在問別人' };
sc({ id: 'nw1', sec: 7, kind: 'add', ev: EV.col, r: RC('She', 'kit'), on: [2, 3, 4], so: [['in the kitchen', [2, 3, 4]]], p: 'nw_kit', zl: '她在廚房。', ch: [2, 4],
  st: [{ p: 'nw_kitq', z: [['誰？', 50, 36]], zr: '誰在廚房？', q: '別人不知道是「誰」。還要加哪一個英文字？', o: ['She’s', 'He’s', 'Where', 'Do'], put: [0, 1], y: '[She]（她）＋[’s]（是）➜ 知道是誰了', no: { 'He’s': '[He] ＝ 他（男生）。照片是女生，再想一想', 'Where': NB.Where + '。現在少的是「誰」', 'Do': NB.Do + '。現在少的是「誰」' } }],
  toc: '還要加什麼字？① 誰', tocE: 'in the kitchen ➜ She’s …', h: '還要加什麼字？① 誰' });
sc({ id: 'nw2', sec: 7, kind: 'add', r: RC('He', 'bath'), on: [0, 1, 4], so: [['He’s', [0, 1]], ['bathroom', [4]]], p: 'nw_bath', zl: '他在浴室。', ch: [2, 4],
  st: [{ p: 'nw_bathq', z: [['外面？', 20.5, 13], ['裡面？', 70, 13]], zr: '在裡面？在外面？', q: '別人不知道他在「裡面」。還要加哪一個英文字？', o: ['in', 'a', 'have', 'Where'], put: [2], y: '[in] ＝ 在…裡面', no: { a: '[a] ＝ 一間。現在少的是「在…裡面」', have: '[have] ＝ 養。現在少的是「在…裡面」', 'Where': NB.Where + '。現在要說「在…裡面」' } },
    { p: 'nw_bathw', z: [['哪一間？', 27, 15]], zr: '在哪一間浴室？', q: '還少一個字！是「這間」浴室。加哪一個？', o: ['the', 'a', 'in', 'do'], put: [3], y: '[the] ＝ 這間（家裡的這一間）', no: { a: '[a] ＝ 某一間，別人不知道是哪一間', 'in': '[in] 前面已經有了', 'do': '[do] ＝ 有。現在少的是「這間」' } }],
  toc: '還要加什麼字？② 在…裡面', tocE: 'He’s … bathroom ➜ in the', h: '還要加什麼字？② 在…裡面' });
sc({ id: 'nw3', sec: 7, kind: 'add', r: RC('I', 'liv'), on: [], so: [], p: 'nw_liv', zl: '我在客廳。', ch: [2, 4], hide: [[2, 3], [0, 1, 2, 3, 4, 5]],
  st: [{ p: 'nw_dark', z: [['？？？', 50, 50]], zr: '什麼都不知道', q: '先說「誰」。加哪一個？', o: ['I’m', 'You’re', 'He’s', 'She’s'], put: [0, 1], y: '[I]（我）＋[’m]（是）', no: { 'You’re': '[You] ＝ 你。中文是「我」', 'He’s': '[He] ＝ 他。中文是「我」', 'She’s': '[She] ＝ 她。中文是「我」' } },
    { p: 'nw_livi', z: [['在哪裡？', 74, 40]], zr: '我在哪裡？', q: '再說「在…裡面」。加哪一組？', o: ['in the', 'Where is', 'do not', 'have a'], put: [2, 3], y: '[in]（在）＋[the]（這間）', no: { 'Where is': '[Where is] 是問別人「在哪裡」。現在要說自己在哪裡', 'do not': '[do not] ＝ 沒有', 'have a': '[have a] ＝ 養一隻' } },
    { p: 'nw_livw', z: [['哪一間？', 72, 26]], zr: '我在哪一間？', q: '最後說「哪一間」。加哪一個？', o: ['living room', 'dining room', 'bedroom', 'kitchen'], put: [4], y: '[living room] ＝ 客廳，2 個字，中間[空一格]', no: { 'dining room': '[dining room] ＝ 飯廳。中文是「客廳」', bedroom: '[bedroom] ＝ 臥室。中文是「客廳」', kitchen: '[kitchen] ＝ 廚房。中文是「客廳」' } },
    { p: 'nw_liv', z: [], zr: '我在客廳。', q: '意思完整了！寫完，最後還少什麼？', o: ['.', '?', ',', '’'], put: [5], y: '說完了 ➜ 句點', no: { '?': '問號 ＝ 在問人。這句不是問別人', ',': '逗號 ＝ 停一下，還沒說完', '’': '[’] 前面的 I’m 已經有了' } }],
  toc: '還要加什麼字？③ 自己說整句', tocE: 'I’m in the living room.', h: '還要加什麼字？③ 自己說整句' });
['in the kitchen', 'in the bathroom', 'in the living room', 'in the bedroom', 'in the', 'in', 'the', 'bathroom', 'living room', 'She’s', 'He’s', 'I’m', 'a cat'].forEach(t => L.say(t));
/* 學生自學版 ＝ 全部的頁（老師 2026-12-26：目次少了號碼 ➜ 兩個版本一樣多、號碼一樣）；要快 ➜〔⏩ 快速複習〕*/
const STU = S.map((_, i) => i);
/* ════ 25 題闖關：愈後面，自己寫愈多 ════ */
const Q = { A: [], B: [], C: [], D: [], E: [], F: [], G: [], H: [], I: [], J: [], K: [], L: [], M: [], N: [], O: [], P: [] };
const fb = (rows, z, why, fp) => ({ ft: rows, fe: rows.map(r => r.en).join(' '), fz: z, why, fp: fp || '' });
const picW = (w, r) => 'r_' + r + '_' + WHO[w][5];
const WY = w => (w === 'I' ? 'I（我）配 am' : w === 'You' ? 'you（你）配 are' : w.toLowerCase() + '（' + WHO[w][1] + '）配 is') + '；房間前面一定要寫 in the';
const WQ = k => 'Where 在最前面，再來是「是」：' + (k === 'you' ? 'you 配 are' : k + ' 配 is') + '；最後是問號';
const WD = p => '有「嗎」➜ Do 在最前面；' + p + ' 前面要寫 a；最後是問號';
const BEO = b => [b].concat(['am', 'is', 'are'].filter(x => x !== b));
/* 誰＋房間：每一個人、每一間都輪到 */
const PAIR = []; W4.forEach((w, i) => RK.forEach((r, k) => { if ((i + k) % 5 !== 4) PAIR.push([w, r]); }));   /* 16 句 */
PAIR.forEach(([w, r], k) => {
  if (k % 2 === 0) Q.A.push(Object.assign({ ty: 'A', ask: '✏️ 少了哪一個字？', zq: zst(w, r), q: `${w} ____ in the ${RM[r][0]}.`, o: BEO(WHO[w][2]), o3: 1 }, fb([RF(w, r)], SP(w, r), WY(w))));
  else Q.B.push(Object.assign({ ty: 'B', ask: '✏️ 少了哪一個字？', zq: zst(w, r), q: `${w} ${WHO[w][2]} in the ____.`, o: [r, nR(r, 1), nR(r, 2), nR(r, 3)].map(x => RM[x][0]) }, fb([RF(w, r)], SP(w, r), RM[r][0] + ' ＝ ' + RM[r][1], picW(w, r)))); });
AK.forEach(k => Q.A.push(Object.assign({ ty: 'A', ask: '✏️ 少了哪一個字？', zq: zqa(k), q: `Where ____ ${pl(ASK[k][0]).replace(/^Where (is|are) /, '')}`, o: BEO(k === 'you' ? 'are' : 'is'), o3: 1 }, fb([RA(k)], SQA(k), WQ(k)))));
PK.forEach(p => Q.B.push(Object.assign({ ty: 'B', ask: '✏️ 少了哪一個字？', zq: zqd(p), q: 'Do you have a ____?', o: [p, nP(p, 1), nP(p, 2), nP(p, 4)] }, fb([RD(p)], SQD(p), p + ' ＝ ' + PZ[p], 'pt_' + p))));
W4.forEach((w, i) => [RK[i], RK[(i + 2) % 5]].forEach(r => Q.C.push(Object.assign({ ty: 'C', ask: '✏️ 少了哪一個字？', zq: zst(w, r), q: `____ in the ${RM[r][0]}.`, o: [WHO[w][3]].concat(W4.filter(y => y !== w).map(y => WHO[y][3])) }, fb([RC(w, r)], SP(w, r), WHO[w][1] + ' ➜ ' + w + '；' + WHO[w][3] + ' ＝ ' + w + ' ' + WHO[w][2])))));
['he', 'she', 'mom', 'dad'].forEach(k => Q.C.push(Object.assign({ ty: 'C', ask: '✏️ 少了哪一個字？', zq: zqa(k), q: `____ ${pl(ASK[k][0]).replace(/^Where is /, '')}`, o: ['Where’s', 'Who’s', 'What’s'], o3: 1 }, fb([RAC(k)], SQA(k), '在哪裡 ➜ Where；Where’s ＝ Where is'))));
/* D 排字卡：直述句／E 排字卡：問句（多兩張：大小寫或另一個「是」、標點）*/
PAIR.forEach(([w, r]) => { const b = WHO[w][2];
  Q.D.push(Object.assign({ ty: 'D', ask: '🧩 看中文，把字卡排成一句', zq: zst(w, r), ord: [w, b, 'in', 'the'].concat(RM[r][0].split(' '), ['.']), extra: w === 'You' ? ['Are', '?'] : [b === 'is' ? 'are' : 'is', '?'], sec: 45 }, fb([RF(w, r)], SP(w, r), WY(w) + '；最後是句點'))); });
AK.forEach(k => { const p = pl(ASK[k][0]).replace('?', '').split(' ');
  Q.E.push(Object.assign({ ty: 'E', ask: '🧩 看中文，把字卡排成一句', zq: zqa(k), ord: p.concat(['?']), extra: [k === 'you' ? 'is' : 'are', '.'], sec: 40 }, fb([RA(k)], SQA(k), WQ(k)))); });
PK.forEach(p => Q.E.push(Object.assign({ ty: 'E', ask: '🧩 看中文，把字卡排成一句', zq: zqd(p), ord: ['Do', 'you', 'have', 'a', p, '?'], extra: ['You', '.'], sec: 40 }, fb([RD(p)], SQD(p), WD(p)))));
/* F 聽一句 ➜ 選圖／G 大聲說 */
RK.forEach((r, k) => ['He', 'She'].forEach(w => { const s = WHO[w][5], o = s === 'B' ? 'G' : 'B', r2 = nR(r, w === 'He' ? 1 : 2), r3 = nR(r, w === 'He' ? 3 : 4);
  Q.F.push(Object.assign({ ty: 'F', ask: '🔊 聽一句，選對的圖', lis: CT(w, r), pics: 1, sec: 25, o: ['r_' + r + '_' + s, 'r_' + r + '_' + o, 'r_' + r2 + '_' + s, 'r_' + r3 + '_' + s] }, fb([RC(w, r)], SP(w, r), (w === 'He' ? 'He ＝ 他（男生）' : 'She ＝ 她（女生）') + '；' + RM[r][0] + ' ＝ ' + RM[r][1], 'r_' + r + '_' + s))); }));
PK.forEach((p, k) => Q.F.push(Object.assign({ ty: 'F', ask: '🔊 聽一句，選對的圖', lis: `I have a ${p}.`, pics: 1, sec: 25, o: ['pt_' + p, 'pt_' + nP(p, 1), 'pt_' + nP(p, 3), 'pt_' + nP(p, 4)] }, fb([RH('I', p)], SPH('I', p), p + ' ＝ ' + PZ[p], 'pt_' + p))));
[['He', 'bed'], ['She', 'kit'], ['I', 'liv'], ['You', 'din']].forEach(([w, r]) => Q.G.push(Object.assign({ ty: 'G', ask: '🎤 看中文和英文，大聲說一次', spk: FL(w, r), o: [FL(w, r), FL(w, nR(r, 1)), FL(w === 'I' ? 'He' : 'I', r), FL(w, nR(r, 3))], sec: 45 }, fb([RF(w, r)], SP(w, r), WY(w)))));
['you', 'he', 'mom'].forEach(k => { const e = pl(ASK[k][0]); Q.G.push(Object.assign({ ty: 'G', ask: '🎤 看中文和英文，大聲說一次', spk: e, o: [e].concat(AK.filter(x => x !== k).slice(0, 3).map(x => pl(ASK[x][0]))), sec: 45 }, fb([RA(k)], SQA(k), WQ(k)))); });
['cat', 'dog', 'rabbit'].forEach(p => { const e = `Do you have a ${p}?`; Q.G.push(Object.assign({ ty: 'G', ask: '🎤 看中文和英文，大聲說一次', spk: e, o: [e, `You have a ${p}.`, `Do you have a ${nP(p, 1)}?`, `Do you have a ${nP(p, 3)}?`], sec: 45 }, fb([RD(p)], SQD(p), WD(p)))); });
/* H 變身：直述句 ⇄ 問句 */
PK.forEach((p, k) => { const st = `You have a ${p}.`, qu = `Do you have a ${p}?`;
  if (k % 2 === 0) Q.H.push(Object.assign({ ty: 'H', ask: '🪄 變成問句（加上「嗎」）', zq: '你養' + PZ[p] + '。➜ ' + zqd(p), q: st, ord: ['Do', 'you', 'have', 'a', p, '?'], extra: ['You', '.'], sec: 40 }, fb([RH('You', p), RD(p)], SPH('You', p) + '➜ ' + SQD(p), '最前面多一個 Do（D 大寫），句點變問號')));
  else Q.H.push(Object.assign({ ty: 'H', ask: '🪄 變回直述句（拿掉「嗎」）', zq: zqd(p) + '➜ 你養' + PZ[p] + '。', q: qu, ord: ['You', 'have', 'a', p, '.'], extra: ['Do', '?'], sec: 40 }, fb([RD(p), RH('You', p)], SQD(p) + '➜ ' + SPH('You', p), '拿掉 Do，You 在最前面（Y 大寫），問號變句點'))); });
[['He', 'kit', 'he'], ['She', 'liv', 'she'], ['He', 'din', 'he'], ['She', 'bed', 'she']].forEach(([w, r, k], i) => {
  if (i % 2 === 0) Q.H.push(Object.assign({ ty: 'H', ask: '🪄 變成問句（問「在哪裡」）', zq: zst(w, r) + '➜ ' + zqa(k), q: FL(w, r), ord: ['Where', 'is', k, '?'], extra: [w, '.'], sec: 40 }, fb([RF(w, r), RA(k)], SP(w, r) + '➜ ' + SQA(k), '不知道哪一間 ➜ Where 在最前面，再來是 is')));
  else Q.H.push(Object.assign({ ty: 'H', ask: '🪄 變回直述句（回答在哪一間）', zq: zqa(k) + '➜ ' + zst(w, r), q: pl(ASK[k][0]), ord: [w, 'is', 'in', 'the'].concat(RM[r][0].split(' '), ['.']), extra: ['Where', '?'], sec: 45 }, fb([RA(k), RF(w, r)], SQA(k) + '➜ ' + SP(w, r), w + ' 在最前面，後面寫 in the ' + RM[r][0]))); });
/* I 問答少一句 */
[['he', 'kit', 'Who is he?', '他是誰？'], ['she', 'bath', 'Who is she?', '她是誰？'], ['you', 'bed', 'Who are you?', '你是誰？']].forEach(([k, r, who]) => { const w = ASK[k][4], e = pl(ASK[k][0]), oth = AK.filter(x => x !== k && x !== 'mom' && x !== 'dad').map(x => pl(ASK[x][0]));
  Q.I.push(Object.assign({ ty: 'I', ask: '💬 A 問了什麼？', zq: zqa(k), dlg: [['A', '____'], ['B', CT(w, r)]], o: [e, who].concat(oth) }, fb([RA(k, { sp: 'A' }), RC(w, r, { sp: 'B', v: 'm' })], SQA(k) + ' ' + SP(w, r), '回答的是地方（' + RM[r][0] + '）➜ 問 Where'))); });
[['mom', 'kit'], ['dad', 'liv'], ['you', 'din'], ['he', 'bath']].forEach(([k, r]) => { const w = ASK[k][4], v = w === 'He' ? 'She' : 'He', q = pl(ASK[k][1] || ASK[k][0]);
  Q.I.push(Object.assign({ ty: 'I', ask: '💬 B 要怎麼回答？', zq: zst(w, r), dlg: [['A', q], ['B', '____']], o: [CT(w, r), CT(v, r), CT(w, nR(r, 2)), CT(w === 'I' ? 'You' : 'I', r)] }, fb([RAC(k, { sp: 'A' }), RC(w, r, { sp: 'B', v: 'm' })], SQA(k) + ' ' + SP(w, r),
    k === 'you' ? '問 you（你）➜ 答 I’m（我）' : (k === 'he' ? 'he（他）' : k + '（' + (k === 'mom' ? '女生' : '男生') + '）') + ' ➜ 答 ' + WHO[w][3]))); });
['turtle', 'bird'].forEach((p, k) => Q.I.push(Object.assign({ ty: 'I', ask: '💬 A 問了什麼？', zq: zqd(p), dlg: [['A', '____'], ['B', k ? 'No, I don’t. I have a cat.' : 'Yes, I do.']], o: [`Do you have a ${p}?`, `You have a ${p}.`, `Do you have a ${nP(p, 1)}?`, `I have a ${p}.`] },
  fb([RD(p, { sp: 'A' }), k ? R('No, {I} don’t. {I} have a cat.', { sp: 'B', v: 'm' }) : R('Yes, {I} do.', { sp: 'B', v: 'm' })], SQD(p) + (k ? ' 不，我 沒有。我 養 貓。' : ' 是的，我 有。'), WD(p)))));
[['dog', 1], ['rabbit', 0], ['fish', 1]].forEach(([p, yes]) => Q.I.push(Object.assign({ ty: 'I', ask: '💬 B 要怎麼回答？', zq: yes ? '是的，我有。' : '不，我沒有。', dlg: [['A', `Do you have a ${p}?`], ['B', '____']], o: yes ? ['Yes, I do.', 'No, I don’t.', 'Yes, I am.', 'Yes, he is.'] : ['No, I don’t.', 'Yes, I do.', 'No, I’m not.', 'No, he isn’t.'] },
  fb([RD(p, { sp: 'A' }), R(yes ? 'Yes, {I} do.' : 'No, {I} don’t.', { sp: 'B', v: 'm' })], SQD(p) + (yes ? ' 是的，我 有。' : ' 不，我 沒有。'), '用 Do 問 ➜ 用 ' + (yes ? 'do' : 'don’t') + ' 回答；' + (yes ? 'Yes' : 'No') + ' 後面有逗號'))));
/* J 打整句／K 手寫整句：完整的句子和縮寫的句子都算對（alt）*/
PAIR.forEach(([w, r]) => Q.J.push(Object.assign({ ty: 'J', ask: '⌨️ 看中文，打出整句英文', zq: zst(w, r), typ: FL(w, r), alt: [CT(w, r)], feq: 1, strict: 1, o: [FL(w, r)], sec: 80 }, fb([RF(w, r), RC(w, r)], SP(w, r), WY(w)))));
AK.forEach(k => { const e = pl(ASK[k][0]), a = pl(ASK[k][1]); Q.J.push(Object.assign({ ty: 'J', ask: '⌨️ 看中文，打出整句英文', zq: zqa(k), typ: e, strict: 1, o: [e], sec: 70 }, a ? { alt: [a], feq: 1 } : {}, fb(a ? [RA(k), RAC(k)] : [RA(k)], SQA(k), WQ(k)))); });
PK.forEach(p => { const e = `Do you have a ${p}?`; Q.J.push(Object.assign({ ty: 'J', ask: '⌨️ 看中文，打出整句英文', zq: zqd(p), typ: e, strict: 1, o: [e], sec: 75 }, fb([RD(p)], SQD(p), WD(p)))); });
['you', 'he', 'she'].forEach(k => { const e = pl(ASK[k][0]); Q.K.push(Object.assign({ ty: 'K', ask: '✍️ 看中文，用手指寫整句', zq: zqa(k), hws: e, o: [e], sec: 100 }, fb([RA(k)], SQA(k), WQ(k)))); });
['cat', 'dog', 'bird'].forEach(p => { const e = `I have a ${p}.`; Q.K.push(Object.assign({ ty: 'K', ask: '✍️ 看中文，用手指寫整句', zq: zsh('I', p), hws: e, o: [e], sec: 100 }, fb([RH('I', p)], SPH('I', p), p + ' 前面要寫 a（' + CL(p) + '）；最後是句點'))); });
/* ── 2026-12-25 訊息 15（老師：25 題 [聽 說 讀 寫]）：四樣差不多一樣多。新的題型接在最後面（舊題號不變）──
 * L 聽問題 ➜ 選回答　M 聽一句 ➜ 排字卡　N 只看中文 ➜ 自己說　O 聽問題 ➜ 用說的回答　P 讀一句 ➜ 選圖 */
const PWHO = { you: 'I', he: 'B', she: 'G', mom: 'mom', dad: 'dad' };
/* 看圖回答：在哪一間／有沒有養 */
const whereQ = (k, r) => { const w = ASK[k][4], v = w === 'He' ? 'She' : 'He'; return { lis: pl(ASK[k][1] || ASK[k][0]), pic: 'r_' + r + '_' + PWHO[k], a: CT(w, r), o: [CT(w, r), CT(v, r), CT(w, nR(r, 2)), CT(w === 'I' ? 'You' : 'I', r)],
  fb: fb([RAC(k, { sp: 'A' }), RC(w, r, { sp: 'B', v: 'm' })], SQA(k) + ' ' + SP(w, r), (k === 'you' ? '問 you（你）➜ 答 I’m（我）' : (k === 'he' ? 'he（他）' : k === 'she' ? 'she（她）' : k + '（' + (k === 'mom' ? '女生' : '男生') + '）') + ' ➜ 答 ' + WHO[w][3]) + '；圖是 ' + RM[r][0] + '（' + RM[r][1] + '）') }; };
const petQ = (p, yes, n) => { const c = yes ? p : nP(p, n); return { lis: `Do you have a ${p}?`, pic: 'pt_' + c, a: yes ? 'Yes, I do.' : 'No, I don’t.', o: yes ? ['Yes, I do.', 'No, I don’t.', 'Yes, I am.', 'Yes, he is.'] : ['No, I don’t.', 'Yes, I do.', 'No, I’m not.', 'No, he isn’t.'],
  fb: fb([RD(p, { sp: 'A' }), R(yes ? 'Yes, {I} do.' : 'No, {I} don’t.', { sp: 'B', v: 'm' })], SQD(p) + (yes ? ' 是的，我 有。' : ' 不，我 沒有。'), '圖是 ' + c + '（' + PZ[c] + '）➜ ' + (yes ? 'Yes' : 'No') + '；用 Do 問 ➜ 用 ' + (yes ? 'do' : 'don’t') + ' 回答') }; };
const AW = '🎧 看圖，聽問題，選回答', AP = '🎧 圖是你養的寵物。聽問題，選回答';
[['he', 'bath'], ['she', 'liv'], ['mom', 'bed'], ['dad', 'kit'], ['you', 'din'], ['she', 'kit']].forEach(([k, r]) => { const x = whereQ(k, r); Q.L.push(Object.assign({ ty: 'L', ask: AW, lis: x.lis, pic: x.pic, sec: 25, o: x.o }, x.fb)); });
PK.forEach((p, k) => { const x = petQ(p, k % 2 === 0, k % 3 + 1); Q.L.push(Object.assign({ ty: 'L', ask: AP, lis: x.lis, pic: x.pic, sec: 25, o: x.o }, x.fb)); });
[['He', 'bath'], ['She', 'din'], ['I', 'kit'], ['You', 'liv'], ['He', 'liv'], ['She', 'bed']].forEach(([w, r]) => Q.M.push(Object.assign({ ty: 'M', ask: '🎧 聽一句，把字卡排出來', lis: FL(w, r), ord: [w, WHO[w][2], 'in', 'the'].concat(RM[r][0].split(' '), ['.']), extra: [{ I: 'You', You: 'I', He: 'She', She: 'He' }[w], '?'], sec: 50 }, fb([RF(w, r)], SP(w, r), WY(w) + '；最後是句點'))));
['you', 'he', 'she'].forEach(k => { const p = pl(ASK[k][0]).replace('?', '').split(' '); Q.M.push(Object.assign({ ty: 'M', ask: '🎧 聽一句，把字卡排出來', lis: pl(ASK[k][0]), ord: p.concat(['?']), extra: [{ you: 'he', he: 'she', she: 'he' }[k], '.'], sec: 40 }, fb([RA(k)], SQA(k), WQ(k)))); });
['bird', 'dog', 'fish'].forEach(p => Q.M.push(Object.assign({ ty: 'M', ask: '🎧 聽一句，把字卡排出來', lis: `Do you have a ${p}?`, ord: ['Do', 'you', 'have', 'a', p, '?'], extra: [nP(p, 1), '.'], sec: 45 }, fb([RD(p)], SQD(p), WD(p)))));
const AN = '🎤 看中文，自己說英文';
[['She', 'bath'], ['He', 'kit'], ['I', 'bed'], ['You', 'liv']].forEach(([w, r]) => Q.N.push(Object.assign({ ty: 'N', ask: AN, zq: zst(w, r), spk: FL(w, r), spz: 1, foil: ['Do you have a cat?', pl(ASK.he[0]), 'I have a dog.'], o: [FL(w, r), FL(w, nR(r, 1)), FL(w === 'I' ? 'He' : 'I', r), FL(w, nR(r, 3))], sec: 45 }, fb([RF(w, r)], SP(w, r), WY(w)))));
['she', 'dad'].forEach(k => { const e = pl(ASK[k][0]); Q.N.push(Object.assign({ ty: 'N', ask: AN, zq: zqa(k), spk: e, spz: 1, foil: ['Do you have a fish?', 'I have a dog.', 'She is in the kitchen.'], o: [e].concat(AK.filter(x => x !== k).slice(0, 3).map(x => pl(ASK[x][0]))), sec: 45 }, fb([RA(k)], SQA(k), WQ(k)))); });
['bird', 'turtle'].forEach(p => { const e = `Do you have a ${p}?`; Q.N.push(Object.assign({ ty: 'N', ask: AN, zq: zqd(p), spk: e, spz: 1, foil: [pl(ASK.you[0]), 'She is in the kitchen.', 'Yes, I do.'], o: [e, `You have a ${p}.`, `Do you have a ${nP(p, 1)}?`, `Do you have a ${nP(p, 3)}?`], sec: 45 }, fb([RD(p)], SQD(p), WD(p)))); });
[['mom', 'liv'], ['he', 'din'], ['you', 'kit'], ['she', 'bed']].forEach(([k, r]) => { const x = whereQ(k, r); Q.O.push(Object.assign({ ty: 'O', ask: '🎤 看圖，聽問題，用英文回答', lis: x.lis, pic: x.pic, spk: x.a, spz: 1, foil: ['Do you have a cat?', 'Yes, I do.', pl(ASK.you[0])], o: x.o, sec: 45 }, x.fb)); });
[['cat', 1], ['dog', 0], ['fish', 1], ['rabbit', 0]].forEach(([p, yes], k) => { const x = petQ(p, !!yes, k + 1); Q.O.push(Object.assign({ ty: 'O', ask: '🎤 圖是你養的寵物。聽問題，用英文回答', lis: x.lis, pic: x.pic, spk: x.a, spz: 1, foil: [yes ? 'No, I don’t.' : 'Yes, I do.', `Do you have a ${p}?`, 'He is in the kitchen.'], o: x.o, sec: 45 }, x.fb)); });
RK.forEach((r, k) => ['She', 'He'].forEach((w, j) => { const t = WHO[w][5], o = t === 'B' ? 'G' : 'B', c = (k + j) % 2;
  Q.P.push(Object.assign({ ty: 'P', ask: '📖 讀一句，選對的圖', q: c ? CT(w, r) : FL(w, r), pics: 1, sec: 25, o: ['r_' + r + '_' + t, 'r_' + r + '_' + o, 'r_' + nR(r, 1 + j) + '_' + t, 'r_' + nR(r, 3 + j) + '_' + t] }, fb([c ? RC(w, r) : RF(w, r)], SP(w, r), (w === 'He' ? 'He ＝ 他（男生）' : 'She ＝ 她（女生）') + '；' + RM[r][0] + ' ＝ ' + RM[r][1], 'r_' + r + '_' + t))); }));
PK.forEach(p => Q.P.push(Object.assign({ ty: 'P', ask: '📖 讀一句，選對的圖', q: `I have a ${p}.`, pics: 1, sec: 25, o: ['pt_' + p, 'pt_' + nP(p, 2), 'pt_' + nP(p, 3), 'pt_' + nP(p, 5)] }, fb([RH('I', p)], SPH('I', p), p + ' ＝ ' + PZ[p], 'pt_' + p))));
SENT.foils(Q); Q.N.concat(Q.O).forEach(q => [q.spk].concat(q.foil).forEach(t => L.say(t)));
/* 聽 6 ➜ 說 5 ➜ 讀 6 ➜ 寫 8（寫 ＝ 老師說期末最需要練的，多兩題）*/
const QUOTA = { F: 2, L: 2, M: 2, G: 2, N: 2, O: 1, A: 1, B: 1, C: 1, P: 1, I: 2, D: 1, E: 1, H: 2, J: 2, K: 2 };
SENT.check(Q, QUOTA, { zh: ['zq'] });
const art = {}; Object.keys(ART.SCENE).forEach(k => { art[k] = ART.SCENE[k]; });
/* 25 題的圖：真的房間照片，人放大、後面一塊白色的圓（老師 2026-12-26 訊息 51：房間的圖案不夠清楚）*/
RK.forEach(r => { const im = `<image href="ph/${r}.jpg" xlink:href="ph/${r}.jpg" x="0" y="-1.7" width="200" height="133.4" preserveAspectRatio="xMidYMid slice"/>`; art['r_' + r] = im;
  Object.keys(ART.WHO).forEach(w => { art['r_' + r + '_' + w] = im + `<circle cx="160" cy="90" r="36" fill="#fff" fill-opacity=".9" stroke="#1C2A5C" stroke-width="2.4"/><text x="160" y="91" font-size="52" text-anchor="middle" dominant-baseline="central">${ART.WHO[w]}</text>`; }); });
/* 老師看板的圖：寫「👦 bathroom」「🐱 cat」，不寫圖的代號（2026-12-25）*/
const LAB = {}; Object.keys(art).forEach(k => { const m = /^r_(\w+?)_(\w+)$/.exec(k), p = /^p[tq]_(\w+)$/.exec(k); LAB[k] = m && ART.ROOM[m[1]] && ART.WHO[m[2]] ? ART.WHO[m[2]] + ' ' + ART.ROOM[m[1]][0] : p ? ART.PET[p[1]] + ' ' + p[1] : k; });
SENT.borrow(__dirname, ['g4l34', 'g4l3', 'g3sent', 'g3l34', 'g3l3', 'g3l3/b1', 'g3l3/b2', 'g3l3/b3']);
const r = L.out({ dir: __dirname, title: '四年級 期末句型：看中文，寫英文', css: (ART.CSS || '') + SENT.css + SENT.cssx, js: SENT.mod(['_sent_add.js', '_sent_ev.js']), art, artLabel: LAB, tdir: path.join(__dirname, '..', 'g3l34', 'audio', 't'),
  cfg: { id: 'g4sent', set: 'g4gm_se-x25', lset: 'se', inOrder: 1, kn: '✍️ 四年級 期末句型｜25 題闖關', home: '../g4-review/index.html', t1: '✍️ 四年級 期末句型', t2: '看中文，寫英文句子', t3: '他在臥室。➜ He is in the bedroom.', stuMin: 15, qkMin: 9,
    gameName: '🎧 聽 ➜ 🎤 說 ➜ 📖 讀 ➜ ✍️ 寫，最後看四個成績・第 2 次以後 10 題（錯的先出類似題）', note: '老師依課本第三、四課設計的練習。完整的句子和縮寫的句子都算對。', trail: ['✏️', '🧩', '🎧', '🪄', '✍️', '⭐'] },
  scenes: S, stu: STU, secs: SEC, qb: Q, quota: QUOTA });
SENT.finish(__dirname);
console.log('g4sent ok：動畫 ' + S.length + ' 頁（學生版 ' + STU.length + ' 頁）、題庫 ' + Object.keys(Q).map(k => k + ' ' + Q[k].length).join('、') + '、語音 ' + r.say + ' 句');
