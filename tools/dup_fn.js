/* tools/dup_fn.js — 同一層有沒有兩個同名的 function（後面的會偷偷蓋掉前面的）。用法：node tools/dup_fn.js 檔案1 檔案2…
   教訓 2027-01-01：review2/_rec.js 新寫的 drop() 蓋掉原本關麥克風的 drop(s) ➜ 平板「麥克風還是關著」，整場口說 0 分（整場走一遍才抓到，還沒上線）。改了共用程式就跑一次。 */
'use strict';
const fs = require('fs'), A = (() => { for (const p of ['/opt/node-tools/node_modules/acorn', 'acorn', '/opt/node22/lib/node_modules/acorn']) try { return require(p); } catch (e) { } return null; })();
if (!A) { console.log('⚠ 這台電腦沒有 acorn，不能檢查'); process.exit(2); }
let bad = 0; process.argv.slice(2).forEach(f => { let t; try { t = A.parse(fs.readFileSync(f, 'utf8'), { ecmaVersion: 2022, sourceType: 'script', allowReturnOutsideFunction: true }); } catch (e) { console.log('❌ ' + f + ' 讀不懂 ' + e.message.slice(0, 90)); bad++; return; }
  const out = []; (function walk(n) { if (!n || typeof n !== 'object') return; if (Array.isArray(n)) { const m = {}; n.forEach(x => { if (x && x.type === 'FunctionDeclaration') { if (m[x.id.name]) out.push(x.id.name); m[x.id.name] = 1; } }); n.forEach(walk); return; } for (const k in n) if (k !== 'type' && n[k] && typeof n[k] === 'object') walk(n[k]); })(t.body);
  if (out.length) { bad++; console.log('❌ ' + f + ' 有同名的 function：' + [...new Set(out)].join('、')); } });
console.log(bad ? '❌ ' + bad + ' 個檔有問題' : '✅ ' + (process.argv.length - 2) + ' 個檔，沒有同名的 function'); process.exit(bad ? 1 : 0);
