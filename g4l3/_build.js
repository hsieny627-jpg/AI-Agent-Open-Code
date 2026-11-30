/* g4l3/_build.js — 四年級 第三課（Where are you?）秒懂 動畫＋25 題 闖關（2026-11-30 第六十六次 第 12 點；規格 g4l3/CLAUDE.md）
 *   TTS_MODELS=<模型> node g4l3/_build.js   （第一次 要 做 語音；以後 沒有 新 句子 就 不用 模型）
 * 題庫 在 build 的 時候 做 好（每 一種 題型 很多 題），網頁 每 一回 照 題型 配額 隨機 抽 25 題（做過 的 先 不出）。 */
const fs = require('fs'), path = require('path');
const D = require('./_data.js'), { ROOMS, RK, P, CAP, BE, ans, ansZ, ansN, ask, askZ, askN, answerWho } = D;
const J = x => JSON.stringify(x);
/* ── 逐字 中文：英文 句子 ➜ [[英文, 中文]…]（I'm ➜ I＋’m；dining room、living room、名字 一格）── */
function gl(en) {
  const out = []; let s = en.replace(/’/g, "'");
  const W = s.match(/dining room|living room|[A-Za-z]+('[a-z]+)?|[.?!,]/g) || [];
  W.forEach(w => { if (/^[.?!,]$/.test(w)) { if (out.length) out[out.length - 1][0] += w; return; }
    const m = /^([A-Za-z]+)('m|'re|'s)$/.exec(w); if (m) { out.push([m[1], D.GL[m[1].toLowerCase()] || m[1]]); out.push(["’" + m[2].slice(1), '是']); return; }
    out.push([w, D.GL[w.toLowerCase()] || (/^[A-Z]/.test(w) ? w : '')]); });
  out.forEach(p => { if (!p[1]) throw new Error('沒有 中文：' + p[0] + '（' + en + '）'); });
  return out;
}
const SAY = new Set(), sayA = (t, v) => { SAY.add((v === 'm' ? 'm:' : '') + t); return t; };
/* ════ 秒懂 動畫（一頁 一個 重點；英文 一個 字 一個 字 跳出來、字 正下方 中文；唸 兩次；💡 一句）════ */
const S = [];
const sc = (o) => { if (o.en) { sayA(o.en, o.v); o.t = gl(o.en); } if (o.en2) { sayA(o.en2, o.v2); o.t2 = gl(o.en2); } S.push(o); };
sc({ h: '這一課 學 什麼？', pic: '🏠', big: 'Where are you?', z: '問：你 在 哪裡？答：我 在 某 一個 房間。', n: '先 學 5 個 房間 ➜ 再 學 問 和 答' });
sc({ h: '房間 ①：兩個 字 黏 在 一起', pic: '🛁', split: [['bath', '洗澡'], ['room', '房間'], ['bathroom', '浴室']], en: 'bathroom', z: '浴室（洗澡 的 房間）', n: 'bath＋room 黏 成 一個 字：bathroom（中間 不 空格！）' });
sc({ h: '房間 ②：也 是 黏 在 一起', pic: '🛏️', split: [['bed', '床'], ['room', '房間'], ['bedroom', '臥室']], en: 'bedroom', z: '臥室（有 床 的 房間）', n: 'bed＋room ＝ bedroom（中間 不 空格）' });
sc({ h: '房間 ③：一個 字', pic: '🍳', en: 'kitchen', z: '廚房', n: 'kitchen：k i t ch e n（t 不 發音）' });
sc({ h: '房間 ④⑤：兩個 字 分開 寫', pic: '🍽️ 🛋️', en: 'dining room, living room', z: '飯廳、客廳', n: 'dining room、living room ＝ 兩個 字（中間 要 空格）；bathroom、bedroom ＝ 一個 字' });
sc({ h: 'Where ＝ 在哪裡（問 地方）', pic: '❓🗺️', cmp: [['Where', '在哪裡', '📍 地方'], ['Who', '誰', '🧑 人'], ['What', '什麼', '📦 東西'], ['How', '怎麼樣', '🙂 好不好']], z: '問「在 哪裡」一定 用 Where', n: 'Where 在哪裡、Who 誰、What 什麼、How 怎麼樣：只 有 Where 問 地方' });
sc({ h: '問：你 在 哪裡？', pic: '👉❓', en: 'Where are you?', z: '你 在 哪裡？', n: '英文 Where（在哪裡）放 最 前面；中文「在 哪裡」放 最 後面', ord: 1 });
sc({ h: '答：我 在 臥室', pic: '🙋🛏️', en: "I'm in the bedroom.", v: 'm', z: '我 在 臥室。', n: 'I’m ＝ I am（我 是）；in the ＝ 在 這間；房間 名字 放 最 後面' });
sc({ h: '縮寫：is 的 i 不見了', pic: '✂️', eq: [['Where is', "Where's"], ['He is', "He's"], ['She is', "She's"], ['I am', "I'm"], ['You are', "You're"]], z: '’ ＝ 不見 的 字母 躲 在 這裡', n: 'He’s 一定 要 有 ’（Hes ✗）' });
sc({ h: '問 你 ➜ 答 我', pic: '👉➡️🙋', en: 'Where are you?', en2: "I'm in the kitchen.", v2: 'm', z: '你 在 哪裡？我 在 廚房。', n: '別人 問 you（你）➜ 你 回答 I’m（我）' });
sc({ h: '問 男生 ➜ 答 He', pic: '👦', en: "Where's Ken?", en2: "He's in the living room.", v2: 'm', z: 'Ken 在 哪裡？他 在 客廳。', n: 'Ken 是 男生 ➜ He’s（他）' });
sc({ h: '問 女生 ➜ 答 She', pic: '👩', en: "Where's your mom?", en2: "She's in the bathroom.", v2: 'm', z: '你的 媽媽 在 哪裡？她 在 浴室。', n: 'mom 是 女生 ➜ She’s（她）；不是 He’s' });
sc({ h: '小心 陷阱！', pic: '⚠️', trap: [["Where are you", "Where are you?", '問句 最後 要 有 ?'], ["i'm in the bedroom.", "I'm in the bedroom.", 'I 永遠 大寫'], ['bath room', 'bathroom', '黏 在 一起'], ["I'm in living room.", "I'm in the living room.", 'in the 都 要 有'], ['He are in the kitchen.', 'He is in the kitchen.', 'He 配 is']], z: '寫 完 檢查：? 大寫 I、in the、He is', n: '這 5 個 是 最 常 錯 的 地方' });
sc({ h: '課本 故事', pic: '🧸', en: "Where's Teddy now?", en2: "He's in your bedroom.", v2: 'm', z: 'Teddy 現在 在 哪裡？他 在 你的 臥室。', n: 'your bedroom ＝ 你的 臥室（the 換成 your）' });
/* ════ 題庫（每 一種 很多 題）════ */
const Q = { A: [], B: [], C: [], D: [], E: [], F: [], G: [] };
const sh = (a, k) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = (i * 7 + k * 13) % (i + 1); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const fb = (en, z, why, v) => ({ fe: en, ft: gl(en), fz: z, why, fv: v || '' });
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
/* ── 語音 ── */
const { pack } = require('../tools/audio_pack');
const AUD = path.join(__dirname, 'audio'); fs.mkdirSync(AUD, { recursive: true });
try { pack({ texts: [...SAY], dir: AUD, varName: 'L3AUD', speed: 0.9 }); } catch (e) { if (!fs.existsSync(path.join(AUD, 'aud.js'))) throw e; console.log('⚠ 語音：' + e.message.slice(0, 80)); }
const html = fs.readFileSync(path.join(__dirname, '_page.html'), 'utf8').replace('/*__DATA__*/', 'var SC=' + J(S) + ',QB=' + J(Q) + ',QUOTA=' + J(QUOTA) + ';');
fs.writeFileSync(path.join(__dirname, 'index.html'), html);
console.log('g4l3 ok：動畫 ' + S.length + ' 頁、題庫 ' + Object.keys(Q).map(k => k + ' ' + Q[k].length).join('、') + '、語音 ' + SAY.size + ' 句');
