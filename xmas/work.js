/* xmas/work.js — 用心完成的作品（老師 2026-12-24）：
 *   每人最多 3 張；6 個 ✔ 都有才算完成（門檻在 data.js 的 XD.WK、XD.CK）；第一次做卡片以前先看規則動畫；
 *   🤖 AI 聽發音（rec.js ＝ Review 2 同一套：發音 90%＋語調 10%，在平板上算）；非上課時間完成 ＝ ⭐✖5 🪙✖5（到 12/31 23:59，要在「在家複習」登入過）；
 *   新卡片寄到 ＝ 馬上跳出來；📊 我的成績（畫面在 rep.js，老師看板用同一份）。
 * 👥 兩人一台平板（老師 2026-12-24）：兩個人各錄一次，分數平均 ＝ 兩個人的分數；一張卡片，兩個人都各記 1 張（成績各存一份，多 g 夥伴號碼、gs [自己, 夥伴] 的分數）。
 * 存：rooms/9班/xmw/號/卡片id（成績）、xmwt/號/卡片id（小圖）。沒有姓名。 */
(function (root) {
  var X = root.XD, V = root.XV, K = X.WK, A = null, WS = {}, polls = [], last = Date.now(), MB = {}, URLS = {}, PAID = {};
  function $(s, e) { return (e || document).querySelector(s); } function $$(s, e) { return [].slice.call((e || document).querySelectorAll(s)); }
  function me() { var m = A && A.me(); return m && m.c !== '000' ? m : null; } function mm() { return me() ? A.mem() : []; } function ky(q) { return q.c + q.n; } function kk() { return me() ? mm().map(ky).join('-') : 'x'; } function ww(q) { var k = ky(q); return WS[k] = WS[k] || {}; } function two() { return mm().length > 1; } function nn(q) { return +q.n + ' 號'; } function uu() { return two() ? '你們' : '你'; }

  /* ── 什麼時候算「非上課時間」：跟成績系統 offF 一樣（週一二四 08:00～16:00、週三五 08:00～12:40 是上課；400 課後班 週二到 17:30），再加放假日 ── */
  function out(t, c) { var d = new Date(t + 288e5), w = d.getUTCDay(), m = d.getUTCHours() * 60 + d.getUTCMinutes(); if (K.HOL.indexOf(d.toISOString().slice(0, 10)) >= 0 || w === 0 || w === 6 || m < 480) return true; return m >= (w === 2 && String(c) === '400' ? 1050 : w === 3 || w === 5 ? 760 : 960); }
  function gift() { return Date.now() <= K.END; }

  /* ── 6 個 ✔ ── */
  /* 錄音：一個人 ＝ 70 分以上，或認真錄 3 次。兩個人 ＝ 平均 70 分以上，或每個人都 70 分以上／都認真錄 3 次 */
  function recOk(D, a) { if (!a) return 0; if (a.m || a.sc >= K.REC) return 1; if (a.two) return a.two.every(function (r, i) { return r && (r.m || r.sc >= K.REC || (r.sc != null && ((D.trs || [])[i] || 0) >= K.TRY)); }) ? 1 : 0; return a.sc != null && (D.tr || 0) >= K.TRY ? 1 : 0; }
  function ck(D, a) { return !D ? [0, 0, 0, 0, 0, 0] : [(D.ty || []).length ? 1 : 0, (D.d || []).length >= K.DEC ? 1 : 0, root.XO.inkN(D.dr || []) >= K.INK ? 1 : 0, D.cp ? 1 : 0, recOk(D, a), (D.sec || 0) >= K.SEC ? 1 : 0]; }
  function sum(L) { return L.reduce(function (p, q) { return p + q; }, 0); }
  function ok(D, a) { return !me() || sum(ck(D, a)) === 6; }
  function badge(D, a) { var b = $('.hrt'); if (!b) return; b.hidden = !me(); var n = sum(ck(D, a)); b.innerHTML = n === 6 ? '✅ 用心 6／6' : '💛 用心 ' + n + '／6'; b.classList.toggle('on', n === 6); }
  function rows(D, a, all) { var L = ck(D, a); return '<div class="cks">' + X.CK.map(function (c, i) { return L[i] ? all ? '<div class="ckr ok"><span>' + c[1] + '</span><b>' + c[2] + '</b><em>✔</em></div>' : '' : '<button class="ckr" data-go="' + c[4] + '" data-t="' + ({ d: 'd', dr: 'pen', cp: 'cp', sec: 'h' }[c[0]] || '') + '"><span>' + c[1] + '</span><b>' + c[2] + '<small>' + (c[0] === 'sec' ? '再做 ' + left(D) : c[3]) + '</small></b><em>去做 ➡</em></button>'; }).join('') + '</div>'; }
  function left(D) { var s = Math.max(0, K.SEC - (D.sec || 0)); return s >= 60 ? Math.floor(s / 60) + ' 分 ' + s % 60 + ' 秒' : s + ' 秒'; }
  function modal(h, cls) { var m = document.createElement('div'); m.className = 'ov ' + (cls || ''); m.innerHTML = '<div class="box"><button class="x" aria-label="關閉">✕</button>' + h + '</div>'; document.body.appendChild(m); m.addEventListener('click', function (e) { if (e.target === m || e.target.closest('.x')) m.remove(); }); return m; }
  function list(D, a, go) { var n = sum(ck(D, a)), m = modal('<h2>💛 用心 ' + n + '／6</h2><p class="hint">6 個都有 ✔，就是一張完成的作品！</p>' + rows(D, a, 1) + '<button class="btn lite rlb">📜 看規則動畫</button>'); $$('[data-go]', m).forEach(function (b) { b.onclick = function () { m.remove(); go(+b.dataset.go, b.dataset.t); }; }); $('.rlb', m).onclick = function () { m.remove(); rule(null); }; }
  /* 用心的時間：有在動手（40 秒內碰過平板，或正在錄音、聽聲音）才算 */
  ['pointerdown', 'pointermove', 'keydown'].forEach(function (e) { document.addEventListener(e, function () { last = Date.now(); }, { passive: true, capture: true }); });
  setInterval(function () { if (!A || document.hidden || !me()) return; var i = A.at(), D = A.draft(); if (!D || i < 0 || i > 5 || Date.now() - last > 4e4) return; D.sec = (D.sec || 0) + 1; if (D.sec % 5 === 0 || D.sec === K.SEC) { A.save(); badge(D, A.au()); } }, 1000);

  /* ── 已經做過哪幾張 ── */
  function good(q) { var W = ww(q); return Object.keys(W).filter(function (i) { return W[i] && W[i].ok; }); }
  function full() { return !!me() && mm().every(function (q) { return good(q).length >= K.MAX; }); }
  function used(s, id) { return mm().some(function (q) { var W = ww(q); return good(q).some(function (i) { return i !== id && +W[i].s === +s; }); }); }
  function free(s) { if (!used(s)) return s; for (var i = 0; i < X.S.length; i++) if (!used(X.S[i].id)) return X.S[i].id; return s; }
  /* 從「在家複習」進來：回去的按鈕；還沒登入 ＝ 先提醒（登入過才有 ✖5）*/
  var HM = (/[?&]home=([34])/.exec(location.search) || [])[1] || '';
  function nop() { return mm().filter(function (q) { return !pass(ky(q)); }); }
  function homeBar() { if (!HM) return ''; var u = '../g' + HM + '-review/index.html', m = me(), no = nop(); return (gift() ? m && !no.length ? '<p class="gf hb1">🏠 用心完成 1 張：⭐ ✖5　🪙 ✖5！</p>' : '<p class="gf hb1">🔑 ' + (two() ? no.map(nn).join('、') + ' ' : '') + '先登入，再做卡片，才有 ⭐ ✖5　🪙 ✖5！<a class="btn go" href="' + u + '#xmlogin">去登入</a></p>' : '') + '<a class="btn hb0" href="' + u + '">🏠 回在家複習</a>'; }
  function user() {
    polls.forEach(function (f) { f(); }); polls = []; WS = {}; MB = {}; var M = mm(), k0 = kk(); if (!M.length) return; M.forEach(function (q) { WS[ky(q)] = A.get('w_' + ky(q)) || {}; pay(q); }); if (!root.LDB || !LDB.on()) return;
    M.forEach(function (q) {
      var k = ky(q), P0 = A.rm() + '/xmw/' + q.n; (function pull() { LDB.get(P0).then(function (v) { if (kk() !== k0 || !v) return; var W = ww(q); Object.keys(v).forEach(function (i) { if (cq()[P0 + '/' + i]) return; var r = W[i] && W[i].rq; W[i] = v[i]; if (r) W[i].rq = 1; if (PAID[k + i]) delete W[i].rq; }); A.put('w_' + k, W); pay(q); }, function () { setTimeout(function () { if (kk() === k0) pull(); }, 4000); }); })();   /* 抓不到就一直再抓：已經做幾張、用過哪一句才不會算錯 */
      var seen0 = A.get('mb_' + k) || {}; polls.push(LDB.poll(A.rm() + '/xmb/' + q.n, 6000, function (v) { if (kk() !== k0) return; MB[k] = v || {}; var N = Object.keys(MB[k]).filter(function (i) { return !seen0[i]; }); inb(); if (!N.length) return; N.forEach(function (i) { seen0[i] = 1; }); A.put('mb_' + k, seen0); mail(N, MB[k], k0, q); }));
    });
  }
  /* 還沒登入「在家複習」就完成的卡片：登入以後補送（記號 rq 也存在雲端，換一台平板也補得到；編號一樣，成績系統不會算兩次）*/
  function pay(q) { var W = ww(q); if (!pass(ky(q))) return; Object.keys(W).forEach(function (i) { if (W[i] && W[i].rq) reward(i, W[i], q); }); }
  function inb() { var b = $('.h4 [data-g=inbox]'), s = A.get('seen') || {}, U = {}, n; Object.keys(MB).forEach(function (k) { Object.keys(MB[k]).forEach(function (i) { if (!s[i]) U[i] = 1; }); }); n = Object.keys(U).length; if (!b) return; var e = $('.nb', b); if (!e && n) { e = document.createElement('em'); e.className = 'nb'; b.appendChild(e); } if (e) { e.textContent = n; e.hidden = !n; } }
  /* 💌 新卡片：馬上跳出來（正在錄音、看卡片、看規則的時候先等一下）*/
  function mail(N, B, k0, q) { if (kk() !== k0) return; if (A.at() === 5 || A.at() === 6 || A.cur() === 'card' || $('.ov') || $('.rul')) { setTimeout(function () { mail(N, B, k0, q); }, 3000); return; } if (A.cur() === 'inbox') { A.show('inbox'); return; } var o = $('.newm'); if (o) o.remove(); var e = document.createElement('div'); e.className = 'newm'; e.innerHTML = '<span>💌</span><div><b>' + (two() ? nn(q) + ' ' : '你') + '收到 ' + N.length + ' 張新卡片！</b><small>From ' + V.esc(B[N[N.length - 1]].f || '') + '</small></div><button class="btn go">打開看</button><button class="btn lite">等一下</button>'; document.body.appendChild(e); XS.ting(3); e.onclick = function (ev) { var b = ev.target.closest('button'); if (!b) return; e.remove(); if (b.classList.contains('go')) A.show('inbox'); }; }

  /* ── 📜 規則動畫（第一次做卡片以前一定要看完；之後按〔📜〕可以再看）── */
  var RU = [
    ['🎁 每個人最多做 3 張', '<div class="r-g"><i>🎁<b>1</b></i><i>🎁<b>2</b></i><i>🎁<b>3</b></i></div>', '每一張，都用不同的祝福句，送給不同的人。'],
    ['💛 用心做，才算完成', '<div class="r-c">' + X.CK.map(function (c) { return '<i><span>' + c[1] + '</span>' + c[2] + '<em>✔</em></i>'; }).join('') + '</div>', '6 個 ✔ 都有，就是一張完成的作品！'],
    ['🤔 還差一點，怎麼辦？', '<div class="r-v"><div class="a"><span>💌</span><b>💛 4／6</b><small>還不算完成</small></div><u>➜</u><div class="b"><span>🎄💌✨</span><b>✅ 6／6</b><small>完成 1 張！</small></div></div>', '再加一點用心，隨時可以補，不會扣分。'],
    ['🎤 AI 會聽你的發音', '<div class="r-m"><span>🎤</span><div class="bars">' + Array(13).join('<i></i>') + '</div><div class="rg">' + ring(88) + '</div></div>', '先聽、再唸。不滿意，可以一直重錄！'],
    ['🏠 回家做，獎勵 ✖5', '<div class="r-x"><div><span>🏫</span>上課時間<b>✖1</b></div><div class="on"><span>🏠🌙</span>放學、假日<b>⭐ ✖5　🪙 ✖5</b></div></div><p class="r-d">📅 到 12 月 31 日晚上 11:59</p>', '在家要先在「在家複習」登入，獎勵才會給你。'],
    ['⚖️ 大家的規則都一樣', '<div class="r-f"><i>👧</i><i>👦</i><i>👧</i><b>⚖️</b><i>👦</i><i>👧</i><i>👦</i></div>', '老師看得到每一個人的用心。加油！']
  ];
  /* 👥 兩人一台平板多這一幕（一個人看過規則的，再加另一個人一起做的時候，只補演這一幕）*/
  var RU2 = ['👥 兩個人一起做，分數一樣', '<div class="r-2"><div><b>5 號</b>' + ring(80) + '</div><u>＋</u><div><b>12 號</b>' + ring(90) + '</div><u>➜</u><div class="on"><b>👥 平均</b>' + ring(85) + '</div></div>', '一人錄一次音，兩個分數平均，兩個人都是 85 分！'];
  function ring(v, c) { var L = 251.3; return '<svg class="ring" viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="11"/><circle class="rv" cx="50" cy="50" r="40" fill="none" stroke="' + (c || col(v)) + '" stroke-width="11" stroke-linecap="round" stroke-dasharray="' + L + '" stroke-dashoffset="' + (L * (1 - v / 100)).toFixed(1) + '" transform="rotate(-90 50 50)" style="--L:' + L + '"/><text x="50" y="60" text-anchor="middle" font-size="29" font-weight="800" fill="currentColor">' + v + '</text></svg>'; }
  function col(v) { return v >= 80 ? '#5fe08f' : v >= 60 ? '#ffd24a' : '#ff9a6b'; }
  function seenR() { return !me() || mm().every(function (q) { return !!A.get('rule_' + ky(q)); }); } function seen2() { return !two() || !!A.get('rule2_' + kk()); } function seenRule() { return seenR() && seen2(); }
  function rule(cb) {
    var first = !seenRule(), RR = cb && seenR() && !seen2() ? [RU2] : two() ? [RU[0], RU2].concat(RU.slice(1)) : RU, i = 0, on = true, sp = 1, tm = 0, mx = 0, e = document.createElement('div'); e.className = 'rul'; e.innerHTML = '<div class="rbx"><div class="rtp"><b>📜 怎樣才算完成的作品？</b>' + (first ? '' : '<button class="btn x0">✕ 關閉</button>') + '</div><div class="rsc"></div><div class="rdt">' + RR.map(function () { return '<i></i>'; }).join('') + '</div><div class="rct"><button class="btn p">⬅</button><button class="btn z">⏸ 暫停</button><button class="btn r">🔁 再播一次</button><button class="btn s">🐢 慢一點</button><button class="btn n">➡</button><button class="btn go g">👍 我知道了，開始做！</button></div></div>'; document.body.appendChild(e); XS.music(null);
    function draw() { clearTimeout(tm); mx = Math.max(mx, i); var q = RR[i]; $('.rsc', e).innerHTML = '<div class="rs1" style="--sp:' + sp + '"><h2>' + q[0] + '</h2>' + q[1] + '<p class="rp">' + q[2] + '</p></div>'; $$('.rdt i', e).forEach(function (d, k) { d.className = k === i ? 'on' : k <= mx ? 'ok' : ''; }); $('.p', e).disabled = i === 0; $('.n', e).disabled = i === RR.length - 1; $('.g', e).hidden = mx < RR.length - 1; $('.g', e).textContent = cb ? '👍 我知道了，開始做！' : '👍 我知道了'; XS.ting(); if (on) next(); }
    function next() { clearTimeout(tm); if (i < RR.length - 1) tm = setTimeout(function () { i++; draw(); }, 5600 * sp); }
    e.onclick = function (ev) { var b = ev.target.closest('button'); if (!b) return; var c = b.classList; if (c.contains('p') && i) { i--; draw(); } else if (c.contains('n') && i < RR.length - 1) { i++; draw(); } else if (c.contains('z')) { on = !on; b.textContent = on ? '⏸ 暫停' : '▶ 繼續'; e.classList.toggle('ps', !on); if (on) next(); else clearTimeout(tm); } else if (c.contains('r')) { draw(); } else if (c.contains('s')) { sp = sp === 1 ? 1.7 : 1; b.classList.toggle('on', sp !== 1); draw(); } else if (c.contains('g') || c.contains('x0')) { clearTimeout(tm); e.remove(); if (c.contains('g') && me()) { mm().forEach(function (q) { A.put('rule_' + ky(q), 1); }); if (two()) A.put('rule2_' + kk(), 1); } if (cb) cb(); } };
    draw();
  }

  /* ── 🤖 AI 聽發音 ── */
  function au(t) { var a = XS.has(t); return a ? 'au/' + a[0] : null; }
  function foils(s) { var n = s.w.length; return X.S.filter(function (q) { return q.id !== s.id && !/merry christmas/i.test(X.en(q)) === !/merry christmas/i.test(X.en(s)); }).sort(function (a, b) { return Math.abs(a.w.length - n) - Math.abs(b.w.length - n) || a.id - b.id; }).slice(0, 3); }
  function ready(s) { if (!root.REC) return; [s].concat(foils(s)).forEach(function (q) { var u = au(X.en(q)); if (u) REC.ref(u, function (f) { URLS[u] = f; }); }); }
  function hear() { try { REC.srGo(); } catch (e) {} }
  function listen(s, cb) {
    var R = root.XR.last, fin = false; function done(x) { if (fin) return; fin = true; cb(x); } if (!root.REC || !R) { done({ tot: 70, pron: 70, inton: 70 }); return; }
    setTimeout(function () { done({ tot: 70, pron: 70, inton: 70, na: 1 }); }, 9000);
    REC.srEnd(function (t) { judge(s, R, t, done); });
  }
  function judge(s, R, t, done) { var u = au(X.en(s)), go = function (f) { var x; try { x = REC.score({ pcm: R.pcm, sr: R.sr, txt: t, srOk: t.length > 0 }, f, { text: X.en(s), foils: foils(s).map(function (q) { return URLS[au(X.en(q))]; }) }); } catch (e) { x = null; } done(x && !x.silent ? x : { tot: 55, pron: 55, inton: 60 }); }; if (URLS[u]) go(URLS[u]); else REC.ref(u, go); }
  /* 存著的錄音（16 kHz WAV）再打一次分數 */
  function again(s, url, cb) { if (!root.REC || !s) return; var b, n, x, i, v; try { b = atob(url.split(',')[1]); } catch (e) { return; } n = Math.max(0, (b.length - 44) >> 1); x = new Float32Array(n); for (i = 0; i < n; i++) { v = b.charCodeAt(44 + i * 2) | b.charCodeAt(45 + i * 2) << 8; x[i] = (v > 32767 ? v - 65536 : v) / 32768; } ready(s); judge(s, { pcm: x, sr: 16000 }, [], cb); }
  function say(v, D) { return v >= 90 ? '🌟 太棒了！你的發音非常清楚！' : v >= 80 ? '👏 很棒！對方一聽就懂！' : v >= K.REC ? '👍 唸對了！想更好，可以再錄一次。' : (D.tr || 0) >= K.TRY ? '💛 你認真錄了 ' + D.tr + ' 次，過關！' : '👂 再聽一次示範，慢慢唸，再錄一次！'; }
  function sayTwo(v, D, a) { return v >= 90 ? '🌟 太棒了！你們兩個人的發音都很清楚！' : v >= 80 ? '👏 很棒！對方一聽就懂！' : v >= K.REC ? '👍 唸對了！想更好，可以再錄一次。' : recOk(D, a) ? '💛 兩個人都很認真，過關！' : '👂 互相聽一聽、教一教，再錄一次，分數會一起變高！'; }
  function score(r, D) { if (!r) return ''; if (r.m) return '<p class="gd">✅ 準備好了！按「下一步」。</p>'; if (r.sc == null) return '<p class="gd">🤖 AI 正在聽你的發音……</p>'; return '<div class="aisc">' + ring(r.sc) + '<div><b>🤖 AI 聽你的發音</b><p>' + say(r.sc, D) + '</p></div></div>'; }

  /* ── 存成績、送獎勵 ── */
  /* 寫進雲端：先記在這台平板的「待送」，送到了才拿掉；網路斷掉、關掉網頁，下次打開或連上網自己再送（兩個人的成績一筆都不會少）*/
  var CQ = null, cbz = false;
  function cq() { return CQ || (CQ = A.get('pend') || {}); }
  function cput(p, v) { cq()[p] = v; A.put('pend', CQ); cgo(); }
  function cgo() { if (cbz || !A || !root.LDB || !LDB.on()) return; var p = Object.keys(cq())[0], s; if (!p) return; cbz = true; s = JSON.stringify(CQ[p]); LDB.must('PUT', p, CQ[p], 3).then(function (k) { cbz = false; clearTimeout(cgo.t); if (!k) { var v = CQ[p]; delete CQ[p]; CQ[p] = v; cgo.t = setTimeout(cgo, 8000); return; }   /* 送不出去的排到最後面，不擋別筆 */ if (JSON.stringify(CQ[p]) === s) { delete CQ[p]; A.put('pend', Object.keys(CQ).length ? CQ : null); } cgo(); }); }
  addEventListener('online', function () { cbz = false; cgo(); flush(); });
  function thumb(S) { var t = document.createElement('canvas'); t.width = 400; t.height = 300; t.getContext('2d').drawImage(S.shot(800, 600), 0, 0, 400, 300); return t.toDataURL('image/jpeg', .66); }
  function save(id, D, a, S) {
    var M = mm(), L = ck(D, a), now = Date.now(), g = sum(L) === 6, T = a && a.two, th = ''; if (!M.length) return; try { th = thumb(S); } catch (e) {}
    M.forEach(function (m, j) {
      var W = ww(m), was = W[id] || {}, w = { t: was.ok ? was.t : now, u: now, ok: g ? 1 : 0, sc: a && a.sc != null && !a.m ? a.sc : null, pr: a && a.pr != null ? a.pr : null, it: a && a.it != null ? a.it : null, tr: M[1] ? (D.trs || [])[j] || 0 : D.tr || 0, ck: L.join(''), sec: D.sec || 0, s: D.s, tl: D.tl || 0, to: D.toc ? '' : D.to, cp: D.cp || '', nd: D.d.length, out: was.ok ? was.out : out(now, m.c) ? 1 : 0, wl: was.wl || 0, sn: was.sn || null };
      if (M[1]) { w.g = M[1 - j].n; if (T) w.gs = [T[j], T[1 - j]].map(function (r) { return !r || r.m || r.sc == null ? -1 : r.sc; }); } if (was.rq) w.rq = 1;
      if (a && a.m) w.mic = 1; if (g && !was.ok && good(m).filter(function (i) { return i !== id; }).length >= K.MAX) { w.ok = 0; w.over = 1; } var nw = w.ok && !was.ok; W[id] = w; if (was.fs != null) w.fs = was.fs; else if (was.ok) w.fs = was.sc == null ? 80 : was.sc; else if (nw) w.fs = w.sc == null ? 80 : w.sc;   /* fs ＝ 第一次完成的分數 ＝ 送進成績系統的分數：兩個人不管什麼時候送，永遠一樣 */
      if (nw) reward(id, w, m, 1); A.put('w_' + ky(m), W); cput(A.rm() + '/xmw/' + m.n + '/' + id, w); if (th) cput(A.rm() + '/xmwt/' + m.n + '/' + id, th);
    });
  }
  /* 卡片沒有改，但是 ✔ 變多了（例：用心時間剛剛滿 3 分鐘）＝ 要再存一次，才算完成 */
  function stale(D, a) { var c = ck(D, a).join(''); return mm().some(function (q) { var w = ww(q)[D.id]; return !w || w.ck !== c || (a && !a.m && a.sc != null && w.sc !== a.sc); }); }
  function sent(id, n) { mm().forEach(function (m) { var W = ww(m), w = W[id]; if (!w) return; if (n === 'w') w.wl = 1; else { w.sn = w.sn || {}; w.sn[n] = 1; } A.put('w_' + ky(m), W); cput(A.rm() + '/xmw/' + m.n + '/' + id, w); }); }
  function jg(k) { try { return JSON.parse(localStorage.getItem('score_' + k)); } catch (e) { return null; } } function jp(k, v) { for (;;) try { localStorage.setItem('score_' + k, JSON.stringify(v)); return true; } catch (e) { if (!A || !A.room || !A.room()) return false; } }
  function pass(id) { var v = ''; try { v = sessionStorage.getItem('score_pks_' + id) || ''; } catch (e) {} return v || jg('pk_' + id) || ''; }
  /* 成績系統（跟其他遊戲同一條路）：20 格 ＝ AI 分數；有在家複習密碼的 ＝ xm-card（✖5 只看這一種），沒有密碼的（教室掃 QR）＝ xm-live */
  function reward(id, w, m, first) { if (!root.SCORE_URL) return; var u = m.c + m.n, k = pass(u); if (!k && w.out) { w.rq = 1; return; } if (w.rq) { delete w.rq; PAID[u + id] = 1; if (!first) { A.put('w_' + u, ww(m)); cput('rooms/9' + m.c + '/xmw/' + m.n + '/' + id, w); } } var v = w.fs != null ? w.fs : w.sc == null ? 80 : w.sc, n = Math.round(v / 5), e = Math.min(60, Math.round((w.sec || 60) / 2) / 10), qs = [], i; for (i = 0; i < 20; i++) qs.push([i < n ? 1 : 0, i < n ? 0 : 1, e, 0, i < n ? 1 : 0, i]);   /* e ＝ 真的 用心 時間 平均 分 到 20 格（第一百四十九次 老師：練習時間 算 真的；一張 最多 算 20 分鐘）*/ var r = { id: u, set: 'g' + m.c.charAt(0) + 'gm_xm-' + (k ? 'card' : 'live'), name: '🎄 聖誕創意卡（' + (w.g ? '兩人一組、' : '') + '用心完成）', m: 'g', qs: qs, raw: v, fix: 0, mp: 0, mw: 0, sec: Math.min(3600, w.sec || 0), src: w.out ? 'home' : 'school', dev: jg('dev') || '', u: 'xm' + id + (w.g ? '_' + m.n : ''), t: w.t }; if (k) r.k = k; else r.lv = 1; var Q = (jg('q') || []).filter(function (x) { return x.u !== r.u; }); Q.push(r); jp('q', Q.slice(-200)); flush(); }
  var busy = false; function flush() { if (busy || !root.SCORE_URL) return; var Q = jg('q') || [], r = Q[0]; if (!r) return; busy = true; var t = setTimeout(function () { busy = false; }, 26000); function end(drop) { clearTimeout(t); busy = false; if (drop) { jp('q', (jg('q') || []).filter(function (x) { return x.u !== r.u; })); flush(); } else { clearTimeout(flush.t); flush.t = setTimeout(flush, 20000); } }
    fetch(root.SCORE_URL, { method: 'POST', body: JSON.stringify({ a: 'rec', r: r, k: r.k || undefined }) }).then(function (z) { return z.json(); }).then(function (j) { if (j && j.err === 'spk') { var H = jg('qk') || []; H.push(r); jp('qk', H.slice(-200)); } end(j && (j.saved || j.err === 'bad' || j.err === 'spk')); }, function () { end(false); }); }
  setTimeout(flush, 4000);

  /* ── 送出那一頁最上面 ── */
  function done(D, a, m) {
    if (!me()) return ''; if (!ok(D, a)) return '<div class="wk no"><b>💛 用心 ' + sum(ck(D, a)) + '／6　還差這幾個：</b>' + rows(D, a, 0) + '<p class="hint">做好 ✔，就能算完成、寄給同學、放上作品牆。</p></div>';
    var M = mm(), T2 = M.length > 1, C = M.map(function (q) { return Math.max(1, good(q).length); }), W0 = M.map(function (q) { return ww(q)[D.id] || {}; }), sc = a && a.sc != null && !a.m ? a.sc : null, no = nop(), h = '<div class="wk ok">';
    h += M.map(function (q, j) { return '<div class="g3x">' + (T2 ? '<b>' + nn(q) + '</b>' : '') + [1, 2, 3].map(function (i) { return '<i class="' + (i <= C[j] ? 'on' : '') + '">🎁</i>'; }).join('') + (T2 ? '<em>' + (W0[j].over ? '已經滿 3 張' : '第 ' + C[j] + ' 張') + '</em>' : '') + '</div>'; }).join('') + '<b>🏆 用心完成！' + (T2 ? '' : '第 ' + C[0] + ' 張') + '</b>';
    if (sc != null) h += '<div class="aisc sm">' + ring(sc) + '<div>' + (T2 ? '<b>兩個人都是 ' + sc + ' 分</b><p>' + sayTwo(sc, D, a) + '</p>' : '<b>🤖 AI 發音分數</b><p>' + say(sc, D) + '</p>') + '</div></div>';
    if (gift()) h += '<p class="gf">' + (W0[0].out ? !no.length ? '🏠 非上課時間完成：⭐ ✖5　🪙 ✖5！' : T2 ? (no.length < 2 ? '🏠 ' + nn(M.filter(function (q) { return pass(ky(q)); })[0]) + '：⭐ ✖5　🪙 ✖5！</p><p class="gf">' : '') + '🔑 ' + no.map(nn).join('、') + '：到「在家複習」登入，再打開聖誕創意卡，就會收到 ⭐ ✖5　🪙 ✖5！' : '🏠 先在「在家複習」登入，再回來這裡，就會收到 ⭐ ✖5　🪙 ✖5！' : '🏠 回家再做一張，獎勵 ⭐ ✖5　🪙 ✖5！') + '</p>' + (W0[0].out && no.length ? '<p><a class="btn go" href="../g' + me().c.charAt(0) + '-review/index.html#xmlogin">🔑 去登入</a></p>' : ''); return h.replace(/⭐ ✖5　🪙 ✖5！/g, '<span class="nw1">$&</span>') + '</div>';
  }
  function fullPage(v) { v.innerHTML = '<div class="pg fpg"><p class="big">🏆</p><h2>太棒了！' + uu() + (two() ? '兩個人都' : '') + '已經完成 3 張用心的卡片！</h2><p class="hint">每個人最多 3 張。去看看大家的作品，送出愛心吧！</p><div class="sd"><button class="btn go big" data-s="wall">🖼 作品牆</button><button class="btn big" data-s="inbox">📬 ' + (two() ? '我們' : '我') + '的信箱</button><button class="btn big" data-s="rep">📊 ' + (two() ? '我們' : '我') + '的成績</button></div></div>'; $$('[data-s]', v).forEach(function (b) { b.onclick = function () { A.show(b.dataset.s); }; }); }
  function choose(v, edit, fresh) { var L = mm().map(function (q) { return K.MAX - good(q).length; }), n = L.length ? Math.max.apply(null, L) : K.MAX, t = two() && L[0] !== L[1] ? mm().map(function (q, i) { return nn(q) + '還可以做 ' + Math.max(0, L[i]) + ' 張'; }).join('，') : '還可以做 ' + n + ' 張'; v.innerHTML = '<div class="pg fpg"><h2>🎁 ' + uu() + '想做哪一個？</h2><div class="sd"><button class="btn big fed">✏️ 改剛剛那一張</button>' + (n > 0 ? '<button class="btn go big fnw">🎁 做新的一張（' + t + '）</button>' : '') + '</div></div>'; $('.fed', v).onclick = edit; if ($('.fnw', v)) $('.fnw', v).onclick = fresh; }

  /* ── 📊 我的成績 ── */
  var RP = 0;
  function page(v, pk) {
    if (pk != null) RP = pk; var M = mm(), m = M[RP] || M[0], T2 = M.length > 1; if (!m) { v.innerHTML = '<div class="pg fpg"><p class="emp">🔑 登入以後，才看得到你的成績。</p></div>'; return; } var TB = T2 ? '<div class="rp2">' + M.map(function (q, i) { return '<button class="btn' + (q === m ? ' on' : '') + '" data-k="' + i + '">👤 ' + nn(q) + '的成績</button>'; }).join('') + '</div>' : ''; v.innerHTML = '<div class="pg">' + TB + '<p class="emp">⏳ 打開成績……</p></div>'; XS.music(null); var R = A.rm(), k0 = ky(m); function tb() { $$('.rp2 .btn', v).forEach(function (b) { b.onclick = function () { XS.stop(); page(v, +b.dataset.k); }; }); } tb();
    Promise.all([LDB.get(R + '/xmw/' + m.n), LDB.get(R + '/xmwt/' + m.n), LDB.get(R + '/xmh'), LDB.get(R + '/xmq/' + m.n)].map(function (p) { return p.catch(function () { return null; }); })).then(function (r) { var m2 = mm()[RP] || mm()[0]; if (A.cur() !== 'rep' || !m2 || ky(m2) !== k0) return; v.innerHTML = '<div class="pg">' + TB + '<div class="rp0"></div></div>'; tb(); XREP.view($('.rp0', v), { n: m.n, c: m.c, me: T2 ? nn(m) : '', w: r[0] || ww(m), th: r[1] || {}, h: r[2] || {}, q: r[3] || {} }, { play: function (i) { A.load(m.c, i).then(function (o) { o.bar = '<button class="btn go bk">📊 回我的成績</button>'; A.full(o, function () { A.show('rep'); }); }, function () { A.toast('📶 卡片拿不到，再按一次'); }); }, sound: function (i, b) { A.load(m.c, i).then(function (o) { if (o.audio) { b.classList.add('on'); XS.play(o.audio, { end: function () { b.classList.remove('on'); } }); } }, function () { A.toast('📶 聲音拿不到，再按一次'); }); } }); });
  }
  root.XW = { homeBar: homeBar, init: function (a) { A = a; A.au = A.au || function () { return root.XAPP ? root.XAPP.AU : null; }; var g = HM, id = g && jg('id_g' + g); if (id && /^[34]\d{4}$/.test(id) && !mm().some(function (q) { return ky(q) === id; })) A.set({ c: id.slice(0, 3), n: id.slice(3) }); setTimeout(user, 0); setTimeout(cgo, 1500); }, user: user, out: out, ck: ck, ok: ok, badge: badge, list: list, full: full, used: used, free: free, seenRule: seenRule, rule: rule, ready: ready, hear: hear, listen: listen, score: score, sayTwo: sayTwo, again: again, save: save, stale: stale, sent: sent, done: done, fullPage: fullPage, choose: choose, page: page, inb: inb, ring: ring, col: col, pass: pass, get W() { return mm().length ? ww(mm()[0]) : {}; } };
})(window);
