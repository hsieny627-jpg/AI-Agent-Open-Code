/* live/_prog_page.js ➜ live/prog.html：🚀 進步 之星 怎麼 算（秒懂 動畫）
   2026-12-15 第一百一十九次（老師 乙：100% 杜絕 爭議，學生 真正 理解）。算法 的 唯一 真相 ＝ live/_cr_host.js 的 crHB／vsP／vsKeep／vsTop
   （改 算法 ＝ 這一頁 一起 改；量測 live/_verify_119.js 會 用 真的 vsP 算 這一頁 的 例子）。*/
const fs = require('fs'), path = require('path');
const EX = { past: [60, 70, 80], now: 85, gpPast: [50, 60, 70], gpNow: 65 };   /* 例子：💯 平均 70 ➜ 85 ＝ ＋15；⚡ 平均 60 ➜ 65 ＝ ＋5；（15＋5）÷2 ＝ ＋10 */
const avg = a => Math.round(a.reduce((x, y) => x + y, 0) / a.length * 10) / 10;
const A = avg(EX.past), D = EX.now - A, G = avg(EX.gpPast), DG = EX.gpNow - G, BOTH = (D + DG) / 2;
const bar = (v, c, lab, i) => `<div class="b" style="--v:${v};--c:${c};--i:${i}"><i></i><b>${v}</b><span>${lab}</span></div>`;
const S = [
  ['🌟 進步 之星 ＝ 跟「自己」比', `<div class="vs"><div class="me old">🧒<span>以前 的 你</span></div><div class="arr">➜</div><div class="me">🧒✨<span>這一次 的 你</span></div></div><p class="k">不是 跟 同學 比，是 跟 <b>自己</b> 比！</p>`],
  ['📚 同一個 任務 才 比', `<div class="row"><div class="tk ok">📝 25 題 闖關<br>↕<br>📝 25 題 闖關 <b>✔ 比</b></div><div class="tk no">📝 25 題 闖關<br>↕<br>✏️ 拼字 練習 <b>✖ 不比</b></div></div>`],
  ['🕒 先 算：最近 3 次 的 平均', `<div class="bars">${EX.past.map((v, i) => bar(v, '#7db7ff', '第 ' + (i + 1) + ' 次', i)).join('')}<div class="eq">＝</div>${bar(A, '#ffd54a', '平均', 3)}</div><p class="k">(${EX.past.join(' ＋ ')}) ÷ 3 ＝ <b>${A}</b></p>`],
  ['📈 這一次 − 平均 ＝ 進步', `<div class="bars">${bar(A, '#ffd54a', '平均', 0)}${bar(EX.now, '#5be28a', '這一次', 1)}</div><p class="k">${EX.now} − ${A} ＝ <b class="up">📈 ＋${D}</b></p>`],
  ['⚡ 有 遊戲 積分 的 任務：兩個 一起 算', `<p class="s">✍️ 字母 書寫、🔠 A～Z、⚔️ 左右 對戰</p><div class="two"><div>💯 正確率 進步 <b class="up">＋${D}</b></div><div>⚡ 遊戲 積分 進步 <b class="up">＋${DG}</b></div></div><p class="k">( ${D} ＋ ${DG} ) ÷ 2 ＝ <b class="up">📈 ＋${BOTH}</b></p>`],
  ['✋ 這些 時候 不比', `<ul class="no3"><li><span>✍️</span>答 不到 <b>5 題</b></li><li><span>🆕</span><b>第一次</b> 玩（還 沒有 以前 的 你）</li><li><span>🌱</span>沒有 進步：<b>不扣分</b>，只是 這次 不上榜</li></ul>`],
  ['🛡 保持 滿分 也 很 厲害', `<div class="vs"><div class="me">💯<span>以前 100</span></div><div class="arr">➜</div><div class="me">💯<span>這次 100</span></div></div><p class="k">100 沒辦法 再 多 ➜ 寫 在 <b>🛡 保持 滿分</b>，一樣 被 稱讚</p>`],
  ['☁️ 紀錄 放 在 雲端', `<div class="vs"><div class="me">💻<span>電腦 A</span></div><div class="arr">☁️</div><div class="me">💻<span>電腦 B</span></div></div><p class="k">換 哪一台 電腦 都 一樣 ➜ <b>公平</b></p><p class="s">進步 最多 的 <b>前 5 名</b> 上台 領 🌟</p>`]
];
const html = `<!DOCTYPE html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>🚀 進步 之星 怎麼 算</title><style>
*{box-sizing:border-box}html,body{margin:0;height:100%;background:radial-gradient(circle at 50% 0,#3a2a7a,#120a2e 70%);color:#fff;font-family:system-ui,"PingFang TC","Microsoft JhengHei",sans-serif;overflow:hidden}
#st{position:absolute;inset:0 0 clamp(78px,12vh,120px) 0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:2vh 3vw;text-align:center}
h1{font-size:clamp(32px,5.2vw,72px);margin:0 0 3vh;animation:pop .5s both}
.k{font-size:clamp(28px,3.6vw,52px);margin:2.5vh 0 0;animation:up .6s 1.8s both}.s{font-size:clamp(24px,2.8vw,40px);margin:1vh 0;color:#ffe9a0;animation:up .6s .4s both}
.up{color:#5be28a}b{color:#ffd54a}.up b,b.up{color:#5be28a}
.vs{display:flex;align-items:center;gap:4vw}.me{font-size:clamp(60px,9vw,140px);display:flex;flex-direction:column;align-items:center;animation:pop .6s both}.me:nth-child(3){animation-delay:.9s}.me span{font-size:clamp(24px,2.6vw,38px)}.me.old{opacity:.7}
.arr{font-size:clamp(50px,7vw,110px);animation:pop .5s .5s both}
.row,.two{display:flex;gap:3vw;flex-wrap:wrap;justify-content:center}.tk{font-size:clamp(26px,3vw,44px);padding:2vh 2.5vw;border-radius:24px;background:#ffffff18;border:4px solid #5be28a;animation:pop .6s both}.tk.no{border-color:#ff6b6b;animation-delay:.9s}.tk.no b{color:#ff8a8a}.tk.ok b{color:#5be28a}
.two div{font-size:clamp(26px,3vw,44px);padding:2vh 2vw;border-radius:20px;background:#ffffff18;animation:pop .6s both}.two div+div{animation-delay:.7s}
.bars{display:flex;align-items:flex-end;gap:2.5vw;height:42vh}.b{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;width:clamp(70px,9vw,140px)}
.b i{display:block;width:100%;height:calc(var(--v)*1%);background:var(--c);border-radius:14px 14px 4px 4px;transform-origin:bottom;animation:grow .9s calc(var(--i)*.45s) both}
.b b{font-size:clamp(28px,3.4vw,50px);order:-1;animation:up .4s calc(var(--i)*.45s + .7s) both}.b span{font-size:clamp(22px,2.4vw,34px);margin-top:.6vh}
.eq{font-size:clamp(40px,5vw,80px);align-self:center;animation:pop .4s 1.4s both}
.no3{list-style:none;padding:0;margin:0;text-align:left}.no3 li{font-size:clamp(28px,3.4vw,50px);margin:1.6vh 0;animation:up .6s both}.no3 li:nth-child(2){animation-delay:.9s}.no3 li:nth-child(3){animation-delay:1.8s}.no3 span{display:inline-block;width:1.6em}
#bar{position:absolute;left:0;right:0;bottom:0;height:clamp(78px,12vh,120px);display:flex;align-items:center;justify-content:center;gap:2vw;background:#0008}
#bar button{font-size:clamp(24px,2.6vw,36px);min-height:60px;min-width:80px;padding:0 1.4em;border-radius:16px;border:0;background:#ffffff22;color:#fff;font-weight:700;cursor:pointer}#bar button.go{background:#ffd54a;color:#3a2000}
#pg{font-size:clamp(22px,2.4vw,32px);min-width:4em;text-align:center}#tm{position:absolute;left:0;bottom:clamp(78px,12vh,120px);height:6px;background:#ffd54a;width:0}
@keyframes pop{from{opacity:0;transform:scale(.4)}}@keyframes up{from{opacity:0;transform:translateY(30px)}}@keyframes grow{from{transform:scaleY(0)}}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}
</style></head><body><div id="st"></div><div id="tm"></div><div id="bar"><button id="pv">◀</button><button id="pp">⏸ 暫停</button><span id="pg"></span><button id="nx" class="go">▶</button><button id="rp">🔁 再 看 一次</button></div>
<script>var S=${JSON.stringify(S)},i=0,T=null,P=0,MS=window.__PGFAST?300:8000;
function draw(){var s=S[i];document.getElementById('st').innerHTML='<h1>'+s[0]+'</h1>'+s[1];document.getElementById('pg').textContent=(i+1)+' ／ '+S.length;var t=document.getElementById('tm');t.style.transition='none';t.style.width='0';clearTimeout(T);if(P||i===S.length-1)return;setTimeout(function(){t.style.transition='width '+MS+'ms linear';t.style.width='100%'},30);T=setTimeout(function(){i++;draw()},MS)}
document.getElementById('nx').onclick=function(){if(i<S.length-1){i++;draw()}};document.getElementById('pv').onclick=function(){if(i>0){i--;draw()}};
document.getElementById('rp').onclick=function(){i=0;P=0;document.getElementById('pp').textContent='⏸ 暫停';draw()};
document.getElementById('pp').onclick=function(){P=!P;this.textContent=P?'▶ 繼續':'⏸ 暫停';draw()};
document.addEventListener('keydown',function(e){if(e.key==='ArrowRight')document.getElementById('nx').click();if(e.key==='ArrowLeft')document.getElementById('pv').click()});window.__PG={S:S,EX:${JSON.stringify({A, D, G, DG, BOTH, EX})}};draw();</script></body></html>`;
fs.writeFileSync(path.join(__dirname, 'prog.html'), html);
module.exports = { A, D, DG, BOTH, EX };
