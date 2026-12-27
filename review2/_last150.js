/* review2/_last150.js — 💛 短文最後一句「對寵物說的話」（老師 2026-12-26 訊息 72、74）。放在 _il133.js 後面、_rc102.js 前面。只寫 ES5。
 * 老師選甲：I want to tell my dog, “Thank you for always being with me.”（用引號）
 * ① 6 句都打完、錄完 ➜ 每個人點一句（24 句，4 組），**不用打字、只錄音**；每一句的句點後面有〔🎬 故事〕＝ 這一句的秒懂動畫（_lstory.js）。
 * ② 也可以〔✏️ 自己打〕：_say_ok.js 審查，只有正面、正向的話才能通過；不確定的 ➜ 🔒 先給老師看，同學看不到。
 * ③ 錄音不打分數、不算進「平均 80 分」：說心裡的話不是考試。兩人一台 ＝ 一個人選、錄完 ➜ 換另一個人。
 * ④ 寵物照片這時候還是模糊的；學生對著牠說話，照片慢慢變清楚（說完才看得到，接原本的 📸＋3D 特效）。
 * 資料：ST.ls[第幾個人] ＝ {k 第幾句} 或 {t 自己打的字, ok 1 通過｜0 等老師}；ST.lr[第幾個人] ＝ 1 錄好了。
 * 存：錄音 rooms/9班/r2a/號碼/7（ls:1）；作品 rooms/9班/r2/作品 的 ls:{號碼:{…}}；老師專區 r2d 的 ls。
 * 2026-12-27（老師訊息 92）：點一句 ➜ 提醒 ➜ 故事（不能跳過）➜ 3 題小測驗 ➜ 錄音 ➜ 為什麼選這一句 ➜ 滿血復活卡 ➜ 用心程度 ＝ _ltask150.js（LTASK）。這一支只管「點一句、自己打、錄音」。
 *   錄音 rec(工作)：工作 ＝ {n 第幾次 0～2, key r2a 的第幾格 7～9, t 標題, W(el) 畫句子, zh, say(box,cb), en, refs [示範音檔], b0 b1 照片從多模糊到多清楚, back 換一句}；沒給 ＝ 最後一句。
 * 量測：window.__NOLAST ＝ 不出現這一步；window.__LASTFAST ＝ 不等時間。 */
