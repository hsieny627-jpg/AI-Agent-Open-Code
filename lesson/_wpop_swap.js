/* lesson/_wpop_swap.js — 改 了 _wpop.js 以後，把 已經 build 好 的 頁面 裡 的 秒懂 頁 CSS／程式 換成 新 的（不用 每 個 網站 重 build）
   node lesson/_wpop_swap.js　（CSS ＝ 從「#wpop{position:fixed」到「#wpop .wpbt .c.on{…}」；程式 ＝ <script>/* 🔍 lesson/_wpop.js *\/ 那 一段）
   ⚠ 有 自己 SYLMAP 的 頁（g3l34、g4l34 的 學生 版／老師 版）用 自己 的 _build.js 重 build */
const fs = require('fs'), path = require('path'), N = require('./_wpop.js'), R = path.join(__dirname, '..');
const C0 = '#wpop{position:fixed;inset:0', C1 = '#wpop .wpbt .c.on{background:#FFD24A;color:#2A1D00}', H0 = '<script>/* 🔍 lesson/_wpop.js */';
let files = 0, css = 0, js = 0; const skip = ['g3l34/index.html', 'g3l34/teach/index.html', 'g4l34/index.html', 'g4l34/teach/index.html'];
(function walk(d) { for (const f of fs.readdirSync(d)) { if (f === 'node_modules' || f === '.git') continue; const p = path.join(d, f), st = fs.statSync(p);
  if (st.isDirectory()) { walk(p); continue; } if (!/\.html$/.test(f) || skip.includes(path.relative(R, p))) continue;
  let s = fs.readFileSync(p, 'utf8'), t = s; if (!t.includes(H0) && !t.includes(C0)) continue;
  let a = t.indexOf(C0); while (a >= 0) { const b = t.indexOf(C1, a); if (b < 0) break;
    /* 第一百五十次：重設樣式（all:unset）放在 C0 前面 ➜ 換的時候把舊的一起拿掉，不然每跑一次就多一份 */
    let m; while ((m = /#wpop \.wpl,#wpop \.wpc,[^{}]*\{all:unset\}(?:[^{}]*\{content:none\})?$/.exec(t.slice(Math.max(0, a - 3000), a)))) a -= m[0].length, t = t.slice(0, a) + t.slice(a + m[0].length);
    const e = t.indexOf(C1, a); t = t.slice(0, a) + N.CSS + t.slice(e + C1.length); css++; a = t.indexOf(C0, a + N.CSS.length); }
  a = t.indexOf(H0); while (a >= 0) { const b = t.indexOf('</script>', a); t = t.slice(0, a) + N.HTML + t.slice(b + 9); js++; a = t.indexOf(H0, a + N.HTML.length); }
  if (t !== s) { fs.writeFileSync(p, t); files++; } } })(R);
console.log('換 了 ' + files + ' 頁（CSS ' + css + '、程式 ' + js + '）');
