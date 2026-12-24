/* node phonics/heart/_build.js — ❤ 找到心，就會拼：把 _data.js 變成網頁讀的 data.js＋phonics/map4.html（拉霸機第 4 版），並檢查規則（有錯就停，不寫檔）
 * 每一個字 ➜ 一格一格的字母：[字母, 哪一塊（h 頭 c 心 f 腳 x 睡著）, 聲音檔們, 注音, KK, IPA, 第幾位戰士] */
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto'), R = path.join(__dirname, '..', '..'), AU = path.join(R, 'phonics/au'), Z = require('../../lesson/_zy.js'), D = require('./_data.js'), L3 = require('../../score/_l3.js');
const ERR = [], err = s => ERR.push(s), has = f => fs.existsSync(path.join(AU, f + '.mp3'));
/* 還沒進 _zy.js 的短母音字：三個字母、一個字母一個聲音，照規則 */
const VP = { a: 'AE', e: 'EH', i: 'IH', o: 'AA', u: 'AH' }, CP = { b: 'B', c: 'K', d: 'D', f: 'F', g: 'G', h: 'HH', j: 'JH', k: 'K', l: 'L', m: 'M', n: 'N', p: 'P', r: 'R', s: 'S', t: 'T', v: 'V', w: 'W', x: 'K+S', y: 'Y', z: 'Z' };
for (const v in D.CVC) for (const w in D.CVC[v]) { const g = `${w[0]}:${CP[w[0]]} ${w[1]}:${VP[w[1]]} ${w[2]}:${CP[w[2]]}`; if (w.length !== 3 || w[1] !== v) err('不是這顆心的字 ' + w); if (!Z.zy(w)) Z.W[w] = { g, sy: w }; }
/* ── 字母 ➜ 聲音檔（跟單字秒懂頁 lesson/_wpop.js 的 auCols 同一套規則）── */
const IP = { 'aɪ': 's_ii', j: 's_y', 'uː': 's_uu', 'ɪ': 's_ih', t: 's_t', w: 's_w', 'iː': 's_ee', i: 's_ee', 'ð': 's_dh', 'ɛ': 's_eh', 'æ': 's_ae', h: 's_h', 'oʊ': 's_oa', m: 's_m', z: 's_z', 'ɑː': 's_aa', 'ɹ': 's_r', 'ɔː': 's_ao', 'ɜ': 's_er', 'aʊ': 's_ou', f: 's_f', n: 's_n', 'ɡ': 's_g', g: 's_g', 'ʊ': 's_oo', d: 's_d', 'dʒ': 's_j', b: 's_b', 'ə': 's_uh', 'ʌ': 's_uh', 'eɪ': 's_ai', l: 's_l', k: 's_k', p: 's_p', s: 's_s', 'ŋ': 's_ng', v: 's_v', ks: 's_x', 'tʃ': 's_ch', 'θ': 's_th', 'ʃ': 's_sh', 'ɚ': 's_rr' };
const CODA = { s_b: 's_eb', s_d: 's_ed', s_g: 's_eg', s_k: 's_ek', s_p: 's_ep', s_t: 's_et', s_m: 's_em', s_n: 's_en', s_l: 's_el', s_ch: 's_ech' }, isV = t => /^(aɪ|uː|ɪ|iː|i|ɛ|æ|oʊ|ɑː|ɔː|ɜ|aʊ|ʊ|ə|ʌ|eɪ)$/.test(t);
const WD = {};
function word(w, zh, ic, o) { o = o || {}; const z = Z.zy(w); if (!z) return err('查不到注音 ' + w); const n = z.length;
  const vow = z.map(g => g.k === 'x' ? 0 : g.t.some(t => isV(t.ipa)) ? 1 : 0), g = z.map((q, i) => { const sy = q.s, first = z.findIndex((p, j) => p.s === sy && vow[j]);
    return { l: q.l, p: q.k === 'x' ? 'x' : vow[i] ? 'c' : i < first ? 'h' : 'f', q, s: sy, i }; });
  /* 一格（轉輪）可以有好幾個字母：str、eigh；睡著的字母跟著隔壁那一格（name 的 e 跟著 m、you 的 o 跟著 u）*/
  const ch = []; g.forEach((x, i) => { let k = x.p; if (k === 'x') { const pv = g[i - 1], nx = g[i + 1], vl = /^[aeiou]+$/.test(x.l); k = vl && nx && nx.s === x.s && nx.p === 'c' ? 'c' : pv && pv.s === x.s ? pv.k : nx.p; } x.k = k; const L = ch[ch.length - 1]; if (L && L[0] === x.s && L[1] === k) L[2].push(i); else ch.push([x.s, k, [i]]); });
  /* 同一位戰士只有一顆心 */
  const ns = g[n - 1].s + 1; for (let s = 0; s < ns; s++) { const c = g.filter(x => x.s === s && x.p === 'c').length; if (c !== 1) err(`${w} 第 ${s + 1} 位戰士有 ${c} 顆心`); }
  g.forEach((x, i) => { if (x.p === 'x') { x.a = []; return; } const ip = x.q.t.map(t => t.ipa); let a = ip.join('') === 'ks' ? ['s_x'] : ip.map(t => IP[t]); if (a.some(c => !c)) err(`${w} ${x.l} 沒有聲音 ${ip}`);
    const pv = (() => { for (let j = i - 1; j >= 0; j--) if (g[j].a.length) return g[j]; })(), nx = (() => { for (let j = i + 1; j < n; j++) if (g[j].p !== 'x') return g[j]; })();
    if (x.p === 'f') { const L = a.length - 1; if (a[L] === 's_n') a[L] = pv && pv.p === 'c' && !(nx && nx.p === 'c') ? 's_nv' : 's_en'; else if (a[L] === 's_r') a[L] = 's_rr'; else if (CODA[a[L]] && !(nx && nx.p === 'c')) a[L] = CODA[a[L]]; }
    if (x.p === 'c' && a.length > 1 && CODA[a[a.length - 1]] && !nx) a[a.length - 1] = CODA[a[a.length - 1]];
    a.forEach(c => { if (!has(c)) err(`${w} ${x.l} 缺聲音檔 ${c}`); }); x.a = a; });
  WD[w] = Object.assign(WD[w] || {}, { z: (WD[w] && WD[w].z) || zh, i: (WD[w] && WD[w].i) || ic || '', n: ns, c: ch, g: g.map(x => [x.l, x.p, x.a, x.q.t.map(t => [t.t, t.s || '']), x.q.t.map(t => t.kk).join(''), x.q.t.map(t => t.ipa).join(''), x.s, x.q.k === 'nm' ? 1 : 0]) }); }
