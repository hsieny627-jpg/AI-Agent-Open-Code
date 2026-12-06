/* lesson/_t75.js — 第七十五次（2026-12-06）老師 上課 版（三、四年級 g3l34/teach、g4l34/teach 共用；g3l34/teach/_data.js 的 mkFix 插進去）
 *  ⑪ 只 看 中文 時（英文 N），句號「。」不 蓋 最後 一個 字
 *  ⑫ 唸到 的 字：英文 放大 發亮，正下方 的 中文 也 稍微 放大 發亮
 *  ⑬ 每 一頁 字卡 正下方〔⏸ 暫停〕〔🔁 唸 2 次〕（在〔🔊 唸 3 次〕的 左邊）；點 句子（字 和 字 中間 的 空白）＝ 唸 整句，點 字 ＝ 唸 那個 字（原本 就 有）
 */
const CSS =
  '#card.no-en .tk.tight{margin-left:.06em!important}' +
  '#card .tk .zh{transition:transform .25s,color .25s,text-shadow .25s}' +
  '#card .tk.spk .zh{transform:scale(1.16);color:#fff!important;text-shadow:0 0 .35em rgba(255,226,122,.85)}' +
  '#card .tk.spk:not(.kw) .en{filter:brightness(1.3) drop-shadow(0 0 .1em rgba(255,226,122,.7))}' +
  /* 第七十五次：iPad 橫 放（1024）一排 放不下 ➜ 這 兩顆 移到 最 左邊（一排 不 折行，卡片 才 不會 被 縮小）*/
  '@media (min-aspect-ratio:1/1){.t75row.t75L{position:relative}.t75L .t75R{position:static}.t75L #t75p,.t75L #t75r{position:absolute;top:50%;transform:translateY(-50%);font-size:16px!important;padding-left:10px!important;padding-right:10px!important;margin:0!important}.t75L #t75p{left:4px}.t75L #t75r{left:76px}}' +
  /* 直 的 iPad：兩顆 小 一點，按鈕 只 排 兩行（不 多 佔 一行）*/
  '@media (max-aspect-ratio:1/1){#t75p,#t75r{font-size:16px!important;padding-left:9px!important;padding-right:9px!important}}' +
  '#t75p.on,#t75r.on{background:#FFD24A!important;color:#3A2600!important;border-color:#FFD24A!important}';
const HTML = '<script>(function(){var s=document.getElementById("say3");if(!s)return;' +
  'var p=document.createElement("button");p.id="t75p";p.type="button";p.textContent="⏸ 暫停";' +
  'var r=document.createElement("button");r.id="t75r";r.type="button";r.textContent="🔁 唸 2 次";s.parentNode.insertBefore(p,s);s.parentNode.insertBefore(r,s);s.parentNode.classList.add("t75R");s.parentNode.parentNode.classList.add("t75row");' +
  /* 一排 放不下（按鈕 折到 第二行）➜ 這 兩顆 移到 最 左邊；左邊 也 放不下 ＝ 照舊 */
  'var R=s.parentNode,W=R.parentNode,fit=function(){W.classList.remove("t75L");var k=[].slice.call(R.children).filter(function(x){return x.offsetWidth&&getComputedStyle(x).position!=="absolute"});if(!k.length||innerWidth<innerHeight)return;var t=k[0].getBoundingClientRect().top;if(!k.some(function(x){return Math.abs(x.getBoundingClientRect().top-t)>4}))return;W.classList.add("t75L");var y=document.getElementById("ynGrp"),z=W.firstElementChild;var o=y&&W.contains(y)?y:z;if(o&&r.getBoundingClientRect().right>o.getBoundingClientRect().left-4)W.classList.remove("t75L")};fit();addEventListener("resize",fit);setTimeout(fit,600);' +
  'p.onclick=function(){try{stopPlay()}catch(e){}try{sayStop()}catch(e){}r.classList.remove("on");var b3=document.getElementById("say3");if(b3)b3.classList.remove("on")};' +
  'r.onclick=function(){try{stopPlay();showAll();sayStop()}catch(e){}var n=0,my=window.i;r.classList.add("on");' +
  'var one=function(){if(window.i!==my||!r.classList.contains("on"))return;sayCard({done:function(){if(window.i!==my)return;if(++n<2)R3T=setTimeout(one,800);else r.classList.remove("on")}})};one()};' +
  /* 點 句子：點到 一行 的 空白（不是 字、不是 按鈕）＝ 唸 那 一行 */
  'var cd=document.getElementById("card");if(cd)cd.addEventListener("click",function(e){var t=e.target;if(!t.closest||t.closest(".tk,button,a,.sub,.gxtb,.gxbar"))return;' +
  'var L=t.closest(".crow .line,.eqrow .line,.line");if(!L)return;var ts=[].slice.call(L.querySelectorAll(".tk")).filter(function(x){return !x.classList.contains("hide")});if(!ts.length)return;' +
  'e.stopPropagation();try{sayStop();sayEls(ts)}catch(er){}},true)})()</script>';
module.exports = { CSS: CSS, HTML: HTML };
