/* review2/_plan128.js — 🎯 學習計畫單的帶路（老師 2026-12-28 訊息 128：「明天402學生登入後第一步必須以數位方式完成數位計畫學習單。」）
 * _andika.js 把 planFn 放進 5 頁的 <head>：大廳 index、how、story、secret、test ➜ window.R2PLG。只寫 ES5。
 *   哪一段該寫（due）：a ＝ 前測做完、還沒寫計畫、也還沒後測｜b ＝ 第一次後測做完、還沒寫「我學會了嗎」｜c ＝ 第二次後測做完｜'' ＝ 不用寫。
 *   大廳：登入（按了「✅ 是」）以後，整頁帶路「第一步：我的學習計畫單」，5 秒自己去；沒寫完，任務地圖停在這一格。
 *   直接打開寫短文、背、後測那幾頁（平板留著昨天的分頁）：也先問雲端，還沒寫 ＝ 先帶去寫。問不到（沒網路）＝ 不擋學生。
 *   沒送到雲端的計畫（r2plw:段:號碼）＝ 每一頁打開都再送一次。
 * 哪一班要寫：老師專區〔🔓 每 一班 開放〕⑥ ➜ rooms/9000/r2plon/班 ＝ '1'｜'0'；沒按過 ＝ DEF（402 開）。老師的電腦不擋。 */
