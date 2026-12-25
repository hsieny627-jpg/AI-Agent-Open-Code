/* score/_sal.js — 2026-12-09 第九十四次（老師：老師看板 全部 錯題頁 的 題目 和 選項 都 要 有 🔊）
 *   老師看板 一個 小 字典：題目／選項 裡 的 英文 ➜ 網站 已經 有 的 美式 錄音（沒有 ＝ 瀏覽器 語音）
 *   PRE ＝ 錄音 資料夾（優先 順序：句型 網站 的 女聲 ➜ 其他），M ＝ { 小寫 鑰匙: '資料夾 編號/檔名' }
 *   LN ＝ 字母 的 名字（A 唸 ㄝ一；g3mid 的 IPA 錄音 'b.'），PH ＝ 字母 的 聲音（phonics/_abc.js），PS ＝ 44 音 拼法 ➜ 聲音（phonics/_snd.js）
 *   PW ＝ 自然發音 的 單字（phonics/au：CVC、課本 字、字首音 字），單一 個 字 先 用 這個 */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const PRE = ['sentences/audio', 'G3 - L1 + L2/audio', 'g3mid/audio', 'midterm/audio/s', 'midterm/audio', 'g3l34/audio', 'g3l34/teach/audio', 'g4l34/audio', 'g4l34/teach/audio',
  'g3l3/audio', 'g4l3/audio', 'review1/audio', 'review2/audio', 'review2/cards/audio', 'g34/audio', 'words/audio/en', 'g3mid/audio/w', 'g3mid/audio/rv', 'midterm/audio/rv', 'review2/st', 'g3sent/audio', 'g4sent/audio'];
