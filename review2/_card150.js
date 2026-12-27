/* review2/_card150.js — ❤ 心情逆轉勝 COMEBACK CARD（舊名：心情救生卡；card.html；老師 2026-12-27 訊息 92「乙 心情救生卡」）。只寫 ES5。
 * 心情不好的時候打開：看到自己的寵物、自己寫的卡，按一下 ＝ 聽自己的聲音（錄音 r2a/號碼 的 7 最後一句、8 為什麼、9 救生卡）。沒有錄到的那一句 ＝ 示範聲音。
 * 資料：rooms/9班/r2lx/號碼（_ltask150.js 做完存的），這台平板也有一份 localStorage r2lx:號碼。只看得到自己登入的那一張。
 * 三句話：① 💛 最後一句 ② 💬 I feel happy when I’m with my dog. ③ 🧡 When my dog and I are sad, we can listen to music together. */
(function () {
  var TK = window.R2TASK, Q = window.R2LAST, U = TK.U || {}, ALL = {}, C = null, CUR = 0, GEN = 0, RAF = 0, REC = {};
  Q.G.forEach(function (g) { g.L.forEach(function (x) { ALL[x.k] = x; }); });
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function okId(id) { return /^4\d{2}(0[1-9]|[12]\d|30)$/.test(String(id || '')); }
  function qs(k) { var m = new RegExp('[?&]' + k + '=([^&]*)').exec(location.search); return m ? decodeURIComponent(m[1]) : ''; }
  function me() { var a = ''; try { a = String(window.SCID || JSON.parse(ls('score_id_g4') || '""') || ''); } catch (e) { a = String(ls('score_id_g4') || ''); } return okId(a) ? a : ''; }
  function ids() { var a = me(), I = a && window.R2M && R2M.ids ? R2M.ids(a) : a ? [a] : []; return I && I.length ? I : []; }
  function $(q) { return document.querySelector(q); }
  function A$(q, r) { return [].slice.call((r || document).querySelectorAll(q)); }
  function pz(p) { return (CKP[p] || [p])[0]; }
  function pi(p) { return (CKP[p] || ['', '🐾'])[1]; }

  /* ── 三句話：一個英文字一欄，中文在正下方 ── */
  function units(w) { return w.map(function (u) { return '<span class="ckw"><b>' + String(u[0]).split(' ').map(function (t) { return '<u>' + esc(t) + '</u>'; }).join(' ') + '</b><i class="keepsp">' + (u[1] ? esc(u[1]) : '&nbsp;') + '</i></span>'; }).join(''); }
  function find(L, w) { for (var i = 0; i < L.length; i++) if (L[i][0] === w || L[i].k === w) return L[i]; return null; }
  function rows() { var p = C.pet, z = pz(p), pf = p.replace(/ /g, '_'), R = [], x = C.k ? ALL[C.k] : null, f = find(TK.FEEL, C.f), m = find(TK.MOOD, C.m), a = find(TK.ACT, C.a), n = (U.pets || []).indexOf(p);
    function d(k, w) { var T = U[k] && U[k][w]; return (T && T[n]) || 2.4; }
    if (m && a) R.push({ c: 'a', ic: '❤️', key: 9, en: C.e2, zh: C.z2, h: '<div class="ckl">' + units([['When', '當'], ['my', '我的'], [p, z], ['and', '和'], ['I', '我'], ['are', ''], [m[0] + ',', m[1]]]) + '</div><div class="ckl">' + units([['we', '我們'], ['can', '可以']].concat(a.w, [['together.', '一起']])) + '</div>', au: [['last/au/mo_' + m[0] + '_' + pf + '.mp3', d('mo', m[0])], ['last/au/ac_' + a.k + '.mp3', (U.ac || {})[a.k] || 2]] });
    if (x) R.push({ c: 'b', ic: '💛', key: 7, en: C.en, zh: x.zh, h: '<div class="ckl">' + units(x.w) + '</div>', au: [['last/au/l' + C.k + '.mp3', Q.U['l' + C.k] || 1.8]], whole: 1 }); else if (C.own) R.push({ c: 'b', ic: '💛', key: 7, en: C.en, zh: '', h: '<div class="ckl">' + units(String(C.own).split(' ').map(function (t) { return [t, '']; })) + '</div>', au: [], whole: 1 });
    if (f) R.push({ c: 'c', ic: '💬', key: 8, en: C.e1, zh: C.z1, h: '<div class="ckl">' + units([['I', '我'], ['feel', '覺得'], [f[0], f[1]], ['when', '當'], ['I’m', '我'], ['with', '和'], ['my', '我的'], [p + '.', z]]) + '</div>', au: [['last/au/fe_' + f[0] + '_' + pf + '.mp3', d('fe', f[0])]] });
    return R; }

  /* ── 畫面 ── */
  function none(t, s) { $('#ck').innerHTML = '<div class="ck0"><div class="ck0i">❤️</div><h1>' + t + '</h1><p>' + s + '</p><a class="ckb" href="index.html">🗺 回任務地圖</a></div>'; }
  function draw() { var R = C.R = rows(), I = ids(), u = CKH[C.pet] ? 'ph/' + CKH[C.pet][(C.sd || 1) % CKH[C.pet].length] : '', a = find(TK.ACT, C.a);
    $('#ck').innerHTML = (I.length > 1 ? '<div class="ckt">' + I.map(function (x, i) { return '<button data-p="' + i + '"' + (i === CUR ? ' class="on"' : '') + '>' + (i ? '🅱 ' : '🅰 ') + x + '</button>'; }).join('') + '</div>' : '') +
      '<div class="ckc"><div class="ckp"><div class="ckph">' + (u ? '<img src="' + u + '" alt="">' : '<span>' + pi(C.pet) + '</span>') + '</div><b class="ckn">' + esc(C.pnm || pz(C.pet)) + '</b><small>陪著你</small></div>' +
      '<div class="ckr">' + R.map(function (r, i) { return '<div class="ckq ' + r.c + '" data-i="' + i + '"><button class="ckpl" data-i="' + i + '" aria-label="聽這一句">▶</button><div class="ckx">' + r.h + (r.zh ? '<p class="keepsp">' + esc(r.zh) + '</p>' : '') + '</div></div>'; }).join('') + '</div></div>' +
      '<div class="ckz"><button class="ckb go" id="ckgo"></button><button class="ckb wh" id="ckwh">❓ 為什麼要做？</button></div>' + (a ? '<div class="ckd" id="ckd"><em>' + a.ic + '</em><span>現在就去做：<b class="keepsp">' + esc(a.zh) + '</b></span></div>' : '');
    lab(0); }
  function lab(on) { var b = $('#ckgo'); if (b) { b.innerHTML = on ? '⏹ 停' : '▶ 聽' + (REC.__own ? '我自己的聲音' : '這張卡'); b.className = 'ckb go' + (on ? ' on' : ''); } }

  /* ── 聲音：自己的錄音；沒有錄到 ➜ 示範聲音。唸到哪個字，那個字亮 ── */
  var AU = new Audio(), UN = 0;
  function unlock() { if (UN) return; UN = 1; try { AU.src = 'data:audio/wav;base64,UklGRiwAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQgAAACAgICAgICAgA=='; var p = AU.play(); if (p && p.catch) p.catch(function () { UN = 0; }); } catch (e) { UN = 0; } }
  document.addEventListener('touchend', unlock, true);
  function stop() { GEN++; cancelAnimationFrame(RAF); try { AU.onended = AU.onerror = null; AU.pause(); } catch (e) {} A$('.ckw u.on').forEach(function (e) { e.className = ''; }); A$('.ckq.on').forEach(function (e) { e.classList.remove('on'); }); lab(0); }
  function secOf(a) { try { var n = atob(a.slice(a.indexOf(',') + 1, a.indexOf(',') + 65)), r = function (i) { return (n.charCodeAt(i) | n.charCodeAt(i + 1) << 8 | n.charCodeAt(i + 2) << 16) + n.charCodeAt(i + 3) * 16777216; }; if (n.slice(0, 4) === 'RIFF') return Math.max(1, Math.min(15, r(40) / r(28))); } catch (e) {} return 5; }
  function clip(url, sec, els, cb) { var g = GEN, done = 0, t, end = function () { if (done || g !== GEN) return; done = 1; clearTimeout(t); cancelAnimationFrame(RAF); els.forEach(function (e) { e.className = ''; }); cb(); };
    t = setTimeout(end, window.__CKFAST ? 60 : (sec + 1.6) * 1000); AU.onended = end; AU.onerror = end; AU.src = url;
    var L = els.map(function (e) { return Math.max(2, e.textContent.length); }), s = L.reduce(function (a, b) { return a + b; }, 0) || 1, at = 0, X = L.map(function (n) { at += n; return at / s; }), cur = -1;
    (function f() { if (done || g !== GEN) return; var d = AU.duration > 0 && isFinite(AU.duration) ? AU.duration : sec, q = AU.currentTime / Math.max(.3, d - .1), k = -1, i; if (AU.currentTime > 0) for (i = 0; i < X.length; i++) if (q < X[i]) { k = i; break; } if (k !== cur) { els.forEach(function (e, j) { e.className = j === k ? 'on' : ''; }); cur = k; } RAF = requestAnimationFrame(f); })();
    try { var p = AU.play(); if (p && p.catch) p.catch(function () { setTimeout(end, 500); }); } catch (e) { end(); } }
  function row(i, cb) { var r = C.R[i], box = $('.ckq[data-i="' + i + '"]'), v = REC[r.key], W = A$('.ckw u', box), g = GEN; A$('.ckq.on').forEach(function (e) { e.classList.remove('on'); }); box.classList.add('on');
    if (v && v.a) { clip(v.a, secOf(v.a), r.whole ? [] : W, cb); return; }
    var P = r.au.slice(), LN = A$('.ckl', box); if (!P.length) { cb(); return; } (function nx(j) { if (g !== GEN) return; if (j >= P.length) { cb(); return; } clip(P[j][0], P[j][1], P.length > 1 ? A$('.ckw u', LN[j]) : W, function () { nx(j + 1); }); })(0); }
  function all() { stop(); lab(1); var g = GEN, O = [1, 2, 0].filter(function (i) { return C.R[i]; }); (function nx(j) { if (g !== GEN) return; if (j >= O.length) { stop(); var d = $('#ckd'); if (d) d.className = 'ckd on'; return; } row(O[j], function () { setTimeout(function () { nx(j + 1); }, window.__CKFAST ? 5 : 450); }); })(0); }

  /* ── 拿資料 ── */
  function load(i) { CUR = i; stop(); var id = ids()[i]; C = null; REC = {}; if (!id) { none('先登入，才看得到你的卡', '在任務地圖按〔🔑 登入〕，再打開「心情逆轉勝」卡。'); return; }
    var c = 'rooms/9' + id.slice(0, 3) + '/', L = null; try { L = JSON.parse(ls('r2lx:' + id) || 'null'); } catch (e) {} if (L && L.m) { C = L; draw(); } else none('正在找你的卡…', id);
    if (!(window.LDB && LDB.on && LDB.on())) { if (!C) empty(); return; }
    LDB.get(c + 'r2lx/' + id).then(function (v) { if (ids()[CUR] !== id) return; if (v && v.m && (!C || (v.t || 0) > (C.t || 0))) { C = v; try { ls('r2lx:' + id, JSON.stringify(v)); } catch (e) {} draw(); } if (!C) { empty(); return; }
      LDB.get(c + 'r2a/' + id).then(function (r) { if (ids()[CUR] !== id || !r) return; var n = 0; [7, 8, 9].forEach(function (k) { var o = r[k], w = C.R.filter(function (q) { return q.key === k; })[0]; if (o && o.a && w && (!o.en || !w.en || norm(o.en) === norm(w.en))) { REC[k] = o; n++; } }); REC.__own = n > 0; lab(0); }, function () {}); }, function () { if (!C) empty(); }); }
  function norm(s) { return String(s || '').toLowerCase().replace(/[^a-z]/g, ''); }
  function empty() { none('還沒有「心情逆轉勝」卡', '寫完短文，選「💛 最後一句」，做完就會有一張自己的卡。'); }
  document.addEventListener('click', function (e) { var b = e.target.closest ? e.target.closest('button') : null; unlock(); if (!b) return; if (b.getAttribute('data-wy') === 'say' && b.parentNode && b.parentNode.id === 'cknm') { stop(); PWR.say(b); return; } if (b.id === 'ckwh') { stop(); PWR.show({ again: 1, ph: C && CKH[C.pet] ? 'ph/' + CKH[C.pet][(C.sd || 1) % CKH[C.pet].length] : '' }); return; } if (b.id === 'ckgo') { if (b.classList.contains('on')) stop(); else all(); return; }
    if (b.className === 'ckpl') { var i = +b.getAttribute('data-i'); stop(); lab(1); row(i, stop); return; } if (b.parentNode && b.parentNode.className === 'ckt') load(+b.getAttribute('data-p')); });
  window.CK = { load: load, all: all, stop: stop, get: function () { return { c: C, rec: REC, cur: CUR }; } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { load(0); }); else load(0);
})();
