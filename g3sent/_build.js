/* g3sent/_build.js — 三年級 期末句型：看中文，寫英文句子（秒懂動畫＋25 題闖關）
 * 2026-12-25 第一百五十次 第 8 點。計畫、研究出處、老師原文在哪裡：g3sent/2026-12-25_第一百五十次_期末句型_計畫.md；規格 g3sent/CLAUDE.md
 *   TTS_MODELS=<模型> node g3sent/_build.js （有新句子才要模型）
 * 依據：課本第 3、4 課（tall short strong thin／tired angry happy sad；I You He She；Are you …? Yes, I am. No, I’m not.）、老師雲端資料夾「三年級 上學期 - 期末 句型」。
 * 🔒 不放學生寫錯的句子（老師第七十七次）；選項只有正確的英文；題目用中文句子 ＝ 老師這一點自己指定的（看中文題目，寫英文句子）。考卷內容不進這裡。 */
const path = require('path');
const ART = require('../g3mid/_fin_art.js'), SENT = require('../lesson/_sent.js');
const GL = { i: '我', you: '你', he: '他', she: '她', it: '它（牠）', we: '我們', they: '他們', am: '是', is: '是', are: '是', "'m": '是', "'re": '是', "'s": '是',
  short: '矮的', tall: '高的', strong: '強壯的', thin: '瘦的', tired: '疲累的', angry: '生氣的', happy: '開心的', sad: '難過的', yes: '是的', no: '不', not: '不' };
const HL = { i: 'gold', you: 'pink', he: 'blue', she: 'mag', it: 'green', we: 'pink', they: 'pink' };
const L = require('../lesson/_lib.js')(GL, HL), R = L.R, T1 = w => L.row(w)[0];
const ADJ = ['tall', 'short', 'strong', 'thin', 'tired', 'angry', 'happy', 'sad'];
const ZA = { tall: '高', short: '矮', strong: '強壯', thin: '瘦', tired: '疲累', angry: '生氣', happy: '開心', sad: '難過' };
const OPP = { tall: 'short', short: 'tall', strong: 'thin', thin: 'strong', tired: 'happy', happy: 'sad', angry: 'happy', sad: 'happy' };
const NEAR2 = { tall: 'strong', short: 'thin', strong: 'tall', thin: 'short', tired: 'angry', happy: 'tired', angry: 'sad', sad: 'tired' };
/* 誰：英文、中文、是、縮寫、中文塊的顏色、圖用男生還是女生 */
const WHO = { I: ['I', '我', 'am', 'I’m', 's1', 'B'], You: ['You', '你', 'are', 'You’re', 's2', 'G'], He: ['He', '他', 'is', 'He’s', 's3', 'B'], She: ['She', '她', 'is', 'She’s', 's4', 'G'] };
const SP = (w, a) => WHO[w][1] + ' 很 ' + ZA[a] + '。', SQ = a => '你 很 ' + ZA[a] + ' 嗎？';   /* 整句中文翻譯：詞和詞中間空一格（老師的永久規則）；題目的中文照考試的樣子不空格 */
const zst = (w, a) => WHO[w][1] + '很' + ZA[a] + '。', zqs = a => '你很' + ZA[a] + '嗎？';
const FL = (w, a) => `${w} ${WHO[w][2]} ${a}.`, CT = (w, a) => `${WHO[w][3]} ${a}.`;
const RF = (w, a, o) => R(`{${w}} ${WHO[w][2]} ${a}.`, o), RC = (w, a, o) => R(`{${w}}${WHO[w][3].slice(w.length)} ${a}.`, o);
const RQ = (a, o) => R(`Are {you} ${a}?`, Object.assign({ q: '嗎' }, o || {}));
/* 順序 ＝ 老師 2026-12-26 訊息 51 指定：單字 ➜ 誰配哪一個「是」➜ 縮寫 ➜ 看中文，寫英文 ➜ … */
const SEC = ['🔤 單字', '👑 誰配哪一個「是」', '✂️ 縮寫', '✍️ 看中文，寫英文', '❓ 有「嗎」＝在問人', '💬 問和答', '✅ 標點和檢查'];
const S = [], sc = o => { S.push(o); return S.length - 1; };
const C = (k, t) => '<span class="c-' + k + '">' + t + '</span>';
/* ── 🔤 單字：長得怎麼樣／心情怎麼樣 ── */
const cardOf = a => ({ p: a + 'B', r: R(a) });
const iW1 = sc({ id: 'w1', sec: 0, kind: 'cards', cols: 4, it: ['tall', 'short', 'thin', 'strong'].map(cardOf), toc: '高、矮、瘦、強壯', tocE: 'tall short thin strong', h: '單字：長得怎麼樣？', z: '高的 ⇄ 矮的、瘦的 ⇄ 強壯的' });
const iW2 = sc({ id: 'w2', sec: 0, kind: 'cards', cols: 4, it: ['happy', 'sad', 'tired', 'angry'].map(cardOf), toc: '開心、難過、疲累、生氣', tocE: 'happy sad tired angry', h: '單字：心情怎麼樣？', z: '開心的、難過的、疲累的、生氣的' });
/* ── 👑 誰配哪一個「是」── */
const iBe = sc({ id: 'be', sec: 1, kind: 'pron', be: 1, grp: [{ c: 'gold', w: [T1('I')], be: T1('am'), say: ['I am'] }, { c: 'green', w: [T1('he'), T1('she'), T1('it')], be: T1('is'), say: ['He is', 'She is', 'It is'] },
  { c: 'pink', w: [T1('you'), T1('we'), T1('they')], be: T1('are'), say: ['You are', 'We are', 'They are'] }], toc: '我是、他是、你是', tocE: 'I am／he is／you are', h: '誰配哪一個「是」？', z: 'am、is、are 都是「是」', n: 'I 配 am；he、she、it 配 is；you、we、they 配 are' });
