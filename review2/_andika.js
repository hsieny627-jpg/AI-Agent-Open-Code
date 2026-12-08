/* review2/_andika.js — 第八十五次 老師：「Review 2 所有 的 英文 字體 改成 Andika」。
 * 每 個 review2 網頁（含 cards/）的 </head> 前面 放 一段 字型（Andika 只 有 拉丁 字母，中文 自動 用 下一個 字型）。
 * 每 個 build 最後 都 會 呼叫（require），也 可以 單獨 跑：node review2/_andika.js */
const fs = require('fs'), path = require('path');
const TAG = '<style id="r2andika">@font-face{font-family:Andika;src:url(%F%/andika-400.woff2) format("woff2");font-weight:400}@font-face{font-family:Andika;src:url(%F%/andika-700.woff2) format("woff2");font-weight:700 900}' +
  'html body,html body *{font-family:Andika,"PingFang TC","Noto Sans TC","Microsoft JhengHei","Heiti TC",sans-serif!important}</style>';
function fix(file, fontDir) { let s = fs.readFileSync(file, 'utf8'); s = s.replace(/<style id="r2andika">[\s\S]*?<\/style>/, '');
  const t = TAG.replace(/%F%/g, fontDir); if (!/<\/head>/i.test(s)) return 0; s = s.replace(/<\/head>/i, t + '</head>'); fs.writeFileSync(file, s); return 1; }
function run() { let n = 0; const D = __dirname;
  fs.readdirSync(D).filter(f => /\.html$/.test(f)).forEach(f => { n += fix(path.join(D, f), '../words/fonts'); });
  const C = path.join(D, 'cards'); if (fs.existsSync(C)) fs.readdirSync(C).filter(f => /\.html$/.test(f)).forEach(f => { n += fix(path.join(C, f), '../../words/fonts'); });
  return n; }
module.exports = run;
if (require.main === module) console.log('Andika：' + run() + ' 頁');