(function () {
  var Q = window.R2LAST; if (!Q || !window.R85 || window.__NOLAST) return;
  var P = 0, TAB = 0, FAIL = [0, 0], BZ = 0, URL1 = null, HEARD = 0, KEEP = 0;
  var $$ = function (q, r) { return [].slice.call((r || document).querySelectorAll(q)); };
  var ms = function (t) { return window.__LASTFAST ? Math.min(30, t) : t; };
  var ALL = {}; Q.G.forEach(function (g, i) { g.L.forEach(function (x) { ALL[x.k] = x; x.gi = i; }); });
  function people() { return ST.mode === 2 ? 2 : 1; }
  function okId(id) { return /^4\d{2}(0[1-9]|[12]\d|30)$/.test(String(id || '')); }
  function nmOf(p) { return badge(p).replace(/<[^>]+>/g, ''); }
  function petName() { return ST.ch.pnm || pz(ST.ch.pet) || '寵物'; }
  function arr2() { if (!ST.ls) ST.ls = [null, null]; if (!ST.lr) ST.lr = [0, 0]; }
  function allDone(p) { return window.LTASK ? LTASK.done(p) : !!ST.lr[p]; }
  function todo() { arr2(); for (var p = 0; p < people(); p++) if (!allDone(p)) return p; return -1; }
  function begin(p) { P = p; if (window.LTASK) LTASK.run(); else pick(p); }   /* 從這個人停的那一步開始 */
  function snap() { try { if (window.R2RES) R2RES.snap('art'); } catch (e) {} }

  /* ── 句子：一個英文字一欄，中文在正下方 ── */
  function units(w, q0, q1) { return w.map(function (x, i) { var en = x[0] === '@' ? ST.ch.pet + ',' : x[0], zh = x[1] === '@' ? pz(ST.ch.pet) : x[1], L = en.split(' ');
      return '<span class="lsw"><b>' + (q0 && !i ? '<s>“</s>' : '') + L.map(function (t) { return '<u>' + esc(t) + '</u>'; }).join(' ') + (q1 && i === w.length - 1 ? '<s>”</s>' : '') + '</b><i class="keepsp">' + (zh ? esc(zh) : '&nbsp;') + '</i></span>'; }).join(''); }
  function plain(x) { return x.w.map(function (u) { return u[0]; }).join(' '); }
  function frontEn() { return 'I want to tell my ' + ST.ch.pet + ', '; }
  function fullEn(o) { return frontEn() + '“' + (o.t || plain(ALL[o.k])) + '”'; }
  function fullZh(o) { return '我 想 告訴 我的 ' + pz(ST.ch.pet) + '：「' + (o.t ? '……' : ALL[o.k].zh) + '」'; }
  function ownUnits(t) { return SAYOK.look(t, ctx()).map(function (w) { return [w.w, w.zh || '']; }); }
  function ctx() { return { pet: ST.ch.pet, petZh: pz(ST.ch.pet), names: [ST.ch.nm, ST.ch.pnm].filter(Boolean) }; }
  function wOf(o) { return o.t ? ownUnits(o.t) : ALL[o.k].w; }

  /* ── 聲音：前半句（每種寵物一段）＋停一下＋那一句；唸到哪個字，那個字亮 ── */
  var SEQ = 0, RAF = 0;
  function stopSay() { SEQ++; cancelAnimationFrame(RAF); try { AU.onended = null; AU.pause(); } catch (e) {} $$('.lsw u.on').forEach(function (u) { u.classList.remove('on'); }); }
  function playF(url, sec, els, cb) { var my = SEQ, done = 0, end = function () { if (done || my !== SEQ) return; done = 1; clearTimeout(t); cancelAnimationFrame(RAF); (els || []).forEach(function (u) { u.classList.remove('on'); }); if (cb) cb(); };
    var t = setTimeout(end, ms((sec + 1.4) * 1000)); AU.onended = end; AU.onerror = end; AU.pause(); AU.src = url;
    if (els && els.length) { var L = els.map(function (u) { return Math.max(2, u.textContent.length); }), s = L.reduce(function (a, b) { return a + b; }, 0), a = 0, C = L.map(function (x) { a += x; return a / s; }), lead = .05, cur = -1;
      (function f() { if (done || my !== SEQ) return; var d = AU.duration || sec, q = (AU.currentTime - lead) / Math.max(.2, d - lead - .12), k = -1; if (AU.currentTime > 0) for (var i = 0; i < C.length; i++) if (q < C[i]) { k = i; break; } if (k !== cur) { els.forEach(function (u, i) { u.classList.toggle('on', i === k); }); cur = k; } RAF = requestAnimationFrame(f); })(); }
    try { var p = AU.play(); if (p && p.catch) p.catch(function () { setTimeout(end, ms(600)); }); } catch (e) { end(); } }
  function saySen(k, els, cb) { stopSay(); playF('last/au/l' + k + '.mp3', Q.U['l' + k] || 1.6, els, cb); }
  function sayFront(els, cb) { var n = 'g_' + ST.ch.pet.replace(/ /g, '_'); playF('last/au/' + n + '.mp3', Q.U[n] || 1.4, els, cb); }
  function wordUrl(w) { var k = w.replace(/[^A-Za-z’'-]/g, '').toLowerCase(), a = k.replace(/’/g, "'"), b = k.replace(/'/g, '’'); if (Q.WD[b]) return ['last/wd/' + Q.WD[b][0] + '.mp3', Q.WD[b][1]]; var S = window.WPSND, f = S && S.W && (S.W[a] || S.W[b]); return f ? ['../' + S.D[f[0]] + (/\/$/.test(S.D[f[0]]) ? '' : '/') + f[1] + '.mp3', 1] : null; }
  /* 自己打的句子：沒有整句的錄音 ➜ 一個字一個字唸 */
  function sayWords(els, cb) { var i = 0, my = SEQ; (function nx() { if (my !== SEQ) return; if (i >= els.length) { if (cb) cb(); return; } var u = els[i++], f = wordUrl(u.textContent); if (!f) { nx(); return; } playF(f[0], f[1], [u], function () { setTimeout(nx, ms(90)); }); })(); }
  function sayFull(o, box, cb) { stopSay(); var U = $$('.lsw u', box), nF = frontEn().trim().split(' ').length, A = U.slice(0, nF), B = U.slice(nF), my = SEQ;
    sayFront(A, function () { setTimeout(function () { if (my !== SEQ) return; if (o.t) sayWords(B, cb); else playF('last/au/l' + o.k + '.mp3', Q.U['l' + o.k] || 1.6, B, cb); }, ms(300)); }); }

  /* ── 畫面 ── */
  function mk(id, h) { var s = document.createElement('section'); s.className = 'scr'; s.id = id; s.innerHTML = h; document.body.appendChild(s); return s; }
  mk('last', '<h2 id="lsT"></h2><div class="lsF"><div class="lspet" id="lsP"></div><div class="lsFr" id="lsFr"></div></div><div class="lsG" id="lsG"></div><div class="lsL" id="lsL"></div><div class="lsB"><button class="big b3" id="lsOk" disabled></button></div>');
  mk('lown', '<h2 id="loT"></h2><div class="lsF"><div class="lspet" id="loP"></div><div class="lsFr" id="loFr"></div></div><div class="loS" id="loS"></div><input class="inp" id="loI" maxlength="90" autocapitalize="sentences" autocorrect="off" autocomplete="off" spellcheck="false" placeholder="⌨️ 在這裡打英文"><div class="loW" id="loW"></div><div class="loM" id="loM"></div><div class="row2"><button class="big b4" id="loB">⬅ 回去點選</button><button class="big b3" id="loOk">✅ 檢查我的句子</button></div>');
  mk('lrec', '<h2 id="lrT"></h2><div class="lrS"><div class="lspet xl" id="lrP"></div><canvas id="lrC"></canvas></div><div class="lsFr big1" id="lrFr"></div><div class="lsz keepsp" id="lrZ"></div><div class="rsteps"><span class="rs on" id="lr1">① 🔊 先聽</span><span class="rs" id="lrS">② 🗣 跟著唸</span><span class="rs" id="lr2">③ 🎤 錄音</span></div><div id="lrB" class="lrB"></div>');

  function petPic(el, cl) { var u = window.R85 && R85.phUrl ? R85.phUrl(ST.ch, ST.seed) : ''; el.innerHTML = u ? '<img src="' + u + '" alt="">' : '<span class="lse">' + pi(ST.ch.pet) + '</span>'; setBlur(el, cl == null ? 1 : cl); }
  function setBlur(el, b) { el.style.setProperty('--b', (b * 9).toFixed(1) + 'px'); el.style.setProperty('--l', (1 - b * .45).toFixed(2)); el.classList.toggle('q', b > .95); }
  function frame(el, o) { el.innerHTML = '<div class="lsln">' + units(Q.F) + '</div><div class="lsln">' + (o ? units(wOf(o), 1, 1) : '<span class="lsw lsu"><b><s>“</s><em></em><s>”</s></b><i>&nbsp;</i></span>') + '</div>'; }
  function title(t) { return (ST.mode === 2 ? '<span class="lsn' + (P ? ' B' : '') + '">' + esc(nmOf(P)) + '</span>' : '') + t; }

  /* ① 點一句 */
  function pick(p) { P = p; stopSay(); arr2(); var o = ST.ls[P]; if (o && o.k) TAB = ALL[o.k].gi; $('#lsT').innerHTML = title('💛 最後一句：對 ' + esc(petName()) + ' 說心裡的話'); petPic($('#lsP')); draw(); scr('last'); }
  function draw() { var o = ST.ls[P]; frame($('#lsFr'), o && o.k ? o : null);
    $('#lsG').innerHTML = Q.G.map(function (g, i) { return '<button data-g="' + i + '" class="' + (i === TAB ? 'on' : '') + '">' + g.ic + ' ' + g.zh + '</button>'; }).join('') + '<button data-own="1" class="own1">✏️ 自己打</button>';
    $('#lsL').innerHTML = Q.G[TAB].L.map(function (x) { return '<div class="lsc' + (o && o.k === x.k ? ' on' : '') + '" data-k="' + x.k + '"><div class="lsr">' + units(x.w) + '<button class="lsb" data-s="' + x.k + '"><b>🎬</b>故事</button></div><div class="lsz keepsp">' + esc(x.zh) + '</div></div>'; }).join('');
    var b = $('#lsOk'); b.disabled = !(o && o.k); b.innerHTML = o && o.k ? '✅ 我要說這一句 ➜ 🎤' : '👆 點一句最想說的話'; }
  document.getElementById('last').addEventListener('click', function (e) { var t = e.target, b = t.closest && t.closest('[data-g],[data-own],[data-s],[data-k],#lsOk'); if (!b) return;
    if (b.id === 'lsOk') { if (!b.disabled) go1(); return; }
    if (b.hasAttribute('data-g')) { TAB = +b.getAttribute('data-g'); stopSay(); draw(); return; }
    if (b.hasAttribute('data-own')) { own(); return; }
    if (b.hasAttribute('data-s')) { story(+b.getAttribute('data-s')); return; }
    var k = +b.getAttribute('data-k'); ST.ls[P] = { k: k }; draw(); var c = $('.lsc[data-k="' + k + '"]'); saySen(k, $$('.lsw u', c)); });
  /* 選好了 ➜ LTASK：提醒 ➜ 故事（不能跳過）➜ 小測驗 ➜ 錄音 */
  function go1() { snap(); if (window.LTASK) LTASK.run(1); else rec(); }
  /* 點〔🎬 故事〕＝ 先看看（可以關掉）；整個看完了 ＝ 選這一句的時候不用再看一次 */
  function story(k) { stopSay(); if (!window.LSTORY || !Q.S[k]) return;
    LSTORY.open(k, { pet: ST.ch.pet, pnm: petName(), seen: function () { SEEN[P + ':' + k] = 1; }, sel: function () { arr2(); ST.ls[P] = { k: k }; TAB = ALL[k].gi; snap(); draw(); go1(); }, close: function () { draw(); } }); }
  var SEEN = {};

  /* ② 自己打 */
  var ST0 = ['Thank you for ', 'I love ', 'You make me ', 'You are ', 'I will always ', 'When I’m sad, you '];
  function own() { stopSay(); $('#loT').innerHTML = title('✏️ 自己打一句話對 ' + esc(petName()) + ' 說'); petPic($('#loP')); frame($('#loFr'), null); $('#loM').className = 'loM'; $('#loM').innerHTML = '<div>💡 說溫暖、正向的話。電腦會先檢查，老師也看得到。</div>';
    $('#loS').innerHTML = '<span>句子開頭：</span>' + ST0.map(function (s) { return '<button data-t="' + esc(s) + '">' + esc(s.trim()) + ' …</button>'; }).join(''); var o = ST.ls[P]; $('#loI').value = o && o.t ? o.t : ''; look(); scr('lown'); setTimeout(function () { $('#loI').focus(); }, 200); }
  function look() { var I = $('#loI'), r = SAYOK.look(I.value, ctx()); I.style.fontSize = Math.max(21, Math.min(38, ((I.clientWidth || 700) - 40) / Math.max(8, I.value.length) / .53)).toFixed(1) + 'px'; $('#loW').innerHTML = r.map(function (w) { return '<span class="lowd' + (w.ok ? '' : ' no') + '"><b>' + esc(w.w) + '</b><i>' + (w.ok ? esc(w.zh || '') || '&nbsp;' : w.sug ? '👉 ' + esc(w.sug) : '？') + '</i></span>'; }).join(''); return r; }
  $('#loI').addEventListener('input', function () { look(); $('#loM').className = 'loM'; });
  document.getElementById('lown').addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('button,.lowd.no'); if (!b) return;
    if (b.id === 'loB') { ST.ls[P] = null; pick(P); return; }
    if (b.hasAttribute('data-t')) { $('#loI').value = b.getAttribute('data-t'); look(); $('#loI').focus(); return; }
    if (b.classList.contains('lowd')) { var i = $$('.lowd').indexOf(b), r = look()[i]; if (r && r.sug) { var L = $('#loI').value.trim().split(/\s+/); L[i] = L[i].replace(/[A-Za-z’'-]+/, r.sug); $('#loI').value = L.join(' '); look(); } return; }
    if (b.id === 'loOk') { chk(); return; }
    if (b.id === 'loAsk') { ST.ls[P] = { t: SAYOK.fix($('#loI').value, ctx()), ok: 0 }; go1(); return; }
    if (b.id === 'loGo') go1(); });
  function chk() { var v = SAYOK.check($('#loI').value, ctx()), m = $('#loM'); $('#loI').value = v.text; look(); if (v.st === 'ok') { ST.ls[P] = { t: v.text, ok: 1 }; m.className = 'loM ok'; m.innerHTML = '<div>💛 這句話很溫暖！</div><button class="big b3" id="loGo">🎤 說給 ' + esc(petName()) + ' 聽 ➜</button>'; return; }
    FAIL[P]++; m.className = 'loM no'; m.innerHTML = '<div>💡 ' + v.msg + '</div>' + (v.text && v.n >= 2 && (v.st === 'ask' || FAIL[P] >= 2) ? '<button class="big b4" id="loAsk">🔒 就用這一句，請老師看 ➜</button><small>老師同意以後，同學才看得到。</small>' : ''); }

  /* ③ 說給牠聽：只錄音、不打分數（只看有沒有把整句說完）*/
  var J = null, NEED = 0, TRY = 0;
  function job0() { var o = ST.ls[P], n = 'g_' + ST.ch.pet.replace(/ /g, '_'); return { n: 0, key: 7, t: '🎤 把這句話說給 ' + esc(petName()) + ' 聽', W: function (el) { frame(el, o); }, zh: o.t ? '' : fullZh(o), say: function (box, cb) { sayFull(o, box, cb); }, en: fullEn(o), add: { ls: 1, k: o.k || 0 },
      refs: o.t ? ['last/au/' + n + '.mp3'] : ['last/au/' + n + '.mp3', 'last/au/l' + o.k + '.mp3'], more: o.t ? o.t.split(' ').length * .22 : 0, b0: 1, b1: .4, back: function () { ST.lr[P] = 0; pick(P); } }; }
  function rec(j) { stopSay(); arr2(); BZ = 0; HEARD = 0; TRY = 0; if (!j && !ST.ls[P]) { pick(P); return; } J = j || job0(); $('#lrT').innerHTML = title(J.t); petPic($('#lrP'), J.b0); J.W($('#lrFr')); $('#lrZ').textContent = J.zh; FXH.stop(); steps(1); scr('lrec');
    if (RC.nomic || !REC.supported()) { $('#lrB').innerHTML = '<div class="rmsg">🎤 這台平板不能錄音。沒關係，看著牠，把這句話大聲說出來！</div><button class="big b3" id="lrN">✅ 我說完了 ➜</button>'; $('#lrN').onclick = function () { next(-1); }; return; }
    NEED = 0; J.refs.forEach(function (u) { try { REC.ref(u, function (f) { if (f) NEED += f.vd; }); } catch (e) {} });
    btns(0); setTimeout(listen, ms(350)); }
  function steps(n) { ['lr1', 'lrS', 'lr2'].forEach(function (id, i) { var e = document.getElementById(id); e.className = 'rs' + (i + 1 < n ? ' ok' : i + 1 === n ? ' on' : ''); }); }
  function btns(on) { $('#lrB').innerHTML = '<div class="row2"><button class="big b4" id="lrL">🔊 ' + (HEARD ? '再聽一次' : '先聽') + '</button><button class="big' + (on ? ' glow' : '') + '" id="lrG"' + (on ? '' : ' disabled') + '>🎤 開始錄音</button></div>' + (J.back ? '<div class="lsk"><button id="lrBk">⬅ 換一句</button></div>' : ''); $('#lrL').onclick = listen; $('#lrG').onclick = start; if (J.back) $('#lrBk').onclick = function () { stopSay(); J.back(); }; }
  /* 先聽 ➜ 跟著唸一次（不錄音）➜ 才能錄 */
  function listen() { if (BZ) return; var j = J, first = !HEARD, b = $('#lrL'); if (b) b.classList.add('pl'); steps(1);
    j.say($('#lrFr'), function () { if (b) b.classList.remove('pl'); if (j !== J || !document.querySelector('#lrec.on')) return; if (!first) { steps(3); return; } HEARD = 1; steps(2); var w = window.__SHADOWFAST || window.__LASTFAST ? 0 : 1;
      $('#lrB').innerHTML = '<div class="rshad"><b>🗣 換你跟著唸一次</b><small>（還沒錄音）</small></div>'; if (!w) { steps(3); btns(1); return; } j.say($('#lrFr'), function () { setTimeout(function () { if (j !== J || !document.querySelector('#lrec.on') || BZ) return; steps(3); btns(1); }, 900); }); }); }
  function start() { if (BZ) return; BZ = 1; stopSay(); KEEP = 1; $('#lrB').innerHTML = '<div class="rmsg">🎤 麥克風打開中…</div>'; REC.open(function (e) { if (e) { BZ = 0; $('#lrB').innerHTML = '<div class="rmsg">🎤 麥克風打不開</div><div class="row2"><button class="big b2" id="lrA">🔁 再試一次</button><button class="big b4" id="lrN">⏭ 不錄音，下一步</button></div>'; $('#lrA').onclick = start; $('#lrN').onclick = function () { next(-1); }; return; }
      $('#lrB').innerHTML = '<div class="lrm"><span class="lrmi">🎤</span><span class="lrmv"><i id="lrv"></i></span><button class="big b3" id="lrE">⏹ 說完了</button></div>'; $('#lrE').onclick = stop; var sum = 0; FXH.go(function () { return .15; });
      var lv = 0; FXH.level = function () { return lv; };
      REC.start(function (v) { lv = v; var l = document.getElementById('lrv'); if (l) l.style.width = Math.round(v * 100) + '%'; if (v > .2) { sum += 1; setBlur($('#lrP'), Math.max(J.b1 + .04, J.b0 - (J.b0 - J.b1) * sum / 24)); } }, stop, { max: 16000, sil: 2600 }); }); }
  /* 有沒有把整句說完：說話的長度（有聲音的地方）跟示範比，不到一半 ＝ 只說了一部分 ➜ 請再說一次 */
  function whole(r) { var f = null; try { f = REC.feat(r.pcm, r.sr); } catch (e) {} var need = NEED + (J.more || 0); if (!f) return 0; return need > .4 ? f.vd / need : 1; }
  function stop() { if (BZ !== 1) return; BZ = 2; FXH.level = function () { return 0; }; $('#lrB').innerHTML = '<div class="rmsg think">💛 ' + esc(petName()) + ' 在聽…</div>'; REC.stop(function (r) { var q = REC.score(r, null, { text: J.en.replace(/[“”]/g, '').replace(/’/g, "'"), skip: [], foils: [] }), w; BZ = 0;
      if (!q || q.silent) { FXH.stop(); setBlur($('#lrP'), J.b0); btns(1); $('#lrB').insertAdjacentHTML('afterbegin', '<div class="rmsg">🙉 沒有聽到聲音。靠近一點，再說一次！</div>'); return; }
      TRY++; w = whole(r); if (URL1) try { URL.revokeObjectURL(URL1); } catch (e) {} URL1 = REC.wav(r); window.__LRW = w;
      if (w < .5 && TRY < 3) { FXH.stop(); setBlur($('#lrP'), J.b0); $('#lrB').innerHTML = '<div class="rmsg">👂 ' + esc(petName()) + ' 只聽到一部分。再說一次，<b>把整句說完</b>！</div><div class="row2"><button class="big glow" id="lrG">🎤 再說一次</button>' + (TRY > 1 ? '<button class="big b4" id="lrN">就用這一次 ➜</button>' : '') + '</div>'; $('#lrG').onclick = start; if (TRY > 1) $('#lrN').onclick = function () { save(r); done(2); }; return; }
      save(r); done(w < .5 ? 2 : 1); }); }
  function save(r) { var id = ST.ids[P], a = ''; try { a = R85.enc(r, 112000); } catch (e) {} if (!okId(id) || !a || !(window.LDB && LDB.on())) return; var o = { a: a, en: J.en, t: Date.now() }; for (var k in J.add) o[k] = J.add[k]; try { LDB.must('PUT', 'rooms/9' + id.slice(0, 3) + '/r2a/' + id + '/' + J.key, o, 40); } catch (e) {} }
  /* v：1 整句說完｜2 只有一部分 */
  function done(v) { if (!J.n) ST.lr[P] = 1; if (window.LTASK) LTASK.rec(J.n, v); snap(); setBlur($('#lrP'), J.b1); FXH.burst(); steps(4); var nx = window.LTASK ? '➜ ' + LTASK.nextName() : people() === 2 && !ST.lr[1 - P] ? '➡ 換 ' + esc(nmOf(1 - P)) + ' 選一句' : '📸 看 ' + esc(petName()) + ' 的照片 ➜';
    $('#lrB').innerHTML = '<div class="lsd">💛 ' + esc(petName()) + ' 聽到了！</div><div class="row2"><button class="big b4" id="lrM">▶ 聽我說的</button><button class="big b4" id="lrR">🔁 再錄一次</button><button class="big b3" id="lrN">' + nx + '</button></div>';
    $('#lrM').onclick = mine; $('#lrR').onclick = function () { HEARD = 1; TRY = 0; rec2(); }; $('#lrN').onclick = function () { next(); }; setTimeout(function () { if (document.querySelector('#lrec.on') && $('#lrM')) mine(); }, ms(500)); }
  function rec2() { stopSay(); BZ = 0; setBlur($('#lrP'), J.b0); FXH.stop(); steps(3); btns(1); }
  function mine() { if (!URL1) return; stopSay(); AU.onended = null; AU.onerror = null; AU.src = URL1; try { var p = AU.play(); if (p && p.catch) p.catch(function () {}); } catch (e) {} }
  /* v ＝ -1：沒有麥克風，自己說過了 */
  function next(v) { stopSay(); FXH.stop(); arr2(); if (!J.n) ST.lr[P] = 1; if (v && window.LTASK) LTASK.rec(J.n, v); snap(); if (window.LTASK && !LTASK.done(P)) { LTASK.run(); return; } leave(); }
  /* 這個人全部做完 ➜ 換另一個人；都做完 ➜ 📸 照片 */
  function leave() { stopSay(); snap(); var p = todo(); if (p >= 0) { begin(p); return; } KEEP = 0; try { REC.close(); } catch (e) {} artGo(); snap(); }

  /* 💛 愛心從麥克風飛到寵物身上；聲音愈大愈多 */
  var FXH = (function () { var c = document.getElementById('lrC'), x = c.getContext('2d'), L = [], on = 0, raf = 0, last = 0, acc = 0, o = { level: function () { return 0; } }, SP = null;
    function sp() { if (SP) return SP; SP = ['#FF7DB8', '#FFD54A', '#FF9A9A'].map(function (col) { var k = document.createElement('canvas'); k.width = k.height = 64; var g = k.getContext('2d'); g.translate(32, 34); g.shadowColor = col; g.shadowBlur = 12; g.fillStyle = col; g.beginPath(); g.moveTo(0, 16); g.bezierCurveTo(-26, -4, -16, -24, 0, -10); g.bezierCurveTo(16, -24, 26, -4, 0, 16); g.fill(); return k; }); return SP; }
    function size() { var r = c.getBoundingClientRect(), d = Math.min(1.5, window.devicePixelRatio || 1); if (c.width !== Math.round(r.width * d)) { c.width = Math.round(r.width * d); c.height = Math.round(r.height * d); } return d; }
    function f(t) { raf = 0; var d = size(), W = c.width, H = c.height, dt = Math.min(.05, (t - last) / 1000 || .016); last = t; x.clearRect(0, 0, W, H); acc += dt * (on ? 2 + o.level() * 26 : 0); while (on && acc > 1) { acc--; L.push({ t: 0, s: .5 + Math.random() * .6, y: Math.random(), k: Math.floor(Math.random() * 3), v: .7 + Math.random() * .5 }); }
      L = L.filter(function (p) { p.t += dt * p.v; if (p.t >= 1) return false; var X, Y, a; if (p.b) { X = W * .5 + Math.cos(p.a) * p.r * p.t * W * .5; Y = H * .5 + Math.sin(p.a) * p.r * p.t * H * .7 + p.t * p.t * H * .25; a = 1 - p.t; } else { X = W * (.02 + .48 * p.t); Y = H * (.86 - .4 * p.t - Math.sin(p.t * 3.1) * (.1 + .3 * p.y)); a = Math.min(1, p.t * 6, (1 - p.t) * 5); } x.globalAlpha = a; var s = 34 * d * p.s * (1 + .3 * p.t); x.drawImage(sp()[p.k], X - s / 2, Y - s / 2, s, s); return true; }); x.globalAlpha = 1;
      if (on || L.length) raf = requestAnimationFrame(f); }
    function run() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(f); } }
    o.go = function () { on = 1; run(); }; o.stop = function () { on = 0; L = []; run(); }; o.burst = function () { on = 0; for (var i = 0; i < 46; i++) L.push({ b: 1, t: 0, a: Math.random() * 6.28, r: .4 + Math.random() * .7, s: .5 + Math.random() * .8, k: i % 3, v: .4 + Math.random() * .35 }); run(); }; return o; })();

  /* ── 接上原本的流程：6 句都錄完 ➜ 最後一句 ➜ 📸 照片 ── */
  var _cl = REC.close; REC.close = function () { if (KEEP || (document.querySelector('#rec.on') && ST.ch && ST.ch.pet && !RC.fix && !RC.nomic && todo() >= 0)) return; return _cl.apply(this, arguments); };   /* 麥克風不要關（iPad 再開一次會再問一次）*/
  var _ag = window.artGo; window.artGo = function () { var p = todo(); if (p >= 0) { begin(p); return; } return _ag.apply(this, arguments); };
  var _tg = window.typeGo; window.typeGo = function () { ST.ls = [null, null]; ST.lr = [0, 0]; ST.lx = [null, null]; FAIL = [0, 0]; return _tg.apply(this, arguments); };
  var _rs = window.recShow; window.recShow = function (s) { var r = _rs.apply(this, arguments), b = document.querySelector('#rres .big.b3'); if (b && /📸/.test(b.textContent) && todo() >= 0) b.textContent = '💛 最後一句：對 ' + petName() + ' 說的話 ➜'; return r; };
  addEventListener('pagehide', function () { KEEP = 0; });
  function clean(i) { arr2(); var o = ST.ls[i]; return !o ? null : o.t ? { t: String(o.t).slice(0, 120), z: ownUnits(String(o.t).slice(0, 120)).map(function (u) { return u[1]; }), ok: o.ok ? 1 : 0 } : { k: o.k }; }
  window.LS150 = { pairs: function (i) { var o = clean(i); return o ? wOf(o).map(function (u) { return [u[0], u[1] || '']; }) : null; }, of: function (i) { var o = clean(i); if (o) { o.en = fullEn(o); o.rec = ST.lr[i] ? 1 : 0; if (window.LTASK) o.x = LTASK.of(i); } return o; }, work: function () { var m = {}, n = 0; ST.ids.forEach(function (id, i) { var o = clean(i); if (o && okId(id)) { m[id] = o; n = 1; } }); return n ? m : null; },
    left: function (o) { var n = o.mode === 2 ? 2 : 1, L = window.LTASK ? (o.lx || []).map(function (x) { return x && x.d; }) : o.lr || []; for (var i = 0; i < n; i++) if (!L[i]) return 1; return 0; }, pick: pick,
    k: { P: function () { return P; }, set: function (p) { P = p; }, mk: mk, units: units, title: title, petPic: petPic, phUrl: function () { return window.R85 && R85.phUrl ? R85.phUrl(ST.ch, ST.seed) : ''; }, setBlur: setBlur, petName: petName, nmOf: nmOf, okId: okId, ms: ms, stopSay: stopSay, playF: playF, wordUrl: wordUrl, saySen: saySen, rec: rec, pick: pick, leave: leave, snap: snap, people: people, seen: function (k) { return !!SEEN[P + ':' + k]; }, qa: $$ }, todo: todo, en: fullEn, zh: fullZh, units: units, all: ALL };
  /* 📜 寫短文以前的規則：多一條 */
  try { RULES.R.story.splice(3, 0, ['💛', '最後一句：<b>對寵物說心裡的話</b>', '看完故事 ➜ 小測驗 ➜ 錄音，會算「用心程度」']); } catch (e) {}
})();
