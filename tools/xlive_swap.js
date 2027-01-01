/* tools/xlive_swap.js — 「平板自己跳到老師開的任務」（live/_xlive_rt.js）放在 40 個網頁裡面；改了那一支以後，不用每個網頁都重做一次：
 *   node tools/xlive_swap.js [舊的版本，不給 ＝ origin/main]      把每個網頁裡舊的那一段原封不動換成新的
 *   node tools/xlive_swap.js check                               只檢查：有沒有網頁還留著別的版本
 * 教訓（2026-12-27 第一百五十次）：加了新任務（期末句型 se），只有現場任務自己的網頁知道；平板停在別的任務的網頁 ＝ 跳到錯的地方。 */
const fs = require('fs'), path = require('path'), cp = require('child_process'), R = path.join(__dirname, '..'), A = process.argv[2] || 'origin/main', CK = A === 'check';
const cur = fs.readFileSync(path.join(R, 'live', '_xlive_rt.js'), 'utf8').trim(), old = CK ? '' : cp.execFileSync('git', ['show', A + ':live/_xlive_rt.js'], { cwd: R, maxBuffer: 1e8 }).toString().trim();
const L = cp.execSync("git grep -l 'function LVPAGE(' -- '*.html'", { cwd: R }).toString().split('\n').filter(f => f && !/^listen\//.test(f)); let n = 0; const bad = [];
L.forEach(f => { const p = path.join(R, f); let s = fs.readFileSync(p, 'utf8'); if (s.indexOf(cur) >= 0) return; if (!CK && old && s.split(old).length === 2) { s = s.split(old).join(cur); fs.writeFileSync(p, s); n++; return; }
  /* 現場任務自己的兩頁放的是別的寫法（live/_build.js 只拿 LVPAGE 那一行） */ const line = cur.split('\n').filter(x => /^function LVPAGE\(/.test(x))[0]; if (/^live\//.test(f) && s.indexOf(line) >= 0) return; if (f === 'vs/say.html' && /var XWP=/.test(s)) return;   /* 口說頁由 vs/_say_build.js 從 index.html 產生（多認得一個網頁）*/ bad.push(f); });
console.log((bad.length ? '✗ 還留著別的版本：' + bad.join('、') + '\n' : '') + L.length + ' 個網頁，換了 ' + n + ' 個，不對的 ' + bad.length + ' 個'); process.exit(bad.length ? 1 : 0);
