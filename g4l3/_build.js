/* g4l3/_build.js — 四年級 第三課（Where are you?）秒懂 動畫＋25 題 闖關（規格 g4l3/CLAUDE.md）
 * 2026-11-30 第六十六次 第 12 點 做 的；2026-12-02 第六十七次 第 5 點 老師 改：**不 放** 總首頁／在家複習／現場任務（預覽 網址 照舊）；
 *   動畫 太 長 ➜ 暫時 拿掉 單字（房間）部分（以後 要 再 加 回來：下面 ROOMS_ANI）；重點 ＝ 直述句、問答句（問句 主詞＋答句 主詞 顏色＋底色）、每 個 英文 字 正下方 中文、
 *   縮寫 等式 照 老師 順序 Where’s What’s Who’s I’m You’re He’s She’s（i／a 和 ’ 紅色）；A 老師 上課 版（目次）、B 學生 自學 精簡 版。共用 引擎 lesson/（跟 三年級 g3l34 同 一套）
 *   TTS_MODELS=<模型> node g4l3/_build.js */
const D = require('./_data.js'), { ROOMS, RK, P, CAP, BE, ans, ansZ, ansN, ask, askZ, askN, answerWho } = D;
const GL = Object.assign({}, D.GL, { "'m": '是', "'re": '是', "'s": '是', what: '什麼', who: '誰', the: '這間', teddy: 'Teddy' });
const HL = { i: 'gold', you: 'pink', he: 'blue', she: 'mag', ken: 'blue', teddy: 'blue', wendy: 'mag', dad: 'blue', mom: 'mag', brother: 'blue', sister: 'mag', grandpa: 'blue', grandma: 'mag' };
const L = require('../lesson/_lib.js')(GL, HL), R = L.R;
const sayA = (t, v) => { L.say(t, v); return t; };
/* 問句／答句 自動 上色：Where's ___? 的 人、Where are you? 的 you、答句 開頭 的 I／He／She */
const hlQ = s => s.replace(/^Where are you\?$/, 'Where are {you}?').replace(/^Where's (.+)\?$/, (m, x) => "Where's {" + x + '}?').replace(/^Where’s (.+)\?$/, (m, x) => 'Where’s {' + x + '}?');
const hlA = s => s.replace(/^(I|He|She|You)(['’]m|['’]s|['’]re| is| am| are)/, '{$1}$2').replace(/^(Ken|Wendy|My \w+|Teddy) is/, '{$1} is');
const SEC = ['✂️ 縮寫 等式', '📢 直述句：誰 在 哪裡', '❓ 問句 和 回答', '⚠️ 小心 陷阱'];
const S = [], sc = o => { S.push(o); return S.length - 1; };
const C = (k, t) => '<span class="c-' + k + '">' + t + '</span>';
/* ── ✂️ 縮寫（老師 順序）── */
const EQ = [['Where is', "Where's", '在哪裡 是 ＝ 在哪裡是', 'is 的 i 不見了 ➜ 換成 ’'], ['What is', "What's", '什麼 是 ＝ 什麼是', 'is 的 i 不見了 ➜ 換成 ’'], ['Who is', "Who's", '誰 是 ＝ 誰是', 'is 的 i 不見了 ➜ 換成 ’'],
  ['I am', "I'm", '我 是 ＝ 我是', 'am 的 a 不見了 ➜ 換成 ’'], ['You are', "You're", '你 是 ＝ 你是', 'are 的 a 不見了 ➜ 換成 ’'], ['He is', "He's", '他 是 ＝ 他是', 'is 的 i 不見了 ➜ 換成 ’'], ['She is', "She's", '她 是 ＝ 她是', 'is 的 i 不見了 ➜ 換成 ’']];
const eqO = e => ({ a: R(e[0]), b: R(e[1]), drop: [1, 0], pop: [1, 0] });
EQ.forEach((e, k) => sc({ id: 'e' + k, sec: 0, kind: 'eq', eqs: [eqO(e)], toc: e[0] + ' ＝ ' + e[1].replace("'", '’'), h: '縮寫：' + e[0] + ' ＝ ' + e[1].replace("'", '’'), z: e[2], n: e[3] }));
const iEqW = sc({ id: 'ew', sec: 0, kind: 'eq', eqs: EQ.slice(0, 3).map(eqO), toc: '問 的 字：Where’s What’s Who’s', h: '縮寫：is 的 i 不見了 ➜ ’', z: '在哪裡是、什麼是、誰是', n: 'Where／What／Who ＋ is ➜ ’s' });
const iEqP = sc({ id: 'ep', sec: 0, kind: 'eq', eqs: EQ.slice(3).map(eqO), toc: '人：I’m You’re He’s She’s', h: '縮寫：紅色 的 字母 不見了 ➜ ’', z: '我是、你是、他是、她是', n: 'a 或 i 不見了 ➜ 那裡 放 一個 ’（紅色）' });
/* ── 📢 直述句 ── */
const ST = [['{I}’m in the bedroom.', '我 在 臥室（裡）。', 'I’m ＝ I am（我 是）；in the ＝ 在 這間'], ['{You}’re in the kitchen.', '你 在 廚房（裡）。', 'You’re ＝ You are（你 是）'],
  ['{He}’s in the living room.', '他 在 客廳（裡）。', 'He’s ＝ He is（他 是）；living room ＝ 客廳（兩個 字）'], ['{She}’s in the bathroom.', '她 在 浴室（裡）。', 'She’s ＝ She is（她 是）；bathroom ＝ 浴室（一個 字）']];
const iST = ST.map((x, k) => sc({ id: 'st' + k, sec: 1, kind: 'rows', pic: ['🛏️', '🍳', '🛋️', '🛁'][k], rows: [R(x[0], { v: 'm' })], toc: x[0].replace(/[{}]/g, ''), h: '誰 在 哪裡 ' + (k + 1), z: x[1], n: x[2] }));
const iSTall = sc({ id: 'stall', sec: 1, kind: 'rows', rows: ST.map(x => R(x[0], { v: 'm' })), toc: '4 句 一起 看', h: '誰 ＋ 是 ＋ 在 這間 ＋ 房間', z: '我 在 臥室。你 在 廚房。他 在 客廳。她 在 浴室。', n: '房間 前面 一定 要 有 in the（在 這間）' });
sc({ id: 'stken', sec: 1, kind: 'rows', rows: [R('{Ken} is in the dining room.', { v: 'm' }), R('{He} is in the dining room.', { v: 'm' }), R('{He}’s in the dining room.', { v: 'm' })], link: [[0, 0], [1, 0], C('blue', 'Ken') + ' ＝ ' + C('blue', 'He')], eqs: 1, dk: [[1, 1, 0]],
  toc: 'Ken is … ＝ He is … ＝ He’s …', h: '換 名字：Ken ＝ He', z: 'Ken 在 飯廳。', n: '男生 的 名字 ➜ He；He is ＝ He’s' });
/* ── ❓ 問答句 ── */
const QA = [['Where are {you}?', '{I}’m in the kitchen.', '👉🍳', '你 在 哪裡？ 我 在 廚房。', '別人 問 you（你）➜ 你 回答 I’m（我）', '問 ' + C('pink', 'you（你）') + ' ➜ 答 ' + C('gold', 'I（我）')],
  ['Where’s {Ken}?', '{He}’s in the living room.', '👦🛋️', 'Ken 在 哪裡？ 他 在 客廳。', 'Ken 是 男生 ➜ He’s（他）', '問 ' + C('blue', 'Ken') + ' ➜ 答 ' + C('blue', 'He（他）')],
  ['Where’s {your mom}?', '{She}’s in the bathroom.', '👩🛁', '你的 媽媽 在 哪裡？ 她 在 浴室。', 'mom 是 女生 ➜ She’s（她）；不是 He’s', '問 ' + C('mag', 'your mom（你的 媽媽）') + ' ➜ 答 ' + C('mag', 'She（她）')],
  ['Where’s {Teddy} now?', '{He}’s in your bedroom.', '🧸🛏️', 'Teddy 現在 在 哪裡？ 他 在 你的 臥室。', '課本 故事：your bedroom ＝ 你的 臥室（the 換成 your）', '問 ' + C('blue', 'Teddy') + ' ➜ 答 ' + C('blue', 'He（他）')]];
const iQA = QA.map((x, k) => { const a = R(x[0], { sp: 'A' }), b = R(x[1], { sp: 'B', v: 'm' });
  const ai = a.t.findIndex(t => t.h), bi = b.t.findIndex(t => t.h);
  return sc({ id: 'qa' + k, sec: 2, kind: 'rows', pic: x[2], rows: [a, b], link: [[0, ai], [1, bi], x[5]], toc: a.en + ' ' + b.en, h: k < 3 ? '問 誰 在 哪裡 ➜ 回答' : '課本 故事', z: x[3], n: x[4] }); });
/* ── ⚠️ 陷阱（老師 Word「G4 L3 句3」）── */
const TR = [['Where are you', 'Where are you?', '問句 最後 要 有 ?'], ["i'm in the bedroom.", 'I’m in the bedroom.', 'I 永遠 大寫', 'm'], ['bath room', 'bathroom', '黏 在 一起'], ['I’m in living room.', 'I’m in the living room.', 'in the 都 要 有', 'm'], ['He are in the kitchen.', 'He is in the kitchen.', 'He 配 is', 'm'], ['Hes in the kitchen.', 'He’s in the kitchen.', 'He’s 一定 要 有 ’', 'm']];
TR.forEach(t => sayA(t[1], t[3]));
sc({ id: 'trap', sec: 3, kind: 'trap', tr: TR, toc: '6 個 最 常 錯 的 地方', h: '小心 陷阱！', z: '寫 完 檢查：? 大寫 I、in the、He is、’s', n: '這 6 個 是 最 常 錯 的 地方' });
const STU = [iEqW, iEqP, iSTall, iQA[0], iQA[1], iQA[2]];
/* 以後 要 加 回 單字（房間）的 頁：ROOMS_ANI（老師 2026-12-02：暫時 拿掉）*/
const ROOMS_ANI = false;
/* ════ 題庫（每 一種 很多 題）════ */
const Q = { A: [], B: [], C: [], D: [], E: [], F: [], G: [] };
const sh = (a, k) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = (i * 7 + k * 13) % (i + 1); [b[i], b[j]] = [b[j], b[i]]; } return b; };
/* 答對／答錯 頁：一句 ＝ 一列；兩句（問＋答）＝ A／B 兩列 */
const fb = (en, z, why, v) => { const pt = en.replace(/’/g, "'").split(/(?<=[?.!])\s+/), rows = pt.length > 1 && /\?$/.test(pt[0]) ? [R(hlQ(pt[0]), { sp: 'A' }), R(hlA(pt.slice(1).join(' ')), { sp: 'B', v: 'm' })] : pt.length === 1 && /\?$/.test(pt[0]) ? [R(hlQ(pt[0]))] : [R(hlA(en.replace(/’/g, "'")), { v: v || '' })];
  return { fe: en.replace(/'/g, '’'), ft: rows, fz: z, why }; };
const PZ = w => ({ I: '我', you: '你', he: '他', she: '她' }[w]);
/* A：英文 句子 ➜ 逐字 中文（Blooket Q1-10）*/
const subjA = [['I', 'I'], ['you', 'you'], ['he', 'he'], ['she', 'she'], ['Ken', 'he'], ['Wendy', 'she'], ['my sister', 'she'], ['my grandpa', 'he'], ['my mom', 'she'], ['my brother', 'he']];
subjA.forEach(([s, w], i) => RK.forEach((r, k) => {
  const full = (i + k) % 2 === 0, en = ['I', 'you', 'he', 'she'].indexOf(s) >= 0 ? ans(w, r, full) : CAP(s) + ' is in the ' + r + '.';
  const sz = ['I', 'you', 'he', 'she'].indexOf(s) >= 0 ? PZ(w) : P[s][1], z = sz + ' 是 在 這間 ' + ROOMS[r][0] + '（裡）。';
  const r2 = RK[(k + 1) % 5], r3 = RK[(k + 3) % 5], other = w === 'he' ? '她' : w === 'she' ? '他' : w === 'I' ? '他' : '我';
  const oz = ['I', 'you', 'he', 'she'].indexOf(s) >= 0 ? other : (/^my /.test(s) ? sz.replace('我的', '你的') : other);
  const o = [z, oz + ' 是 在 這間 ' + ROOMS[r][0] + '（裡）。', sz + ' 是 在 這間 ' + ROOMS[r2][0] + '（裡）。', sz + ' 是 在 這間 ' + ROOMS[r3][0] + '（裡）。'];
  sayA(en, 'm'); Q.A.push(Object.assign({ ty: 'A', q: en, qv: 'm', ask: '這一句 是 什麼 意思？', o }, fb(en, z, (full ? '' : '縮寫 ' + BE[w][0] + ' ＝ ' + BE[w][1] + '；') + (s === w || s === 'I' ? '' : s + ' ＝ ' + P[s][1] + '；') + r + ' ＝ ' + ROOMS[r][0], 'm'))); }));
/* B：中文 問句 ➜ 英文 問句（Blooket Q2-4）*/
['you', 'Ken', 'Wendy', 'your sister', 'your brother', 'your mom', 'your dad', 'your grandma', 'your grandpa'].forEach((p, i) => {
  const en = ask(p), z = askZ(p); let o;
  if (p === 'you') o = [en, 'Who are you?', 'How are you?', 'Where is he?'];
  else { const nm = p.replace(/^your /, ''), alt = { sister: 'brother', brother: 'sister', mom: 'dad', dad: 'mom', grandma: 'grandpa', grandpa: 'grandma' }[nm];
    o = [en, "Who's " + p + '?', /^your/.test(p) ? "Where's my " + nm + '?' : "How's " + p + '?', alt ? "Where's your " + alt + '?' : (p === 'Ken' ? "Where's Wendy?" : "Where's Ken?")]; }
  sayA(en); Q.B.push(Object.assign({ ty: 'B', q: z, ask: '英文 怎麼 問？', o }, fb(en, askN(p), '在哪裡 ＝ Where；' + (p === 'you' ? 'you 配 are' : 'Where is ＝ Where’s'))));
});
/* C：A 問 ➜ B 答（Blooket Q5、7、9）*/
['you', 'Ken', 'Wendy', 'your mom', 'your dad', 'your grandma', 'your brother', 'your sister'].forEach((p, i) => RK.forEach((r, k) => { if ((i + k) % 2) return;
  const w = answerWho(p), right = ans(w, r), wrong = ['I', 'you', 'he', 'she'].filter(x => x !== w).map(x => ans(x, r));
  sayA(ask(p)); sayA(right, 'm'); Q.C.push(Object.assign({ ty: 'C', dlg: [['A', ask(p), ''], ['B', '____', 'm']], ask: 'B 要 怎麼 回答？', o: [right].concat(wrong) },
    fb(ask(p) + ' ' + right, askN(p) + ansN(w, r), p === 'you' ? '問 you（你）➜ 答 I’m（我）' : (w === 'he' ? '男生 ➜ He’s' : '女生 ➜ She’s'))));
  sayA(ask(p) + ' ' + right); }));
/* D：B 的 回答 ➜ A 問 了 什麼（Blooket Q6、8、10）*/
[['I', 'you'], ['he', 'your brother'], ['she', 'your sister'], ['he', 'your dad'], ['she', 'your mom'], ['he', 'your grandpa'], ['she', 'your grandma'], ['he', 'Ken'], ['she', 'Wendy']].forEach(([w, p], i) => RK.forEach((r, k) => { if ((i + k) % 3) return;
  const right = ask(p), opp = { 'your brother': 'your sister', 'your sister': 'your brother', 'your dad': 'your mom', 'your mom': 'your dad', 'your grandpa': 'your grandma', 'your grandma': 'your grandpa', Ken: 'Wendy', Wendy: 'Ken', you: 'your mom' }[p];
  const o = [right, ask(opp), 'How are you?', p === 'you' ? "Where's your dad?" : "Who's " + p + '?'];
  sayA(ans(w, r), 'm'); Q.D.push(Object.assign({ ty: 'D', dlg: [['A', '____', ''], ['B', ans(w, r), 'm']], ask: 'A 問 了 什麼？', o }, fb(right + ' ' + ans(w, r), askN(p) + ansN(w, r), w === 'I' ? 'B 說 I’m（我）➜ A 問 的 是 you（你）' : (w === 'he' ? 'B 說 He’s（他）➜ A 問 的 是 男生' : 'B 說 She’s（她）➜ A 問 的 是 女生'))));
  sayA(right + ' ' + ans(w, r)); }));
/* E：聽 ➜ 選 圖（人＋房間）*/
[['your mom', 'she'], ['your dad', 'he'], ['your grandma', 'she'], ['your grandpa', 'he'], ['your sister', 'she'], ['your brother', 'he']].forEach(([p, w], i) => RK.forEach((r, k) => { if ((i + k) % 2) return;
  const fp = { 'your mom': 'your dad', 'your dad': 'your mom', 'your grandma': 'your grandpa', 'your grandpa': 'your grandma', 'your sister': 'your brother', 'your brother': 'your sister' }[p], r2 = RK[(k + 2) % 5];
  const pic = (pp, rr) => P[pp][3] + ' ' + ROOMS[rr][1], en = ask(p) + ' ' + ans(w, r);
  sayA(en); Q.E.push(Object.assign({ ty: 'E', lis: en, ask: '🔊 聽 ➜ 選 對 的 圖', pics: 1, o: [pic(p, r), pic(p, r2), pic(fp, r), pic(fp, r2)], oz: [[P[p][1], ROOMS[r][0]], [P[p][1], ROOMS[r2][0]], [P[fp][1], ROOMS[r][0]], [P[fp][1], ROOMS[r2][0]]] },
    fb(en, askN(p) + ansN(w, r), P[p][1] + ' 在 ' + ROOMS[r][0] + '（' + r + '）'))); }));
/* F：中文 ➜ 正確 的 英文（「G4 L3 句3」：問號、大寫 I、bathroom、in the、He is、He’s 的 ’）*/
const trap = (en) => { const t = [];
  if (/\?$/.test(en)) t.push(en.replace(/\?$/, ''));
  if (/^I'm/.test(en)) t.push(en.replace(/^I'm/, "i'm"));
  if (/bathroom|bedroom/.test(en)) t.push(en.replace(/bathroom/, 'bath room').replace(/bedroom/, 'bed room'));
  if (/ in the /.test(en)) { t.push(en.replace(' in the ', ' in ')); t.push(en.replace(' in the ', ' the ')); }
  if (/^He is /.test(en)) t.push(en.replace(/^He is /, 'He are '));
  if (/^She is /.test(en)) t.push(en.replace(/^She is /, 'She are '));
  if (/^He's /.test(en)) t.push(en.replace(/^He's /, 'Hes '));
  if (/^She's /.test(en)) t.push(en.replace(/^She's /, 'Shes '));
  if (en === 'Where are you?') t.push('Where am you?', "Where's you?");
  if (/^Where's (Ken|Wendy|your \w+)\?$/.test(en)) t.push(en.replace("Where's", 'Where are'), en.replace("Where's ", 'Where '));
  if (/^Where's (he|she)\?$/.test(en)) t.push(en.replace("Where's", 'Where are'), en.replace("Where's ", 'Where '));
  return t; };
[['I', 'bathroom', 0], ['I', 'living room', 1], ['he', 'kitchen', 1], ['she', 'dining room', 0], ['she', 'bathroom', 1], ['he', 'living room', 0], ['he', 'bedroom', 0], ['I', 'kitchen', 0]].forEach(([w, r, full]) => {
  const en = ans(w, r, full), t = trap(en); if (t.length < 3) return; sayA(en, 'm');
  Q.F.push(Object.assign({ ty: 'F', q: ansN(w, r), ask: '哪一句 英文 完全 正確？', o: [en].concat(t.slice(0, 3)), mono: 1 }, fb(en, ansN(w, r), '檢查：大寫 I、in the、He／She 配 is、bathroom 黏 在 一起', 'm'))); });
['you', 'Ken', 'your mom', 'your grandpa', 'he', 'she'].forEach(p => { const en = p === 'he' || p === 'she' ? "Where's " + p + '?' : ask(p), t = trap(en); if (t.length < 2) return;
  const z = p === 'he' ? '他 在 哪裡？' : p === 'she' ? '她 在 哪裡？' : askN(p), extra = p === 'he' ? "Where's she?" : p === 'she' ? "Where's he?" : "Who's " + (p === 'you' ? 'he' : p) + '?';
  sayA(en); Q.F.push(Object.assign({ ty: 'F', q: z, ask: '哪一句 英文 完全 正確？', o: [en].concat(t.slice(0, 2), [extra]).slice(0, 4), mono: 1 }, fb(en, z, '問句：Where 在 最 前面、最後 要 有 ?'))); });
/* G：字 的 意思、縮寫 等式（「G4 L3 句3」第 12～22 題）*/
[['Where', '在哪裡', ['誰', '什麼', '怎麼樣']], ['Who', '誰', ['在哪裡', '什麼', '怎麼樣']], ['What', '什麼', ['誰', '在哪裡', '怎麼樣']]].forEach(([w, z, d]) => { sayA(w);
  Q.G.push(Object.assign({ ty: 'G', q: w, ask: '中文 意思 是？', o: [z].concat(d) }, fb(w, w + ' ＝ ' + z, 'Where 問 地方、Who 問 人、What 問 東西'))); });
[['He is', "He's", ["His", "She's", 'He are']], ['She is', "She's", ["He's", 'Shes', 'She are']], ['Where is', "Where's", ["Who's", "What's", 'Wheres']], ['I am', "I'm", ["I's", 'Im', "I're"]], ['You are', "You're", ["Your", "You's", 'Youre']]].forEach(([a, b, d]) => { sayA(a); sayA(b);
  Q.G.push(Object.assign({ ty: 'G', q: a + ' ＝ ?', ask: '縮寫 是 哪一個？', o: [b].concat(d), mono: 1 }, fb(b, a + ' ＝ ' + b + '（' + { 'He is': '他 是', 'She is': '她 是', 'Where is': '在哪裡 是', 'I am': '我 是', 'You are': '你 是' }[a] + '）', '’ ＝ 不見 的 字母 躲 在 這裡'))); });
['我 是', '你 是', '他 是', '她 是'].forEach((z, i) => { const L = [['I am', "I'm"], ['You are', "You're"], ['He is', "He's"], ['She is', "She's"]], c = L[i];
  Q.G.push(Object.assign({ ty: 'G', q: z, ask: '英文 是？', o: [c[0] + ' ＝ ' + c[1]].concat(L.filter((x, k) => k !== i).slice(0, 3).map(x => x[0] + ' ＝ ' + x[1])), mono: 1 }, fb(c[0], z + ' ＝ ' + c[0] + ' ＝ ' + c[1], ''))); });
const QUOTA = { A: 5, B: 3, C: 4, D: 3, E: 3, F: 4, G: 3 };   /* 25 題 */
const err = []; Object.keys(QUOTA).forEach(k => { if (Q[k].length < QUOTA[k] * 2) err.push('題型 ' + k + ' 題目 太 少：' + Q[k].length); Q[k].forEach(q => { if (new Set(q.o).size !== q.o.length) err.push('選項 重複：' + J(q.o)); }); });
if (err.length) { console.error(err.join('\n')); process.exit(1); }
Q.A.forEach(q => { q.rd = q.q; q.rv = q.qv || ''; });
const r = L.out({ dir: __dirname, title: '四年級 第三課 Where are you?', qb: Q, quota: QUOTA, scenes: S, stu: STU, secs: SEC,
  cfg: { id: 'g4l3', t1: '🏠 四年級 第三課', t2: 'Where are you?', t3: '誰 在 哪裡：I’m in the bedroom.', stuMin: 2, gameName: '家人 捉迷藏・題目 每 次 都 不一樣',
    note: '老師 依 課本、Blooket 題目 自己 設計 的 練習。每 個 英文 字 下面：雙語 注音＋中文；點 一個 字 ＝ 再 聽 一次。', trail: ['👨', '👩', '👦', '👧', '👴', '👵', '🐶', '🐱', '🐢', '🐟'] } });
console.log('g4l3 ok：動畫 ' + S.length + ' 頁（學生 版 ' + STU.length + ' 頁）、題庫 ' + Object.keys(Q).map(k => k + ' ' + Q[k].length).join('、') + '、語音 ' + r.say + ' 句');
