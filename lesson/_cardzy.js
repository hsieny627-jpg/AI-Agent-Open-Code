/* lesson/_cardzy.js — 字卡 引擎（sentences/_build_cards.js）的 頁面 右上角〔無〕〔雙語注音〕〔KK〕〔IPA〕（2026-12-03 第七十次 第 2 點）
 *
 * 老師：三年級 第三、四課「老師 上課 版」和「學生 自學 版」每 一頁 秒懂 動畫 右上角 都 要 有〔無〕〔雙語注音〕〔KK〕〔IPA〕；
 *       🔒 以後「秒懂 動畫＋字卡」一律 這樣（寫 在 lesson/CLAUDE.md 第 22 條）。按鈕 名字 老師 選 乙：保持「雙語注音」。
 * 做法：build 的 時候 把 這一頁 每 一個 英文 字 先 用 lesson/_zy.js 拆好（字母 ➜ 正下方 方塊），
 *       網頁 上 按〔雙語注音〕〔KK〕〔IPA〕＝ 每 一個 字（.tk 的 .en）換成「字母 一欄 一欄、正下方 方塊」；按〔無〕＝ 換 回 原本 的 樣子。
 *       顏色 跟 學生 版 一樣：子音 藍 方框、母音 紅 方框、不 發音 灰、唸 字母 名字 的 母音 紅 字 黃底、th sh ng 水藍、’ 紅。
 *       開 了 一定 簡潔：圖示 那 一層 先 收起來、字 跟 字 拉開；預設「無」。
 *       縮寫 動畫 正在 變身 的 那 一個 字（裡面 有 .lt）不 換（動畫 要 用 原本 的 字母）。
 *       字卡 上面 留 按鈕 的 高度（#card padding-top），字 永遠 不會 被 按鈕 蓋到。
 * 用法：const CZ = require('../../lesson/_cardzy.js')(全部 卡片 的 字);  CSS += CZ.CSS;  頁面 </body> 前面 塞 CZ.HTML
 */
