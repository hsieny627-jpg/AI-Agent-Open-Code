/* tools/rec_swap.js — 改了 review2/_rec.js ➜ 把 13 個網頁裡的錄音程式一起換成最新的（其他一個字都不動）
 *   node tools/rec_swap.js        換
 *   node tools/rec_swap.js check  只檢查有沒有都是最新的 */
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..'), H = 'var REC = (function () {', K = '  return { supported: supported,';
const src = fs.readFileSync(path.join(R, 'review2/_rec.js'), 'utf8'), core = src.slice(src.indexOf(H)).trimEnd(), END = '\n})();'; if (!core.endsWith(END) || core.split(K).length !== 2) throw new Error('review2/_rec.js 的開頭或結尾改了，換不進去');
const XM = "  function srGo() { SRTXT = []; SRDONE = null; srStart(); }\n  function srEnd(cb) { var d = false; function f() { if (d) return; d = true; cb(SRTXT.slice()); } if (SR) { SRDONE = f; try { SR.stop(); } catch (e) { f(); } setTimeout(f, 1600); } else f(); }\n  return { srGo: srGo, srEnd: srEnd, supported: supported,";
const L = ['review2/index.html', 'review2/secret.html', 'review2/story.html', 'review2/test.html', 'dream/write.html', 'dream/test.html', 'reading/index.html', 'reading/s.html', 'snd/index.html', 'g3l3/b6/index.html', 'g3sent/index.html', 'g4sent/index.html', 'xmas/rec.js'];
const chk = process.argv[2] === 'check'; let bad = 0, n = 0;
L.forEach(f => { const p = path.join(R, f), s = fs.readFileSync(p, 'utf8'), want = f === 'xmas/rec.js' ? core.replace(K, () => XM) : core, a = s.indexOf(H), b = s.indexOf(END, a) + END.length; if (a < 0 || b < a || s.indexOf(H, a + 5) > 0) { bad++; console.log('❌ ' + f + '：找不到錄音程式'); return; }
  if (s.slice(a, b) === want) return; if (chk) { bad++; console.log('❌ ' + f + '：不是最新的（node tools/rec_swap.js）'); return; } fs.writeFileSync(p, s.slice(0, a) + want + s.slice(b)); n++; });
console.log((bad ? '❌ ' : '✅ ') + '錄音程式 ' + L.length + ' 個網頁' + (chk ? '' : '，換了 ' + n + ' 個')); process.exit(bad ? 1 : 0);
