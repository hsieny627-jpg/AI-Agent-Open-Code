/* tools/swap114_zoom.js — 2026-12-13 第一百一十四次 老師：單字 右上角 的〔🔍〕完全 不見，點 單字 ＝ 直接 秒懂 頁。
 * 已經 build 好 的 頁：把 舊 的 lesson/_wpzoom.js、lesson/_wrongzoom.js 程式（＋答錯頁〔🔍〕CSS）換 成 新 的；score/_client.js 的 🔑 新 密碼 動畫 也 換。
 * 用法：node tools/swap114_zoom.js <舊 _wpzoom.js> <舊 _wrongzoom.js>（從 git show 拿，放 在 lesson/ 裡 才 require 得到）
 */
const fs = require('fs'), path = require('path'), cp = require('child_process'), R = path.join(__dirname, '..');
const [oldWpz, oldWrz] = process.argv.slice(2).map(f => path.resolve(f));
const SEL = '#zz .zz';
const fnOf = (html, mark, end) => { const a = html.indexOf(mark); const b = html.indexOf(end, a); if (a < 0 || b < 0) throw new Error('找不到 ' + mark); return html.slice(a + mark.length, b); };
const M1 = '<script>/* 🔍 lesson/_wpzoom.js */(', E1 = ')(' + JSON.stringify(SEL);
const oW = fnOf(require(oldWpz)(['cat'], 'x/', { sel: SEL }).HTML, M1, E1), nW = fnOf(require('../lesson/_wpzoom.js')(['cat'], 'x/', { sel: SEL }).HTML, M1, E1);
const WR = require('../lesson/_wrongzoom.js'), WO = require(oldWrz), M2 = '<script>/* 🔍 lesson/_wrongzoom.js */(', E2 = ')(' + JSON.stringify(WR.SEL);
const dummy = '<html><body>/* 🔍 lesson/_wpop.js */</body></html>', tmp = path.join(R, 'tmp114.html');
const oZ = fnOf(WO.inject(dummy, tmp), M2, E2), nZ = fnOf(WR.inject(dummy, tmp), M2, E2);
const oC = fnOf(WO.inject(dummy, tmp), '<style>', '</style>'), nC = fnOf(WR.inject(dummy, tmp), '<style>', '</style>');
/* 🔑 新 密碼：從 剛 build 好 的 spell/index.html 拿（scPwStep0…第三十五次 第 12 點、CSS 一段）*/
const A = 'function scPwStep0(id,done)', Z = '/* 2026-10-31 第三十五次 第 12 點', CA = '.scpw .pwnw{', CZ = '.scpw .pwani{';
const src = fs.readFileSync(path.join(R, 'spell/index.html'), 'utf8'); if (src.indexOf('scPwNews') < 0) throw new Error('先 build spell');
const NEWJ = src.slice(src.indexOf(A), src.indexOf(Z, src.indexOf(A))), NEWC = src.slice(src.indexOf(CA), src.indexOf(CZ, src.indexOf(CA)));
let n = 0, w = 0, z = 0, c = 0, p = 0;
const files = cp.execSync("grep -rlE 'lesson/_wpzoom.js \\*/|lesson/_wrongzoom.js \\*/|function scPwStep0' --include=*.html .", { cwd: R, maxBuffer: 1e8 }).toString().trim().split('\n');
files.forEach(f => { f = path.join(R, f); const s = fs.readFileSync(f, 'utf8'); let t = s;
  if (t.includes(oW)) { t = t.split(oW).join(nW); w++; }
  if (t.includes(oZ)) { t = t.split(oZ).join(nZ); z++; }
  if (t.includes(oC)) { t = t.split(oC).join(nC); c++; }
  const a = t.indexOf(A), b = a >= 0 ? t.indexOf(Z, a) : -1; if (a >= 0 && b > 0 && t.indexOf('scPwNews') < 0) { t = t.slice(0, a) + NEWJ + t.slice(b); p++; }
  if (t.indexOf(CZ) >= 0 && t.indexOf(CA) < 0 && t.indexOf('scPwNews') >= 0) t = t.replace(CZ, NEWC + CZ);
  if (t !== s) { fs.writeFileSync(f, t); n++; } });
const left = files.filter(f => { const s = fs.readFileSync(path.join(R, f), 'utf8'); return s.includes(oW) || s.includes(oZ) || (s.includes(A) && !s.includes('scPwNews')) || (s.includes(CZ) && s.includes('scPwNews') && !s.includes(CA)); });
console.log('換 了 ' + n + ' 頁（🔍 字卡 ' + w + '、答錯頁 ' + z + '、答錯頁 CSS ' + c + '、🔑 ' + p + '）' + (left.length ? '；還 沒 換：' + left.join(' ') : '；全部 換好'));