/* 整個字的錄音：短母音 ＝ phonics/au 的拼讀檔；課本字 ＝ 全站共用的美式錄音 */
global.window = {}; require('../../lesson/wsnd.js'); const S = window.WPSND, C1 = { b: 'b', c: 'k', d: 'd', f: 'f', g: 'g', h: 'h', j: 'j', k: 'k', l: 'l', m: 'm', n: 'n', p: 'p', r: 'r', s: 's', t: 't', v: 'v', w: 'w', y: 'y', z: 'z', x: 'ks' }, V1 = { a: 'ae', e: 'eh', i: 'ih', o: 'aa', u: 'uh' };
for (const v in D.CVC) for (const w in D.CVC[v]) { word(w, D.CVC[v][w][0], D.CVC[v][w][1]); const f = `${C1[w[0]]}-${V1[v]}-${C1[w[2]]}`; if (!has(f)) err('缺整個字的錄音 ' + w); if (WD[w]) { WD[w].a = f; WD[w].b = has(`${C1[w[0]]}-${V1[v]}`) ? `${C1[w[0]]}-${V1[v]}` : ''; WD[w].v = v; } }
/* 課本字：每一位戰士自己的聲音（音節）*/
const PH = { 'ð': 'dh', 'θ': 'th', 'ʃ': 'sh', 'tʃ': 'ch', 'dʒ': 'j', 'ŋ': 'ng', 'ɡ': 'g', 'ɹ': 'r', j: 'y' }, VC = { 'aɪ': 'ii', 'uː': 'uu', 'ɪ': 'ih', 'iː': 'ee', i: 'ee', 'ɛ': 'eh', 'æ': 'ae', 'oʊ': 'oa', 'ɑː': 'aa', 'ɔː': 'ao', 'ɜ': 'er', 'aʊ': 'ou', 'ʊ': 'oo', 'ə': 'uh', 'ʌ': 'uh', 'eɪ': 'ai' };
function syl(w) { const x = WD[w], out = []; for (let s = 0; s < x.n; s++) { const G = Z.zy(w).filter(q => q.s === s && q.k !== 'x'), P = [].concat(...G.map(q => q.t.map(t => t.ipa))), vi = P.findIndex(isV); let on = P.slice(0, vi).map(p => PH[p] || p).join(''), v = VC[P[vi]], cd = P.slice(vi + 1).map(p => PH[p] || p); const r = cd[0] === 'r'; if (r) { if (P[vi] === 'ə' || P[vi] === 'ɜ') { v = 'er'; cd = cd.slice(1); } else if (P[vi] === 'ɑː') { v = 'ar'; cd = cd.slice(1); } else if (P[vi] === 'ɔː') { v = 'or'; cd = cd.slice(1); } }
    const T = (on || '0') + '-' + v + (cd.length ? '-' + cd.join('') : ''), c = [T, on ? '' : 's_' + v].filter(q => q && has(q))[0]; if (!c) err(`${w} 第 ${s + 1} 位戰士沒有聲音檔 ${T}`); out.push(c); } return out; }
