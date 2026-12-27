/* listen/2026-12-27_END/page.js — 給老師看的預覽頁：切年級、打開播放、16 個地方、30 首試聽 */
(function () {
  'use strict';
  var D = document, W = window.W1, g = 3, FN = null, P = D.getElementById('P'), host = D.getElementById('w'), PE = D.getElementById('Pe'), GB = all('.sw button'), y0 = 0;
  function all(q) { return [].slice.call(D.querySelectorAll(q)); }
  if (window.E3) E3.base('../../vs/a3/'); if (W && W.RK) W.RK.save = 0;
  try { g = sessionStorage.fing === '4' ? 4 : 3; } catch (e) { }
  function grade(n) { g = n; try { sessionStorage.fing = n; } catch (e) { } GB.forEach(function (b) { b.className = +b.getAttribute('data-g') === g ? 'on' : ''; }); all('.ph').forEach(function (d) { d.innerHTML = d.getAttribute('data-p').split(',').map(function (k) { return '<img src="ph/' + g + '_' + k + '.webp" width="640" height="360" alt="">'; }).join(''); }); }
  GB.forEach(function (b) { b.onclick = function () { grade(+b.getAttribute('data-g')); }; }); grade(g);

  /* ===== 打開播放（同一頁，聲音才放得出來）===== */
  function open(o, d) {
    stop(); y0 = window.pageYOffset; P.hidden = false; PE.hidden = true; D.body.style.overflow = 'hidden';
    try { if (W.unlock) W.unlock(); o.done = close; window.FN = FN = new W.Fin(host, W.finDemo(g, d), o); }
    catch (e) { FN = null; host.innerHTML = ''; PE.hidden = false; PE.textContent = '這台電腦打不開 3D 畫面，請換一台電腦或平板。'; if (window.console) console.error(e); }
  }
  function close() { if (FN) { try { FN.kill(); } catch (e) { } FN = window.FN = null; } host.innerHTML = ''; P.hidden = true; D.body.style.overflow = ''; window.scrollTo(0, y0); }
  D.getElementById('X').onclick = close; D.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !P.hidden) close(); });
  D.getElementById('all').onclick = function () { open({ step: 1 }); };
  all('.b button').forEach(function (b) { b.onclick = function () { open({ step: +b.getAttribute('data-s'), result: b.hasAttribute('data-r') ? 1 : 0 }, b.hasAttribute('data-f') ? { first: 1 } : null); }; });

  /* ===== 16 個地方 ===== */
  var PA = [['stad', '星光體育場'], ['cast', '夕陽城堡'], ['neon', '霓虹之城'], ['volc2', '龍之火山'], ['auro', '極光冰川'], ['crys3', '水晶洞穴'], ['base', '機甲基地'], ['stage5', '雷雲古城'], ['colo', '天空競技場'], ['stage4', '星球遺跡']], PB = [['moon2', '月下天燈'], ['sanc', '蓮花聖殿'], ['cloud', '彩虹雲城'], ['gard', '巨花花園'], ['sea', '深海宮殿'], ['stage3', '風之遺跡']];
  function places(id, L, step) { D.getElementById(id).innerHTML = L.map(function (x) { return '<button type="button" data-k="' + x[0] + '"><img src="ph/p_' + x[0] + '.webp" width="320" height="180" alt=""><span>' + x[1] + '</span></button>'; }).join(''); all('#' + id + ' button').forEach(function (b) { b.onclick = function () { var k = b.getAttribute('data-k'), s = step === 3 ? Object.assign(W.finSty(), { pl: k }) : { pl: k }; open({ step: step, sty: step === 3 ? { top: s } : { pro: s } }); }; }); }
  places('A', PA, 3); places('B', PB, 4);

  /* ===== 30 首試聽 ===== */
  var A = new Audio(), cur = null, L = [], tm = 0; A.preload = 'none';
  function stop() { A.pause(); clearInterval(tm); if (cur) { cur.d.classList.remove('on'); cur.b.className = ''; cur.b.textContent = cur.t; cur = null; } }
  function row(m, i) {
    var d = D.createElement('div'); d.className = 'm'; d.innerHTML = '<b>' + (i + 1) + '</b><span>' + m[1] + '</span><button type="button">▶ 從頭</button><button type="button">⏩ 最高潮</button><i></i>'; var B = d.querySelectorAll('button'), bar = d.querySelector('i');
    function play(b, s) { return function () { var same = cur && cur.b === b; stop(); if (same) return; cur = { d: d, b: b, t: b.textContent }; b.className = 'on'; b.textContent = '⏸ 停'; d.classList.add('on'); A.src = W.finMuUrl(m[0]); var go = function () { try { A.currentTime = s; } catch (e) { } }; if (s) { if (A.readyState > 0) go(); else A.addEventListener('loadedmetadata', function f() { A.removeEventListener('loadedmetadata', f); if (cur && cur.b === b) go(); }); } var p = A.play(); if (p && p.catch) p.catch(function () { }); tm = setInterval(function () { bar.style.width = Math.min(100, A.currentTime / m[3] * 100).toFixed(1) + '%'; if (A.ended) { stop(); bar.style.width = 0; } }, 200); }; }
    B[0].onclick = play(B[0], 0); B[1].onclick = play(B[1], Math.max(0, m[2] - 3)); return d;
  }
  if (W && W.FINMU) { W.FINMU.top.forEach(function (m, i) { D.getElementById('M').appendChild(row(m, i)); }); W.FINMU.pro.forEach(function (m, i) { D.getElementById('N').appendChild(row(m, i + 15)); }); }
})();
