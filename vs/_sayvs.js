/* vs/_sayvs.js — 口說題怎麼接在左右對戰裡（vs/_say_build.js 會讀這個檔；中間用「三個等號的註解」切成兩段）
 *   第 1 段放進 vs/_vs.js 的裡面（用得到 S、BK()、round()…）；第 2 段放在最前面：「電腦示範」（?demo=1）用錄音代替麥克風，老師不用說話就可以看完整個流程，量測也用它 */
/*＝＝＝*/
  /* 🎤 一回合口說：兩個人輪流，一個人說完、看到分析，才換另一個人（規則在 score/_say.js） */
  function sayQ(i) { var b = BK()[i], s = b.spk; return { ty: s.ty, en: b.say, az: s.az, gl: s.gl, au: s.au, fo: s.fo, pic: s.pic, qau: s.qau, qen: s.qen, ask: s.ask }; }
  function sayRound() { var c = S.cur, my = S; clearInterval(S.tk); c.T = 1e9; c.rev = 1; lsnOff(); document.body.classList.remove('lsn'); document.body.classList.add('sayq'); S.sn = (S.sn || 0) + 1; scores();
    var side = function (k) { var x = c.q[k]; return x ? { h: $('#h' + k), who: vno(k), q: sayQ(x.i) } : null; };
    S.off = SAY.round({ sides: [side(0), side(1)], first: S.sn % 2 ? 0 : 1, dead: function () { return S !== my || !!S.over || S.cur !== c; },
      each: function (k, r) { var sd = S.side[k], x = c.q[k], ok = r.kind === 'ok'; if (r.kind !== 'na') { sd.n++; sd.ok += r.sc / 100; sd.pt += r.sc * 10; sd.Q.push([ok ? 1 : 0, ok ? 0 : 1, r.sc, 0, r.sc / 100, oi(x.i)]); }
        if (!ok || r.hint) { sd.pend.push({ f: x.f, i: oi(x.i), r: S.r }); sd.W.push({ f: x.f, i: oi(x.i) }); } (sd.a3 = sd.a3 || []).push([x.i, ok ? 1 : 0]); scores();
        /* 💎 說對一題 ＝ 一顆能量石（按了提示也有）；5 題以後 PK，能量石越多，一開始的武器越強（_vs.js a3war 的 p5）*/
        var hd = $('#h' + k + ' .syhd'), n5 = (S.r - 1) % 5 + 1, L = sd.a3.slice(-n5), g = $('#h' + k + ' .sygm'); if (hd && g) { g.innerHTML = [0, 1, 2, 3, 4].map(function (j) { return '<i class="' + (L[j] && L[j][1] ? 'g' : '') + (j === n5 - 1 && ok ? ' new' : '') + '">💎</i>'; }).join(''); SAY.fit($('#h' + k)); } },
      done: function () { document.body.classList.remove('sayq'); if (a3due()) { a3war(round); return; } round(); } }); }
  function sayTry() { var g = VSTRY.g, two = VSTRY.two || !VSTRY.one, demo = /[?&]demo=1/.test(location.search), BK2 = '<a class="vbig" href="../listen/2026-12-29_SAY/index.html">⬅ 回試玩頁</a>'; VSTRY.two = two; CRP = { room: '0' + g + '99', t: 0, tg: 0, vn: 25, vm: 'e', pm: 'a3' }; T = 15000;
    if (!VSA3.only(VSTRY.m + (VSTRY.one ? '_1' : ''))) { cover('⚠️ 沒有這一種遊戲', '', BK2); return; } VSTRY.bar(); VSA3.load(); cover('⏳ 準備題目…');
    loadTopic('say', function () { if (!TOPIC || TOPIC.k !== 'say') { cover('📶 題目沒有下載好', '請按下面的按鈕，再試一次', BK2); return; }
      cover('<span class="vih">🎤 用英文說 5 題 ➜ PK！</span>', (demo ? '🤖 電腦示範：聽到的是<b>電腦的聲音</b>，不是學生' : two ? '左邊、右邊輪流說' : '一個人說') + '<br>說對一題 ➜ 💎 一顆能量石 ➜ PK 的武器更強<br>不用登入，不記成績', '<button id="vtg" class="vbig">▶ 開始</button>');
      $('#vtg').onclick = function () { unlockAU(); SAY.unlock(); if (REC.wake) REC.wake(); var mk = function (id) { return { id: id, n: 0, ok: 0, pt: 0, lr: 0, Q: [], pend: [], seen: [], W: [], b: null, rn: 1, redo: [] }; };
        if (!two) document.body.classList.add('one1'); S = { vm: 'e', side: [mk('t1'), two ? mk('t2') : null], r: 0, F: famBag(), bag: [], t0: Date.now(), over: 0, max: 0 }; BM.v = 0; BM.show = 0; document.body.classList.add('playing'); $('#vmode').textContent = '🎤 口說（試玩，不記成績）'; $('#vcv').hidden = true; scores();
        var U = {}; BK().forEach(function (b) { if (b.spk) U[b.spk.au] = 1; }); SAY.warm(Object.keys(U)); var wake = function () { unlockAU(); SAY.unlock(); if (REC.wake) REC.wake(); };
        QUIET.play({ kind: 'say', who: two ? [vno(0), vno(1)] : [''], tap: wake, done: function () { wake(); REC.open(function (e) { if (e) { cover('🎤 這台平板現在不能錄音', '沒有麥克風，或是剛剛沒有點〔允許〕', BK2); return; } round(); }); } }); }; }); }