['I am', 'He is', 'She is', 'It is', 'You are', 'We are', 'They are', 'I', 'he', 'she', 'it', 'you', 'we', 'they'].forEach(t => L.say(t));
/* ── ✂️ 縮寫 ── */
const eqO = w => ({ a: R(`${w} ${WHO[w][2]}`), b: R(WHO[w][3]), drop: [1, 0], pop: [1, 0] });
const iEq = sc({ id: 'eq', sec: 2, kind: 'eq', be: 1, eqs: ['I', 'You', 'He', 'She'].map(eqO), toc: '縮寫：我是、你是、他是、她是', tocE: 'I’m You’re He’s She’s', h: '縮寫：紅色的字母不見了 ➜ 換成 ’', z: '我是、你是、他是、她是', n: 'a 或 i 不見了，那裡放一個 ’' });
/* ── ✍️ 中文 ➜ 英文，一次寫一個字 ── */
/* 中文塊：[字, 顏色]；很 ＝ 灰色（n，不用寫）*/
const ZTS = (w, a) => [[WHO[w][1], WHO[w][4]], ['很', 'n'], [ZA[a], 'a'], ['。', 'p']], ZTQ = a => [['你', 's2'], ['很', 'n'], [ZA[a], 'a'], ['嗎', 'q'], ['？', 'p']];
const bst = (w, a, o) => { const x = WHO[w], i = w === 'I'; return Object.assign({ sec: 3, kind: 'build', zt: ZTS(w, a), r: RF(w, a), sh: RC(w, a),
  st: [{ z: 0, e: 0, t: x[1] + ' ➜ [' + w + ']　' + (i ? 'I 永遠大寫' : '第一個字母大寫') }, { z: 1, no: 1, t: '「很」不用寫' }, { e: 1, gap: 1, t: '中文沒有寫「是」，英文一定要寫：[' + w + '] 配 [' + x[2] + ']', w: 2100 },
    { z: 2, e: 2, t: ZA[a] + ' ➜ [' + a + ']' }, { z: 3, e: 3, t: '說完了 ➜ 最後寫句點' }],
  toc: zst(w, a), tocE: FL(w, a), h: '看中文，寫英文' }, o || {}); };
