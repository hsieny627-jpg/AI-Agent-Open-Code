/* review2/_pair149.js — 👥 兩人一台平板：大廳的 🎮 25 題闖關「一人一題輪流，各算各的分數」
 * 2026-12-24 第一百四十九次建立（那時兩個人記同一個分數）➜ 2026-12-24 第一百五十次整個重寫。
 * 老師：「25 題闖關兩人輪流，嚴禁：兩個人都記同一個分數：自己回答哪些題目，只算那些題目的分數，以示公平。」
 *   一題一題輪流：第 1、3、5…題 ＝ 🅰、第 2、4、6…題 ＝ 🅱（25 題 ＝ 🅰 13 題、🅱 12 題；題目照「聽 讀 動詞 名詞 結構 寫 說」排 ➜ 兩個人每一種都考得到）。
 *   成績：兩個人各送一筆，只放自己答的題（題數、答對、正確率、秒數、錯題都是自己的）。
 *   🔥 連對、⭐ 也各算各的（換人 ＝ 換成那個人的）。
 *   第 2 次以後（兩個人今天都做過）＝ 10 題，一人 5 題，先出自己上次錯的；有一個人是第一次 ＝ 照舊 25 題。
 *   結束頁：兩張成績卡（自己答幾題、對幾題、幾分、上一次 ➜ 這一次）；錯題寫 🅰／🅱。
 *   開始以前先演 ⚖️ 公平動畫（同一對今天只演一次）；輪到誰 ＝ 換人畫面＋整個畫面的框（🅰 藍、🅱 粉紅）＋下面一條。
 * ⚡ 現場任務（?live=）、在家（自動變一人一台）、沒有第二位 ＝ 完全照舊。一定放在 _x85.js 後面（兩筆都要記 r2x）、_petrun.js 前面。只寫 ES5。 */