/*＝＝＝*/
/* 🤖 電腦示範（?demo=1）：麥克風換成「電腦放的錄音」。每一次輪到人說的時候，照順序演：說得好 ➜ 說得慢 ➜ 按提示 ➜ 說錯句子再說一次 ➜ 都沒有說 */
var SAYDEMO = (function () { if (!/[?&]demo=1/.test(location.search)) return null; var AC = null, OUT = null, N = 0, BUF = {}, LOG = [], PLAN = (/[?&]plan=([a-z]+)/.exec(location.search) || [])[1] || 'gshwgzgngs', T = [];
  function ctx() { if (!AC) { AC = new (window.AudioContext || window.webkitAudioContext)(); OUT = AC.createMediaStreamDestination(); /* 教室的小聲音 */ var n = AC.createBuffer(1, AC.sampleRate * 2, AC.sampleRate), d = n.getChannelData(0), i, s; for (i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * .004; s = AC.createBufferSource(); s.buffer = n; s.loop = true; s.connect(OUT); s.start(); } if (AC.state !== 'running') AC.resume(); return AC; }
  function get(u, cb) { if (BUF[u]) { cb(BUF[u]); return; } fetch(u).then(function (r) { return r.arrayBuffer(); }).then(function (a) { ctx().decodeAudioData(a, function (b) { BUF[u] = b; cb(b); }); }); }
  function put(u, rate, gain, wait, loud) { T.push(setTimeout(function () { get(u, function (b) { var s = AC.createBufferSource(), g = AC.createGain(), v = AC.createGain(); s.buffer = b; s.playbackRate.value = rate; if (!b._r) { var d = b.getChannelData(0), i, m = 0, q = 0, n = 0; for (i = 0; i < d.length; i++) m = Math.max(m, Math.abs(d[i])); for (i = 0; i < d.length; i++) if (Math.abs(d[i]) > m * .05) { q += d[i] * d[i]; n++; } b._r = Math.sqrt(q / Math.max(1, n)); } g.gain.value = gain / b._r; v.gain.value = loud === false ? 0 : .8; s.connect(g); g.connect(OUT); g.connect(v); v.connect(AC.destination); s.start(); }); }, wait)); }
  try { var md = navigator.mediaDevices || (navigator.mediaDevices = {}); md.getUserMedia = function () { ctx(); return Promise.resolve(OUT.stream.clone ? OUT.stream.clone() : OUT.stream); }; } catch (e) { }
  window.SpeechRecognition = window.webkitSpeechRecognition = undefined; window.__MICOK = 1;
  return { log: LOG, wake: ctx, speak: function (q, h, st) { T.forEach(clearTimeout); T = []; if (!st.again && !st.hint) { st.act = PLAN.charAt(N++ % PLAN.length); LOG.push(st.act); } var a = st.act, w = window.__SAYFAST ? 200 : 1300;
      if (a === 'z') return; if (a === 'h' && !st.hint) { T.push(setTimeout(function () { var b = h.querySelector('.syhb'); if (b) b.click(); }, w + 600)); return; } if (a === 'n') { put(q.au, .92, .0026, w); return; }   /* n ＝ 很遠的聲音（旁邊的同學）*/
      if (a === 'x' || a === 'w' && !st.again) { put(q.fo[st.again || 0], 1.08, .05, w); return; } if (a === 'q') { put(q.au, 1.1, .0052, w); return; }   /* x ＝ 每一次都說錯、q ＝ 太小聲 */ put(q.au, a === 's' ? .78 : 1.1, .05, w); } }; })();
