/* g3mid/_n2ani.js — 🎬 期末〔新版〕每一大題的示範動畫（2026-12-25 第一百五十次；老師 2026-12-20 規則 10）
 * 老師：第 1 次作答前 2～3 分鐘秒懂動畫，強制看完才解鎖；第 2 次以後學生自己選。
 * 做法：用「真的題目畫面」，一隻手指示範怎麼做（① 怎麼做 ➜ ② 小心 ➜ ③ 記住）。示範題不是題庫裡的題目，也跟考卷不一樣。
 * 🔒 這個檔是公開的，只有畫面，沒有任何題目、字幕、句子：全部在加密題庫的 B.AN（製作方法寫在 g3mid/CLAUDE.md）。
 * 介面：N2AN.set(B.AN)、N2AN.has(題型)、N2AN.go(題型, 做完, {s:1 短版})、N2AN.close()
 * 一步 ＝ {p 第幾拍, c 字幕, a 動作清單, w 停多久, f 只有完整版才演, s 只有短版才演}；動作一覽在 act()。
 * 暫停、慢速、再播 ＝ 共用 score/_actl.js（ACTL）；聲音 ＝ 解碼用的同一個播放器（decEl，iPad 已經解鎖）。
 * 量測 node g3mid/_verify_n2ani.js（要 FIN2P）。網頁端用 ES5，iPad 舊系統也看得懂。 */
