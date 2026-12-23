/* g3l34/teach/_be146.js — 第一百四十六次（2026-12-24 老師 第 4、5、6、7 點；只有 三年級 老師 上課 版）
 *  4 #t0：左上角〔大寫 He｜小寫 he〕，每一個主詞的第一個字母一起換（預設大寫；I 永遠大寫）
 *  5 #t1「誰配哪一個是」：am 國｜is 國｜are 國 三欄（直的 iPad ＝ 一欄），中文在每一個英文字正下方；〔🎨 三國底色〕按下去 am 黃、is 綠、are 紅
 *  6 #t2：’m 黃、’s 綠、’re 紅（比主詞的顏色深一點，一眼看到「是」那一塊）
 *  7 🏰 三國的秘密：../be.html（g3l34/be.src.html）用整頁打開
 */
const T = '#card .tk.';
const STR = (c, bg) => T + c + ' .en{background:' + bg + ';color:#1F1400;border-radius:10px;padding:0 .14em}';
const CSS =
  STR('b1', '#FFC000') + STR('b2', '#92D050') + STR('b3', '#FF9FA8') +
  T + 'b1 .en .ap,' + T + 'b2 .en .ap,' + T + 'b3 .en .ap,' + T + 'b1 .en .vw,' + T + 'b2 .en .vw,' + T + 'b3 .en .vw,' + T + 'b1 .en .ri,' + T + 'b2 .en .ri,' + T + 'b3 .en .ri{color:#B00000!important}' +
  T + 'b3 .en .sil{color:rgba(0,0,0,.45)!important}' + T + 'b1 .zq>b,' + T + 'b2 .zq>b,' + T + 'b3 .zq>b{color:#1F1400}' + T + 'b1 .zq.v>b,' + T + 'b2 .zq.v>b,' + T + 'b3 .zq.v>b,' + T + 'b1 .zq.apo>b,' + T + 'b2 .zq.apo>b,' + T + 'b3 .zq.apo>b{color:#B00000}' +
  T + 'tight.b1,' + T + 'tight.b2,' + T + 'tight.b3{margin-left:.1em}' +
  /* 5：三欄 */
  '#card .cg.be3,#card .cg.be3 .wrap{width:max-content;max-width:none}#card .cg.be3{grid-template-columns:auto;row-gap:clamp(10px,1.8vh,24px)}#card .cg.be3 .tk .ic{display:none}#card .cg.be3 .tk .en{font-size:clamp(44px,8.6vh,92px)!important;line-height:1.25}#card .cg.be3 .tk .zh{font-size:clamp(28px,4.8vh,52px);margin-top:.12em}#card .cg.be3 .tk+.tk{margin-left:.22em}' +
  '#card .cg.be3:not(.clr) .tk .en{background:none!important;color:#fff!important}#card .cg.be3:not(.clr) .tk .en .sil{color:#8C92A3!important}#card .cg.be3:not(.clr) .tk .en .vw,#card .cg.be3:not(.clr) .tk .en .ap,#card .cg.be3:not(.clr) .tk .zq.apo>b,#card .cg.be3:not(.clr) .tk .zq.v>b{color:#FF5A5A!important}#card .cg.be3:not(.clr) .tk .zq:not(.v):not(.apo):not(.x):not(.dg)>b{color:#fff}#card .cg.be3 .tk .en{transition:background .5s,color .4s}' +
  '@media (min-aspect-ratio:1/1){#card .cg.be3{grid-auto-flow:column;grid-template-columns:repeat(3,auto);grid-template-rows:repeat(3,auto);column-gap:clamp(90px,11vw,220px)}#card .cg.be3 .crow:nth-child(1){grid-row:1;grid-column:1}' +
  [2, 3, 4, 5, 6, 7].map(n => '#card .cg.be3 .crow:nth-child(' + n + '){grid-column:' + (n < 5 ? 2 : 3) + ';grid-row:' + ((n - 2) % 3 + 1) + '}').join('') + '}' +
  '@media (max-aspect-ratio:1/1){#card .cg.be3 .crow:nth-child(2),#card .cg.be3 .crow:nth-child(5){margin-top:clamp(8px,1.6vh,22px)}#card .cg.be3 .tk .en{font-size:clamp(40px,5.2vh,80px)!important}#card .cg.be3 .tk .zh{font-size:clamp(26px,2.9vh,42px)}}' +
  /* 左上角 的 切換 按鈕（跟 右上角〔無〕〔雙語注音〕一樣 高）*/
  '#b146{position:fixed;display:flex;align-items:center;z-index:36}#b146 button{font-family:inherit;font-size:clamp(20px,2.7vh,27px);font-weight:800;min-height:52px;padding:4px 16px;color:#fff;background:#14243F;border:2px solid #7FB4E8;cursor:pointer}' +
  '#b146 button:first-child{border-radius:14px 0 0 14px}#b146 button:last-of-type{border-radius:0 14px 14px 0}#b146 button:only-of-type{border-radius:14px}#b146 button+button{border-left:0}#b146 button.on{background:#FFD24A;color:#2A1D00;border-color:#FFD24A}#b146 small{margin-left:12px;font-size:clamp(20px,2.6vh,26px);font-weight:800;color:#FFE9A8}' +
  /* 7：🏰 三國的秘密 */
  '#card .bk7{display:flex;flex-direction:column;align-items:center;text-align:center}#card .bk7 h2{margin:0 0 .5em;font-size:clamp(30px,6vh,60px);color:#FFE9A8}#card .bk7 .c3{display:flex;margin-bottom:clamp(18px,4vh,44px)}#card .bk7 .c3 span{width:clamp(84px,15vh,170px);height:clamp(84px,15vh,170px);margin:0 12px;border-radius:26px;display:flex;align-items:center;justify-content:center;font-size:clamp(50px,9vh,104px);font-weight:900;color:#1F1400;animation:bk7a 2.4s ease-in-out infinite}#card .bk7 .c3 span:nth-child(2){animation-delay:.3s}#card .bk7 .c3 span:nth-child(3){animation-delay:.6s}@keyframes bk7a{50%{transform:translateY(-10px)}}' +
  '#card .bk7 .go7{font-family:inherit;font-size:clamp(28px,4.6vh,46px);font-weight:900;padding:.45em 1.3em;border-radius:22px;border:0;background:#FFD24A;color:#2A1D00;cursor:pointer;margin:8px}#card .bk7 .go7.b{background:#1B3560;color:#fff;border:2px solid #7FB4E8;font-size:clamp(24px,3.4vh,34px)}' +
  '#card:has(.fgrid>:nth-child(28)) .note{max-width:none}#card:has(.fgrid>:nth-child(28)) .note{white-space:nowrap}@media (max-aspect-ratio:1/1){#card:has(.fgrid>:nth-child(28)) .note{font-size:23px!important}#card:has(.cg.be3) .cmp h2{margin-top:1.3em}}#ov7{position:fixed;left:0;top:0;right:0;bottom:0;z-index:9000;background:#0B1730}#ov7 iframe{position:absolute;left:0;top:0;width:100%;height:100%;border:0}';

