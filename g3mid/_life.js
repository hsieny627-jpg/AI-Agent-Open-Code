/* g3mid/_life.js — 🔓 句子 解碼：答對 以後 的「🌟 生活 裡 什麼 時候 說？」一頁＋答錯 綠底頁 的 情境 小 圖（三年級 g3mid、四年級 midterm 共用）
 *
 * 2026-12-02 第六十八次（老師：學生 看不懂 這一頁 的 意思、圖案、圖示、動畫；只 演 1～2 秒 就 換頁，還沒 看清楚、還沒 懂；
 *   但是 嚴禁 停留 太久、拖慢 答題 節奏 ➜ 在 最短 的 時間 內 秒懂 這句 英文 在 日常 生活 怎麼 用、怎麼 活用。選擇題：甲 ＝ 答錯 也 在 綠底頁 放 情境 圖）
 *
 * 舊 版 的 問題（量 過）：照 句子 猜 情境 只有 9 種，猜不到 的 一律「📛 開學 第一天＋名牌」➜ 期末 的 I’m tall.、Do you have a turtle?、Happy Halloween! 全部 配 到 名牌（圖 跟 句子 無關）；
 *   舞台 上 東西 亂 跳（🚪⏰🎁💖…）跟 句子 沒 關係；唸完 只 停 1.6 秒 就 自己 走。
 * 新 版：
 *   ① build 的 時候 每一句 一句 一句 配 情境（`sit()` 規則 表），**配不到 ＝ build 失敗**（不再 有「猜不到 就 名牌」）。
 *   ② 一張 圖 ＝ 那一件 事（三年級 用 網站 已經 有 的 一格 漫畫 `_scenes.js`、`_fin_art.js`；四年級 用 題目 裡 一樣 的 emoji 組 成 一格：房子 五個 房間、家人 照片、寵物、萬聖節…），
 *      沒有 亂 跳 的 東西；答句 的 那一刻（B 開口）圖 上 才 出現 答案（人 走進 房間、✅／❌、名字）＝ 聲音 和 畫面 同時（時間 接近 原則）。
 *   ③ 最上面 一行 大字「什麼 時候 說」（具體 的 生活 情境，不是 抽象 圖示）；對話框 ＝ A 問（左）B 答（右），英文 正下方 就是 那一句 的 中文（空間 接近 原則）。
 *   ④ 唸完 ➜ 出現「🔁 換 一個 字 也 能 說」（活用）＋〔▶ 下一題〕按鈕 上 一條 4 秒 倒數 光條（看得到 還 有 多久）；懂了 可以 馬上 按；〔🔊 再聽〕＝ 倒數 停住、再 唸 一次（學生 自己 控制 速度：分段 原則）。
 *   ⑤ 答錯 綠底頁：在「整句」下面 放 同一張 圖＋一句「什麼 時候 說」（不 多 一頁、不 多 花 時間）。錯題 總複習 不 變。
 * 研究：Mayer 多媒體 學習 原則（一致性、提示、時間 接近、空間 接近、分段）；後設 分析 出處 寫 在 g3mid/CLAUDE.md「第六十八次」。
 * 量測 `node g3mid/_verify_life.js`；舊 量測 用 window.__NOLIFE 跳過 這一頁。 */
const SCN = require('./_scenes.js'), ART = require('./_fin_art.js');
const SVK = new Set(SCN.KEYS.concat(Object.keys(ART.SCENE)));

/* ══ 字 和 中文 ══ */
const ADJZ = { tall: '高', short: '矮', strong: '強壯', thin: '瘦', tired: '疲累', happy: '快樂', angry: '生氣', sad: '難過' };
const BODY = ['tall', 'short', 'strong', 'thin'], FEEL = ['tired', 'happy', 'angry', 'sad'];
const ALT1 = { tall: ['short', 'strong'], short: ['tall', 'thin'], strong: ['thin', 'tall'], thin: ['strong', 'short'], tired: ['happy', 'sad'], happy: ['sad', 'tired'], angry: ['happy', 'sad'], sad: ['happy', 'tired'] };
const AREQ = { tired: '你 很 疲累 嗎？', happy: '你 快樂 嗎？', angry: '你 在 生氣 嗎？', sad: '你 難過 嗎？' };
const FAM = { father: ['爸爸', '👨', 'he'], dad: ['爸爸', '👨', 'he'], brother: ['哥哥', '👦', 'he'], grandpa: ['爺爺', '👴', 'he'], grandfather: ['爺爺', '👴', 'he'],
  mother: ['媽媽', '👩', 'she'], mom: ['媽媽', '👩', 'she'], sister: ['姊姊', '👧', 'she'], grandma: ['奶奶', '👵', 'she'], grandmother: ['奶奶', '👵', 'she'] };
const FALT = { he: ['father', 'brother', 'grandpa'], she: ['mother', 'sister', 'grandma'] };
const JOBS = { doctor: ['醫生', '🩺'], nurse: ['護理師', '💉'], teacher: ['老師', '📚'], cook: ['廚師', '🍳'], farmer: ['農夫', '🌾'], student: ['學生', '🎒'] };
const JALT = ['doctor', 'nurse', 'teacher', 'cook', 'farmer', 'student'];
const ROOMS = { bathroom: ['浴室', '🛁'], bedroom: ['臥室', '🛏️'], kitchen: ['廚房', '🍳'], dining: ['飯廳', '🍽️'], living: ['客廳', '🛋️'] };
const RNAME = { bathroom: 'bathroom', bedroom: 'bedroom', kitchen: 'kitchen', dining: 'dining room', living: 'living room' };
const PETS = { turtle: ['烏龜', '🐢'], rabbit: ['兔子', '🐰'], bird: ['鳥', '🐦'], cat: ['貓', '🐱'], dog: ['狗', '🐶'], fish: ['魚', '🐟'] };
const NUM = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12 };
const GIRL = /\b(amy|mia|kate|lucy|ivy|nina|jane|zoe|sally|helen|molly|ruby|judy|gina|nancy|bella|penny|fiona|emma|anna|lily|tina|cindy|wendy)\b/;

/* ══ 2026-12-02 第六十九次 第 4 點：每 一個 英文 字 正下方 ＝ 那個 字 的 中文（對話框、〔🔁 換 一個 字〕的 句子 都 一樣）══
 *   ① 對話框 ＝ 解碼 題 自己 的 方塊（q.t，學生 剛剛 放 的 那一套 中文，最 準）。
 *   ② 換 一個 字 的 句子：這一句 本來 就是 解碼 題 ＝ 用 它 的 方塊；不是 ＝ 一個 字 一個 字 找：主句 同 一個 字 ➜ 同 年級 解碼 題 最 常 用 的 中文 ➜ 下面 XZ；
 *      a ＝ 看 下一個 字（動物 一隻、魚 一條、工作 一位）、do ＝ 句首 嗎／句尾 有；the kitchen、years old 這種 片語 ＝ 一格（照 解碼 題）。**找 不到 ＝ build 失敗**。 */