const LES = D.LES.map(L => { const W = Object.keys(L.w).map(w => { const x = L.w[w]; word(w, x[0], x[1]); if (!WD[w]) return null; const e = S.W[w] || S.W[w[0].toUpperCase() + w.slice(1)]; if (!WD[w].a) { if (e) WD[w].f = S.D[e[0]] + e[1] + '.mp3'; else if (has('w_c58_' + w)) WD[w].f = 'phonics/au/w_c58_' + w + '.mp3'; else if (has('sy_' + w)) WD[w].f = 'phonics/au/sy_' + w + '.mp3'; else err('缺整個字的錄音 ' + w); if (WD[w].f && !fs.existsSync(path.join(R, WD[w].f))) err('錄音檔不在 ' + WD[w].f); }
    if (WD[w].n > 1) WD[w].y = syl(w); const G = WD[w].g; x[2].forEach(s => { if (!D.RULE[s[2]]) err('沒有這條規則 ' + s[2]); if (s[1] >= G.length) err('超出格數 ' + w); }); const cut = []; G.forEach(g => { cut[g[6]] = (cut[g[6]] || '') + g[0]; }); if ((x[3] || w) !== cut.join('·')) err(`音節切法不一樣 ${w}：資料 ${x[3] || w}｜注音 ${cut.join('·')}`); return [w, x[2]]; }).filter(Boolean);
  const ok = W.map(x => x[1].length); for (let i = 1; i < ok.length; i++) if (Math.min(ok[i], 2) < Math.min(ok[i - 1], 2)) err(`${L.id} 沒有照「從最好拼到最難」排：${W[i][0]}`); return { id: L.id, g: L.g, l: L.l, t: L.t, w: W }; });