/* 老師 2026-12-26 訊息 51：「我很高」的下一頁加「你 很 壯」。四個人各一句 */
sc(bst('I', 'tall', { id: 'b1' })); { const x = bst('You', 'strong', { id: 'b5', zt: [['你', 's2'], ['很', 'n'], ['壯', 'a'], ['。', 'p']], toc: '你很壯。' }); x.st[3].t = '壯 ➜ [strong]'; sc(x); } sc(bst('He', 'tired', { id: 'b3' })); sc(bst('She', 'thin', { id: 'b4' }));
/* ── ❓ 有「嗎」── */
/* 重點 7（老師訊息 41）：「嗎」的魔法 ── 加上「嗎」➜ are 變橘色、跳到最前面、變大寫，句點變問號；拿掉「嗎」➜ 跳回去。下面的按鈕可以一直按 */
const iPr = sc({ id: 'pr', sec: 4, kind: 'ma', toc: '「嗎」的魔法', tocE: 'You are … ⇄ Are you …?', h: '「嗎」的魔法：加上去，再拿掉', a: RF('You', 'happy'), b: RQ('happy'), mv: [1, 0, 2, 3], hot: 0, za: ZTS('You', 'happy'), zb: ZTQ('happy'),
  t0: '有「嗎」➜ [Are] 在最前面，最後是 [?]', t1: '加上「嗎」＝在問人', t2: '[are] 跳到最前面，變大寫：[Are]', t3: '句點變成問號：[?]', t4: '拿掉「嗎」＝沒有在問', t5: '[are] 跳回第二個，變小寫', t6: '問號變成句點' });
const bq = (a, o) => Object.assign({ sec: 4, kind: 'build', zt: ZTQ(a), r: RQ(a),
  st: [{ fl: [[3, 0], [3, 3, 1]], t: '有「嗎」＝在問人 ➜ 最前面 [Are]，最後面 [?]' }, { z: 0, e: 1, t: '你 ➜ [you]' }, { z: 1, no: 1, t: '「很」不用寫' }, { z: 2, e: 2, t: ZA[a] + ' ➜ [' + a + ']' }, { z: 4, e: 3, t: '有「嗎」➜ 最後寫問號 [?]' }],
  toc: zqs(a), tocE: `Are you ${a}?`, h: '看中文，寫英文' }, o || {});
const iQ1 = sc(bq('happy', { id: 'q1' })), iQ2 = sc(bq('tired', { id: 'q2' }));
const iFl = sc({ id: 'fl', sec: 4, kind: 'flip', a: RF('You', 'happy'), b: RQ('happy'), mv: [1, 0, 2, 3], hot: 0, za: ZTS('You', 'happy'), zb: ZTQ('happy'), toc: '你很開心。⇄ 你很開心嗎？', tocE: 'You are … ⇄ Are you …?', h: '變成問句，再變回來', z: '你 很 開心。⇄ 你 很 開心 嗎？',
  ta: '變成問句：[are] 跳到最前面，句點變問號 [?]', tb: '變回來：[are] 跳回第二個，問號變句點', n: '跳到最前面的那個字，第一個字母要大寫' });
