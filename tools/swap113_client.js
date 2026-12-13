/* tools/swap113_client.js — 2026-12-13 第一百一十三次 老師 12：學生 密碼 改 7 碼（3 個 小寫 字母＋4 個 數字）。
 * 已經 build 好 的 頁 裡 的 成績 小幫手（score/_client.js 內嵌）：把「scPwStep0 … scPwKey」那 一段 換成 新 的（從 剛 build 的 spell/index.html 拿）。 */
const fs = require('fs'), cp = require('child_process');
const A = 'function scPwStep0(id,done)', Z = '/* 2026-10-31 第三十五次 第 12 點';
const src = fs.readFileSync('spell/index.html', 'utf8'), i0 = src.indexOf(A), i1 = src.indexOf(Z, i0); if (i0 < 0 || i1 < 0 || src.indexOf('nl:3,nt:7') < 0) throw new Error('spell/index.html 沒有 新 的 密碼 程式');
const NEW = src.slice(i0, i1); let n = 0, bad = [];
cp.execSync("grep -rl 'function scPwStep0' --include=*.html .", { maxBuffer: 1e8 }).toString().trim().split('\n').forEach(f => { const s = fs.readFileSync(f, 'utf8'), a = s.indexOf(A), z = s.indexOf(Z, a);
  if (a < 0 || z < 0) { bad.push(f); return; } const o = s.slice(0, a) + NEW + s.slice(z); if (o !== s) { fs.writeFileSync(f, o); n++; } });
const left = cp.execSync("grep -rl 'function scPwStep0' --include=*.html .", { maxBuffer: 1e8 }).toString().trim().split('\n').filter(f => fs.readFileSync(f, 'utf8').indexOf('nl:3,nt:7') < 0).join('\n');
console.log('換 了 ' + n + ' 頁' + (bad.length ? '；找不到 段落：' + bad.join(' ') : '') + (left ? '；還 沒 換：\n' + left : '；全部 換好'));
