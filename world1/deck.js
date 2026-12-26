/* world1/deck.js — 《World One》抽籤袋（老師 2026-12-25 訊息 45：「每一次驚奇和驚喜必須不同…嚴禁猜得出來」）
   W.bag('名字', ['a','b','c'])：每一種東西先全部輪過一次才會再出現；記在這台平板（下一局、明天打開也接著輪）。
   輪完重新洗牌，新的第一個一定跟剛剛最後一個不一樣；以後多加新的東西 ➜ 自動排進去，而且先出新的。
   網址 ?fix=名字:東西,名字:東西 ➜ 測試、拍照用，指定要出哪一個。 */
(function () {
  'use strict';
  var W = window.W1, M = {}, FX = {};
  (/[?&]fix=([^&]+)/.exec(location.search) || ['', ''])[1].split(',').forEach(function (q) { q = decodeURIComponent(q).split(':'); if (q[1]) FX[q[0]] = q[1]; }); W.fixed = FX;
  function load(n) { if (M[n]) return M[n]; var v = null; try { v = JSON.parse(localStorage.getItem('w1_dk_' + n)); } catch (e) { v = null; } return M[n] = v && v.s && v.s.length !== undefined ? v : { s: [], l: '' }; }
  function save(n) { try { localStorage.setItem('w1_dk_' + n, JSON.stringify(M[n])); } catch (e) { } }
  /* ok(k) ＝ 這一次可不可以用（不可以的先跳過，下次再出）*/
  W.bag = function (n, L, ok) {
    var d = load(n), C, k; L = L.map(String); if (FX[n] !== undefined && L.indexOf(FX[n]) >= 0) return FX[n];
    C = L.filter(function (x) { return d.s.indexOf(x) < 0 && (!ok || ok(x)); });
    if (!C.length) { C = L.filter(function (x) { return (!ok || ok(x)); }); if (!C.length) C = L.slice(); d.s = d.s.filter(function (x) { return C.indexOf(x) < 0; }); if (C.length > 1) C = C.filter(function (x) { return x !== d.l; }); }
    k = C[Math.floor(Math.random() * C.length)]; d.s.push(k); d.l = k; save(n); return k;
  };
  /* 下一個是什麼（先把圖準備好）：先抽好放著，下次 W.bag 就給這一個 */
  var NX = {}, B0 = W.bag, FI = function (n, L) { return FX[n] !== undefined && L.map(String).indexOf(FX[n]) >= 0; };   /* 指定要哪一個（?fix=、一人一台的 W.one）➜ 比先抽好放著的優先 */
  W.peek = function (n, L, ok) { if (FI(n, L)) return FX[n]; if (NX[n] === undefined || L.map(String).indexOf(NX[n]) < 0) NX[n] = B0(n, L, ok); return NX[n]; };
  W.bag = function (n, L, ok) { var k = NX[n]; if (FI(n, L)) return FX[n]; if (k !== undefined && L.map(String).indexOf(k) >= 0 && (!ok || ok(k))) { delete NX[n]; return k; } return B0(n, L, ok); };
})();
