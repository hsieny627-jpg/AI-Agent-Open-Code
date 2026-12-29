/* node snd/_build.js — 🎤 字母的聲音 錄音任務 ➜ snd/index.html（只從⚡ 現場任務進來：?live=0班）。改 _data.js、app.js、app.css、ana.js、model.js 以後都要重跑 */
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto'), R = path.join(__dirname, '..'), D = require('./_data.js'), ERR = [];
const rt = (...p) => fs.readFileSync(path.join(R, ...p), 'utf8'), v = f => { const b = fs.existsSync(path.join(__dirname, f)) ? fs.readFileSync(path.join(__dirname, f)) : ''; if (!b) ERR.push('沒有這個檔 ' + f); return f + '?v=' + crypto.createHash('md5').update(b).digest('hex').slice(0, 8); };
D.ABC.A.forEach(x => { if (!fs.existsSync(path.join(R, 'phonics/au', x.au + '.mp3'))) ERR.push('缺標準聲音 ' + x.L); });
D.Q.forEach((q, i) => { if (new Set(q.o).size !== 4 || q.o[0] !== q.L) ERR.push('選項錯了 第 ' + i + ' 題'); q.o.forEach((a, j) => q.o.forEach((b, k) => { if (j < k && D.bad(a, b)) ERR.push(`第 ${i} 題 ${a}、${b} 聲音一樣`); })); });
const data = { all: D.ABC.A.map(x => x.L), au: Object.fromEntries(D.ABC.A.map(x => [x.L, x.au])), set: { a: D.SETS.a.L.split(''), o: D.SETS.o.L.split('') }, nm: { a: D.SETS.a.n, o: D.SETS.o.n }, Q: D.Q.map(q => q.o) };
const SCORE = require('../score/_client.js').home(0, '../', 'school') + '<script src="../live/fb.js"></script><script>' + rt('live', '_db.js') + '</script><script>' + rt('live', '_xlive_rt.js') + '</script>';
let h = rt('snd', '_page.html'); h = h.replace('<!--@@SCORE@@-->', () => SCORE).replace('/*@@REC@@*/', () => require('../score/_quiet.js').js + '\n' + rt('review2', '_rec.js')).replace('/*@@DATA@@*/', () => JSON.stringify(data)).replace(/@@V:([a-z.]+)@@/g, (m, f) => v(f));
if (/@@[A-Z]+/.test(h)) ERR.push('樣板還有沒換掉的地方'); if (ERR.length) { console.log('✖ ' + ERR.join('\n')); process.exit(1); }
fs.writeFileSync(path.join(__dirname, 'index.html'), h); /* 老師聽錄音的那一頁 ➜ snd/teacher.html（班級、顏色跟老師看板同一份）*/
{ const SC = require('../score/_calc.js'), src = rt('score', '_teacher.js'), cc = new Function('return ' + src.match(/var CCOL=(\{[^;]+\});/)[1])(), cls = [].concat(SC.CLASSES[3], SC.CLASSES[4]).map(String), col = {}; [3, 4].forEach(g => SC.CLASSES[g].forEach((c, i) => { col[c] = cc[g][i]; }));
  let t = rt('snd', '_teach.html'); t = t.replace('/*@@DB@@*/', () => rt('live', '_db.js')).replace('/*@@TDATA@@*/', () => JSON.stringify({ L: D.ABC.A.map(x => [x.L]), au: data.au, cls, col })).replace(/@@V:([a-z.]+)@@/g, (m, f) => v(f)); if (/@@[A-Z]+/.test(t) || ERR.length) { console.log('✖ 老師頁樣板：' + ERR.join('\n')); process.exit(1); } fs.writeFileSync(path.join(__dirname, 'teacher.html'), t); }
console.log(`✔ snd/index.html：${data.set.a.length}＋${data.set.o.length} 個字母、${data.Q.length} 題聽聲音選字母`);
