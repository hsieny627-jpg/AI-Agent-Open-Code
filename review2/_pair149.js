/* review2/_pair149.js — 2026-12-24 第一百四十九次（兩人 一台 平板）：大廳 的 🎮 25 題 闖關。
 * 兩個 人 一題 一題 輪流 答（上面 一條「👉 輪到 🅰 40205」），同 一個 分數 兩個 人 各 記 一筆（跟 聖誕 創意卡 一樣：兩個 人 分數 一樣）。
 * ⚡ 現場任務（?live=）、在家（自動 變 一人 一台）、沒有 第二位 ＝ 完全 照舊。一定 放 在 _x85.js 後面（兩筆 都 要 記 r2x）。 */
(function () {
  if (/[?&]live=/.test(location.search)) return;
  var P = function () { try { var I = window.R2M && R2M.ids ? R2M.ids() : []; return I.length > 1 ? I : null; } catch (e) { return null; } };
  /* 25 題 結束 頁：大 金色〔🗺 回 任務 地圖〕（一人、兩人 都 有；重新 打開 大廳 ➜ 地圖 馬上 是 最新 的 進度）*/
  var tl = document.getElementById('toLobby'); if (tl) { tl.textContent = '🗺 回 任務 地圖 ➜ 🔓 下一個 任務'; tl.className = 'big'; tl.style.cssText = 'background:linear-gradient(#FFE07A,#F5B829);color:#3A2600;box-shadow:0 6px 0 #9A6B00'; tl.onclick = function () { location.href = 'index.html'; };
    var ed = document.getElementById('endNote'); if (ed && ed.parentNode === tl.parentNode) ed.parentNode.insertBefore(tl, ed); }
  if (typeof window.scQAdd === 'function') { var q0 = window.scQAdd;
    window.scQAdd = function (r) { var x = q0.apply(this, arguments), I = P();
      if (r && I && String(r.id) === I[0] && /^g4gm_r2-x25/.test(String(r.set || ''))) { try { var c = JSON.parse(JSON.stringify(r)); c.id = I[1]; c.u = String(r.u || Date.now().toString(36)) + 'b'; q0.call(this, c); } catch (e) {} }
      return x; }; }
  var css = document.createElement('style'); css.textContent = '#turn149{position:fixed;left:50%;bottom:10px;transform:translateX(-50%);z-index:40;display:none;padding:6px 26px;border-radius:999px;font-weight:900;font-size:clamp(22px,3.2vh,30px);color:#fff;background:#1E88E5;box-shadow:0 6px 18px rgba(0,0,0,.5);border:3px solid #fff;white-space:nowrap;pointer-events:none}#turn149.B{background:#D81B60}#turn149.on{display:block}'; document.head.appendChild(css);
  var el = document.createElement('div'); el.id = 'turn149'; document.body.appendChild(el);
  setInterval(function () { var I = P(), g = document.getElementById('game'), on = I && typeof G !== 'undefined' && G && G.Q && !G.live && G.k < G.Q.length && g && getComputedStyle(g).display !== 'none' && !document.querySelector('.fb.on,#fb.on');
    el.className = on ? 'on' + (G.k % 2 ? ' B' : '') : ''; if (on) el.textContent = '👉 輪到 ' + (G.k % 2 ? '🅱 ' + I[1] : '🅰 ' + I[0]); }, 200);
})();
