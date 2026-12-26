/* review2/_last_build.js — 💛 最後一句：把 last/_data.js（24 句）、_words.js（安全單字）、_story.js（故事）、語音長度合成 review2/last/last.js（句子、語音長度；story.html、wall.html、teacher.html 都用）和 more.js（故事、安全單字；只有 story.html 用）＝ window.R2LAST。
 *   _story_build.js 會自動叫；單獨跑：node review2/_last_build.js */
const fs = require('fs'), path = require('path'), L = path.join(__dirname, 'last');
const js = f => fs.existsSync(path.join(L, f)) ? JSON.parse(fs.readFileSync(path.join(L, f), 'utf8')) : {};
module.exports = function (pets) {
  const D = require('./last/_data.js'), W = require('./last/_words.js'), S = fs.existsSync(path.join(L, '_story.js')) ? require('./last/_story.js') : {}, U = js('_dur.json'), WU = js('_wdur.json');
  const E = [], all = []; D.G.forEach(g => g.L.forEach(x => all.push(x)));
  (pets || []).forEach(p => { const n = 'g_' + p.replace(/ /g, '_'); if (!U[n] || !fs.existsSync(path.join(L, 'au', n + '.mp3'))) E.push('沒有語音：I want to tell my ' + p); });
  all.forEach(x => {
    if (!U['l' + x.k]) E.push('沒有語音：第 ' + x.k + ' 句');
    const s = S[x.k], ok = q => q && q.src && /^https:\/\//.test(q.src[1]);
    if (!s) { E.push('沒有故事：第 ' + x.k + ' 句'); return; }
    if (!s.use || !s.use.length || !s.use.every(ok)) E.push('第 ' + x.k + ' 句：沒有出處網址');
    if (!s.st.every(q => q.me || ok(q))) E.push('第 ' + x.k + ' 句：故事有一幕沒有出處網址');
    if (s.st.length < 3 || s.st.length > 4 || !s.st.some(q => !q.me)) E.push('第 ' + x.k + ' 句：故事要 3～4 幕');
    s.st.forEach((q, i) => { if (q.bg && !fs.existsSync(path.join(__dirname, q.bg[0]))) E.push('第 ' + x.k + ' 句第 ' + (i + 1) + ' 幕：沒有照片 ' + q.bg[0]); (q.fg || []).forEach(f => { if (!fs.existsSync(path.join(__dirname, 'cut', f[0] + '.webp'))) E.push('第 ' + x.k + ' 句第 ' + (i + 1) + ' 幕：沒有剪好的 ' + f[0]); }); if (q.zh.length > 2 || q.zh.some(t => t.replace(/[\x20-\x7e]/g, '').length + t.replace(/[^\x20-\x7e]/g, '').length * .55 > 24)) E.push('第 ' + x.k + ' 句第 ' + (i + 1) + ' 幕：字太長'); });
    if (!s.deep || s.deep.length !== 2 || !s.when || s.when.length !== 3) E.push('第 ' + x.k + ' 句：意思或什麼時候說 沒寫完');
    if (!s.ng || !(s.ng[1] > 0)) E.push('第 ' + x.k + ' 句：沒有書裡的次數');
  });
  const WW = {}; Object.keys(W.W).forEach(k => { WW[k] = [W.W[k][0], W.W[k][1], W.CAT[k]]; });
  const one = { F: D.FRONT, G: D.G.map(g => ({ g: g.g, ic: g.ic, zh: g.zh, L: g.L.map(x => ({ k: x.k, w: x.w, zh: x.zh })) })), U }, two = { S, W: WW, WD: WU };
  fs.writeFileSync(path.join(L, 'last.js'), '/* review2/_last_build.js 做的，不要手改 */window.R2LAST=' + JSON.stringify(one) + ';\n');
  fs.writeFileSync(path.join(L, 'more.js'), '/* review2/_last_build.js 做的，不要手改 */Object.assign(window.R2LAST,' + JSON.stringify(two) + ');\n');
  console.log('last ok：24 句、故事 ' + Object.keys(S).length + '、安全單字 ' + Object.keys(WW).length + '、單字語音 ' + Object.keys(WU).length + (E.length ? '\n  ⚠ ' + E.join('\n  ⚠ ') : ''));
  return E;
};
if (require.main === module) module.exports();