/* ── 題庫：每個主題 5 關 ✕ 12 題以上；第幾題 ＝ 順序（以後只可以接在後面）── */
const Q = require('./_quiz.js')(D, WD, LES, err);
/* 題號＋老師看板的題目：_bank.json ＝ {站: [題目…]}，第幾題 ＝ 位置。上線以後只可以接在後面：舊的題目拿掉了也留著，錯題才對得到 */
{ const BF = path.join(__dirname, '_bank.json'), old = fs.existsSync(BF) && !process.env.RENUM ? JSON.parse(fs.readFileSync(BF, 'utf8')) : {}, out = {}; const SO = {}; Object.keys(WD).forEach(w => WD[w].g.forEach(g => { const a = g[2].join(','); if (a && !SO[a]) SO[a] = g[3].map(t => t[0] + (t[1] || '')).join(''); }));
  const cell = (w, i, m) => WD[w].g.map((g, k) => (k === i ? m : g[0])).join(' '), aud = w => '../' + (WD[w].f || 'phonics/au/' + WD[w].a + '.mp3');
  Object.keys(Q).forEach(id => { const L = (old[id] || []).slice(), ix = {}; L.forEach((x, i) => { ix[x.key] = i; }); Q[id].forEach((r, ri) => r.forEach(q => { const w = q.w, key = [ri, q.t, w, q.lv || '', q.gi === undefined ? '' : q.gi].join('|'), a = q.t === 'heart' ? w[1] : q.t === 'head' ? w[0] : q.t === 'feet' ? w[2] : q.a || w, n = { heart: 1, head: 0, feet: 2, bkh: q.gi }[q.t];
      const T = { tap: '👀 ' + w + ' 的心（母音）是哪一個字母？', taph: '👀 ' + w + ' 的心（母音）在哪裡？', ear: '🔊 聽 ' + q.v + ' 的聲音 ➜ 哪一個字有這顆心？', heart: '🔊 ' + cell(w, 1, '？') + '：心是誰？', head: '🔊 ' + cell(w, 0, '？') + '：頭是誰？', feet: '🔊 ' + cell(w, 2, '？') + '：腳是誰？', bkh: '🔊 課本的字 ' + cell(w, n, '？') + '：心是誰？', read: '👀 ' + w + ' ➜ 選出對的聲音', spell: '🔊 聽 ' + w + ' ➜ 拼出來', build: '🔊 聽 ' + w + ' ➜ 把字母放回去', pick: '🔊 聽 ' + w + ' ➜ 是哪一個字？', bk: '👀 ' + w + '：哪一個字母唸這個聲音？', snd: '👀 ' + w + ' 的 ' + (q.gi === undefined ? '' : WD[w].g[q.gi][0]) + ' 唸哪一個聲音？', sleep: '👀 ' + w + '：哪一個字母沒有聲音？' }[q.t]; if (!T) return err('老師看板沒有這種題目的說明 ' + q.t);
      const nm = c => q.t === 'snd' ? c.split(',').map(z => SO[z] || z).join('') : c, one1 = q.t === 'bk' ? WD[w].g[q.gi][0] : q.t === 'sleep' ? WD[w].g.filter(g => g[1] === 'x').map(g => g[0]).join('、') : q.t === 'tap' || q.t === 'taph' ? WD[w].g.filter(g => g[1] === 'c').map(g => g[0]).join('、') : w;
      const it = { key, k: 'g', kn: '❤ 找到心，就會拼', q: T, o: Array.isArray(q.o) ? [a].concat(q.o.filter(x => x !== a)).map(nm) : [one1, '（答錯）'], h: w + '（' + WD[w].z + '）', ae: w, ag: [[w, WD[w].z]], az: WD[w].z, au: aud(w), al: aud(w), say: w };
      if (ix[key] === undefined) { ix[key] = L.length; L.push(it); } else L[ix[key]] = it; q.n = ix[key]; })); out[id] = L; });
  if (!ERR.length) fs.writeFileSync(BF, JSON.stringify(out)); }