/* ── 💬 問和答 ── */
const LK = '問 ' + C('pink', 'you（你）') + ' ➜ 答 ' + C('gold', 'I（我）');
const iYn = sc({ id: 'yn', sec: 5, kind: 'rows', rows: [RQ('tired', { sp: 'A' }), R('Yes, {I} am.', { sp: 'B', v: 'm' }), R('No, {I}’m not.', { sp: 'B', v: 'm' })], link: [[0, 1], [1, 2], LK], toc: '是的，我是。／不，我不是。', tocE: 'Yes, I am.／No, I’m not.', h: '別人問你 ➜ 你回答「我」', z: '你 很 疲累 嗎？ 是的，我 是。／不，我 不是。', n: 'Yes、No 後面有逗號；Yes, I am. 不可以縮寫' });
const iQa1 = sc({ id: 'qa1', sec: 5, kind: 'qa', blank: 1, zq: '不，我不是。我很難過。', rows: [RQ('happy', { sp: 'A' }), R('No, {I}’m not. {I}’m sad.', { sp: 'B', v: 'm' })],
  cl: [{ g: [0, 1], f: [0, 1], t: '「不」➜ 先寫 [No]，再寫逗號' }, { g: [1], f: [2, 3, 4, 5], t: '問 [you] ➜ 回答 [I]：[I’m not]（我不是）' }, { g: [2], f: [6, 7, 8, 9], t: '不是開心 ➜ 再說真的心情：[I’m sad]' }],
  toc: '回答的句子少一句', tocE: 'B: ________', h: '少一句回答：看問句，補回來', z: '你 很 開心 嗎？ 不，我 不是。我 很 難過。' });
const iQa2 = sc({ id: 'qa2', sec: 5, kind: 'qa', blank: 0, zq: '你很生氣嗎？', rows: [RQ('angry', { sp: 'A' }), R('Yes, {I} am.', { sp: 'B', v: 'm' })],
  cl: [{ g: [0], f: [0], t: '回答 [Yes]（是的）➜ 前面是問句：[Are] 在最前面' }, { g: [2], f: [1], t: '回答 [I]（我）➜ 問的是 [you]（你）' }, { g: [], f: [2, 3], t: '你很生氣嗎？➜ [angry]，最後是問號' }],
  toc: '問的句子少一句', tocE: 'A: ________', h: '少一句問句：看回答，補回來', z: '你 很 生氣 嗎？ 是的，我 是。' });
/* ── ✅ 標點、檢查 ── */
const iPu = sc({ id: 'pu', sec: 6, kind: 'pun', it: [{ m: '.', n: '句點', r: RF('He', 'tall'), t: '說完了', at: [3] }, { m: '?', n: '問號', r: RQ('sad'), t: '中文有「嗎」，在問人', at: [3] }, { m: ',', n: '逗號', r: R('Yes, {I} am.', { v: 'm' }), t: 'Yes、No 後面，停一下', at: [1] }, { m: '’', n: '撇號', r: RC('I', 'happy'), t: 'a 或 i 不見了，放在那裡', ap: 1 }],
  toc: '4 個標點', tocE: '.　?　,　’', h: '4 個標點：什麼時候寫？' });
const iCk = sc({ id: 'ck', sec: 6, kind: 'chk', rows: [RF('She', 'short'), RQ('angry'), RC('I', 'sad')], toc: '寫完檢查 4 件事', tocE: '✔✔✔✔', h: '寫完，自己檢查 4 件事', z: '她 很 矮。你 很 生氣 嗎？我 很 難過。' });
/* 學生自學版 ＝ 全部的頁（老師 2026-12-26：目次少了號碼 ➜ 兩個版本一樣多、號碼一樣）；要快 ➜〔⏩ 快速複習〕*/
const STU = S.map((_, i) => i);
/* ════ 25 題闖關：愈後面，自己寫愈多 ════ */
const Q = { A: [], B: [], C: [], D: [], E: [], F: [], G: [], H: [], I: [], J: [], K: [], L: [], M: [], N: [], O: [], P: [] };
const fb = (rows, z, why, fp) => ({ ft: rows, fe: rows.map(r => r.en).join(' '), fz: z, why, fp: fp || '' });
const W4 = ['I', 'You', 'He', 'She'], picOf = (w, a) => a + WHO[w][5];
const WY = (w) => (w === 'I' ? 'I（我）配 am' : w === 'You' ? 'you（你）配 are' : w.toLowerCase() + '（' + WHO[w][1] + '）配 is') + '；中文沒有寫「是」，英文一定要寫';
/* 誰＋形容詞：照 8 個字輪流 */
const PAIR = []; ADJ.forEach((a, k) => { PAIR.push([W4[k % 4], a], [W4[(k + 2) % 4], a]); });
PAIR.forEach(([w, a]) => {
  Q.A.push(Object.assign({ ty: 'A', ask: '✏️ 少了哪一個字？', zq: zst(w, a), q: `${w} ____ ${a}.`, o: [WHO[w][2]].concat(['am', 'is', 'are'].filter(b => b !== WHO[w][2])), o3: 1 }, fb([RF(w, a)], SP(w, a), WY(w))));
  Q.B.push(Object.assign({ ty: 'B', ask: '✏️ 少了哪一個字？', zq: zst(w, a), q: `${w} ${WHO[w][2]} ____.`, o: [a, OPP[a], NEAR2[a], ADJ.filter(x => x !== a && x !== OPP[a] && x !== NEAR2[a])[a.length % 5]] }, fb([RF(w, a)], SP(w, a), a + ' ＝ ' + GL[a], picOf(w, a)))); });
