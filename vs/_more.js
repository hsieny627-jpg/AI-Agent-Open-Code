/* vs/_more.js — ⚔️ 左右 對戰：更多 主題（2026-12-03 第六十九次 第 1 點）
 * 老師：「左右對戰 套用 所有 題目，包括 25 題 闖關；請 優先 處理：三年級 第三、四課、四年級 第三、四課、期末 25 題 闖關、自然發音 Phonics Master 的 全部 題目」
 * ➜ 這 一次 做（只 用 看得到 的 四選一；🎧 聽力 題 兩 人 一台 同時 放 聲音 會 互相 干擾 ＝ 不 放，問 老師）：
 *   三年級 第三、四課（g3l34 的 25 題 闖關 題庫：A 看圖選句子、C B 怎麼 回答、D A 問 什麼、E 縮寫、F 哪一句 正確）
 *   四年級 第三、四課（四年級 期末 題庫 裡 Topic 2 My Home 的 題目）
 *   期末 25 題 闖關（三年級 🌱 皮克敏、⚔️ 擂台；四年級 💬 聊天室、🧩 對話 工廠、✅ 快問快答、🪤 陷阱）
 *   自然發音（🖼️ 看字 找圖、📘 課本 單字 找圖、🏁 CVC 25 題 闖關 的 看字 題）
 * 每 一題：題目 HTML（t）、選項（o，o[0] ＝ 正解）、答對頁／答錯頁 一行 一句（gl：每 一個 英文 字 正下方 中文、? 下面「嗎」緊靠、唸到 哪 亮到 哪、預錄 語音）。
 * 成績 ＝ g年級gm_vs-x原本題庫_主題（例 g3gm_vs-xl34-x25_a），第幾題 ＝ 原本 題庫 的 第幾題 ➜ 老師看板 bankOf 自動 用 原本 題庫。
 * 語音 找不到、逐字 中文 空白 ＝ build 失敗（不 用 機器 聲音、不 放 空白 中文）。 */
