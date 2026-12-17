/* lesson/_sylprac.js — 2026-12-12 第一百零九次 老師：〔🎵 音節＋重音〕的〔📝 練一練〕題目 ＝ 學生 沒 學過 的 新 單字（難字 更佳），才 測得出 是否 真正 理解
 * 每 個 字：[英文, 音節（[ ] ＝ 母音 聲音 的 字母；· ＝ 切 在 這裡，照 全站 規則「一個 子音 的 聲音 搬 到 後面」）, 重音 第幾 節(0 起), 中文, 圖示]
 * 重音、ㄜ ＝ CMU 美式 發音 字典 第一 種 唸法（cmudict https://github.com/cmusphinx/cmudict ）：主 重音 1 ＝ 重音；AH0 ＝ ㄜ（弱讀 ə）。
 * `node lesson/_sylprac.js <cmudict.dict>` ＝ 一個 一個 跟 CMU 比（音節 數、重音、ㄜ 的 位置），對不上 ＝ 失敗；也 檢查 網站 有沒有 教過（_zy.js、phonics/_book.js）。
 * 語音：phonics/au/sy_<字>.mp3（HiFi-Captain 女聲，電腦 聽寫 對 了 才 留）。 */
const P = [
  ['lemon', 'l[e]·m[o]n', 0, '檸檬', '🍋'], ['melon', 'm[e]·l[o]n', 0, '甜瓜', '🍈'], ['cactus', 'c[a]c·t[u]s', 0, '仙人掌', '🌵'],
  ['salad', 's[a]·l[a]d', 0, '沙拉', '🥗'], ['bacon', 'b[a]·c[o]n', 0, '培根', '🥓'], ['dragon', 'dr[a]·g[o]n', 0, '龍', '🐉'],
  ['sofa', 's[o]·f[a]', 0, '沙發', '🛋️'], ['cobra', 'c[o]·br[a]', 0, '眼鏡蛇', '🐍'], ['camel', 'c[a]·m[e]l', 0, '駱駝', '🐫'],
  ['tunnel', 't[u]·nn[e]l', 0, '隧道', '🚇'], ['atlas', '[a]t·l[a]s', 0, '地圖集', '🗺️'], ['llama', 'll[a]·m[a]', 0, '美洲駝', '🦙'],
  ['canoe', 'c[a]·n[oe]', 1, '獨木舟', '🛶'], ['balloon', 'b[a]·ll[oo]n', 1, '氣球', '🎈'], ['alarm', '[a]·l[a]rm', 1, '警鈴', '⏰'],
  ['abroad', '[a]·br[oa]d', 1, '在 國外', '✈️'], ['awake', '[a]·w[a]ke', 1, '醒著的', '👀'], ['lagoon', 'l[a]·g[oo]n', 1, '潟湖', '🏝️'],
  ['elephant', '[e]·l[e]·ph[a]nt', 0, '大象', '🐘'], ['octopus', '[o]c·t[o]·p[u]s', 0, '章魚', '🐙'], ['cinema', 'c[i]·n[e]·m[a]', 0, '電影院', '🎬'],
  ['vitamin', 'v[i]·t[a]·m[i]n', 0, '維他命', '💊'], ['holiday', 'h[o]·l[i]·d[ay]', 0, '假日', '🏖️'], ['alphabet', '[a]l·ph[a]·b[e]t', 0, '字母表', '🔤'],
  ['calendar', 'c[a]·l[e]n·d[a]r', 0, '月曆', '📅'], ['pelican', 'p[e]·l[i]·c[a]n', 0, '鵜鶘', '🐦'], ['buffalo', 'b[u]·ff[a]·l[o]', 0, '水牛', '🐃'],
  ['pajamas', 'p[a]·j[a]·m[a]s', 1, '睡衣', '🛌'], ['umbrella', '[u]m·br[e]·ll[a]', 1, '雨傘', '☂️'], ['vanilla', 'v[a]·n[i]·ll[a]', 1, '香草', '🍦'],
  ['mosquito', 'm[o]s·qu[i]·t[o]', 1, '蚊子', '🦟'], ['computer', 'c[o]m·p[u]·t[e]r', 1, '電腦', '💻'], ['tomorrow', 't[o]·m[o]·rr[ow]', 1, '明天', '📆'],
  ['together', 't[o]·g[e]·th[e]r', 1, '一起', '🤝'], ['violin', 'v[i]·[o]·l[i]n', 2, '小提琴', '🎻'], ['volunteer', 'v[o]l·[u]n·t[ee]r', 2, '志工', '🙋'],
  ['pioneer', 'p[i]·[o]·n[ee]r', 2, '開路 先鋒', '🧭'], ['avocado', '[a]·v[o]·c[a]·d[o]', 2, '酪梨', '🥑'], ['alligator', '[a]·ll[i]·g[a]·t[o]r', 0, '短吻鱷', '🐊']];