const { zy } = require('./_zy.js');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
function tile(t) {
  const la = /^[a-zθð]$/.test(t.t) ? ' la' : '', kp = '<i class="k">' + esc(t.kk) + '</i><i class="p">' + esc(t.ipa) + '</i>';
  if (t.st) return '<span class="zqt c st"><i class="z"><span>' + t.t + '</span><span>' + t.s + '</span></i>' + kp + '</span>';
  return '<span class="zqt ' + t.c + la + '"><i class="z">' + t.t + (t.s ? '<sup>' + t.s + '</sup>' : '') + '</i>' + kp + '</span>';
}
function wordHTML(w, sOf) {
  const g = zy(w, sOf ? 's' : '');
  if (!g) return null;
  return g.map(o => '<span class="zq ' + o.k + '"><b>' + esc(o.l) + '</b><span class="zqz">' + o.t.map(tile).join('') + '</span></span>').join('');
}
module.exports = function (words) {
  const M = {}, miss = [];
  [...new Set(words)].forEach(w0 => {
    const w = String(w0).replace(/’/g, "'");
    if (!/[A-Za-z]/.test(w) || /_/.test(w) || /[^A-Za-z' ]/.test(w)) return;
    /* 第七十一次：兩個 字 一格（living room ＝ 客廳）➜ 兩個 字 各自 拆，中間 空 一格 */
    const hs = w.split(' ').map(x => wordHTML(x)); if (hs.some(h => h == null)) { miss.push(w); return; } M[w] = hs.join('<span class="zq gsp"><b>&nbsp;</b></span>');
    if (/^'s$/i.test(w)) M["'s.s"] = wordHTML(w, 1);
  });
  if (miss.length) throw new Error('雙語 注音：這些 字 lesson/_zy.js 查不到（加 進 W）：' + miss.join(', '));
  const CSS =
    '#mdsw{position:fixed;z-index:40;top:calc(var(--tabH,64px) + clamp(16px,2.4vh,26px));right:clamp(30px,3.4vw,46px);display:inline-flex;border:3px solid #6F86A6;border-radius:14px;overflow:hidden}' +
    '#mdsw button{min-height:48px;min-width:60px;padding:2px 14px;background:#22324A;color:#fff;font-weight:700;font-size:clamp(18px,2.5vh,22px);font-family:inherit;border:0;border-left:2px solid #6F86A6;cursor:pointer}' +
    '#mdsw button:first-child{border-left:0}#mdsw button.on{background:var(--gold,#FFD24A);color:#3A2600}' +
    'body.tqon #mdsw{display:none}' +
    '.zq{display:inline-flex;flex-direction:column;align-items:center;vertical-align:top}.zq>b{font-weight:inherit;color:inherit;white-space:nowrap;padding:0 .02em}' +
    '.zq.v>b{color:#FF5A5A}.zq.nm>b{color:#C00000;background:#FFD400;border-radius:.12em;box-shadow:0 0 .16em rgba(255,212,0,.85)}.tk.wy .zq.nm>b,.tk.wg .zq.nm>b,.tk.wp .zq.nm>b{box-shadow:0 0 0 .05em #fff}.zq.x>b{color:#8C92A3}.zq.dg>b{color:#7FE3FF}.zq.apo>b{color:#FF4D4D}' +
    '.zqz{display:flex;gap:.14em;padding:0 .07em;font-size:.48em;margin-top:.16em;min-height:1.4em;align-items:center;line-height:1}' +
    '.zqt{display:inline-flex;align-items:center;justify-content:center;position:relative;min-width:1.3em;height:1.4em;padding:0 .14em;border-radius:.3em;' +
    'font:900 1em/1 "Noto Sans TC","Microsoft JhengHei",sans-serif;color:#fff;text-shadow:0 1px 1px rgba(0,0,0,.25)}' +
    '.zqt.c{background:#90C2E7}.zqt.v{background:#F4A69E}.zqt.la{font-family:inherit}' +
    '.zq.zlt>b{color:inherit}.zq.zlt .zqz{transition:opacity .45s}.zq.zlt:has(.lt.go) .zqz{opacity:0}' +
    '.cmp .zqz{font-size:.5em}.fgrid .fa.zfa{display:inline-flex;align-items:flex-start;justify-content:flex-start}.fgrid .fa .zqz{font-size:.46em}' +
    '.zqt sup{position:absolute;top:.08em;right:.1em;font-size:.56em;line-height:1}.zqt:has(sup){padding-right:.62em;padding-left:.16em;min-width:1.9em}.zqt.st{flex-direction:column;line-height:.86}.zqt.st span{font-size:.66em}' +
    '.zqt i{font-style:normal}.zqt .k,.zqt .p{display:none;font-weight:700}' +
    'body.mdkk .zqt .z,body.mdip .zqt .z{display:none}body.mdkk .zqt .k,body.mdip .zqt .p{display:inline}body.mdkk .zqt.st,body.mdip .zqt.st{flex-direction:row}' +
    /* 開 了 一定 簡潔：圖示 層 收起來、字 跟 字 拉開 */
    'body.mdzh #card .tk>.ic,body.mdkk #card .tk>.ic,body.mdip #card .tk>.ic{display:none}' +
    'body.mdzh #card .tk:not(.tight),body.mdkk #card .tk:not(.tight),body.mdip #card .tk:not(.tight){margin-left:.14em;margin-right:.14em}';
  const HTML = '<div id="mdsw" role="group" aria-label="注音"><button data-md="0" class="on">無</button><button data-md="zh">雙語注音</button><button data-md="kk">KK</button><button data-md="ip">IPA</button></div>' +
    '<script>/* 第七十次 第 2 點：右上角〔無〕〔雙語注音〕〔KK〕〔IPA〕（預設 無）*/\n(function(){var ZY=' + JSON.stringify(M) + ',MD="0",q=0;' +
    'function apply(){var cd=document.getElementById("card");if(!cd)return;var ch=0;' +
    '[].forEach.call(cd.querySelectorAll(".tk[data-w]"),function(t){var en=t.querySelector(".en");if(!en)return;' +
    'if(MD==="0"){if(en.hasAttribute("data-zo")){var g0=en.querySelector(".lt.go");en.innerHTML=en.getAttribute("data-zo");en.removeAttribute("data-zo");if(g0){var l2=en.querySelector(".lt");if(l2)l2.classList.add("go")}ch=1}return}' +
    'if(en.hasAttribute("data-zo"))return;var lt=en.querySelector(".lt");if(!lt&&en.querySelector(".lo"))return;' +
    'var w=(t.getAttribute("data-w")||"").replace(/\\u2019/g,"\'"),k=w;' +
    'if(/^\'s$/i.test(w)){var pv=t.previousElementSibling;if(pv&&/^what$/i.test(pv.getAttribute("data-w")||""))k="\'s.s"}' +
    'var h=ZY[k];if(!h)return;' +
    /* 第七十二次 1(1)：縮寫 動畫 正在 變身 的 字（Where is 的 is、I am 的 am、I do not 的 not）也 要 有 注音：
       變身 的 那 一個 字母（.lt）原封不動 搬進 它 那 一欄，正下方 照樣 是 注音 方塊；字母 飛走（.go）那 一刻 它 的 方塊 一起 淡掉 */
    'if(lt){var rg=document.createRange();rg.setStart(en,0);rg.setEndBefore(lt);var n=rg.toString().length,tp=document.createElement("span");tp.innerHTML=h;' +
    'var bs=tp.querySelectorAll(".zq>b"),pos=0,hit=null,off=0;for(var j=0;j<bs.length;j++){var L=bs[j].textContent.length;if(!hit&&n>=pos&&n<pos+L){hit=bs[j];off=n-pos}pos+=L}' +
    'if(!hit)return;en.setAttribute("data-zo",en.innerHTML);var s0=hit.textContent;hit.textContent="";hit.appendChild(document.createTextNode(s0.slice(0,off)));hit.appendChild(lt);hit.appendChild(document.createTextNode(s0.slice(off+1)));' +
    'hit.parentNode.classList.add("zlt");en.innerHTML="";while(tp.firstChild)en.appendChild(tp.firstChild);ch=1;return}' +
    'en.setAttribute("data-zo",en.innerHTML);en.innerHTML=h;ch=1});' +
    /* 第七十二次 C1：主詞 表（.fgrid .fa）每 一個 英文 字 正下方 也 有 方塊（I am ＝ 兩個 字 各自 拆）*/
    '[].forEach.call(cd.querySelectorAll(".fgrid .fa"),function(fa){if(MD==="0"){if(fa.hasAttribute("data-zo")){fa.innerHTML=fa.getAttribute("data-zo");fa.removeAttribute("data-zo");ch=1}return}if(fa.hasAttribute("data-zo"))return;' +
    'var ws=fa.textContent.trim().split(/\\s+/),hs=ws.map(function(w){var ps=w.replace(/[.,?!]/g,"").replace(/\\u2019/g,"\'").split(/(?=\')/),o="";for(var j=0;j<ps.length;j++){if(!ZY[ps[j]])return null;o+=ZY[ps[j]]}return o});if(!ws.length||hs.some(function(x){return !x}))return;' +
    'fa.setAttribute("data-zo",fa.innerHTML);fa.innerHTML=hs.join(\'<span class="zq gsp"><b>&nbsp;</b></span>\');fa.classList.add("zfa");ch=1});' +
    'if(ch){window.dispatchEvent(new Event("resize"))}}' +
    'function pos(){var sw=document.getElementById("mdsw"),cd=document.getElementById("card");if(!sw||!cd)return;if(!cd.offsetWidth)return;var op=cd.offsetParent,pr=op?op.getBoundingClientRect():{left:0,top:0};/* 第七十二次：字卡 正在 進場 動畫（transform）時 量 到 的 位置 會 歪 ➜ 用 沒有 transform 的 位置 */var rt=pr.top+cd.offsetTop,rr=pr.left+cd.offsetLeft+cd.offsetWidth;sw.style.top=Math.round(rt+10)+"px";sw.style.right=Math.round(innerWidth-rr+10)+"px";if(cd.__p0==null)cd.__p0=parseFloat(getComputedStyle(cd).paddingTop)||0;var want=Math.max(cd.__p0,Math.ceil(sw.offsetHeight+16))+"px";if(cd.style.paddingTop!==want){cd.style.paddingTop=want;window.dispatchEvent(new Event("resize"))}}'+
    'function later(){if(q)return;q=requestAnimationFrame(function(){q=0;apply();pos()})}addEventListener("resize",later);' +
    'document.body.classList.add("md0");' +
    'document.getElementById("mdsw").addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;MD=b.getAttribute("data-md");' +
    'document.body.className=document.body.className.replace(/\\bmd(0|zh|kk|ip)\\b/g,"").trim()+" md"+MD;' +
    '[].forEach.call(this.querySelectorAll("button"),function(x){x.classList.toggle("on",x===b)});' +
    'if(MD!=="0"){var cd=document.getElementById("card");[].forEach.call(cd?cd.querySelectorAll(".en[data-zo]"):[],function(en){})}apply()});' +
    'var cd=document.getElementById("card");if(cd&&window.MutationObserver)new MutationObserver(later).observe(cd,{childList:true,subtree:true});' +
    'window.ZYMD=function(){return MD};window.ZYMAP=ZY;later()})();</script>';
  return { CSS, HTML, MAP: M };
};
module.exports.word = wordHTML;   /* 第九十五次 E：lesson/_wpzoom.js 一個 字 一個 字 查（查不到 ＝ null，不 throw）*/
