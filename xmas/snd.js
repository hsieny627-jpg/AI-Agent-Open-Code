/* xmas/snd.js — 聲音和錄音。
 * 配樂：WebAudio（可以慢慢變小聲；iPad 的 <audio> 不能改音量）；唸英文和學生的錄音：同一個 <audio>（手指第一次碰就解鎖）。
 * 唸英文、播錄音的時候，配樂自動變很小聲（老師：配樂必須小聲，以免干擾聆聽同學的錄音和發音）。
 * XS.music(代號)、XS.say(文字,{words,on,end})、XS.play(網址,{end,on})、XS.stop()；XR.open()／start()／stop() ＝ 錄音 */
(function (root) {
  var AC = null, G = null, SRC = null, BUF = {}, CUR = null, want = null, base = .3, low = .055, on = true, V = new Audio(), tk = 0, unl = false, VB = 'mu/', AB = 'au/';
  V.preload = 'auto'; V.setAttribute && V.setAttribute('playsinline', '');
  var SIL = (function () { var n = 800, s = '', w = function (v, k) { for (var i = 0; i < k; i++) s += String.fromCharCode(v >> 8 * i & 255); }; s = 'RIFF'; w(36 + n, 4); s += 'WAVEfmt '; w(16, 4); w(1, 2); w(1, 2); w(8000, 4); w(8000, 4); w(1, 2); w(8, 2); s += 'data'; w(n, 4); while (n--) s += String.fromCharCode(128); return 'data:audio/wav;base64,' + btoa(s); })();   /* 0.1 秒沒有聲音的檔（iPad 解鎖用）*/
  function ctx() { if (!AC) { var C = root.AudioContext || root.webkitAudioContext; if (!C) return null; AC = new C(); G = AC.createGain(); G.gain.value = 0; G.connect(AC.destination); } if (AC.state !== 'running' && AC.resume) try { AC.resume(); } catch (e) {} return AC; }
  function unlock() { ctx(); if (!unl) { unl = true; if (V.paused) { V.src = SIL; var p = V.play(); if (p && p.catch) p.catch(function () { unl = false; }); } } if (want && !CUR) music(want); }
  ['pointerdown', 'touchend', 'click'].forEach(function (e) { document.addEventListener(e, unlock, { capture: true, passive: true }); });
  document.addEventListener('visibilitychange', function () { if (!AC) return; if (document.hidden) { try { AC.suspend(); V.pause(); } catch (e) {} } else ctx(); });
  function vol(v, s) { if (!G) return; var t = AC.currentTime; G.gain.cancelScheduledValues(t); G.gain.setValueAtTime(G.gain.value, t); G.gain.linearRampToValueAtTime(on ? v : 0, t + (s || .5)); }
  function level() { return busy ? low : base; }
  var busy = false;
  function music(k) {
    want = k; if (!k) { halt(); return; } var a = ctx(); if (!a) return; if (CUR === k && SRC) { vol(level(), .6); return; }
    var go = function (b) { if (want !== k) return; halt(1); CUR = k; SRC = a.createBufferSource(); SRC.buffer = b; SRC.loop = true; SRC.connect(G); G.gain.cancelScheduledValues(a.currentTime); G.gain.setValueAtTime(0, a.currentTime); SRC.start(); vol(level(), 1.2); };
    if (BUF[k]) { go(BUF[k]); return; }
    fetch(VB + k + '.mp3').then(function (r) { return r.arrayBuffer(); }).then(function (d) { return new Promise(function (y, n) { var p = a.decodeAudioData(d, y, n); if (p && p.then) p.then(y, n); }); }).then(function (b) { var ks = Object.keys(BUF); if (ks.length > 3) delete BUF[ks[0]]; BUF[k] = b; go(b); }).catch(function () {});
  }
  function halt(now) { if (SRC) { var s = SRC; SRC = null; CUR = null; if (now) { try { s.stop(); } catch (e) {} } else { vol(0, .4); setTimeout(function () { try { s.stop(); } catch (e) {} }, 500); } } CUR = null; }
  function key(s) { return String(s).replace(/[’]/g, "'").replace(/\s+/g, ' ').trim().toLowerCase(); }
  function has(s) { return (root.XAUD || {})[key(s)] || (root.XAUD || {})[key(s).replace(/[.,!?]+$/, '')]; }
  /* 播一個聲音檔：f(進度 0～1)；一定會叫 end（播不出來也會，安全計時）*/
  function play(url, o) {
    o = o || {}; stop(1); var me = ++tk, dur = o.dur || 3, done = false, raf = 0, t0 = 0, sg = setTimeout(fin, (dur + 4) * 1000); busy = true; vol(low, .3);
    function fin(e) { if (done) return; done = true; clearTimeout(sg); cancelAnimationFrame(raf); V.onended = V.onerror = V.onplaying = V.onloadedmetadata = null; if (me === tk) { busy = false; vol(base, .9); if (o.end) o.end(e === 'err'); } }
    function tick() { if (done || me !== tk) return; var d = V.duration && isFinite(V.duration) ? V.duration : dur, p = V.currentTime / d; if (o.on) o.on(Math.max(0, Math.min(1, p)), V.currentTime); raf = requestAnimationFrame(tick); }
    V.onended = fin; V.onerror = function () { fin('err'); }; V.onloadedmetadata = function () { if (V.duration && isFinite(V.duration)) { clearTimeout(sg); sg = setTimeout(fin, (V.duration + 2.5) * 1000); } };
    V.onplaying = function () { if (!t0) { t0 = 1; tick(); } }; STOP = function () { done = true; clearTimeout(sg); cancelAnimationFrame(raf); V.onended = V.onerror = V.onplaying = V.onloadedmetadata = null; try { V.pause(); } catch (e) {} };
    try { V.src = url; V.playbackRate = o.rate || 1; var p = V.play(); if (p && p.catch) p.catch(function (e) { if (me === tk && e && e.name !== 'AbortError') fin('err'); }); } catch (e) { fin('err'); }
    return me;
  }
  var STOP = null;
  function stop(k) { if (STOP) { STOP(); STOP = null; } tk++; if (!k) { busy = false; vol(base, .6); } }
  /* 唸一句：words ＝ 每一欄的英文；on(i) ＝ 唸到第幾欄 */
  function say(t, o) {
    o = o || {}; var a = has(t); if (!a) { if (o.end) setTimeout(o.end, 400); return 0; }
    var w = (o.words || []).map(function (x) { return Math.pow(String(x).replace(/[^A-Za-z]/g, '').length + 1.2, .72) + (/[.,!?]$/.test(x) ? .5 : 0); }), S = w.reduce(function (p, q) { return p + q; }, 0) || 1, last = -1;
    return play(AB + a[0], { dur: a[1], end: function (e) { if (o.on) o.on(-1); if (o.end) o.end(e); }, on: function (p) { if (!w.length || !o.on) return; p = Math.max(0, (p - .03) / .92); var c = 0, i; for (i = 0; i < w.length; i++) { c += w[i] / S; if (p < c) break; } i = Math.min(w.length - 1, i); if (i !== last) { last = i; o.on(i); } } });
  }
  /* 小小的鈴聲（選東西的時候）*/
  function ting(n) { var a = ctx(); if (!a || !on || busy) return; [0, 1, 2].slice(0, n || 1).forEach(function (i) { var t = a.currentTime + i * .09; [1568, 3136, 4710].forEach(function (f, k) { var o = a.createOscillator(), g = a.createGain(); o.frequency.value = f * [1, 1.26, 1.5][i]; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime([.05, .025, .012][k], t + .006); g.gain.exponentialRampToValueAtTime(.0001, t + .5 / (k + 1)); o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + .55); }); }); }
  root.XS = { ting: ting, unlock: unlock, music: music, halt: halt, say: say, play: play, stop: stop, has: has, dur: function (t) { var a = has(t); return a ? a[1] : 1; }, on: function (v) { if (v != null) { on = !!v; vol(level(), .3); } return on; }, cur: function () { return want; }, base: function (v) { base = v; vol(level(), .4); }, path: function (p) { VB = p + 'mu/'; AB = p + 'au/'; }, busy: function () { return busy; } };

  /* ── 錄音：存成 16 kHz WAV（每一種手機、平板都播得出來），最長 8 秒，去掉前後沒聲音的地方、音量調到一樣大 ── */
  var ST = null, PR = null, SN = null, B = [], ON = false, T0 = 0, LV = null, AU = null, MAX = 8000, pk = 0, vo = 0, si = 0;
  function sup() { return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && (root.AudioContext || root.webkitAudioContext)); }
  function open(cb) { if (!sup()) { cb('no'); return; } ctx(); if (ST && ST.getAudioTracks().some(function (t) { return t.readyState === 'live'; })) { cb(null); return; } var get = function () { return navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); }, end = function (e, s) { if (e) { cb(e.name || 'err'); return; } ST = s; cb(null); };
    /* 第一百五十次：第一次錄音以前先演「iPad 跳出視窗，務必點同意（允許）」（review2/_rec.js REC.gate，rec.js 裡有）*/
    if (root.REC && root.REC.gate) root.REC.gate(get, end); else get().then(function (s) { end(null, s); }, function (e) { end(e || { name: 'err' }); }); }
  /* 錄音用一個新的 AudioContext（iPad 打開麥克風後取樣率會變），錄完就關掉麥克風，不然 iPad 播放會變小聲 */
  var RC = null, SR = 44100;
  function start(lv, auto) { var C = root.AudioContext || root.webkitAudioContext, a; try { if (AC && AC.state === 'running') AC.suspend(); } catch (e) {} try { RC = new C(); if (RC.state !== 'running') RC.resume(); } catch (e) { RC = null; } a = RC || ctx(); wire(a, lv, auto); setTimeout(function () { if (ON && !B.length && RC) { try { SN.disconnect(); PR.disconnect(); RC.close(); } catch (e) {} RC = null; wire(ctx(), LV, AU); } }, 1200); }
  function wire(a, lv, auto) { SR = a.sampleRate; B = []; ON = true; LV = lv; AU = auto; T0 = Date.now(); pk = vo = si = 0; SN = a.createMediaStreamSource(ST); PR = (a.createScriptProcessor || a.createJavaScriptNode).call(a, 4096, 1, 1); PR.onaudioprocess = function (e) { if (!ON) return; var x = e.inputBuffer.getChannelData(0), c = new Float32Array(x), s = 0, i; for (i = 0; i < c.length; i++) s += c[i] * c[i]; B.push(c); var r = Math.sqrt(s / c.length), dt = c.length / a.sampleRate * 1000; pk = Math.max(pk, r); if (r > .018) { vo += dt; si = 0; } else if (vo > 350) si += dt; if (LV) LV(Math.min(1, r * 11), (Date.now() - T0) / MAX); if ((vo > 450 && si > 1700) || Date.now() - T0 > MAX) { if (AU) { var f = AU; AU = null; setTimeout(f, 0); } } }; SN.connect(PR); PR.connect(a.destination); }
  function done() { ON = false; AU = null; try { SN.disconnect(); PR.disconnect(); } catch (e) {} try { if (ST) ST.getTracks().forEach(function (t) { t.stop(); }); ST = null; if (RC) RC.close(); } catch (e) {} RC = null; ctx(); vol(level(), .8); var sr = SR, n = 0, k = 0, i; B.forEach(function (b) { n += b.length; }); var x = new Float32Array(n); B.forEach(function (b) { x.set(b, k); k += b.length; }); B = []; root.XR.last = { pcm: x, sr: sr }; return enc(x, sr); }
  function enc(x, sr) { var R = 16000, r = sr / R, n = Math.floor(x.length / r), y = new Float32Array(n), i, j, mx = 0; for (i = 0; i < n; i++) { var a = Math.floor(i * r), w = Math.max(1, Math.floor(r)), s = 0, c = 0; for (j = 0; j < w && a + j < x.length; j++) { s += x[a + j]; c++; } y[i] = c ? s / c : 0; } var F = 320, E = []; for (i = 0; i + F <= n; i += F) { s = 0; for (j = 0; j < F; j++) s += y[i + j] * y[i + j]; s = Math.sqrt(s / F); E.push(s); if (s > mx) mx = s; } if (mx < .006) return { silent: 1, sec: 0 }; var th = Math.max(.004, mx * .07), a0 = 0, b0 = E.length - 1; while (a0 < b0 && E[a0] < th) a0++; while (b0 > a0 && E[b0] < th) b0--; a0 = Math.max(0, a0 - 8); b0 = Math.min(E.length - 1, b0 + 12); y = y.subarray(a0 * F, (b0 + 1) * F); if (y.length > R * 7.5) y = y.subarray(0, R * 7.5); var p = 0; for (i = 0; i < y.length; i++) p = Math.max(p, Math.abs(y[i])); var g = Math.min(9, .9 / p); n = y.length; var buf = new Uint8Array(44 + n * 2), d = new DataView(buf.buffer), W = function (o, t) { for (var q = 0; q < t.length; q++) buf[o + q] = t.charCodeAt(q); }; W(0, 'RIFF'); d.setUint32(4, 36 + n * 2, true); W(8, 'WAVEfmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true); d.setUint32(24, R, true); d.setUint32(28, R * 2, true); d.setUint16(32, 2, true); d.setUint16(34, 16, true); W(36, 'data'); d.setUint32(40, n * 2, true); for (i = 0; i < n; i++) { var f = Math.min(1, i / 160, (n - 1 - i) / 320); d.setInt16(44 + i * 2, Math.max(-1, Math.min(1, y[i] * g)) * f * 32000, true); } var t = ''; for (i = 0; i < buf.length; i += 8192) t += String.fromCharCode.apply(null, buf.subarray(i, i + 8192)); return { url: 'data:audio/wav;base64,' + btoa(t), sec: n / R }; }
  /* 👥 兩人一組：兩段錄音接成一段（都是 enc 做的 16 kHz 單聲道 WAV；中間停 0.45 秒）➜ 卡片打開會聽到兩個人的聲音 */
  function join(a, b) { function by(u) { var s = atob(String(u).split(',')[1] || ''), x = new Uint8Array(s.length), i; for (i = 0; i < x.length; i++) x[i] = s.charCodeAt(i); return x; } try { var A = by(a), C = by(b), G = 14400, n = A.length - 44 + G + C.length - 44, o = new Uint8Array(44 + n), d; if (A.length < 60 || C.length < 60) return a; o.set(A.subarray(0, 44), 0); o.set(A.subarray(44), 44); o.set(C.subarray(44), 44 + A.length - 44 + G); d = new DataView(o.buffer); d.setUint32(4, 36 + n, true); d.setUint32(40, n, true); var t = '', i; for (i = 0; i < o.length; i += 8192) t += String.fromCharCode.apply(null, o.subarray(i, i + 8192)); return 'data:audio/wav;base64,' + btoa(t); } catch (e) { return a; } }
  root.XR = { join: join, sup: sup, open: open, start: start, stop: done, close: function () { try { if (ST) ST.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {} ST = null; }, rec: function () { return ON; }, max: function (v) { MAX = v; }, enc: enc };
})(window);
