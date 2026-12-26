/* review2/_x85.js — 2026-12-08 第八十五次（老師：寫完 短文＋25 題 闖關 至少 一次 才 能 做 後測＋問卷）
 * 大廳（index.html）：25 題 闖關 做完（不是 做 一半）＝ 記 r2x:號碼＋Firebase rooms/9班級/r2x/號碼。
 * 做完 的 時候 短文 也 送出 過（r2st:號碼 或 Firebase r2d/號碼）、還 沒 做 後測 ＝ 蓋「🎉 可以 做 後測 了」➜ test.html?f=post&back=2。 */
(function () {
  function ok(i) { return /^4\d{2}(0[1-9]|[12]\d|30)$/.test(String(i || '')); }
  function ls(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function fb() { return window.LDB && LDB.on && LDB.on(); }
  function has(k, path, cb) { if (ls(k)) { cb(1); return; } if (!fb()) { cb(0); return; } var f = 0, t = setTimeout(function () { if (!f) { f = 1; cb(0); } }, 2500);
    LDB.get(path).then(function (v) { if (f) return; f = 1; clearTimeout(t); if (v) try { localStorage.setItem(k, '1'); } catch (e) {} cb(v ? 1 : 0); }, function () { if (f) return; f = 1; clearTimeout(t); cb(0); }); }
  function ask(id) { if (window.R2TOFF || document.getElementById('r2x85')) return;   /* 第九十八次：前後測 先 隱藏（_toff.js）*/ var o = document.createElement('div'); o.id = 'r2x85';
    o.setAttribute('style', 'position:fixed;inset:0;z-index:95;background:rgba(5,8,20,.93);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:20px;text-align:center;color:#fff');
    o.innerHTML = '<div style="font-size:clamp(34px,6vh,56px);font-weight:900;color:#FFE38A">🎉 ' + id + ' 太 棒 了！</div><div style="font-size:clamp(22px,3.4vh,32px);font-weight:900;line-height:1.6">✅ ✍️ 短文 寫完 了<br>✅ 🎮 25 題 闖關 玩過 了<br>➜ 現在 做 <b style="color:#7CE0FF">🏁 後測＋😊 問卷</b>（約 6 分鐘）</div>' +
      '<div style="display:flex;gap:14px;flex-wrap:wrap;justify-content:center"><button id="r2x85go" style="font:inherit;font-size:clamp(24px,3.6vh,32px);font-weight:900;min-height:72px;padding:8px 30px;border-radius:999px;border:0;background:linear-gradient(#FFE38A,#F5A623);color:#3A2000">🏁 開始 後測 ➜</button><button id="r2x85no" style="font:inherit;font-size:22px;min-height:60px;padding:6px 22px;border-radius:999px;border:2px solid #9FB3E0;background:transparent;color:#fff">⏰ 等 一下 再 做</button></div>';
    document.body.appendChild(o);
    document.getElementById('r2x85go').onclick = function () { location.href = 'test.html?f=post&back=2&ids=' + (window.R2M && R2M.ids && R2M.ids().indexOf(id) >= 0 ? R2M.ids().join(',') : id); };
    document.getElementById('r2x85no').onclick = function () { o.remove(); }; }
  window.R2X = { has: function (id, cb) { has('r2x:' + id, 'rooms/9' + id.slice(0, 3) + '/r2x/' + id, cb); } };
  if (typeof window.scQAdd !== 'function') return;
  var orig = window.scQAdd;
  window.scQAdd = function (r) { var x = orig.apply(this, arguments);
    try { if (r && r.set === 'g4gm_r2-x25' && !r.part && ok(r.id)) { var id = r.id;
      try { localStorage.setItem('r2x:' + id, String(Date.now())); } catch (e) {}
      if (fb()) LDB.must('PUT', 'rooms/9' + id.slice(0, 3) + '/r2x/' + id, Date.now(), 40);
      has('r2t2:post:' + id, 'rooms/9' + id.slice(0, 3) + '/r2t2/' + id + '/post', function (post) { if (post) return;
        has('r2st:' + id, 'rooms/9' + id.slice(0, 3) + '/r2d/' + id, function (st) { /* 第一百四十九次：任務 地圖 的 順序 ＝ 先 🚀 第二篇、再 後測 ➜ 還 沒 寫 第二篇 ＝ 不 跳 後測，請 他 回 地圖 */ if (st && (+(ls('r2stn:' + id) || 0) >= 2 || (window.R2M && R2M.advLast && R2M.advLast(id)))) setTimeout(function () { ask(id); }, 2500); }); }); } } catch (e) {}
    return x; };
})();
