/* xmas/stage.js — 一張卡片的舞台（3D＋光之畫筆＋外框文字 疊在一起）；整個網站只用一個 3D 引擎，搬到哪一頁就在哪一頁演。
 * 卡片 ＝ {s 句子, to, toz, lv, fr, bg, fm, h, d:[[代號,x,y,大小]], fx:[], mu, ft, co, zh, ty:[], tl 進階, cp 承諾券, dr 光之畫筆, st 郵票} */
(function (root) {
  var X = root.XD, O = root.XO;
  function el(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  root.XStage = function (base) {
    base = base || ''; var box = el('div', 'stg'), gl = el('canvas', 'c0'), ik = el('canvas', 'c1'), ov = el('canvas', 'c2'), hits = el('div', 'hits'), pg = el('div', 'pghead'); [gl, ik, ov, hits, pg].forEach(function (e) { box.appendChild(e); });
    var low = Math.min(screen.width, screen.height) < 500 || /[?&]low=1/.test(location.search), E = null; try { E = root.X3 && root.THREE ? root.X3(gl, { low: low }) : null; } catch (e) { E = null; } if (!E) box.className += ' no3d';
    var W = 2, H = 2, DP = 1, C = null, L = null, HL = null, REV = null, mode = '', scene = false, ST = {}, cb = {}, inkU = null, run = 0;
    function bgu(k) { return base + 'bg/' + k + '.jpg'; }
    function flat() { var g = gl.getContext('2d'); if (!g || !C) return; var im = new Image(), c = C; im.onload = function () { gl.width = W * DP; gl.height = H * DP; var r = Math.max(gl.width / im.width, gl.height / im.height); g.drawImage(im, (gl.width - im.width * r) / 2, (gl.height - im.height * r) / 2, im.width * r, im.height * r); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = L.u * DP * 1.2 + 'px sans-serif'; g.fillText((X.by(X.H, c.h) || [])[2] || '🎄', L.o[0] * DP, L.o[1] * DP); O.deco(L, W, H, c.d).forEach(function (d) { g.font = Math.min(W, H) * .13 * DP + 'px sans-serif'; g.fillText((X.by(X.D, d[0]) || [])[2], d[1] * W * DP, d[2] * H * DP); }); }; im.src = bgu(c.bg); }
    function size() { var w = box.clientWidth, h = box.clientHeight; if (!w || !h) return; if (w === W && h === H) return; W = w; H = h; DP = Math.min(2, root.devicePixelRatio || 1); if (W * H * DP * DP > 3.4e6) DP = Math.sqrt(3.4e6 / (W * H)); [ik, ov].forEach(function (c) { c.width = Math.round(W * DP); c.height = Math.round(H * DP); }); if (E) E.resize(W, H); if (C) apply(); }
    function g2(c) { var g = c.getContext('2d'); g.setTransform(DP, 0, 0, DP, 0, 0); return g; }
    function apply() { L = scene ? { hero: C.box || [.5, .42, .8, .7], o: [W / 2, H / 2], u: 100, land: W > H } : O.layout(C.fm, W, H); var b = X.by(X.BG, C.bg) || X.BG[0]; if (E) E.set({ bgu: bgu(b[0]), dark: b[3], h: C.h, fx: C.fx, box: L.hero, d: scene ? [] : O.deco(L, W, H, C.d) }); else flat(); ov.style.display = ik.style.display = scene ? 'none' : ''; if (!scene) { drawInk(); text(); } }
    var lastHit = [];
    function text() { if (scene || !C) return; var r = O.draw(g2(ov), W, H, C, { hl: HL, rev: REV, cache: 1 }); lastHit = r.hit; }
    function drawInk() { if (scene || !C) return; O.ink(g2(ik), W, H, L, C.dr, inkU); }
    function mkHits() { hits.innerHTML = ''; if (scene || !cb.word) return; lastHit.forEach(function (h) { if (!h.en) return; var w = h.en.replace(/[.,!?]+$/, ''), e = el('span', 'xw'); e.setAttribute('data-w', w); e.setAttribute('data-zh', h.zh || ''); e.style.cssText = 'left:' + h.x + 'px;top:' + h.y + 'px;width:' + h.w + 'px;height:' + h.h + 'px'; e.onclick = function () { cb.word(h, w); }; hits.appendChild(e); }); }
    /* 手指 */
    var dg = -1, pen = null, down = false; function xy(e) { var r = box.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; }
    box.addEventListener('pointerdown', function (e) { if (e.target.closest && e.target.closest('button,.xw,.wpz')) return; var p = xy(e); down = true; try { box.setPointerCapture(e.pointerId); } catch (er) {}
      if (mode === 'pen' && !scene) { if (O.inkN(C.dr) > 1100 || C.dr.length > 90) { if (cb.full) cb.full(); return; } var q = O.toB(L, p[0], p[1]); pen = [ST.pc || 0, ST.pw || 2, q]; C.dr.push(pen); return; }
      if (mode === 'deco' && E && !scene) { dg = E.hit(p[0], p[1]); if (dg >= 0) { E.hot(dg); if (cb.pick) cb.pick(dg); return; } } if (E) E.down(p[0], p[1]); });
    box.addEventListener('pointermove', function (e) { var p = xy(e); if (E) E.par(p[0] / W * 2 - 1, p[1] / H * 2 - 1); if (!down) return;
      if (pen) { var a = pen[2], q = O.toB(L, p[0], p[1]), n = a.length; if (Math.hypot(q[0] - a[n - 2], q[1] - a[n - 1]) < 22) return; a.push(q[0], q[1]); var g = g2(ik); O.seg(g, L, pen, Math.max(0, a.length / 2 - 3), a.length / 2 - 1); return; }
      if (dg >= 0) { var x = Math.max(.04, Math.min(.96, p[0] / W)), y = Math.max(.05, Math.min(.95, p[1] / H)); E.moveDeco(dg, x, y); var b = O.toB(L, x * W, y * H); C.d[dg][1] = b[0]; C.d[dg][2] = b[1]; return; } if (E) E.move(p[0], p[1]); });
    function upf() { if (!down) return; down = false; if (pen) { pen = null; drawInk(); if (cb.change) cb.change(); } if (dg >= 0) { dg = -1; E.hot(-1); if (cb.change) cb.change(); } if (E) E.up(); }
    ['pointerup', 'pointercancel'].forEach(function (n) { box.addEventListener(n, upf); });
    if (root.ResizeObserver) new ResizeObserver(size).observe(box); root.addEventListener('resize', function () { setTimeout(size, 120); });
    O.onimg(function () { text(); });
    function shot(w, h, c) { /* 3D＋畫筆＋文字 合成一張圖 */
      c = c || C; var o = document.createElement('canvas'); o.width = w; o.height = h; var g = o.getContext('2d'), l = O.layout(c.fm, w, h), t = document.createElement('canvas'); t.width = w; t.height = h; if (E) { var b = X.by(X.BG, c.bg) || X.BG[0]; E.set({ bgu: bgu(b[0]), dark: b[3], h: c.h, fx: c.fx, box: l.hero, d: O.deco(l, w, h, c.d) }); g.drawImage(E.shot(w, h), 0, 0); if (C) apply(); } else g.drawImage(gl, 0, 0, w, h); var q = t.getContext('2d'); O.ink(q, w, h, l, c.dr); g.drawImage(t, 0, 0); q.clearRect(0, 0, w, h); O.draw(q, w, h, c, {}); g.drawImage(t, 0, 0); return o; }

    /* ── 演一次：祝福一個字一個字亮出來 ➜ 心裡的話 ➜ 光之畫筆 ➜ 本人的聲音 ── */
    function halt() { run++; HL = null; REV = null; inkU = null; pg.style.display = 'none'; root.XS.stop(); }
    function play(o) { o = o || {}; halt(); var me = run, S = X.by2(C.s), tgt = 0, au = o.audio; REV = 0; inkU = 0; drawInk(); text(); hits.innerHTML = ''; if (E) { E.pop(); E.play(); }
      function alive() { return me === run; } function wait(ms, f) { setTimeout(function () { if (alive()) f(); }, ms); }
      var rt = performance.now(); (function an() { if (!alive() || REV == null || REV >= 90) return; var nw = performance.now(), q = Math.min(.5, (nw - rt) * .006); rt = nw; if (REV < tgt) { REV = Math.min(tgt, REV + q); text(); } requestAnimationFrame(an); })();
      var W0 = S.w.map(function (w) { return w[0]; }), ty = (C.ty || []).slice(), st = function (k) { if (o.step) o.step(k); };
      wait(o.wait || 700, function () { st('say'); root.XS.say(X.en(S), { words: W0, on: function (i) { if (!alive()) return; if (i >= 0) tgt = Math.max(tgt, i + 1); HL = i >= 0 ? { k: 'm', i: i } : null; text(); }, end: function () { if (!alive()) return; tgt = W0.length; wait(500, function () { REV = 100; HL = null; text(); nextT(); }); } }); });
      function nextT() { if (!alive()) return; if (!ty.length) { wait(300, inkP); return; } var k = ty.shift(), w = (C.tl ? X.TY2[k][0] : X.by(X.TY, k)[1]).map(function (x) { return x[0]; }); st('ty'); root.XS.say(w.join(' '), { words: w, on: function (i) { if (!alive()) return; HL = i >= 0 ? { k: 't' + k, i: i } : null; text(); }, end: function () { if (alive()) wait(250, nextT); } }); }
      function inkP() { var n = O.inkN(C.dr); if (!n) { inkU = null; voice(); return; } st('ink'); var t0 = performance.now(), T = Math.min(6500, Math.max(1200, n * 16)); (function an() { if (!alive()) return; var p = Math.min(1, (performance.now() - t0) / T); inkU = p * n; drawInk(); var h = O.inkHead(L, C.dr, inkU); if (h && p < 1) { pg.style.display = 'block'; pg.style.transform = 'translate(' + h[0] + 'px,' + h[1] + 'px)'; } else pg.style.display = 'none'; if (p < 1) requestAnimationFrame(an); else { inkU = null; drawInk(); wait(400, voice); } })(); }
      function voice() { if (!alive()) return; if (!au) { fin(); return; } st('voice'); root.XS.play(au, { dur: 8, on: o.vlev, end: function () { if (alive()) wait(300, fin); } }); }
      function fin() { if (!alive()) return; HL = null; REV = null; inkU = null; drawInk(); text(); mkHits(); st('end'); if (o.end) o.end(); }
    }
    return { el: box, E: E, mount: function (h) { if (box.parentNode !== h) h.appendChild(box); W = H = 2; size(); if (E) E.play(); }, scene: function (s) { scene = true; hits.innerHTML = ''; C = s; W = H = 2; size(); if (E) E.pop(); }, set: function (c) { var was = scene; scene = false; C = c; if (was || W < 3) { W = H = 2; size(); } else apply(); if (W < 3) apply(); }, text: text, ink: drawInk, card: function () { return C; }, layout: function () { return L; }, size: function () { return [W, H]; }, mode: function (m) { mode = m; box.setAttribute('data-m', m || ''); }, pen: function (c, w) { ST.pc = c; ST.pw = w; }, on: function (k, f) { cb[k] = f; }, hits: mkHits, shot: shot, play: play, halt: function () { halt(); if (!scene && C) { drawInk(); text(); } }, stop: function () { halt(); if (E) E.pause(); }, resize: function () { W = H = 2; size(); } };
  };
})(window);
