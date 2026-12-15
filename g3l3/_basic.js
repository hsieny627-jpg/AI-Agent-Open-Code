/* g3l3/_basic.js — 📗 三年級 第三課〔基本〕6 個 主題（2026-12-13 第一百一十七次）
 * 題目 ＝ g3l3/2026-12-13_基本6主題_題目清單.md（老師 A 甲：照 這樣 做；B 甲：三、四年級 都 有；C 甲乙 都 做）。
 * 計畫＋老師 選擇題：g3l3/2026-12-13_第一百一十七次_計畫.md。由 g3l3/_build.js 最後 呼叫（共用 那 一課 的 動畫、圖、逐字 中文）。
 * 每 個 主題 ＝ 一頁 g3l3/b1～b6/（共用 引擎 lesson/：秒懂 動畫＋25 題；第 2 次 以後 10 題）；入口 ＝ g3l3/b/index.html。
 * 題型（lesson/_page.html）：選擇 o（第一個 ＝ 對）、🎧 lis、🖼 pic／pics、✍️ hw 手寫（Q1 丙：主題 1～4）、🔤 spc 選 字母 拼字、
 *   ⌨️ typ＋strict 整句 打字（Q1 丙：主題 5）、🧩 ord 排 句子、🎤 spk 錄音（C：⚡ 老師 選 a 選 句子／b 錄音；在家 ＝ 錄音 Q2 乙）、📖 psg 短文、lisu 聽 一個 聲音。
 * 🔒 每 一題 都 有 o（四選一／三選一）：⚔️ 左右 對戰 只 放 選擇題（Q3 乙）＝ 手寫、拼字、打字、錄音、排 句子 都 用 o。
 * 成績 g3gm_l3-b1～b6（四年級 登入 ＝ g4gm_l3-b1～b6，CFG.anyG）；伺服器 Code.gs 不用 改。 */
const fs = require('fs'), path = require('path');
const TH = [
  [1, '🧍 主詞', 'I he she it we you they'],
  [2, '🧍＝ 主詞＋be', 'I am、you are、he is、she is、it is、we are、they are'],
  [3, '✂️ 縮寫', 'I’m you’re he’s she’s it’s we’re they’re'],
  [4, '🏷 形容詞', 'tall short strong thin cute'],
  [5, '📢 句型', '先 不 縮寫 ➜ 再 縮寫'],
  [6, '🌟 統整', '第三課＋第四課＋第一冊（聽 說 讀 寫）']];