const fs = require('fs'), path = require('path'), vm = require('vm'), ROOT = path.join(__dirname, '..');
const akey = s => String(s).replace(/[’]/g, "'").replace(/\s+/g, ' ').trim().toLowerCase();
const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const ERR = [];
/* ── 語音：網站 已經 有 的 預錄 檔（聲音 ＝ m: 男聲；找不到 男聲 ＝ 用 同 一句 女聲，跟 原本 遊戲 一樣）── */
const ADIR = ['review2/audio', 'review2/st', 'g3l3/audio', 'g3l34/audio', 'g3mid/audio', 'midterm/audio', 'midterm/audio/s', 'sentences/audio', 'G3 - L1 + L2/audio', 'g4l34/audio', 'review2/ss', 'g3l3/b1/audio', 'g3l3/b2/audio', 'g3l3/b3/audio', 'g3l3/b4/audio', 'g3l3/b5/audio', 'g3l3/b6/audio', 'g3sent/audio', 'g4sent/audio'];
const AM = ADIR.map(d => { const f = path.join(ROOT, d, 'aud.js'); return [d, fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8').match(/=(\{.*\})/s)[1]) : {}]; });
function aud(text, v, pref) { const k = akey(text), ks = v ? [v + ':' + k, k] : [k, 'm:' + k], L = pref ? AM.filter(x => x[0] === pref).concat(AM.filter(x => x[0] !== pref)) : AM;
  for (const kk of ks) for (const [d, m] of L) if (m[kk] && fs.existsSync(path.join(ROOT, d, m[kk][0]))) return ['../' + d.split(' ').join('%20') + '/' + m[kk][0], m[kk][1]];
  ERR.push('沒有 語音：' + text); return null; }
/* ── 逐字 中文 ── */
const NAMES = /^(Olivia|Brian|Simon|Hannah|Vivian|Ethan|Kyle|Fiona|Rosa|Ricky|Gina|Andy|Judy|Kevin|Nancy|Victor|Mike|Owen|Ken|Emma)$/;
function glossLine(en, D, PHR, opt) { opt = opt || {}; const out = [], s = en.replace(/’/g, "'");
  const re = new RegExp((PHR.length ? PHR.map(p => p.replace(/[-?]/g, '\\$&')).join('|') + '|' : '') + "[A-Za-z]+(?:-[A-Za-z]+)*(?:'(?:s|m|re|t))?|[.,?!]", 'gi'); let m, first = true;
  while ((m = re.exec(s))) { let w = m[0]; const lo = w.toLowerCase();
    if (/^[.,!]$/.test(w) || (w === '?' && !opt.q)) { if (out.length) out[out.length - 1][0] += w; continue; }
    if (w === '?') { out.push(['?', '嗎', 1]); continue; }
    const ph = PHR.find(p => p.toLowerCase() === lo);
    if (ph) { out.push([w, D[ph.toLowerCase()]]); first = false; continue; }
    const c = /^([A-Za-z]+)'(s|m|re)$/.exec(w), parts = c && !/^let$/i.test(c[1]) ? [c[1], "'" + c[2]] : [w];
    parts.forEach(p => { const k = p.toLowerCase(); let z = (opt.ov && opt.ov[k]) || (first && D['^' + k]) || D[k];
      if (z === undefined && NAMES.test(p)) z = '（名字）';
      if (z === undefined || z === '') ERR.push('沒有 中文：' + p + '（' + en + '）');
      out.push([p.replace(/'/g, '’'), z || '']); first = false; }); }
  return out; }
const flat = gl => [].concat(...gl.map(l => l.t.map(x => [x[0], x[1]])));
const qMark = en => /^(Are|Is|Am)\b/.test(en);   /* 老師 PPT：Are you tired? 的 ? 下面 寫「嗎」*/

/* ══ 三年級（第三、四課＋期末）的 字典：照 老師 PPT（g3l34）＋三年級 複習 的 字 ══ */
const G3D = { i: '我', you: '你', he: '他', she: '她', it: '它', we: '我們', am: '是', is: '是', are: '是', "'m": '是', "'re": '是', "'s": '是',
  short: '矮的', tall: '高的', strong: '強壯的', thin: '瘦的', tired: '疲累的', angry: '生氣的', happy: '快樂的', sad: '難過的',
  yes: '是的', no: '不', not: '不', how: '問程度', fine: '很好的', ok: '還好的', good: '好的', job: '工作', try: '試', again: '再一次', what: '什麼',
  hi: '嗨', thank: '謝謝', oh: '噢', "can't": '不能', find: '找到', my: '我的', cat: '貓', "don't be": '別', '^can': '能', can: '可以', help: '幫', me: '我',
  look: '看', merry: '快樂的', christmas: '耶誕節', wow: '哇', hungry: '餓的', this: '這個', 'how old': '幾歲', 'years old': '歲', nine: '九', eight: '八', ten: '十',
  your: '你的', name: '名字', "let's": '讓我們', make: '做', a: '一個', gift: '禮物' };
const G3P = ["don't be", 'how old', 'years old'];
const g3ov = en => { const ov = {}; if (/\bcan you\b/i.test(en)) ov.can = '能'; if (/^OK[.!]/.test(en)) ov.ok = '好'; return ov; };

/* ══ 四年級（Topic 2 My Home＋萬聖節）的 字典：照 期末 解碼 秘笈（in ＝ 在、the kitchen ＝ 廚房、Do ＝ 嗎、have ＝ 養、a ＝ 一隻）══ */
const G4D = { where: '哪裡', are: '是', is: '是', "'s": '是', "'m": '是', "'re": '是', you: '你', i: '我', in: '在', she: '她', he: '他', it: '它', your: '你的', my: '我的',
  mom: '媽媽', dad: '爸爸', 'the living room': '客廳', 'the dining room': '飯廳', 'the kitchen': '廚房', 'the bathroom': '浴室', 'the bedroom': '臥室', bedroom: '臥室', 'the cat': '貓',
  '^do': '嗎', do: '有', have: '養', a: '一隻', "don't": '沒有', "isn't": '不是', yes: '是的', no: '不', please: '請', 'help yourself': '自便', thank: '謝謝', welcome: '歡迎', 'come in': '進來',
  'good afternoon': '午安', 'trick or treat': '不給糖就搗蛋', happy: '快樂的', halloween: '萬聖節', "let's": '讓我們', go: '去', 'trick-or-treating': '要糖果', ok: '好', cool: '超酷的', robot: '機器人',
  'tea time': '下午茶時間', hi: '嗨', name: '名字', his: '他的', her: '她的', grandma: '奶奶', grandpa: '爺爺', not: '不', 'the turtle': '烏龜', bird: '鳥', rabbit: '兔子', turtle: '烏龜', cat: '貓', dog: '狗', fish: '魚' };
const G4P = ['the living room', 'the dining room', 'the kitchen', 'the bathroom', 'the bedroom', 'the cat', 'help yourself', 'come in', 'good afternoon', 'trick or treat', 'tea time'];
function g4ov(en, fz) { const ov = {};
  [['brother', '哥哥', '弟弟'], ['sister', '姊姊', '妹妹'], ['grandma', '奶奶', '外婆'], ['grandpa', '爺爺', '外公']].forEach(([w, a, b]) => { ov[w] = fz.indexOf(b) >= 0 ? b : a; });
  if (/cool robot/i.test(en)) ov.a = '一個';
  if (/a fish/i.test(en)) ov.a = '一條';
  if (/the cat\?|bird\? .*It's|It's in my/i.test(en)) ov.it = '牠';
  return ov; }

/* ── 一行 ➜ {au, t} ── */
const line = (en, v, D, P, pref, ov) => ({ au: aud(en, v, pref), t: glossLine(en, D, P, { q: qMark(en), ov }) });
const mk = (o) => { o.ag = flat(o.gl); o.au = o.gl[0].au ? o.gl[0].au[0] : ''; o.h = o.o.map((x, j) => j ? o.why : ''); delete o.why; return o; };
const dlgHTML = L => '<div class="vdl">' + L.map(([who, h]) => '<div class="' + who + '"><b>' + who + '</b><span>' + h + '</span></div>').join('') + '</div>';
const ZYCSS = '.vo.zy .vb{font-size:clamp(24px,4vh,40px);padding-left:40px}.vzy{display:inline-flex;gap:.12em;flex-wrap:wrap}.vzy>span{display:inline-flex;flex-direction:column;align-items:center;line-height:1}.vzy b{position:relative;font-family:"Noto Sans TC",sans-serif;font-weight:900;border-radius:.25em;padding:.06em .18em;background:#90C2E7;color:#12213A}.vzy .zv b{background:#F4A69E}.vzy sup{font-size:max(14px,.5em);position:absolute;top:0;right:-.1em}.vzy small{font-size:max(14px,.5em);margin-top:.15em;color:#fff;font-family:system-ui,sans-serif}.vlsn{font-size:clamp(34px,6vh,60px);letter-spacing:.3em}';
const BL = '<u class="vbl"></u>', blank = s => esc(s).replace(/_{2,}/g, BL);

/* ════ 1 三年級 第三、四課（g3l34 25 題 闖關 題庫）════ */
function g3l34() { const html = fs.readFileSync(path.join(ROOT, 'g3l34', 'index.html'), 'utf8');
  const QB = JSON.parse(html.match(/,QB=(\{.*?\}),QUOTA=/s)[1]), ART = require('../g3mid/_fin_art.js');
  const out = { A: [], CD: [], EF: [] };
  ['A', 'C', 'D', 'E', 'F'].forEach(ty => (QB[ty] || []).forEach(q => {
    const pic = q.pic && ART.SCENE[q.pic] ? '<div class="vpic"><svg class="scv" viewBox="0 0 200 130">' + ART.SCENE[q.pic] + '</svg></div>' : '';
    const dl = q.dlg ? dlgHTML(q.dlg.map(d => [d[0], d[1] === '____' ? BL : esc(d[1])])) : '';
    const gl = q.ft.map(r => ({ au: aud(r.en, r.v, 'g3l34/audio'), t: r.t.reduce((a, t) => { if (t.p) { if (t.z) a.push([t.p, t.z, 1]); else if (a.length) a[a.length - 1][0] += t.p; } else a.push([t.e, t.z]); return a; }, []) }));
    const o = mk({ t: '<div class="vask">' + esc(q.ask) + '</div>' + pic + dl + (q.q ? '<div class="vqq">' + esc(q.q) + '</div>' : ''), o: q.o.map(esc), ot: q.o, gl, az: q.fz, ae: q.fe, why: q.why, i: q.n });
    out[ty === 'A' ? 'A' : ty === 'E' || ty === 'F' ? 'EF' : 'CD'].push(o); }));
  return { css: ART.CSS, out }; }


/* ════ 1b 三年級 第三課（g3l3，2026-12-07 第七十八次）：照 學習 順序（f ＝ 題型：U 主詞 ➜ N am/is/are ➜ E 縮寫 ➜ L/B/P/S 句子 ➜ W 書寫）════
 * 聽力 題（ls）：2026-12-29 老師 訊息 140～142 ＝ 兩邊 題目 一定 不同、一次 一個 人 聽（_vs.js listen）；圖 選項 ＝ SVG。三、四年級 的 班 都 有（老師：任何 年級 都 可以 玩）。 */
function g3l3() { const html = fs.readFileSync(path.join(ROOT, 'g3l3', 'index.html'), 'utf8');
  const QB = JSON.parse(html.match(/,QB=(\{.*?\}),QUOTA=/s)[1]), ART = require('../g3l3/_art.js'), out = {};
  const svg = k => '<svg class="scv" viewBox="0 0 200 130">' + ART.SCENE[k] + '</svg>';
  Object.keys(QB).forEach(ty => QB[ty].forEach(q => {
    const gl = q.ft.map(r => ({ au: aud(r.en, r.v, 'g3l3/audio'), t: r.t.reduce((a, t) => { if (t.p) { if (t.z) a.push([t.p, t.z, 1]); else if (a.length) a[a.length - 1][0] += t.p; } else a.push([t.e, t.z]); return a; }, []) }));
    if (q.dec) { const dg = Object.assign(decRow(q.dec), { ans: q.ans, pool: q.pool });
      (out.G = out.G || []).push(Object.assign(mk({ t: '<div class="vask">🔓 拖 中文 方塊 ➜ 放到 英文 字 的 正下方</div>', dg, o: [q.ans.join(' '), '（放錯 了）'], ot: [q.ans.join(' '), '（放錯 了）'], gl, az: q.fz, ae: q.fe, why: q.why, i: q.n }), { f: ty })); return; }
    const pic = q.pic ? '<div class="vpic">' + svg(q.pic) + '</div>' : '';
    const o = mk({ t: '<div class="vask">' + esc(q.ask) + '</div>' + pic + (q.lis ? '<div class="vlsn">🔊 🔊</div>' : '') + (q.q ? '<div class="vqq">' + blank(q.q) + '</div>' : ''),
      o: q.pics ? q.o.map(k => '<span class="vpo">' + svg(k) + '</span>') : q.o.map(esc), ot: q.pics ? q.o.map(k => ART.LABEL[k] || k) : q.o, gl, az: q.fz, ae: q.lis ? q.lis.replace(/'/g, '’') : q.fe, why: q.why, i: q.n });
    if (q.lis) { o.ls = 1; const a = aud(q.lis, q.lv || '', 'g3l3/audio'); if (a) o.au = a[0]; }
    o.f = ty; (out[ty] = out[ty] || []).push(o); }));
  return out; }
/* ════ 1c 三年級 第三課〔基本〕6 個 主題（g3l3/b1～b6，2026-12-13 第一百一十七次）════
 * 老師 Q3 乙：⚔️ 只 放 選擇題＋解碼 ➜ 書寫（hw）、說（spk）、拼寫（spc）、排 句子（ord）、打字（typ）的 題 換 成 同 一句 的 選擇題（題目 用 q.vask、選項 q.o）。
 * 照 主題 裡 的 題目 順序（seq：一題 一個 題型），圖 ＝ g3l3/b/_art.json。 */
function g3l3b(n) { const dir = 'g3l3/b' + n, html = fs.readFileSync(path.join(ROOT, dir, 'index.html'), 'utf8');
  const QB = JSON.parse(html.match(/,QB=(\{.*?\}),QUOTA=/s)[1]), ART = JSON.parse(fs.readFileSync(path.join(ROOT, 'g3l3', 'b', '_art.json'), 'utf8')), all = [];
  const svg = k => { if (!ART.SCENE[k]) ERR.push('g3l3b 沒有 圖：' + k); return '<svg class="scv" viewBox="0 0 200 130">' + ART.SCENE[k] + '</svg>'; };
  Object.keys(QB).forEach(ty => QB[ty].forEach(q => {
    const gl = q.ft.map(r => ({ au: aud(r.en, r.v, dir + '/audio'), t: r.t.reduce((a, t) => { if (t.p) { if (t.z) a.push([t.p, t.z, 1]); else if (a.length) a[a.length - 1][0] += t.p; } else a.push([t.e, t.z]); return a; }, []) }));
    const pic = q.pic ? '<div class="vpic">' + svg(q.pic) + '</div>' : '', lis = q.lis || q.lisu;
    const o = mk({ t: '<div class="vask">' + esc(q.vask || q.ask) + '</div>' + (q.psg ? '<div class="vqq" style="font-size:.8em;text-align:left">' + esc(q.psg) + '</div>' : '') + pic + (lis ? '<div class="vlsn">🔊 🔊</div>' : '') + (q.q ? '<div class="vqq">' + blank(q.q) + '</div>' : ''),
      o: q.pics ? q.o.map(k => '<span class="vpo">' + svg(k) + '</span>') : q.o.map(esc), ot: q.pics ? q.o.map(k => ART.LABEL[k] || k) : q.o, gl, az: q.fz, ae: q.lis ? q.lis.replace(/'/g, '’') : q.fe, why: q.why, i: q.n });
    if (q.lis) { o.ls = 1; const a = aud(q.lis, q.lv || '', dir + '/audio'); if (a) o.au = a[0]; }
    if (q.lisu) { o.ls = 1; if (!fs.existsSync(path.join(ROOT, q.vau))) ERR.push('沒有 聲音：' + q.vau); o.au = '../' + q.vau; }
    o.f = ty; o.n = q.n; all.push(o); }));
  all.sort((a, b) => a.n - b.n); return { qs: all, seq: all.map(x => x.f) }; }
/* ════ 2 三年級 期末（🌱 q7、⚔️ q8）════ */
function g3fin() { const F = require('../g3mid/_data.js').FIN, IX = {}; F.XORDF.forEach(([id, j], i) => { IX[id + ':' + j] = i; }); const out = { q7: [], q8: [] };
  F.XF.q7.forEach((c, j) => { if (c.off) return; const L = [line(c.en, '', G3D, G3P, 'g3mid/audio', g3ov(c.en))];
    out.q7.push(mk({ t: '<div class="vask">🌱 選 一個 字 放進 空格</div><div class="vqq">' + blank(c.s) + '</div>', o: c.o.map(esc), ot: c.o, gl: L, az: c.zh, ae: c.en, why: c.s.replace(/_{2,}/, c.o[0]) + '（' + c.zh + '）', i: IX['q7:' + j] })); });
  F.XF.q8.forEach((c, j) => { if (c.off) return; const A = c.rev ? c.o[0] : c.a, B = c.rev ? c.b : c.o[0], L = [line(A, '', G3D, G3P, 'g3mid/audio', g3ov(A)), line(B, 'm', G3D, G3P, 'g3mid/audio', g3ov(B))];
    out.q8.push(mk({ t: '<div class="vask">⚔️ ' + (c.rev ? 'A 問 了 什麼？' : 'B 要 怎麼 回答？') + '</div>' + dlgHTML(c.rev ? [['A', BL], ['B', esc(c.b)]] : [['A', esc(c.a)], ['B', BL]]), o: c.o.map(esc), ot: c.o, gl: L, az: c.zh, ae: c.en, why: c.en, i: IX['q8:' + j] })); });
  return out; }

/* ════ 3 四年級 期末（💬 m6、🧩 m10、✅ m11、🪤 m12）＋第三、四課 ════ */
function g4fin() { const MT = require('../midterm/_data.js'), F = MT.FIN4, IX = {}; F.XORDF.forEach(([id, j], i) => { IX[id + ':' + j] = i; });
  const picE = p => { if (!p) return ''; let m = /^h:(\w+)$/.exec(p); if (m) return F.HAL[m[1]][0]; m = /^(\w+)([@#])(\w+)$/.exec(p); if (m) return MT.WHO[m[1]][0] + (m[2] === '@' ? F.ROOM[m[3]][0] : F.PET[m[3]][0]); return ''; };
  const out = { m6: [], m10: [], m11: [], m12: [] }, les = {};
  ['m6', 'm10', 'm11', 'm12'].forEach(id => F.XBF[id].forEach((c, j) => { if (c.off) return;
    const L = c.fs.map(([v, t]) => line(t, /^M/.test(v) ? '' : v, G4D, G4P, 'midterm/audio', g4ov(t, c.fz)));
    const pe = picE(c.pic), pic = pe ? '<div class="vpic"><span class="vem">' + pe + '</span></div>' : '';
    let t;
    if (id === 'm6') t = '<div class="vask">💬 ' + (c.chat === 'A' ? 'B 要 怎麼 回答？' : 'A 說 了 什麼？') + '</div>' + dlgHTML(c.chat === 'A' ? [['A', esc(c.line)], ['B', BL]] : [['A', BL], ['B', esc(c.line)]]);
    else if (id === 'm11') t = '<div class="vask">✅ 看 圖 回答</div>' + pic + '<div class="vqq">' + esc(c.line) + '</div>';
    else if (id === 'm10' && c.lab) { const S = []; for (let k = 0; k < c.lab.length; k += 2) S.push([c.lab[k][1], c.lab[k + 1][1]]);
      const bl = c.blank.split(/\s*\b[AB]:\s*/).filter(x => x); t = '<div class="vask">🧩 選 一個 字 放進 空格</div>' + pic + dlgHTML(S.map((s, k) => [s[0], blank(bl[k] || s[1])])); }
    else t = '<div class="vask">' + (id === 'm10' ? '🧩' : '🪤') + ' 選 一個 字 放進 空格</div>' + pic + '<div class="vqq">' + blank(c.blank) + '</div>';
    const o = mk({ t, o: c.o.map(esc), ot: c.o, gl: L, az: c.fz, ae: c.fe || c.ae, why: c.h || c.tip || c.z || c.fz, i: IX[id + ':' + j] });
    out[id].push(o);
    const e = c.fe || c.ae, lz = /\b(Where|in the|bedroom|kitchen|bathroom)\b/i.test(e) && !/\bhave\b/.test(e) ? 3 : /\b(have|don't)\b/i.test(e) ? 4 : /tea time|help yourself|Welcome|Good afternoon/i.test(e) ? 0 : -1;
    if (lz >= 0) (les[lz] = les[lz] || []).push(o); }));
  return { out, les }; }

/* ════ 4 自然發音（看字 的 題）════ */
function phon() { const PH = require('../phonics/_ph.js'), W = require('../phonics/_words.js'), PSE = require('../phonics/_pseudo.json'), BK = require('../phonics/_book.js');
  const SVG = vm.runInNewContext('(' + fs.readFileSync(path.join(ROOT, 'phonics', '_games.js'), 'utf8').match(/^const SVG=(\{[\s\S]*?'\});?\s*$/m)[1] + ')');
  const VO = { a: PH.VLIST[0], e: PH.VLIST[1], i: PH.VLIST[2], o: PH.VLIST[3], u: PH.VLIST[4] };
  const parts = w => { const m = /^(qu|[a-z])([aeiou])(ck|[a-z])$/.exec(w); return m ? { i: m[1], v: m[2], e: m[3] } : null; };
  const ITEMS = W.map(x => x[0]).concat(PSE.map(x => x[0])), BWL = []; BK.topics.forEach(t => t.ls.forEach(l => l.w.forEach(w => BWL.push(w))));
  let seed = 69; const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  const wd = w => { const p = parts(w); return '<div class="vword">' + (p ? esc(p.i) + '<i>' + p.v + '</i>' + esc(p.e) : esc(w)) + '</div>'; };
  const icon = ic => ic.indexOf('svg:') === 0 ? SVG[ic.slice(4)].replace(/width="[^"]*" height="[^"]*"/, '') : ic;
  const pic = [], bkp = [];
  W.forEach(([w, zh, em], wi) => { const p = parts(w);
    const one = W.filter(x => x[2] !== em && x[0] !== w && (q => q && [q.i === p.i, q.v === p.v, q.e === p.e].filter(Boolean).length === 2)(parts(x[0])));
    const same = W.filter(x => x[2] !== em && x[0] !== w && one.indexOf(x) < 0 && parts(x[0]).v === p.v);
    const pickN = (L, n) => { L = L.slice(); const r = []; while (L.length && r.length < n) r.push(L.splice(Math.floor(rnd() * L.length), 1)[0]); return r; };
    let d = pickN(one, 3); d = d.concat(pickN(same.filter(x => d.every(y => y[2] !== x[2])), 3 - d.length));
    const code = PH.code(p.i, VO[p.v], p.e);
    pic.push(mk({ t: '<div class="vask">👀 自己 唸 ➜ 選 對 的 圖</div>' + wd(w), o: [em].concat(d.map(x => x[2])), ot: [w].concat(d.map(x => x[0])), pk: 'emo', rec1: 1,
      gl: [{ au: ['../phonics/au/' + code + '.mp3', .9], t: [[w, zh + ' ' + em]] }], az: w + ' ＝ ' + zh, ae: w, why: w + ' ＝ ' + zh + ' ' + em, i: wi })); });
  BWL.forEach((w, bi) => { const x = BK.W[w], others = BWL.filter(y => y !== w && BK.W[y].ic !== x.ic && BK.W[y].zh !== x.zh);
    const sameT = others.filter(y => BK.topics.some(t => t.ls.some(l => l.w.indexOf(w) >= 0 && l.w.indexOf(y) >= 0)));
    const d = []; [sameT, others].forEach(L => { L = L.slice(); while (L.length && d.length < 3) { const y = L.splice(Math.floor(rnd() * L.length), 1)[0]; if (d.indexOf(y) < 0) d.push(y); } });
    const z = x.zh.replace(/ /g, '');
    bkp.push(mk({ t: '<div class="vask">👀 自己 唸 課本 的 字 ➜ 選 對 的 圖</div><div class="vword">' + esc(w) + '</div>', o: [w].concat(d).map(y => icon(BK.W[y].ic)), ot: [w].concat(d), pk: 'emo', rec1: 1,
      gl: [{ au: ['../phonics/au/bk_' + w.replace(/ /g, '_') + '.mp3', 1.1], t: [[w, z]] }], az: w + ' ＝ ' + z, ae: w, why: w + ' ＝ ' + z, i: bi })); });
  const c25 = pic.map(q => Object.assign({}, q)).concat(bkp.map(q => Object.assign({}, q, { i: ITEMS.length + q.i })));
  return { pic, bkp, c25 }; }


/* ════ 5 🎧 聽力（同 一句）＋🔤 自然發音 只 用 老師 准 的 考法（2026-12-03 第七十次）════
 * 老師：聽力 ＝ 兩邊 聽 **同 一句**（中間 一個 大 喇叭、唸 兩次），各自 選，選項 位置 不同；一回 最多 10 題。
 * 自然發音 嚴禁 考 意思（看字 找圖、中文 意思）➜ 只 用：(1) 聽 ➜ 選 對 的 字、(3) 聽 ➜ 選 字首／字中／字尾 字母；老師 試用 4：看字 選 音標。
 * (2) 聽 ➜ 選 聲音（選項 也 是 聲音，兩 人 一台 要 一個 一個 按 來 聽）、(4) 聽 ➜ 拼字（要 打字／拖曳）不 適合 兩 人 同時 搶答 ➜ 不 放 在 ⚔️（研究 ref/Phonics_四種考法_研究.md）。 */
const LB = {};   /* 老師看板 題庫：g年級gm_vs-代號 ➜ { name, qs } */
const ws = s => akey(s).replace(/[.,?!]/g, '').split(' ');
function wdist(a, b) { a = ws(a); b = ws(b); const d = []; for (let i = 0; i <= a.length; i++) { d[i] = [i]; for (let j = 1; j <= b.length; j++) d[i][j] = i ? Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)) : j; } return d[a.length][b.length]; }
function listenTopic(qs) { /* 這 一個 年級 所有 主題 裡「一句話、有 語音、有 逐字 中文」的 正確 答案 ＝ 聽力 句子 */
  const P = [], seen = new Set(), en = l => l.t.map(x => x[0]).join(' ').replace(/ ’/g, '’').replace(/ \?/g, '?'),
    addP = (e, l, az) => { const k = akey(e); if (!e || !l.au || /_/.test(e) || !/[㐀-鿿]/.test(az) || seen.has(k)) return; seen.add(k); P.push({ ae: e, gl: [l], az }); };
  qs.forEach(q => { if (q.pk) return;
    if (q.gl.length === 1) { if (!/[A-Z]:/.test(q.ae)) addP(q.ae.replace(/’/g, "'"), q.gl[0], q.az); return; }
    /* 對話 兩 行：整句 中文 照 ？。！ 切 開，行數 對得上 才 用 */
    const zz = String(q.az).replace(/([？。！])\s*/g, '$1\n').split('\n').map(x => x.trim()).filter(Boolean);
    if (zz.length === q.gl.length) q.gl.forEach((l, j) => addP(en(l).replace(/’/g, "'"), l, zz[j])); });
  const out = [];
  P.forEach(q => { const c = P.filter(x => x !== q && wdist(x.ae, q.ae) > 0).map(x => [wdist(x.ae, q.ae) + Math.abs(ws(x.ae).length - ws(q.ae).length) * .5, x]).sort((a, b) => a[0] - b[0]);
    const d = []; for (const [, x] of c) { if (d.length >= 3) break; if (d.every(y => akey(y.ae) !== akey(x.ae))) d.push(x); }
    if (d.length < 3 || wdist(d[0].ae, q.ae) > 2) return;   /* 相近 的 句子 不夠 ＝ 不 出 這 一題 */
    const diff = ws(q.ae).filter(w => d.some(x => ws(x.ae).indexOf(w) < 0));
    out.push(mk({ t: '<div class="vask">🎧 聽 中間 的 大 喇叭 ➜ 選 你 聽到 的 句子</div><div class="vlsn">🔊 🔊</div>', o: [q.ae].concat(d.map(x => x.ae)).map(esc), ot: [q.ae].concat(d.map(x => x.ae)), ls: 1,
      gl: q.gl, az: q.az, ae: q.ae, why: '再 聽 一次：' + q.ae + (diff.length ? '（注意 ' + diff.slice(0, 2).join('、') + '）' : ''), i: out.length })); });
  return out; }
function phonL() { const PH = require('../phonics/_ph.js'), W = require('../phonics/_words.js'), BK = require('../phonics/_book.js');
  const VO = { a: PH.VLIST[0], e: PH.VLIST[1], i: PH.VLIST[2], o: PH.VLIST[3], u: PH.VLIST[4] };
  const parts = w => { const m = /^(qu|[a-z])([aeiou])(ck|[a-z])$/.exec(w); return m ? { i: m[1], v: m[2], e: m[3] } : null; };
  let seed = 70; const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  const pickN = (L, n) => { L = L.slice(); const r = []; while (L.length && r.length < n) r.push(L.splice(Math.floor(rnd() * L.length), 1)[0]); return r; };
  const auOf = w => { const p = parts(w), f = PH.code(p.i, VO[p.v], p.e) + '.mp3'; if (!fs.existsSync(path.join(ROOT, 'phonics', 'au', f))) ERR.push('沒有 自然發音 語音：' + w); return '../phonics/au/' + f; };
  /* 容易 混 的 字母（同 一個 聲音 的 c／k／ck／q 不 放 在 一起）*/
  const CF = { b: 'pdvm', p: 'btfh', d: 'tbgn', t: 'dpkf', g: 'kdjb', c: 'gtpd', k: 'gtpd', m: 'nbwp', n: 'mldt', f: 'vhsp', v: 'fbwm', h: 'fwrl', s: 'fpth', z: 'jvdg', j: 'gzdy', l: 'nrdw', r: 'lwnh', w: 'vrhm', y: 'jwlh', x: 'tkpd', ck: 'gtpd', qu: 'gwth', a: 'eiou', e: 'aiou', i: 'eauo', o: 'auei', u: 'oaei' };
  const SAME = { c: 'kq', k: 'cq', ck: 'ckq' };
  /* 第七十四次（老師）：th（無聲）、s、z 只 差 這 一個 聲音 的 字 ＝ 不 同時 當 聽力 選項 */
  const TWN = x => String(x).replace(/th|ss|zz|s|z/g, '§'), TWC = (a, b) => a !== b && TWN(a) === TWN(b);
  /* 2026-12-11 第一百零五次 老師 字尾 甲：字尾 b／p、d／t、g／k（ck）雙胞胎 不 同時 當 聽力 選項（bad／bat、bag／back；ng／nk 不算）*/
  const VTN = x => String(x).replace(/(ck|[bdgpkt])$/, (m, c, o, s) => /n$/.test(s.slice(0, o)) && /[gk]/.test(m) ? m : ({ b: 'p', d: 't', g: 'k', ck: 'k' })[m] || m), VTW = (a, b) => a !== b && VTN(a) === VTN(b);
  const words = W.map(x => x[0]).filter(parts);
  const l1 = [], l3 = [], zp = [];
  words.forEach((w, wi) => { const p = parts(w), au = auOf(w), zh = W[wi][1];
    const one = words.filter(x => x !== w && !TWC(x, w) && !VTW(x, w) && (q => [q.i === p.i, q.v === p.v, q.e === p.e].filter(Boolean).length === 2)(parts(x)));
    const same = words.filter(x => x !== w && !TWC(x, w) && !VTW(x, w) && one.indexOf(x) < 0 && parts(x).v === p.v);
    let d = pickN(one, 3); d = d.concat(pickN(same, 3 - d.length));
    const G = [{ au: [au, .9], t: [[w, zh]] }];
    if (d.length === 3) l1.push(mk({ t: '<div class="vask">🎧 聽 ➜ 選 你 聽到 的 字</div><div class="vlsn">🔊 🔊</div>', o: [w].concat(d).map(esc), ot: [w].concat(d), ls: 1, gl: G, az: w + '（' + zh + '）', ae: w, why: '再 聽 一次：' + w, i: l1.length }));
    /* (3) 字首／字中／字尾 字母：一個 字 輪流 考 一個 位置 */
    const pos = ['i', 'v', 'e'][wi % 3], ans = p[pos], nm = { i: '字首', v: '字中', e: '字尾' }[pos];
    const cand = (CF[ans] || '').split('').filter(x => x !== ans && (SAME[ans] || '').indexOf(x) < 0 && !(pos === 'e' && (x === 'h' || VTW(x, ans))));
    if (pos === 'e') 'mnsdgtbx'.split('').forEach(x => { if (cand.length < 3 && x !== ans && cand.indexOf(x) < 0 && !VTW(x, ans)) cand.push(x); });   /* 第一百零五次：拿掉 雙胞胎 以後 不夠 3 個 ＝ 補 聽得 清楚 的（題號 不 變）*/
    const opts = [ans].concat(cand.slice(0, 3));
    const shown = (pos === 'i' ? '<u class="vbl"></u>' : esc(p.i)) + (pos === 'v' ? '<u class="vbl"></u>' : '<i>' + p.v + '</i>') + (pos === 'e' ? '<u class="vbl"></u>' : esc(p.e));
    if (opts.length === 4) l3.push(mk({ t: '<div class="vask">🎧 聽 ➜ 選 ' + nm + ' 的 字母</div><div class="vword">' + shown + '</div>', o: opts.map(esc), ot: opts, ls: 1, gl: G, az: w + '：' + nm + ' ＝ ' + ans, ae: w,
      why: w + ' 的 ' + nm + ' ＝ ' + ans, i: l3.length }));
    /* 看字 選 音標（雙語 注音 方塊＋下面 小 的 KK）*/
    const sym = (k, end) => { const kk = k === 'c' ? 'c_hard' : k === 'g' ? 'g_hard' : k; return (end && PH.CONS[kk + '_end']) || PH.CONS[kk] || PH.VOW[k]; };
    /* 2026-12-27：r ＝ ㄖㄨ 是一個聲音（一塊、下面一個 r）；以前拆成兩塊，第二塊下面多寫了「undefined」。說明的注音：小的先唸（cat ＝ ㄎ ㄝㄚ ㄊ、pig ＝ ㄆ 一ㄜ ㄍ），以前漏掉小的 */
    const cell = o => Array.isArray(o.zh) && !Array.isArray(o.kk) ? [o.zh.join('')] : [].concat(o.zh), zT = o => (o.sup && !/[〃~]/.test([].concat(o.sup).join('')) ? o.sup : '') + [].concat(o.zh).join('') + (o.sup === '~' ? '~' : '');
    const zyH = (i, v, e) => '<span class="vzy">' + [sym(i), PH.VOW[v], sym(e, 1)].map((o, j) => cell(o).map((z, n) => '<span class="' + (j === 1 ? 'zv' : 'zc') + '"><b>' + z + (n === 0 && o.sup && o.sup !== '〃' ? '<sup>' + o.sup + '</sup>' : '') + '</b><small>' + [].concat(o.kk)[n] + '</small></span>').join('')).join('') + '</span>';
    const zk = (i, v, e) => [sym(i), PH.VOW[v], sym(e, 1)].map(o => [].concat(o.zh).join('') + (o.sup || '') + [].concat(o.kk).join('')).join('|');
    const alts = [], seenZ = new Set([zk(p.i, p.v, p.e)]);
    [['v', 'eiou'], ['i', CF[p.i] || ''], ['e', CF[p.e] || ''], ['v', 'aeiou']].forEach(([ps, L]) => L.split('').forEach(x => { if (alts.length >= 3) return; const q = Object.assign({}, p, { [ps]: x });
      if (!sym(q.i) || !PH.VOW[q.v] || !sym(q.e, 1) || (SAME[p[ps]] || '').indexOf(x) >= 0) return; const k = zk(q.i, q.v, q.e); if (seenZ.has(k)) return; seenZ.add(k); alts.push(q); }));
    if (alts.length === 3 && sym(p.i) && sym(p.e, 1)) zp.push(mk({ t: '<div class="vask">👀 看 字 ➜ 選 對 的 音標</div><div class="vword">' + esc(p.i) + '<i>' + p.v + '</i>' + esc(p.e) + '</div>', o: [p].concat(alts).map(q => zyH(q.i, q.v, q.e)), ot: [p].concat(alts).map(q => q.i + q.v + q.e), pk: 'zy',
      gl: G, az: w + '（' + zh + '）：' + [sym(p.i), PH.VOW[p.v], sym(p.e, 1)].map(zT).join(' '), ae: w, why: '看 母音 ' + p.v + ' 和 頭、尾 的 字母', i: zp.length })); });
  /* 課本 的 字：聽 ➜ 選 字（錯 的 ＝ 課本 裡 長得 像 的 字）*/
  const BWL = []; BK.topics.forEach(t => t.ls.forEach(l => l.w.forEach(w => { if (BWL.indexOf(w) < 0) BWL.push(w); })));
  const near = (a, b) => { let n = 0; for (let k = 0; k < Math.max(a.length, b.length); k++) if (a[k] !== b[k]) n++; return n + Math.abs(a.length - b.length); };
  const bk = [];
  BWL.forEach(w => { const f = 'bk_' + w.replace(/ /g, '_') + '.mp3'; if (!fs.existsSync(path.join(ROOT, 'phonics', 'au', f))) return;
    const d = BWL.filter(y => y !== w && !TWC(y, w)).map(y => [near(w, y) + (y[0] === w[0] ? -1 : 0), y]).sort((a, b) => a[0] - b[0]).slice(0, 3).map(x => x[1]);
    bk.push(mk({ t: '<div class="vask">🎧 聽 ➜ 選 你 聽到 的 課本 單字</div><div class="vlsn">🔊 🔊</div>', o: [w].concat(d).map(esc), ot: [w].concat(d), ls: 1, gl: [{ au: ['../phonics/au/' + f, 1.1], t: [[w, BK.W[w].zh.replace(/ /g, '')]] }],
      az: w + '（' + BK.W[w].zh.replace(/ /g, '') + '）', ae: w, why: '再 聽 一次：' + w, i: bk.length })); });
  return { l1, l3, zp, bk }; }
/* ════ 6 🔓 拖曳 解碼（三、四年級 第三、四課 25 題 闖關 的 解碼 題）＋📖 短文（四年級；2026-12-03 第七十一次）════
 * 拖曳：左右 各自 一塊（自己 的 英文 句子、自己 的 中文 方塊）；o[0] ＝ 正確 的 中文 順序（老師看板 用），o[1] ＝ 放錯。
 * 短文：課本 Review 2 的 題型「讀 一小段 ➜ 回答」，短文 是 網站 自己 寫 的（g4l34/_psg.json：Leo、Nina、Ken…，不 照 抄 課本）。 */
const decRow = r => ({ w: r.t.reduce((a, t) => { if (t.p && t.z) a.push([t.p, 1]); else if (t.p) { if (a.length) a[a.length - 1][0] += t.p; else a.push([t.p, 0]); } else a.push([t.e, t.z ? 1 : 0]); return a; }, []) });
function dragTopic(dir, pref, ART) { const html = fs.readFileSync(path.join(ROOT, dir, 'index.html'), 'utf8'), QB = JSON.parse(html.match(/,QB=(\{.*?\}),QUOTA=/s)[1]);
  return [].concat(...Object.keys(QB).map(k => QB[k])).filter(q => q.dec).map(q => { const gl = q.ft.map(r => ({ au: aud(r.en, r.v, pref), t: r.t.reduce((a, t) => { if (t.p) { if (t.z) a.push([t.p, t.z, 1]); else if (a.length) a[a.length - 1][0] += t.p; } else a.push([t.e, t.z]); return a; }, []) }));
    const dg = Object.assign(decRow(q.dec), { ans: q.ans, pool: q.pool });
    if (dg.w.filter(w => w[1]).length !== q.ans.length) ERR.push(dir + ' 解碼 空格 數 不對：' + q.dec.en);
    return mk({ t: '<div class="vask">🔓 拖 中文 方塊 ➜ 放到 英文 字 的 正下方</div>', dg, o: [q.ans.join(' '), '（放錯 了）'], ot: [q.ans.join(' '), '（放錯 了）'], gl, az: q.fz, ae: q.fe, why: q.why, i: q.n }); }); }
function passTopic() { const P = JSON.parse(fs.readFileSync(path.join(ROOT, 'g4l34', '_psg.json'), 'utf8'));
  return P.PQ.map((x, n) => { const ps = P.PSG.find(p => p.id === x.pid).s;
    const ov = /turtle is/.test(x.row) ? {} : {}, L = [line(x.row.replace(/’/g, "'"), 'm', G4D, G4P, 'g4l34/audio', ov)];
    return mk({ t: '<div class="vask">📖 讀 短文 ➜ 回答 問題</div><div class="vps">' + ps.map(esc).join(' ') + '</div><div class="vqq">❓ ' + esc(x.q) + '</div>', o: x.o.map(esc), ot: x.o, gl: L, az: x.z, ae: x.row, why: x.why, i: n }); }); }
const DGCSS = '.vdg{display:flex;flex-direction:column;align-items:center;gap:clamp(10px,1.8vh,20px);width:100%}' +
  '.vdw{display:flex;flex-wrap:wrap;justify-content:center;gap:.25em .45em;font-size:clamp(26px,4.2vh,44px)}.vdx{display:inline-flex;flex-direction:column;align-items:center}.vdx>b{font-weight:700}' +
  '.vds{display:flex;align-items:center;justify-content:center;min-width:2.6em;min-height:1.6em;margin-top:.15em;border:3px dashed #8AA0C8;border-radius:12px;font-style:normal;font-family:"Noto Sans TC",sans-serif;font-size:.78em;color:#FFE27A;background:rgba(255,255,255,.06);touch-action:none;user-select:none;-webkit-user-select:none}' +
  '.vds.f{border-style:solid;border-color:#FFD24A;background:rgba(255,210,74,.16)}.vds.good{border-color:#3DDC84;color:#B9FFD6}.vds.bad{border-color:#FF6B6B;color:#FFC2C2}' +
  '.vdp{display:flex;flex-wrap:wrap;justify-content:center;gap:clamp(8px,1.2vh,14px)}.vdc{min-width:2.4em;min-height:56px;padding:4px 16px;border:3px solid #6F86A6;border-radius:14px;background:#22324A;color:#fff;font:700 clamp(24px,3.6vh,36px) "Noto Sans TC",sans-serif;touch-action:none;user-select:none;-webkit-user-select:none}' +
  '.vdc.used{visibility:hidden}.vdok{min-height:60px;padding:4px 30px;border:0;border-radius:16px;background:#FFD24A;color:#3A2600;font:800 clamp(24px,3.4vh,34px) "Noto Sans TC",sans-serif}.vdok:disabled{opacity:.35}' +
  '.vdgh{position:fixed;z-index:99;transform:translate(-50%,-60%);pointer-events:none;padding:6px 16px;border:3px solid #FFD24A;border-radius:14px;background:#2E4366;color:#fff;font:800 clamp(26px,4vh,40px) "Noto Sans TC",sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.45)}';
const PSCSS = '.vps{max-width:94%;margin:0 auto clamp(8px,1.4vh,16px);padding:.5em .8em;border-radius:14px;background:#FFF8E1;color:#2B1D00;font-family:Andika,sans-serif;font-size:clamp(22px,3.4vh,34px);line-height:1.45;text-align:left}.vh.q2 .vps{font-size:clamp(21px,2.7vh,31px);line-height:1.3;padding:.35em .6em;margin-bottom:6px}.vh.q3 .vps{font-size:clamp(20px,2.3vh,27px);line-height:1.2;max-width:100%}.vh.q4 .vps{padding:.2em .5em;margin-bottom:2px}';
const bankQ = (q, nm) => ({ k: 'g', kn: nm, q: q.qt || String(q.t).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(), o: q.ot.slice(), h: q.hb || q.h.filter(Boolean)[0] || '', ae: q.ae, ag: q.agb || q.ag, az: q.az, au: q.au });


/* ════ 7 🔤 字母 的 聲音 A～Z（2026-12-09 第九十二次 老師：「這個 對話 的 全部 遊戲 都 要 套用 左右 對戰」＝ 甲 題目 進 ⚔️、分開 18 個 主題）════
 * 9 個 遊戲（phonics/_map_abc.js AZG）的 題目 ✕ 🟢 基礎（注音＋小 KK＋字母、錯 的 聲音 差 很 多）／🔵 進階（只有 字母、一定 有 容易 搞混 的）。
 * 音素 ＝ 聽 聲音 ➜ 選 字母；字首音 ＝ 聽 字 ➜ 選 開頭 字母；異同 ＝ 聽 兩個 字 ➜ ⭕ 一樣／❌ 不一樣。🔒 c／k／q／x 永遠 不 一起 當 選項、不 一起 出 異同 題。
 * 玩法（光刃、羅盤…）不 搬：⚔️ 用 自己 的 左右 大 按鈕，比 正確率＋速度；兩邊 聽 同 一題（ls）。 */
function abcTopics() { const ABC = require('../phonics/_abc.js'), H = fs.readFileSync(path.join(ROOT, 'phonics', 'map.html'), 'utf8'), TT = JSON.parse(H.match(/,TT=(\{.*?\}),REALC=/)[1]);
  const GRL = ['abcdefghijkl', 'mnopqrstuvwxyz', 'abcdefghijklmnopqrstuvwxyz'];
  let seed = 92; const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }, SH = L => { L = L.slice(); for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } return L; };
  const clash = (a, b) => a === b || (ABC.SAME[a] || []).indexOf(b) >= 0, cf = (a, b) => ABC.BY[a].cf.indexOf(b) >= 0 || ABC.BY[b].cf.indexOf(a) >= 0;
  const au = f => { if (!fs.existsSync(path.join(ROOT, 'phonics', 'au', f + '.mp3'))) ERR.push('沒有 字母 聲音：' + f); return ['../phonics/au/' + f + '.mp3', 1]; };
  const zo = L => { const x = ABC.BY[L], ks = x.k === 'kw' ? ['k', 'w'] : x.k === 'ks' ? ['k', 's'] : [x.k]; return ks.map(k => TT[k]).map(o => ({ zh: o.zh, sup: o.sup || '', kk: o.kk })); };
  const zt = L => zo(L).map(o => (o.sup || '') + o.zh).join(''), Up = L => L.toUpperCase() + L;
  const face = (L, lv) => '<span class="vaz">' + (lv === 'b' ? '<span class="vazz">' + zo(L).map(o => '<span><b' + (o.sup ? ' class="hs"' : '') + '>' + o.zh + (o.sup ? '<sup>' + o.sup + '</sup>' : '') + '</b><small>/' + o.kk + '/</small></span>').join('') + '</span>' : '') + '<b class="vazL">' + Up(L) + '</b></span>';
  /* 選項：正確 的＋3 個（彼此 也 不 撞 c／k／q／x）；進階 第一個 一定 是 容易 搞混 的（這 一組 沒有 ＝ 從 26 個 找）*/
  const opts = (L, gl, lv) => { const P = gl.split('').filter(c => c !== L), out = [L], ok = c => out.every(y => !clash(c, y));
    if (lv === 'a') { let c = SH(P.filter(c => cf(c, L) && ok(c))); if (!c.length) c = SH('abcdefghijklmnopqrstuvwxyz'.split('').filter(c => c !== L && cf(c, L) && ok(c))); if (c.length) out.push(c[0]); else ERR.push('進階 沒有 容易 搞混 的：' + L); }
    SH(P.filter(c => !cf(c, L))).forEach(c => { if (out.length < 4 && ok(c)) out.push(c); });
    if (out.length < 4) SH(P).forEach(c => { if (out.length < 4 && ok(c) && (lv === 'a' || !cf(c, L))) out.push(c); });
    return out; };
  const SAY = '<div class="vlsn">🔊 🔊</div>', T = {};
  const AZG = [['p1', 0, 'p', '⚔️ 光刃 斬擊'], ['i1', 0, 'i', '🧭 星門 羅盤'], ['s1', 0, 's', '🪐 雙星 合體'], ['p2', 1, 'p', '🧊 熔冰 寶庫'], ['i2', 1, 'i', '🌈 光橋 繪師'], ['s2', 1, 's', '🚂 魔法 列車 轉轍器'], ['p3', 2, 'p', '⛏️ 水晶 礦脈'], ['i3', 2, 'i', '🎳 星光 保齡球'], ['s3', 2, 's', '🎡 命運 轉輪']];
  AZG.forEach(([id, gr, t, g]) => ['b', 'a'].forEach(lv => { const GL = GRL[gr], qs = [], rng = GL[0].toUpperCase() + GL[0] + '～' + GL.slice(-1).toUpperCase() + GL.slice(-1);
    if (t === 'p') GL.split('').forEach(L => { const x = ABC.BY[L], o = opts(L, GL, lv);
      qs.push(mk({ t: '<div class="vask">🎧 聽 字母 的 聲音 ➜ 選 字母</div>' + SAY, o: o.map(c => face(c, lv)), ot: o.map(Up), ls: 1, pk: 'az', f: 'p', gl: [{ au: au(x.au), t: [[Up(L), zt(L)]] }],
        az: Up(L) + ' 的 聲音 ＝ ' + zt(L), ae: Up(L), why: Up(L) + ' 的 聲音 ＝ ' + zt(L), i: x.i })); });
    if (t === 'i') ABC.W.forEach((w, wi) => { if (GL.indexOf(w.L) < 0) return; const o = opts(w.L, GL, lv);
      qs.push(mk({ t: '<div class="vask">🎧 聽 一個 字 ➜ 選 開頭 的 字母</div>' + SAY, o: o.map(c => face(c, lv)), ot: o.map(Up), ls: 1, pk: 'az', f: 'i', gl: [{ au: au(w.au), t: [[w.w, w.zh]] }],
        az: w.w + '（' + w.zh + '）開頭 ＝ ' + Up(w.L) + '（' + zt(w.L) + '）', ae: w.w, why: w.w + ' 開頭 的 聲音 ＝ ' + zt(w.L) + ' ＝ ' + Up(w.L), i: wi })); });
    if (t === 's') { let n = 0; ABC.W.forEach((w, wi) => { if (GL.indexOf(w.L) < 0) return; n++;
      const same = ABC.W.filter(y => y.L === w.L && y.w !== w.w), dif = ABC.W.filter(y => GL.indexOf(y.L) >= 0 && !clash(y.L, w.L) && (lv === 'a' ? cf(y.L, w.L) : !cf(y.L, w.L)));
      const sm = n % 2 && same.length ? 1 : 0, b = sm ? SH(same)[0] : SH(dif.length ? dif : ABC.W.filter(y => GL.indexOf(y.L) >= 0 && !clash(y.L, w.L) && !cf(y.L, w.L)))[0]; if (!b) return;
      const o = sm ? ['⭕ 一樣', '❌ 不一樣'] : ['❌ 不一樣', '⭕ 一樣'];
      qs.push(mk({ t: '<div class="vask">🎧 聽 兩個 字 ➜ 開頭 的 聲音 一樣 嗎？</div>' + SAY, o: o.map(esc), ot: o, ls: 1, f: 's', gl: [{ au: au(w.au), t: [[w.w, w.zh]] }, { au: au(b.au), t: [[b.w, b.zh]] }],
        az: w.w + ' 開頭 ＝ ' + zt(w.L) + '、' + b.w + ' 開頭 ＝ ' + zt(b.L) + ' ➜ ' + (sm ? '一樣' : '不一樣'), ae: w.w + ' / ' + b.w, why: w.w + ' ' + zt(w.L) + '｜' + b.w + ' ' + zt(b.L), i: wi })); }); }
    qs.forEach(q => { const L = q.ot.filter(x => /^[A-Z][a-z]$/.test(x)).map(x => x[1]); for (let a = 0; a < L.length; a++) for (let b = a + 1; b < L.length; b++) if (clash(L[a], L[b])) ERR.push('c／k／q／x 一起 當 選項：' + q.ot.join(' '));
      if (q.pk === 'az' && lv === 'a' && !L.slice(1).some(c => cf(c, L[0]))) ERR.push('進階 沒有 容易 搞混 的：' + q.ot.join(' ')); });
    T['phaz' + id + lv] = { nm: (lv === 'b' ? '🟢 基礎' : '🔵 進階') + '｜' + g + '：' + rng + ' ' + { p: '聽 聲音 ➜ 選 字母', i: '聽 字 ➜ 選 開頭 字母', s: '開頭 的 聲音 一樣 嗎？' }[t], qs }; }));
  return T; }
const AZCSS = '.vo.az .vb{padding-left:40px}.vaz{display:inline-flex;align-items:center;gap:.35em}.vazz{display:inline-flex;gap:.1em}.vazz>span{display:inline-flex;flex-direction:column;align-items:center;line-height:1}' +
  '.vazz b{position:relative;font-family:"Noto Sans TC",sans-serif;font-weight:900;border-radius:.25em;padding:.06em .2em;background:#90C2E7;color:#12213A;font-size:.9em}.vazz sup{position:absolute;top:-.35em;right:-.45em;font-size:.5em}.vazz b.hs{padding-right:.72em}.vazz b.hs sup{top:.1em;right:.16em;font-size:max(15px,.56em);line-height:1}' +
  '.vazz small{font-family:"Noto Sans",sans-serif;font-size:max(17px,.5em);opacity:.95;margin-top:.16em}.vazL{font-family:Andika,sans-serif;font-weight:700;font-size:max(26px,1.1em)}' +
  /* 2026-12-25 第一百五十次：選項的注音、音標放大（以前 1024×768 音標只有 9 px）；橫的螢幕注音在上、字母在下 */
  '.vb .vaz{font-size:clamp(24px,4vh,42px)}@media (orientation:landscape){.vb .vaz{flex-direction:column;gap:.3em;font-size:clamp(28px,5vh,52px)}.vo.az .vb{text-align:center}}.vh.q1 .vb .vaz{font-size:clamp(22px,3.3vh,34px)}.vh.q3 .vb .vaz{font-size:clamp(20px,2.7vh,28px)}';
/* ════ 第九十三次 A（老師 1 丙）：🗺️ 拼音 地圖 8 階段＋🔤 44 音 10 關 也 進 ⚔️ ════
 * 只 考 聲音（嚴禁 考 意思、嚴禁 單字 圖）：兩邊 聽 同 一題（ls）➜ 選 拼法／選 字／數 音節。
 * 🔒 th／s／z 只 差 這 一個 聲音 的 不 一起 當 選項（TWC）；拼法 一樣 的 兩個 音（oo、ow、th）不 一起 出；聲音 碼 一樣（同音字）不 一起 出；每 一題 一定 有 音檔。 */
function phStageTopics() { const H = fs.readFileSync(path.join(ROOT, 'phonics', 'map.html'), 'utf8'), TT = JSON.parse(H.match(/,TT=(\{.*?\}),REALC=/)[1]);
  Object.assign(TT, { ear: { zh: 'ㄦ', sup: '一', kk: 'ɪr' }, air: { zh: 'ㄦ', sup: 'ㄝ', kk: 'ɛr' }, zh: { zh: 'ʒ', sup: '', kk: 'ʒ' } });   /* ＝ phonics/_map_snd.js 第 7 行 */
  const S = (() => { const had = 'window' in global, w0 = global.window; if (!had) global.window = {}; try { return require('../phonics/_snd.js'); } finally { if (!had) delete global.window; else global.window = w0; } })();
  const Q = require('../phonics/_qwords.json');
  let seed = 93; const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }, SH = L => { L = L.slice(); for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } return L; };
  const AU = c => { if (!fs.existsSync(path.join(ROOT, 'phonics', 'au', c + '.mp3'))) { ERR.push('沒有 自然發音 語音：' + c); return null; } return ['../phonics/au/' + c + '.mp3', 1]; };
  const zt = t => { const o = TT[t] || { zh: t }; return (o.sup || '') + o.zh; };
  const tok = s => { const r = []; s = s === '0' ? '' : s; while (s) { const m = /^(ch|sh|th|dh|ng|ks|kw|dj)/.exec(s); const k = m && !(m[1] === 'ng' && false) ? m[1] : s[0]; r.push(k); s = s.slice(k.length); } return r; };
  const zyOf = c => { const [o, v, d] = c.split('-'); return tok(o).concat([v], tok((d || '').replace(/^nk$/, 'ngk'))).filter(Boolean).map(zt).join(' '); };
  const TWN = x => String(x).replace(/th|ss|zz|s|z/g, '§'), TWC = (a, b) => a !== b && TWN(a) === TWN(b);
  /* 2026-12-11 第一百零五次 老師 字尾 甲：字尾 b／p、d／t、g／k（ck）雙胞胎 不 同時 當 聽力 選項（bad／bat、bag／back；ng／nk 不算）*/
  const VTN = x => String(x).replace(/(ck|[bdgpkt])$/, (m, c, o, s) => /n$/.test(s.slice(0, o)) && /[gk]/.test(m) ? m : ({ b: 'p', d: 't', g: 'k', ck: 'k' })[m] || m), VTW = (a, b) => a !== b && VTN(a) === VTN(b);
  const SAY = '<div class="vlsn">🔊 🔊</div>', T = {};
  /* ── 🔤 44 音 10 關（phonics/_snd.js GS）✕ 🟢 基礎（注音＋小 KK＋拼法）／🔵 進階（只有 拼法）── */
  const TSZ = ['th', 's', 'z'], conf = (a, b) => a === b || (TSZ.indexOf(a.k) >= 0 && TSZ.indexOf(b.k) >= 0) || (a.k === 'aa' && b.k === 'ao') || (a.k === 'ao' && b.k === 'aa')/* ㄚ、ㄛ：很多 美國人 唸 一樣 */ || a.sp.some(s => b.sp.indexOf(s) >= 0) || zt(a.t) === zt(b.t);
  const spl = x => x.sp.join('／');
  const face = (x, lv) => '<span class="vaz">' + (lv === 'b' ? '<span class="vazz"><span><b' + ((TT[x.t] || {}).sup ? ' class="hs"' : '') + '>' + (TT[x.t] || { zh: x.t }).zh + ((TT[x.t] || {}).sup ? '<sup>' + TT[x.t].sup + '</sup>' : '') + '</b><small>/' + ((TT[x.t] || {}).kk || x.t) + '/</small></span></span>' : '') + '<b class="vazL">' + esc(spl(x)) + '</b></span>';
  const G44 = {}, G44OLD = {};
  /* 2026-12-27 第一百五十次（老師訊息 112：44 音 路線 重排）：先 照 舊 的 10 關 順序 做（亂數 順序 一模一樣 ➜ 留著 的 關、② ～ ⑧ 的 題目 和 選項 一個 字 都 不 會 變，以前 的 成績 看得到 對的 題目）；
     換掉 的 6 關 ＝ 只 留 在 老師看板 題庫（G44OLD），不 再 當 主題；新 的 8 關（id w…）用 自己 的 亂數，第幾題 ＝ ALL 的 位置 ＋ 100 ✕ 第幾輪 */
  const GALL = S.GS.concat(S.GSOLD.filter(g => g.items)), GRUN = ['v1', 'v2', 'vr1', 'v3', 'v4', 'vr2', 'va', '3', '4', '5'].map(id => GALL.find(g => g.id === id)).concat(S.GS.filter(g => /^w/.test(g.id)));
  let seed0 = 0; GRUN.forEach(g => { const NW = /^w/.test(g.id), OLD = S.GS.indexOf(g) < 0, HM = NW ? 100 : 43, gi = S.GS.indexOf(g); if (NW && !seed0) { seed0 = seed; seed = 1227; }
   const PRE = NW ? S.GS.slice(0, gi).reduce((q, h) => q.concat(h.items), []).filter((k, i, Q0) => Q0.indexOf(k) === i && g.items.indexOf(k) < 0).map(k => S.BY[k]) : [];   /* 這 一關 不 夠 4 個 ➜ 用 前面 關 學過 的 補 */
   ['b', 'a'].forEach(lv => { const L = g.items.map(k => S.BY[k]), qs = [], rounds = Math.ceil(10 / L.length);
    for (let r = 0; r < rounds; r++) L.forEach(x => { const P = L.filter(y => !conf(x, y)), out = [x], ok = y => out.every(z => !conf(y, z));
      SH(P.filter(y => x.cf.indexOf(y.k) >= 0)).forEach(y => { if (out.length < (lv === 'a' ? 3 : 2) && ok(y)) out.push(y); });
      SH(P).forEach(y => { if (out.length < 4 && ok(y)) out.push(y); });
      if (NW) SH(PRE).forEach(y => { if (out.length < 4 && ok(y)) out.push(y); });
      if (out.length < 2) { ERR.push('44 音 選項 不夠：' + x.k); return; }
      const o = SH(out.slice(1)); o.splice(r % (o.length + 1), 0, out[0]); o.unshift(o.splice(o.indexOf(out[0]), 1)[0]);   /* 正確 答案 放 第一個（⚔️ 自己 會 洗）*/
      const a = AU(x.au), ex = x.ex && x.ex[1] ? AU(x.ex[1]) : null; if (!a) return;
      qs.push(mk({ t: '<div class="vask">🎧 聽 這個 聲音 ➜ 選 它 的 拼法</div>' + SAY, o: o.map(y => face(y, lv)), ot: o.map(spl), ls: 1, pk: 'az', f: 'p', gl: [{ au: a, t: [[spl(x), zt(x.t)]] }].concat(ex ? [{ au: ex, t: [[x.ex[2], zt(x.t)]] }] : []),
        az: zt(x.t) + '（/' + ((TT[x.t] || {}).kk || x.t) + '/）的 拼法 ＝ ' + spl(x) + (x.ex ? '，例 ' + x.ex[2] : ''), ae: spl(x), why: zt(x.t) + ' ＝ ' + spl(x), i: S.ALL.indexOf(x) + HM * r })); });
    (OLD ? G44OLD : G44)['phs' + g.id + lv] = { nm: (lv === 'b' ? '🟢 基礎' : '🔵 進階') + '｜' + g.n, qs }; }); });
  seed = seed0 || seed; { const o = {}; S.GS.forEach(g => ['b', 'a'].forEach(lv => { o['phs' + g.id + lv] = G44['phs' + g.id + lv]; delete G44['phs' + g.id + lv]; })); Object.assign(G44, o); }   /* 主題 照 路線 的 順序 排 */
  /* ── 🗺️ 拼音 地圖 8 階段（live/_cr_host.js PMS 的 順序）：聽 ➜ 選 字 ── */
  const has = c => fs.existsSync(path.join(ROOT, 'phonics', 'au', c + '.mp3'));
  const QW = Q.filter(x => has(x.c)), sim = (a, b) => (a.c.split('-')[0] === b.c.split('-')[0]) + (a.vc === b.vc) + (a.c.split('-')[2] === b.c.split('-')[2]) + (a.v === b.v) * .5;
  const pickW = (x, n, pool, pref) => { const c = SH((pool || QW).filter(y => y.w !== x.w && y.c !== x.c && !TWC(y.c, x.c) && !VTW(y.w, x.w) && (!pref || pref(y)))).sort((p, q) => sim(q, x) - sim(p, x)), out = [];
    for (const y of c) { if (out.length >= n) break; if (out.every(z => z.c !== y.c && !TWC(z.c, y.c))) out.push(y); } return out; };
  const wq = (x, d, ask, ix, extra) => mk({ t: '<div class="vask">' + (ask || '🎧 聽 ➜ 選 你 聽到 的 字') + '</div>' + SAY, o: [x.w].concat(d.map(y => y.w)).map(esc), ot: [x.w].concat(d.map(y => y.w)), ls: 1, gl: [{ au: AU(x.c), t: [[x.w, zyOf(x.c)]] }],
    az: x.w + ' 聽 起來 ＝ ' + zyOf(x.c) + (extra || ''), ae: x.w, why: '再 聽 一次：' + x.w + '（' + zyOf(x.c) + '）', i: ix });
  const STG = {};
  { const cvc = QW.filter(x => x.pat === 'CVC' && !x.mg && !x.long && x.on.length === 1 && x.co.length === 1 && x.co[0].length === 1 && x.v.length === 1);
    STG.phm2 = ['② 🧩 CVC 短 母音 拼讀：聽 ➜ 選 字', cvc.map(x => wq(x, pickW(x, 3, cvc), 0, Q.indexOf(x)))];
    const cl = QW.filter(x => x.ot.length > 1 || x.ct.length > 1);
    STG.phm3 = ['③ 👯 子音 群（st、str、nd…）：聽 ➜ 選 字', cl.map(x => wq(x, pickW(x, 3), 0, Q.indexOf(x)))];
    const dg = QW.filter(x => x.on.concat(x.co).some(p => /^(sh|ch|th|ng|ck|tch|wh)$/.test(p)));
    STG.phm4 = ['④ 🤝 兩 個 字母 一 個 聲音（sh ch th ng ck）：聽 ➜ 選 字', dg.map(x => wq(x, pickW(x, 3), 0, Q.indexOf(x)))];
    const lg = QW.filter(x => x.long);
    STG.phm5 = ['⑤ 🪄 唸 名字 的 母音（magic e、ai ee oa…）：聽 ➜ 選 字', lg.map(x => wq(x, pickW(x, 3), 0, Q.indexOf(x)))];
    /* ⑥ 音節：聽 ➜ 幾 個 音節（phonics/_map.js SYL／SYL3／SYL4＋一 音節 CVC）*/
    const src = fs.readFileSync(path.join(ROOT, 'phonics', '_map.js'), 'utf8'), arr = n => eval(new RegExp('const ' + n + '=(\\[\\[.*?\\]\\]);').exec(src)[1]);
    const sw = w => ['bk_' + w, 'w_c58_' + w, 'w_c55_' + w].filter(has)[0], sy = [], NO = n => [n].concat([1, 2, 3, 4].filter(x => x !== n)).map(x => x + ' 個');   /* 第一個 ＝ 正確答案（2026-12-27 修：以前 一律 從 1 個 排，bathroom 的 正確答案 變成「1 個」）*/
    [[arr('SYL'), 2], [arr('SYL3'), 3], [arr('SYL4'), 4]].forEach(([L, n]) => L.forEach(x => { const c = sw(x[0]); if (!c) { ERR.push('沒有 音節 語音：' + x[0]); return; } const parts = x[1].split('|').map(p => p.replace(/!?=[a-z0-9]+/g, '').replace(/[.~]/g, ''));
      sy.push(mk({ t: '<div class="vask">🎧 聽 ➜ 有 幾 個 音節（幾 拍）？</div>' + SAY, o: NO(n), ot: NO(n), ls: 1, gl: [{ au: AU(c), t: [[x[0], x[2]]] }], az: x[0] + ' ＝ ' + parts.join('·') + '：' + n + ' 個 音節', ae: x[0], why: parts.join(' · ') + ' ＝ ' + n + ' 拍', i: sy.length })); }));
    SH(cvc).slice(0, 8).forEach(x => sy.push(mk({ t: '<div class="vask">🎧 聽 ➜ 有 幾 個 音節（幾 拍）？</div>' + SAY, o: NO(1), ot: NO(1), ls: 1, gl: [{ au: AU(x.c), t: [[x.w, zyOf(x.c)]] }], az: x.w + ' ＝ 1 個 母音 聲音 ＝ 1 個 音節', ae: x.w, why: x.w + ' ＝ 1 拍', i: 100 + Q.indexOf(x) })));
    STG.phm6 = ['⑥ 🎵 音節：聽 ➜ 有 幾 個 音節', sy];
    /* ⑦ 一 個 字母 多 個 聲音：MANY 每 一組＋同 一個 母音 字母、不同 聲音 的 字（hop／hope）*/
    const MANY = eval(/const MANY=(\[\[[\s\S]*?\]\]\]\]);/.exec(src)[1]), sp = s => s.replace(/!?=[a-z0-9]+/g, '').replace(/[.~|]/g, ''), mn = [];
    MANY.forEach((g, gi) => { const rs = g[1].filter(r => has(r[1])); rs.forEach((r, ri) => { const d = SH(rs.filter(y => y !== r)).slice(0, 3); if (!d.length) return;
      mn.push(mk({ t: '<div class="vask">🎧 聽 ➜ 選 你 聽到 的 字（' + esc(g[0].split('，')[0]) + '）</div>' + SAY, o: [sp(r[0])].concat(d.map(y => sp(y[0]))).map(esc), ot: [sp(r[0])].concat(d.map(y => sp(y[0]))), ls: 1, gl: [{ au: AU(r[1]), t: [[sp(r[0]), r[2]]] }],
        az: sp(r[0]) + '：' + r[2] + '（' + g[0] + '）', ae: sp(r[0]), why: '再 聽 一次：' + sp(r[0]) + '（' + r[2] + '）', i: gi * 10 + ri })); }); });
    QW.forEach(x => { const d = QW.filter(y => y.v === x.v && y.vc !== x.vc && y.c.split('-')[0] === x.c.split('-')[0] && y.c.split('-')[2] === x.c.split('-')[2] && !TWC(y.c, x.c)); if (!d.length) return;
      const dd = d.slice(0, 2).concat(pickW(x, 1, QW, y => y.v === x.v && d.indexOf(y) < 0)).slice(0, 3); mn.push(wq(x, dd, '🎧 聽 ➜ 選 字（同 一個 母音 字母 ' + x.v + '，聲音 不 一樣）', 100 + Q.indexOf(x))); });
    STG.phm7 = ['⑦ 🔀 一 個 字母 多 個 聲音：聽 ➜ 選 字', mn];
    /* ① 聲音 和 字母（44 音 全部）＝ 10 關 的 基礎 題 混 在 一起（每 個 音 一次）；⑧ 總複習 ＝ ②～⑦ 各 抽＋課本 單字 */
    const seen = new Set(); STG.phm1 = ['① 🔤 聲音 和 字母（44 音 全部）：聽 ➜ 選 拼法', [].concat(...GRUN.map(g => (G44['phs' + g.id + 'b'] || G44OLD['phs' + g.id + 'b']).qs)).filter(q => !seen.has(q.gl[0].au[0]) && seen.add(q.gl[0].au[0])).map((q, n) => Object.assign({}, q, { i: n }))];   /* 舊 的 順序 在 前（題號 不 變），ㄛ 接 在 最後 */
    STG.phm8 = ['⑧ 🏆 總複習（②～⑦ 混合＋課本 單字）', null]; }
  return { G44, G44OLD, STG }; }
/* ════ 主題 清單（新 的 放 在 最 前面）════ */
/* ════ 🐾 四年級 Review 2（第八十一次 老師 第 6 點：「Review 2 25 題 闖關 要 包含 2 人 左右 對戰」）════
 * 題目 ＝ review2/_bank.json（25 題 闖關 的 題庫，第幾題 ＝ 原本 題號）：🖼 看 圖 選 句子、✂️ 縮寫、I ___ a cat. 填空、🎧 聽 句子 選 圖（兩人 同 一句）。🔓 解碼 題 不 放（另 有 拖曳）。 */
function r2Topic() { const B = require('../review2/_bank.json'), vis = [], lis = [];
  const au2 = t => { const k = akey(t); for (const [d, m] of AM) if (m[k] && fs.existsSync(path.join(ROOT, d, m[k][0]))) return ['../' + d + '/' + m[k][0], m[k][1]]; return null; };
  B.forEach((x, n) => { if (/^🔓/.test(x.q)) return; const say = x.say || x.ae, a = au2(say); if (!a || !x.ag || !x.ag.length) return;
    if (!x.az || x.o.length < 3 || x.o.some(o => /答錯/.test(o))) return;   /* 第一百零一次：第九十九次 新 題型（找 主詞 方塊、✍️ 打字、🎤 錄音）不 適合 ⚔️ 四選一，跳過（舊 題號 不 變）*/
    const gl = [{ au: a, t: x.ag.map(w => [w[0], String(w[1]).replace(/ /g, '')]) }], o = x.o.slice(0, 4);
    if (/^🔊/.test(x.q)) lis.push(mk({ t: '<div class="vask">🎧 聽 中間 的 大 喇叭 ➜ 選 對 的 圖</div><div class="vlsn">🔊 🔊</div>', o: o.map(esc), ot: o, ls: 1, gl, az: x.az, ae: x.ae, why: x.h, i: n }));
    else vis.push(mk({ t: '<div class="vask">' + (/^🖼/.test(x.q) ? '🖼 看 圖 ➜ 選 對 的 句子' : /＝/.test(x.q) ? '✂️ 縮寫：選 一樣 的' : '✏️ 選 對 的 字 填 進去') + '</div><div class="vword">' + blank(x.q.replace(/^🖼 /, '')) + '</div>', o: o.map(esc), ot: o, gl, az: x.az, ae: x.ae, why: x.h, i: n })); });
  return { vis, lis }; }

/* ════ 2026-12-10 第九十九次：🧩 句子 的 秘密 ➜ ⚔️（四年級；句子 ＝ review2/_secret_data.js，語音 review2/st、ss）
 * r2s ＝ 找 🧠 主詞／❤️ 動詞（選項 ＝ 這 一句 的 字塊）；r2v ＝ 填 動詞（是／動作／幫手、like／likes）＋ 名詞 一個／很多個／一樣 ════ */
function r2SecretTopics() { const SD = require('../review2/_secret_data.js'), P = SD.pool, s = [], v = [];
  const en1 = W => W.map(w => w[0]).join(' ').replace(/ '/g, "'"), shown = q => esc(q.en).replace(/'/g, '’');
  const gl1 = q => [{ au: aud(q.en), t: q.W.map((w, j) => [(w[0] + (j === q.W.length - 1 ? q.en.slice(-1) : '')).replace(/'/g, '’'), String(w[1]).replace(/ /g, '')]) }];
  const add = (L, o) => L.push(mk(Object.assign(o, { i: L.length })));
  const SV = [].concat(SD.story.slice(0, 5), P.name, P.pnm.filter((x, j) => j % 3 === 0), P.col.filter((x, j) => j % 3 === 0), P.have, P.lk.filter((x, j) => j % 2 === 0), P.like.filter((x, j) => j % 2 === 0));
  const seen = {};
  SV.forEach(q => { if (seen[q.en] || q.W.length !== 3) return; seen[q.en] = 1; const W = q.W, o4 = [W[0][0], W[1][0], W[2][0], en1(W.slice(0, 2))].map(x => x.replace(/'/g, '’'));
    if (new Set(o4).size < 4) return; const vtyp = W[1][2] === 'b' ? '＝ 是（be 動詞）' : '動作（一般 動詞）';
    add(s, { t: '<div class="vask">🧠 主詞（誰？）是 哪 一塊？</div><div class="vword">' + shown(q) + '</div><div class="vqq">' + esc(q.zh) + '</div>', o: o4.map(esc), ot: o4, gl: gl1(q), az: q.zh, ae: q.en, why: '🧠 主詞 ＝ 句子 的 頭（誰？）＝ ' + W[0][0].replace(/'/g, '’') + '（' + W[0][1] + '）' });
    const o5 = [W[1][0], W[0][0], W[2][0], en1(W.slice(0, 2))].map(x => x.replace(/'/g, '’'));
    add(s, { t: '<div class="vask">❤️ 動詞（是？做 什麼？）是 哪 一塊？</div><div class="vword">' + shown(q) + '</div><div class="vqq">' + esc(q.zh) + '</div>', o: o5.map(esc), ot: o5, gl: gl1(q), az: q.zh, ae: q.en, why: '❤️ 動詞 ＝ ' + W[1][0].replace(/'/g, '’') + '（' + W[1][1] + '）＝ ' + vtyp }); });
  /* 填 動詞：每 一題 的 錯 選項 都 不 能 剛好 也 對（He can fish. 是 對 的 ➜ 不 放 can）*/
  const FILL = [[P.colF, ['is', 'likes', 'can', 'have'], '＝ 是：牠 是 什麼 顏色 ➜ is'], [P.lk, ['likes', 'like', 'is', 'have'], 'He／She ＋ 動作 ➜ 加 小 尾巴 s ＝ likes'],
    [P.like, ['like', 'likes', 'is', 'can'], 'I／We ＋ 動作 ➜ 不 加 s ＝ like'], [P.have, ['have', 'is', 'can', 'likes'], '動作：養 ＝ have'], [P.cn, ['can', 'likes', 'is', 'have'], 'can（會）＝ 🤝 幫手，後面 的 動作 不 加 s']];
  FILL.forEach(([L, opts, why]) => L.filter((x, j) => j % 2 === 0).forEach(q => { const W = q.W, ans = W[1][0];
    const shownQ = esc(W[0][0]).replace(/'/g, '’') + ' ____ ' + esc(W[2][0]) + q.en.slice(-1);
    add(v, { t: '<div class="vask">✏️ 選 對 的 動詞 填 進去</div><div class="vword">' + blank(shownQ) + '</div><div class="vqq">' + esc(q.zh) + '</div>', o: opts.map(esc), ot: opts, gl: gl1(q), az: q.zh, ae: q.en, why }); if (opts[0] !== ans) ERR.push('r2v 答案 不對：' + q.en); }));
  const NO = { 1: x => [x, x.replace(/^a /, ''), x.replace(/^a /, '') + 's', x.replace(/^a /, 'a ') + 's'], 2: x => /^two /.test(x) ? [x, x.replace(/s$/, ''), 'a ' + x.replace(/^two /, '').replace(/s$/, ''), 'a ' + x.replace(/^two /, '')] : [x, x.replace(/s$/, ''), 'a ' + x.replace(/s$/, ''), 'a ' + x],
    3: x => [x, x + 's', 'a ' + x.replace(/^\w+ /, ''), x.replace(/^\w+ /, '')] };
  SD.nouns.forEach(q => { const o = NO[q.k](q.en); if (new Set(o).size < 4) { ERR.push('r2v 名詞 選項 重複：' + q.en); return; }
    add(v, { t: '<div class="vask">🧮 一個？很多個？選 對 的 英文</div><div class="vword">' + esc(q.W[0][1]) + '</div>', o: o.map(esc), ot: o, gl: [{ au: aud(q.en), t: [[q.en, q.W[0][1].replace(/ /g, '')]] }], az: q.W[0][1], ae: q.en, why: q.why }); });
  return { s, v }; }
/* 2026-12-11 第一百零五次 D：✍️ 字母 書寫（聽 ➜ 寫，比 誰 寫對＋快）。判 字 ＝ g3mid/_hw.js 同 一套；寫字 板 ＝ vs/_hwvs.js（只 載入 這 4 個 主題）*/
function hwTopics() { const PH = require('../phonics/_ph.js'), W = require('../phonics/_words.js'), ABC = require('../phonics/_abc.js'), HWX = require('./_hwvs.js');
  const EN = JSON.parse(fs.readFileSync(path.join(ROOT, 'g3mid', 'audio', 'aud.js'), 'utf8').match(/=(\{.*\})/s)[1]);
  const VO = { a: PH.VLIST[0], e: PH.VLIST[1], i: PH.VLIST[2], o: PH.VLIST[3], u: PH.VLIST[4] }, parts = w => { const m = /^([a-z])([aeiou])([a-z])$/.exec(w); return m ? { i: m[1], v: m[2], e: m[3] } : null; };
  const pa = f => { if (!fs.existsSync(path.join(ROOT, 'phonics', 'au', f + '.mp3'))) ERR.push('✍️ 沒有 聲音：' + f); return '../phonics/au/' + f + '.mp3'; };
  const SAY = '<div class="vlsn">🔊 🔊</div>', BLK = '<u class="vbl"></u>', ask = t => '<div class="vask">' + t + '</div>';
  const one = (o) => { o.o = [esc(o.hw), '（答錯）']; o.ot = [o.hw, '（答錯）']; o.ls = 1; o.f = 'w'; return mk(o); };
  const T = {}, AZ = 'abcdefghijklmnopqrstuvwxyz';
  /* 1 聽 字母 名字 ➜ 寫 大寫／小寫（26 ✕ 2）*/
  const qa = []; AZ.split('').forEach((L, n) => [L.toUpperCase(), L].forEach((ch, j) => { const e = EN[L + '.']; if (!e || !fs.existsSync(path.join(ROOT, 'g3mid', 'audio', e[0]))) { ERR.push('✍️ 沒有 字母 語音：' + L); return; }
    const up = j === 0, nm = up ? '大寫' : '小寫';
    qa.push(one({ hw: ch, t: ask('🎧 聽 字母 ➜ 寫 <b class="vhwk">' + nm + '</b>') + SAY, gl: [{ au: ['../g3mid/audio/' + e[0], e[1]], t: [[ch, nm + ' ' + ch]] }], az: '字母 ' + L.toUpperCase() + ' 的 ' + nm + ' ＝ ' + ch, ae: L.toUpperCase(), why: '', i: n * 2 + j })); }));
  T.hwa = { nm: '✍️ 聽 字母 ➜ 寫 大寫／小寫', qs: qa };
  /* 2 聽 一個 字 ➜ 寫 開頭 的 字母（c／k／q／x 開頭 不 考：同 一個 聲音 有 兩種 寫法）*/
  const qf = []; ABC.W.forEach((w, wi) => { if (/^[ckqx]/.test(w.w)) return;
    qf.push(one({ hw: w.L, t: ask('🎧 聽 一個 字 ➜ 寫 <b class="vhwk">開頭</b> 的 字母（小寫）') + '<div class="vword">' + BLK + esc(w.w.slice(1)) + '</div>' + SAY, gl: [{ au: [pa(w.au), 1], t: [[w.w, w.zh]] }],
      az: w.w + '（' + w.zh + '）開頭 ＝ ' + w.L, ae: w.w, why: '', i: qf.length })); });
  T.hwf = { nm: '✍️ 聽 一個 字 ➜ 寫 開頭 的 字母（字首音）', qs: qf };
  /* 3、4 CVC 真的 字：字中（母音）、字尾 */
  const cvc = W.filter(x => parts(x[0]));
  const qm = [], qe = []; cvc.forEach(([w, zh], wi) => { const p = parts(w), au = [pa(PH.code(p.i, VO[p.v], p.e)), .9];
    qm.push(one({ hw: p.v, t: ask('🎧 聽 一個 字 ➜ 寫 <b class="vhwk">中間</b> 的 字母（小寫）') + '<div class="vword">' + esc(p.i) + BLK + esc(p.e) + '</div>' + SAY, gl: [{ au, t: [[w, zh]] }], az: w + '（' + zh + '）中間 ＝ ' + p.v, ae: w, why: '', i: wi }));
    if (!/[ckqs]/.test(p.e)) qe.push(one({ hw: p.e, t: ask('🎧 聽 一個 字 ➜ 寫 <b class="vhwk">最後</b> 的 字母（小寫）') + '<div class="vword">' + esc(p.i + p.v) + BLK + '</div>' + SAY, gl: [{ au, t: [[w, zh]] }], az: w + '（' + zh + '）最後 ＝ ' + p.e, ae: w, why: '', i: qe.length })); });
  T.hwm = { nm: '✍️ 聽 一個 字 ➜ 寫 中間 的 母音（字中音）', qs: qm };
  T.hwe = { nm: '✍️ 聽 一個 字 ➜ 寫 最後 的 字母（字尾音）', qs: qe };
  Object.keys(T).forEach(k => T[k].qs.forEach(q => { if (!/^[A-Za-z]$/.test(q.hw)) ERR.push('✍️ 答案 不是 一個 字母：' + q.hw); }));
  return { T, JS: HWX.JS, CSS: HWX.CSS }; }
/* ════ 2026-12-24 第一百四十六次 第 1、3 點（老師：從 CVC 到 課本單字、單字 結構 遊戲 都 要 可以 套 ⚔️）════
 * 4 個 主題（三、四年級 都 有）：phgob 結構 基礎、phgoa 結構 進階、phgo3／phgo4 從 CVC 到 課本單字（三／四年級）。兩邊 聽 同 一個 字（ls）。
 * 資料 ＝ phonics/go.html 的 GOD／GOORD（node phonics/_go_build.js）；第幾題 ＝ 照 GOORD 的 字 順序 一個 字 一個 字 排，新 的 字 只 可以 接 在 後面。 */
function goTopics() { const H = fs.readFileSync(path.join(ROOT, 'phonics', 'go.html'), 'utf8'), ORD = JSON.parse(/window\.GOORD=(\[.*?\]);window\.GOD=/.exec(H)[1]), D = JSON.parse(/window\.GOD=(\{[\s\S]*?\});<\/script>/.exec(H)[1]), W = D.W;
  let seed = 146; const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }, SH = L => { L = L.slice(); for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } return L; };
  const T = { b: [], a: [], 3: [], 4: [] }, au = w => ['../phonics/au/' + (W[w] || D.X[w]).au + '.mp3', .95], G = w => [{ au: au(w), t: [[w, W[w].zh]] }], SAY = '<div class="vlsn">🔊 🔊</div>';
  const col = y => ['h', 'c', 'f'].filter(k => y[k]).map(k => '<i class="g' + k + '">' + y[k].l + '</i>').join(''), wd = w => '<div class="vword gow">' + esc(w) + '</div>';
  const zz = z => z.map(t => (t[1] && !/[〃~]/.test(t[1]) ? (t[0] === 'ㄖ' ? t[0] + t[1] : t[1] + t[0]) : t[0])).join('');
  const push = (L, w, o) => L.push(mk(Object.assign({ ls: 1, gl: G(w), ae: w, az: w + '（' + W[w].zh + '）', i: L.length }, o)));
  const ST = { hc: ['', '<span class="gok"><b class="gh">子音</b><b class="gc">母音</b></span>', '子音＋母音'], hcf: ['', '<span class="gok"><b class="gh">子音</b><b class="gc">母音</b><b class="gf">子音</b></span>', '子音＋母音＋子音'], cf: ['', '<span class="gok"><b class="gc">母音</b><b class="gf">子音</b></span>', '母音＋子音'] };
  const sty = y => ['h', 'c', 'f'].filter(k => y[k]).join('');
  const heart = (L, w) => { const y = W[w].syl[0], r = ['h', 'f'].filter(k => y[k]).map(k => y[k].l).filter((x, n, A) => A.indexOf(x) === n); push(L, w, { t: '<div class="vask">哪一個是<b>母音</b>？</div>' + wd(w), o: [y.c.l].concat(r).map(x => '<b class="vazL">' + x + '</b>'), ot: [y.c.l].concat(r), why: w + ' 的母音 ＝ ' + y.c.l + '，其他是子音' }); };
  const kind = (L, w) => { const k = sty(W[w].syl[0]), o = [k].concat(Object.keys(ST).filter(x => x !== k)); push(L, w, { t: '<div class="vask">這個字的<b>聲音是怎麼排的</b>？</div>' + wd(w), o: o.map(x => ST[x][1]), ot: o.map(x => ST[x][2]), why: w + ' ＝ ' + ['h', 'c', 'f'].filter(x => W[w].syl[0][x]).map(x => ({ h: '子音 ', c: '母音 ', f: '子音 ' })[x] + W[w].syl[0][x].l).join('、') }); };
  const zyq = (L, w, pool) => { const y = W[w].syl[0], ks = ['h', 'c', 'f'].filter(k => y[k]), d = SH(pool.filter(x => x !== w && ks.map(k => W[x].syl[0][k] ? W[x].syl[0][k].k : '').join('') !== ks.map(k => y[k].k).join(''))).sort((a, b) => ks.filter(k => (W[b].syl[0][k] || {}).k === y[k].k).length - ks.filter(k => (W[a].syl[0][k] || {}).k === y[k].k).length).slice(0, 3);
    push(L, w, { t: '<div class="vask">這個注音，<b>英文怎麼寫</b>？</div><div class="goz">' + ks.map(k => '<b class="g' + k + '">' + zz(y[k].z) + '</b>').join('<i>＋</i>') + '</div>', o: [w].concat(d).map(x => '<b class="vazL">' + x + '</b>'), ot: [w].concat(d), why: ks.map(k => zz(y[k].z) + ' ＝ ' + y[k].l).join('、') + ' ➜ ' + w }); };
  const hear = (L, w) => { const d = D.AIM[w]; if (!d) return; push(L, w, { t: '<div class="vask">👂 聽到<b>哪一個字</b>？</div>' + SAY, o: [w].concat(d).map(x => '<b class="vazL">' + x + '</b>'), ot: [w].concat(d), why: '再 聽 一次：' + w + (W[w].syl ? ' ＝ ' + W[w].syl.map(y => ['h', 'c', 'f'].filter(k => y[k]).map(k => y[k].l).join('‧')).join(' ＋ ') : '（' + W[w].zh + '）') }); };
  const grow = (L, w) => { const g = D.GROW[w]; if (!g) return; const o = [g[2]].concat(g.slice(3).map(x => x[0])); push(L, w, { t: '<div class="vask">加<b>哪一塊</b>，變成 ' + (W[w].ic || '') + ' <b>' + W[w].zh + '</b>？</div><div class="goz"><b>' + g[0] + '</b><i>＋</i><b class="goq">？</b></div>', o: o.map(x => '<b class="vazL">' + x + '</b>'), ot: o, why: g[0] + ' ＋ ' + g[2] + ' ＝ ' + w + '；' + g.slice(3).map(x => g[0] + ' ＋ ' + x[0] + ' ＝ ' + x[1]).join('、') }); };
  const SYC = w => require('../score/_sycut.js').from(W[w]);   /* ✂️ 切音節動畫的資料（老師訊息 149 第 4 點）*/
  const cutq = (L, w) => { const c = W[w].cut; if (!c) return; /* 字典 的 切法（hap·py）跟 老師 的（ha·ppy）不 一樣 ➜ 錯 的 選項 只 放「有 一塊 沒有 母音」的 切法（兩個 字 合 起來 的 bedroom… 可以 放 切 歪 的）*/ const CP = /^(bedroom|bathroom|sunset|catfish|bathtub|laptop|backpack|cobweb)$/.test(w), nv = x => !/[aeiouy]/.test(x), wr = [c - 1, c + 1, c + 2, c - 2, 1, w.length - 1].filter((x, n, A) => x > 0 && x < w.length && x !== c && A.indexOf(x) === n && (CP || nv(w.slice(0, x)) || nv(w.slice(x)))).slice(0, 2); if (!wr.length) return; const cs = [c].concat(wr), f = x => w.slice(0, x) + '｜' + w.slice(x); push(L, w, { t: '<div class="vask">✂️ 把字切成 2 塊，<b>切在哪裡</b>？</div>' + wd(w), o: cs.map(x => '<b class="vazL">' + f(x) + '</b>'), ot: cs.map(f), sy: SYC(w), why: w + ' ＝ ' + f(c) + '，每一塊都有 1 個母音' }); };
  const hearts = (L, w) => { const n = W[w].syl.length, o = [n].concat([1, 2, 3].filter(x => x !== n)); push(L, w, { t: '<div class="vask">👏 唸這個字，拍手<b>拍幾下</b>？</div>' + wd(w), o: o.map(x => '<span class="gok">' + '👏'.repeat(x) + '</span><span class="gos">' + x + ' 下</span>'), ot: o.map(String), sy: SYC(w), why: w + ' ＝ ' + W[w].syl.map(y => ['h', 'c', 'f'].filter(k => y[k]).map(k => y[k].l).join('')).join(' ＋ ') + '，拍 ' + n + ' 下' }); };
  const all = ORD.filter(w => W[w]), one = all.filter(w => W[w].syl && W[w].syl.length === 1), two = all.filter(w => W[w].syl && W[w].syl.length > 1), easy = one.filter(w => W[w].syl[0].h && !/[^a-z]/.test(w) && w.length <= 4);
  easy.forEach((w, n) => { heart(T.b, w); kind(T.b, w); zyq(T.b, w, easy.filter(x => sty(W[x].syl[0]) === sty(W[w].syl[0]))); });
  two.forEach(w => { cutq(T.a, w); hearts(T.a, w); hear(T.a, w); }); one.slice(0, 12).forEach(w => hearts(T.a, w));
  [[3, D.B3], [4, D.B4]].forEach(([g, B]) => { easy.filter(w => D.AIM[w] && B.indexOf(w) < 0 && D.B3.indexOf(w) < 0 && D.B4.indexOf(w) < 0).forEach(w => hear(T[g], w)); B.forEach(w => { hear(T[g], w); grow(T[g], w); cutq(T[g], w); if (W[w].syl && W[w].syl.length === 1) heart(T[g], w); }); });
  [].concat(T.b, T.a, T[3], T[4]).forEach(q => { if (!fs.existsSync(path.join(ROOT, 'phonics', q.gl[0].au[0].replace('../phonics/', '')))) ERR.push('go 沒有 語音：' + q.ae); });
  return T; }
const GOCSS = '.gow{letter-spacing:.06em}.gok{display:inline-flex;align-items:center;font-size:clamp(23px,2.5vw,42px)}.gok b{border:2px solid #fff;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;width:1.7em;height:1.5em;margin:0 .1em;border-radius:.4em;color:#fff;font-size:.9em}.gh{background:#1C55D0!important;color:#fff}.gc{background:#D01C36!important;color:#fff}.gf{background:#0F8A3F!important;color:#fff}.gos{display:inline-block;margin-left:.4em;font-weight:800;white-space:nowrap;font-size:clamp(21px,2vw,34px)}' +
  '.goz{display:flex;align-items:center;justify-content:center;font-size:clamp(26px,3.6vw,50px);margin:.15em 0}.goz b{border-radius:.3em;padding:.05em .4em;background:#2A3F86;color:#fff;font-family:Andika,"Noto Sans TC",sans-serif}.goz i{font-style:normal;margin:0 .25em}.goz .goq{background:#FFD24A;color:#1C1400}.vazL{font-family:Andika,sans-serif;font-weight:700;font-size:clamp(28px,2.85vw,54px);white-space:nowrap}';
function topics() { const T = { 3: [], 4: [] }, add = (g, sec, k, nm, qs, css) => { if (qs.length >= 4) T[g].push({ k, nm, sec, qs, css: css || '' }); };
  const a = g3l34(), f3 = g3fin(), f4 = g4fin(), ph = phon(), S3 = '📗 三年級 第三、四課', S4 = '📘 四年級 第三、四課', SF = '🏁 期末 25 題 闖關', SP = '🔤 自然發音 Phonics Master';
  /* 第七十八次：📗 三年級 第三課（照 學習 順序）——三、四年級 的 班 都 放 */
  const g33 = g3l3(), SN = '📗 三年級 第三課 I’m tall.（照 學習 順序）', SEQ = ['U', 'U', 'U', 'N', 'N', 'N', 'E', 'E', 'E', 'L', 'L', 'L', 'L', 'L', 'B', 'B', 'B', 'P', 'P', 'P', 'S', 'S', 'W', 'W', 'G'];
  const L3ALL = [].concat(...['U', 'N', 'E', 'L', 'B', 'P', 'S', 'W', 'G'].map(k => g33[k] || []));
  [3, 4].forEach(g => {
    T[g].push({ k: 'l3m', nm: '🎮 第三課 25 題 闖關（照 學習 順序：主詞 ➜ am/is/are ➜ 縮寫 ➜ 聽 ➜ 看 ➜ 書寫 ➜ 解碼）', sec: SN, qs: L3ALL, css: DGCSS, seq: SEQ, max: 25, ls: 1, tmin: 0 });
    T[g].push({ k: 'l3l', nm: '🎧 第三課 聽力：聽 ➜ 選 中文／選 圖（一回 10 題）', sec: SN, qs: [].concat(g33.U, g33.L, g33.B), ls: 1, max: 10 });
    T[g].push({ k: 'l3s', nm: '👀 第三課 看：主詞 國、縮寫、看 圖、看 句子、書寫', sec: SN, qs: [].concat(g33.N, g33.E, g33.P, g33.S, g33.W), seq: ['N', 'E', 'P', 'S', 'W'] });
    T[g].push({ k: 'l3d', nm: '🔓 第三課 拖曳 解碼', sec: SN, qs: g33.G, css: DGCSS, tmin: 30 }); });
  /* 第一百一十七次：🧱 第三課〔基本〕6 個 主題（三、四年級 的 班 都 放；只 有 選擇題）*/
  const SB = '🧱 三年級 第三課〔基本〕6 個 主題', BT = require('../g3l3/_basic.js').TH;
  BT.forEach(([n, nm, sub]) => { const b = g3l3b(n); [3, 4].forEach(g => T[g].push({ k: 'l3b' + n, nm: n + '. ' + nm + '（' + sub + '）', sec: SB, qs: b.qs, seq: b.seq, max: 25, ls: 1 })); });
  add(3, S3, 'xl34-x25_m', '🎮 25 題 闖關（混合）', a.out.A.concat(a.out.CD, a.out.EF), a.css);
  add(3, S3, 'xl34-x25_a', '👀 看 圖 選 句子', a.out.A, a.css);
  add(3, S3, 'xl34-x25_cd', '💬 對話：B 怎麼 回答／A 問 什麼', a.out.CD, a.css);
  add(3, S3, 'xl34-x25_ef', '✂️ 縮寫＋✅ 哪一句 正確', a.out.EF, a.css);
  add(3, SF, 'xg3f-f25_m', '🏁 期末（混合）', f3.q7.concat(f3.q8));
  add(3, SF, 'xg3f-f25_q7', '🌱 皮克敏 搬字', f3.q7);
  add(3, SF, 'xg3f-f25_q8', '⚔️ 英文 對決 擂台', f3.q8);
  add(4, S4, 'xg4f-f25_l', '🎮 第三、四課（混合）', (f4.les[3] || []).concat(f4.les[4] || [], f4.les[0] || []));
  add(4, S4, 'xg4f-f25_l3', '🏠 第三課 Where…？', f4.les[3] || []);
  add(4, S4, 'xg4f-f25_l4', '🐶 第四課 Do you have…？', f4.les[4] || []);
  add(4, SF, 'xg4f-f25_m', '🏁 期末（混合）', f4.out.m6.concat(f4.out.m10, f4.out.m11, f4.out.m12));
  add(4, SF, 'xg4f-f25_m6', '💬 聊天室 接話', f4.out.m6);
  add(4, SF, 'xg4f-f25_m10', '🧩 對話 工廠', f4.out.m10);
  add(4, SF, 'xg4f-f25_m11', '✅ 是不是 快問快答', f4.out.m11);
  add(4, SF, 'xg4f-f25_m12', '🪤 陷阱 偵測器', f4.out.m12);
  /* 第七十一次：🔓 拖曳 解碼（三、四年級 第三、四課）、📖 短文（四年級）*/
  const SD = '🔓 拖曳＋📖 短文';
  T[3].push({ k: 'dg', nm: '🔓 拖曳 解碼：中文 放到 英文 字 下面（第三、四課）', sec: SD, qs: dragTopic('g3l34', 'g3l34/audio'), css: DGCSS, tmin: 30 });
  T[4].push({ k: 'dg', nm: '🔓 拖曳 解碼：中文 放到 英文 字 下面（第三、四課）', sec: SD, qs: dragTopic('g4l34', 'g4l34/audio'), css: DGCSS, tmin: 30 });
  T[4].push({ k: 'rd', nm: '📖 短文：讀 一小段 ➜ 回答（第三、四課）', sec: SD, qs: passTopic(), css: PSCSS, tmin: 30 });
  /* 2026-12-13 第一百一十四次 老師（甲）：Review 2 先 隱藏 ➜ ⚔️ 的 🐾 Review 2 四 個 主題 也 拿掉（R2HIDE 改 0 就 回來）*/
  if (!require('../review2/_andika.js').R2HIDE) { const r2 = r2Topic(), SR = '🐾 四年級 Review 2（About My Pet）'; add(4, SR, 'r2m', '🎮 Review 2 25 題 闖關 題目（看 圖、縮寫、填空）', r2.vis); add(4, SR, 'r2l', '🎧 Review 2 聽力：聽 一句 ➜ 選 圖（一回 10 題）', r2.lis); }
  if (!require('../review2/_andika.js').R2HIDE) { const r2s = r2SecretTopics(), SR = '🐾 四年級 Review 2（About My Pet）'; add(4, SR, 'r2s', '🧩 句子 的 秘密：找 🧠 主詞、❤️ 動詞', r2s.s); add(4, SR, 'r2v', '🧩 句子 的 秘密：填 動詞（是／動作／can）＋ 一個／很多個', r2s.v); }   /* 2026-12-10 第九十九次 */
  /* 第七十次：自然發音 嚴禁 考 意思 ➜ 看字 找圖、課本 單字 找圖 拿掉；換成 老師 准 的 考法 */
  const pl = phonL(), SL = '🎧 聽力（一次一個人聽，題目不同）';
  { const Z = abcTopics(), SZ = '🔤 字母 的 聲音 A～Z（9 個 遊戲 ✕ 🟢 基礎／🔵 進階）'; [3, 4].forEach(g => Object.keys(Z).forEach(k => add(g, SZ, k, Z[k].nm, Z[k].qs, AZCSS))); }
  { const P = phStageTopics(), SM = '🗺️ 拼音 地圖 8 階段（只 考 聲音）', S44 = '🔤 44 音 12 關 ✕ 🟢 基礎／🔵 進階（只 考 聲音）';
    const mix = [].concat(...['phm2', 'phm3', 'phm4', 'phm5', 'phm6', 'phm7'].map(k => P.STG[k][1].filter((q, n) => n % 4 === 0))).concat(pl.bk);
    P.STG.phm8[1] = mix.map((q, n) => Object.assign({}, q, { i: n }));   /* 停用的字也算在裡面挑 ＝ 舊的題號不變 */
    { const J = require('../phonics/_qwords.json'), off = q => J[q.i] && J[q.i].off; ['phm2', 'phm3', 'phm4', 'phm5'].forEach(k => { const L = P.STG[k][1]; P.STG[k][1] = Object.assign(L.filter(q => !off(q)), { offq: L.filter(off) }); }); }   /* 2026-12-25 第一百五十次：唸法不對的字（won）不再出題；題庫還留著（offq）＝ 以前的成績看得到題目 */
    [3, 4].forEach(g => { Object.keys(P.STG).sort().forEach(k => add(g, SM, k, P.STG[k][0], P.STG[k][1], k === 'phm1' ? AZCSS : '')); Object.keys(P.G44).forEach(k => add(g, S44, k, P.G44[k].nm, P.G44[k].qs, AZCSS)); });
    /* 換掉 的 關：只 留 題庫 */ [3, 4].forEach(g => Object.keys(P.G44OLD).forEach(k => { const o = P.G44OLD[k], nm = '⚔️ 左右 對戰｜' + o.nm; LB['g' + g + 'gm_vs-' + k] = Object.assign({ name: nm, qs: o.qs.map(q => bankQ(q, nm)) }, o.qs.some((q, j) => q.i !== j) ? { ix: o.qs.map(q => q.i) } : {}); })); }
  { const Q = goTopics(), SG = '🎮 拼字遊戲：從 CVC 到課本單字'; [3, 4].forEach(g => { add(g, SG, 'phgob', '短的字：找母音、子音和母音怎麼排、注音換英文', Q.b, GOCSS); add(g, SG, 'phgoa', '長的字：切成 2 塊、拍手拍幾下、聽長的字', Q.a, GOCSS); add(g, SG, 'phgo' + g, '🏁 ' + (g === 3 ? '三' : '四') + '年級課本單字', Q[g], GOCSS); }); }
  /* 2026-12-28 第一百五十次：🏁 母音家族 5 個 25 題 次第闖關（老師訊息 113、115、116）*/
  { const H4C = require('./_h4.js')({ mk, esc, ERR, ROOT })[0].css; require('./_v8.js')({ mk, esc, ERR, ROOT, css: H4C }).forEach(t => [3, 4].forEach(g => T[g].push(Object.assign({ sec: '🏁 母音家族 25 題 次第闖關（照順序：①➜②➜③➜④➜⑤）' }, t)))); }
  /* 2026-12-25 第一百五十次：🎰 拼音拉霸機 17 站（老師 (10)A：25 題闖關要能套用在左右對戰）*/
  { const S4H = '🎰 拼音拉霸機（照順序：e ➜ o ➜ a ➜ i ➜ u ➜ 課本單字）'; require('./_h4.js')({ mk, esc, ERR, ROOT }).forEach(t => [3, 4].forEach(g => { if (t.g && t.g !== g) return; T[g].push({ k: t.k, nm: t.nm, sec: S4H, qs: t.qs, css: t.css, seq: t.seq, sq5: 1, max: 25, ls: 1 }); })); }
  /* 2026-12-25 第一百五十次：✍️ 期末句型（看中文 ➜ 英文句子）*/
  { const Q = require('./_sen.js')({ mk, esc, aud, ERR, ROOT, blank, BL, dlgHTML }); [3, 4].forEach(g => T[g].push(Object.assign({ sec: '✍️ 期末句型（看中文 ➜ 英文句子，由易到難）' }, Q[g]))); }
  { const H = hwTopics(), SW = '✍️ 字母 書寫（聽 ➜ 寫，比 誰 寫對＋快）'; /* 字尾 hwe：老師 問「字尾 音 不容易 聽辨」➜ 先 不 上架，等 老師 回答（review2/2026-12-11_第一百零五次_計畫.md）*/ const HWE_ON = 0;
    [3, 4].forEach(g => Object.keys(H.T).forEach(k => { if (k === 'hwe' && !HWE_ON) return; add(g, SW, k, H.T[k].nm, H.T[k].qs, H.CSS); const tp = T[g][T[g].length - 1]; if (tp.k === k) { tp.pre = H.JS; tp.tmin = 20; } })); }
  [3, 4].forEach(g => { add(g, SP, 'phl1', '🎧 聽 ➜ 選 對 的 字（CVC）', pl.l1); add(g, SP, 'phl3', '🎧 聽 ➜ 選 字首／字中／字尾 字母', pl.l3); add(g, SP, 'phbk', '🎧 聽 ➜ 選 課本 單字', pl.bk); add(g, SP, 'phzy', '👀 看 字 ➜ 選 音標', pl.zp, ZYCSS); });
  [3, 4].forEach(g => { const all = [].concat(...T[g].filter(tp => tp.sec !== SP && tp.k !== 'dg' && tp.k !== 'rd' && !/^(l3|r2|ph|hw|se$)/.test(tp.k)).map(tp => tp.qs));   /* 第七十八次：第三課 新 題 不 收（舊 的 聽力 題 順序 不 變）*/ add(g, SL, 'lis', '🎧 聽力：聽 一句 ➜ 選 句子（一回 10 題）', listenTopic(all)); });
  /* 2026-12-28 第一百五十次（老師訊息 126-5）：錯的選項也要是正確的英文 ＝ vs/_ok150.js（題目位置不變，題號 ＋500；舊題收在 offq）*/
  { const OK5 = require('./_ok150.js'); [3, 4].forEach(g => T[g].forEach(tp => { const r = OK5.fix(g, tp.k, tp.qs); if (!r.old.length) return; const off = (tp.qs.offq || []).concat(r.old); tp.qs = r.qs; tp.qs.offq = off; tp.ok5 = 1; })); }
  /* 新 主題：老師看板 題庫（只 可以 接 在 後面：題目 順序 ＝ 資料 順序）*/
  [3, 4].forEach(g => T[g].forEach(tp => { if (!tp.ok5 && !/^(ph[a-z0-9]+|lis|dg|rd|l3[a-z]\d?|r2[a-z]|hw[a-z]|se)$/.test(tp.k)) return; if (!/^(l3|phh4|phv8|se$|x)/.test(tp.k)) { tp.ls = tp.qs.some(q => q.ls) ? 1 : 0; if (tp.ls) tp.max = 10; } { const QA = tp.qs.concat(tp.qs.offq || []); LB['g' + g + 'gm_vs-' + tp.k] = Object.assign({ name: '⚔️ 左右 對戰｜' + tp.nm, qs: QA.map(q => bankQ(q, '⚔️ 左右 對戰｜' + tp.nm)) }, QA.some((q, j) => q.i !== j) ? { ix: QA.map(q => q.i) } : {}); } }));   /* 2026-12-25 第一百五十次：ix ＝ 這一題的「第幾題」（成績記的是 q.i，不是清單位置）。以前沒有 ix ➜ 72 個主題在老師看板、全班錯題分析寫成別的題目 */
  /* 聽力 主題 放 最 前面 */
  [3, 4].forEach(g => { const L = T[g].filter(tp => tp.k === 'lis'); T[g] = L.concat(T[g].filter(tp => tp.k !== 'lis')); });
  /* 檢查：選項 2～4 個 不一樣、每 一行 都 有 語音、每 一個 字 都 有 中文 */
  [3, 4].forEach(g => T[g].forEach(tp => tp.qs.forEach((q, n) => { const tag = g + '_' + tp.k + ' 第 ' + n + ' 題 ';
    if (q.o.length < 2 || q.o.length > 4 || new Set(q.ot).size !== q.ot.length) ERR.push(tag + '選項 不對 ' + q.ot.join('｜'));
    if (q.gl.some(l => !l.au)) ERR.push(tag + '有 一行 沒有 語音');
    if (!/[㐀-鿿]/.test(q.az)) ERR.push(tag + '沒有 整句 中文');
    if (q.i == null || isNaN(q.i)) ERR.push(tag + '沒有 第幾題'); })));
  if (ERR.length) { console.error('✗ ' + [...new Set(ERR)].slice(0, 30).join('\n✗ ')); process.exit(1); }
  return T; }
module.exports = { topics, LB, bankQ };