const XZ = { dog: '狗' };
const nk = w => String(w).toLowerCase().replace(/[’‘]/g, "'").replace(/[.,?!]+$/g, '').trim();
const nq = s => String(s).replace(/[’‘]/g, "'").trim();
function gdict(qs) {
  const m = {}, ex = {};
  qs.forEach(q => { if (!q || !q.t) return; ex[nq(q.en)] = q.t; q.t.forEach(p => { const k = nk(p[0]); (m[k] = m[k] || {})[p[1]] = (m[k][p[1]] || 0) + 1; }); });
  const D = {}; Object.keys(m).forEach(k => { D[k] = Object.entries(m[k]).sort((a, b) => b[1] - a[1])[0][0]; });
  return { D, ex, ph: Object.keys(D).filter(k => / /.test(k)).sort((a, b) => b.split(' ').length - a.split(' ').length) };
}
function toks(en, ph) {
  const w = String(en).trim().split(/\s+/), out = [];
  for (let i = 0; i < w.length; i++) {
    const p = ph.find(x => nk(w.slice(i, i + x.split(' ').length).join(' ')) === x);
    if (p) { const n = p.split(' ').length; out.push(w.slice(i, i + n).join(' ')); i += n - 1; continue; }
    const m = /^([A-Za-z]+)(['’](?:m|s|re))([.,?!]*)$/.exec(w[i]);
    if (m && !/^let$/i.test(m[1])) { out.push(m[1]); out.push('’' + m[2].slice(1) + m[3]); } else out.push(w[i]);
  }
  return out;
}
function gloss(en, ctx, G) {
  const ex = G.ex[nq(en)]; if (ex) return { g: ex.map(p => [p[0], p[1]]), miss: [] };
  const C = {}; (ctx || []).forEach(p => { C[nk(p[0])] = p[1]; });
  const t = toks(en, G.ph), miss = [];
  const g = t.map((w, i) => { const k = nk(w), nx = t[i + 1] ? nk(t[i + 1]) : '';
    const z = /^_+$/.test(k) ? '______' : k === 'a' ? (PETS[nx] ? (nx === 'fish' ? '一條' : '一隻') : JOBS[nx] ? '一位' : (C.a || G.D.a)) : k === 'do' ? (i === 0 ? '嗎' : '有') : (C[k] || G.D[k] || XZ[k]);
    if (!z) miss.push(w); return [w, z || '']; });
  return { g, miss };
}
/* 兩個 人 的 對話：解碼 方塊 切 成 A 問 ／ B 答（切 的 地方 ＝ A 那一句 的 最後 一個 字）*/
function splitT(t, bs) {
  if (bs.length < 2) return [t];
  let s = '';
  for (let i = 0; i < t.length; i++) { s += (/^['’]/.test(t[i][0]) || !s ? '' : ' ') + t[i][0]; if (nq(s) === nq(bs[0].en)) return [t.slice(0, i + 1), t.slice(i + 1)]; }
  return null;
}


/* ══ 一格 圖（node 量測 和 平板 同 一份 程式：平板 照 圖 鍵 自己 畫，網頁 不用 放 一百多 張 圖）══ */
function PICSRC() {
  const JOBS = { doctor: ['醫生', '🩺'], nurse: ['護理師', '💉'], teacher: ['老師', '📚'], cook: ['廚師', '🍳'], farmer: ['農夫', '🌾'], student: ['學生', '🎒'] };
  const ROOMS = { bathroom: ['浴室', '🛁'], bedroom: ['臥室', '🛏️'], kitchen: ['廚房', '🍳'], dining: ['飯廳', '🍽️'], living: ['客廳', '🛋️'] };
  const PETS = { turtle: ['烏龜', '🐢'], rabbit: ['兔子', '🐰'], bird: ['鳥', '🐦'], cat: ['貓', '🐱'], dog: ['狗', '🐶'], fish: ['魚', '🐟'] };
/* ══ 一格 圖（SVG 200✕130；emoji 用 題目 裡 一樣 的）══ e-b ＝ 答句（B 開口）那一刻 才 出現 */
const E = (x, y, s, e, c) => `<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle" dominant-baseline="central"${c ? ` class="${c}"` : ''}>${e}</text>`;
const Z = (x, y, s, t, f, c) => `<text x="${x}" y="${y}" font-size="${s}" font-weight="700" fill="${f || '#4E342E'}" text-anchor="middle" dominant-baseline="central" class="zt${c ? ' ' + c : ''}">${t}</text>`;
const BG = (a, b, gy) => `<rect width="200" height="130" fill="${a}"/>` + (b ? `<rect y="${gy || 114}" width="200" height="${130 - (gy || 114)}" fill="${b}"/>` : '');
const OK = (x, y, s) => E(x, y, s || 22, '✅', 'e-b'), NO = (x, y, s) => E(x, y, s || 22, '❌', 'e-b');
const CLOUD = (x, y, inner) => `<g class="e-thk"><circle cx="${x - 22}" cy="${y + 26}" r="3" fill="#fff" stroke="#B0BEC5"/><circle cx="${x - 14}" cy="${y + 18}" r="4.5" fill="#fff" stroke="#B0BEC5"/>` +
  `<ellipse cx="${x}" cy="${y}" rx="24" ry="15" fill="#fff" stroke="#B0BEC5" stroke-width="1.6"/>${inner}</g>`;
const PIC = {
  house(room, who, ask) {   /* 房子：上面 3 間、下面 2 間；答句 ＝ 那一間 金框 亮、人 跳 進去 */
    const R = [['bathroom', 28, 38, 46], ['bedroom', 77, 38, 46], ['kitchen', 126, 38, 46], ['dining', 28, 79, 70], ['living', 102, 79, 70]];
    let s = BG('#DDF1FF', '#A5D6A7', 120) + '<polygon points="16,37 100,4 184,37" fill="#E57373" stroke="#B71C1C" stroke-width="1.5"/><rect x="24" y="35" width="152" height="86" fill="#FFF3E0" stroke="#8D6E63" stroke-width="2"/>';
    R.forEach(([k, x, y, w]) => {
      s += `<rect x="${x}" y="${y}" width="${w}" height="38" rx="3" fill="#fff" stroke="#BCAAA4" stroke-width="1.2"/>` + E(x + w / 2, y + 14, 15, ROOMS[k][1]) + Z(x + w / 2, y + 31, 9, ROOMS[k][0]);
      if (k === room) s += `<rect x="${x}" y="${y}" width="${w}" height="38" rx="3" fill="rgba(255,213,74,.35)" stroke="#FFB300" stroke-width="3.2" class="e-b e-glow"/>` + (who ? E(x + w - 10, y + 15, 18, who, 'e-b e-in') : '');
    });
    if (ask) s += `<g class="e-ask">${E(100, 23, 14, ask)}</g>`;
    return s;
  },
  photo(o) {   /* 家人 照片：左邊 小朋友 指著；o.p 人、o.tool 工作、o.lb 答句 才 出現 的 名字、o.q ❓、o.guess 想 的（雲）、o.yes／o.no */
    let s = BG('#FFF3E0', '#FFE0B2', 116) + E(30, 94, 38, '🧒') + E(58, 80, 15, '👉', 'e-bob');
    if (o.guess) s += CLOUD(44, 24, E(36, 24, 16, o.guess) + E(57, 24, 13, '❓', 'e-q') + (o.yes ? E(57, 24, 13, '✅', 'e-b e-in') : o.no ? E(57, 24, 13, '❌', 'e-b e-in') : ''));
    s += '<g transform="rotate(-4 132 64)"><rect x="86" y="10" width="92" height="106" rx="4" fill="#fff" stroke="#8D6E63" stroke-width="3"/><rect x="93" y="17" width="78" height="72" fill="#E3F2FD"/>' +
      E(132, 52, 44, o.p) + (o.tool ? E(160, 78, 20, o.tool, o.toolB ? 'e-b e-in' : '') : '') + (o.lb ? Z(132, 102, 12, o.lb, '#4E342E', 'e-b') : '') + '</g>';
    if (o.q) s += E(174, 22, 18, '❓', 'e-bob');
    if (o.ok) s += OK(180, 16, 20);
    return s;
  },
  pets(list, mode) {   /* 寵物：q ＝ ❓、yes ＝ ✅、have ＝ 抱著 */
    let s = BG('#E8F5E9', '#A5D6A7', 108) + E(34, 90, 40, mode === 'q' ? '🧒' : '🙋') + (mode === 'q' ? E(62, 50, 16, '❓', 'e-bob') : '');
    list.forEach((p, i) => { const x = list.length > 1 ? 112 + i * 48 : 134; s += `<circle cx="${x}" cy="76" r="${list.length > 1 ? 24 : 32}" fill="#fff" stroke="#81C784" stroke-width="2"/>` + E(x, 76, list.length > 1 ? 32 : 44, PETS[p][1], mode === 'q' ? 'e-bob' : 'e-b e-in'); });
    if (mode !== 'q') s += OK(178, 20, 20);
    return s;
  },
  cake(n, ask) {   /* 生日 蛋糕（自己 畫：蠟燭 數 ＝ 歲數，emoji 🎂 固定 3 根 會 數錯）；答句 ＝ 蠟燭＋數字 出現；只 問 ＝ ? */
    const N = n || 0, sp = N > 8 ? 8 : 10, x0 = 100 - (N - 1) * sp / 2, cb = ask ? 'e-b e-in' : '';
    let c = '';
    for (let i = 0; i < N; i++) { const x = x0 + i * sp, col = ['#42A5F5', '#EC407A', '#66BB6A', '#FFA726'][i % 4];
      c += `<g class="${cb}"><rect x="${x - 2.2}" y="52" width="4.4" height="17" rx="1.5" fill="${col}"/><path d="M${x} 41 q4 6 0 9 q-4 -3 0 -9z" fill="#FFB300" class="e-fl"/></g>`; }
    return BG('#FFF0F5', '#F8BBD0', 116) + E(28, 40, 22, '🎈', 'e-bob') + E(174, 44, 22, '🎈', 'e-bob e-d2') +
      '<ellipse cx="100" cy="111" rx="62" ry="7" fill="#fff" stroke="#E0BFC9" stroke-width="1.5"/><rect x="46" y="68" width="108" height="40" rx="8" fill="#FFE0B2"/>' +
      '<path d="M46 76 q9 10 18 0 q9 10 18 0 q9 10 18 0 q9 10 18 0 q9 10 18 0 q9 10 18 0 V68 H46z" fill="#F48FB1"/><rect x="46" y="94" width="108" height="5" fill="#EF9A9A"/>' + c +
      `<g class="${n ? (ask ? 'e-b e-in' : '') : 'e-bob'}"><circle cx="100" cy="22" r="15" fill="#FF7043" stroke="#fff" stroke-width="3"/>` + Z(100, 23, 19, n || '?', '#fff') + '</g>';
  },
  door() { return BG('#FFF8E1', '#D7CCC8', 116) + '<rect x="118" y="24" width="52" height="92" fill="#8D6E63"/><rect x="124" y="30" width="40" height="86" fill="#5D4037" opacity=".9"/>' +
      E(56, 88, 42, '🧒') + E(82, 62, 20, '👋', 'e-wave') + E(146, 88, 38, '👧', 'e-walk'); },
  tea() { return BG('#FFF3E0', '#BCAAA4', 104) + '<rect x="30" y="86" width="140" height="10" rx="3" fill="#8D6E63"/><rect x="40" y="96" width="8" height="22" fill="#6D4C41"/><rect x="152" y="96" width="8" height="22" fill="#6D4C41"/>' +
      E(64, 70, 30, '🫖') + E(102, 74, 22, '☕') + E(136, 74, 22, '🍪', 'e-b e-in') + E(170, 24, 24, '🕒', 'e-bob'); },
  serve() { return BG('#FFF3E0', '#BCAAA4', 104) + '<ellipse cx="100" cy="80" rx="44" ry="10" fill="#fff" stroke="#BDBDBD" stroke-width="2"/>' +
      E(84, 70, 20, '🍪') + E(102, 66, 22, '🍰') + E(120, 70, 20, '🍩') + E(30, 86, 36, '🧒') + E(56, 74, 18, '🫴', 'e-bob') + E(170, 86, 36, '👧') + E(146, 72, 16, '🤲', 'e-b e-in'); },
  santa() { return BG('#14324E', '#E8F1F8', 112) + E(150, 70, 52, '🎄') + E(66, 78, 56, '🎅', 'e-bob') + E(112, 102, 18, '🎁') + E(30, 20, 10, '❄️', 'e-bob') + E(110, 16, 10, '❄️', 'e-bob e-d2'); },
  gift() { return BG('#FFF1F1', '#F0CFCF', 112) + E(30, 90, 36, '🧒') + E(170, 90, 36, '👧') + E(100, 76, 42, '🎁', 'e-b e-in') + E(66, 64, 18, '✂️', 'e-bob') + E(134, 64, 18, '🎀', 'e-bob e-d2'); },
  trythis() { return BG('#FFF6E8', '#F2DCB8', 112) + E(36, 88, 40, '🧒') + E(164, 88, 40, '👧') + E(78, 70, 24, '🍪', 'e-give') + E(164, 50, 18, '😋', 'e-b e-in'); },
  hal(kind) {   /* 萬聖節：晚上、月亮 */
    let s = BG('#1A1440', '#2E2350', 112) + E(176, 18, 18, '🌕');
    if (kind === 'happy') s += E(100, 80, 46, '🎃', 'e-glowp') + E(40, 50, 26, '👻', 'e-bob') + E(152, 46, 22, '🦇', 'e-fly') + E(30, 98, 30, '🧙') + E(170, 98, 30, '🧛');
    if (kind === 'trick') s += '<rect x="140" y="38" width="44" height="76" fill="#6D4C41"/>' + E(172, 78, 6, '●') + E(36, 92, 32, '🧙') + E(78, 92, 32, '🧛') + E(58, 106, 16, '🎃') + E(150, 30, 16, '🍬', 'e-b e-in') + E(122, 58, 16, '🍭', 'e-b e-in');
    if (kind === 'robot') s += E(128, 74, 58, '🤖', 'e-bob') + E(164, 30, 16, '✨', 'e-glowp') + E(92, 30, 12, '✨', 'e-glowp e-d2') + E(36, 92, 36, '🧒') + E(62, 70, 18, '👍', 'e-b e-in');
    if (kind === 'spider') s += '<g stroke="#B0BEC5" stroke-width=".8" fill="none"><path d="M140 6 L140 34 M118 10 L162 40 M162 10 L118 40 M112 24 L168 24"/><circle cx="140" cy="24" r="8"/><circle cx="140" cy="24" r="15"/></g>' +
      '<path d="M140 30 V48" stroke="#ECEFF1" stroke-width="1"/>' + E(140, 56, 30, '🕷️', 'e-dangle') + E(40, 92, 36, '🧒') + E(68, 72, 18, '👉', 'e-bob') + E(40, 62, 14, '😲', 'e-b e-in');
    if (kind === 'bat') s += E(126, 46, 40, '🦇', 'e-fly') + E(40, 92, 36, '🧒') + E(68, 72, 18, '👉', 'e-bob');
    return s;
  }
};
/* 圖 鍵 ➜ SVG 內容 */
function pic(k) {
  const a = k.split(':');
  if (a[0] === 'house') return PIC.house(a[1] || null, a[2] || '', a[3] || '');
  if (a[0] === 'cake') return PIC.cake(a[1] ? +a[1] : 0, a[2] === 'a');
  if (a[0] === 'pets') return PIC.pets(a[1].split(','), a[2]);
  if (a[0] === 'hal') return PIC.hal(a[1]);
  if (a[0] === 'job') { const [, p, g, real, yn] = a, yes = yn === 'y', show = yes ? g : real;   /* 雲 ＝ 猜 的 工作；照片 ＝ 真的 工作（答句 才 出現）*/
    return PIC.photo({ p, guess: JOBS[g][1], yes, no: !yes, tool: show ? JOBS[show][1] : '', toolB: 1, ok: !yes && !!show, lb: show ? JOBS[show][0] : '' }); }
  if (a[0] === 'fam') { const [, p, g, m, lb] = a;   /* m：y 猜對、n 猜錯、q 問、a 問＋答、s 說 */
    return PIC.photo({ p, guess: m === 'y' || m === 'n' ? g : '', yes: m === 'y', no: m === 'n', q: m === 'q', lb: lb || '' }); }
  if (PIC[a[0]]) return PIC[a[0]]();
  return '';
}
  return pic;
}
const pic = PICSRC();

/* ══ 一句 ➜ 情境 ══ 回傳 { c 什麼 時候 說, k 圖（'sv:鍵' ＝ 網站 原本 的 一格 漫畫；其他 ＝ PIC 畫 的）, u 活用 { h, a:[[英文, 中文, 小 圖]] } } */
function sit(en0, gr) {
  const en = String(en0).replace(/[’‘]/g, "'").trim(), t = en.toLowerCase(), w = t.match(/[a-z]+/g) || [];
  const r = (c, k, u) => ({ c, k, u: u || null }), U = (h, a) => ({ h, a });
  const adj = w.find(x => ADJZ[x]), fam = w.find(x => FAM[x]), jobs = w.filter(x => JOBS[x]), room = w.find(x => ROOMS[x] || x === 'dining' || x === 'living'), pet = w.filter(x => PETS[x]);
  /* —— 三年級 期末：耶誕節、故事 —— */
  if (/merry christmas/.test(t)) return r('耶誕節 見到 家人、朋友 的 時候', 'sv:merry');
  if (/santa claus/.test(t)) return r('耶誕節 扮 耶誕 老人 的 時候', 'santa');
  if (/christmas tree/.test(t)) return r('耶誕節 一起 布置 耶誕樹', 'sv:maketree');
  if (/make a gift/.test(t)) return r('找 朋友 一起 做 禮物', 'gift');
  if (/hungry/.test(t)) return r('肚子 餓 的 時候', 'sv:hungry');
  if (/^try this/.test(t)) return r('拿 好吃 的 東西，請 朋友 試試 看', 'trythis');
  if (/^try again/.test(t)) return r('朋友 沒 成功，替 他 加油', 'sv:tryagain');
  if (/help yourself/.test(t)) return r('請 客人 自己 拿 東西 吃', 'serve');
  if (/can you help me/.test(t)) return r('需要 別人 幫忙 的 時候', 'sv:reach', U('朋友 會 回答', [['I can help you.', '我 可以 幫 你。', '🙋']]));
  if (/i can help you/.test(t)) return r('看到 朋友 需要 幫忙 的 時候', 'sv:reach');
  if (/how are you/.test(t)) return r('見面 打 招呼，問 朋友 好 不 好', 'sv:howfine', /fine/.test(t) ? U('也 可以 回答', [["I'm OK.", '我 還 好。', '🙂']]) : /ok/.test(t) ? U('也 可以 回答', [["I'm fine.", '我 很 好。', '😄']]) : null);
  if (/^i'm ok\.?$/.test(t)) return r('朋友 問 你 好 不 好，回答 他', 'sv:howfine', U('也 可以 回答', [["I'm fine.", '我 很 好。', '😄']]));
  if (/don't be sad/.test(t)) return r('朋友 難過，安慰 他', 'sv:sad' + (GIRL.test(t) ? 'G' : 'B'));
  /* 感覺：Are you tired? ／ Yes, I am. ／ No, I'm not. */
  if (/^are you (tired|happy|angry|sad)/.test(t)) { const a = /^are you (\w+)/.exec(t)[1], g = GIRL.test(t) ? 'G' : 'B';
    return r('看到 朋友 的 表情，關心 ' + (g === 'G' ? '她' : '他'), 'sv:' + a + g, U('也 可以 問', ALT1[a].map(b => ['Are you ' + b + '?', AREQ[b], 'sv:' + b + g]))); }
  if (/^yes, i am\. i'm (\w+)/.test(t)) { const a = /i'm (\w+)\.?$/.exec(t)[1]; return r('朋友 關心 你，回答 他', 'sv:' + a + 'B', U('也 可以 回答', [["No, I'm not.", '不，我 不是。', '🙅']])); }
  if (/^no, i'm not\. i'm (\w+)/.test(t)) { const a = /i'm (\w+)\.?$/.exec(t)[1]; return r('朋友 關心 你，回答 他', 'sv:' + a + 'B', U('也 可以 回答', [['Yes, I am.', '是的，我 是。', '🙆']])); }
  if (/^yes, i am\.?$/.test(t)) return r('朋友 問「你 … 嗎？」，回答 是', 'sv:tiredB', U('也 可以 回答', [["No, I'm not.", '不，我 不是。', '🙅']]));
  /* 樣子：I'm tall. ／ You're short. ／ He's strong. ／ Kevin is tall. */
  if (/i'm not tall/.test(t)) return r('東西 放 太 高、拿 不 到 的 時候', 'sv:reach');
  if (adj && BODY.indexOf(adj) >= 0) {
    const g = /\bshe\b|\bher\b/.test(t) || GIRL.test(t) ? 'G' : /^you're/.test(t) ? 'G' : 'B', two = / and /.test(t);
    let who = 'I', sub = "I'm", sz = '我';
    if (/^you're/.test(t)) { who = 'you'; sub = "You're"; sz = '你'; }
    else if (/(^|\. )she's/.test(t)) { who = 'she'; sub = "She's"; sz = '她'; }
    else if (/(^|\. )he's/.test(t)) { who = 'he'; sub = "He's"; sz = '他'; }
    else { const m = /^([A-Z][a-z]+) is /.exec(en); if (m) { who = g === 'G' ? 'she' : 'he'; sub = m[1] + ' is'; sz = m[1]; } }
    const c = who === 'I' ? '跟 朋友 說 自己 的 樣子' : who === 'you' ? '說 朋友 長 什麼 樣子' : '跟 別人 介紹 ' + (who === 'she' ? '她' : '他') + ' 的 樣子';
    return r(c, 'sv:' + adj + g, two ? null : U('換 一個 字 也 能 說', ALT1[adj].map(b => [sub + ' ' + b + '.', sz + ' 很 ' + ADJZ[b] + '。', 'sv:' + b + g])));
  }
  /* —— 三年級 第一、二課：名字、年紀 —— */
  const nm = /what's your name|my name is|^(hi|hello), i'm [a-z]+\.|^i'm [a-z]+\.$/.test(t) && !/^i'm (one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\.$/.test(t);
  const ag = /how old|years old|\bi'm (one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\b/.test(t);
  if (nm && ag) return r('自我 介紹：說 名字、說 幾 歲', 'sv:meet', U('換 成 你 自己', [["I'm ______.", '我 是 ______。', '✏️'], ["I'm ______ years old.", '我 ______ 歲。', '✏️']]));
  if (nm) { const q = /what's your name\?$/.test(t);
    return r('第一次 見面，認識 新 朋友', 'sv:meet', U(q ? '回答 的 時候 說' : '換 成 你 的 名字', q ? [['My name is ______.', '我的 名字 是 ______。', '✏️'], ["I'm ______.", '我 是 ______。', '✏️']] : /my name is/.test(t) ? [['My name is ______.', '我的 名字 是 ______。', '✏️']] : [["I'm ______.", '我 是 ______。', '✏️']])); }
  if (ag) { const n = w.map(x => NUM[x]).filter(Boolean).pop(), q = /how old are you\?$/.test(t);
    return r(q ? '想 知道 朋友 幾 歲 的 時候' : /how old/.test(t) ? '朋友 問 你 幾 歲 的 時候' : '跟 朋友 說 自己 幾 歲', 'cake:' + (n || '') + (/how old/.test(t) && n ? ':a' : ''), U(q ? '回答 的 時候 說' : '換 成 你 的 年紀', [["I'm ______ years old.", '我 ______ 歲。', '✏️'], ["I'm ______.", '我 ______ 歲。', '✏️']])); }
  /* —— 四年級 第三課：家裡 的 房間 —— */
  if (room || /where are you\?$|where's your mom\?$/.test(t)) {
    const rk = room === 'dining' || room === 'living' ? room : room, ask = /^where's ethan/.test(t) ? '👦❓' : /^where's the dog/.test(t) ? '🐶❓' : /^where's your mom/.test(t) ? '👩❓' : /^where are you/.test(t) ? '🙋❓' : '';
    const who = /^i'm in/.test(t) ? '🙋' : /\bdog\b|^it's in/.test(t) ? '🐶' : /\bdad\b/.test(t) ? '👨' : /grandma/.test(t) ? '👵' : /ethan|\bhe's in/.test(t) ? '👦' : /\bshe's in|mom/.test(t) ? '👩' : '';
    const k = 'house:' + (rk || '') + ':' + (rk ? who : '') + ':' + ask;
    const c = /^where are you\?$/.test(t) ? '在 家 裡 找 人 的 時候' : /^where's your mom\?$/.test(t) ? '在 家 裡 找 家人 的 時候' : /dog/.test(t) ? '找 不 到 狗 的 時候' :
      /^i'm in/.test(t) ? '家人 找 你，告訴 他 你 在 哪 一間' : '告訴 朋友 家人 在 哪 一間';
    const sub = /^i'm in/.test(t) || /^where are you\?$/.test(t) ? ["I'm in the", '我 在'] : /^it's in|dog/.test(t) ? ["It's in the", '牠 在'] : /^she's in|your mom/.test(t) ? ["She's in the", '她 在'] :
      /^my dad is in/.test(t) ? ['My dad is in the', '我的 爸爸 在'] : /^grandma is in/.test(t) ? ['Grandma is in the', '奶奶 在'] : ["He's in the", '他 在'];
    const alts = ['kitchen', 'bedroom', 'bathroom', 'living', 'dining'].filter(x => x !== rk).slice(0, rk ? 2 : 1).map(x => [sub[0] + ' ' + RNAME[x] + '.', sub[1] + ' ' + ROOMS[x][0] + '。', ROOMS[x][1]]);
    return r(c, k, U(rk ? '換 一個 房間 也 能 說' : '回答 的 時候 說', alts));
  }
  if (/^welcome! come in/.test(t)) return r('朋友 來 你 家 玩 的 時候', 'door');
  if (/tea time/.test(t)) return r('下午 吃 點心、喝 茶 的 時候', 'tea');
  /* —— 四年級 第四課：寵物 —— */
  if (/^do you have a (\w+)/.test(t)) { const p = /^do you have a (\w+)/.exec(t)[1];
    return r('問 朋友 有 沒有 養 寵物', 'pets:' + p + ':q', U('換 一種 動物 也 能 問', ['cat', 'dog', 'rabbit', 'bird'].filter(x => x !== p).slice(0, 2).map(x => ['Do you have a ' + x + '?', '你 養 ' + PETS[x][0] + ' 嗎？', PETS[x][1]]))); }
  if (/^yes, i do\.?$/.test(t)) return r('朋友 問 你 有 沒有 養，回答「有」', 'pets:dog:yes', U('也 可以 回答', [["No, I don't.", '不，我 沒有。', '🙅']]));
  if (/^no, i don't\. i have a (\w+)/.test(t)) { const p = /i have a (\w+)/.exec(t)[1]; return r('朋友 問 你 有 沒有 養，回答「沒有」', 'pets:' + p + ':nohave', U('也 可以 回答', [['Yes, I do.', '是的，我 有。', '🙆']])); }
  if (/^i have a/.test(t) && pet.length) return r('跟 朋友 說 你 養 的 寵物', 'pets:' + pet.join(',') + ':have', U('換 一種 動物 也 能 說', [['I have a dog.', '我 養 一隻 狗。', '🐶'], ['I have a bird.', '我 養 一隻 鳥。', '🐦']]));
  /* —— 四年級：萬聖節 —— */
  if (/happy halloween/.test(t)) return r('萬聖節 見到 朋友 的 時候', 'hal:happy');
  if (/trick-or-treat/.test(t)) return r('萬聖節 晚上，一起 去 要 糖果', 'hal:trick');
  if (/cool robot/.test(t)) return r('稱讚 朋友 的 萬聖節 裝扮', 'hal:robot');
  if (/look! a spider/.test(t)) return r('看到 蜘蛛，叫 朋友 一起 看', 'hal:spider');
  if (/it's a bat/.test(t)) return r('告訴 朋友 那 是 什麼', 'hal:bat');
  /* —— 四年級 第一、二課：家人、工作 —— */
  const jalt = (pre, zpre, not) => U('換 一個 工作 也 能 問', JALT.filter(x => not.indexOf(x) < 0).slice(0, 2).map(x => [pre + ' ' + x + '?', zpre + ' ' + JOBS[x][0] + ' 嗎？', JOBS[x][1]]));
  /* Is your father a teacher? Yes, he is. ／ No, he isn't. He's a nurse. */
  if (/^is your (\w+) a (\w+)\?/.test(t)) { const m = /^is your (\w+) a (\w+)\?/.exec(t), f = FAM[m[1]], g = m[2], real = jobs[1] || (/yes/.test(t) ? g : '');
    if (!f || !JOBS[g]) return null; const yes = /\byes\b/.test(t);
    return r('問 朋友 的 家人 做 什麼 工作', 'job:' + f[1] + ':' + g + ':' + (real || '') + ':' + (yes ? 'y' : 'n') + ':' + f[0], jalt('Is your ' + m[1] + ' a', '你的 ' + f[0] + ' 是 一位', [g, real])); }
  /* Is he a doctor? Yes, he is. ／ No, he isn't. He's a nurse. */
  if (/^is (he|she) a (\w+)\?/.test(t)) { const m = /^is (he|she) a (\w+)\?/.exec(t), g = m[2], real = jobs[1] || (/yes/.test(t) ? g : ''), yes = /\byes\b/.test(t), p = m[1] === 'she' ? '👩' : '👨';
    if (!JOBS[g]) return null;
    return r('猜 照片 裡 的 人 做 什麼 工作', 'job:' + (g === 'student' || real === 'student' ? (m[1] === 'she' ? '👧' : '👦') : p) + ':' + g + ':' + (real || '') + ':' + (yes ? 'y' : 'n') + ':', jalt('Is ' + m[1] + ' a', (m[1] === 'she' ? '她' : '他') + ' 是 一位', [g, real])); }
  /* Is he your father? Yes, he is. ／ No, he isn't. */
  if (/^is (he|she) your (\w+)\?/.test(t)) { const m = /^is (he|she) your (\w+)\?/.exec(t), f = FAM[m[2]]; if (!f) return null; const yes = /\byes\b/.test(t);
    return r('拿 家人 照片 給 朋友 看，朋友 猜 是 誰', 'fam:' + (yes ? f[1] : (m[1] === 'she' ? '👱‍♀️' : '🧔')) + ':' + f[1] + ':' + (yes ? 'y' : 'n') + ':' + (yes ? f[0] : ''), U('也 可以 回答', [[yes ? (m[1] === 'she' ? "No, she isn't." : "No, he isn't.") : (m[1] === 'she' ? 'Yes, she is.' : 'Yes, he is.'), yes ? '不，' + (m[1] === 'she' ? '她' : '他') + ' 不是。' : '是的，' + (m[1] === 'she' ? '她' : '他') + ' 是。', yes ? '🙅' : '🙆']])); }
  /* Who's he? Is he your brother? */
  if (/^who's (he|she)\? is (he|she) your (\w+)\?/.test(t)) { const m = /your (\w+)\?/.exec(t), f = FAM[m[1]]; if (!f) return null;
    return r('看到 照片，問 朋友 那 是 誰', 'fam:' + f[1] + ':' + f[1] + ':q:', U('朋友 會 回答', [[f[2] === 'she' ? 'Yes, she is.' : 'Yes, he is.', '是的，' + (f[2] === 'she' ? '她' : '他') + ' 是。', '🙆']])); }
  /* Who's he? He's my father. ／ He's my father. ／ Who's he? */
  if (/^who's (he|she)\?$/.test(t)) { const s = /she/.test(t); return r('看到 照片，問 朋友 那 是 誰', 'fam:' + (s ? '👩' : '👨') + '::q:', U('回答 的 時候 說', [[s ? "She's my mother." : "He's my father.", (s ? '她' : '他') + ' 是 我的 ' + (s ? '媽媽' : '爸爸') + '。', s ? '👩' : '👨']])); }
  if (/(^|\? )(he|she)'s my (\w+)\.$/.test(t) && fam) { const f = FAM[fam], s = f[2] === 'she', q = /^who's/.test(t);
    return r(q ? '拿 家人 照片 給 朋友 看' : '介紹 照片 裡 的 家人', 'fam:' + f[1] + '::' + (q ? 'a' : 's') + ':' + f[0], U('換 一個 家人 也 能 說', FALT[f[2]].filter(x => FAM[x][0] !== f[0]).slice(0, 2).map(x => [(s ? "She's" : "He's") + ' my ' + x + '.', (s ? '她' : '他') + ' 是 我的 ' + FAM[x][0] + '。', FAM[x][1]]))); }
  return null;
}
/* 對話框：A 問（左）、B 答（右）。問句 後面 還有 不是 問句 的 ＝ 兩個 人；其他 ＝ 一個 人 */
function bubbles(en, z) {
  const ls = String(en).match(/[^.?!]+[.?!]+/g) || [en], L = ls.map(x => x.trim());
  const two = L.length > 1 && /\?$/.test(L[0]) && !/\?$/.test(L[L.length - 1]);
  if (!two) return [{ w: '', en: L.join(' '), z }];
  const i = z.search(/[？?]/);
  return [{ w: 'A', en: L[0], z: z.slice(0, i + 1).trim() }, { w: 'B', en: L.slice(1).join(' '), z: z.slice(i + 1).trim() }];
}
/* build 用：全部 解碼 題 ➜ 表；配不到 ＝ 丟 錯 */
function table(qs, gr) {
  const S = {}, P = {}, bad = [], G = gdict(qs);
  qs.forEach(q => {
    if (!q || !q.en || S[q.en]) return; const s = sit(q.en, gr);
    if (!s) { bad.push(q.en); return; }
    if (/^sv:/.test(s.k) && !SVK.has(s.k.slice(3))) { bad.push(q.en + '（圖 ' + s.k + ' 不存在）'); return; }
    if (gr === 4 && /^sv:/.test(s.k)) { bad.push(q.en + '（四年級 網頁 沒有 一格 漫畫 ' + s.k + '）'); return; }
    if (!/^sv:/.test(s.k)) { if (!P[s.k]) P[s.k] = pic(s.k).length; if (!P[s.k]) { bad.push(q.en + '（圖 ' + s.k + ' 畫 不 出來）'); return; } }
    (s.u ? s.u.a : []).forEach(x => { if (/^sv:/.test(x[2]) && !SVK.has(x[2].slice(3))) bad.push(q.en + '（活用 圖 ' + x[2] + '）'); });
    if (gr === 4 && s.u) s.u.a.forEach(x => { if (/^sv:/.test(x[2])) bad.push(q.en + '（四年級 活用 不能 用 一格 漫畫）'); });
    const z = String(q.z || q.zh || q.fz || '').trim(); if (!z) { bad.push(q.en + '（沒有 中文）'); return; }
    const b = bubbles(q.en, z), tt = (q.t || []).map(p => [p[0], p[1]]), sp = splitT(tt, b);
    if (!tt.length || !sp) { bad.push(q.en + '（逐字 中文：解碼 方塊 切 不 成 ' + b.length + ' 個 對話框）'); return; }
    b.forEach((x, i) => { x.g = sp[i]; });
    let u = null;
    if (s.u) u = { h: s.u.h, a: s.u.a.map(a => { const r = gloss(a[0], tt, G); if (r.miss.length) bad.push(q.en + ' ➜ 換 一個 字「' + a[0] + '」沒有 中文：' + r.miss.join(' ')); return [a[0], a[1], a[2], r.g]; }) };
    S[q.en] = { c: s.c, k: s.k, b, u, v: q.v || '' };
  });
  if (bad.length) throw new Error('🌟 生活 頁：這幾句 配 不到 情境（g3mid/_life.js sit() 要 加 規則）：\n  ' + bad.join('\n  '));
  return { S, P };
}
const J = o => JSON.stringify(o).replace(/</g, '\\u003c');
function data(qs, gr) { const T = table(qs, gr); return 'var LIFESIT=' + J(T.S) + ';'; }

/* ══ 網頁 端 ══ */
function LIFESRC() {
  var L = { WAIT: 4 };
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function zs(s) { return typeof ZS === 'function' ? ZS(s) : (window.ZSP ? ZSP(s) : s); }
  function picHTML(k, cls) { if (!k) return ''; if (k.indexOf('sv:') === 0) return (window.SCSVG && SCSVG[k.slice(3)]) || '';
    return '<svg class="lpsv ' + (cls || '') + '" viewBox="0 0 200 130" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">' + LPIC(k) + '</svg>'; }
  function icon(x) { return /^sv:/.test(x) ? '<span class="lfmini">' + picHTML(x) + '</span>' : '<span class="lfem">' + esc(x) + '</span>'; }
  /* 第六十九次 第 4 點：一個 字 ＝ 一欄（英文 ➜ 正下方 中文）；’m ’s ’re 黏 在 前 一個 字 旁邊、正下方「是」（跟 解碼 方塊 一樣）*/
  function en1(w) { return typeof decEN === 'function' ? decEN(w) : esc(String(w).replace(/'/g, '’')); }
  /* I＋’m 包 在 同 一個 不 折行 的 盒子（.lwg）：長 句子 折行 的 時候 ’m 不會 被 擠 到 下一行 */
  function words(g, cls) { var o = '', op = false; g.forEach(function (p, i) { var ct = /^['’]/.test(p[0]), pre = g[i + 1] && /^['’]/.test(g[i + 1][0]);
    var one = '<span class="' + cls + (ct ? ' ct' : '') + (pre ? ' pre' : '') + '" data-w="' + esc(p[0]) + '"><b>' + en1(p[0]) + '</b><i>' + esc(p[1]) + '</i></span>';
    if (pre && !op) { o += '<span class="lwg">'; op = true; } o += one; if (op && !pre) { o += '</span>'; op = false; } }); return o + (op ? '</span>' : ''); }
  L.sit = function (q) { return q && q.en && window.LIFESIT ? LIFESIT[q.en] || null : null; };
  /* 答錯 綠底頁：同一張 圖＋一句「什麼 時候 說」（不 多 一頁）*/
  L.strip = function (q) { var s = L.sit(q); if (!s) return '';
    return '<div class="lfst"><div class="lfsp on2">' + picHTML(s.k) + '</div><div class="lfsx"><small>🌟 生活 裡 什麼 時候 說？</small><b>' + esc(s.c) + '</b></div></div>'; };
  function fit() { var w = document.getElementById('lfw'); if (!w) return; var k = 1; w.style.setProperty('--k', k);
    for (var i = 0; i < 12 && (w.scrollHeight > innerHeight - 12 || w.scrollWidth > innerWidth - 12); i++) { k -= .05; w.style.setProperty('--k', k.toFixed(2)); } }
  addEventListener('resize', function () { if (document.getElementById('lfw')) fit(); });
  L.go = function (q, done) {
    var s = L.sit(q); if (window.__NOLIFE || !s) { done(); return; }
    var o = document.getElementById('lifev'); if (!o) { o = document.createElement('div'); o.id = 'lifev'; document.body.appendChild(o); }
    var two = s.b.length > 1;
    var bub = s.b.map(function (b) { return '<div class="lb ' + (b.w === 'B' ? 'r dim' : 'l') + '">' + (b.w ? '<i class="lbw">' + b.w + '</i>' : '') + '<div class="lbe">' + words(b.g || [], 'lw') + '</div><div class="lbz keepsp">' + esc(zs(b.z)) + '</div></div>'; }).join('');
    var alt = s.u ? '<div class="lfu" id="lfu"><div class="lfuh">🔁 ' + esc(s.u.h) + '</div><div class="lfas">' + s.u.a.map(function (a) { return '<div class="lfa">' + icon(a[2]) + '<span><span class="lfae">' + words(a[3] || [], 'law') + '</span><i class="keepsp lfaz">' + esc(zs(a[1])) + '</i></span></div>'; }).join('') + '</div></div>' : '';
    o.innerHTML = '<div class="lfw' + (two ? ' two' : '') + '" id="lfw"><div class="lfh"><small>🌟 生活 裡 什麼 時候 說？</small><b class="lfc">' + esc(s.c) + '</b></div>' +
      '<div class="lfm"><div class="lbs">' + bub + '</div><div class="lp" id="lfp">' + picHTML(s.k) + '</div></div>' + alt +
      '<div class="lff"><button class="lfre" id="lfre" disabled>🔊 再聽</button><button class="lfps" id="lfps">⏸️ 暫停</button><button class="lfgo" id="lfgo" disabled><span class="lfbar" id="lfbar"></span><b>▶ 下一題</b></button></div></div>';
    o.classList.add('on'); fit();
    var fin = false, tm = 0, P = document.getElementById('lfp'), B = o.querySelector('.lb.r.dim'), cells = [].slice.call(o.querySelectorAll('.lbs .lw')), bar = document.getElementById('lfbar'), PS = document.getElementById('lfps');
    /* 第六十九次 第 3 點〔⏸️ 暫停〕：唸 的 時候 ＝ 聲音 停住（解碼 的 decPause，不會 被 當成 卡住）；倒數 的 時候 ＝ 光條 停住、不會 自己 下一題；再 按〔▶️ 繼續〕接著 走 */
    var pz = false, rd = false, cd = false, left = 0, t0 = 0;
    function dp(on) { try { if (typeof decPause === 'function') decPause(on); } catch (e) { } }
    function setPz(on) { pz = on; PS.textContent = on ? '▶️ 繼續' : '⏸️ 暫停'; PS.classList.toggle('on', on); o.classList.toggle('pz', on); }
    var go = function () { if (fin) return; fin = true; clearTimeout(tm); clearInterval(wb); if (pz && rd) dp(false); try { if (typeof decStop === 'function') decStop(); } catch (e) { } o.classList.remove('on', 'pz'); o.innerHTML = ''; done(); };
    /* 答句（B）開口 ＝ 圖 上 的 答案 出現；只有 一個 人 ＝ 開始 唸 就 出現 */
    var wb = B ? setInterval(function () { if (B.querySelector('.spk')) { B.classList.remove('dim'); P.classList.add('on2'); clearInterval(wb); } }, 60) : 0;
    function count() { var W = window.__NOGO ? .05 : L.WAIT * (window.DEC && DEC.slow ? 1.5 : 1); left = W * 1000; cd = true; bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = 'lfBar ' + W + 's linear forwards';
      clearTimeout(tm); if (pz) { bar.style.animationPlayState = 'paused'; return; } bar.style.animationPlayState = 'running'; t0 = performance.now(); tm = setTimeout(go, left); }
    function after() { if (fin) return; rd = false; if (pz) dp(false); clearInterval(wb); if (B) B.classList.remove('dim'); P.classList.add('on2'); var u = document.getElementById('lfu'); if (u) u.classList.add('in');
      document.getElementById('lfgo').disabled = false; document.getElementById('lfre').disabled = false; count(); }
    function read() { if (fin) return; cd = false; rd = true; if (!B) P.classList.add('on2'); decRead(q.en, q.v || '', cells, after); if (pz) dp(true); }
    PS.onclick = function () { if (fin) return; var on = !pz; setPz(on);
      if (rd) { dp(on); return; }
      if (cd) { if (on) { clearTimeout(tm); left -= performance.now() - t0; bar.style.animationPlayState = 'paused'; } else { t0 = performance.now(); bar.style.animationPlayState = 'running'; tm = setTimeout(go, Math.max(0, left)); } } };
    document.getElementById('lfgo').onclick = go;
    document.getElementById('lfre').onclick = function () { clearTimeout(tm); cd = false; bar.style.animation = 'none'; if (pz) setPz(false); this.disabled = true; document.getElementById('lfgo').disabled = true; read(); };
    setTimeout(read, window.__NOGO ? 30 : 450);
  };
  /* 老師 審查 頁：網址 後面 加 ?life=1 ＝ 全部 句子 一張 表，點〔▶〕看 學生 答對 以後 的 那一頁（學生 頁面 沒有 連結）*/
  L.review = function () { var ks = Object.keys(window.LIFESIT || {}), box = document.createElement('div'); box.id = 'lfrv';
    box.innerHTML = '<div class="lfrvh">🌟 生活 頁 審查（老師 用）：一共 ' + ks.length + ' 句。點〔▶〕＝ 學生 答對 以後 看到 的 那一頁；右邊 ＝ 答錯 綠底頁 的 小 圖 和 那一句</div>' +
      ks.map(function (k, i) { var s = LIFESIT[k]; return '<div class="lfrvr"><button data-i="' + i + '">▶</button><span><b>' + esc(k.replace(/'/g, '’')) + '</b><i>' + esc(s.c) + '</i></span>' + L.strip({ en: k }) + '</div>'; }).join('');
    document.body.appendChild(box);
    box.onclick = function (e) { var b = e.target.closest && e.target.closest('button[data-i]'); if (!b) return; var en = ks[+b.getAttribute('data-i')]; box.style.visibility = 'hidden'; L.go({ en: en, v: LIFESIT[en].v || '' }, function () { box.style.visibility = ''; }); }; };
  if (/[?&]life=1/.test(location.search)) addEventListener('load', function () { setTimeout(L.review, 300); });
  return L;
}
const k = (v, a, b, c) => `calc(var(--k,1) * clamp(${a}px, ${v}, ${b}px))`;
const CSS = '#lifev{position:fixed;inset:0;z-index:9300;display:none;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 30%,#1B3A66,#06101F 80%);padding:8px 16px}#lifev.on{display:flex}' +
  '.lfw{width:min(100%,1600px);max-height:100%;display:flex;flex-direction:column;align-items:stretch;gap:' + k('1.4vh', 6, 14) + ';text-align:center;animation:lfIn .35s ease}@keyframes lfIn{from{opacity:0;transform:scale(.96)}to{opacity:1;transform:none}}' +
  '.lfh{display:flex;flex-direction:column;align-items:center;gap:2px}.lfh small{font-size:' + k('2.6vh', 18, 26) + ';font-weight:700;color:#9FD6FF}' +
  '.lfc{display:inline-block;font-size:' + k('4.6vh', 28, 46) + ';font-weight:800;color:#1B1300;background:#FFE07A;border-radius:18px;padding:2px 22px;box-shadow:0 5px 0 #C99A1E;line-height:1.3}' +
  '.lfm{display:flex;flex-direction:column;align-items:center;gap:' + k('1.2vh', 6, 12) + '}' +
  '.lbs{width:100%;display:flex;flex-direction:column;gap:' + k('1vh', 6, 10) + '}' +
  '.lb{position:relative;max-width:92%;align-self:center;background:#fff;color:#111;border-radius:22px;padding:4px 20px 6px;box-shadow:0 6px 0 rgba(0,0,0,.28);transition:opacity .3s;animation:lfPop .45s .15s both}' +
  '.lb.l{align-self:flex-start}.lb.r{align-self:flex-end;background:#FFF2C2;animation-delay:.3s}.lb.dim{opacity:.35}.lfw:not(.two) .lb{align-self:center}' +
  '.lb::after{content:"";position:absolute;bottom:-14px;left:36px;border:10px solid transparent;border-top:14px solid #fff;border-bottom:0}.lb.r::after{left:auto;right:36px;border-top-color:#FFF2C2}.lfw:not(.two) .lb::after{display:none}' +
  '@keyframes lfPop{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:none}}' +
  '.lbw{position:absolute;top:-12px;left:-10px;width:' + k('4.4vh', 30, 42) + ';height:' + k('4.4vh', 30, 42) + ';line-height:' + k('4.4vh', 30, 42) + ';border-radius:50%;background:#2E86DE;color:#fff;font-style:normal;font-weight:800;font-size:' + k('2.8vh', 20, 28) + ';box-shadow:0 2px 0 #134E8C}.lb.r .lbw{left:auto;right:-10px;background:#E67E22;box-shadow:0 2px 0 #8E4A12}' +
  '.lbe{display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-start;row-gap:.12em;font-family:Andika,sans-serif;font-weight:700;font-size:' + k('5.6vh', 32, 58) + ';line-height:1.12}.lbz{font-size:' + k('3vh', 20, 30) + ';font-weight:700;color:#5A4300;line-height:1.3;text-wrap:balance;margin-top:2px;padding-top:2px;border-top:2px dashed rgba(90,67,0,.25)}' +
  /* 第六十九次 第 4 點：一個 字 一欄：英文 ➜ 正下方 中文（’m ’s ’re 黏 在 前一個 字 旁邊）*/
  '.lwg{display:inline-flex;flex-wrap:nowrap;align-items:flex-start}.lw,.law{display:inline-flex;flex-direction:column;align-items:center;margin:0 .14em;transition:transform .15s}.lw>b,.law>b{font-weight:700;white-space:nowrap;transition:color .15s,text-shadow .15s}' +
  '.lw>i,.law>i{font-style:normal;font-family:"PingFang TC","Microsoft JhengHei","Noto Sans TC",sans-serif;font-weight:700;white-space:nowrap;line-height:1.15;padding:0 .06em}' +
  '.lw>i{font-size:' + k('2.8vh', 19, 28) + ';color:#7A4A00}.lw.pre,.law.pre{margin-right:0}.lw.pre>b,.law.pre>b{align-self:flex-end}.lw.ct,.law.ct{margin-left:0}' +
  '.lw.spk{transform:scale(1.12)}.lw.spk>b{color:#C2410C;text-shadow:0 0 12px rgba(255,190,90,.9)}.lw.spk>i{color:#C2410C}' +
  '.lp{width:min(100%,' + k('58vh', 300, 640) + ');border-radius:20px;overflow:hidden;border:4px solid #4A79B5;background:#fff;box-shadow:0 8px 24px rgba(0,0,0,.4);line-height:0}.lp svg{display:block;width:100%;height:auto;border-radius:0}' +
  '@media (orientation:landscape){.lfm{flex-direction:row;align-items:center;justify-content:center;gap:' + k('2vw', 12, 28) + '}.lfm .lp{order:-1;flex:0 0 auto;width:' + k('46vw', 300, 640) + ';max-width:' + k('62vh', 280, 640) + '}.lfm .lbs{flex:1 1 0;min-width:0}}' +
  '.lpsv text{font-family:"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji","PingFang TC","Microsoft JhengHei",system-ui,sans-serif}.lpsv text.zt{font-family:Andika,"PingFang TC","Microsoft JhengHei","Noto Sans TC",system-ui,sans-serif}' +
  '.lpsv .e-fl{transform-box:fill-box;transform-origin:50% 100%;animation:eFl .5s ease-in-out infinite alternate}@keyframes eFl{to{transform:scaleY(1.25) scaleX(.85)}}' +
  '.lpsv .e-b{opacity:0}.on2>.lpsv .e-b,.on2 .lpsv .e-b{opacity:1;transition:opacity .25s}.lfsp .lpsv .e-b{opacity:1}.on2 .lpsv .e-q{opacity:0;transition:opacity .2s}' +
  '.lpsv .e-in{transform-box:fill-box;transform-origin:center}.on2>.lpsv .e-in{animation:eIn .55s cubic-bezier(.2,1.6,.4,1) both}@keyframes eIn{from{transform:scale(.1)}to{transform:none}}' +
  '.lpsv .e-glow{animation:eGlow 1.1s ease-in-out infinite}@keyframes eGlow{50%{stroke-width:5}}' +
  '.lpsv .e-bob{transform-box:fill-box;transform-origin:center;animation:eBob 1.6s ease-in-out infinite}.lpsv .e-d2{animation-delay:.5s}@keyframes eBob{50%{transform:translateY(-4px)}}' +
  '.lpsv .e-ask{animation:eBob 1.2s ease-in-out infinite}.lpsv .e-thk{transform-box:fill-box;transform-origin:0 100%;animation:lfPop .5s .2s both}' +
  '.lpsv .e-wave{transform-box:fill-box;transform-origin:20% 90%;animation:eWave .6s ease-in-out infinite alternate}@keyframes eWave{from{transform:rotate(-14deg)}to{transform:rotate(14deg)}}' +
  '.lpsv .e-walk{animation:eWalk 1.8s ease-out both}@keyframes eWalk{from{transform:translateX(40px);opacity:0}to{transform:none;opacity:1}}' +
  '.lpsv .e-give{animation:eGive 2.2s ease-in-out infinite}@keyframes eGive{0%,15%{transform:translateX(0)}60%,100%{transform:translateX(54px)}}' +
  '.lpsv .e-fly{transform-box:fill-box;transform-origin:center;animation:eFly 2.4s ease-in-out infinite}@keyframes eFly{0%,100%{transform:translate(0,0)}50%{transform:translate(-14px,-6px)}}' +
  '.lpsv .e-dangle{transform-box:fill-box;transform-origin:50% 0;animation:eDan 1.8s ease-in-out infinite}@keyframes eDan{50%{transform:translateY(6px)}}' +
  '.lpsv .e-glowp{transform-box:fill-box;transform-origin:center;animation:eGp 1.4s ease-in-out infinite}@keyframes eGp{50%{transform:scale(1.12)}}' +
  '.lfu{visibility:hidden;opacity:0;transform:translateY(10px);transition:opacity .35s,transform .35s;background:rgba(255,255,255,.08);border:3px solid #5EC8FF;border-radius:18px;padding:4px 12px 8px}' +
  '.lfu.in{visibility:visible;opacity:1;transform:none}.lfuh{font-size:' + k('2.8vh', 20, 28) + ';font-weight:800;color:#9FF0B5;margin-bottom:2px}' +
  '.lfas{display:flex;flex-wrap:wrap;justify-content:center;gap:6px 22px}.lfa{display:flex;align-items:center;gap:8px;text-align:left}' +
  '.lfae{display:flex;flex-wrap:wrap;align-items:flex-start;row-gap:.1em;font-family:Andika,sans-serif;font-size:' + k('3.8vh', 24, 40) + ';color:#fff;line-height:1.12}.lfae .law{margin:0 .12em}.lfae .law.pre{margin-right:0}.lfae .law.ct{margin-left:0}' +
  '.law>i{font-size:' + k('2.3vh', 18, 24) + ';color:#FFE48A}.lfaz{display:block;font-style:normal;font-size:' + k('2.4vh', 18, 26) + ';font-weight:700;color:#BFE6FF;margin-top:2px}' +
  '.lfem{font-size:' + k('5.4vh', 32, 54) + ';line-height:1}.lfmini{display:inline-block;width:' + k('12vh', 80, 130) + ';border-radius:10px;overflow:hidden;background:#fff;line-height:0}.lfmini svg{display:block;width:100%;height:auto}' +
  '.lff{display:flex;justify-content:center;gap:16px;flex-wrap:wrap}' +
  '.lfre,.lfgo,.lfps{position:relative;overflow:hidden;min-height:64px;padding:0 30px;font:inherit;font-size:' + k('3.4vh', 24, 34) + ';font-weight:800;border-radius:18px;cursor:pointer}' +
  '.lfps{border:4px solid #FFD54A;background:#3A2E05;color:#FFE07A}.lfps.on{background:#FFD54A;color:#2A1E00;box-shadow:0 0 0 6px rgba(255,213,74,.35)}' +
  '.lfre{border:4px solid #9FD6FF;background:#0E2A44;color:#CFEFFF}.lfgo{border:4px solid #B6FFCB;background:#15703A;color:#fff;min-width:' + k('30vh', 220, 300) + '}' +
  '.lfgo b{position:relative}.lfbar{position:absolute;left:0;top:0;bottom:0;width:100%;background:linear-gradient(#5BE38A,#22A84F);transform-origin:left;transform:scaleX(0)}' +
  '.lfgo:disabled,.lfre:disabled,.lfps:disabled{opacity:.45;cursor:default}@keyframes lfBar{from{transform:scaleX(1)}to{transform:scaleX(0)}}' +
  /* 答錯 綠底頁 的 小 條 */
  '.lfst{display:flex;align-items:center;justify-content:center;gap:14px;margin:8px auto 2px;padding:6px 14px;max-width:min(96%,860px);background:#fff;border:3px solid #FFD54A;border-radius:16px;color:#1B1300;text-align:left}' +
  '.lfsp{flex:0 0 auto;width:clamp(120px,22vh,220px);border-radius:10px;overflow:hidden;line-height:0;border:2px solid #4A79B5}.lfsp svg{display:block;width:100%;height:auto}' +
  '.lfsx{display:flex;flex-direction:column;gap:2px}.lfsx small{font-size:clamp(16px,2.2vh,22px);font-weight:700;color:#1E5A8A}.lfsx b{font-size:clamp(22px,3.4vh,34px);font-weight:800;line-height:1.25}' +
  '.f1 .lfsp{width:clamp(100px,17vh,170px)}.f2 .lfsp{width:clamp(90px,13vh,140px)}.f2 .lfsx b{font-size:clamp(20px,2.8vh,28px)}.f3 .lfsp{width:clamp(90px,11vh,130px)}.f3 .lfsx b{font-size:clamp(19px,2.5vh,26px)}.f3 .lfst{margin-top:2px;padding:4px 10px}' +
  '#lfrv{position:fixed;inset:0;z-index:9200;overflow:auto;background:#0B1B33;color:#fff;padding:12px 16px 40px}.lfrvh{font-size:22px;font-weight:700;color:#FFE07A;margin:4px 0 12px}' +
  '.lfrvr{display:flex;align-items:center;gap:14px;flex-wrap:wrap;padding:8px 0;border-bottom:1px solid #27466F}.lfrvr button{min-width:64px;min-height:56px;font-size:26px;border-radius:14px;border:3px solid #B6FFCB;background:#15703A;color:#fff;cursor:pointer}' +
  '.lfrvr>span{display:flex;flex-direction:column;flex:1 1 280px}.lfrvr b{font-family:Andika,sans-serif;font-size:26px}.lfrvr i{font-style:normal;font-size:20px;color:#9FD6FF}.lfrvr .lfst{margin:0;flex:0 1 520px}' +
  '@media (prefers-reduced-motion:reduce){#lifev *,.lfst *{animation:none!important}.lfbar{transform:scaleX(0)}}';
module.exports = { css: CSS, js: 'var LPIC=(' + PICSRC.toString() + ')();var LIFE=(' + LIFESRC.toString() + ')();', data, table, sit, pic };
