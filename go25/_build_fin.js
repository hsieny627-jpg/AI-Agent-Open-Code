/* go25/_build_fin.js — 2026-11-26 第六十五次：🏁 期末 25 題 闖關 的 專屬 網址＋QR（go25/fin.html；?g=3、?g=4 ＝ 只 放 一個 年級）
 * 截止 日期 ＝ score/_cfin.js 的 DUE（老師 還 沒 給 ＝ 不 寫）。總首頁 build（words/_build_hub.js）會 順便 跑 這一支。
 *   node go25/_build_fin.js */
const fs = require('fs'), path = require('path');
function build() {
  const CF = require('../score/_cfin.js'), src = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
  const css = src.slice(src.indexOf('<style>'), src.indexOf('</style>') + 8);
  const due = g => CF.DUE[g] ? '📅 期末 複習 任務（' + (g === 3 ? '三' : '四') + '年級）：' + CF.DUE[g] : '';
  const html = `<!doctype html>
<html lang="zh-Hant"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>期末 25 題 闖關 QR</title>
<!-- go25/_build_fin.js 產生（不要 直接 改）-->
${css}</head>
<body>
<div class="top"><h1>🏁 期末 25 題 闖關（回家 練習）</h1><a class="bt hub" href="../index.html">🏠 回 總首頁</a><a class="bt" href="../teacher/index.html">回 老師看板</a><button onclick="print()">🖨 列印</button></div>
<div class="say">老師依課本、習作自己設計的期末複習練習題。<span id="due" style="color:#FFE07A"></span></div>
<div class="cards" id="cards"></div>
<div class="how">📱 掃 QR ➜ 打 班級號碼＋密碼 ➜ 馬上 開始 第 1 題　·　成績 自動 進 老師看板</div>
<script src="../score/qr.js"></script>
<script>
var G=[[3,'三年級','g3mid/fin.html','g3',${JSON.stringify(due(3))}],[4,'四年級','midterm/fin.html','g4',${JSON.stringify(due(4))}]],m=/[?&]g=([34])/.exec(location.search);if(m){G=G.filter(function(g){return String(g[0])===m[1]});document.body.classList.add('one')}
function abs(p){return new URL('../'+p,location.href).href}
var D=G.map(function(g){return g[4]}).filter(Boolean);if(D.length)document.getElementById('due').innerHTML='<br>'+D.join('<br>');
document.getElementById('cards').innerHTML=G.map(function(g){var u=abs(g[2]),q='';try{var c=qrcode(0,'M');c.addData(u);c.make();q=c.createSvgTag({cellSize:8,margin:2,scalable:true})}catch(e){q='QR Code 做不出來'}
 return '<div class="c '+g[3]+'"><h2>🏁 '+g[1]+' 期末 25 題 闖關</h2><div class="qr">'+q+'</div><div class="u">'+u+'</div><div class="b"><button data-u="'+u+'">📋 複製 網址</button><a class="bt go" href="'+u+'">▶ 打開</a><a class="bt" href="?g='+g[0]+'">🔍 放大</a></div></div>'}).join('');
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-u]');if(!b)return;var t=b.getAttribute('data-u'),ok=function(){var o=b.textContent;b.textContent='✅ 複製 好了';setTimeout(function(){b.textContent=o},1600)};
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,fb);else fb();function fb(){var a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch(x){}a.remove();ok()}});
</script>
</body></html>`;
  fs.writeFileSync(path.join(__dirname, 'fin.html'), html);
}
if (require.main === module) { build(); console.log('go25/fin.html 好了'); }
module.exports = build;