/* 由 CMU 算 出來 的 ㄜ（第幾 個 母音 聲音），下面 自己 檢查 會 再 跟 CMU 比 一次 */
const Y = { lemon: [1], melon: [1], cactus: [1], salad: [1], bacon: [1], dragon: [1], sofa: [1], cobra: [1], camel: [1], tunnel: [1], atlas: [1], llama: [1],
  canoe: [0], balloon: [0], alarm: [0], abroad: [0], awake: [0], lagoon: [0], elephant: [1, 2], octopus: [1], cinema: [1, 2], vitamin: [1, 2], holiday: [1],
  alphabet: [1], calendar: [1], pelican: [1, 2], buffalo: [1], pajamas: [0, 2], umbrella: [0, 2], vanilla: [0, 2], mosquito: [0], computer: [0],
  tomorrow: [0], together: [0], violin: [1], volunteer: [1], pioneer: [1], avocado: [1], alligator: [1] };
/* 第一百零九次 老師 第二次 出題 方式（③ 重音節 母音 的 雙語 注音）：每 個 字 的 字母:CMU 音素（跟 _zy.js W 一樣 的 寫法；r 在 母音 後 ＝ RC）*/
const G = {
  lemon: 'l:L e:EH m:M o:AH0 n:N',
  melon: 'm:M e:EH l:L o:AH0 n:N',
  cactus: 'c:K a:AE c:K t:T u:AH0 s:S',
  salad: 's:S a:AE l:L a:AH0 d:D',
  bacon: 'b:B a:EY c:K o:AH0 n:N',
  dragon: 'd:D r:R a:AE g:G o:AH0 n:N',
  sofa: 's:S o:OW f:F a:AH0',
  cobra: 'c:K o:OW b:B r:R a:AH0',
  camel: 'c:K a:AE m:M e:AH0 l:L',
  tunnel: 't:T u:AH nn:N e:AH0 l:L',
  atlas: 'a:AE t:T l:L a:AH0 s:S',
  llama: 'll:L a:AA m:M a:AH0',
  canoe: 'c:K a:AH0 n:N oe:UW',
  balloon: 'b:B a:AH0 ll:L oo:UW n:N',
  alarm: 'a:AH0 l:L a:AA r:RC m:M',
  abroad: 'a:AH0 b:B r:R oa:AO d:D',
  awake: 'a:AH0 w:W a:EY k:K e:-',
  lagoon: 'l:L a:AH0 g:G oo:UW n:N',
  elephant: 'e:EH l:L e:AH0 ph:F a:AH0 n:N t:T',
  octopus: 'o:AA c:K t:T o:AH0 p:P u:UH s:S',
  cinema: 'c:S i:IH n:N e:AH0 m:M a:AH0',
  vitamin: 'v:V i:AY t:T a:AH0 m:M i:AH0 n:N',
  holiday: 'h:HH o:AA l:L i:AH0 d:D ay:EY',
  alphabet: 'a:AE l:L ph:F a:AH0 b:B e:EH t:T',
  calendar: 'c:K a:AE l:L e:AH0 n:N d:D a:AH0 r:RC',
  pelican: 'p:P e:EH l:L i:AH0 c:K a:AH0 n:N',
  buffalo: 'b:B u:AH ff:F a:AH0 l:L o:OW',
  pajamas: 'p:P a:AH0 j:JH a:AA m:M a:AH0 s:Z',
  umbrella: 'u:AH0 m:M b:B r:R e:EH ll:L a:AH0',
  vanilla: 'v:V a:AH0 n:N i:IH ll:L a:AH0',
  mosquito: 'm:M o:AH0 s:S qu:K i:IY t:T o:OW',
  computer: 'c:K o:AH0 m:M p:P u:Y+UW t:T e:AH0 r:RC',
  tomorrow: 't:T o:AH0 m:M o:AA rr:R ow:OW',
  together: 't:T o:AH0 g:G e:EH th:DH e:AH0 r:RC',
  violin: 'v:V i:AY o:AH0 l:L i:IH n:N',
  volunteer: 'v:V o:AA l:L u:AH0 n:N t:T e:IY e:- r:RC',   /* 2026-12-12 第一百一十二次 老師 D 甲：跟 pioneer 一樣（第一個 e ＝ 一、第二個 e 灰）*/
  pioneer: 'p:P i:AY o:AH0 n:N e:IY e:- r:RC',   /* 2026-12-12 第一百一十次 老師 7：ee 的 第一個 e ＝ 一、第二個 e 灰（不發音）。Merriam-Webster \\ˌpī-ə-ˈnir\\（r 前面 聽起來 是 一）*/
  avocado: 'a:AE v:V o:AH0 c:K a:AA d:D o:OW',
  alligator: 'a:AE ll:L i:AH0 g:G a:EY t:T o:AH0 r:RC'
};
/* 給 頁面 用：[字, 音節 字串（[ ] 標 母音 聲音）, 重音, ㄜ 清單, 中文, 圖示] */
/* 雙語 注音（全站 同 一套 _zy.js；暫時 放進 W 算 完 就 拿掉 ＝ 不 算 網站 教過 的 字）*/
const ZY = require('./_zy.js');
const colsOf = w => { const keep = ZY.W[w]; /* 第一百二十二次：dragon 現在 也 是 Review 2 的 字 ➜ 用完 放回 原本 的，不 刪 */ ZY.W[w] = { g: G[w], sy: w }; let c; try { c = ZY.zy(w); } finally { if (keep) ZY.W[w] = keep; else delete ZY.W[w]; }
  if (!c || c.map(x => x.l).join('') !== w) throw new Error('_sylprac 注音 對不上：' + w); return c.map(x => [x.l, x.k, x.t.map(t => [t.t, t.s || '', t.c, t.kk])]); };
