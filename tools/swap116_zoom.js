/* tools/swap116_zoom.js — 2026-12-13 第一百一十六次 老師：〔🔍〕圖案 太 大 ➜ 很 小、很 淡（嚴禁 視覺 干擾）。
 * 已經 build 好 的 頁：把 舊 的 .wpz／.wrz CSS 換 成 lesson/_wpzoom.js、_wrongzoom.js 新 的（程式 沒 變，只 換 CSS）。
 * 用法：node tools/swap116_zoom.js <舊 _wpzoom.js> <舊 _wrongzoom.js>（git show 拿，放 在 lesson/ 裡）*/
const fs = require('fs'), path = require('path'), cp = require('child_process'), R = path.join(__dirname, '..');
const [oW, oZ] = process.argv.slice(2).map(f => require(path.resolve(f)));
const WP = require('../lesson/_wpop.js'), nW = require('../lesson/_wpzoom.js'), nZ = require('../lesson/_wrongzoom.js');
const cssW = m => m(['cat'], 'x/', { sel: '#zz' }).CSS.slice(WP.CSS.length);
const dummy = '<html><body>/* 🔍 lesson/_wpop.js */</body></html>', tmp = path.join(R, 'tmp116.html');
const cssZ = m => { const h = m.inject(dummy, tmp); return h.slice(h.indexOf('<style>') + 7, h.indexOf('</style>')); };
const P = [[cssW(oW), cssW(nW)], [cssZ(oZ), cssZ(nZ)]]; P.forEach(x => { if (x[0] === x[1]) throw new Error('沒有 變'); });
let n = 0; const files = cp.execSync("grep -rlE 'lesson/_wpzoom.js \\*/|lesson/_wrongzoom.js \\*/' --include=*.html .", { cwd: R, maxBuffer: 1e8 }).toString().trim().split('\n');
files.forEach(f => { f = path.join(R, f); const s = fs.readFileSync(f, 'utf8'); let t = s; P.forEach(([a, b]) => { if (t.includes(a)) t = t.split(a).join(b); }); if (t !== s) { fs.writeFileSync(f, t); n++; } });
const left = files.filter(f => { const s = fs.readFileSync(path.join(R, f), 'utf8'); return P.some(([a]) => s.includes(a)); });
const old = files.filter(f => /\.wpz\{[^}]*background:rgba\(255,210,74,\.30\)|\.wrz\{[^}]*background:rgba\(255,210,74,\.92\)/.test(fs.readFileSync(path.join(R, f), 'utf8')));
console.log('檔案 ' + files.length + '，換 了 ' + n + ' 頁' + (left.length || old.length ? '；還 有 舊 的：' + [...new Set(left.concat(old))].join(' ') : '；全部 換好'));