W4.forEach(w => ['tall', 'happy', 'thin'].forEach(a => { const x = WHO[w];
  Q.C.push(Object.assign({ ty: 'C', ask: '✏️ 少了哪一個字？', zq: zst(w, a), q: `____ ${a}.`, o: [x[3]].concat(W4.filter(y => y !== w).map(y => WHO[y][3])) }, fb([RC(w, a)], SP(w, a), x[1] + ' ➜ ' + w + '；' + x[3] + ' ＝ ' + w + ' ' + x[2]))); }));
/* D 排字卡：直述句（多兩張：另一個「是」、問號）／E 排字卡：問句 */
PAIR.forEach(([w, a]) => { const b = WHO[w][2];
  Q.D.push(Object.assign({ ty: 'D', ask: '🧩 看中文，把字卡排成一句', zq: zst(w, a), ord: [w, b, a, '.'], extra: w === 'You' ? ['Are', '?'] : [b === 'is' ? 'are' : 'is', '?'], sec: 35 }, fb([RF(w, a)], SP(w, a), WY(w) + '；說完了 ➜ 句點'))); });
ADJ.forEach(a => Q.E.push(Object.assign({ ty: 'E', ask: '🧩 看中文，把字卡排成一句', zq: zqs(a), ord: ['Are', 'you', a, '?'], extra: ['You', '.'], sec: 35 }, fb([RQ(a)], SQ(a), '有「嗎」＝在問人 ➜ Are 在最前面，最後是問號'))));
/* F 聽一句 ➜ 選圖／G 大聲說 */
ADJ.forEach(a => ['He', 'She'].forEach(w => { const s = WHO[w][5], o = s === 'B' ? 'G' : 'B';
  Q.F.push(Object.assign({ ty: 'F', ask: '🔊 聽一句，選對的圖', lis: CT(w, a), pics: 1, sec: 20, o: [a + s, a + o, OPP[a] + s, NEAR2[a] + s] }, fb([RC(w, a)], SP(w, a), (w === 'He' ? 'He ＝ 他（男生）' : 'She ＝ 她（女生）') + '；' + a + ' ＝ ' + GL[a], a + s))); }));
