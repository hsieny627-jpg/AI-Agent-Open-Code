/* review2/_ss_live.js — 2026-12-10 第一百零三次 ⑤（老師：🧩 句子 的 秘密 進 ⚡ 現場任務）。只寫 ES5。
 * 網址 secret.html?live=0402（現場任務 平板 自己 帶 過來，set 'r2s'）：登入 ➜ 每 0.9 秒 看 rooms/0班/cr；
 * 老師 開 ＝ 馬上 開始 老師 選 的 那 一個 遊戲（cfg.pk ＝ 1～11）；玩完 一 回 ＝ 照舊 記 成績（g4gm_r2-s遊戲），聽完 錯 的 句子 可以 再 玩 一 回（時間 還 沒 到）；
 * 每 答 一題 ＝ crp/5碼（大螢幕 即時 排行榜：這 一場 答了 幾題、對 幾題、💯）；老師 時間 到（xForce）或 結束 ＝ 正在 玩 的 那 一回 答了 幾題 就 送 幾題。
 * 不 演 秒懂 動畫（第四十次：⚡ 現場任務 不 演 任何 動畫）；〔🧩 選單〕〔⬅ Review 2〕藏 起來。測試 開關 window.__SSLIVE（不 連 真的 Firebase）。 */
(function () {
  var m = /[?&]live=(\d{4})/.exec(location.search); if (!m) return;
  var LP = { room: m[1], t: 0 }, T = { n: 0, ok: 0 };
  var DB = function () { return window.__SSLIVE || (typeof LDB !== 'undefined' && LDB.on && LDB.on() ? LDB : null); };
  document.body.classList.add('crm', 'sslive');
  var st = document.createElement('style'); st.textContent = 'body.sslive #gH,body.sslive #tohub,body.sslive .top a.tb{display:none!important}' +
    '#sslm{position:fixed;inset:0;z-index:80;display:none;align-items:center;justify-content:center;background:rgba(8,10,30,.96);color:#fff;text-align:center;padding:20px}#sslm.on{display:flex}' +
    '#sslm .b{max-width:900px}#sslm .i{font-size:clamp(70px,12vh,120px)}#sslm h2{font-size:clamp(32px,5vh,54px);margin:10px 0;color:#FFD54A}#sslm p{font-size:clamp(22px,3.2vh,32px);line-height:1.5}#sslm a{display:inline-flex;align-items:center;min-height:64px;padding:6px 26px;margin-top:14px;border-radius:18px;background:#7C5CFF;color:#fff;font-size:26px;font-weight:800;text-decoration:none}';
  document.head.appendChild(st);
  var box = document.createElement('div'); box.id = 'sslm'; document.body.appendChild(box);
  function msg(t, x) { box.innerHTML = '<div class="b"><div class="i">🧩</div><h2>' + t + '</h2>' + (x || '') + '</div>'; box.classList.add('on'); }
  function hide() { box.classList.remove('on'); }
  function me() { return typeof SCID !== 'undefined' && SCID ? String(SCID) : ''; }
  function pub() { var D = DB(); if (!D || !me()) return; var o = { n: T.n, ok: T.ok, s: T.n ? Math.round(T.ok / T.n * 1000) / 10 : 0, g: 'r2s', gp: T.ok * 100, r: 1, rh: [] };
    if (typeof XLV !== 'undefined' && D === window.LDB) XLV.prog(LP.room, LP.t, me(), o); else D.set('rooms/' + LP.room + '/crp/' + me(), Object.assign(o, { t: LP.t })); }
  window.SSLV = { ans: function (ok) { if (!LP.t) return; T.n++; if (ok) T.ok++; pub(); }, end: function () {} };
  window.xForce = function () { var g = window.SScur && SScur(); if (!LP.t) return false; var had = !!(g && !g.ended && g.res && g.res.length); if (window.SSforce) SSforce(); pub(); LP.over = 1;
    msg('⏰ 時間 到！', '<p>這 一場 答了 ' + T.n + ' 題，對 ' + T.ok + ' 題' + (had ? '，成績 送 給 老師 了' : '') + '。<br>👀 抬頭 看 大螢幕</p>'); return true; };
  function start(pk) { T = { n: 0, ok: 0 }; LP.over = 0; hide(); var id = String(pk || '1'); if (!window.SSstart) return; SSstart(id); pub(); }
  function on(v) { if (typeof XLV !== 'undefined') try { XLV.cfg(v); } catch (e) {}
    if (!v || !v.on || v.set !== 'r2s' || Date.now() - (+v.t || 0) > 4 * 36e5) {
      if (LP.t && !LP.over) { var g = window.SScur && SScur(); if (window.SSforce) SSforce(); pub(); LP.over = 1; msg('✅ 老師 結束 了，謝謝！', '<p>這 一場 答了 ' + T.n + ' 題，對 ' + T.ok + ' 題。</p><a href="../live/index.html">⬅ 回 現場任務</a>'); }
      else if (!LP.t) msg('⏳ 等 老師 開始〔🧩 句子 的 秘密〕…'); return; }
    if (v.t !== LP.t) { LP.t = v.t; start(v.pk); } }
  function go() { var D = DB(); if (!D) { msg('📶 現場任務 還沒 開'); return; } msg('⏳ 等 老師 開始〔🧩 句子 的 秘密〕…'); D.poll('rooms/' + LP.room + '/cr', 900, on); }
  setTimeout(function () { if (typeof SCON !== 'undefined' && SCON && !me() && typeof scLogin === 'function' && !window.__SSNOLOGIN) { scLogin(function () { SCH.close(); if (typeof scBar === 'function') scBar(); go(); }); return; } go(); }, 0);
  window.__SSL = { T: function () { return T; }, LP: LP, on: on };
})();