function planFn(DB) {
  if (window.R2PLG) return;
  var ls = function (k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } };
  var DEF = { '402': 1 }, F = location.pathname.split('/').pop() || 'index.html', HUB = F === 'index.html', DID = {}, ASKED = {};
  var tch = function () { try { if (window.__R2STU) return false; return !!window.__R2OPEN || +ls('t25ok') > Date.now(); } catch (e) { return false; } };
  var okId = function (i) { return /^4\d{2}(0[1-9]|[12]\d|30)$/.test(String(i || '')); };
  function conf() { if (window.__R2PL) return window.__R2PL; try { return JSON.parse(ls('r2pln') || '{}') || {}; } catch (e) { return {}; } }
  function on(id) { var c = String(id || '').slice(0, 3), v = conf()[c]; return !!c && (v == null || v === '' ? !!DEF[c] : String(v) === '1'); }
  function due(id) { if (!okId(id) || !on(id)) return ''; var a = ls('r2pl:a:' + id), post = ls('r2t2:post:' + id);
    if (!a) return !post && ls('r2t2:pre:' + id) && !(window.R2M && R2M.needRe(id)) ? 'a' : '';
    if (post && !ls('r2pl:b:' + id)) return 'b';
    return ls('r2pl:b:' + id) && ls('r2t2:post2:' + id) && !ls('r2pl:c:' + id) ? 'c' : ''; }
  function got(id, v) { ['a', 'b', 'c'].forEach(function (p) { if (v && v[p] && v[p].t && !ls('r2pl:' + p + ':' + id)) ls('r2pl:' + p + ':' + id, String(v[p].t)); }); }
  function ask(p) { return fetch(DB + '/' + p + '.json', { cache: 'no-store' }).then(function (r) { return r.json(); }); }
  /* 還沒送到的再送一次 */
  function resend(id) { ['a', 'b', 'c'].forEach(function (p) { var w = ls('r2plw:' + p + ':' + id); if (!w || !DB || !window.fetch) return; fetch(DB + '/rooms/9' + id.slice(0, 3) + '/r2pl/' + id + '/' + p + '.json', { method: 'PUT', body: w }).then(function (r) { if (r.ok && ls('r2plw:' + p + ':' + id) === w) ls('r2plw:' + p + ':' + id, null); }, function () { }); }); }
  function show(I, p) { if (document.getElementById('r2plgo') || !document.body) return; var T = { a: ['🎯 第一步：我的學習計畫單', '看分數 ➜ 訂目標 ➜ 選方法', '約 3 分鐘，寫完就開始練習'], b: ['🎯 計畫單：我學會了嗎？', '看看自己進步多少', '約 2 分鐘'], c: ['🎯 計畫單：最後一步', '對自己說一句話', '約 1 分鐘'] }[p], o = document.createElement('div'), n = 5, u = 'plan.html?back=1&ids=' + I.join(',');
    o.id = 'r2plgo'; o.setAttribute('style', 'position:fixed;left:0;top:0;right:0;bottom:0;z-index:95;background:rgba(6,10,30,.96);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;text-align:center;color:#fff;font-family:inherit');
    o.innerHTML = '<div style="font-size:clamp(34px,6.4vh,64px);font-weight:900;color:#FFD54A;line-height:1.3">' + T[0] + '</div><div style="font-size:clamp(26px,4.4vh,44px);font-weight:900;margin:14px 0 4px;line-height:1.4">' + T[1] + '</div><div style="font-size:clamp(22px,3.4vh,32px);font-weight:800;color:#C9D4F7;margin-bottom:22px">🙋 ' + I.join('、') + '　' + T[2] + '</div><button type="button" id="r2plgb" style="min-height:88px;width:min(94%,560px);border:0;border-radius:26px;font:inherit;font-size:clamp(28px,4.4vh,42px);font-weight:900;color:#2A1D00;background:#FFD54A;box-shadow:0 8px 0 #A87A00;cursor:pointer">👉 現在去（<span id="r2plgn">5</span>）</button>';
    document.body.appendChild(o); var go = function () { clearInterval(t); location.href = u; }; document.getElementById('r2plgb').onclick = go;
    var t = setInterval(function () { n--; var e = document.getElementById('r2plgn'); if (e) e.textContent = n; if (n <= 0) go(); }, 1000); }
  var vis = function (i) { var e = document.getElementById(i); return !!e && getComputedStyle(e).display !== 'none' && !e.hidden; };
  /* 大廳：每 0.6 秒看一次（登入、換人、後測回來）*/
  function hub() { var id = window.SCID; if (!okId(id) || tch() || !window.R2M || (typeof scAsked === 'function' && !scAsked())) return; if (!ASKED[id]) { ASKED[id] = 1; resend(id); } if (R2M.wait(id)) return;
    if (['scov', 'scwho', 'r2pre84', 'r2hwk', 'r2cheer', 'r2sco', 'r2why', 'r2lock', 'r2plgo'].some(vis)) return; var m = document.getElementById('r2map'); if (!m || !m.offsetParent) return;
    var I = R2M.ids(id); if (!on(id) || !I.every(function (x) { return R2M.st(x).pre; })) return;   /* 前測（或重做聽、讀 7 題）還沒做完 ＝ 先做前測 */ var A = I.filter(function (x) { return due(x) === 'a'; }), p = 'a'; if (!A.length) { A = I.filter(function (x) { return due(x); }); p = A.length ? due(A[0]) : ''; if (A.length && !I.every(function (x) { return ls('r2t2:post:' + x); })) return; } if (!p) return;
    var k = A.join('+') + p; if (DID[k]) return; DID[k] = 1; show(A, p); }
  /* 其他頁：打開的時候問一次雲端 */
  function other() { var n = 0, t = setInterval(function () { var id = ''; if (++n > 400) return clearInterval(t); try { id = String(JSON.parse(ls('score_id_g4') || '""')); } catch (e) { } if (!okId(id) || tch()) return; try { if (sessionStorage.getItem('sc_ok') !== id && typeof scAsked === 'function') return; /* 還沒按「✅ 是」*/ } catch (e) { } if (ASKED[id]) return; ASKED[id] = 1; one(id); }, 600); }
  function one(id) { if (!on(id) || !DB || !window.fetch) return; resend(id);
    if (/^test\.html/.test(F) && !/f=post/.test(location.search)) return; if (ls('r2pl:a:' + id)) return; var b = 'rooms/9' + id.slice(0, 3) + '/', V = null, W = null, end = function () { if (!V || !W) return; got(id, V[0]); ['pre', 'post', 're', 'post2'].forEach(function (k) { if (W[0] && W[0][k] && !ls('r2t2:' + k + ':' + id)) ls('r2t2:' + k + ':' + id, JSON.stringify(W[0][k])); }); if (due(id) === 'a') show([id], 'a'); };
    ask(b + 'r2pl/' + id).then(function (v) { V = [v]; end(); }, function () { }); ask(b + 'r2t2/' + id).then(function (v) { W = [v]; end(); }, function () { }); }
  function cfg() { if (window.__R2PL || !DB || !window.fetch) return; ask('rooms/9000/r2plon').then(function (v) { var x = JSON.stringify(v || {}); if (x !== (ls('r2pln') || '{}')) { ls('r2pln', x); if (HUB && window.R2M) { R2M.done(); R2M.render(); } } }, function () { }); }
  window.R2PLG = { on: on, due: due, got: got, DEF: DEF, show: show };
  cfg(); if (HUB) { setInterval(hub, 600); setInterval(cfg, 6000); } else if (document.readyState === 'complete') setTimeout(other, 300); else window.addEventListener('load', function () { setTimeout(other, 300); });
}
if (typeof module !== 'undefined') module.exports = function (DB) { return '<script id="r2plg">(' + planFn.toString() + ')(' + JSON.stringify(DB) + ');</script>'; };