PAIR.filter((x, k) => k % 2 === 0).forEach(([w, a]) => Q.G.push(Object.assign({ ty: 'G', ask: '🎤 看中文和英文，大聲說一次', spk: FL(w, a), o: [FL(w, a), FL(w, OPP[a]), FL(w === 'I' ? 'He' : 'I', a), FL(w, NEAR2[a])], sec: 45 }, fb([RF(w, a)], SP(w, a), WY(w)))));
/* H 變身：直述句 ⇄ 問句 */
ADJ.forEach((a, k) => { const st = `You are ${a}.`, qu = `Are you ${a}?`;
  Q.H.push(Object.assign({ ty: 'H', ask: '🪄 變成問句（加上「嗎」）', zq: '你很' + ZA[a] + '。➜ 你很' + ZA[a] + '嗎？', q: st, ord: ['Are', 'you', a, '?'], extra: ['You', '.'], sec: 35 }, fb([RF('You', a), RQ(a)], SP('You', a) + '➜ ' + SQ(a), 'are 跳到最前面（A 大寫），句點變問號')));
  Q.H.push(Object.assign({ ty: 'H', ask: '🪄 變回直述句（拿掉「嗎」）', zq: '你很' + ZA[a] + '嗎？➜ 你很' + ZA[a] + '。', q: qu, ord: ['You', 'are', a, '.'], extra: ['Are', '?'], sec: 35 }, fb([RQ(a), RF('You', a)], SQ(a) + '➜ ' + SP('You', a), 'You 在最前面（Y 大寫），are 在第二個，問號變句點'))); });
/* I 問答少一句 */
ADJ.forEach((a, k) => { const y = OPP[a], qr = RQ(a, { sp: 'A' }), yes = R('Yes, {I} am.', { sp: 'B', v: 'm' }), no = R('No, {I}’m not.', { sp: 'B', v: 'm' });
  Q.I.push(Object.assign({ ty: 'I', ask: '💬 A 問了什麼？', zq: zqs(a), dlg: [['A', '____'], ['B', k % 2 ? 'No, I’m not. I’m ' + y + '.' : 'Yes, I am.']], o: [`Are you ${a}?`, `You are ${a}.`, `Are you ${NEAR2[a]}?`, `I am ${a}.`] },
    fb([qr, k % 2 ? R('No, {I}’m not. {I}’m ' + y + '.', { sp: 'B', v: 'm' }) : yes], SQ(a) + (k % 2 ? ' 不，我 不是。' + SP('I', y) : ' 是的，我 是。'), '有「嗎」➜ Are 在最前面，最後是問號')));
  Q.I.push(Object.assign({ ty: 'I', ask: '💬 B 要怎麼回答？', zq: k % 2 ? '是的，我是。' : '不，我不是。', dlg: [['A', `Are you ${a}?`], ['B', '____']], o: k % 2 ? ['Yes, I am.', 'No, I’m not.', 'Yes, you are.', `You are ${a}.`] : ['No, I’m not.', 'Yes, I am.', 'No, you’re not.', `I am ${a}.`] },
    fb([qr, k % 2 ? yes : no], SQ(a) + (k % 2 ? ' 是的，我 是。' : ' 不，我 不是。'), '問 you（你）➜ 答 I（我）；Yes、No 後面有逗號'))); });
/* J 打整句／K 手寫整句：完整的句子和縮寫的句子都算對（alt）*/
PAIR.forEach(([w, a]) => Q.J.push(Object.assign({ ty: 'J', ask: '⌨️ 看中文，打出整句英文', zq: zst(w, a), typ: FL(w, a), alt: [CT(w, a)], feq: 1, strict: 1, o: [FL(w, a)], sec: 60 }, fb([RF(w, a), RC(w, a)], SP(w, a), WY(w)))));
ADJ.forEach(a => Q.J.push(Object.assign({ ty: 'J', ask: '⌨️ 看中文，打出整句英文', zq: zqs(a), typ: `Are you ${a}?`, strict: 1, o: [`Are you ${a}?`], sec: 60 }, fb([RQ(a)], SQ(a), '有「嗎」➜ Are 在最前面，最後是問號'))));
[['I', 'tall'], ['He', 'sad'], ['She', 'thin'], ['You', 'short']].forEach(([w, a]) => Q.K.push(Object.assign({ ty: 'K', ask: '✍️ 看中文，用手指寫整句', zq: zst(w, a), hws: FL(w, a), o: [FL(w, a)], sec: 90 }, fb([RF(w, a)], SP(w, a), WY(w)))));
['tired', 'happy'].forEach(a => Q.K.push(Object.assign({ ty: 'K', ask: '✍️ 看中文，用手指寫整句', zq: zqs(a), hws: `Are you ${a}?`, o: [`Are you ${a}?`], sec: 90 }, fb([RQ(a)], SQ(a), '有「嗎」➜ Are 在最前面，最後是問號'))));
/* ── 2026-12-25 訊息 15（老師：25 題 [聽 說 讀 寫]）：四樣差不多一樣多。新的題型接在最後面（舊題號不變）──
 * L 聽問題 ➜ 選回答　M 聽一句 ➜ 排字卡　N 只看中文 ➜ 自己說　O 聽問題 ➜ 用說的回答　P 讀一句 ➜ 選圖 */
