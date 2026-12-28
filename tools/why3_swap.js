/* tools/why3_swap.js — 答錯頁「🔍 關鍵在這裡」（score/_why3.js）放在 27 個網頁裡面；改了那一支以後，不用每個網頁都重做一次：
 *   node tools/why3_swap.js [舊的版本，不給 ＝ HEAD]      把每個網頁裡舊的那一段原封不動換成新的
 *   node tools/why3_swap.js check                         只檢查：有沒有網頁還留著別的版本 */
const fs = require('fs'), path = require('path'), cp = require('child_process'), vm = require('vm'), R = path.join(__dirname, '..'), A = process.argv[2] || 'HEAD', CK = A === 'check';
const load = src => { const m = { exports: {} }; vm.runInNewContext('(function(module,exports,require){' + src + '\n})', {})(m, m.exports, require); return m.exports.js; };
const cur = load(fs.readFileSync(path.join(R, 'score', '_why3.js'), 'utf8')), old = CK ? '' : load(cp.execFileSync('git', ['show', A + ':score/_why3.js'], { cwd: R, maxBuffer: 1e8 }).toString());
const L = cp.execSync("git grep -l '@keyframes w3z{' -- '*.html'", { cwd: R }).toString().split('\n').filter(f => f && !/^listen\//.test(f)); let n = 0; const bad = [];
L.forEach(f => { const p = path.join(R, f); let s = fs.readFileSync(p, 'utf8'); if (s.indexOf(cur) >= 0) return; if (!CK && old && s.split(old).length === 2) { s = s.split(old).join(cur); fs.writeFileSync(p, s); n++; return; } bad.push(f); });
console.log((bad.length ? '✗ 還留著別的版本：' + bad.join('、') + '\n' : '') + L.length + ' 個網頁，換了 ' + n + ' 個，不對的 ' + bad.length + ' 個'); process.exit(bad.length ? 1 : 0);
