/* fbq/tab.js — 💬 遊戲結束的 15 秒問卷：左右對戰以外的作答頁用這一份（總清單 2-3；老師永久規定：每一次遊戲結束都有問卷，以後新的遊戲也要接上）。只寫 ES5。
 *   左右對戰自己那一份在 vs/_vs.js（FS），做法一模一樣。怎麼接：<script src="../fbq/tab.js"></script> ➜ FBTAB.on({ list: ['one_f2'], base: '../' })；大螢幕 live/_cr_host.js crUp() 也要走 crFb()。
 *   時間到（或老師提早結束）➜ 平板整片蓋住（live/_xlive_rt.js 的 #xendL）➜ 大螢幕寫 cr.fb ＝ { e：全班一起上鎖的時間，雲端的時鐘 } ➜ 問卷自己出現 ➜ 15 秒到、或老師按〔停止問卷〕（cr.fbx）➜ 全班同時上鎖。
 *   🔒 存的資料沒有號碼、沒有姓名（rooms/9000/fbq/遊戲）。量測 FIN2P=通關密語 node live/_verify_x25live.js、node fbq/_verify_15.js */
(function () {
  'use strict';
  if (window.FBTAB) return;
  var Z = { on: 0, t: 0, busy: 0, of: null }, O = null, run = 0;
  var room = (/[?&]live=(\w+)/.exec(location.search) || [])[1] || '', c = (/(\d{3})$/.exec(room) || [])[1] || '';
  function me() { try { return String(JSON.parse(localStorage.getItem('score_last') || '"x"')); } catch (e) { return 'x'; } }
  function U(p) { return window.LIVE_DB + '/rooms/' + room + '/' + p + '.json'; }
  function J(r) { return r.json(); }
  function RN() { return window.XEND && XEND.now ? XEND.now() : Date.now(); }   /* 真的時鐘（老師上鎖過，網頁自己的時鐘會慢）*/
  function need(cb, no) { var L = ['opts', 'q'], i = 0; if (window.FBQ) { cb(); return; } (function nx() { if (i >= L.length) { cb(); return; } var s = document.createElement('script'); s.src = O.base + 'fbq/' + L[i++] + '.js'; s.onload = nx; s.onerror = no; document.head.appendChild(s); })(); }
  /* 雲端的時鐘比這一台快幾毫秒：每一台平板的時鐘不一樣，也會同一秒上鎖 */
  function clock() {
    if (!window.LIVE_DB || !window.fetch) return; var id = me(), a = RN(), b, ok = function (n) { return typeof n === 'number' && n > 1e12; };
    fetch(U('ts/' + id), { method: 'PUT', body: '{".sv":"timestamp"}' }).then(J).then(function (n) { b = RN(); if (ok(n)) { Z.of = n - (a + b) / 2; return; } return fetch(U('ts/' + id), { cache: 'no-store' }).then(J).then(function (m) { if (ok(m)) Z.of = m - (a + b) / 2; }); }).catch(function () { });
  }
  function start(v, L) {
    var t0 = RN(), gone = 0, id = me(); try { gone = +sessionStorage.getItem('vfb') === v.t; } catch (e) { } if (gone) { Z.on = 2; return; } Z.on = 1; Z.t = v.t;
    need(function () {
      if (Z.on !== 1 || !L.parentNode) return;
      FBQ.open({
        list: O.list, who: O.who ? O.who() : null, base: O.base, root: L, cls: c, g: +c.charAt(0) || 0, db: window.LIVE_DB, hold: 1,
        end: function () { return v.fb.e && Z.of != null ? v.fb.e - RN() - Z.of : t0 + 23600 - RN(); },
        full: function () { fetch(U('fbd/' + id), { method: 'PUT', body: String(v.t) }).catch(function () { }); },
        onlock: function () { Z.on = 2; try { sessionStorage.setItem('vfb', v.t); } catch (e) { } }
      });
    }, function () { Z.on = 0; });
  }
  function tick() {
    var L = document.getElementById('xendL'); if (!L) { Z.on = 0; if (window.FBQ && FBQ.st()) FBQ.close(); return; }
    if (Z.on === 2 || Z.busy || !window.LIVE_DB || !O) return; Z.busy = 1;
    fetch(U('cr'), { cache: 'no-store' }).then(J).then(function (v) {
      Z.busy = 0; if (!v) return; if (Z.on === 1) { if (!v.on || v.fbx || v.t !== Z.t) { var q = window.FBQ && FBQ.st(); if (q && q.lock) q.lock(); Z.on = 2; } return; }
      if (v.on && v.fin === 1 && v.fb && !v.fbx) start(v, L);
    }, function () { Z.busy = 0; });
  }
  window.FBTAB = {
    /* o ＝ { list：[遊戲的代號，fbq/opts.js 的 gm], who：兩個人一台的時候回傳兩個號碼, base：網站根目錄 } */
    on: function (o) { O = { list: o.list, who: o.who, base: o.base || '../' }; if (!room || run) return; run = 1; setTimeout(clock, 3000); setTimeout(function () { need(function () { }, function () { }); }, 6000); setInterval(tick, 500); },
    st: function () { return Z; }
  };
})();