/* 母音（KK）➜ 聲音 檔（phonics/au）；③ 容易 搞混 的 選項（只 換 一個 地方：嘴巴 開合、長短）*/
const SND = { 'æ': 's_ae', 'ɛ': 's_eh', 'ɪ': 's_ih', i: 's_ee', 'ɑ': 's_aa', 'ɔ': 's_ao', 'ʌ': 's_uh', u: 's_uu', 'ʊ': 's_oo', e: 's_ai', o: 's_oa', 'aɪ': 's_ii' };
const CONF = { 'æ': ['ɛ', 'ɑ', 'ʌ', 'e'], 'ɛ': ['æ', 'e', 'ɪ', 'ʌ'], 'ɪ': ['i', 'ɛ', 'e', 'aɪ'], i: ['ɪ', 'e', 'aɪ', 'ɛ'], 'ɑ': ['æ', 'ʌ', 'ɔ', 'o'], 'ɔ': ['ɑ', 'o', 'ʌ', 'u'],
  'ʌ': ['ɑ', 'æ', 'ɛ', 'ɔ'], u: ['ʊ', 'o', 'ʌ', 'ɔ'], 'ʊ': ['u', 'ʌ', 'o', 'ɔ'], e: ['ɛ', 'i', 'aɪ', 'æ'], o: ['ɔ', 'u', 'ɑ', 'ʌ'], 'aɪ': ['e', 'ɑ', 'i', 'ɪ'] };
