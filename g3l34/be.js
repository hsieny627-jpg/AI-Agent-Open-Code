/* g3l34/be.js — 🏰 三國的秘密（主詞＋be 動詞）：2026-12-24 第一百四十六次 老師第 7 點
 * 老師原話：「秒懂動畫幫助學生思考：為何這些主詞分成三國？(請用三種不同底色標出這三國的主詞) 請逐步引導學生思考，最後公布答案，讓學生恍然大悟。
 *   學生必須自己發現這些規律，印象會更深刻…(1) 基礎版：三國的主詞和搭配的 be 動詞。(2) 進階版：…be 動詞縮寫。」
 * 網址 #base 基礎｜#adv 進階｜#tbase 表格｜#tadv 縮寫表格；?emb=1 ＝ 放在老師上課版裡面（〔✖ 關閉〕）。
 * 聲音：老師錄音（I am、He is、I’m…）＋ audio/be（I am happy. …）。暫停、再播、慢速：每一步都有。 */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var EMB = /[?&]emb=1/.test(location.search), st = $('#st'), GEN = 0, PZ = 0, SLOW = 0, A = new Audio(), B = new Audio(), F = 'base', K = 0;
  A.preservesPitch = B.preservesPitch = A.webkitPreservesPitch = B.webkitPreservesPitch = true;
  /* 主詞、中文、是、縮寫、圖、第幾國；字母顏色照老師的 Word 主詞表 */
  var N = [
    { w: 'I', z: '我', b: 'am', c: '’m', i: '🙋‍♂️', n: 0, h: '<i class="r">I</i>' },
    { w: 'He', z: '他', b: 'is', c: '’s', i: '👦', n: 1, h: '<i class="b">H</i><i class="r">e</i>' },
    { w: 'She', z: '她', b: 'is', c: '’s', i: '👧', n: 1, h: '<i class="m">Sh</i><i class="r">e</i>' },
    { w: 'It', z: '它；牠', z1: '牠', b: 'is', c: '’s', i: '🐶', n: 1, h: '<i class="r">I</i>t' },
    { w: 'You', z: '你；你們', z1: '你', b: 'are', c: '’re', i: '👉', n: 2, h: 'Y<i class="g">o</i><i class="r">u</i>' },
    { w: 'We', z: '我們', b: 'are', c: '’re', i: '👫', n: 2, h: 'W<i class="r">e</i>' },
    { w: 'They', z: '他們', b: 'are', c: '’re', i: '👨‍👩‍👦', n: 2, h: '<i class="d">Th</i><i class="r">e</i><i class="o">y</i>' }];
  var BE = [{ w: 'am', c: '’m', h: '<i class="r">a</i>m', rule: '只有我', drop: 'a' }, { w: 'is', c: '’s', h: '<i class="r">i</i>s', rule: '別人 1 個', drop: 'i' }, { w: 'are', c: '’re', h: '<i class="r">a</i>r<i class="g">e</i>', rule: '2 個以上＋你', drop: 'a' }];
  var by = function (w) { return N.filter(function (x) { return x.w === w; })[0]; };
  var chH = function (c) { return '<i class="r">’</i>' + (c === '’re' ? 'r<i class="g">e</i>' : c.slice(1)); };

  /* ── 時間、聲音（換一步 ＝ 前一步全部停）── */
  function wait(ms) { var g = GEN; return new Promise(function (ok) { var left = ms * (SLOW ? 1.6 : 1), t = Date.now(), iv = setInterval(function () { var n = Date.now(); if (g !== GEN) { clearInterval(iv); return; } if (!PZ) left -= n - t; t = n; if (left <= 0) { clearInterval(iv); ok(); } }, 40); }); }
  function find(s) { var k = String(s).toLowerCase().replace(/’/g, "'"); return window.BEA && BEA[k] ? ['audio/be/' + BEA[k][0], BEA[k][1]] : window.AUD && AUD[k] ? ['teach/audio/' + AUD[k][0], AUD[k][1]] : null; }
  window.BEHAS = find;
  function say(s) {
    var g = GEN, f = find(s); if (!f) { console.error('沒有聲音：' + s); return wait(700); }
    return new Promise(function (ok) {
      var rate = SLOW ? .72 : .95, left = f[1] * 1000 / rate + 1100, t = Date.now(), on = 0; try { B.pause(); A.src = f[0]; A.playbackRate = rate; var p = A.play(); on = 1; if (p && p.catch) p.catch(function () { on = 0; }); } catch (e) {}
      var iv = setInterval(function () { var n = Date.now(); if (g !== GEN) { clearInterval(iv); return; } if (PZ) { if (!A.paused) A.pause(); } else { left -= n - t; if (on && A.paused && !A.ended && A.currentTime > 0) { var q = A.play(); if (q && q.catch) q.catch(function () {}); } } t = n; if ((on && A.ended) || left <= 0) { clearInterval(iv); ok(); } }, 40);
    });
  }
  function tap(s) { var f = find(s); if (!f) return; try { A.pause(); B.src = f[0]; B.playbackRate = SLOW ? .72 : .95; var p = B.play(); if (p && p.catch) p.catch(function () {}); } catch (e) {} }
  function cl(e, c, on) { if (e) e.classList.toggle(c, on !== false); return e; }
  function shuf(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function done() { cl($('#nx'), 'pl'); }

  /* ── 共用的樣子 ── */
  var tk = function (h, z, c, s) { return '<span class="tk ' + (c || '') + '"' + (s ? ' data-s="' + s + '"' : '') + '><b>' + h + '</b><em>' + z + '</em></span>'; };
  function sen(x, o) { o = o || {}; var be = BE[x.n]; return '<div class="sn" data-k="' + x.w + '"><span class="ic">' + x.i + '</span>' + '<span class="suw">' + tk(x.h, x.z1 || x.z, 'su', x.w) + '</span>' + (o.con ? tk(chH(x.c), '是', 'be n' + x.n + ' con') : tk(be.h, '是', 'be n' + x.n, be.w)) + (o.full === 0 ? '' : tk('happy<u>.</u>', '快樂的', '', 'happy')) + '</div>'; }
  function caster(con, small) { return '<div class="cas' + (small ? ' sm' : '') + '">' + BE.map(function (b, n) { return '<div class="ca n' + n + '" data-n="' + n + '"><div class="cb"><span class="tw3">🏰</span><b>' + (con ? chH(b.c) : b.h) + '</b><em>是</em></div><div class="in"></div></div>'; }).join('') + '</div>'; }
  var pair = function (a, z, b) { return '<span class="pr2"><span><b>' + a + '</b><em>' + z + '</em></span><span><b>' + b + '</b><em>是</em></span></span>'; };
  /* 名字（Ken and Emma）：每一個字正下方 ＝ 中文 */
  var nmk = function (w) { return w.split(' ').map(function (q) { return tk(q, q === 'and' ? '和' : q, 'nk'); }).join(''); };
  var Tt = function (t) { return '<h1>' + t + '</h1>'; };
  function ask(opts, right, bad) { return new Promise(function (ok) { var o = $('#op'); o.innerHTML = opts.map(function (t, n) { return '<button data-n="' + n + '">' + t + '</button>'; }).join(''); cl(o, 'on'); o.onclick = function (e) { var b = e.target.closest('button'); if (!b || b.disabled || o.getAttribute('data-x')) return; if (+b.getAttribute('data-n') === right) { o.setAttribute('data-x', 1); cl(b, 'ok'); setTimeout(function () { o.removeAttribute('data-x'); ok(b); }, 650); } else { b.disabled = true; cl(b, 'no'); if (bad) bad(); } }; }); }
  function hint(t) { var h = $('#hi'); if (h) { h.innerHTML = t; h.classList.remove('po'); void h.offsetWidth; cl(h, 'po'); } }

  /* ═══ 基礎 ═══ */
  async function b0() { st.innerHTML = '<div class="mid"><div class="cas3">' + [0, 1, 2].map(function (n) { return '<span class="n' + n + '">🏰</span>'; }).join('') + '</div>' + Tt('三國的秘密') + '<p class="big">中文只有 1 個「是」<br>英文有好幾個「是」</p><p class="big gold">為什麼？你來當偵探 🔍</p></div>'; done(); }
  async function b1() {
    st.innerHTML = Tt('① 先聽、先看') + '<div class="sns">' + N.map(function (x) { return sen(x); }).join('') + '</div>'; var g = GEN;
    for (var x of N) { var e = $('.sn[data-k="' + x.w + '"]'); cl(e, 'on'); await wait(250); cl(e, 'rd'); await say(x.w + ' ' + x.b + ' happy.'); cl(e, 'rd', false); await wait(350); if (g !== GEN) return; }
    done();
  }
  async function b2() {
    st.innerHTML = Tt('② 數一數：英文有幾個不一樣的「是」？') + '<div class="sns all">' + N.map(function (x) { return sen(x); }).join('') + '</div><div id="hi"></div><div id="op"></div>';
    await ask(['1 個', '2 個', '3 個'], 2, function () { $$('.be').forEach(function (b) { cl(b, 'look'); }); hint('👀 看「是」上面的英文'); });
    $$('.be').forEach(function (b) { b.classList.remove('look'); }); $('#op').innerHTML = '';
    for (var n = 0; n < 3; n++) { $$('.be.n' + n).forEach(function (b) { cl(b, 'clr'); }); hint([0, 1, 2].slice(0, n + 1).map(function (k) { return '<span class="chip n' + k + '">' + (k + 1) + '　' + BE[k].h + '</span>'; }).join('')); await say(BE[n].w); await wait(500); }
    done();
  }
  /* 分國：拖過去，或點卡片再點城堡；放錯 ➜ 看證據 */
  function sorter(con) {
    var g = GEN, L = shuf(N), sel = null, left = 7;
    st.innerHTML = Tt(con ? '③ 誰配哪一個縮寫？送回自己的國家' : '③ 誰跟誰同一國？送回自己的國家') + '<div class="tray">' + L.map(function (x) { return '<button class="pc" data-k="' + x.w + '"><span class="ic">' + x.i + '</span><b>' + x.h + '</b><em>' + x.z + '</em></button>'; }).join('') + '</div><div id="hi" class="ev">👆 拖到城堡；或是先點卡片，再點城堡</div>' + caster(con);
    return new Promise(function (ok) {
      function pick(p) { if (sel) cl(sel, 'on', false); sel = p; if (p) cl(p, 'on'); }
      async function put(p, ca) {
        var x = by(p.getAttribute('data-k')), n = +ca.getAttribute('data-n'); pick(null); p.style.transform = '';
        if (n !== x.n) { cl(p, 'no'); setTimeout(function () { cl(p, 'no', false); }, 600); hint(con ? '🔍 證據：<span class="evl">' + x.w + ' ' + BE[x.n].w + '</span>＝ ' + sen(x, { con: 1, full: 0 }) : '🔍 證據：' + sen(x)); $$('#hi .be').forEach(function (b) { cl(b, 'clr'); }); tap(con ? x.w + x.c : x.w + ' ' + x.b + ' happy.'); return; }
        var r0 = p.getBoundingClientRect(), box = $('.in', ca), d = document.createElement('div'); d.className = 'rs'; d.innerHTML = '<span class="ic">' + x.i + '</span><b>' + x.h + '</b><em>' + x.z + '</em>'; box.appendChild(d); p.classList.add('gone'); left--;
        var r1 = d.getBoundingClientRect(); d.style.transition = 'none'; d.style.transform = 'translate(' + (r0.left - r1.left) + 'px,' + (r0.top - r1.top) + 'px)'; void d.offsetWidth; d.style.transition = ''; d.style.transform = '';
        cl(ca, 'hit'); setTimeout(function () { cl(ca, 'hit', false); }, 700); tap(con ? x.w + x.c : x.w + ' ' + x.b); if (con) hint(sen(x, { con: 1, full: 0 })); else hint('✔ ' + x.w + ' ' + x.b); $$('#hi .be').forEach(function (b) { cl(b, 'clr'); });
        if (!left) setTimeout(function () { if (g === GEN) ok(); }, 1500);
      }
      var tray = $('.tray'), D = null;
      tray.addEventListener('pointerdown', function (e) { var p = e.target.closest('.pc'); if (!p || p.classList.contains('gone') || D) return; D = { p: p, x: e.clientX, y: e.clientY, id: e.pointerId, m: 0 }; try { p.setPointerCapture(e.pointerId); } catch (er) {} });
      tray.addEventListener('pointermove', function (e) { if (!D || e.pointerId !== D.id) return; var dx = e.clientX - D.x, dy = e.clientY - D.y; if (!D.m && Math.abs(dx) + Math.abs(dy) < 9) return; D.m = 1; cl(D.p, 'dg'); D.p.style.transform = 'translate(' + dx + 'px,' + dy + 'px) scale(1.06)'; $$('.ca').forEach(function (c) { cl(c, 'ov', at(c, e)); }); });
      var at = function (c, e) { var r = c.getBoundingClientRect(); return e.clientX > r.left && e.clientX < r.right && e.clientY > r.top - 20 && e.clientY < r.bottom + 20; };
      var up = function (e) { if (!D || e.pointerId !== D.id) return; var d = D; D = null; cl(d.p, 'dg', false); $$('.ca').forEach(function (c) { cl(c, 'ov', false); }); if (!d.m) { pick(sel === d.p ? null : d.p); tap(d.p.getAttribute('data-k')); return; } var c = $$('.ca').filter(function (c) { return at(c, e); })[0]; if (c && e.type === 'pointerup') put(d.p, c); else d.p.style.transform = ''; };
      tray.addEventListener('pointerup', up); tray.addEventListener('pointercancel', up);
      $('.cas').addEventListener('click', function (e) { var c = e.target.closest('.ca'); if (c && sel) put(sel, c); });
    });
  }
  async function b3() { await sorter(0); hint('🎉 三個國家，全部分好了！'); done(); }
  function fill(con) { N.forEach(function (x) { var d = document.createElement('div'); d.className = 'rs'; d.setAttribute('data-k', x.w); d.innerHTML = '<span class="ic">' + x.i + '</span><b>' + x.h + '</b><em>' + x.z + '</em>'; $('.ca.n' + x.n + ' .in').appendChild(d); }); }
  async function b4() {
    st.innerHTML = Tt('④ 想一想：為什麼這樣分？') + caster(0, 1) + '<p class="qq" id="qq"></p><div id="hi"></div><div id="op"></div>'; fill(); $('.rs[data-k="You"]').classList.add('dim');
    var foc = function (n) { $$('.ca').forEach(function (c, k) { cl(c, 'fo', k === n); cl(c, 'fa', k !== n); }); hint(''); }, rule = function (n, t) { var c = $('.ca.n' + n), r = document.createElement('div'); r.className = 'ru'; r.innerHTML = t; c.appendChild(r); };
    foc(0); $('#qq').innerHTML = 'am 國，住了誰？'; await ask(['只有「我」自己', '很多人'], 0, function () { hint('👀 看黃色的國家'); }); rule(0, '只有我'); await say('I am'); await wait(700);
    foc(1); $('#qq').innerHTML = 'is 國：「他」是幾個？「她」是幾個？'; await ask(['1 個', '2 個以上'], 0, function () { hint('👀 看圖：👦 是幾個？'); }); rule(1, '別人 1 個'); await say('He is'); await say('She is'); await say('It is'); await wait(500);
    foc(2); $('#qq').innerHTML = 'are 國：「我們」是幾個？「他們」是幾個？'; await ask(['1 個', '2 個以上'], 1, function () { hint('👀 看圖：👫 是幾個？'); }); rule(2, '2 個以上'); await say('We are'); await say('They are'); await wait(500);
    $('.rs[data-k="You"]').classList.remove('dim'); cl($('.rs[data-k="You"]'), 'who'); $('#op').innerHTML = ''; $('#qq').innerHTML = '🤔 只有「你」1 個人，為什麼也說 You <u>are</u>？'; hint('<span class="cd" id="cd">8</span>');
    for (var k = 8; k > 0; k--) { $('#cd').textContent = k; await wait(1000); }
    hint(''); await ask(['👀 看答案'], 0); done();
  }
  async function b5() {
    st.innerHTML = Tt('🤔 You 為什麼住在 are 國？') + '<div class="his"><div class="hr"><span class="hy">很久以前</span><span class="hp">👨‍👩‍👧‍👦👨‍👩‍👧</span><span class="ht">You ＝ 你們（很多人）</span></div><div class="hr"><span class="hy">後來</span><span class="hp">🧒</span><span class="ht">只有 1 個人，也叫他 You</span></div><div class="hr"><span class="hy">今天</span><span class="hp">🏰</span><span class="ht">You 沒有搬家，一直住在 are 國！</span></div></div><div class="hv">' + sen(by('You'), { full: 0 }) + '</div><button class="src" id="src">📚 出處</button>';
    $('#src').onclick = function () { $('#src').innerHTML = '📚 University of Toronto：Development of the Second-Person Pronoun；Wikipedia：You（以前 thou ＝ 你、ye／you ＝ 你們）'; };
    var R = $$('.hr'); for (var r of R) { cl(r, 'on'); await wait(2300); } cl($('.hv'), 'on'); cl($('.hv .be'), 'clr'); await say('You are'); await wait(300); done();
  }
  /* 秒懂表格（老師的 Word 表）*/
  function table(con) {
    var hid = 0; st.innerHTML = Tt(con ? '📋 三國的縮寫' : '📋 三國的主詞＋是') + '<div class="tb3">' + BE.map(function (b, n) { return '<div class="bk n' + n + '"><div class="bs">' + N.filter(function (x) { return x.n === n; }).map(function (x) { return '<div class="ro tw" data-w="' + x.w + '" data-s="' + (con ? x.w + x.c : x.w + ' ' + x.b) + '">' + (con ? pair(x.h, x.z1 || x.z, '<s>' + chH(x.c) + '</s>') : '<b>' + x.h + '</b><em>' + x.z + '</em>') + '</div>'; }).join('') + '</div><div class="bb" data-s="' + (con ? '' : b.w) + '"><div class="bw"><b>' + (con ? chH(b.c) : b.h) + '</b><em>是</em></div><div class="br">' + b.rule + '</div></div></div>'; }).join('') + '</div><div class="tbn"><button id="rdA">🔊 一起唸</button><button id="hdA">🙈 蓋住「是」，自己說</button><button data-go="' + (con ? 'tbase' : 'tadv') + '">' + (con ? '🏰 am is are 表格' : '🚀 縮寫表格') + '</button></div>';
    $('#hdA').onclick = function () { hid = !hid; cl($('.tb3'), 'hid', !!hid); $$('.bk').forEach(function (b) { b.classList.remove('sh'); }); this.textContent = hid ? '👀 全部打開' : '🙈 蓋住「是」，自己說'; };
    $('.tb3').addEventListener('click', function (e) { var b = e.target.closest('.bb'); if (b && hid) cl(b.parentNode, 'sh'); });
    $('#rdA').onclick = function () { GEN++; play(); };
    async function play() { var g = GEN; for (var x of N) { var r = $$('.ro').filter(function (q) { return q.getAttribute('data-w') === x.w; })[0]; cl(r, 'rd'); await say(con ? x.w + x.c : x.w + ' ' + x.b); cl(r, 'rd', false); await wait(260); if (g !== GEN) return; } }
    return play;
  }
  async function b6() { var p = table(0); cl($('.tb3'), 'pop'); await wait(900); done(); await p(); }
  /* 🗺 秒懂圖表 1：人稱（我、你、別人）✕ 幾個（老師 12/24：「人稱主詞三國：請用秒懂圖表和秒懂表格切分清楚」）*/
  var MX = [['🙋‍♂️', '我', [['I', '🙋‍♂️']], [['We', '👫']]], ['👉', '你', [['You', '🧒', '你']], [['You', '👨‍👩‍👧‍👦', '你們']]], ['👀', '別人', [['He', '👦'], ['She', '👧'], ['It', '🐶']], [['They', '👨‍👩‍👦']]]];
  async function m0() {
    st.innerHTML = Tt('🗺 主詞的地圖：誰？幾個？') + '<div class="mx"><div class="mh"></div><div class="mh">👤 1 個</div><div class="mh">👥 2 個以上</div>' + MX.map(function (r, a) { return '<div class="mr0"><span class="ic">' + r[0] + '</span><b>' + r[1] + '</b></div>' + [2, 3].map(function (c) { return '<div class="mc c' + c + ' r' + a + '">' + r[c].map(function (q) { var x = by(q[0]); return '<div class="mw n' + x.n + '" data-s="' + x.w + ' ' + x.b + '"><span class="ic">' + q[1] + '</span>' + pair(x.h, q[2] || x.z1 || x.z, BE[x.n].h) + '</div>'; }).join('') + '</div>'; }).join(''); }).join('') + '</div><div id="hi"></div>';
    var W = $$('.mw'); for (var e of W) { cl(e, 'on'); await say(e.getAttribute('data-s')); await wait(200); }
    await wait(300); var spot = async function (s, t, ms) { $$('.mw').forEach(function (e) { cl(e, 'clr', e.classList.contains('clr') || e.matches(s)); cl(e, 'fd', !e.matches(s)); }); hint(t); await wait(ms); };
    await spot('.c3 .mw', '👥 2 個以上 ➜ 全部都是 are', 2600); await spot('.r1 .mw', '👉 你、你們 ➜ 也是 are', 2600); await spot('.c2.r2 .mw', '👀 別人 1 個 ➜ is', 2600); await spot('.c2.r0 .mw', '🙋‍♂️ 只有我自己 ➜ am', 2600);
    $$('.mw').forEach(function (e) { cl(e, 'fd', false); }); hint('🟡 我 am　🟢 別人 1 個 is　🔴 其他都是 are'); done();
  }
  /* 🗺 秒懂圖表 2：問 3 個問題 ➜ 走到自己的國家 */
  var PTH = [['I', '🙋‍♂️', 0, 'I am happy.'], ['He', '👦', 2, 'He is happy.'], ['We', '👫', 3, 'We are happy.'], ['You', '👉', 1, 'You are happy.'], ['She', '👧', 2, 'She is happy.'], ['They', '👨‍👩‍👦', 3, 'They are happy.'], ['It', '🐶', 2, 'It is happy.'], ['Ken', '👦', 2, 'Ken is happy.'], ['Ken and Emma', '👫', 3, 'Ken and Emma are happy.']];
  async function m1() {
    var QS = ['是「我」嗎？', '是「你」嗎？', '別人：幾個？'];
    st.innerHTML = Tt('🗺 問 3 個問題，就知道用哪一個「是」') + '<div class="pth"><div class="plf">' + QS.map(function (q, k) { return '<div class="pq" data-k="' + k + '"><i>' + (k + 1) + '</i>' + q + '</div>' + (k < 2 ? '<div class="pn" data-k="' + k + '">不是 ⬇</div>' : ''); }).join('') + '</div><div class="pr">' + [[0, '是 ➜', 0], [1, '是 ➜', 2], [2, '1 個 ➜', 1], [3, '2 個以上 ➜', 2]].map(function (g) { return '<div class="pg g' + g[0] + '"><span>' + g[1] + '</span><b class="n' + g[2] + '">' + BE[g[2]].h + '</b></div>'; }).join('') + '</div></div><div id="hi">👆 選一個，看它走到哪一國</div><div class="pcs">' + PTH.map(function (x, k) { return '<button data-k="' + k + '">' + x[1] + ' ' + x[0] + '</button>'; }).join('') + '</div>';
    var run = 0, me = 0;   /* me ＝ 老師或學生自己點了：示範停止 */
    async function walk(k) {
      var g = ++run, x = PTH[k], live = function () { return g === run; }; $$('.pcs button').forEach(function (b, n) { cl(b, 'on', n === k); }); $$('.pq,.pn,.pg').forEach(function (e) { e.classList.remove('on'); });
      hint(x[1] + ' ' + x[0]); await wait(500); if (!live()) return;
      for (var q = 0; q < 3; q++) { cl($('.pq[data-k="' + q + '"]'), 'on'); await wait(950); if (!live()) return; if (x[2] === q || q === 2) break; cl($('.pn[data-k="' + q + '"]'), 'on'); await wait(650); if (!live()) return; }
      cl($('.pg.g' + x[2]), 'on'); var n = [0, 2, 1, 2][x[2]], y = by(x[0]); $('#hi').innerHTML = '<span class="wl">' + (y ? tk(y.h, y.z1 || y.z, 'su') : nmk(x[0])) + tk(BE[n].h, '是', 'be clr n' + n) + tk('happy<u>.</u>', '快樂的') + '</span>'; await say(x[3]);
    }
    $('.pcs').onclick = function (e) { var b = e.target.closest('button'); if (b) { me = 1; walk(+b.getAttribute('data-k')); done(); } };
    for (var k = 0; k < 3; k++) { await wait(k ? 900 : 700); if (me) return; await walk(k); if (me) return; }
    done();
  }
  /* 記住：答錯的等一下再來 */
  async function quiz(con) {
    var L = shuf(N).map(function (x) { return { h: x.h, z: x.z1 || x.z, i: x.i, n: x.n, w: x.w, s: con ? x.w + x.c : x.w + ' ' + x.b + ' happy.' }; }), ok = 0, all;
    if (!con) L = L.concat(shuf([{ h: 'Ken', z: 'Ken', i: '👦', n: 1, w: 'Ken', s: 'Ken is happy.', why: 'Ken ＝ He，1 個' }, { h: 'Emma', z: 'Emma', i: '👧', n: 1, w: 'Emma', s: 'Emma is happy.', why: 'Emma ＝ She，1 個' }]), [{ h: 'Ken and Emma', z: 'Ken 和 Emma', i: '👫', n: 2, w: 'Ken and Emma', s: 'Ken and Emma are happy.', why: 'Ken and Emma ＝ They，2 個' }]);
    all = L.length; st.innerHTML = Tt(con ? '⑤ 記住它：選對的縮寫' : '⑥ 記住它：選對的「是」') + '<div class="stp" id="stp"></div><div class="qz" id="qz"></div><div id="hi"></div><div id="op"></div>';
    while (L.length) {
      var x = L.shift(), miss = 0, od = shuf([0, 1, 2]); $('#stp').innerHTML = Array.from({ length: all }, function (_, k) { return '<i class="' + (k < ok ? 'on' : '') + '">⭐</i>'; }).join('');
      $('#qz').innerHTML = '<span class="ic">' + x.i + '</span>' + (by(x.w) ? tk(x.h, x.z, 'su', '') : nmk(x.w)) + tk('<span class="bl">？</span>', '是', 'be n' + x.n) + (con ? '' : tk('happy<u>.</u>', '快樂的', '')); hint('');
      await ask(od.map(function (n) { return con ? chH(BE[n].c) : BE[n].h; }), od.indexOf(x.n), function () { miss = 1; hint('👀 ' + (x.why || x.w.toString() + ' ➜ ' + BE[x.n].rule)); });
      var b = $('#qz .be'); $('b', b).innerHTML = con ? chH(BE[x.n].c) : BE[x.n].h; cl(b, 'clr'); if (con) cl(b, 'con'); $('#op').innerHTML = ''; if (x.why) hint(x.why); await say(x.s); await wait(x.why ? 700 : 250);
      if (miss) L.splice(Math.min(2, L.length), 0, x); else ok++;
    }
    $('#stp').innerHTML = Array.from({ length: all }, function () { return '<i class="on">⭐</i>'; }).join('');
  }
  async function b7() { await quiz(0); go(K + 1); }
  function end(con) {
    st.innerHTML = '<div class="mid"><div class="crown">👑</div>' + Tt(con ? '縮寫的秘密，你發現了！' : '三國的秘密，你發現了！') + '<div class="r3">' + BE.map(function (b, n) { return '<div class="n' + n + '"><b>' + (con ? b.h + ' ➜ ' + chH(b.c) : b.h) + '</b><span>' + b.rule + '</span></div>'; }).join('') + '</div><div class="tbn"><button data-go="' + (con ? 'base' : 'adv') + '" class="gd">' + (con ? '🏰 回到基礎' : '🚀 進階：縮寫') + '</button><button data-go="' + (con ? 'adv' : 'base') + '">🔁 再玩一次</button><button data-go="' + (con ? 'tadv' : 'tbase') + '">📋 看表格</button><button data-go="map">🗺 看圖表</button></div></div>';
  }
  async function b8() { end(0); }

  /* ═══ 進階：縮寫 ═══ */
  async function a0() { st.innerHTML = '<div class="mid"><div class="cas3">' + [0, 1, 2].map(function (n) { return '<span class="n' + n + '">' + chH(BE[n].c) + '</span>'; }).join('') + '</div>' + Tt('進階：說快一點') + '<p class="big">說快一點，「是」會變短</p><p class="big gold">什麼不見了？你來當偵探 🔍</p></div>'; done(); }
  async function a1() {
    st.innerHTML = Tt('① 哪一個字母不見了？點它') + '<div class="mrs">' + ['I', 'He', 'You'].map(function (w) { var x = by(w), b = BE[x.n]; return '<div class="mr n' + x.n + '" data-k="' + w + '"><span class="ic">' + x.i + '</span>' + '<span class="suw">' + tk(x.h, x.z1 || x.z, 'su') + '</span><span class="tk ls"><b>' + b.w.split('').map(function (c, k) { return '<button class="lt" data-c="' + k + '">' + c + '</button>'; }).join('') + '</b><em>是</em></span><span class="eq">＝</span><span class="tk rz"><b>？</b><em>&nbsp;</em></span></div>'; }).join('') + '</div><div id="hi"></div>';
    for (var w of ['I', 'He', 'You']) {
      var x = by(w), m = $('.mr[data-k="' + w + '"]'); cl(m, 'on'); hint('👂 慢慢說　➜　說快一點'); await say(w + ' ' + x.b); await wait(350); await say(w + x.c); hint('哪一個字母不見了？👆 點它');
      await new Promise(function (ok) { var ls = $('.ls', m); cl(ls, 'go'); ls.onclick = function (e) { var b = e.target.closest('.lt'); if (!b || b.disabled) return; if (b.getAttribute('data-c') === '0') { ls.onclick = null; cl(b, 'fly'); ok(); } else { b.disabled = true; cl(b, 'no'); hint('👂 再聽一次'); tap(w + x.c); } }; });
      cl($('.ls', m), 'go', false); $$('.lt', m).forEach(function (b) { b.disabled = true; }); hint('不見的地方，放一個 <i class="r apb">’</i>'); await wait(900); $('.rz', m).innerHTML = '<b>' + x.h + '<s class="n' + x.n + '">' + chH(x.c) + '</s></b><em>' + (x.z1 || x.z) + '是</em>'; cl($('.rz', m), 'pop'); await say(w + x.c); await wait(700);
    }
    hint(''); done();
  }
  async function a2() {
    st.innerHTML = Tt('② 不見的，都是第幾個字母？') + '<div class="dr">' + BE.map(function (b, n) { return '<div class="n' + n + '"><b>' + b.w.split('').map(function (c, k) { return '<span class="' + (k ? '' : 'dl') + '">' + c + '</span>'; }).join('') + '</b><span class="aw">➜</span><b>' + chH(b.c) + '</b></div>'; }).join('') + '</div><div id="hi"></div><div id="op"></div>';
    await ask(['第 1 個', '最後 1 個'], 0, function () { hint('👀 看紅色的字母'); }); $('#op').innerHTML = ''; hint('第 1 個字母不見了 ➜ 換成 <i class="r apb">’</i>'); $$('.dr .dl').forEach(function (d) { cl(d, 'x'); }); await wait(1500); done();
  }
  async function a3() { await sorter(1); hint('🎉 國家沒有變！am 國用 ’m，is 國用 ’s，are 國用 ’re'); done(); }
  async function a4() { var p = table(1); cl($('.tb3'), 'pop'); await wait(900); done(); await p(); }
  async function a5() { await quiz(1); go(K + 1); }
  async function a6() { end(1); }

  var FL = { base: [b0, b1, b2, b3, b4, b5, b6, m0, b7, b8], map: [m0, m1], adv: [a0, a1, a2, a3, a4, a5, a6], tbase: [async function () { table(0); }], tadv: [async function () { table(1); }] };
  function go(k) {
    var L = FL[F]; if (k < 0 || k >= L.length) return; K = k; GEN++; PZ = 0; try { A.pause(); } catch (e) {} var tab = F[0] === 't';
    $('#nx').classList.remove('pl'); st.className = 's-' + F + k; document.body.className = (tab ? 'tab ' : '') + (k === 0 && !tab && F !== 'map' ? 'first ' : '') + (k === L.length - 1 ? 'last' : ''); $('#nx').textContent = k === 0 && F !== 'map' ? '▶ 開始' : '下一步 ➡'; $('#dots').innerHTML = L.length > 1 ? L.map(function (_, n) { return '<i class="' + (n < k ? 'dn' : n === k ? 'on' : '') + '"></i>'; }).join('') : ''; bar();
    $$('#tp [data-go]').forEach(function (b) { cl(b, 'on', b.getAttribute('data-go') === (F === 'tadv' ? 'tbase' : F)); }); L[k]().catch(function (e) { console.error(e); });
  }
  function bar() { $('#pz').textContent = PZ ? '▶ 繼續' : '⏸ 暫停'; cl($('#pz'), 'on', !!PZ); $('#sl').textContent = SLOW ? '🐇 正常' : '🐢 慢速'; cl($('#sl'), 'on', !!SLOW); cl(document.body, 'pzz', !!PZ); }
  $('#pz').onclick = function () { PZ = PZ ? 0 : 1; bar(); }; $('#sl').onclick = function () { SLOW = SLOW ? 0 : 1; A.playbackRate = SLOW ? .72 : .95; bar(); }; $('#rp').onclick = function () { go(K); };
  $('#nx').onclick = function () { go(K + 1); }; $('#pv').onclick = function () { go(K - 1); };
  document.addEventListener('click', function (e) { var g = e.target.closest('[data-go]'); if (g) { F = g.getAttribute('data-go'); try { history.replaceState(null, '', '#' + F); } catch (er) {} go(0); return; } if (e.target.closest('.wpz,#wpop')) return; var s = e.target.closest('[data-s]'); if (s && s.getAttribute('data-s')) { tap(s.getAttribute('data-s')); cl(s, 'tp'); setTimeout(function () { cl(s, 'tp', false); }, 700); } });
  $('#cl').onclick = function () { if (EMB && parent !== window) parent.postMessage('be7close', '*'); else location.href = 'index.html'; }; $('#cl').textContent = EMB ? '✖ 關閉' : '🏠 第三、四課';
  function unit() { var w = innerWidth, h = innerHeight, L = w > h; document.documentElement.style.setProperty('--u', (L ? Math.min(w / 118, h / 80) : Math.min(w / 80, h / 116)) + 'px'); cl(document.documentElement, 'pt', !L); }
  addEventListener('resize', unit); unit(); F = FL[location.hash.slice(1)] ? location.hash.slice(1) : 'base'; window.BE7 = { go: function (f, k) { F = f; go(k || 0); }, N: N, st: function () { return [F, K, GEN]; } }; go(0);
})();
