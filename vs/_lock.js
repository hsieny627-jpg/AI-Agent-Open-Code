/* vs/_lock.js — 🔒 手指滑來滑去，網頁不會跟著跑（2026-12-29 第一百五十次）
 * 老師訊息 146：「大部分學生覺得在滑動作答的時候不好操作，常常滑動網頁，甚至不小心滑出網頁外面、不小心關閉網頁。」
 * ① 手指往哪裡滑，網頁都不動、也不會放大（兩個人同時碰平板，Safari 會以為是「兩根手指放大」）➜ touch-action:none ＋ 擋 gesturestart；真的可以捲動的清單（overflow:auto）照樣可以捲
 * ② 從最左邊、最右邊往中間滑 ＝ Safari 的「上一頁／下一頁」➜ 擋住（iPadOS 13.4 以後擋得住）。擋住以後 Safari 不會送「點一下」➜ 自己補送，靠邊的按鈕照樣可以按
 * ③ 萬一還是回到上一頁 ➜ 歷史紀錄自己多放一格，還是在同一頁
 * ④ 兩個人同時點、或一個人的手一直放在平板上 ➜ Safari 只在「一根手指」的時候送「點一下」，兩個人點的都會不見（老師 2026-12-28 訊息 121：「我已經點了正確單字，還是沒有反應」）➜ 自己補送，每個人剛好一次
 * 網頁擋不住的（iPad 自己的手勢）：從螢幕最下面往上滑（回主畫面）、從最上面往下拉、四五隻手指 ➜ 遊戲裡手指要按住的東西不可以貼在最下面（vs/a3/acts.js、me.js）
 * 放在：vs/index.html、vs/say.html（一打開就擋）；vs/a3one.js（一人一台 25 題，只有 PK 的時候擋）。只寫 iOS 14 看得懂的寫法。檢查：node vs/_verify_lock.js */
var VSLOCK = (function () {
  var on = 0, E = 32, T = {}, dead = 0;   /* T[手指] ＝ { x, y, t 幾點碰到, n 靠邊邊, m 同時有別的手指, v 滑走了, b 碰到的按鈕 } */
  function near(x) { return x < E || x > window.innerWidth - E; }
  function typing(t) { return !!(t && t.closest && t.closest('input,textarea,select,[contenteditable]')); }
  function btn(t) { return t && t.closest ? t.closest('button,a,label') : null; }
  function ts(e) { if (!on) return; var m = e.touches.length > 1, st = m, i, t, k; if (m) for (k in T) T[k].m = 1;
    for (i = 0; i < e.changedTouches.length; i++) { t = e.changedTouches[i]; if (typing(t.target)) continue; k = near(t.clientX); if (k) st = true; T[t.identifier] = { x: t.clientX, y: t.clientY, t: Date.now(), n: k, m: m, b: btn(t.target) }; }
    if (st && e.cancelable && !typing(e.target)) e.preventDefault(); }
  function far(g, t) { return Math.abs(t.clientX - g.x) + Math.abs(t.clientY - g.y) > 18; }
  function tm(e) { if (!on) return; for (var i = 0; i < e.changedTouches.length; i++) { var t = e.changedTouches[i], g = T[t.identifier]; if (g && far(g, t)) g.v = 1; } }
  function te(e) { if (!on) return; var L = [], i, t, g, z, b;
    for (i = 0; i < e.changedTouches.length; i++) { t = e.changedTouches[i]; g = T[t.identifier]; if (!g) continue; delete T[t.identifier]; if (!g.n && !g.m) continue;   /* 一根手指點中間 ＝ Safari 自己會送「點一下」*/
      if (e.cancelable) e.preventDefault(); if (g.v || far(g, t) || Date.now() - g.t > 900) continue; z = document.elementFromPoint(t.clientX, t.clientY) || t.target; b = btn(z); if (b === g.b && z) L.push(z); }
    for (i = 0; i < L.length; i++) { z = L[i]; if (z.click && !(window.SVGElement && z instanceof SVGElement)) z.click(); else z.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, view: window })); } }
  function gs(e) { if (on && e.cancelable !== false) e.preventDefault(); }
  /* 歷史紀錄多放一格：只放一次；要在手指點過以後放（Safari 不理沒有點過就放的）*/
  function push() { if (!on || dead) return; try { if (!(history.state && history.state.vslock)) history.pushState({ vslock: 1 }, ''); } catch (e) { dead = 1; } }
  function pop() { if (!on || dead) return; try { if (!(history.state && history.state.vslock)) history.pushState({ vslock: 1 }, ''); } catch (e) { dead = 1; } }
  var O = { passive: false, capture: true }, wired = 0;
  function wire() { if (wired) return; wired = 1; document.addEventListener('touchstart', ts, O); document.addEventListener('touchmove', tm, { passive: true, capture: true }); document.addEventListener('touchend', te, O); document.addEventListener('touchcancel', function (e) { for (var i = 0; i < e.changedTouches.length; i++) delete T[e.changedTouches[i].identifier]; }, true); document.addEventListener('gesturestart', gs, O); document.addEventListener('gesturechange', gs, O); document.addEventListener('touchend', push, true); document.addEventListener('click', push, true); window.addEventListener('popstate', pop);
    var s = document.createElement('style'); s.textContent = 'html.vslk,html.vslk body{touch-action:none;overscroll-behavior:none;-webkit-touch-callout:none}html.vslk body{-webkit-user-select:none;user-select:none}html.vslk input,html.vslk textarea{-webkit-user-select:text;user-select:text;touch-action:manipulation}'; (document.head || document.documentElement).appendChild(s); }
  return { on: function () { on = 1; wire(); document.documentElement.classList.add('vslk'); }, off: function () { on = 0; T = {}; document.documentElement.classList.remove('vslk'); }, is: function () { return on; } };
})();