const LIST = P.map(p => { const c = colsOf(p[0]);
  /* 重音節 的 母音：音節 字串 第 st 節 的 [ ] 那 幾 個 字母 ➜ 對到 欄 ➜ 母音（c ＝ v）的 KK */
  const sy = p[1].split('·'), pre = sy.slice(0, p[2]).join('').replace(/[\[\]]/g, '').length + (sy[p[2]].indexOf('[')), nl = /\[(.+?)\]/.exec(sy[p[2]])[1].length;
  let at = 0; const sv = []; c.forEach(col => { const a = at, b = at + col[0].length; at = b; if (b > pre && a < pre + nl) col[2].forEach(t => { if (t[2] === 'v') sv.push(t[3]); }); });
  if (sv.length !== 1 || !SND[sv[0]]) throw new Error('_sylprac 重音 母音：' + p[0] + ' ' + sv);
  return [p[0], p[1], p[2], Y[p[0]], p[3], p[4], c, sv[0]]; });
/* 每 一個 母音（KK）的 雙語 注音（從 全站 的 字 找 一個 單獨 一個 母音 的 欄）*/
const VZ = {}; LIST.forEach(x => x[6].forEach(col => col[2].forEach(t => { if (t[2] === 'v' && col[2].length === 1 && SND[t[3]] && !VZ[t[3]]) VZ[t[3]] = [t[0], t[1], SND[t[3]]]; })));
Object.keys(ZY.W).forEach(w => { if (Object.keys(SND).every(k => VZ[k])) return; let c; try { c = ZY.zy(w); } catch (e) { return; } (c || []).forEach(col => { if (col.t.length === 1 && col.t[0].c === 'v' && SND[col.t[0].kk] && !VZ[col.t[0].kk]) VZ[col.t[0].kk] = [col.t[0].t, col.t[0].s || '', SND[col.t[0].kk]]; }); });
Object.keys(SND).forEach(k => { if (!VZ[k]) throw new Error('_sylprac 沒有 母音 注音：' + k); });
module.exports = { LIST, VZ, CONF };
if (require.main === module) {
  const fs = require('fs'), D = Object.create(null); let bad = 0;
  fs.readFileSync(process.argv[2], 'utf8').split('\n').forEach(l => { const m = /^([a-z']+)(\(\d\))? (.*)$/.exec(l); if (m && !D[m[1]]) D[m[1]] = m[3].replace(/ #.*/, ''); });
  const Z = require('./_zy.js'), site = new Set(Object.keys(Z.W).map(s => s.toLowerCase())); try { const B = require('../phonics/_book.js'); Object.keys(B.W || {}).concat(Object.keys(B.WX || {})).forEach(w => site.add(w.toLowerCase())); } catch (e) {}
  LIST.forEach(([w, s, st, y]) => { const v = (D[w] || '').split(' ').filter(t => /\d/.test(t)), err = [];
    if (s.replace(/[\[\]·]/g, '') !== w) err.push('字母 不合');
    const n = (s.match(/\[/g) || []).length, sy = s.split('·'); if (sy.length !== n || sy.some(x => (x.match(/\[/g) || []).length !== 1)) err.push('每 節 一個 母音');
    if (v.length !== n) err.push('CMU 母音 ' + v.length + ' ≠ ' + n);
    if (v.findIndex(t => /1$/.test(t)) !== st || v.filter(t => /1$/.test(t)).length !== 1) err.push('重音 ' + v.join(' '));
    const yy = v.map((t, i) => t === 'AH0' ? i : -1).filter(i => i >= 0); if (yy.join() !== y.join()) err.push('ㄜ CMU ' + yy + ' ≠ ' + y);
    if (site.has(w)) err.push('網站 教過');
    if (err.length) { bad++; console.log('❌', w, err.join('；')); } });
  console.log(bad ? '❌ ' + bad + ' 個 失敗' : '✅ ' + LIST.length + ' 個 字 全部 跟 CMU 一樣、網站 沒 教過');
  process.exit(bad ? 1 : 0);
}