/* 動畫用到的字一定要有；「只換一個地方」一定真的只差那一個地方 */
const one = (a, b, k) => { const i = { h: 0, c: 1, f: 2 }[k]; if (a.length !== 3 || b.length !== 3 || [0, 1, 2].some(j => (a[j] === b[j]) === (j === i))) err(`不是只換${k}：${a} ➜ ${b}`); };
D.TH.forEach(t => { const L = [].concat(t.base || [], t.hd || [], t.ft || [], t.ft2 || [], t.rd || [], t.sp || [], t.bk || [], ...(t.cmp || []), ...(t.sets || []), ...(t.more || [])); L.forEach(w => { if (!WD[w]) err(t.id + ' 動畫用到沒有的字 ' + w); }); if (t.base && !WD[t.base].b) err('缺子＋母的錄音 ' + t.base);
  (t.hd || []).slice(1).forEach((w, i) => one(t.hd[i], w, 'h')); [t.ft, t.ft2].forEach(p => p && one(p[0], p[1], 'f')); (t.cmp || []).forEach(p => one(p[0], p[1], 'c')); (t.sets || []).concat(t.more || []).forEach(p => p.slice(1).forEach(w => one(p[0], w, 'c'))); });
if (ERR.length) { console.log('✖ ' + ERR.length + ' 個問題\n' + ERR.slice(0, 40).join('\n')); process.exit(1); }
const out = { W: WD, T: D.TH, R: D.RULE, L: LES, Q }; fs.writeFileSync(path.join(__dirname, 'data.js'), '/* node phonics/heart/_build.js 產生，不要直接改 */\nwindow.HD=' + JSON.stringify(out) + ';\n');
/* 單字秒懂頁（每一個英文字都連得到）*/
const WZ = require('../../lesson/_wpzoom.js')(Object.keys(WD), 'au/', { sel: '.ewd[data-w]', w: 'function(t){return t.getAttribute("data-w")}', zh: 'function(t){return (HD.W[t.getAttribute("data-w")]||{}).z||""}', ic: 'function(t){return (HD.W[t.getAttribute("data-w")]||{}).i||""}' });
const v = f => { const b = fs.readFileSync(path.join(__dirname, f)); return 'heart/' + f + '?v=' + crypto.createHash('md5').update(b).digest('hex').slice(0, 8); };
/* 成績、現場任務（跟 phonics/go.html 同一套）：登入、送成績、即時排行榜、時間到就鎖；中文中間不空格 */
const rt = (...p) => fs.readFileSync(path.join(R, ...p), 'utf8'), SCORE = require('../../score/_client.js').home(0, '../', 'school') + '<script src="../live/fb.js"></script><script>' + rt('live', '_db.js') + '</script><script>' + rt('live', '_xlive_rt.js') + '</script><script>' + rt('live', '_lb.js') + '</script><script>' + require('../../score/_dsp.js').js('#end,.lbw,#xlvT,#xlvF,#xendL,#xendN,#xendP') + '</script>';
let h = fs.readFileSync(path.join(__dirname, '_page.html'), 'utf8'); h = h.replace('/*@@WZCSS@@*/', () => WZ.CSS).replace('<!--@@WZ@@-->', () => WZ.HTML).replace('/*@@L3CSS@@*/', () => L3.css).replace('/*@@L3@@*/', () => L3.js).replace('<!--@@SCORE@@-->', () => SCORE).replace(/@@V:([a-z.]+)@@/g, (m, f) => v(f)); fs.writeFileSync(path.join(__dirname, '..', 'map4.html'), h);
console.log(`✔ ${Object.keys(WD).length} 個字、${D.TH.length} 個短母音主題、${LES.length} 課；題庫 ${Object.keys(Q).map(k => k + ' ' + Q[k].map(a => a.length).join('/')).join('｜')}；秒懂頁查不到 ${WZ.miss.length} 個 ${WZ.miss.join(' ')}`);