const JS = function () {
  var AN = null, S = null, P3 = ['① 怎麼做', '② 小心', '③ 記住'];
  var HAND = '<svg viewBox="0 0 64 80" xmlns="http://www.w3.org/2000/svg"><path d="M24 45V13a7.2 7.2 0 0 1 14.4 0v22.5l14 3.4c5.200 1.300 8.200 5.200 7.300 10.300l-3.200 17.600C55.400 73 50.400 77.500 44 77.500H34.600c-5 0-9.300-2.200-12.200-6.200L8.700 54.200c-2.700-3.700-2.200-8 1-10.200s7.100-1.300 9.300 1.700z" fill="#fff" stroke="#10213F" stroke-width="3.600" stroke-linejoin="round"/><path d="M38.400 36v10M46.500 38.500v8" stroke="#B9C4DA" stroke-width="2.600" stroke-linecap="round"/></svg>';
  function T(fn, ms) { return ACTL.T(fn, ms * (window.__N2SPD || 1)); }
  function each(L, f) { for (var i = 0; i < L.length; i++) f(L[i], i); }
  /* 'sel|字' ＝ 這個選擇器裡，字一模一樣而且還按得到的那一個 */
  function find(s) { if (!S || !s) return null; var i = s.indexOf('|'), t = i >= 0 ? s.slice(i + 1) : null, L = S.st.querySelectorAll(i >= 0 ? s.slice(0, i) : s); if (t === null) return L[0] || null;
    for (var k = 0; k < L.length; k++) if (L[k].textContent === t && !L[k].disabled) return L[k]; return null; }
  function bad(m) { (window.__N2ERR = window.__N2ERR || []).push((S ? S.id + ' 第 ' + (S.k + 1) + ' 步 ' : '') + m); }

  /* ── 畫面 ── */
  function fit() { if (!S) return; var b = S.s.getBoundingClientRect(), st = S.st; S.z.style.transform = 'none'; st.style.width = S.w0 + 'px';
    var h = st.scrollHeight, w = Math.max(st.scrollWidth, S.w0), k = Math.min(1, (b.width - 12) / w, (b.height - 12) / Math.max(1, h)); S.z.style.transform = 'translate(-50%,-50%) scale(' + k + ')'; S.kz = k; S.fv = fkey(); if (S.gl) light(S.gl); }
  function fkey() { return S.s.clientWidth + 'x' + S.s.clientHeight + 'x' + S.st.scrollHeight; }
  function box(el) { var r = el.getBoundingClientRect(), b = S.s.getBoundingClientRect(); return { x: r.left - b.left, y: r.top - b.top, w: r.width, h: r.height }; }
  function light(el) { S.gl = el; var g = S.g; if (!el) { g.style.display = 'none'; return; } var r = box(el), p = 8, b = S.s.getBoundingClientRect(), x = Math.max(3, r.x - p), y = Math.max(3, r.y - p), x2 = Math.min(b.width - 3, r.x + r.w + p), y2 = Math.min(b.height - 3, r.y + r.h + p);
    g.style.left = x + 'px'; g.style.top = y + 'px'; g.style.width = (x2 - x) + 'px'; g.style.height = (y2 - y) + 'px'; g.style.display = 'block'; }
  function glow(sel) { if (!sel) { light(null); return; } var e = find(sel); if (!e) { bad('找不到 ' + sel); light(null); return; } light(e); }
  function brk(c) { var o = '', d = 0, b = '', i, ch; c = c || ''; if (!/[，？：。！]./.test(c.replace(/<[^>]+>/g, ''))) return c ? '<span>' + c + '</span>' : ''; for (i = 0; i < c.length; i++) { ch = c.charAt(i); b += ch; if (ch === '<') { var e = c.indexOf('>', i), t = c.slice(i + 1, e); b += c.slice(i + 1, e + 1); i = e; if (t.charAt(0) === '/') d--; else d++; continue; } if (!d && /[，？：。！]/.test(ch) && i < c.length - 1) { o += '<span>' + b + '</span>'; b = ''; } } return o + (b ? '<span>' + b + '</span>' : ''); }
  function cap(c) { S.c.innerHTML = brk(c); S.c.classList.toggle('mt', !c); S.c.classList.remove('pp'); void S.c.offsetWidth; S.c.classList.add('pp'); }
  function beat(p) { each(S.b.children, function (x, i) { x.className = i + 1 === p ? 'on' : i + 1 < p ? 'ok' : ''; }); }
  function noX() { each(S.s.querySelectorAll('.aqX'), function (x) { x.remove(); }); }
  function layer(h, cls) { noX(); S.p.innerHTML = ''; S.d.className = 'aqD on ' + (cls || ''); S.d.innerHTML = h; light(null); handOff(); }
  function draw(key) { var q = AN.Q[key], P = AN.P, X = AN.T; if (!q) { bad('沒有示範題 ' + key); return; } light(null); handOff(); noX(); S.d.className = 'aqD'; S.p.innerHTML = ''; S.st.innerHTML = '';
    if (P && NB.P) NB.P.an = P.an; if (X && NB.T) NB.T.an = X.an; R.q = q; BUSY = true;
    try { REN[q.ty](q, S.st); } catch (e) { bad('畫不出來 ' + key + '：' + e.message); } QID++; stopSay(); BUSY = true; $('#how').textContent = S.how;
    each(S.st.querySelectorAll('.n2zh'), function (x) { x.style.display = 'none'; }); S.st.classList.remove('n2off');
    if (q.ty === 'nx') { var z = S.z, me = S; z.style.visibility = 'hidden'; z.style.transform = 'none'; setTimeout(function () { z.style.visibility = ''; if (S === me) fit(); }, 60); } else fit(); }

  /* ── 手指 ── */
  function hand(x, y, now) { var h = S.h; if (now) h.style.transition = 'none'; h.style.display = 'block'; var w = h.offsetWidth || 84; h.style.left = (x - w * .485) + 'px'; h.style.top = (y - w * .09) + 'px'; if (now) { void h.offsetWidth; h.style.transition = ''; } S.hx = x; S.hy = y; }
  function handOff() { if (S) { S.h.style.display = 'none'; S.hx = null; } }
  function toHand(el, fx, fy) { var r = el.getBoundingClientRect(); if (S.hx == null) hand(innerWidth * .62, innerHeight * .92, 1); hand(r.left + r.width * (fx == null ? (r.width > 150 ? .72 : .5) : fx), r.top + r.height * (fy == null ? (r.height > 110 ? .78 : .62) : fy)); }
  function tap(sel, cb, quick) { var e = find(sel); if (!e) { bad('手指找不到 ' + sel); cb(); return; } toHand(e); S.h.classList.toggle('qk', !!quick);
    T(function () { if (!S) return; S.h.classList.add('dn'); var g = H('div', 'aqR'); g.style.left = S.hx + 'px'; g.style.top = S.hy + 'px'; S.w.appendChild(g); T(function () { g.remove(); }, 500); T(function () { if (!S) return; S.h.classList.remove('dn'); cb(); }, quick ? 90 : 230); }, quick ? 230 : 700); }

  /* ── 聲音：播不出來（被擋、檔壞）也照秒數往下走，不會卡住 ── */
  function sec(v, t) { var k = akey(t), F = window.F2AU || {}, A = window.ENAUD || {}, W = window.ENAUDW || {}, M = v === 'm' || v === 'M1' ? 'm:' : '', X = F[M + k] || F['m:' + k] || F[k] || (v === 'M1' ? (window.ENAUDM || {})[k] : null) || A[M + k] || A[k] || W[k]; return v === 'S' ? .6 : X && +X[1] ? +X[1] : Math.max(.8, String(t).length * .075); }
  function say(v, t, cb, o) { o = o || {}; var my = S.tok, E = decEl(), f = aud(t, v), done = false, d = sec(v, t), on = o.on ? find(o.on) : null, tx = function (x) { return (x.querySelector('b') || x).textContent; }, ws = o.ws ? o.ws.filter(function (x) { return /[A-Za-z0-9]/.test(tx(x)); }) : null, t0 = 0;
    if (!f) bad('沒有聲音檔 ' + v + ' ' + String(t).length + ' 個字'); (window.__N2SND = window.__N2SND || {})[f || ('?' + v + t)] = 1;
    if (on) on.classList.add('on', 'n2on');
    function fin() { if (done) return; done = true; E.onended = E.onerror = null; if (S) S.au = null; if (on) on.classList.remove('on', 'n2on'); if (ws) each(ws, function (x) { x.classList.remove('spk'); }); if (S && my === S.tok) cb(); }
    var len = ws ? ws.map(function (x) { return tx(x).replace(/[^A-Za-z]/g, '').length + 1; }) : null, tot = len ? len.reduce(function (a, b) { return a + b; }, 0) : 0;
    if (ws) (function lp() { if (done || !S || my !== S.tok) return; var r = S.au && E.duration > 0 ? E.currentTime / E.duration : t0 / (d * 1000), ac = 0, k = -1; for (var i = 0; i < len.length; i++) { ac += len[i]; if (r * tot < ac) { k = i; break; } } each(ws, function (x, i) { x.classList.toggle('spk', i === k); }); t0 += 80; T(lp, 80); })();
    if (!f || window.__N2MUTE) { S.au = null; T(fin, d * 1000); return; }
    S.au = E; E.onended = fin; E.onerror = function () { if (S) S.au = null; };
    try { E.src = f; E.playbackRate = ACTL.slow ? .75 : 1; var p = E.play(); if (p && p.catch) p.catch(function () { if (S && my === S.tok) S.au = null; }); } catch (e) { S.au = null; }
    T(fin, d * 1000 + 1300); }
  function hush() { var E = decEl(); E.onended = E.onerror = null; try { E.pause(); } catch (e) { } }

  /* ── 下面那一條：他們說的話、一個一個聲音 ── */
  function line(t) { if (!S.p.querySelector('.aqL')) S.p.innerHTML = '<span class="aqE">🎧</span><div class="aqL"></div>'; var L = S.p.querySelector('.aqL'), d = H('div', 'aql', n2W(t)); L.appendChild(d); while (L.children.length > 2) L.removeChild(L.firstChild); return [].slice.call(d.querySelectorAll('.n2w')); }
  function mark(w) { var K = String(w).toLowerCase().split(' '), L = [].slice.call(S.p.querySelectorAll('.n2w')), n = 0; each(L, function (x) { x.classList.remove('hl'); });
    var B = L.map(function (x) { return x.querySelector('b').textContent.replace(/[.,?!]/g, '').toLowerCase(); }); for (var i = B.length - 1; i >= 0; i--) { var j = 0, z = i; while (j < K.length && z < B.length) { var p = B[z].split(' '), ok = p.every(function (y, q) { return y === K[j + q]; }); if (!ok) break; j += p.length; z++; } if (j === K.length) { for (var q = i; q < z; q++) L[q].classList.add('hl'); n = 1; break; } } if (!n) bad('字幕條裡沒有 ' + w); }
  function dots(rows) { S.p.innerHTML = rows.map(function (r, i) { return '<div class="aqr" data-r="' + i + '">' + (r.l ? '<span class="aqrl">' + r.l + '</span>' : '') + r.d.map(function (d, k) { return '<span class="aqd" data-k="' + k + '" data-s="' + d[1] + '"><b>' + esc(d[0]) + '</b></span>'; }).join('') + '</div>'; }).join(''); }
  function dot(r, k) { return S.p.querySelector('.aqr[data-r="' + r + '"] .aqd[data-k="' + k + '"]'); }

  /* ── 寫字：在真的四線格上慢慢寫 ── */
  function ink(c, cb) { var cv = S.st.querySelector('.pad canvas'); if (!cv || !HW.T[c]) { bad('沒有四線格'); cb(); return; } var Hh = parseFloat(cv.style.height), W = parseFloat(cv.style.width), u = Hh / 3.5, sk = HW.T[c][0], xs = []; each(sk, function (s) { each(s, function (p) { xs.push(p[0]); }); });
    var x0 = Math.min.apply(0, xs), x1 = Math.max.apply(0, xs), ox = (W - (x1 - x0) * u) / 2 - x0 * u, cx = cv.getContext('2d'), P = [], Y = function (g) { return u * (g + .25); };
    each(sk, function (s) { for (var i = 0; i < s.length; i++) { if (!i) { P.push([ox + s[0][0] * u, Y(s[0][1]), 1]); continue; } var a = s[i - 1], b = s[i], n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / .05)); for (var j = 1; j <= n; j++) P.push([ox + (a[0] + (b[0] - a[0]) * j / n) * u, Y(a[1] + (b[1] - a[1]) * j / n), 0]); } });
    S.ink = { u: u, ox: ox, Y: Y, sk: sk, cx: cx }; cx.setLineDash([]); cx.lineCap = 'round'; cx.lineJoin = 'round'; var i = 0, my = S.tok, at = function (p, now) { var r = cv.getBoundingClientRect(); hand(r.left + p[0] * r.width / W, r.top + p[1] * r.height / Hh, now); };
    if (S.hx == null) hand(innerWidth * .62, innerHeight * .92, 1); S.h.classList.remove('qk'); at(P[0]);
    T(function go() { if (!S || my !== S.tok) return; S.h.style.transition = 'none'; if (i >= P.length) { S.h.style.transition = ''; cb(); return; } var p = P[i], pv = P[i - 1]; cx.strokeStyle = '#1A237E'; cx.lineWidth = Math.max(9, u * .1); cx.beginPath(); if (p[2] || !pv) { cx.moveTo(p[0], p[1]); cx.lineTo(p[0] + .1, p[1]); } else { cx.moveTo(pv[0], pv[1]); cx.lineTo(p[0], p[1]); } cx.stroke(); at(p); i++; T(go, p[2] && i > 1 ? 260 : 30); }, 700); }
  function touch() { var K = S.ink, C = []; if (!K) return; handOff();
    each(HW.contacts(K.sk).slice().sort(function (a, b) { return a[1] - b[1] || a[0] - b[0]; }), function (p) { var z = C[C.length - 1]; if (z && Math.abs(z.y - p[1]) < .05 && p[0] - z.x1 < .6) { z.x1 = p[0]; } else C.push({ x0: p[0], x1: p[0], y: p[1] }); });
    each(C, function (z) { var p = [(z.x0 + z.x1) / 2, z.y]; K.cx.beginPath(); K.cx.fillStyle = '#FFB300'; K.cx.strokeStyle = '#7A4A00'; K.cx.lineWidth = 3; K.cx.arc(K.ox + p[0] * K.u, K.Y(p[1]), Math.max(8, K.u * .13), 0, 7); K.cx.fill(); K.cx.stroke(); }); }

  /* ── 拼字：手指一個一個按字母，放進空格 ── */
  function type(w, cb, quick) { var ny = AN.Q[S.q].ty === 'ny', L = w.replace(/ /g, '').split(''), my = S.tok; (function nx() { if (!S || my !== S.tok) return; if (!L.length) { cb(); return; } var c = L.shift(), tk = find((ny ? '.n4v' : '.n2tk') + '|' + c), sl = null; each(S.st.querySelectorAll(ny ? '.n4z.cur button.n4c' : '.n2lt.e'), function (x) { if (!sl && !x.classList.contains('f')) sl = x; });
    if (!tk || !sl) { bad('拼字找不到 ' + c); cb(); return; } tk.setAttribute('data-aq', c); tap((ny ? '.n4v' : '.n2tk') + '|' + c, function () { sl.textContent = c; sl.classList.add('f'); tk.disabled = true; T(nx, quick ? 60 : 260); }, quick); })(); }
  function word2(k) { var q = AN.Q[S.q], w = q.bl[k].slice(1).replace(/ /g, ''); each(S.st.querySelectorAll('.n4z'), function (x) { var me = +x.dataset.nb === k; x.classList.toggle('cur', me); if (!me && +x.dataset.nb < k) x.classList.add('full'); }); S.st.querySelector('.n4g').innerHTML = shuf(w.split('')).map(function (c) { return '<button class="n4v">' + c + '</button>'; }).join(''); }

  /* ── 整頁的卡片：比一比、記住 ── */
  function cards(L) { return L.map(function (c, i) { return '<div class="aqQ' + (c.sm ? ' sm' : '') + '" data-i="' + i + '"' + (c.bg ? ' style="--bg:' + c.bg + '"' : '') + '>' + (c.k ? '<span class="aqQp">' + gcPic(c.k) + '</span>' : c.e ? '<span class="aqQe">' + c.e + '</span>' : '') + (c.w ? '<span class="aqQw">' + n2W(c.w) + '</span>' : '<b class="aqQb">' + c.b + '</b>') + (c.z ? '<i class="aqQz keepsp">' + c.z + '</i>' : '') + (c.t ? '<span class="aqQt">' + c.t + '</span>' : '') + '</div>'; }).join(''); }

  function wide() { var d = S.d, k = 1, n = 0; d.style.fontSize = ''; each(d.children, function (x) { x.style.zoom = ''; }); while (n++ < 14 && (d.scrollWidth > d.clientWidth + 2 || d.scrollHeight > d.clientHeight + 2)) { k *= .94; each(d.children, function (x) { x.style.zoom = k.toFixed(3); }); } }

  function act(a, nx) { var t = a[0], e, i;
    if (t === 'q') { S.q = a[1]; draw(a[1]); T(nx, 300); return; }
    if (t === 'w') { T(nx, a[1]); return; }
    if (t === 'g') { if (a[1]) handOff(); glow(a[1]); T(nx, a[1] ? 380 : 40); return; }
    if (t === 'gw') { handOff(); e = null; each(S.st.querySelectorAll((a[2] || '') + ' .n2w'), function (x) { if (!e && x.querySelector('b').textContent.replace(/[.,?!]/g, '').toLowerCase() === a[1]) e = x; }); if (!e) bad('短文裡沒有 ' + a[1]); else e.classList.add('aqh'); light(e); T(nx, 500); return; }
    if (t === 'each') { handOff(); var L = S.st.querySelectorAll(a[1]); if (!L.length) bad('找不到 ' + a[1]); i = 0; (function go() { if (!S) return; if (i >= L.length) { light(null); nx(); return; } var x = L[i++]; light(x); if (a[3]) say('', x.querySelector('.n2cd').textContent, function () { T(go, 160); }); else T(go, a[2] || 420); })(); return; }
    if (t === 'say') { var o = a[3] || {}, w = o.st ? line(a[2]) : null; if (o.in) { w = []; each(S.st.querySelectorAll(o.in + ' .n2w'), function (x) { w.push(x); }); } say(a[1], a[2], nx, { on: o.on, ws: w }); return; }
    if (t === 'tap') { light(null); tap(a[1], nx); return; }
    if (t === 'cls') { e = find(a[1]); if (!e) bad('找不到 ' + a[1]); else each(a[2].split(' '), function (c) { if (c.charAt(0) === '-') e.classList.remove(c.slice(1)); else e.classList.add(c); if (c === 'aqx') { light(null); var r = box(e), x = H('span', 'aqX', '✖'); x.style.left = (r.x + r.w / 2) + 'px'; x.style.top = (r.y + r.h / 2) + 'px'; S.s.appendChild(x); } }); nx(); return; }
    if (t === 'blank') { e = S.st.querySelector('.n2bk'); if (!e) bad('沒有空格'); else { var fl = H('span', 'aqfl', n2W(a[1])); e = e.parentNode.classList.contains('n2b') ? e.parentNode : e; e.parentNode.replaceChild(fl, e); } fit(); T(nx, 350); return; }   /* 填進去的字，正下方一樣有中文 */
    if (t === 'nd') { e = find('.gcp[data-nx="' + a[1] + '"]'); if (!e) bad('沒有圖 ' + a[1]); else { e.querySelector('.n2m').textContent = a[2]; e.classList.add('n2has'); each(S.st.querySelectorAll('.n2s'), function (x, k) { x.classList.toggle('n2cur', k === a[2]); if (k < a[2]) x.classList.add('n2done'); }); } T(nx, 420); return; }
    if (t === 'ndx') { e = find('.gcp[data-nx="' + a[1] + '"]'); if (e) { e.querySelector('.n2m').textContent = ''; e.classList.remove('n2has'); } T(nx, 420); return; }
    if (t === 'en') { e = S.st.querySelector('.n2ok'); if (e) e.disabled = false; nx(); return; }
    if (t === 'type') { type(a[1], nx, a[2]); return; }
    if (t === 'unput') { var F = S.st.querySelectorAll('.n2lt.e.f'), z = F[F.length - 1]; if (z) { var c0 = z.textContent; z.textContent = ''; z.classList.remove('f'); each(S.st.querySelectorAll('.n2tk'), function (x) { if (x.disabled && x.textContent === c0) x.disabled = false; }); } T(nx, 500); return; }
    if (t === 'word') { word2(a[1]); T(nx, 250); return; }
    if (t === 'ink') { ink(a[1], nx); return; }
    if (t === 'touch') { touch(); T(nx, 700); return; }
    if (t === 'slide') { e = find(a[1]); if (!e) { bad('找不到 ' + a[1]); nx(); return; } toHand(e, .06, .75); T(function () { if (!S) return; S.h.classList.add('sl'); toHand(e, a[2] || .9, .75); T(function () { if (S) S.h.classList.remove('sl'); nx(); }, 1300); }, 700); return; }
    if (t === 'dots') { dots(a[1]); T(nx, 300); return; }
    if (t === 'dotf') { each(S.p.querySelectorAll('.aqd'), function (x) { var me = +x.dataset.k === a[2] && (a[1] < 0 || +x.parentNode.dataset.r === a[1]); x.classList.toggle('dm', !me); x.classList.toggle('fc', me); }); T(nx, 250); return; }
    if (t === 'dot') { e = dot(a[1], a[2]); if (!e) { bad('沒有這個聲音圓點'); nx(); return; } if (a[3]) e.classList.add('sh'); e.classList.add('on'); say('S', e.dataset.s, function () { e.classList.remove('on'); T(nx, 130); }); return; }
    if (t === 'line0') { S.p.innerHTML = ''; nx(); return; }
    if (t === 'hl') { mark(a[1]); T(nx, 350); return; }
    if (t === 'cmp') { layer(a[1].map(function (c, k) { return (k ? '<span class="aqs' + (a[3] ? ' tx' : '') + '">' + (a[3] || '🆚') + '</span>' : '') + '<div class="aqk" data-i="' + k + '"><b>' + esc(c[0]) + '</b><span>🔊</span></div>'; }).join(''), 'cp'); var n = 0, N = a[1].length * (a[2] || 2); (function go() { if (!S) return; if (n >= N) { nx(); return; } var c = a[1][n % a[1].length], b = S.d.querySelector('.aqk[data-i="' + (n % a[1].length) + '"]'); n++; b.classList.add('on'); say('S', c[1], function () { b.classList.remove('on'); T(go, 260); }); })(); return; }
    if (t === 'cards') { layer(cards(a[1]), 'cd n' + a[1].length); each(a[1], function (c, k) { if (c.hl) each(S.d.querySelectorAll('.aqQ[data-i="' + k + '"] .n2w'), function (x) { if (c.hl.indexOf(x.querySelector('b').textContent.replace(/[.,?!]/g, '').toLowerCase()) >= 0) x.classList.add('aqh'); }); }); wide(); i = 0; (function go() { if (!S) return; each(S.d.querySelectorAll('.aqQ'), function (x) { x.classList.remove('on'); }); if (i >= a[1].length) { nx(); return; } var c = a[1][i], b = S.d.querySelector('.aqQ[data-i="' + i + '"]'); i++; b.classList.add('on', 'in'); if (c.s) say(c.v || '', c.s, function () { T(go, c.ms || 420); }); else T(go, c.ms || 900); })(); return; }
    if (t === 'rule') { layer('<div class="aqU"><span>📌 記住</span><b>' + a[1] + '</b></div>', 'ru'); wide(); T(nx, 400); return; }
    bad('不認得的動作 ' + t); nx(); }

  /* ── 一步一步演：字幕要讀得完，動作也做完，才換下一步 ── */
  function rd(c) { return c ? Math.max(1700, 250 * c.replace(/<[^>]+>/g, '').replace(/\s/g, '').length + 600) : 0; }   /* 三年級默讀大約一分鐘 200～250 個字 */
  function step(k) { if (!S) return; S.k = k; if (k >= S.L.length) { fin(); return; } var s = S.L[k], my = ++S.tok, A = s.a || [], i = 0, two = 0; if (s.p) beat(s.p); if (s.c != null || s.p === 3) cap(s.c);
    function both() { if (++two === 2 && S && my === S.tok) T(function () { if (S && my === S.tok) step(k + 1); }, s.w == null ? 220 : s.w); }
    T(both, rd(s.c)); T(function nx() { if (!S || my !== S.tok) return; if (i >= A.length) { both(); return; } var a = A[i++]; act(a, nx); }, s.c && A.length && /^(say|dot|cmp|tap)$/.test(A[0][0]) ? 500 : 0); }
  function fin() { S.done = 1; handOff(); beat(4); var b = S.go; b.disabled = false; b.textContent = S.end; b.classList.add('rd'); if (S.key) ls(S.key, '1'); (window.__N2DONE = window.__N2DONE || []).push([S.id, S.full ? 1 : 0, Math.round((performance.now() - S.t0) / 100) / 10]); T(function () { if (S && S.done) b.classList.add('ak'); }, 15000); }
  function play() { S.tok++; hush(); light(null); handOff(); S.au = null; S.p.innerHTML = ''; S.t0 = performance.now(); step(0); }

  function open(id, D, full, done, o) { close(); var G0 = typeof G !== 'undefined' ? G : null, w = H('div', 'aqW');
    w.innerHTML = '<div class="aqT"><span class="aqI">' + D.ic + '</span><b class="aqN">' + esc(D.t) + '</b><span class="aqM">👀 看示範，先不用按</span><span class="aqB">' + P3.map(function (x) { return '<i>' + x + '</i>'; }).join('') + '</span></div><div class="aqC mt"></div><div class="aqS"><div class="aqZ"><div class="stage aqst"></div></div><div class="aqG"></div><div class="aqD"></div></div><div class="aqP h' + (D.P || 0) + '"></div><div class="aqF"><button class="aqGo" disabled>🔒 看完再開始</button></div><div class="aqH">' + HAND + '</div>';
    document.body.appendChild(w); var st0 = $('#stage'), q = function (c) { return w.querySelector(c); };
    S = { id: id, w: w, c: q('.aqC'), s: q('.aqS'), z: q('.aqZ'), st: q('.aqst'), g: q('.aqG'), d: q('.aqD'), p: q('.aqP'), b: q('.aqB'), h: q('.aqH'), go: q('.aqGo'), tok: 0, k: 0, hx: null, full: full, L: D.L.filter(function (s) { return full ? !s.s : !s.f; }), end: o.end || '▶ 開始作答', key: o.key,
      w0: Math.max(300, (st0 && st0.clientWidth) || Math.min(innerWidth - 24, 1640)), how: $('#how') ? $('#how').textContent : '', sv: { q: R.q, pre: R.pre, cp: R.curPad, cw: R.curWant, W: WOK, B: BUSY, G: G0 } };
    if (o.G) G = o.G; ACTL.on(q('.aqF'), function () { if (S) { S.done = 0; play(); } }); q('.aqF').appendChild(S.go);
    S.go.onclick = function () { if (S && !S.go.disabled) { close(); done(); } };
    S.iv = setInterval(function () { if (!S) return; if (S.fv && S.z.style.visibility !== 'hidden' && fkey() !== S.fv) fit(); if (!S.au) return; var E = S.au; try { E.playbackRate = ACTL.slow ? .75 : 1; if (ACTL.pz) { if (!E.paused) E.pause(); } else if (E.paused && !E.ended && E.currentTime > 0) E.play(); } catch (e) { } }, 120);
    play(); }
  function close() { if (!S) return; var s = S, v = s.sv; S = null; clearInterval(s.iv); ACTL.off(); hush(); s.w.remove(); QID++; if (R) { R.q = v.q; R.pre = v.pre; R.curPad = v.cp; R.curWant = v.cw; } WOK = v.W; BUSY = v.B; G = v.G; if (NB) { if (NB.P) delete NB.P.an; if (NB.T) delete NB.T.an; } if ($('#how')) $('#how').textContent = s.how; }
  addEventListener('resize', function () { if (S && !S.ask) fit(); });

  /* 第 2 次以後：學生自己選（一回合只問一次）；10 秒沒有選 ＝ 直接開始 */
  function ask(cb) { close(); var w = H('div', 'aqW as'), n = 10, d = 0, iv; w.innerHTML = '<div class="aqAt">要不要再看一次示範？</div><div class="aqAb"><button class="aqA1">▶ 直接開始 <small></small></button><button class="aqA2">🎬 再看一次</button></div>'; document.body.appendChild(w);
    var end = function (v) { if (d) return; d = 1; clearInterval(iv); w.remove(); AK = null; cb(v); }, sm = w.querySelector('small'), tk = function () { sm.textContent = n; if (n-- <= 0) end(0); }; w.querySelector('.aqA1').onclick = function () { end(0); }; w.querySelector('.aqA2').onclick = function () { end(1); }; tk(); iv = setInterval(tk, 1000 * (window.__N2SPD || 1)); AK = function () { d = 1; clearInterval(iv); w.remove(); AK = null; }; }
  var AK = null;

  window.N2AN = {
    set: function (a) { AN = a || null; if (AN) { var k; if (AN.ART) for (k in AN.ART) SCSVG[k] = AN.ART[k]; if (AN.GL) for (k in AN.GL) if (GL[k] == null) GL[k] = AN.GL[k]; } },
    has: function (id) { return !!(AN && AN.S && AN.S[id]); }, S: function () { return S; }, D: function () { return AN; },
    /* 看過完整版 ➜ 下次短版；主題 ④（整張考卷）一律短版；第 2 次以後 ＝ 學生自己選（一回合問一次）*/
    go: function (id, done, o) { o = o || {}; var D = AN.S[id], me = (typeof SCID !== 'undefined' && SCID) || '0', DU = typeof DUO !== 'undefined' && DUO, key = 'f2an_' + (NB.gr === 4 ? 4 : 3) + id + '_' + me, full = R && !ls(key) && NTH !== 'd';
      if (o.pv) { if (!R) R = { rn: 1, qs: [], res: [], Q: [], wrong: [] }; open(id, D, !o.s, done, o); return; }   /* 老師預覽 */
      if (window.__NORVA) { done(); return; }
      if (R.nx === 'q') { done(); return; }   /* ⚡ 快速模式（只有幾分鐘）＝ 不演 */
      if (DU) { DU.n2 = DU.n2 || {}; if (DU.n2[id]) { done(); return; } DU.n2[id] = 1; }
      if (R.rn > 1 || R.nx) { if (R.an == null) { ask(function (v) { R.an = v; if (v) open(id, D, false, done, { key: key }); else done(); }); return; } if (!R.an) { done(); return; } full = false; }
      open(id, D, full, done, { key: key }); },
    close: function () { if (AK) AK(); close(); } };
  var _dc = decClose; decClose = function () { N2AN.close(); _dc(); };
};
const CSS = `
.aqW{position:fixed;left:0;top:0;right:0;bottom:0;z-index:9000;background:radial-gradient(circle at 50% 26%,#223B86,#0A1230 72%);color:#fff;display:flex;flex-direction:column;gap:clamp(5px,1vh,11px);padding:clamp(6px,1.2vh,14px) clamp(8px,1.4vw,22px);box-sizing:border-box}
.aqT{display:flex;align-items:center;gap:12px;flex:none}.aqI{font-size:clamp(30px,4.6vh,48px);line-height:1}.aqN{font-size:clamp(23px,3.4vh,36px);font-weight:700;color:#FFE79A}
.aqB{margin-left:auto;display:flex;gap:8px}.aqB i{font-style:normal;font-size:clamp(20px,2.7vh,28px);font-weight:700;border-radius:999px;padding:4px 16px;background:#17244F;color:#8FA3D6;border:3px solid transparent;white-space:nowrap}.aqB i.on{background:#FFD54A;color:#3A2600}.aqB i.ok{color:#7CF29C;border-color:#2BD46A}
.aqC{flex:none;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;text-align:center;min-height:clamp(66px,10.4vh,118px);font-size:clamp(33px,5.7vh,62px);font-weight:700;line-height:1.24;background:#0B1740;border:4px solid #FFD54A;border-radius:22px;padding:4px 20px;box-sizing:border-box}.aqC>span{display:inline-block}.aqC b{color:#FFE13A;margin:0 .08em}.aqC.mt{border-color:transparent;background:none}.aqC.pp{animation:aqpp .28s ease-out}@keyframes aqpp{from{transform:scale(.96);opacity:.35}}
.aqS{position:relative;flex:1;min-height:0;overflow:hidden;border-radius:24px;background:rgba(5,11,34,.5)}.aqZ{position:absolute;left:50%;top:50%;pointer-events:none}.aqZ .stage{min-height:0;justify-content:flex-start}
.aqM{font-size:clamp(20px,2.5vh,26px);font-weight:700;color:#CFE0FF;white-space:nowrap}
.aqG{position:absolute;z-index:3;box-sizing:border-box;border:6px solid #FFD54A;border-radius:22px;box-shadow:0 0 0 3000px rgba(4,9,30,.62),0 0 26px #FFD54A;pointer-events:none;display:none}
.aqx{opacity:.3}.aqX{position:absolute;z-index:4;transform:translate(-50%,-50%);font:900 clamp(80px,16vh,170px)/1 sans-serif;color:#FF4D4D;text-shadow:0 0 10px #000,0 0 4px #000;pointer-events:none}.aqh{background:#FFE13A;border-radius:.2em}.aqW .gsk.ok,.aqW .nab.ok{transform:scale(1.06)}
.aqP{flex:none;display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:4px clamp(20px,5vw,80px)}.aqP.h1{min-height:clamp(84px,13vh,142px)}.aqP.h2{min-height:clamp(118px,18.6vh,196px)}
.aqE{font-size:clamp(40px,6vh,64px);line-height:1;margin-right:calc(-1 * clamp(10px,3vw,50px))}.aqL{display:flex;flex-direction:column;gap:4px;align-items:flex-start}.aql{background:#fff;color:#1B2A6B;border-radius:18px;padding:3px 16px 2px;font-size:clamp(27px,3.9vh,44px)}
.aqL .n2w{border-radius:.24em;padding:0 .04em}.aqW .n2w.spk{background:#BFE3FF}.aqfl .n2w>b{color:#1D4ED8;border-bottom:.1em solid #E11D48}.aqL .n2w.hl{background:#FFE13A}.aqL .n2w.hl i{color:#3A2600}
.aqr{display:flex;align-items:center;gap:clamp(10px,1.4vw,20px)}.aqrl{font-size:clamp(34px,5vh,54px);font-weight:700}.aqd{width:clamp(66px,10vh,108px);height:clamp(66px,10vh,108px);border-radius:50%;border:5px solid #7FD4FF;background:#17306E;box-sizing:border-box;display:flex;align-items:center;justify-content:center;transition:transform .15s}.aqd b{font:700 clamp(38px,6vh,66px)/1 Andika,sans-serif;color:#fff;opacity:0;padding-bottom:.08em}.aqd.sh b{opacity:1}.aqd.on{background:#FFD54A;border-color:#fff;transform:scale(1.14);box-shadow:0 0 26px #FFD54A}.aqd.on b{color:#3A2600}.aqd.dm{opacity:.32}.aqd.fc{border-color:#FFD54A}
.aqD{position:absolute;left:0;top:0;right:0;bottom:0;z-index:5;display:none;align-items:center;justify-content:center;flex-wrap:wrap;gap:clamp(12px,2.6vw,46px);background:linear-gradient(#183075,#0B1638);padding:clamp(6px,1.4vh,16px);box-sizing:border-box}.aqD.on{display:flex}
.aqk{width:clamp(170px,24vw,360px);height:clamp(190px,36vh,390px);border-radius:32px;background:#fff;color:#1B2A6B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;border:8px solid #fff;box-sizing:border-box;transition:transform .15s}.aqk b{font:700 clamp(110px,22vh,240px)/1 Andika,sans-serif}.aqk span{font-size:clamp(36px,5vh,56px);opacity:.25}.aqk.on{background:#FFD54A;transform:scale(1.07);box-shadow:0 0 40px #FFD54A}.aqk.on span{opacity:1}.aqs{font-size:clamp(50px,8vh,90px);font-weight:700}.aqs.tx{font-size:clamp(34px,5.4vh,60px);line-height:1.2;text-align:center;color:#FFE13A}
.aqQ{--bg:#fff;flex:0 1 auto;min-width:clamp(150px,18vw,300px);border-radius:28px;background:var(--bg);color:#1B2A6B;border:7px solid #fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:clamp(3px,.8vh,10px);padding:clamp(8px,1.6vh,18px) clamp(12px,1.8vw,30px);box-sizing:border-box;opacity:.28;transition:transform .16s,opacity .16s}.aqQ.in{opacity:1}.aqQ.on{border-color:#FFD54A;transform:scale(1.05);box-shadow:0 0 36px #FFD54A}
.aqQe{font-size:clamp(60px,11vh,120px);line-height:1.1}.aqQp{display:block;width:clamp(150px,19vw,300px)}.aqQp svg{width:100%;height:auto;display:block}.aqQb{font:700 clamp(40px,7.4vh,86px)/1.15 Andika,sans-serif;text-align:center}.aqQb u{text-decoration:none;background:#FFE13A;border-radius:.16em;padding:0 .05em}.aqQw{font-size:clamp(34px,5.6vh,62px);white-space:nowrap}.aqQz{font-style:normal;font-size:clamp(26px,4vh,44px);font-weight:700;color:#5B4A00}.aqQt{font:700 clamp(28px,4.4vh,50px)/1.2 Andika,sans-serif;color:#0E7A3C}
.aqU{background:#FFE13A;color:#2A1A00;border-radius:34px;border:8px solid #fff;padding:clamp(14px,3.4vh,40px) clamp(20px,4vw,70px);display:flex;flex-direction:column;align-items:center;gap:8px;animation:aqpp .3s ease-out;max-width:94%;box-sizing:border-box}.aqU span{font-size:clamp(28px,4vh,44px);font-weight:700}.aqU>b{font-size:clamp(44px,8.4vh,96px);line-height:1.25;text-align:center}.aqU>b b{color:#C2183B}
.aqF{flex:none;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:10px clamp(10px,2vw,28px)}.aqF .actl{margin-top:0}.aqGo{min-height:64px;min-width:clamp(210px,24vw,340px);border-radius:20px;border:4px solid #4A5E92;background:#22305E;color:#9FB0DA;font:inherit;font-size:clamp(25px,3.4vh,36px);font-weight:700;padding:4px 24px;cursor:pointer}.aqGo.rd{background:linear-gradient(#22C55E,#15803D);border-color:#D7FFE6;color:#fff;box-shadow:0 0 26px #22C55E}.aqGo.ak{animation:aqak 1.4s ease-in-out infinite}@keyframes aqak{50%{transform:scale(1.07)}}
.aqH{position:fixed;left:0;top:0;width:clamp(74px,11vh,116px);z-index:9005;pointer-events:none;display:none;transition:left .55s cubic-bezier(.3,.7,.3,1),top .55s cubic-bezier(.3,.7,.3,1),transform .12s;transform-origin:48% 8%;filter:drop-shadow(0 5px 8px rgba(0,0,0,.5))}.aqH svg{width:100%;height:auto;display:block}.aqH.qk{transition:left .2s linear,top .2s linear,transform .08s}.aqH.sl{transition:left 1.2s linear,top 1.2s linear}.aqH.dn{transform:scale(.82)}
.aqR{position:fixed;width:0;height:0;z-index:9004;pointer-events:none}.aqR:after{content:'';position:absolute;left:-46px;top:-46px;width:92px;height:92px;box-sizing:border-box;border-radius:50%;border:8px solid #FFD54A;animation:aqrp .5s ease-out both}@keyframes aqrp{from{transform:scale(.2);opacity:1}to{transform:scale(1.25);opacity:0}}
.aqW.as{align-items:center;justify-content:center;gap:4vh}.aqAt{font-size:clamp(38px,6.4vh,68px);font-weight:700}.aqAb{display:flex;flex-wrap:wrap;justify-content:center;gap:clamp(16px,3vw,44px)}.aqAb button{min-height:clamp(110px,18vh,190px);min-width:clamp(280px,34vw,480px);border-radius:32px;border:6px solid #fff;font:inherit;font-weight:700;font-size:clamp(34px,5.4vh,58px);color:#fff;cursor:pointer;padding:0 28px}.aqA1{background:linear-gradient(#22C55E,#15803D)}.aqA1 small{font-size:.6em;opacity:.85}.aqA2{background:linear-gradient(#2F7BFF,#1452C4)}
@media (max-aspect-ratio:1/1){.aqT{flex-wrap:wrap}.aqN{font-size:clamp(23px,2.6vh,32px)}.aqC{min-height:clamp(96px,11.6vh,150px);font-size:clamp(34px,4.3vh,54px)}.aqB i{padding:4px 12px;font-size:clamp(20px,2vh,25px)}.aqk{height:clamp(190px,26vh,340px)}.aqk b{font-size:clamp(110px,15vh,200px)}.aqU>b{font-size:clamp(44px,5.4vh,72px)}.aqQb{font-size:clamp(40px,4.8vh,66px)}.aqQw{font-size:clamp(34px,3.8vh,50px)}.aqD.cd{flex-direction:column}.aqD.cd.n4{flex-direction:row}.aqD.cd.n3{flex-wrap:nowrap;gap:12px}.aqQ{min-width:clamp(220px,40vw,360px)}}
`;
module.exports = { css: CSS, js: '(' + JS.toString() + ')();' };
