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
const ADIR = ['g3l34/audio', 'g3mid/audio', 'midterm/audio', 'midterm/audio/s', 'sentences/audio', 'G3 - L1 + L2/audio'];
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
  'tea time': '下午茶時間', bird: '鳥', rabbit: '兔子', turtle: '烏龜', cat: '貓', dog: '狗', fish: '魚' };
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

/* ════ 主題 清單（新 的 放 在 最 前面）════ */
function topics() { const T = { 3: [], 4: [] }, add = (g, sec, k, nm, qs, css) => { if (qs.length >= 4) T[g].push({ k, nm, sec, qs, css: css || '' }); };
  const a = g3l34(), f3 = g3fin(), f4 = g4fin(), ph = phon(), S3 = '📗 三年級 第三、四課', S4 = '📘 四年級 第三、四課', SF = '🏁 期末 25 題 闖關', SP = '🔤 自然發音 Phonics Master';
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
  [3, 4].forEach(g => { add(g, SP, 'xph-c25', '🏁 CVC 單字 25 題 闖關（看字 題）', ph.c25); add(g, SP, 'xph-pic', '🖼️ 看字 找圖', ph.pic); add(g, SP, 'xph-bkp', '📘 課本 單字 找圖', ph.bkp); });
  /* 檢查：選項 2～4 個 不一樣、每 一行 都 有 語音、每 一個 字 都 有 中文 */
  [3, 4].forEach(g => T[g].forEach(tp => tp.qs.forEach((q, n) => { const tag = g + '_' + tp.k + ' 第 ' + n + ' 題 ';
    if (q.o.length < 2 || q.o.length > 4 || new Set(q.ot).size !== q.ot.length) ERR.push(tag + '選項 不對 ' + q.ot.join('｜'));
    if (q.gl.some(l => !l.au)) ERR.push(tag + '有 一行 沒有 語音');
    if (!/[㐀-鿿]/.test(q.az)) ERR.push(tag + '沒有 整句 中文');
    if (q.i == null || isNaN(q.i)) ERR.push(tag + '沒有 第幾題'); })));
  if (ERR.length) { console.error('✗ ' + [...new Set(ERR)].slice(0, 30).join('\n✗ ')); process.exit(1); }
  return T; }
module.exports = { topics };