const ak = t => String(t).replace(/[’‘]/g, "'").replace(/[=＝≠➜→⇒…＿_　]+/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
const rd = f => JSON.parse(fs.readFileSync(f, 'utf8').match(/=(\{.*\})/s)[1]);
/* 題目／選項 ➜ 要 唸 的 英文（老師看板 的 _teacher.js enOf 是 同 一個 規則） */
const enOf = t => { const s = String(t == null ? '' : t).replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ').replace(/(^|\s)[AB]\s*[:：]\s*/g, ' ').replace(/[＿_]{2,}/g, ' ⏸ ').replace(/（[^）]*）|\([^)]*[㐀-鿿][^)]*\)/g, ' ');
  return (s.match(/[A-Za-z’'][A-Za-z’' ,\-]*[A-Za-z.?!’']|[A-Za-z]/g) || []).map(x => x.trim().replace(/\s+/g, ' ')).filter(Boolean).reduce((a, x) => a ? a + (/[.?!,]$/.test(a) ? ' ' : ', ') + x : x, ''); };
module.exports = function (BANK) {
  const PK = PRE.map(d => { const f = path.join(ROOT, d, 'aud.js'); return fs.existsSync(f) ? rd(f) : {}; });
  const find = t => { const k = ak(t); if (!k) return ''; const V = [k, k.replace(/[.?!]+$/, ''), k + '.', k + '?', k.replace(/[.?!]+$/, '') + '.'];
    for (let i = 0; i < PK.length; i++) for (const v of V) if (PK[i][v]) return i + '/' + PK[i][v][0]; return ''; };
  const AB = require('../phonics/_abc.js'), SN = require('../phonics/_snd.js'), G3 = PK[PRE.indexOf('g3mid/audio')];
  const LN = {}, PH = {}, PS = {}, PW = {}, EM = {};
  const ART = require('../review2/_art.js'), R2 = { LK: {}, CN: {} }; Object.keys(ART.LK).forEach(w => { if (!R2.LK[ART.LK[w]]) R2.LK[ART.LK[w]] = w; }); Object.keys(ART.CN).forEach(w => { if (!R2.CN[ART.CN[w]]) R2.CN[ART.CN[w]] = w; });
  'abcdefghijklmnopqrstuvwxyz'.split('').forEach(l => { if (G3[l + '.']) LN[l] = '../g3mid/audio/' + G3[l + '.'][0]; });
  AB.A.forEach(x => { PH[x.L] = '../phonics/au/' + x.au + '.mp3'; });
  AB.W.forEach(w => { PW[w.w.toLowerCase()] = '../phonics/au/' + w.au + '.mp3'; });
  SN.ALL.forEach(x => x.sp.forEach(s => { if (!PS[s]) PS[s] = '../phonics/au/' + x.au + '.mp3'; }));
  /* 2026-12-25 第一百五十次：注音的選項（「is 的 s 唸哪一個聲音？」）也有 🔊。小的注音先唸，寫在前面（ㄝ一）；注音一樣的（y 和 ee 都是一）用母音那一個 */
  const ZS = { 'ㄨㄜ': '../phonics/au/w-uh.mp3' }, TT = JSON.parse(fs.readFileSync(path.join(ROOT, 'phonics', 'map.html'), 'utf8').match(/,TT=(\{.*?\}),REALC=/)[1]);
  ['ee', 'uu', 'uh', 'rr'].concat(Object.keys(TT)).forEach(k => { const t = TT[k], z = (t.sup || '') + t.zh, f = '../phonics/au/s_' + k + '.mp3'; if (/[\u3105-\u312f]/.test(z) && !ZS[z] && fs.existsSync(path.join(ROOT, f.slice(3)))) ZS[z] = f; });
  const M = {}, add = t => { const e = enOf(t); if (!e) return; const k = ak(e); if (k in M) return; const f = find(e); if (f) M[k] = f; };
  /* 秒懂 複習 動畫 的 圖（🤫 ＝ Be quiet, please.、💡 ＝ Turn on the light.）：g3mid／midterm 的 _rva_data.js 裡 有 圖＋英文 的 那一頁 */
  ['g3mid', 'midterm'].forEach(d => { const G = d === 'g3mid' ? 'g3:' : 'g4:', walk = x => { if (Array.isArray(x)) return x.forEach(walk); if (!x || typeof x !== 'object') return;
      const pc = String(x.pic || '').trim(); if (pc && !/\s/.test(pc) && x.en && !/[A-Za-z]/.test(pc) && !EM[G + pc]) { const f = find(x.en); EM[G + pc] = [x.en, f ? '../' + PRE[+f.split('/')[0]] + '/' + f.split('/')[1] : '']; }
      if (x.pic && x.en2) { const P = String(x.pic).trim().split(/\s+/); if (P.length === 2 && !/[A-Za-z]/.test(P[1]) && !EM[G + P[1]]) { const f = find(x.en2); EM[G + P[1]] = [x.en2, f ? '../' + PRE[+f.split('/')[0]] + '/' + f.split('/')[1] : '']; } if (P.length === 2 && !EM[G + P[0]]) { const f = find(x.en); EM[G + P[0]] = [x.en, f ? '../' + PRE[+f.split('/')[0]] + '/' + f.split('/')[1] : '']; } }
      Object.keys(x).forEach(k => { if (typeof x[k] === 'object') walk(x[k]); }); };
    walk(require(path.join(ROOT, d, '_rva_data.js'))); });
  const seen = new Set();
  Object.keys(BANK).forEach(s => BANK[s].qs.forEach(q => { if (seen.has(q)) return; seen.add(q);
    /* 自然發音 的 單字：題目 的 語音 就是 那 個 字 的 錄音 */
    if (q.au && /\/phonics\/au\//.test(q.au) && q.ae && /^[A-Za-z]+$/.test(q.ae) && !PW[q.ae.toLowerCase()]) PW[q.ae.toLowerCase()] = q.au;
    /* 圖 的 選項（🐶❤🍌、👴）：別的 題 正確 答案 是 這 張 圖 ＝ 那一題 的 英文 */
    const o0 = String((q.o || [])[0] || '').trim(); if (o0 && !/[A-Za-z\u3400-\u9fff]/.test(o0) && q.ae && !EM[o0]) EM[o0] = [q.ae, q.au || (find(q.ae) ? '../' + PRE[+find(q.ae).split('/')[0]] + '/' + find(q.ae).split('/')[1] : '')];
    add(q.q); (q.o || []).forEach(o => { add(o); const r = r2En(o, q.ae, R2); if (r) add(r); }); }));
  const fsz = f => { try { return fs.statSync(path.join(ROOT, f.replace(/^\.\.\//, ''))).size > 600; } catch (e) { return false; } };
  [LN, PH, PS, PW].forEach(o => Object.keys(o).forEach(k => { if (!fsz(o[k])) delete o[k]; }));
  /* 2026-12-10 第九十八次（老師 第 7 點：聽力 題 的 喇叭 只 聽到 中文）：「🎧 聽 句子 ➜ 選 中文 意思」的 中文 選項 ➜ 別 題 整句 翻譯 一樣 的 那 一句 英文＋錄音
   ZE ＝ { 去掉 空白 的 中文: [英文, 錄音] }，只 收 聽力 題 的 中文 選項 用 得 到 的 */
  const nz = t => String(t || '').replace(/[\s　]+/g, ''), need = new Set(), ZE = {};
  Object.keys(BANK).forEach(s => BANK[s].qs.forEach(q => { if (q.au && !q.al && /🎧|聽/.test(String(q.q || '')) && !enOf(q.q)) (q.o || []).forEach(o => { if (/[㐀-鿿]/.test(o) && !/[A-Za-z]/.test(o)) need.add(nz(o)); }); }));
  Object.keys(BANK).forEach(s => BANK[s].qs.forEach(q => { const k = nz(q.az); if (k && need.has(k) && q.ae && q.au && !ZE[k]) ZE[k] = [q.ae, q.au]; }));
  return { PRE: PRE.map(d => '../' + d + '/'), M, LN, PH, PS, PW, EM, R2, ZE, ZS };
};
module.exports.enOf = enOf;
/* Review 2 的 圖 選項（🐱❤🐛 ＝ 牠 喜歡 蟲、🐟 🎤 ＝ 牠 會 唱歌）➜ 換掉 正確 句子 的 東西／動作（老師看板 _teacher.js r2En 同 一個 規則）*/
const r2En = (t, ae, R) => { t = String(t).trim(); ae = String(ae || ''); let m = /❤\s*(\S+)$/.exec(t);
  if (m && R.LK[m[1]] && / likes? /.test(ae)) return ae.replace(/ (likes?) .+?([.?!])$/, ' $1 ' + R.LK[m[1]] + '$2');
  m = /^\S+\s+(\S+)$/.exec(t); if (m && R.CN[m[1]] && / can /.test(ae)) return ae.replace(/ can .+?([.?!])$/, ' can ' + R.CN[m[1]] + '$1'); return ''; };
module.exports.r2En = r2En;
module.exports.ak = ak;
