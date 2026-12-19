/* 🌟 我 的 夢想：25 題 闖關 前 的「📖 職業 單字 秒懂 動畫」（2026-12-19 第一百三十三次）
   老師 原話：「學生背完短文，立刻進行 25 題闖關，學生很多單字都不會。請以秒懂動畫幫助學生學會這和自己短文與25 題闖關相關的職業單字、職業句子，再做 25 題闖關動畫。」
   做法：包住 lesson 引擎 的 goG()。第 1 次（G.rn ≦ 1）、不是 ⚡ 現場任務（網址 沒有 live=）才 演。
   只 教「這 一回 25 題 真的 會 考到 的 職業」＋自己 短文 的 職業（排 第一個 ⭐）。一個 職業 一頁：
   照片 ➜ 單字（唸）➜ I want to be a／an X.（唸，唸到 哪 亮到 哪）➜ I want to ＋動作.（唸）➜ 唸完 才 解鎖〔▶ 下一個〕。
   每 個 英文 字 正下方 ＝ 中文（🔒 第四節）；點 單字 ＝ 秒懂 頁（WPOP）。不 記 成績、不 送 任何 伺服器。
   資料：window.DW133 ＝ { PRE, J:[{en,zh,ic,ph,do,w2:[[e,z]…],w3:[[e,z]…],z2,z3}] }（dream/_build.js 放）。量測 旗標：__DRNOWARM ＝ 不 演。 */