const YES = () => R('Yes, {I} am.', { sp: 'B', v: 'm' }), NO = () => R('No, {I}’m not.', { sp: 'B', v: 'm' }), BG = k => (k % 2 ? 'G' : 'B');
const ansQ = (a, k, yes) => { const c = yes ? a : [OPP[a], NEAR2[a]][k % 2]; return { lis: `Are you ${a}?`, pic: c + BG(k), fb: fb([RQ(a, { sp: 'A' }), yes ? YES() : NO()], SQ(a) + (yes ? ' 是的，我 是。' : ' 不，我 不是。'), '圖是 ' + c + '（' + GL[c] + '）➜ ' + (yes ? 'Yes' : 'No') + '；問 you（你）➜ 答 I（我）') }; };
ADJ.forEach((a, k) => [k % 2 === 0, k % 2 === 1].forEach((yes, j) => { const x = ansQ(a, k + j, yes);
  Q.L.push(Object.assign({ ty: 'L', ask: '🎧 圖是你。聽問題，選你的回答', lis: x.lis, pic: x.pic, sec: 25, o: yes ? ['Yes, I am.', 'No, I’m not.', 'Yes, you are.', 'No, you’re not.'] : ['No, I’m not.', 'Yes, I am.', 'No, you’re not.', 'Yes, you are.'] }, x.fb)); }));
PAIR.filter((x, k) => k % 2 === 1).concat([['He', 'happy'], ['She', 'tired']]).forEach(([w, a]) => { const o = { I: 'You', You: 'I', He: 'She', She: 'He' }[w];
  Q.M.push(Object.assign({ ty: 'M', ask: '🎧 聽一句，把字卡排出來', lis: FL(w, a), ord: [w, WHO[w][2], a, '.'], extra: [o, '?'], sec: 40 }, fb([RF(w, a)], SP(w, a), w + ' ＝ ' + WHO[w][1] + '；說完了 ➜ 句點'))); });
['sad', 'tired', 'happy', 'thin'].forEach(a => Q.M.push(Object.assign({ ty: 'M', ask: '🎧 聽一句，把字卡排出來', lis: `Are you ${a}?`, ord: ['Are', 'you', a, '?'], extra: [NEAR2[a], '.'], sec: 40 }, fb([RQ(a)], SQ(a), '聽到 Are you ＝ 在問人 ➜ 最後是問號'))));
PAIR.filter((x, k) => k % 2 === 1).forEach(([w, a], k) => Q.N.push(Object.assign({ ty: 'N', ask: '🎤 看中文，自己說英文', zq: zst(w, a), spk: FL(w, a), spz: 1, foil: ['Are you ' + OPP[a] + '?', FL(w === 'She' ? 'He' : 'She', OPP[a])], o: [FL(w, a), FL(w, OPP[a]), FL(w === 'I' ? 'He' : 'I', a), FL(w, NEAR2[a])], sec: 45 }, fb([RF(w, a)], SP(w, a), WY(w)))));
ADJ.forEach((a, k) => { const yes = k % 2 === 1, x = ansQ(a, k, yes);
  Q.O.push(Object.assign({ ty: 'O', ask: '🎤 圖是你。聽問題，用英文回答', lis: x.lis, pic: x.pic, spk: yes ? 'Yes, I am.' : 'No, I’m not.', spz: 1, foil: [yes ? 'No, I’m not.' : 'Yes, I am.', 'Are you ' + a + '?', 'He is tall.'], o: yes ? ['Yes, I am.', 'No, I’m not.', 'Yes, you are.', 'No, you’re not.'] : ['No, I’m not.', 'Yes, I am.', 'No, you’re not.', 'Yes, you are.'], sec: 45 }, x.fb)); });
