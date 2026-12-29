/* vs/_a3one.js — 🙋 一人一台的 3D 對戰，給別的 25 題闖關網頁用（老師 2026-12-29 訊息 135：「優化…一人一台 3D 立體特效動畫學習遊戲，以及優化新版期末考25題闖關」）
 * node vs/_build.js 把 _a3.js＋這一段合成 vs/a3one.js（檔名不可以底線開頭，線上才打得開）。網頁要在根目錄下一層（g3mid/、midterm/…）。
 * A3ONE.load() ＝ 先在背景下載；A3ONE.play({g 年級, L:[{ag:[[英文字,中文]…], zh:整句中文}…] 剛剛答的 5 題（答錯的放前面）, ok:5 題答對幾題, name, id, done})。
 * 🔒 絕對不可以卡住：下載不到、平板跑不動 ➜ 直接 done，繼續答題；輸贏不算成績。 */
var A3ONE = (function () {
  var C = 0, W = null, tm = 0; VSA3.solo1('../vs/');
  function css() { if (C) return; C = 1; var s = document.createElement('style'); s.textContent = '#va3{position:fixed;top:0;left:0;right:0;bottom:0;z-index:9000;background:#05040f;overflow:hidden}#va3h{position:absolute;top:0;left:0;right:0;bottom:0}#va3w1{position:fixed;top:0;left:0;right:0;bottom:0;z-index:9001;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#07061f;color:#fff;text-align:center;font-weight:900}#va3w1 b{font-size:clamp(44px,9vh,92px);color:#FFE07A;line-height:1.2}#va3w1 span{font-size:clamp(26px,4.6vh,46px)}'; document.head.appendChild(s); }
  function cov(h) { css(); if (!W) { W = document.createElement('div'); W.id = 'va3w1'; document.body.appendChild(W); } W.innerHTML = h; }
  function unc() { clearTimeout(tm); if (W && W.parentNode) W.parentNode.removeChild(W); W = null; }
  function say(o) { var L = [], seen = {}, add = function (x) { var k = x.w.join(' '); if (!seen[k] && L.length < 5) { seen[k] = 1; L.push(x); } }; (o.L || []).forEach(function (q) { try { VSA3.lines({ ag: q.ag, az: q.zh }, '').forEach(add); } catch (e) { } }); var n = L.length; if (n < 3) VSA3.fall(o.g, o.wd).forEach(function (x) { if (L.length < 3) add(x); }); VSA3.used(L, o.g); L.own = n; return L; }
  function play(o) { var my = play.id = (play.id || 0) + 1, t0 = Date.now(), end = function (r) { if (my !== play.id) return; play.id++; unc(); VSLOCK.off(); o.done(r || null); }; if (!VSA3.on()) { end(null); return; } VSLOCK.on();   /* PK 的時候，手指怎麼滑網頁都不動；打完馬上放開，題目頁照樣可以捲 */
    var go = function () { if (my !== play.id) return; if (!VSA3.ok()) { if (!VSA3.on() || Date.now() - t0 > (window.__A3WAIT || 9000)) { end(null); return; } tm = setTimeout(go, 200); return; }
      var L = say(o), P = [{ p5: Math.max(0, (o.ok || 0) - 2), pow: Math.round((o.ok || 0) * 3 / 5), name: o.name || '你', id: o.id || '', say: L, bot: 0 }, { p5: 1, pow: 1, name: '電腦', id: '', say: L.slice(1).concat(L[0]), bot: .56 }]; api.last = { own: L.own, L: L };
      tm = setTimeout(function () { if (my !== play.id) return; unc(); css(); VSA3.pick(P, function (P) { if (my !== play.id) return; VSA3.play({ sides: P, done: end }); }); }, window.__VSFAST ? 30 : Math.max(0, 1300 - (Date.now() - t0))); };
    cov('<b>⚔️ PK！</b><span>用剛剛 5 題的句子對戰</span>'); go(); }
  var api = { load: function () { VSA3.load(); }, on: VSA3.on, ok: VSA3.ok, st: VSA3.st, play: play, stop: function () { play.id = (play.id || 0) + 1; unc(); VSLOCK.off(); VSA3.stop(); }, last: null };
  return api;
})();