module.exports = function (ctx) {
  const { S, SEC, ART: ART0, GL: GL0, HL, STUS } = ctx;
  const GL = Object.assign({}, GL0, { what: '什麼', your: '你的', name: '名字', 'how old': '幾歲', 'years old': '歲', hi: '嗨', this: '這位', amy: 'Amy', leo: 'Leo', mia: 'Mia',
    eight: '八', nine: '九', ten: '十', happy: '快樂的', tired: '累的', angry: '生氣的', sad: '難過的' });
  /* ── 圖：主詞 圖＋「我／你／我們」對話 泡泡（圖 上 沒有 英文）── */
  const FA = require('../g3mid/_fin_art.js'), kid = FA.kid;
  const bgS = (a, b) => `<rect x="0" y="0" width="200" height="130" rx="12" fill="${a}"/><rect x="0" y="112" width="200" height="18" fill="${b}"/>`;
  const bub = (t, x) => { x = x == null ? 150 : x; const w = 18 + t.length * 22;
    return `<g class="bub"><rect x="${x - w / 2}" y="5" width="${w}" height="34" rx="15" fill="#FFFFFF" stroke="#1A237E" stroke-width="2.5"/><path d="M${x - 12},38 l-10,14 l20,-14z" fill="#FFFFFF" stroke="#1A237E" stroke-width="2.5" stroke-linejoin="round"/><rect x="${x - 13}" y="35" width="24" height="5" fill="#FFFFFF"/><text x="${x}" y="30" font-size="22" font-weight="900" text-anchor="middle" fill="#1A237E" font-family="Noto Sans TC,sans-serif">${t}</text></g>`; };
  const SC = Object.assign({}, ART0.SCENE), LB = Object.assign({}, ART0.LABEL);
  const add = (k, svg, lab) => { SC[k] = svg; LB[k] = lab; };
  add('pI', bgS('#FFF8E1', '#F3E2B3') + kid(80, { shirt: '#2E86DE', arm: 'belly', face: 'happy' }) + bub('我！', 140), '🙋 指 自己（我）');
  add('pHe', bgS('#E8F4FF', '#C9DDF2') + kid(100, { shirt: '#2E86DE' }), '👦 一個 男生');
  add('pShe', bgS('#FFEFF5', '#F6CFDD') + kid(100, { g: 1, shirt: '#E84393', hair: '#5B3A1E' }), '👧 一個 女生');
  add('pThey', bgS('#EAF7EE', '#C6E6CF') + kid(70, { shirt: '#2E86DE' }) + kid(130, { g: 1, shirt: '#E84393', hair: '#5B3A1E' }), '👦👧 別人（兩個 小朋友）');
  [['me', '我！', 'tallB', 'Tall', '高'], ['me', '我！', 'shortB', 'Short', '矮'], ['me', '我！', 'thinB', 'Thin', '瘦'], ['me', '我！', 'strongB', 'Strong', '強壯'],
   ['you', '你', 'strongB', 'Strong', '強壯'], ['you', '你', 'thinB', 'Thin', '瘦'],
   ['we', '我們！', 'theyTall', 'Tall', '高'], ['we', '我們！', 'theyShort', 'Short', '矮'], ['we', '我們！', 'theyThin', 'Thin', '瘦']].forEach(([p, t, base, A, z]) => {
    if (!SC[base]) throw new Error('沒有 圖：' + base);
    add(p + A, SC[base] + bub(t, p === 'we' ? 100 : 158), { me: '🙋 我 ', you: '👉 你 ', we: '🙋 我們 ' }[p] + z); });
  /* ── 題目 ── */
  const ALL = {};
  TH.forEach(([n]) => { ALL[n] = { L: require('../lesson/_lib.js')(GL, HL), Q: {} }; });
  let cur;
  const R = (en, o) => cur.L.R(en, o);
  const fb = (rows, z, why, fp) => ({ ft: rows, fe: rows.map(r => r.en).join(' '), fz: z, why, fp: fp || '' });
  const put = (k, q) => { (cur.Q[k] = cur.Q[k] || []).push(q); };
  const ZS = { I: '我', you: '你（你們）', he: '他', she: '她', it: '它（牠）', we: '我們', they: '他們' };
  const BR = { I: '{I}', you: '{You}', he: '{He}', she: '{She}', it: '{It}', we: '{We}', they: '{They}' };
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  /* ═══ 主題 1 🧍 主詞 ═══ */
  cur = ALL[1];
  [['I', ['你（你們）', '他', '她']], ['you', ['我', '他們', '我們']], ['he', ['她', '它（牠）', '我']], ['she', ['他', '我們', '你（你們）']], ['it', ['他', '她', '我']], ['we', ['你（你們）', '他們', '我']], ['they', ['我們', '他', '你（你們）']]]
    .forEach(([w, d]) => put('U', Object.assign({ ask: '🎧 聽 ➜ 選 中文 意思', lis: w, o: [ZS[w]].concat(d) }, fb([R(BR[w])], ZS[w], cap(w) + ' ＝ ' + ZS[w]))));
  [['pI', 'I', ['you', 'he', 'we'], '指 自己 ➜ I（我）'], ['pHe', 'he', ['she', 'it', 'they'], '一個 男生 ➜ he（他）'], ['pShe', 'she', ['he', 'I', 'we'], '一個 女生 ➜ she（她）'],
   ['itCute', 'it', ['he', 'she', 'they'], '一隻 動物 ➜ it（它／牠）'], ['pThey', 'they', ['we', 'you', 'he'], '別人（不 包括 我）很多 個 ➜ they（他們）']]
    .forEach(([p, w, d, why]) => put('P', Object.assign({ ask: '🖼 看 圖 ➜ 選 英文', pic: p, o: [w].concat(d) }, fb([R(BR[w])], ZS[w], why, p))));
  [['我們', 'we', ['they', 'you', 'he']], ['他們', 'they', ['we', 'he', 'she']], ['你', 'you', ['I', 'we', 'he']], ['她', 'she', ['he', 'it', 'I']]]
    .forEach(([z, w, d]) => put('C', Object.assign({ ask: '🀄 中文 ➜ 選 英文', q: z, o: [w].concat(d) }, fb([R(BR[w])], ZS[w], z + ' ＝ ' + w))));
  [['she', ['se', 'shi', 'sha'], 'sh ＋ e'], ['they', ['thay', 'tey', 'the'], 'th ＋ ey'], ['we', ['wi', 'wee', 'me'], 'w ＋ e'], ['he', ['hi', 'hy', 'she'], 'h ＋ e'], ['you', ['yuo', 'yoo', 'yow'], 'y ＋ ou']]
    .forEach(([w, d, why]) => put('S', Object.assign({ ask: '🔤 聽 ➜ 選 正確 的 拼字', lis: w, o: [w].concat(d) }, fb([R(BR[w])], ZS[w], why))));
  [['we', ['wi', 'me', 'wee']], ['she', ['se', 'he', 'shi']], ['they', ['thay', 'the', 'tey']], ['it', ['et', 'is', 'id']]]
    .forEach(([w, d]) => put('H', Object.assign({ ask: '✍️ 聽 ➜ 手寫 出來', vask: '🔤 聽 ➜ 選 正確 的 拼字', lis: w, q: '（' + ZS[w] + '）', hw: w, sec: 60, o: [w].concat(d) }, fb([R(BR[w])], ZS[w], w + '：' + w.split('').join(' ')))));
  /* ═══ 主題 2 🧍＋＝ 主詞＋be ═══ */
  cur = ALL[2];
  const BE = { I: 'am', you: 'are', he: 'is', she: 'is', it: 'is', we: 'are', they: 'are' };
  const sb = w => (w === 'I' ? 'I' : cap(w)) + ' ' + BE[w];
  [['I', ['你 是', '他 是', '我們 是']], ['she', ['他 是', '它（牠）是', '我 是']], ['they', ['我們 是', '你們 是', '他 是']], ['it', ['他 是', '她 是', '我們 是']], ['we', ['他們 是', '你們 是', '我 是']]]
    .forEach(([w, d]) => put('L', Object.assign({ ask: '🎧 聽 ➜ 選 中文 意思', lis: sb(w), o: [ZS[w].replace(/（.*）/, '') + ' 是'].concat(d) }, fb([R(BR[w] + ' ' + BE[w])], ZS[w] + ' 是', cap(w) + ' ➜ ' + BE[w]))));
  ['I', 'he', 'she', 'it', 'we', 'you', 'they'].forEach(w => put('N', Object.assign({ ask: '🧩 選 對 的「是」', q: (w === 'I' ? 'I' : cap(w)) + ' ______', o3: 1, o: [BE[w]].concat(['am', 'is', 'are'].filter(x => x !== BE[w])) },
    fb([R(BR[w] + ' ' + BE[w])], ZS[w] + ' 是', { am: '🟡 I 國 ➜ am', is: '🟢 He She It 國 ➜ is', are: '🩷 We You They 國 ➜ are' }[BE[w]]))));
  [['pHe', 'he', ['She is', 'He are', 'He am']], ['pShe', 'she', ['He is', 'She are', 'She am']], ['pI', 'I', ['I is', 'I are', 'You are']], ['pThey', 'they', ['They is', 'We are', 'He is']]]
    .forEach(([p, w, d]) => put('P', Object.assign({ ask: '🖼 看 圖 ➜ 選 英文', pic: p, o: [sb(w)].concat(d) }, fb([R(BR[w] + ' ' + BE[w])], ZS[w] + ' 是', cap(w) + ' ➜ ' + BE[w], p))));
  [['我們 是', 'we', ['We is', 'They are', 'We am']], ['你 是', 'you', ['You is', 'I am', 'You am']]]
    .forEach(([z, w, d]) => put('C', Object.assign({ ask: '🀄 中文 ➜ 選 英文', q: z, o: [sb(w)].concat(d) }, fb([R(BR[w] + ' ' + BE[w])], z, cap(w) + ' ➜ ' + BE[w]))));
  [['they', ['they is', 'the are', 'they am']], ['she', ['she are', 'he is', 'she am']], ['I', ['I is', 'I an', 'I me']]]
    .forEach(([w, d]) => put('S', Object.assign({ ask: '🔤 聽 ➜ 選 正確 的 寫法', lis: sb(w), o: [(w === 'I' ? 'I' : w) + ' ' + BE[w]].concat(d) }, fb([R(BR[w] + ' ' + BE[w])], ZS[w] + ' 是', cap(w) + ' ➜ ' + BE[w]))));
  [['I', ['I is', 'I an', 'I me']], ['she', ['she are', 'he is', 'she am']], ['we', ['we is', 'we am', 'me are']], ['it', ['it am', 'is it', 'it are']]]
    .forEach(([w, d]) => put('H', Object.assign({ ask: '✍️ 聽 ➜ 手寫 出來', vask: '🔤 聽 ➜ 選 正確 的 寫法', lis: sb(w), q: '（' + ZS[w] + ' 是）', hw: (w === 'I' ? 'I' : w) + ' ' + BE[w], sec: 70, o: [(w === 'I' ? 'I' : w) + ' ' + BE[w]].concat(d) },
      fb([R(BR[w] + ' ' + BE[w])], ZS[w] + ' 是', w === 'I' ? 'I 永遠 大寫；I ➜ am' : cap(w) + ' ➜ ' + BE[w]))));
  /* ═══ 主題 3 ✂️ 縮寫 ═══ */
  cur = ALL[3];
  const CT = { I: 'I’m', you: 'you’re', he: 'he’s', she: 'she’s', it: 'it’s', we: 'we’re', they: 'they’re' };
  const ctR = w => BR[w] + CT[w].slice(w.length);
  const ctWhy = w => (w === 'I' ? 'I' : w) + ' ' + BE[w] + ' ➜ ' + BE[w].charAt(0) + ' 不見了 ➜ ’';
  [['I', ['I’re', 'I’s', 'You’re']], ['he', ['he’re', 'she’s', 'his']], ['we', ['we’s', 'they’re', 'were']], ['they', ['they’s', 'we’re', 'their']], ['it', ['it’re', 'its', 'he’s']]]
    .forEach(([w, d]) => put('L', Object.assign({ ask: '🎧 聽 ➜ 選 縮寫', lis: CT[w], o: [CT[w]].concat(d) }, fb([R(ctR(w))], ZS[w] + ' 是', ctWhy(w)))));
  [['I', ['I’s', 'Im', 'I’re']], ['you', ['your', 'you’s', 'you’m']], ['he', ['his', 'he’re', 'hes']], ['she', ['she’re', 'shes', 'he’s']], ['it', ['its', 'it’re', 'it’m']], ['we', ['were', 'we’s', 'we’m']], ['they', ['their', 'they’s', 'there']]]
    .forEach(([w, d]) => put('E', Object.assign({ ask: '🧩 完整 ➜ 選 縮寫', q: (w === 'I' ? 'I' : w) + ' ' + BE[w] + ' ＝ ______', o: [CT[w]].concat(d) }, fb([R(BR[w] + ' ' + BE[w]), R(ctR(w))], ZS[w] + ' 是', ctWhy(w)))));
  [['she', ['she are', 'he is', 'she am']], ['we', ['we is', 'were', 'they are']], ['I', ['I is', 'I my', 'I are']]]
    .forEach(([w, d]) => put('F', Object.assign({ ask: '🧩 縮寫 ➜ 選 完整', q: CT[w] + ' ＝ ______', o: [(w === 'I' ? 'I' : w) + ' ' + BE[w]].concat(d) }, fb([R(ctR(w)), R(BR[w] + ' ' + BE[w])], ZS[w] + ' 是', ctWhy(w)))));
  [['pHe', 'he', ['She’s', 'His', 'He’re']], ['pThey', 'they', ['We’re', 'Their', 'They’s']]]
    .forEach(([p, w, d]) => put('P', Object.assign({ ask: '🖼 看 圖 ➜ 選 縮寫', pic: p, o: [cap(CT[w])].concat(d) }, fb([R(ctR(w))], ZS[w] + ' 是', ctWhy(w), p))));
  [['我 是', 'I', ['I’s', 'Im', 'You’re']], ['它（牠）是', 'it', ['Its', 'It’re', 'He’s']]]
    .forEach(([z, w, d]) => put('C', Object.assign({ ask: '🀄 中文 ➜ 選 縮寫', q: z, o: [cap(CT[w])].concat(d) }, fb([R(ctR(w))], ZS[w] + ' 是', ctWhy(w)))));
  [['you', ['yo’ure', 'your’e', 'youre’']], ['it', ['i’ts', 'its’', '’its']]]
    .forEach(([w, d]) => put('A', Object.assign({ ask: '🔤 ’ 放 在 哪裡？選 對 的', q: (w === 'I' ? 'I' : w) + ' ' + BE[w] + ' ＝ ?', o: [CT[w]].concat(d) }, fb([R(BR[w] + ' ' + BE[w]), R(ctR(w))], ZS[w] + ' 是', '’ 放 在 不見 的 ' + BE[w].charAt(0) + ' 那裡'))));
  [['I', ['I’s', 'Im', 'I’re']], ['she', ['shes', 'she’re', 'he’s']], ['we', ['were', 'we’s', 'w’ere']], ['they', ['their', 'they’s', 'there']]]
    .forEach(([w, d]) => put('H', Object.assign({ ask: '✍️ 聽 ➜ 手寫 出來（’ 也 要）', vask: '🔤 聽 ➜ 選 正確 的 縮寫', lis: CT[w], q: '（' + ZS[w] + ' 是）', hw: CT[w], sec: 70, o: [CT[w]].concat(d) }, fb([R(ctR(w))], ZS[w] + ' 是', ctWhy(w)))));
  /* ═══ 主題 4 🏷 形容詞 ═══ */
  cur = ALL[4];
  const ZA = { tall: '高的', short: '矮的', strong: '強壯的', thin: '瘦的', cute: '可愛的' }, AD = ['tall', 'short', 'strong', 'thin'];
  const APIC = { tall: 'tallB', short: 'shortG', strong: 'strongB', thin: 'thinG', cute: 'itCute' };
  [['tall', ['shortB', 'strongB', 'thinB'], 'tallB'], ['short', ['tallG', 'strongG', 'thinG'], 'shortG'], ['strong', ['tallB', 'thinB', 'shortB'], 'strongB'], ['thin', ['tallG', 'shortG', 'strongG'], 'thinG'], ['cute', ['tallB', 'shortG', 'strongB'], 'itCute']]
    .forEach(([a, d, p]) => put('B', Object.assign({ ask: '🎧 聽 ➜ 選 對 的 圖', vask: '🎧 聽 ➜ 選 對 的 圖', lis: a, pics: 1, o: [p].concat(d) }, fb([R(a)], ZA[a], a + ' ＝ ' + ZA[a], p))));
  ['tall', 'short', 'strong', 'thin', 'cute'].forEach(a => put('P', Object.assign({ ask: '🖼 看 圖 ➜ 選 英文', pic: APIC[a], o: [a].concat(a === 'cute' ? ['tall', 'short', 'strong'] : AD.filter(x => x !== a)) }, fb([R(a)], ZA[a], a + ' ＝ ' + ZA[a], APIC[a]))));
  AD.forEach(a => put('C', Object.assign({ ask: '🀄 中文 ➜ 選 英文', q: ZA[a], o: [a].concat(AD.filter(x => x !== a)) }, fb([R(a)], ZA[a], ZA[a] + ' ＝ ' + a))));
  [['tall', [['t', 'th'], ['a', 'u'], ['ll', 'l']], ['tal', 'tull', 'thall']], ['short', [['sh', 's'], ['or', 'ar'], ['t', 'd']], ['sort', 'shart', 'shord']], ['thin', [['th', 't'], ['i', 'e'], ['n', 'm']], ['tin', 'then', 'thim']],
   ['cute', [['c', 'k'], ['u', 'oo'], ['te', 't']], ['kute', 'coote', 'cut']], ['strong', [['str', 'st'], ['o', 'a'], ['ng', 'n']], ['stong', 'strang', 'stron']], ['tall', [['t', 'd'], ['a', 'o'], ['ll', 'l']], ['dall', 'toll', 'tal']]]
    .forEach(([a, spc, d]) => put('A', Object.assign({ ask: '🔤 聽 ➜ 一格 一格 選 字母 拼 出來', vask: '🔤 聽 ➜ 選 正確 的 拼字', lis: a, q: '（' + ZA[a] + '）', spc, sec: 40, o: [a].concat(d) }, fb([R(a)], ZA[a], spc.map(c => c[0]).join(' ＋ ') + ' ＝ ' + a))));
  [['tall', ['tal', 'tell', 'toll']], ['short', ['sort', 'shirt', 'shot']], ['thin', ['tin', 'then', 'thing']], ['strong', ['stong', 'string', 'strang']], ['cute', ['cut', 'kute', 'cuet']]].forEach(([a, d]) => {
    d = d.filter(x => x !== a); while (d.length < 3) d.push(a + 'e');
    put('H', Object.assign({ ask: '✍️ 聽 ➜ 手寫 出來', vask: '🔤 聽 ➜ 選 正確 的 拼字', lis: a, q: '（' + ZA[a] + '）', hw: a, sec: 70, o: [a].concat(d) }, fb([R(a)], ZA[a], a + '：' + a.split('').join(' ')))); });
  /* ═══ 主題 5 📢 句型（先 不 縮寫 ➜ 再 縮寫）═══ */
  cur = ALL[5];
  const ZJ = { tall: '高', short: '矮', strong: '強壯', thin: '瘦', cute: '可愛' };
  const full = (w, a) => (w === 'I' ? 'I' : cap(w)) + ' ' + BE[w] + ' ' + a + '.', fullR = (w, a) => BR[w] + ' ' + BE[w] + ' ' + a + '.';
  const shrt = (w, a) => cap(CT[w]) + ' ' + a + '.', shrtR = (w, a) => ctR(w) + ' ' + a + '.';
  const zz = (w, a) => ZS[w].replace(/（.*）/, '') + ' 很 ' + ZJ[a] + '。';
  [['tallB', 'he', 'tall', ['She is tall.', 'He are tall.', 'He is short.']], ['shortG', 'she', 'short', ['He is short.', 'She are short.', 'She is tall.']], ['strongB', 'he', 'strong', ['She is strong.', 'He am strong.', 'He is thin.']],
   ['thinG', 'she', 'thin', ['He is thin.', 'She are thin.', 'She is strong.']], ['itCute', 'it', 'cute', ['He is cute.', 'It are cute.', 'It is tall.']], ['meTall', 'I', 'tall', ['You are tall.', 'I is tall.', 'I am short.']]]
    .forEach(([p, w, a, d]) => put('P', Object.assign({ ask: '🖼 看 圖 ➜ 選 句子', pic: p, o: [full(w, a)].concat(d) }, fb([R(fullR(w, a))], zz(w, a), cap(w) + ' ➜ ' + BE[w] + '；' + a + ' ＝ ' + ZA[a], p))));
  [['you', 'strong', 'youStrong', ['youThin', 'strongG', 'theyStrong']], ['they', 'thin', 'theyThin', ['theyStrong', 'thinG', 'weThin']], ['we', 'tall', 'weTall', ['theyTall', 'weShort', 'tallG']],
   ['he', 'short', 'shortB', ['shortG', 'tallB', 'theyShort']], ['it', 'cute', 'itCute', ['shortB', 'tallG', 'theyStrong']], ['she', 'tall', 'tallG', ['tallB', 'shortG', 'theyTall']]]
    .forEach(([w, a, p, d]) => put('S', Object.assign({ ask: '📖 看 句子 ➜ 選 對 的 圖', q: full(w, a), pics: 1, o: [p].concat(d) }, fb([R(fullR(w, a))], zz(w, a), cap(w) + ' ＝ ' + ZS[w] + '；' + a + ' ＝ ' + ZA[a], p))));
  [['I', 'short', ['你 很 矮。', '我 很 高。', '他 很 矮。']], ['you', 'tall', ['我 很 高。', '你 很 矮。', '他們 很 高。']], ['they', 'strong', ['我們 很 強壯。', '他們 很 瘦。', '他 很 強壯。']], ['she', 'thin', ['他 很 瘦。', '她 很 強壯。', '我們 很 瘦。']]]
    .forEach(([w, a, d]) => put('L', Object.assign({ ask: '🎧 聽 ➜ 選 中文 意思', lis: full(w, a), o: [zz(w, a)].concat(d) }, fb([R(fullR(w, a))], zz(w, a), cap(w) + ' ＝ ' + ZS[w] + '；' + a + ' ＝ ' + ZA[a]))));
  [['thinB', 'he', 'thin', ['His thin.', 'He’s tall.', 'She’s thin.']], ['tallG', 'she', 'tall', ['She’re tall.', 'He’s tall.', 'She’s short.']], ['theyStrong', 'they', 'strong', ['Their strong.', 'We’re strong.', 'They’re thin.']],
   ['meShort', 'I', 'short', ['I’s short.', 'You’re short.', 'I’m tall.']], ['itCute', 'it', 'cute', ['Its cute.', 'He’s cute.', 'It’s tall.']]]
    .forEach(([p, w, a, d]) => put('K', Object.assign({ ask: '🖼 看 圖 ➜ 選 縮寫 句子', pic: p, o: [shrt(w, a)].concat(d) }, fb([R(shrtR(w, a)), R(fullR(w, a))], zz(w, a), ctWhy(w), p))));
  [['you', 'strong', ['Your', 'tall.']], ['they', 'tall', ['Their', 'short.']]]
    .forEach(([w, a, ex]) => put('D', Object.assign({ ask: '🧩 照 中文 排 出 英文 句子', vask: '🧩 照 中文 選 英文 句子', q: zz(w, a), ord: [cap(CT[w]), a + '.'], extra: ex, sec: 40,
      o: [shrt(w, a), ex[0] + ' ' + a + '.', cap(CT[w]) + ' ' + ex[1], ex[0] + ' ' + ex[1]] }, fb([R(shrtR(w, a))], zz(w, a), ctWhy(w) + '（' + ex[0] + ' ＝ ' + (ex[0] === 'Your' ? '你的' : '他們的') + '）'))));
  [['meTall', 'I', 'tall', ['I am tall', 'i’m tall.', 'Im tall.']], ['strongG', 'she', 'strong', ['she’s strong.', 'She’s strong', 'Shes strong.']]]
    .forEach(([p, w, a, d]) => put('T', Object.assign({ ask: '⌨️ 聽 ➜ 打 出 整句', vask: '✍️ 聽 ➜ 選 寫 對 的 句子（大寫、’、句點）', pic: p, lis: shrt(w, a), typ: shrt(w, a), strict: 1, sec: 75, o: [shrt(w, a)].concat(d) },
      fb([R(shrtR(w, a))], zz(w, a), '第一個 字母 大寫、’ 不 能 忘、最後 句點', p))));
  /* 2026-12-15 第一百一十九次 E（計畫 vs/2026-12-14_第一百一十八次_計畫.md 第四節 Q2 甲＋丙、第六節）：✍️ 書寫 句子（看不到 答案）
   ② F 聽 整句 ➜ 句子 空 一個 字 ➜ 寫 那 個 字（4）③ G 聽 整句 ➜ 寫 整句（3）④ U 看 中文＋圖 ➜ 寫 英文 整句、不 唸（2）；只 在 一人 作答（⚔️ 用 o 選擇題，Q3 乙）。
   整句 ＝ q.hws：大寫 開頭、句點 各 多 算 1 格（CAPD）。一回 照 QO 抽 25 題，書寫 句子 9 題 固定 在 最後。 */
  [['she', 'tall', 'is', ['am', 'are', 'his']], ['I', 'short', 'am', ['is', 'are', 'an']], ['they', 'strong', 'are', ['is', 'am', 'art']]]
    .forEach(([w, a, b, d]) => put('F', Object.assign({ ask: '✍️ 聽 ➜ 寫 出 空格 的 字', vask: '🎧 聽 ➜ 選 空格 的 字', lis: full(w, a), q: full(w, a).replace(' ' + b + ' ', ' ______ '), hw: b, sec: 60, o: [b].concat(d) },
      fb([R(fullR(w, a))], zz(w, a), cap(w) + ' ➜ ' + b, null))));
  put('F', Object.assign({ ask: '✍️ 聽 ➜ 寫 出 空格 的 字', vask: '🎧 聽 ➜ 選 空格 的 字', lis: shrt('he', 'thin'), q: '______ thin.', hw: 'He’s', sec: 60, o: ['He’s', 'His', 'She’s', 'Hes'] },
    fb([R(shrtR('he', 'thin'))], zz('he', 'thin'), 'He’s ＝ He is（第一個 字母 大寫、’ 不 能 忘）')));
  [[full('I', 'tall'), fullR('I', 'tall'), zz('I', 'tall'), ['I am tall', 'I is tall.', 'I am tell.']], [full('we', 'tall'), fullR('we', 'tall'), zz('we', 'tall'), ['we are tall.', 'We are tall', 'We is tall.']],
   [shrt('she', 'tall'), shrtR('she', 'tall'), zz('she', 'tall'), ['she’s tall.', 'She’s tall', 'Shes tall.']]]
    .forEach(([en, r, z, d]) => put('G', Object.assign({ ask: '✍️ 聽 ➜ 寫 出 整句', vask: '🎧 聽 ➜ 選 寫 對 的 句子（大寫、句點）', lis: en, hws: en, sec: 100, o: [en].concat(d) },
      fb([R(r)], z, '第一個 字母 大寫、字 和 字 之間 空 一格、最後 句點'))));
  [['strongB', full('he', 'strong'), fullR('he', 'strong'), zz('he', 'strong'), ['he is strong.', 'He is strong', 'He are strong.']],
   ['itCute', shrt('it', 'cute'), shrtR('it', 'cute'), zz('it', 'cute'), ['it’s cute.', 'Its cute.', 'It’s cute']]]
    .forEach(([p, en, r, z, d]) => put('U', Object.assign({ ask: '✍️ 看 中文＋圖 ➜ 寫 出 英文 整句', vask: '👀 看 中文＋圖 ➜ 選 英文 句子', pic: p, q: z, hws: en, sec: 110, o: [en].concat(d) },
      fb([R(r)], z, '第一個 字母 大寫、最後 句點', p))));
  const QO = { 5: { P: 3, S: 3, L: 3, K: 3, D: 2, T: 2, F: 4, G: 3, U: 2 } };
  /* ═══ 主題 6 🌟 統整（第三課 9＋第四課 9＋第一冊 5＋閱讀 2）═══ */
  cur = ALL[6];
  [['she', 'strong', ['strongG', 'strongB', 'thinG', 'theyStrong']], ['they', 'short', ['theyShort', 'shortB', 'theyTall', 'shortG']], ['I', 'thin', ['meThin', 'thinG', 'meTall', 'strongB']]]
    .forEach(([w, a, o]) => put('B', Object.assign({ ask: '🎧 第三課｜聽 ➜ 選 對 的 圖', lis: shrt(w, a), pics: 1, o }, fb([R(shrtR(w, a))], zz(w, a), cap(w) + ' ＝ ' + ZS[w] + '；' + a + ' ＝ ' + ZA[a], o[0]))));
  [['he', 'tall', ['她 很 高。', '他 很 矮。', '他們 很 高。']], ['we', 'thin', ['他們 很 瘦。', '我們 很 高。', '你 很 瘦。']]]
    .forEach(([w, a, d]) => put('R', Object.assign({ ask: '📖 第三課｜讀 ➜ 選 中文', q: shrt(w, a), o: [zz(w, a)].concat(d) }, fb([R(shrtR(w, a))], zz(w, a), cap(CT[w]) + ' ＝ ' + ZS[w] + ' 是'))));
  put('W', Object.assign({ ask: '✍️ 第三課｜選 字 填 空', q: 'She ______ short.', o3: 1, o: ['is', 'am', 'are'] }, fb([R('{She} is short.')], '她 很 矮。', 'She ➜ is')));
  put('W', Object.assign({ ask: '✍️ 第三課｜看 圖 ➜ 選 字 填 空', pic: 'tallB', q: '______ tall.', o3: 1, o: ['He’s', 'She’s', 'His'] }, fb([R('{He}’s tall.')], '他 很 高。', '男生 ➜ He’s ＝ He is', 'tallB')));
  [['thinG', 'She’s thin.', '{She}’s thin.', '她 很 瘦。', ['He’s thin.', 'She’s tall.']], ['meTall', 'I’m tall.', '{I}’m tall.', '我 很 高。', ['You’re tall.', 'I’m short.']]]
    .forEach(([p, en, r, z, d]) => put('V', Object.assign({ ask: '🎤 第三課｜看 圖 ➜ 說 出 來', vask: '🎤 看 圖 ➜ 選 該 說 的 句子', pic: p, spk: en, sec: 40, o3: 1, o: [en].concat(d) }, fb([R(r)], z, '看 圖 說：' + en, p))));
  [['I’m tired.', '{I}’m tired.', '我 很 累。', ['tiredG', 'happyG', 'angryG', 'sadG']], ['She’s happy.', '{She}’s happy.', '她 很 快樂。', ['happyG', 'happyB', 'sadG', 'angryG']], ['He’s angry.', '{He}’s angry.', '他 很 生氣。', ['angryB', 'angryG', 'happyB', 'tiredB']]]
    .forEach(([en, r, z, o]) => put('X', Object.assign({ ask: '🎧 第四課｜聽 ➜ 選 對 的 圖', lis: en, pics: 1, o }, fb([R(r)], z, en.replace(/.* /, '').replace('.', '') + ' ＝ ' + z.replace(/^.* 很 /, '').replace('。', ''), o[0]))));
  put('A', Object.assign({ ask: '💬 第四課｜看 圖 ➜ 怎麼 回答？', pic: 'happyB', q: 'Are you sad?', o: ['No, I’m not. I’m happy.', 'Yes, I am.', 'No, I’m not. I’m sad.', 'Yes, I’m sad.'] },
    fb([R('Are {you} sad?', { q: '嗎' }), R('No, {I}’m not. {I}’m happy.', { v: 'm' })], '你 難過 嗎？ 不，我 不 難過。我 很 快樂。', '圖 是 😀 快樂 ➜ No', 'happyB')));
  put('A', Object.assign({ ask: '💬 第四課｜看 圖 ➜ 怎麼 回答？', pic: 'tiredB', q: 'Are you tired?', o: ['Yes, I am.', 'No, I’m not.', 'Yes, you are.', 'No, I’m happy.'] },
    fb([R('Are {you} tired?', { q: '嗎' }), R('Yes, {I} am.', { v: 'm' })], '你 累 嗎？ 是的，我 是。', '圖 是 😴 累 ➜ Yes, I am.', 'tiredB')));
  put('Z', Object.assign({ ask: '📖 第四課｜讀 ➜ 選 中文', q: 'Are you angry?', o: ['你 生氣 嗎？', '你 難過 嗎？', '他 生氣 嗎？', '我 很 生氣。'] }, fb([R('Are {you} angry?', { q: '嗎' })], '你 生氣 嗎？', 'Are you ___? ＝ 你 ___ 嗎？')));
  put('Z', Object.assign({ ask: '📖 第四課｜讀 ➜ 選 中文', q: 'I’m not sad.', o: ['我 不 難過。', '我 很 難過。', '我 不 累。', '你 不 難過。'] }, fb([R('{I}’m not sad.')], '我 不 難過。', 'not ＝ 不')));
  put('Y', Object.assign({ ask: '🎤 第四課｜看 圖 ➜ 說 出 來', vask: '🎤 看 圖 ➜ 選 該 說 的 句子', pic: 'tiredG', spk: 'I’m tired.', sec: 40, o3: 1, o: ['I’m tired.', 'I’m happy.', 'You’re tired.'] }, fb([R('{I}’m tired.')], '我 很 累。', '😴 ➜ tired', 'tiredG')));
  put('Y', Object.assign({ ask: '🎤 第四課｜聽 問題、看 圖 ➜ 說 出 回答', vask: '🎤 聽 問題、看 圖 ➜ 選 該 說 的 回答', pic: 'happyB', lis: 'Are you happy?', spk: 'Yes, I am.', sec: 40, o3: 1, o: ['Yes, I am.', 'No, I’m not.', 'Yes, you are.'] },
    fb([R('Are {you} happy?', { q: '嗎' }), R('Yes, {I} am.', { v: 'm' })], '你 快樂 嗎？ 是的，我 是。', '😀 ➜ Yes, I am.', 'happyB')));
  put('M', Object.assign({ ask: '💬 第一冊｜怎麼 回答？', q: 'What’s your name?', o: ['I’m Amy.', 'I’m nine.', 'I’m fine.', 'I’m tall.'] }, fb([R('What’s your name?'), R('{I}’m Amy.', { v: 'm' })], '你的 名字 是 什麼？ 我 是 Amy。', '問 名字 ➜ 答 名字')));
  put('M', Object.assign({ ask: '💬 第一冊｜怎麼 回答？', q: 'How old are you?', o: ['I’m nine.', 'I’m Amy.', 'I’m tall.', 'I’m fine.'] }, fb([R('How old are {you}?'), R('{I}’m nine.', { v: 'm' })], '你 幾歲？ 我 九 歲。', '問 幾歲 ➜ 答 數字')));
  put('N', Object.assign({ ask: '🎧 第一冊｜聽 ➜ 選 數字', lis: 'I’m eight years old.', o: ['8', '9', '10', '11'] }, fb([R('{I}’m eight years old.')], '我 八 歲。', 'eight ＝ 8')));
  put('N', Object.assign({ ask: '🎧 第一冊｜聽 ➜ 選 數字', lis: 'I’m ten.', o: ['10', '8', '9', '11'] }, fb([R('{I}’m ten.')], '我 十 歲。', 'ten ＝ 10')));
  put('O', Object.assign({ ask: '🔤 第一冊｜聽 這 個 聲音 ➜ 哪 一個 字 開頭 是 這 個 聲音？', lisu: '../../phonics/au/s_t.mp3', vau: 'phonics/au/s_t.mp3', o: ['tall', 'thin', 'short', 'strong'] }, fb([R('tall')], '高的', 't ＝ ㄊ：tall 開頭 ＝ t（thin 開頭 是 th）')));
  const PSG = 'Hi, I’m Leo. I’m nine. I’m tall. This is Mia. She’s short. She’s happy.';
  put('Q', Object.assign({ ask: '📖 閱讀｜讀 短文 ➜ 回答', psg: PSG, q: 'Who is tall?', sec: 45, o: ['Leo', 'Mia', 'Amy', 'Ken'] }, fb([R('Leo is tall.')], 'Leo 很 高。', 'I’m Leo. … I’m tall. ➜ Leo')));
  put('Q', Object.assign({ ask: '📖 閱讀｜讀 短文 ➜ 回答', psg: PSG, q: 'Is Mia happy?', sec: 45, o: ['Yes, she is.', 'No, she isn’t.', 'Yes, he is.', 'Yes, I am.'] }, fb([R('Yes, {she} is.')], '是的，她 是。', 'This is Mia. … She’s happy. ➜ Yes, she is.')));
  /* ── 檢查（違反 ＝ build 失敗）── */
  const err = [];
  TH.forEach(([n]) => { const Q = ALL[n].Q, c = Object.keys(Q).reduce((a, k) => a + Q[k].length, 0); const qo = QO[n], qs = qo ? Object.keys(Q).reduce((a, k) => a + (qo[k] || 0), 0) : c; if (qs !== 25) err.push('主題 ' + n + ' 一回 不是 25 題：' + qs);
    if (qo) Object.keys(Q).forEach(k => { if (!qo[k] || qo[k] > Q[k].length) err.push('主題 ' + n + ' 題型 ' + k + ' 配額 不對'); });
    Object.keys(Q).forEach(k => Q[k].forEach(q => { q.ty = k; if (!q.o || q.o.length < 3 || q.o.length > 4) err.push(n + k + ' 選項 數：' + JSON.stringify(q.o)); if (new Set(q.o).size !== q.o.length) err.push(n + k + ' 選項 重複：' + JSON.stringify(q.o));
      if (q.pics && q.o.some(o => !SC[o])) err.push(n + k + ' 沒有 圖：' + q.o.join(',')); if (q.pic && !SC[q.pic]) err.push(n + k + ' 沒有 圖：' + q.pic);
      if (q.hws && q.o[0] !== q.hws) err.push(n + k + ' 整句 手寫 答案 跟 選項 不一樣'); if (q.hw && q.o[0] !== q.hw) err.push(n + k + ' 手寫 答案 跟 選項 不一樣：' + q.hw);
      if (q.spc && q.spc.map(c => c[0]).join('') !== q.o[0]) err.push(n + k + ' 拼字 塊 不 等於 答案：' + q.o[0]);
      if (q.typ && q.o[0] !== q.typ) err.push(n + k + ' 打字 答案 跟 選項 不一樣');
      if (q.spk && q.o[0] !== q.spk) err.push(n + k + ' 錄音 句子 跟 選項 不一樣');
      if (q.ord && q.ord.join(' ') !== q.o[0]) err.push(n + k + ' 排 句子 跟 選項 不一樣'); })); });
  if (err.length) { console.error(err.join('\n')); process.exit(1); }
  /* ── 輸出 6 頁 ── */
  const SAY0 = [...ctx.L.SAY], W0 = [...ctx.L.WORDS], CSS = ART0.CSS + '.scv .bub{filter:drop-shadow(0 2px 2px rgba(0,0,0,.25))}';
  const HWJS = require('../g3mid/_hw.js').js, REC = fs.readFileSync(path.join(__dirname, '..', 'review2', '_rec.js'), 'utf8');
  const SRC = ['g3l3', 'g3l34'].map(d => path.join(__dirname, '..', d, 'audio'));
  const out = [];
  TH.forEach(([n, nm, sub]) => { const dir = path.join(__dirname, 'b' + n), AD2 = path.join(dir, 'audio'); fs.mkdirSync(AD2, { recursive: true });
    /* 先 把 已經 做好 的 語音 檔 抄 過來（檔名 ＝ 文字 的 雜湊，一樣 的 句子 不 重做）；沒 用 到 的 audio_pack 會 刪掉 */
    SRC.forEach(s => fs.readdirSync(s).filter(f => /\.mp3$/.test(f)).forEach(f => { const t = path.join(AD2, f); if (!fs.existsSync(t)) fs.copyFileSync(path.join(s, f), t); }));
    const L = ALL[n].L; W0.forEach(w => { try { L.row(w); } catch (e) { } });
    const Q = ALL[n].Q, QUOTA = {}; Object.keys(Q).forEach(k => { QUOTA[k] = QO[n] ? QO[n][k] : Q[k].length; });
    const r = L.out({ dir, title: '三年級 第三課〔基本〕' + n + ' ' + nm, css: CSS, art: SC, artLabel: LB, tdir: path.join(__dirname, '..', 'g3l34', 'audio', 't'), extraSay: SAY0,
      cfg: { id: 'g3l3b' + n, set: 'g3gm_l3-b' + n, anyG: 1, lset: 'l3b', lpk: n, inOrder: 1, kn: '📗 第三課〔基本〕' + n + ' ' + nm, home: '../b/index.html', top: '../../index.html', t1: '📗 第三課〔基本〕主題 ' + n, t2: nm, t3: sub, stuMin: 2,
        gameName: '25 題：先 選擇題（聽、看 圖、中文 ↔ 英文、拼字）➜ 最後 才 寫・第 2 次 以後 10 題（錯 的 先 出 類似 題）',
        note: '老師 依 課本 第三課 設計 的 基本 練習（三、四年級 都 可以 玩）。', trail: ['🧍', '🎧', '👀', '🀄', '🔤', '✍️', '⭐'] },
      scenes: S, stu: STUS[n], secs: SEC, qb: Q, quota: QUOTA });
    /* 手寫 判斷（g3mid/_hw.js）＋錄音 計分（review2/_rec.js）*/
    const f = path.join(dir, 'index.html'); let h = fs.readFileSync(f, 'utf8');
    h = h.replace('</body>', () => '<script>' + HWJS + '\nwindow.HW=HW;</script>\n' + (/"spk":/.test(h) ? '<script>' + REC + '</script>\n' : '') + '</body>');
    fs.writeFileSync(f, h); out.push(n + '：' + Object.keys(Q).map(k => k + Q[k].length).join(' ') + '（語音 ' + r.say + '）'); });
  /* 入口 頁 g3l3/b/index.html */
  fs.mkdirSync(path.join(__dirname, 'b'), { recursive: true });
  /* ⚔️ 左右 對戰（vs/_more.js g3l3b）要 用 的 圖 */
  fs.mkdirSync(path.join(__dirname, 'b'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'b', '_art.json'), JSON.stringify({ SCENE: SC, LABEL: LB }));
  fs.writeFileSync(path.join(__dirname, 'b', 'index.html'), `<!DOCTYPE html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>📗 三年級 第三課〔基本〕6 個 主題</title><link href="https://fonts.googleapis.com/css2?family=Andika:wght@400;700&family=Noto+Sans+TC:wght@500;700;900&display=swap" rel="stylesheet">
<style>body{margin:0;background:#0E1630;color:#fff;font-family:'Noto Sans TC',sans-serif;text-align:center;padding:16px}h1{font-size:clamp(30px,4.6vh,48px);margin:10px 0 4px}.sub{font-size:22px;color:#BFD0EA;margin-bottom:14px}
.g{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px;max-width:1100px;margin:0 auto}.g a{display:flex;flex-direction:column;gap:6px;text-decoration:none;color:#fff;background:#1D2A5C;border:4px solid #FFD24A;border-radius:24px;padding:18px;min-height:120px;justify-content:center}
.g a b{font-size:clamp(28px,4vh,38px)}.g a span{font-family:Andika,serif;font-size:22px;color:#FFE9A6}.g a i{font-style:normal;font-size:18px;color:#BFD0EA}.n{display:inline-block;background:#FFD24A;color:#1A237E;border-radius:50%;width:44px;height:44px;line-height:44px;font-weight:900;margin-right:8px}
.hm{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin:16px}.hm a{font-size:24px;font-weight:900;color:#1A237E;background:#FFD24A;border-radius:18px;padding:12px 22px;text-decoration:none;min-height:44px}</style></head><body>
<h1>📗 三年級 第三課〔基本〕</h1><div class="sub">6 個 主題，照 順序 一個 一個 打好 基礎（三、四年級 都 可以 玩）</div>
<div class="g">${TH.map(([n, nm, sub]) => `<a href="../b${n}/index.html?home=1"><b><span class="n">${n}</span>${nm}</b><span>${sub}</span><i>25 題：先 選擇題 ➜ 最後 才 寫</i></a>`).join('')}</div>
<div class="hm"><a id="h3" href="../../g3-review/index.html">🏠 三年級 在家複習</a><a id="h4" href="../../g4-review/index.html">🏠 四年級 在家複習</a><a href="../index.html">📗 第三課 首頁</a><a href="../../index.html">🏠 總首頁</a></div>
<script>/* ?g=3／4（在家複習 進來）＝ 只 留 自己 年級 的〔🏠〕，記 在 這 台 */var g=(/[?&]g=([34])/.exec(location.search)||[])[1];try{if(g)localStorage.setItem("l3b_g",g);else g=localStorage.getItem("l3b_g")}catch(e){}if(g)document.getElementById("h"+(g==="3"?4:3)).remove();</script>
</body></html>`);
  console.log('g3l3 基本 6 主題 ok：' + out.join('、'));
  return { ALL, SC, LB };
};
module.exports.TH = TH;