(function () {
  if (/[?&]live=/.test(location.search)) return;
  var P = function () { try { var I = window.R2M && R2M.ids ? R2M.ids() : []; return I.length > 1 ? I : null; } catch (e) { return null; } };
  var FAST = function () { return !!window.__L34FAST; }, $$ = function (s) { return document.querySelector(s); };
  /* 25 題 結束 頁：大 金色〔🗺 回 任務 地圖〕（一人、兩人 都 有；重新 打開 大廳 ➜ 地圖 馬上 是 最新 的 進度）*/
  var tl = document.getElementById('toLobby'); if (tl) { tl.textContent = '🗺 回 任務 地圖 ➜ 🔓 下一個 任務'; tl.className = 'big'; tl.style.cssText = 'background:linear-gradient(#FFE07A,#F5B829);color:#3A2600;box-shadow:0 6px 0 #9A6B00'; tl.onclick = function () { location.href = 'index.html'; };
    var ed = document.getElementById('endNote'); if (ed && ed.parentNode === tl.parentNode) ed.parentNode.insertBefore(tl, ed); }
  if (typeof newG !== 'function' || typeof next !== 'function' || typeof rec !== 'function' || typeof end !== 'function') return;

  var LT = ['🅰', '🅱'], CL = ['a', 'b'];
  function on2() { return typeof G !== 'undefined' && G && G.two && G.two.length === 2 && !G.live; }
  /* 做到一半的那一場是誰的（lesson/_page.html 的〔▶ 繼續上次〕只給同一組）*/
  window.RUNWHO = function () { var I = P(); return I ? I.slice().sort().join('+') : /* 不管誰先登入，都是同一組 */ (typeof SCID !== 'undefined' && SCID ? String(SCID) : ''); };

  /* ── 出題 ── */
  var newG0 = newG;
  newG = function (lv) {
    var I = lv ? null : P(); if (!I) return newG0(lv);
    var t = rndT(lv), R = I.map(function (x) { return RND.get(t, x); }), g;
    if (R[0].n && R[1].n) {   /* 兩個人今天都做過：10 題，一人 5 題，先出自己上次錯的 */
      var TY = Object.keys(QUOTA), seen = lsg(SEENK) || {}, used = {}, N0 = RND.N, W0 = RND.WMAX, L = [];
      RND.N = 5; RND.WMAX = 3;
      try { R.forEach(function (r) {
        var PP = TY.map(function (k) { return QB[k].map(function (_, i) { return i; }).filter(function (i) { return !used[k + ':' + i]; }); }),
          W = (r.w || []).map(function (w) { return [TY.indexOf(w[0]), w[1]]; }).filter(function (w) { return w[0] >= 0 && !used[w[0] + ':' + w[1]]; });
        L.push(RND.pick(PP, W, function (l, k) { return seen[TY[l] + ':' + k]; }, TY.map(function (k) { return Math.max(1, Math.ceil(QUOTA[k] / 2)); })).map(function (x) { used[TY[x[0]] + ':' + x[1]] = 1; seen[TY[x[0]] + ':' + x[1]] = 1; return [TY[x[0]], x[1], x[2]]; }));
      }); } finally { RND.N = N0; RND.WMAX = W0; }
      lss(SEENK, seen); var Q = []; for (var i = 0; i < 5; i++) for (var w = 0; w < 2; w++) if (L[w][i]) Q.push(L[w][i]);
      g = { Q: Q, k: -1, sc: 0, st: 0, wrong: [], ok: 0, res: [], rec: [], t0: Date.now(), live: 0, rn: Math.min(R[0].n, R[1].n) + 1, rt: t, rh: [], pv: null, who: window.RUNWHO() };
    } else { g = newG0(lv); if (g.rn > 1) { g.Q = pick(); g.rn = 1; } g.pv = null; g.who = window.RUNWHO(); }
    g.two = I.slice(); g.P2 = [0, 1].map(function (w) { var h = R[w].h || []; return { st: 0, sc: 0, sec: 0, rn: R[w].n + 1, pv: h.length ? h[h.length - 1].s : null }; });
    return g;
  };

  /* ── 一個人自己的：答了哪幾題、對幾題、幾分、最高連對、幾秒 ── */
  function part(r) { return r[0] ? 1 : (typeof r[6] === 'string' && /^~c/.test(r[6]) ? r[4] || 0 : 0); }
  function sum(w) { var q = [], ok = 0, run = 0, best = 0, bad = [];
    (G.rec || []).forEach(function (r, i) { if (i % 2 !== w) return; q.push(r); ok += part(r); if (r[0]) { run++; best = Math.max(best, run); } else { run = 0; bad.push(i); } });
    return { q: q, n: q.length, ok: Math.round(ok * 10) / 10, s: q.length ? Math.round(ok / q.length * 100) : 0, best: best, bad: bad, sec: G.P2[w].sec, sc: G.P2[w].sc, rn: G.P2[w].rn, pv: G.P2[w].pv }; }
  function keep() { if (!on2() || G.k < 0 || G.k >= G.Q.length) return; var o = G.P2[G.k % 2]; o.st = G.st; o.sc = G.sc; if (G.tq0) o.sec += Math.min(180, (Date.now() - G.tq0) / 1000); G.tq0 = 0; }

  var next0 = next;
  next = function () {
    if (!on2()) return next0();
    keep(); var j = G.k + 1; if (j < G.Q.length) { var m = G.P2[j % 2]; G.st = m.st; G.sc = m.sc; var f = $$('#fire'); if (f) f.textContent = G.st >= 3 ? '🔥 ✖2' : ''; trailDraw(); }
    next0(); if (G.k < G.Q.length) { G.tq0 = Date.now(); mark(); }
  };
  /* ── 成績：各送一筆，只放自己答的題 ── */
  var rec0 = rec;
  rec = function () {
    if (!on2()) return rec0();
    try { if (!CFG.set || typeof scQAdd !== 'function' || typeof scLive !== 'function' || !scLive() || !G.rec || !G.rec.length || G.sent) return; G.sent = 1; keep();
      G.two.forEach(function (id, w) { var s = sum(w); if (!s.n) return;
        scQAdd({ id: id, set: CFG.set, name: CFG.kn + (s.rn > 1 ? '・🔁 第 ' + s.rn + ' 次' : '') + '・👥 輪流，自己答 ' + s.n + ' 題', m: s.n > 10 ? 'g' : 'q', qs: s.q, raw: s.s, fix: 0, mp: 0, mw: 0, sec: Math.round(s.sec),
          src: /[?&]home/.test(location.search) ? 'home' : 'school', dev: typeof SCDEV !== 'undefined' ? SCDEV : '', u: id + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), t: Date.now() }); });
      if (window.__L34REC) window.__L34REC.push(CFG.set); } catch (e) { }
  };
  /* ── 結束頁：兩張成績卡 ── */
  var end0 = end;
  end = function () {
    if (!on2()) { var o0 = $$('#two150'); if (o0) o0.parentNode.removeChild(o0); return end0(); }
    keep(); var S = [sum(0), sum(1)];
    if (!G.rdone) { G.rdone = 1; G.two.forEach(function (id, w) { try { RND.done(G.rt, id, { s: S[w].s, ok: S[w].ok, n: S[w].n }, S[w].bad.map(function (k) { return G.Q[k].slice(0, 2); })); } catch (e) { } }); }
    end0(); mark();
    [].forEach.call(document.querySelectorAll('#end .rndh,#two150'), function (e) { e.remove(); });
    var r = $$('#res'), st = $$('#stars'); if (!r) return; if (st) st.textContent = ''; r.textContent = '';
    var o = document.createElement('div'); o.id = 'two150'; o.innerHTML = '<p>👥 各算各的分數：自己答的題，才算自己的</p>' + G.two.map(function (id, w) { var s = S[w], d = s.pv == null ? null : Math.round(s.s - s.pv);
      return '<div class="tw ' + CL[w] + '"><b>' + LT[w] + ' ' + id + '</b><div class="sc"><u>' + s.s + '</u> 分</div><div class="tt">' + (s.s >= 90 ? '⭐⭐⭐' : s.s >= 70 ? '⭐⭐' : '⭐') + '</div><i>自己答 <em>' + s.n + '</em> 題，答對 <em>' + s.ok + '</em> 題</i><i>🔥 最高連對 <em>' + s.best + '</em> 題</i>' +
        (d == null ? '' : '<i><span>上一次 ' + s.pv + ' 分</span> <span>➜ 這一次 <em>' + s.s + '</em> 分</span>' + (d > 0 ? ' <span>📈 ＋' + d + '</span>' : d === 0 ? ' <span>🛡 保持住了</span>' : '') + '</i>') + '</div>'; }).join('');
    r.parentNode.insertBefore(o, r.nextSibling);
    [].forEach.call(document.querySelectorAll('#wl>div[data-k]'), function (d, i) { var k = G.wrong[i]; if (k == null || d.querySelector('.wo')) return; var e = document.createElement('span'); e.className = 'wo ' + CL[k % 2]; e.textContent = LT[k % 2]; d.insertBefore(e, d.firstChild); });
  };
  /* ── 開始以前：⚖️ 公平動畫（同一對今天只演一次）── */
  var goG0 = goG, day = function () { var d = new Date(Date.now() + 8 * 36e5); return d.getUTCFullYear() + '-' + (d.getUTCMonth() + 1) + '-' + d.getUTCDate(); };
  goG = function () {
    if (!on2() || G.k !== -1) return goG0();
    var me = G, k = 'fair25:' + G.two.slice().sort().join('+'), ok = false; try { ok = localStorage.getItem(k) === day(); } catch (e) { }
    if (ok || typeof FAIR === 'undefined' || (FAST() && !window.__FAIR25)) return goG0();
    FAIR.show({ k: 'x25', a: LT[0] + ' ' + G.two[0], b: LT[1] + ' ' + G.two[1], go: function () { try { localStorage.setItem(k, day()); } catch (e) { } if (G === me) goG0(); } });
  };
  /* ── 輪到誰：換人畫面（0.9 秒，也擋住連點）＋整個畫面的框＋下面一條 ── */
  var css = document.createElement('style'); css.textContent =
    '#frm150{position:fixed;inset:0;z-index:39;border:9px solid #1E88E5;pointer-events:none;display:none}#frm150.on{display:block}#frm150.B{border-color:#EC407A}' +
    '#turn149{position:fixed;left:50%;bottom:12px;transform:translateX(-50%);z-index:40;display:none;align-items:center;gap:16px;padding:6px 22px;border-radius:999px;font-weight:900;font-size:clamp(22px,3vh,29px);color:#fff;background:#1565C0;box-shadow:0 6px 18px rgba(0,0,0,.5);border:3px solid #fff;white-space:nowrap;pointer-events:none}#turn149.B{background:#C2185B}#turn149.on{display:flex}#turn149 i{font-style:normal;font-size:.86em;opacity:.95;padding-left:16px;border-left:3px solid rgba(255,255,255,.6)}' +
    '#fl150{position:fixed;inset:0;z-index:70;display:none;flex-direction:column;align-items:center;justify-content:center;gap:10px;color:#fff;font-weight:900;text-align:center;background:#1565C0}#fl150.on{display:flex}#fl150.B{background:#C2185B}#fl150 b{font-size:clamp(46px,9vh,92px);animation:fl150 .35s cubic-bezier(.3,1.6,.5,1) both}#fl150 span{font-size:clamp(26px,4.4vh,44px)}@keyframes fl150{from{transform:scale(.5)}to{transform:none}}' +
    '#two150{display:flex;gap:16px;justify-content:center;flex-wrap:wrap;width:min(100%,980px);margin:10px auto}#two150 .tw{flex:1 1 300px;max-width:470px;border-radius:26px;border:6px solid #1E88E5;background:#0E2A4A;color:#fff;padding:12px 12px 14px;text-align:center;font-weight:900}#two150 .tw.b{border-color:#EC407A;background:#451029}' +
    '#two150 p{flex:1 1 100%;margin:0;text-align:center;color:#FFE27A;font-weight:900;font-size:clamp(23px,3vh,30px)}#two150 .tw>b{display:block;font-size:clamp(28px,4vh,40px)}#two150 .sc{font-size:clamp(26px,3.6vh,34px);line-height:1.1}#two150 .sc u{text-decoration:none;font-size:clamp(70px,12vh,120px);color:#FFE27A;line-height:1}#two150 .tt{font-size:clamp(28px,4vh,38px);line-height:1.2}#two150 i{display:block;font-style:normal;font-size:clamp(23px,3vh,29px);line-height:1.45}#two150 i span{display:inline-block;white-space:nowrap}#two150 em{font-style:normal;color:#FFE27A;font-size:1.2em}' +
    /* 下面那一條不可以壓到選項：下面多留一條的高度；四張圖的題目，矮的螢幕圖小一點，四張一次看得到 */'body.tw150 #game{padding-bottom:calc(92px + env(safe-area-inset-bottom,0px))}body.tw150 #game .opts button.pic svg{height:min(169px,max(96px,calc((100vh - 444px)/2)));width:auto;max-width:100%}' +
    '#wl .wo{flex:0 0 auto;font-size:30px;line-height:1.2;margin-right:8px}'; document.head.appendChild(css);
  var el = document.createElement('div'); el.id = 'turn149'; document.body.appendChild(el); var fr = document.createElement('div'); fr.id = 'frm150'; document.body.appendChild(fr); var fl = document.createElement('div'); fl.id = 'fl150'; document.body.appendChild(fl);
  function shown(e) { return !!e && getComputedStyle(e).display !== 'none'; }
  function mark() { var g = document.getElementById('game'), k = on2() ? G.k : -1, act = on2() && k >= 0 && k < G.Q.length && shown(g), w = k % 2, fb = !!$$('.fbk.on,.fb.on,#fb.on');
    fr.className = act ? 'on' + (w ? ' B' : '') : ''; if (document.body.classList.contains('tw150') !== act) document.body.classList.toggle('tw150', act); el.className = act && !fb ? 'on' + (w ? ' B' : '') : '';
    if (act) { var h = '<b>👉 輪到 ' + LT[w] + ' ' + G.two[w] + '</b><i>🤫 ' + LT[1 - w] + ' 不提示</i>'; if (el.__h !== h) { el.__h = h; el.innerHTML = h; } } }
  setInterval(mark, 200);
  window.PAIR150 = { on: on2, sum: sum, mark: mark,
    /* 下一題以前：換人（_petrun.js 的 next 會叫；不是兩人、沒有下一題 ＝ 馬上好）*/
    flash: function (cb) { if (!on2() || G.k + 1 >= G.Q.length || FAST()) { cb(); return; } var w = (G.k + 1) % 2, me = G; fl.innerHTML = '<b>👉 輪到 ' + LT[w] + '</b><span>' + G.two[w] + '</span>'; fl.className = 'on' + (w ? ' B' : ''); setTimeout(function () { fl.className = ''; if (G === me) cb(); }, 900); } };
})();
