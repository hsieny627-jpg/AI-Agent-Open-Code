/* score/_verify_94.js — 第九十四次：老師看板 每一題 的 題目、每一個 真的 選項 都 有 🔊，錄音 檔 真的 存在、有 聲音
 *   node score/_verify_94.js（只 印 失敗＋一行 總結）*/
const fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '..');
const H = fs.readFileSync(path.join(ROOT, 'teacher', 'index.html'), 'utf8');
const BANK = require('./_bank.js');
const cut = (a, b) => { const i = H.indexOf(a), j = H.indexOf(b, i); if (i < 0 || j < 0) throw new Error('找不到 ' + a); return H.slice(i, j); };
const SAL = JSON.parse(cut('var SAL=', ';   /* 第九十四次').slice(8));
const code = cut('var sEn=', "window.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-snd]')");
const isLsn = q => q.k === 'listen' || (!!q.say && /🔊/.test(q.q || ''));
const f = new Function('SAL', 'isLsn', 'play', 'stopSnd', 'dwrZh', 'SAYN', code + ';return {sOf,sQ,sbQ,sbO}');
const T = f(SAL, isLsn, () => {}, () => {}, () => {}, 0);
let n = 0, bad = [], rec = 0, tts = 0, zh = 0, ph = 0;
const okFile = u => { const p = path.join(ROOT, 'teacher', u); try { return fs.statSync(p).size > 600; } catch (e) { return false; } };
const seen = new Set();
const PLACE = /答錯|放錯|寫錯|沒找對|沒答對|順序排錯/;
Object.keys(BANK).forEach(k => BANK[k].qs.forEach((q, i) => { if (seen.has(q)) return; seen.add(q);
  n++; if (!T.sbQ(q, k + '#' + i)) bad.push('題目 沒有 🔊：' + k + '#' + i + ' ' + q.q);
  const s = isLsn(q) ? (q.al ? { u: q.al } : { t: q.say }) : T.sQ(q);
  if (s && s.u && !okFile(s.u)) bad.push('題目 錄音 檔 不見：' + k + '#' + i + ' ' + s.u);
  (q.o || []).forEach((o, j) => { if (q.k === 'read') { if (!(q.ao && q.ao[j]) && !o) bad.push('認讀 選項 沒有 聲音 ' + k); return; }
    const r = T.sOf(q, o, j, k.charAt(1));
    if (!r) { if (!(j > 0 && PLACE.test(o))) bad.push('選項 沒有 🔊：' + k + '#' + i + ' 「' + o + '」'); return; }
    if (r.u) { rec++; if (/phonics/.test(r.u)) ph++; if (!okFile(r.u)) bad.push('選項 錄音 檔 不見：' + k + '#' + i + ' ' + r.u); }
    else if (r.z) zh++; else { tts++; if (!r.t) bad.push('選項 沒有 文字 ' + k); }
    /* 字母 選項：字首音／自然發音 題 一定 是 那個 字母 的 聲音 */
    const m = /^([A-Za-z])([a-z])?$/.exec(String(o).trim()); if (m && m[2] && m[2] !== m[1].toLowerCase()) return;
    if (m && /\/phonics\//.test((q.au || '') + (q.al || '')) && r.u !== SAL.PH[m[1].toLowerCase()] && !(j === 0 && r.u === q.au)) bad.push('字母 選項 不是 字母 的 聲音：' + k + '#' + i + ' ' + o + ' ' + r.u);
  });
}));
/* 例子 對一次 */
const ex = (k, i, j, want) => { const q = BANK[k].qs[i], r = T.sOf(q, q.o[j], j, k.charAt(1)); if (!r || !want(r)) bad.push('例子 不對：' + k + '#' + i + ' 選項 ' + j + ' ' + JSON.stringify(r)); };
ex('g3gm_vs-phazi1b', 0, 0, r => /phonics\/au\/s_/.test(r.u));
ex('g4gm_mt-m1', 0, 0, r => r.u === SAL.PH.b);
ex('g3gm_lw-q5', 0, 0, r => r.u === SAL.LN.g);
ex('g4gm_l34-x25', 0, 0, r => /bathroom/.test(r.t));
ex('g4gm_g2', 0, 0, r => r.t === 'He');
ex('g4gm_mt-rv', 44, 2, r => /Let/.test(r.t));
bad.slice(0, +process.env.N || 40).forEach(x => console.log('❌ ' + x));
console.log((bad.length ? '❌ ' : '✅ ') + '題目 ' + n + ' 題、選項 錄音 ' + rec + '（自然發音 ' + ph + '）、瀏覽器 美式 語音 ' + tts + '、中文 ' + zh + '；失敗 ' + bad.length);
process.exit(bad.length ? 1 : 0);