(function () {
  var W = window.DW133; if (!W || typeof window.goG !== 'function') return;
  var orig = window.goG, box = null, L = [], k = 0, paused = false, run = 0, MAX = 14;
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function myJob() { try { var id = (typeof SCID !== 'undefined' && SCID) || ''; if (!id) return ''; var m = JSON.parse(localStorage.getItem('drmy:' + id) || 'null'); return m && m.j ? m.j : ''; } catch (e) { return ''; } }
  /* 這 一回 會 考到 哪 幾 個 職業（照 出題 順序）*/
  function pick() { var seen = {}, out = [], mine = myJob(), i, n;
    function add(n, me) { if (n < 0 || seen[n]) return; seen[n] = 1; out.push({ j: W.J[n], me: me }); }
    if (mine) for (n = 0; n < W.J.length; n++) if (W.J[n].en === mine) add(n, 1);
    try { for (i = 0; i < G.Q.length; i++) { var x = G.Q[i], q = QB[x[0]][x[1]], fe = (q && (q.fe || (q.dec && q.dec.en))) || ''; fe = String(fe).replace(/[’]/g, "'");
      for (n = 0; n < W.J.length; n++) { var j = W.J[n]; if (fe === 'I want to be ' + j.a + ' ' + j.en + '.' || fe.indexOf('I want to ' + j.do + '.') === 0 || fe.indexOf('I want to ' + j.do + ' ') === 0) { add(n, 0); break; } } } } catch (e) {}
    return out.slice(0, MAX); }
  function cols(ws, id) { var h = '<div class="dwsen" id="' + id + '">'; for (var i = 0; i < ws.length; i++) h += '<span class="dwc"><b>' + esc(ws[i][0]) + '</b><i>' + (ws[i][1] ? esc(ws[i][1]) : '&nbsp;') + '</i></span>'; return h + '</div>'; }
  function lit(id, f) { var c = box.querySelectorAll('#' + id + ' .dwc'), n = Math.min(c.length - 1, Math.floor(f * c.length)); for (var i = 0; i < c.length; i++) c[i].classList.toggle('on', i === n && f < .999); }
  function draw() { var o = L[k], j = o.j, dots = '';
    for (var i = 0; i < L.length; i++) dots += '<i class="' + (i < k ? 'dn' : i === k ? 'now' : '') + '"></i>';
    box.innerHTML = '<div class="dwtop"><span class="dwtt">📖 闖關 前，先 學會 這 ' + L.length + ' 個 職業</span><span class="dwpg" id="dwpg">' + (k + 1) + '／' + L.length + '</span></div><div class="dwdots">' + dots + '</div>' +
      '<div class="dwmain"><div class="dwL"><img class="dwph" src="' + W.PRE + 'ph/' + j.ph + '_w.jpg" alt="">' + (o.me ? '<div class="dwme">⭐ 你 的 夢想</div>' : '') + '</div>' +
      '<div class="dwR"><button type="button" class="dwword" id="dwword"><b>' + esc(j.en) + '</b><i>' + esc(j.zh) + '</i><em>🔍</em></button>' +
      '<div class="dwcard" id="dwc2"><div class="dwlab">① 我 想 當…</div>' + cols(j.w2, 'dws2') + '<div class="dwzh">' + esc(j.z2) + '</div></div>' +
      '<div class="dwcard" id="dwc3"><div class="dwlab">② 我 想 做…</div>' + cols(j.w3, 'dws3') + '<div class="dwzh">' + esc(j.z3) + '</div></div></div></div>' +
      '<div class="dwbar"><button type="button" class="dwb2" id="dwpause">⏸ 暫停</button><button type="button" class="dwb2" id="dwagain">🔊 再 聽 一次</button><button type="button" class="dwgo" id="dwnext" disabled>🔒 聽完 才 能 按</button></div>';
    box.querySelector('#dwword').onclick = function () { stop(); if (typeof window.WPOP === 'function') window.WPOP(j.en, j.zh, j.ic); else say1(j.en); };
    box.querySelector('#dwpause').onclick = function () { paused = !paused; this.textContent = paused ? '▶ 繼續' : '⏸ 暫停'; if (paused) stop(); else play(); };
    box.querySelector('#dwagain').onclick = function () { paused = false; box.querySelector('#dwpause').textContent = '⏸ 暫停'; play(); };
    box.querySelector('#dwnext').onclick = function () { if (this.disabled) return; stop(); if (k + 1 < L.length) { k++; draw(); play(); } else fin(); };
    box.scrollTop = 0; }
  function stop() { run++; try { hush(); } catch (e) {} }
  function say1(t, done, onT) { try { say(t, '', done, onT); } catch (e) { if (done) setTimeout(done, 300); } }
  function step(id) { var a = ['dwword', 'dwc2', 'dwc3']; for (var i = 0; i < a.length; i++) { var e = box.querySelector('#' + a[i]); if (e) { e.classList.toggle('cur', a[i] === id); if (a[i] === id) e.classList.add('in'); } } }
  function play() { var my = ++run, j = L[k].j, gap = window.__L34FAST ? 10 : 500; try { hush(); } catch (e) {}
    function ok() { return my === run && !paused && box; }
    step('dwword');
    say1(j.en, function () { if (!ok()) return; setTimeout(function () { if (!ok()) return; step('dwc2');
      say1('I want to be ' + j.a + ' ' + j.en + '.', function () { if (!ok()) return; lit('dws2', 1); setTimeout(function () { if (!ok()) return; step('dwc3');
        say1('I want to ' + j.do + '.', function () { if (!ok()) return; lit('dws3', 1); step(''); unlock(); }, function (f) { if (ok()) lit('dws3', f); }); }, gap); }, function (f) { if (ok()) lit('dws2', f); }); }, gap); }); }
  function unlock() { var b = box && box.querySelector('#dwnext'); if (!b) return; L[k].ok = 1; b.disabled = false; b.classList.add('rdy'); b.textContent = k + 1 < L.length ? '▶ 下一個 職業' : '🎮 開始 25 題 闖關 ▶'; }
  function fin() { stop(); if (box && box.parentNode) box.parentNode.removeChild(box); box = null; document.body.classList.remove('dwon'); orig(); }
  function start() { L = pick(); if (!L.length) { orig(); return; }
    k = 0; paused = false; box = document.createElement('div'); box.id = 'dw133'; document.body.appendChild(box); document.body.classList.add('dwon'); draw(); play(); }
  window.goG = function () { var live = /[?&]live=/.test(location.search), rn = (typeof G !== 'undefined' && G && G.rn) || 1;
    if (window.__DRNOWARM || live || rn > 1) { orig(); return; } start(); };
  window.DW133API = { list: function () { return L.map(function (o) { return o.j.en; }); } };
})();