ADJ.forEach((a, k) => ['She', 'He'].forEach((w, j) => { const t = WHO[w][5], o = t === 'B' ? 'G' : 'B', c = (w === 'He') === (k % 2 === 1);   /* 一半寫完整、一半寫縮寫；He is short.／He is thin. 電腦聽寫聽成別的字 ➜ 用縮寫的那一句 */
  Q.P.push(Object.assign({ ty: 'P', ask: '📖 讀一句，選對的圖', q: c ? CT(w, a) : FL(w, a), pics: 1, sec: 25, o: [a + t, a + o, NEAR2[a] + t, OPP[a] + t] }, fb([c ? RC(w, a) : RF(w, a)], SP(w, a), (w === 'He' ? 'He ＝ 他（男生）' : 'She ＝ 她（女生）') + '；' + a + ' ＝ ' + GL[a], a + t))); }));
SENT.foils(Q); Q.N.concat(Q.O).forEach(q => [q.spk].concat(q.foil).forEach(t => L.say(t)));
/* 聽 6 ➜ 說 5 ➜ 讀 6 ➜ 寫 8（寫 ＝ 老師說期末最需要練的，多兩題）*/
const QUOTA = { F: 2, L: 2, M: 2, G: 2, N: 2, O: 1, A: 1, B: 1, C: 1, P: 1, I: 2, D: 1, E: 1, H: 2, J: 2, K: 2 };
SENT.check(Q, QUOTA, { zh: ['zq'] });
const SAY0 = []; S.forEach(c => (c.it || []).forEach(x => x.r && SAY0.push(x.r.en)));
const art = {}; Object.keys(ART.SCENE).forEach(k => { art[k] = ART.SCENE[k]; });
SENT.borrow(__dirname, ['g3l34', 'g3l3', 'g3l3/b1', 'g3l3/b2', 'g3l3/b3', 'g3l3/b4', 'g3l3/b5', 'g3l3/b6']);
const r = L.out({ dir: __dirname, title: '三年級 期末句型：看中文，寫英文', css: ART.CSS + SENT.css, js: SENT.js, art, tdir: path.join(__dirname, '..', 'g3l34', 'audio', 't'),
  cfg: { id: 'g3sent', set: 'g3gm_se-x25', lset: 'se', inOrder: 1, kn: '✍️ 三年級 期末句型｜25 題闖關', home: '../g3-review/index.html', t1: '✍️ 三年級 期末句型', t2: '看中文，寫英文句子', t3: '我很高。➜ I am tall.', stuMin: 6, qkMin: 3,
    gameName: '🎧 聽 ➜ 🎤 說 ➜ 📖 讀 ➜ ✍️ 寫，最後看四個成績・第 2 次以後 10 題（錯的先出類似題）', note: '老師依課本第三、四課設計的練習。完整的句子和縮寫的句子都算對。', trail: ['✏️', '🧩', '🎧', '🪄', '✍️', '⭐'] },
  scenes: S, stu: STU, secs: SEC, qb: Q, quota: QUOTA });
SENT.finish(__dirname);
console.log('g3sent ok：動畫 ' + S.length + ' 頁（學生版 ' + STU.length + ' 頁）、題庫 ' + Object.keys(Q).map(k => k + ' ' + Q[k].length).join('、') + '、語音 ' + r.say + ' 句');