function page() {
  var card = document.getElementById('card'), LOW = 0, CLR = 0, raf = 0;
  if (!card) return;
  var cur = function () { try { return CARDS[i] || {}; } catch (e) { return {}; } };
  var each = function (s, f) { [].forEach.call(card.querySelectorAll(s), f); };
  /* 第一個字母換大小寫（每一個字母的顏色、注音方塊照舊）*/
  function first(el) { var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), n; while ((n = w.nextNode())) { var k = n.nodeValue.search(/[A-Za-z]/); if (k < 0) continue; var c = n.nodeValue.charAt(k), d = LOW ? c.toLowerCase() : c.toUpperCase(); if (c !== d) n.nodeValue = n.nodeValue.slice(0, k) + d + n.nodeValue.slice(k + 1); return; } }
  function kase() {
    each('.tk[data-w] .en,.fgrid .fa', function (e) { var h = e.closest('[data-w]'), w = h ? h.getAttribute('data-w') : ''; if (/^(He|She|It|You|We|They)$/i.test(w)) first(e); });
    each('.note', function (n) { var w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT), t; while ((t = w.nextNode())) { var v = t.nodeValue.replace(/\b(he|she|it|you|we|they)\b/gi, function (m) { return LOW ? m.toLowerCase() : m.charAt(0).toUpperCase() + m.slice(1).toLowerCase(); }); if (v !== t.nodeValue) t.nodeValue = v; } });
  }
  function bar(html, on) { var b = document.getElementById('b146'), r = card.getBoundingClientRect(); if (!b) { b = document.createElement('div'); b.id = 'b146'; document.body.appendChild(b); } b.style.left = r.left + 12 + 'px'; b.style.top = r.top + 44 + 'px';   /* 放在卡片外面：左邊的大箭頭才不會蓋住它 */ if (b.getAttribute('data-h') !== html) { b.innerHTML = html; b.setAttribute('data-h', html); } b.onclick = function (e) { e.stopPropagation(); var t = e.target.closest('button'); if (t) on(t); }; }
  /* 三欄：同一欄的 am／is／are 上下對齊；中文在每一個英文字的正下方（正中央）*/
  function line3(g) {
    var R = [].slice.call(g.children), col = {}, sig = '';
    R.forEach(function (r, n) { var tk = r.querySelector('.tk'), en = tk.querySelector('.en'), k = innerWidth > innerHeight ? (n < 1 ? 0 : n < 4 ? 1 : 2) : 0; tk.style.width = ''; r._w = en.offsetWidth; r._k = k; col[k] = Math.max(col[k] || 0, r._w); sig += r._w + ','; });
    if (g._sig === sig + innerWidth) { R.forEach(function (r) { if (!cur().tw) r.querySelector('.tk').style.width = col[r._k] + 'px'; }); return; } g._sig = sig + innerWidth;
    R.forEach(function (r) { [].forEach.call(r.querySelectorAll('.tk'), function (t, n) { var en = t.querySelector('.en'), z = t.querySelector('.zh'), ap = en.querySelector('.ap,.zq.apo'); if (!n && !cur().tw) t.style.width = col[r._k] + 'px'; z.style.width = '0'; z.style.overflow = 'visible'; z.style.whiteSpace = 'nowrap'; z.style.display = 'flex'; z.style.justifyContent = 'center'; z.style.alignSelf = 'flex-start'; z.style.marginLeft = en.offsetLeft - t.offsetLeft + (en.offsetWidth + (n && ap ? ap.offsetWidth + ap.offsetLeft - en.offsetLeft - parseFloat(getComputedStyle(en).paddingRight) : 0)) / 2 + 'px'; }); });
    try { fit(); } catch (e) {}
  }
  function go() {
    raf = 0; var c = cur(), t0 = (typeof TCUR === 'number' ? TCUR : 0) === 0;
    if (t0 && (c.one || c.type === 'focus')) { bar('<button data-l="0"' + (LOW ? '' : ' class="on"') + '>大寫 He</button><button data-l="1"' + (LOW ? ' class="on"' : '') + '>小寫 he</button>' + (LOW ? '<small>I 永遠大寫</small>' : ''), function (b) { LOW = +b.getAttribute('data-l'); go(); }); kase(); }
    else if (c.be3) { var g = card.querySelector('.cmp .cg'); if (g) { if (!g.classList.contains('be3')) g.classList.add('be3'); g.classList.toggle('clr', !!CLR); line3(g); } bar('<button class="' + (CLR ? 'on' : '') + '">🎨 三國底色：' + (CLR ? '開' : '關') + '</button>', function () { CLR = CLR ? 0 : 1; go(); }); }
    else { var o = document.getElementById('b146'); if (o) o.remove(); }
  }
  window.B146 = { low: function (v) { LOW = v; go(); }, clr: function (v) { CLR = v; go(); } };
  if (window.MutationObserver) new MutationObserver(function () { if (!raf) raf = requestAnimationFrame(go); }).observe(card, { childList: true, subtree: true });
  addEventListener('resize', function () { setTimeout(go, 60); });
  go();
  /* 7：整頁打開 */
  function open7(h) { try { stopPlay(); sayStop(); } catch (e) {} var o = document.createElement('div'); o.id = 'ov7'; o.innerHTML = '<iframe title="三國的秘密" allow="autoplay" src="../be.html?emb=1#' + h + '"></iframe>'; document.body.appendChild(o); }
  addEventListener('message', function (e) { if (e.data === 'be7close') { var o = document.getElementById('ov7'); if (o) o.remove(); } });
  window.SHOW = window.SHOW || {};
  SHOW.be7 = function (el, c, A) { var a = c.adv; el.innerHTML = '<div class="bk7"><h2>' + (a ? '🏰 三國的秘密　進階：縮寫' : '🏰 三國的秘密') + '</h2><div class="c3"><span style="background:#FFC000">🏰</span><span style="background:#92D050">🏰</span><span style="background:#FF9FA8">🏰</span></div><button class="go7" data-h="' + (a ? 'adv' : 'base') + '">▶ 開始：自己發現秘密</button><button class="go7 b" data-h="' + (a ? 'tadv' : 'tbase') + '">📋 直接看秒懂表格</button>' + (a ? '' : '<button class="go7 b" data-h="map">🗺 直接看秒懂圖表</button>') + '</div>'; el.onclick = function (e) { var b = e.target.closest('.go7'); if (b) { e.stopPropagation(); open7(b.getAttribute('data-h')); } }; A.fit(); if (c._done) { var d = c._done; c._done = null; A.T(d, 600); } };
}
module.exports = { CSS: CSS, HTML: '<script>(' + page + ')()</script>' };
