/* review2/_secret.js — 🧩 句子 的 秘密（2026-12-10 第九十七次；ES5，iPad 舊 Safari 也 能 跑）
 * 資料 ＝ window.SSD（review2/_secret_build.js 產生）；語音 ＝ SSAUD（ss/）＋ STAUD（st/，寫 短文 的 句子）。
 * 動畫：🔒 永久原則 10（唸完 才 能 下一頁、逐字 中文＋整句 中文、〔⏸〕〔🔁〕〔🐢〕、唸到 哪 亮到 哪）。
 * 遊戲：12 個（第 12 個 ＝ 大廳 的 25 題 闖關）；每 題 答對／答錯 一頁（綠底 答錯頁、逐字 中文、唸、〔🔁 唸 2 次〕）；成績 g4gm_r2-s1…s11（m:'g'）。 */
(function () {
  var D = window.SSD, $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); };
  var ls = function (k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } };
  var shuf = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  var pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
  function show(id) { $$('.scr').forEach(function (s) { s.classList.toggle('on', s.id === id); }); }
  window.SSshow = show;
  /* ══ 聲音 ══ */
  var akey = function (s) { return String(s).replace(/[’]/g, "'").replace(/[=＝≠➜→⇒…＿_　]+/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase(); };
  var AU = null, AUT = 0, RATE = 1, SAYGEN = 0, SAYN = null;   /* 2026-12-29 老師緊急：SAYN ＝ 現在這一句唸完要做的事（解鎖下一題…）；學生點單字 ➜ 唸完那個字再接著做，不會卡住 */
  function hush() { SAYGEN++; SAYN = null; clearTimeout(AUT); if (AU) { try { AU.pause(); } catch (e) {} AU = null; } try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {} $$('.now').forEach(function (e) { e.classList.remove('now'); }); }
  window.sayStop = hush;
  function find(t) { var k = akey(t); if (window.SSAUD && SSAUD[k]) return ['ss/' + SSAUD[k][0], SSAUD[k][1]]; if (window.STAUD && STAUD[k]) return ['st/' + STAUD[k][0], STAUD[k][1]]; return null; }
  /* 唸 一句：hl ＝ 這 一句 的 字 格子（照 字母 多少 分 時間，唸到 哪 亮到 哪）*/
  function say(t, done, hl) {
    hush(); var g = SAYGEN, f = find(t), fin = function () { if (g !== SAYGEN) return; clearTimeout(AUT); SAYN = null; (hl || []).forEach(function (e) { e.classList.remove('now'); }); if (done) { var d = done; done = null; d(); } };
    SAYN = done || null; var dur = f ? f[1] / RATE : Math.max(1.2, t.length * 0.075) / RATE;
    if (hl && hl.length) { var L = hl.map(function (e) { var b = e.querySelector('b'); return Math.max(2, (b ? b.textContent : e.textContent).replace(/[^A-Za-z]/g, '').length + 1); }), tot = L.reduce(function (a, b) { return a + b; }, 0), acc = 0;
      hl.forEach(function (e, i) { var st = acc / tot * dur * 0.92 * 1000; acc += L[i]; setTimeout(function () { if (g !== SAYGEN) return; hl.forEach(function (x) { x.classList.remove('now'); }); e.classList.add('now'); }, st + 60); }); }
    AUT = setTimeout(fin, dur * 1000 + 2200);   /* 平板 擋 聲音 也 會 往下 走 */
    if (f) { try { AU = new Audio(f[0]); AU.playbackRate = RATE; AU.onended = function () { setTimeout(fin, 120); }; var p = AU.play(); if (p && p.catch) p.catch(function () {}); } catch (e) { } return; }
    try { var u = new SpeechSynthesisUtterance(t); u.lang = 'en-US'; u.rate = 0.85 * RATE; u.onend = function () { setTimeout(fin, 120); }; speechSynthesis.speak(u); } catch (e) { }
  }
  window.SSsay = say;
  /* ══ 句子 → 字 格子 ══ w ＝ [英文, 中文, 類 s／b／v／h／'', 小 尾巴 s] */
  var TAG = { s: '🧠 主詞', b: '＝ 是（be 動詞）', v: '動作（動詞）', h: '幫手' };
  function wd(w, i, o) { o = o || {}; var en = esc(w[0]).replace(/'/g, '’'); if (w[3]) en = en.replace(/s$/, '<span class="tail">s</span>');
    return '<span class="wd ' + (o.nc ? '' : (w[2] || '')) + (o.gap && o.gap.indexOf(i) >= 0 ? ' gap' : '') + '" data-i="' + i + '">' + (o.tag && w[2] && !o.nc ? '<em class="tg">' + TAG[w[2]] + '</em>' : '') + '<b>' + en + '</b><i>' + esc(w[1]) + '</i></span>'; }
  function sen(W, o) { o = o || {}; return '<div class="sen' + (o.cls ? ' ' + o.cls : '') + '">' + W.map(function (w, i) { return wd(w, i, o); }).join('') + (o.p ? '<span class="pd">' + o.p + '</span>' : '') + '</div>'; }
  window.SSsen = sen;
  function enOf(W) { return W.map(function (w) { return w[0]; }).join(' ').replace(/ ’/g, '’').replace(/ '/g, "'"); }
  /* ══ 🎬 動畫 ══ */
  var A = { i: 0, gen: 0, pause: false, held: null, seen: JSON.parse(ls('r2ss_seen') || '{}') };
  function T(f, ms) { var g = A.gen, left = ms * (RATE < 1 ? 1.3 : 1), tick = function () { if (g !== A.gen) return; if (A.pause) { setTimeout(tick, 150); return; } left -= 150; if (left <= 0) f(); else setTimeout(tick, 150); }; setTimeout(tick, 150); }
  /* 2026-12-10 第九十八次（老師 第 3 點）：寫 短文 前 一定 先 看 動畫 ＝ secret.html?ani=1&back=1：第 1～12 段、〔🧩 選單〕藏起來（不能 跳過）*/
  var BACK98 = /[?&]back=1/.test(location.search) && /[?&]ani=1/.test(location.search);
  if (BACK98) { var h98 = document.getElementById('aH'); if (h98) h98.style.display = 'none'; }
  function scene(i) {
    A.gen++; hush(); A.i = i; A.pause = false; $('#aP').classList.remove('on'); $('#aP').textContent = '⏸ 暫停';
    var S = D.scenes[i], st = $('#stage'), nx = $('#aN'); st.innerHTML = ''; nx.disabled = true; nx.classList.remove('glow');
    $('#aT').textContent = S.t; $('#aDots').innerHTML = D.scenes.map(function (x, k) { return '<i class="' + (k < i ? 'd' : k === i ? 'n' : '') + '"></i>'; }).join('');
    $('#aQ').hidden = true; $('#aF').disabled = false;
    $('#aB').disabled = i === 0; nx.textContent = (BACK98 && i >= 11) ? '✍️ 回去 寫 短文 ➜' : i === D.scenes.length - 1 ? '🎮 去 玩 遊戲 ➜' : '▶ 下一頁';   /* 第九十八次：從 寫 短文 來 ＝ 看完 第 12 段 回去 寫 */
    var steps = S.my ? myScene() : S.steps, k = 0, g = A.gen;
    (function run() { if (g !== A.gen) return; if (k >= steps.length) { done99(S); return; }
      var s = steps[k++]; if (s.clr) st.innerHTML = '';
      var bt = null; if (s.h != null) { bt = document.createElement('div'); bt.className = 'beat'; bt.innerHTML = s.h.replace(/\{\{WAR:([^}]*)\}\}/g, function (m, c) { return WAR(c); }); st.appendChild(bt); fit(); }
      (s.act || []).forEach(function (a) { $$(a[0]).forEach(function (e) { if (a[1]) a[1].split(' ').forEach(function (c) { e.classList.add(c); }); if (a[2]) a[2].split(' ').forEach(function (c) { e.classList.remove(c); }); }); });
      if (s.say) { var hl = (bt || st).querySelectorAll(s.sel || '.sen .wd'); hl = [].slice.call(hl);
        var go = function () { if (g !== A.gen) return; if (A.pause) { A.held = go; return; } say(s.say, function () { if (g !== A.gen) return; T(run, s.w || 500); }, hl); }; A.cur = go; go(); }
      else T(run, s.w || 1200); })();
  }
  /* 🎬 我 的 短文 三色 秀：寫 短文 的 句子（沒有 ＝ 範例）一句 一句 上色＋唸 */
  function myScene() { var L = myStory(), o = [{ h: '<div class="lead">🎬 <span class="k">' + (L.mine ? '我 的 短文' : '範例 短文') + '</span>：一句 一句 看 顏色、跟著 說</div>', w: 1400 }];
    L.forEach(function (q) { o.push({ h: sen(q.W, { tag: 1, p: (/[.?!]$/.exec(q.en || '') || [''])[0] }) + (q.zh ? '<div class="zz">' + esc(q.zh) + '</div>' : ''), say: q.en }); });
    o.push({ h: '<div class="lead">👏 <span class="bl">🧠 主詞</span> ＋ <span class="gd">＝ 是</span>／<span class="gr">動作</span>：你 的 短文 每 一句 都 是 完整 的 戰士！</div>', w: 2500 }); return o; }
  function fit() { var st = $('#stage'); st.style.zoom = ''; var z = 1; while ((st.scrollHeight > st.clientHeight + 2 || st.scrollWidth > st.clientWidth + 2) && z > 0.5) { z -= 0.06; st.style.zoom = z; } }
  addEventListener('resize', function () { if ($('#ani').classList.contains('on')) fit(); });
  $('#aP').onclick = function () { A.pause = !A.pause; this.classList.toggle('on', A.pause); this.textContent = A.pause ? '▶ 繼續' : '⏸ 暫停';
    if (A.pause) { if (AU) try { AU.pause(); } catch (e) {} try { speechSynthesis.pause(); } catch (e) {} } else { if (AU) { var p = AU.play(); if (p && p.catch) p.catch(function () {}); } try { speechSynthesis.resume(); } catch (e) {} if (A.held) { var f = A.held; A.held = null; f(); } } };
  $('#aR').onclick = function () { scene(A.i); };
  $('#aS').onclick = function () { RATE = RATE < 1 ? 1 : 0.75; this.classList.toggle('on', RATE < 1); };
  $('#aB').onclick = function () { if (A.i > 0) scene(A.i - 1); };
  $('#aN').onclick = function () { if (this.disabled) return; if (BACK98 && A.i >= 11) { A.gen++; hush(); location.href = 'story.html?res=1'; return; } if (A.i < D.scenes.length - 1) scene(A.i + 1); else { A.gen++; hush(); hub(); } };
  $('#aH').onclick = function () { A.gen++; hush(); hub(); };
  /* 點 動畫 裡 的 英文 字 ＝ 唸 那 個 字 */
  document.addEventListener('click', function (e) { var w = e.target.closest && e.target.closest('#stage .wd,#fb .gls .gw'); if (!w) return; var b = w.querySelector('b'); if (!b) return; var t = b.textContent.trim();
    if (!/[A-Za-z]/.test(t) || /^[’']/.test(t)) return; var an = $('#ani').classList.contains('on'), nx = SAYN; if (A.pause === false && an) return;
    if (an) { if (nx) A.held = A.cur;   /* 暫停中點單字 ➜ 按〔▶ 繼續〕那一句從頭唸 */ try { speechSynthesis.resume(); } catch (x) {} say(t.replace(/[.,!?]+$/, ''), function () { AU = null; }); } else say(t.replace(/[.,!?]+$/, ''), nx); w.classList.add('tap'); setTimeout(function () { w.classList.remove('tap'); }, 700); });
  /* ══ 2026-12-10 第九十九次（老師 1-1、1-4）：▶ 自動 播放、⚡ 全部 出來、📝 隨堂 練習 ══ */
  A.auto = ls('r2ss_auto') === '1'; $('#aA').classList.toggle('on', A.auto); $('#aA').textContent = A.auto ? '⏹ 停止 自動' : '▶ 自動 播放';
  function done99(S) { A.seen[S.id] = 1; ls('r2ss_seen', JSON.stringify(A.seen)); var nx = $('#aN'); nx.disabled = false; nx.classList.add('glow'); $('#aF').disabled = true;
    $('#aQ').hidden = !QZ[S.id];
    if (A.auto && !(BACK98 && A.i >= 11) && A.i < D.scenes.length - 1) { var g = A.gen; setTimeout(function () { if (g !== A.gen || !A.auto || $('#qzb') || A.pause) return; scene(A.i + 1); }, 2200); } }
  $('#aA').onclick = function () { A.auto = !A.auto; ls('r2ss_auto', A.auto ? '1' : '0'); this.classList.toggle('on', A.auto); this.textContent = A.auto ? '⏹ 停止 自動' : '▶ 自動 播放';
    if (A.auto && !$('#aN').disabled && A.i < D.scenes.length - 1 && !(BACK98 && A.i >= 11)) scene(A.i + 1); };
  /* ⚡ 全部 出來：這 一段 每 一步 一次 出現（不 唸、不 等），可以 直接 下一頁 */
  $('#aF').onclick = function () { if (this.disabled) return; A.gen++; hush(); var S = D.scenes[A.i], steps = S.my ? myScene() : S.steps, st = $('#stage'); st.innerHTML = '';
    steps.forEach(function (s) { if (s.h != null) { var bt = document.createElement('div'); bt.className = 'beat'; bt.innerHTML = s.h.replace(/\{\{WAR:([^}]*)\}\}/g, function (m, c) { return WAR(c); }); st.appendChild(bt); }
      (s.act || []).forEach(function (a) { $$(a[0]).forEach(function (e) { if (a[1]) a[1].split(' ').forEach(function (c) { e.classList.add(c); }); if (a[2]) a[2].split(' ').forEach(function (c) { e.classList.remove(c); }); }); }); });
    fit(); done99(S); };
  /* 📝 隨堂 練習：每 一段 2 題（每 次 句子 不 一樣）；點 字 或 選 答案；答對 ＝ 上 顏色＋唸；錯 2 次 ＝ 給 答案 */
  var P3 = function () { var P = D.pool; return [].concat(P.name, P.pnm, P.col, P.have, P.lk, P.like, D.story).filter(function (q) { return q.W.length === 3; }); };
  /* who：s ＝ 主詞、b ＝ be 動詞、v ＝ 真正 的 動作、V ＝ 動詞（是 或 動作；can 句 ＝ can、run 都 算）*/
  var hit = function (who, w) { return who === 'V' ? (w[2] === 'b' || w[2] === 'v' || w[2] === 'h') : w[2] === who; };
  var tap = function (who, src) { return function () { var L = (src ? src() : P3()).filter(function (q) { return q.W.some(function (w) { return hit(who, w); }); }), q = pick(L), ans = [];
    q.W.forEach(function (w, i) { if (hit(who, w)) ans.push(i); });
    return { q: q, ans: ans, ask: who === 's' ? '👆 點 出 <span class="bl">🧠 主詞（誰？）</span>' : who === 'b' ? '👆 點 出 <span class="gd">＝ 是（be 動詞）</span>' : who === 'v' ? '👆 點 出 <span class="gr">真正 的 動作</span>' : '👆 點 出 <span class="gr">❤️ 動詞（是？做 什麼？）</span>' }; }; };
    var bvQ = function () { var q = pick(P3()), be = q.W.some(function (w) { return w[2] === 'b'; }); return { q: q, o: ['＝ 是（be 動詞）', '動作（一般 動詞）'], a: be ? 0 : 1, ask: '❤️ 這 一句 的 動詞 是 哪 一種？', show: 1 }; };
  var missQ = function () { var q = pick(P3()), cut = Math.random() < .5 ? 0 : 1; return { q: q, gap: [cut], o: ['🧠 頭（主詞）', '❤️ 心臟（動詞）'], a: cut, ask: '🤔 這 一句 少 了 什麼？' }; };
  var likeQ = function () { var L = [].concat(D.pool.lk, D.pool.like), q = pick(L), ans = q.W[1][0]; return { q: q, gap: [1], o: ['like', 'likes'], a: ans === 'likes' ? 1 : 0, ask: '✏️ 空格 要 填 哪 一個？', show: 1 }; };
  var nounQ = function () { var q = pick(D.nouns), en = q.en, o = q.k === '1' ? [en, en.replace(/^a /, '') + 's'] : q.k === '2' ? [en, /^two /.test(en) ? en.replace(/s$/, '') : en.replace(/s$/, '')] : [en, en + 's'];
    return { nq: q, o: o, a: 0, ask: '📦 「' + esc(q.W[0][1]) + '」英文 是？' }; };
  var cnQ = tap('v', function () { return D.pool.cn; });
  var QZ = { s1: [tap('s'), tap('V')], s2: [tap('s'), tap('V')], s3: [missQ, missQ], s4: [tap('V'), tap('s')], s5: [tap('s'), tap('V')], s6: [tap('b'), bvQ], s7: [tap('b'), bvQ],
    s8: [tap('v', function () { return [].concat(D.pool.have, D.pool.lk, D.pool.like); }), bvQ], s9: [bvQ, tap('V')], s10: [likeQ, likeQ], s11: [cnQ, cnQ], s12: [nounQ, nounQ] };
  $('#aQ').onclick = function () { var S = D.scenes[A.i], L = QZ[S.id]; if (!L) return; A.gen++; hush(); var k = 0, right = 0;
    var box = document.createElement('div'); box.id = 'qzb'; document.body.appendChild(box);
    var close = function () { hush(); box.remove(); $('#aN').disabled = false; };
    (function one() { if (k >= L.length) { box.innerHTML = '<div class="qc"><h2>📝 隨堂 練習 完成！</h2><div class="qa">' + (right === L.length ? '🌟 全部 答對！' : '答對 ' + right + ' ／ ' + L.length + ' 題') + '</div><div class="qn"><button id="qzA">🔁 再 練 一次</button><button id="qzN">▶ 下一頁</button></div></div>';
        box.querySelector('#qzA').onclick = function () { k = 0; right = 0; one(); }; box.querySelector('#qzN').onclick = function () { close(); $('#aN').click(); }; return; }
      var Q = L[k](), q = Q.q, tries = 0, p = q ? (/[.?!]$/.exec(q.en) || [''])[0] : '', firstOk = true;
      var reveal = function (ok) { var tg = box.querySelector('.qs'); if (q) tg.innerHTML = sen(q.W, { tag: 1, p: p }) + '<div class="zz">' + esc(q.zh) + '</div>'; else tg.innerHTML = sen(Q.nq.W, {}) ;
        var r = box.querySelector('.qr'); r.className = 'qr ' + (ok ? 'ok' : 'no'); r.innerHTML = ok ? '✅ 答對 了！' : '💡 答案 在 這裡：跟著 唸 一次';
        if (ok && firstOk) right++; say(q ? q.en : Q.nq.en, null, [].slice.call(box.querySelectorAll('.qs .wd'))); box.querySelector('.qn').hidden = false; };
      box.innerHTML = '<div class="qc"><h2>📝 隨堂 練習 ' + (k + 1) + ' ／ ' + L.length + '</h2><div class="qa">' + Q.ask + '</div><div class="qs">' +
        (q ? sen(q.W.map(function (w) { return [w[0], w[1], Q.show ? w[2] : '', w[3]]; }), { gap: Q.gap, p: p }) + (Q.show || Q.gap ? '<div class="zz">' + esc(q.zh) + '</div>' : '') : '<div class="zz" style="font-size:clamp(40px,7vh,70px)">' + esc(Q.nq.W[0][1]) + '</div>') + '</div>' +
        (Q.o ? '<div class="qo">' + Q.o.map(function (o, j) { return '<button data-j="' + j + '">' + esc(o) + '</button>'; }).join('') + '</div>' : '') +
        '<div class="qr"></div><div class="qn" hidden><button id="qzX" class="qx">✖ 離開</button><button id="qzG">▶ 下一題</button></div></div>';
      box.querySelector('#qzG').onclick = function () { k++; one(); }; box.querySelector('#qzX').onclick = close;
      if (Q.o) [].forEach.call(box.querySelectorAll('.qo button'), function (b) { b.onclick = function () { if (!box.querySelector('.qn').hidden) return; var ok = +b.getAttribute('data-j') === Q.a; b.classList.add(ok ? 'ok' : 'no');
        if (ok) { reveal(true); return; } tries++; firstOk = false; if (tries >= 2) { box.querySelectorAll('.qo button')[Q.a].classList.add('ok'); reveal(false); } else { var r = box.querySelector('.qr'); r.className = 'qr no'; r.textContent = '❌ 再 想 一次'; } }; });
      else [].forEach.call(box.querySelectorAll('.qs .wd'), function (w) { w.onclick = function (e) { e.stopPropagation(); if (!box.querySelector('.qn').hidden) return; var i = +w.getAttribute('data-i');
        if (Q.ans.indexOf(i) >= 0) { w.classList.add('hit'); reveal(true); return; } w.classList.add('miss'); setTimeout(function () { w.classList.remove('miss'); }, 450); tries++; firstOk = false;
        if (tries >= 2) reveal(false); else { var r = box.querySelector('.qr'); r.className = 'qr no'; r.textContent = '❌ 再 想 一次'; } }; });
    })(); };
  /* ══ 大廳 ══ */
  function hub() { show('hub'); $$('.gc[data-g]').forEach(function (c) { var g = c.getAttribute('data-g'), b = ls('r2ss_best_' + g); var e = c.querySelector('.gbest'); if (e) e.textContent = b ? '🏆 ' + b : ''; }); }
  window.SShub = hub;
  $('#goAni').onclick = function () { show('ani'); scene(0); };
  /* ══ 🎮 遊戲 共用 ══ */
  var G = null;
  /* 2026-12-24 第一百四十九次（兩人 一台）：🏅 背 我 的 短文 一個 一個 來。?as=號碼 ＝ 這 一次 算 誰 的（只 在 這 一頁，不 改 登入 的 人）；兩個 人 ＝ 大廳 記 的 r2pair（今天）*/
  var PAIR = (function () { try { var o = JSON.parse(localStorage.getItem('r2pair') || 'null'), d = new Date(Date.now() + 8 * 36e5); return o && o.b && o.d === d.getUTCFullYear() + '-' + (d.getUTCMonth() + 1) + '-' + d.getUTCDate() ? [o.a, o.b] : null; } catch (e) { return null; } })();
  var AS = (/[?&]as=(4\d{4})/.exec(location.search) || [])[1]; if (AS && PAIR && PAIR.indexOf(AS) >= 0) { window.SCID = AS; window.scAskWho = function () {};   /* 不 問「請問 這是您嗎」*/ try { sessionStorage.setItem('sc_ok', AS); setTimeout(function () { var w = document.getElementById('scwho'); if (w) w.classList.remove('on'); }, 60); addEventListener('pagehide', function () { try { sessionStorage.setItem('sc_ok', PAIR[0]); } catch (e) {} }); } catch (e) {} if (typeof scBar === 'function') try { scBar(); } catch (e) {} } else AS = '';
  function mate() { var u = me(); return AS && PAIR ? (PAIR[0] === u ? PAIR[1] : PAIR[0]) : ''; }
  function rcOk(id) { try { return !!JSON.parse(localStorage.getItem('r2rc:' + id) || '{}').d1; } catch (e) { return false; } }
  function me() { return window.SCID && /^\d{5}$/.test(String(SCID)) ? String(SCID) : ''; }
  /* 第九十九次：背誦 總驗收 用 */
  function today() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function rcGet() { try { return JSON.parse(localStorage.getItem('r2rc:' + (me() || 'x')) || '{}'); } catch (e) { return {}; } }
  function rcSet(o) { try { localStorage.setItem('r2rc:' + (me() || 'x'), JSON.stringify(o)); } catch (e) {} var u = me(); try { if (/^4\d{4}$/.test(u) && window.LDB && LDB.on() && LDB.must) LDB.must('PUT', 'rooms/9' + u.slice(0, 3) + '/r2rc/' + u, o, 20); } catch (e) {} }   /* 第一百五十次：雲端也記，換平板不用再背一次 */
  function petPhoto() { var L = myStory(), m = null; L.some(function (q) { m = /^I have (?:an? |two |three )?(.+?)s?\.?$/i.exec(String(q.en).replace(/’/g, "'")); return !!m; });
    if (!m) return ''; var k = m[1].toLowerCase(), P = D.ph || {}; return P[k] ? 'ph/' + P[k] : P[k + 's'] ? 'ph/' + P[k + 's'] : ''; }
  function startGame(id) {
    var def = GAMES[id]; if (!def) return; hush();
    if (def.link) { location.href = def.link; return; }
    G = { id: id, def: def, n: def.n || 8, k: 0, ok: 0, res: [], wrong: [], t0: Date.now(), qs: def.make(def.n || 8) };
    if (!G.qs.length) { alert('這 台 平板 不能 玩 這 個 遊戲'); return; }
    show('game'); $('#gT').textContent = def.ic + ' ' + def.nm;
    var cd = document.createElement('div'); cd.className = 'cdown'; document.body.appendChild(cd); var n = 3;
    (function c() { if (n === 0) { cd.textContent = 'GO!'; setTimeout(function () { cd.remove(); next(); }, 450); return; } cd.textContent = n--; setTimeout(c, 650); })();
  }
  window.SSstart = startGame;
  var TMR = null;
  function next() {
    if (G.k >= G.qs.length) { end(); return; }
    var q = G.qs[G.k]; $('#gN').textContent = '第 ' + (G.k + 1) + ' ／ ' + G.qs.length + ' 題'; $('#gS').textContent = '✅ ' + G.ok;
    var gd = q.__g ? GAMES[q.__g] : G.def;   /* 第一百零四次：🏁 25 題 闖關 ＝ 每 一題 用 自己 那 個 遊戲 的 玩法 */
    $('#gA').innerHTML = (q.__g ? '<b style="color:#FFD54A">' + gd.ic + ' ' + esc(gd.nm) + '</b>　' : '') + gd.ask; var st = $('#gst'); st.innerHTML = ''; st.style.zoom = '';
    G.done = false; G.qt = Date.now(); window.__cur = q;   /* 量測 用 */
    gd.play(q, st, function (ok, you) { answer(ok, you); });
    var z = 1; while (st.scrollHeight > st.clientHeight + 2 && z > 0.55) { z -= 0.07; st.style.zoom = z; }
    var lim = (gd.sec || 20) * 1000, t0 = Date.now(), bar = $('#gTm'); clearInterval(TMR);
    if (gd.sec === 0) { bar.style.transform = 'scaleX(1)'; return; }
    TMR = setInterval(function () { if (G.done) { clearInterval(TMR); return; } var r = 1 - (Date.now() - t0) / lim; bar.style.transform = 'scaleX(' + Math.max(0, r) + ')'; if (r <= 0) { clearInterval(TMR); answer(false, '⏰ 時間 到'); } }, 100);
  }
  function rep2() { return ls('fbrep2') === '1'; }
  function answer(ok, you) {
    if (G.done) return; G.done = true; clearInterval(TMR); hush(); var q = G.qs[G.k];
    G.res.push([ok ? 1 : 0, 0, Math.round((Date.now() - G.qt) / 1000), 0, ok ? 1 : 0, G.k]); if (ok) G.ok++; else G.wrong.push(q); if (window.SSLV) try { SSLV.ans(ok); } catch (e) {}
    var fb = $('#fb'), W = q.W, en = q.en || enOf(W);
    fb.className = 'on' + (ok ? ' okp' : '');
    fb.innerHTML = '<div class="fh">' + (ok ? '🎉 答對 了！' : '💡 正確 答案') + '</div>' + (ok || !you ? '' : '<div class="yx">你 的 答案：<s>' + esc(you) + '</s></div>') +
      '<div class="gls">' + W.map(function (w) { var en2 = esc(w[0]).replace(/'/g, '’'); if (w[3]) en2 = en2.replace(/s$/, '<span class="tail">s</span>'); return '<span class="gw ' + (q.nc ? '' : (w[2] || '')) + '"><b>' + en2 + '</b><i>' + esc(w[1]) + '</i></span>'; }).join('') + '</div>' +
      (q.zh ? '<div class="zz">' + esc(q.zh) + '</div>' : '') + (q.why ? '<div class="fy">' + q.why + '</div>' : '') +
      '<div class="fbb"><button class="cb" id="fbS">🔊 再 聽</button><button class="cb' + (rep2() ? ' on' : '') + '" id="fbR">🔁 唸 2 次</button><button class="cb nx" id="fbN" disabled>▶ 下一題</button></div>';
    var cells = [].slice.call(fb.querySelectorAll('.gls .gw')), nb = $('#fbN'), times = 0;
    var rd = function () { times++; say(en, function () { if (!ok && rep2() && times < 2) { setTimeout(rd, 500); return; } nb.disabled = false; nb.classList.add('glow'); }, cells); };
    setTimeout(rd, 300);
    $('#fbS').onclick = function () { say(en, function () { nb.disabled = false; }, cells); };
    $('#fbR').onclick = function () { var on = !rep2(); ls('fbrep2', on ? '1' : ''); this.classList.toggle('on', on); };
    nb.onclick = function () { if (nb.disabled) return; hush(); fb.className = ''; G.k++; next(); };
  }
  /* 2026-12-10 第一百零三次 ⑤：送 成績 拆 出來（⚡ 現場任務 時間 到 ＝ 答了 幾題 就 送 幾題，SSforce）*/
  function sendG(sc, sec) { if (!G || G.sent) return false; var u = me(), id = G.id, RC13 = id === '13' || id === '14'; if (!u || typeof scQAdd !== 'function' || (typeof scLive === 'function' && !scLive()) || !G.res.length) return false;
    try { scQAdd({ id: u, set: 'g' + (window.SCG === 3 ? 3 : 4) + 'gm_r2-s' + id, name: '🧩 句子 的 秘密｜' + G.def.nm + (RC13 ? (id === '14' ? '・第 2 次（隔天）' : '・第 1 次（馬上）') : ''), m: 'g', part: G.res.length < G.qs.length ? G.qs.length : 0, qs: G.res, raw: sc, fix: 0, mp: 0, mw: 0, sec: sec, src: window.SCSRC, dev: window.SCDEV, u: u + 's' + id + Date.now().toString(36), t: Date.now() }); G.sent = 1; if (typeof scFlush === 'function') scFlush(); return true; } catch (e) { return false; } }
  window.SSforce = function () { if (!G || G.sent || G.ended) return false; clearInterval(TMR); hush(); G.done = true; $('#fb').className = ''; var n = G.res.length; G.ended = 1; if (!n) return false; sendG(Math.round(G.ok / n * 100), Math.round((Date.now() - G.t0) / 1000)); return true; };
  window.SScur = function () { return G; };
  window.__SSG = { start: function (id) { startGame(id); }, G: function () { return G; }, end: function () { end(); }, ans: function (ok) { answer(ok, ok ? '' : 'She'); } };   /* 量測 用（score/_verify_l3.js）*/
  function end() {
    G.ended = 1; if (window.SSLV) try { SSLV.end(); } catch (e) {}
    var RC13 = G.id === '13' || G.id === '14'; if (RC13) { var rc0 = rcGet(); if (!rc0.d1) rc0.d1 = today(); if (G.id === '14') rc0.d2 = today(); rcSet(rc0); }   /* 第九十九次 背誦 總驗收 */
    var id = G.id, tot = G.qs.length, sc = RC13 && G.rcs && G.rcs.length ? Math.round(G.rcs.reduce(function (a, b) { return a + b; }, 0) / G.rcs.length) : Math.round(G.ok / tot * 100), last = ls('r2ss_last_' + id), best = +(ls('r2ss_best_' + id) || 0), sec = Math.round((Date.now() - G.t0) / 1000);
    ls('r2ss_last_' + id, sc); if (sc > best) ls('r2ss_best_' + id, sc);
    var rc = sendG(sc, sec) ? '📝 記進 成績 了' : '（沒有 登入：沒有 記 成績）';
    show('end'); var stars = sc >= 90 ? 3 : sc >= 70 ? 2 : 1;
    $('#endc').innerHTML = '<div class="rcn">' + rc + '</div><div class="stars">' + [0, 1, 2].map(function (k) { return k < stars ? '⭐' : '☆'; }).join('') + '</div>' +
      '<div class="bigs">' + G.def.ic + ' 答對 ' + G.ok + ' ／ ' + tot + '　💯 ' + sc + '</div>' + (last != null ? '<div class="cmp">上一次 ' + last + ' ➜ 這一次 ' + sc + (sc > +last ? '　🚀 進步 了！' : '') + '</div>' : '') +
      (G.wrong.length ? '<div class="lead" style="font-size:clamp(20px,2.8vh,28px)">📒 錯 的 句子：每 一句 聽 3 次</div><div class="wl">' + G.wrong.map(function (q, k) { return '<div><span>' + esc((q.en || enOf(q.W)).replace(/'/g, '’')) + '</span><button data-w="' + k + '">🔊</button></div>'; }).join('') + '</div>' : '<div class="lead">🎉 全部 答對！</div>') +
      '<div class="fbb"><button class="big2" id="again"' + (G.wrong.length ? ' disabled' : '') + '>🔁 再 玩 一次</button><button class="big2 b2" id="tohub">🧩 回 遊戲 選單</button></div>';
    /* 2026-12-18 第一百二十六次：🎧 錯題 每 一句 聽 3 次（score/_l3.js）才 解鎖〔再 玩 一次〕；⚡ 現場任務（_ss_live.js）跑 同 一份 ＝ 自動 有。沒有 L3（舊 頁）＝ 照舊 每 句 按 一次 */
    if (G.wrong.length && window.L3 && $('.wl')) { var wq = G.wrong.slice(), rows = $$('.wl > div');
      L3.run({ host: $('.wl'), items: rows.map(function (d, k) { var q = wq[k]; return { el: d, btn: d.querySelector('button'), ms: 12000, say: function (done) { say(q.en || enOf(q.W), done); } }; }),
        lock: [$('#again')], noteBefore: $('#endc .fbb'), stop: function () { hush(); }, onOpen: function () { var ag = $('#again'); if (ag) ag.disabled = false; } }); }
    else { var heard = {}; $$('.wl button').forEach(function (b) { b.onclick = function () { var q = G.wrong[+b.getAttribute('data-w')]; say(q.en || enOf(q.W)); heard[b.getAttribute('data-w')] = 1; b.classList.add('hd'); if (Object.keys(heard).length >= G.wrong.length) $('#again').disabled = false; }; }); }
    /* 第一百四十九次：🏅 背 完 ➜ 大大 的 下一步（兩人 一台：先 換 另 一位；都 背 完 ➜ 🗺 回 任務 地圖）*/
    if (RC13 && !(window.SSLV && window.SSLV.on)) { var mt = mate(), nxB = mt && !rcOk(mt), a9 = document.createElement('a'); a9.className = 'rcnx'; a9.id = 'rcnx'; a9.href = nxB ? 'secret.html?g=13&as=' + mt : 'index.html';
      a9.innerHTML = nxB ? (PAIR[1] === mt ? '🅱 ' : '🅰 ') + '換 ' + mt + ' 背 ▶' : '🗺 回 任務 地圖 ➜ 🔓 下一個 任務'; $('#endc').insertBefore(a9, $('#endc .fbb')); }
    $('#again').onclick = function () { if (window.L3) try { L3.stop(1); } catch (e) {} startGame(id); }; $('#tohub').onclick = function () { if (window.L3) try { L3.stop(1); } catch (e) {} hush(); hub(); };
  }
  $('#gH').onclick = function () { clearInterval(TMR); hush(); if (G) G.done = true; $('#fb').className = ''; hub(); };
  /* ── 拖 拉（手指／滑鼠）：拖 到 .drop；放 到 有 字 的 格子 ＝ 兩個 交換（🔒 7）── */
  function drag(root, onDrop) {   /* #gst 每 一題 都 一樣：舊 的 題目 的 拖拉 先 拿掉（不然 上一題 也 會 判）*/
    if (root.__dg) root.removeEventListener('pointerdown', root.__dg);
    root.addEventListener('pointerdown', root.__dg = function (e) {
      var c = e.target.closest('.chip'); if (!c || G.done) return; e.preventDefault(); var r = c.getBoundingClientRect(), fl = c.cloneNode(true); fl.classList.add('fly'); fl.style.left = r.left + 'px'; fl.style.top = r.top + 'px'; fl.style.width = r.width + 'px';
      document.body.appendChild(fl); c.classList.add('dragging'); var dx = e.clientX - r.left, dy = e.clientY - r.top, hov = null, moved = false;
      var mv = function (ev) { moved = true; fl.style.left = (ev.clientX - dx) + 'px'; fl.style.top = (ev.clientY - dy) + 'px'; fl.style.display = 'none'; var t = document.elementFromPoint(ev.clientX, ev.clientY); fl.style.display = ''; t = t && t.closest('.drop');
        if (hov && hov !== t) hov.classList.remove('hov'); hov = t; if (t) t.classList.add('hov'); };
      var up = function (ev) { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); fl.remove(); c.classList.remove('dragging'); if (hov) hov.classList.remove('hov');
        if (!moved) { onDrop(c, null, true); return; } if (hov) onDrop(c, hov, false); };
      addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up); });
  }
  /* 把 字塊 放進 格子（格子 有 字 ＝ 交換）*/
  function putIn(c, slot, tray) { var old = slot.querySelector('.chip'), from = c.parentNode; if (old === c) return; slot.appendChild(c); if (old) { if (from && from.classList.contains('drop') && from !== tray) from.appendChild(old); else tray.appendChild(old); } }
  function chip(t, k) { return '<span class="chip" data-k="' + esc(k) + '">' + esc(t).replace(/'/g, '’') + '</span>'; }
  var WAR = function (cls) { return '<svg class="war ' + (cls || '') + '" viewBox="0 0 120 150"><defs><linearGradient id="arm" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#C9D3EA"/><stop offset="1" stop-color="#6E7A99"/></linearGradient></defs>' +
    '<path d="M60 4 L66 14 L54 14Z" fill="#FFD24A"/><circle class="hd" cx="60" cy="30" r="17" fill="#3A4A78" stroke="#9CCBFF" stroke-width="3"/><rect x="50" y="26" width="20" height="5" rx="2" fill="#0B1026"/>' +
    '<path d="M34 52 Q60 44 86 52 L82 106 Q60 114 38 106Z" fill="url(#arm)" stroke="#4A5578" stroke-width="2"/><path class="ht" d="M60 92 C46 82 44 70 52 66 C56 64 59 66 60 70 C61 66 64 64 68 66 C76 70 74 82 60 92Z" fill="#5A2030"/>' +
    '<rect x="22" y="54" width="10" height="44" rx="5" fill="#8B97B8"/><rect x="88" y="54" width="10" height="44" rx="5" fill="#8B97B8"/><rect x="96" y="20" width="5" height="70" rx="2" fill="#FFE07A"/><rect x="90" y="84" width="17" height="5" rx="2" fill="#B07A00"/>' +
    '<rect x="42" y="108" width="12" height="36" rx="5" fill="#6E7A99"/><rect x="66" y="108" width="12" height="36" rx="5" fill="#6E7A99"/></svg>'; };
  window.SSWAR = WAR;
  /* ══ 12 個 遊戲 ══ */
  var P = D.pool, ALL = [].concat(P.name, P.have, P.pnm, P.col, P.lk, P.cn);
  var mix = function (n, srcs) { var o = [], L = srcs.map(shuf); for (var i = 0; o.length < n; i++) { var a = L[i % L.length]; if (a.length) o.push(a.shift()); if (i > 400) break; } return shuf(o); };
  var std = function (n) { return mix(n, [P.name, P.have, P.pnm, P.col, P.lk, P.cn]); };
  var si = function (W) { for (var i = 0; i < W.length; i++) if (W[i][2] === 's') return i; return -1; };
  var vi = function (W) { for (var i = 0; i < W.length; i++) if (W[i][2] === 'v' || W[i][2] === 'b') return i; return -1; };
  /* 🎯 第 2 步（老師 2026-12-10：二選一 猜 對 的 機會 太 大）：選 對 了 還要 點 出「為什麼」那 一個 字 才 算 答對
     （二選一 猜 對 1/2 ➜ 兩 步 都 猜 對 1/6～1/8；Treagust 1988 兩 段式 診斷 題 的 想法）*/
  function step2(st, q, msg, good, fin, first) { var W = q.W;
    st.innerHTML = '<div class="s2h">✅ 第 1 步 對 了！<b>第 2 步：</b>' + msg + '</div>' + sen(W.map(function (w) { return [w[0], w[1], '', w[3]]; }), { cls: 's2s' });
    $('#gA').innerHTML = '🎯 ' + msg;
    st.querySelectorAll('.s2s .wd').forEach(function (e) { e.onclick = function (ev) { ev.stopPropagation(); if (G.done) return; var i = +e.getAttribute('data-i'), ok = good.indexOf(i) >= 0; e.classList.add(ok ? 'ok2' : 'no2');
      setTimeout(function () { fin(ok, first + '，第 2 步 點 了「' + W[i][0].replace(/'/g, '’') + '」'); }, 350); }; }); }
  var GAMES = {
    /* 1 戰士 甦醒：把 頭、心臟 拖 進 戰士 */
    1: { ic: '🧠❤️', nm: '戰士 甦醒', ask: '把 <b style="color:#8CC3FF">🧠 頭（主詞）</b>和 <b style="color:#7CF0B0">❤️ 心臟（動詞）</b>拖 進 戰士', sec: 25, make: std,
      play: function (q, st, fin) { var W = q.W, s = si(W), hs = []; W.forEach(function (w, i) { if (w[2] === 'v' || w[2] === 'b' || w[2] === 'h') hs.push(i); });
        var heart = hs.map(function (i) { return W[i][0]; }).join(' ').replace(/ ’/g, '’'), rest = W.filter(function (w, i) { return i !== s && hs.indexOf(i) < 0; }).map(function (w) { return w[0]; }).join(' ');
        st.innerHTML = '<div class="wbx">' + WAR('h0 v0') + '<div style="display:flex;flex-direction:column;gap:14px"><div class="slot lb drop" data-s="h"><em>🧠 頭</em></div><div class="slot lb drop" data-s="v"><em>❤️ 心臟</em></div></div></div>' +
          '<div class="tray drop" data-s="t">' + shuf([chip(W[s][0], 'h'), chip(heart, 'v'), chip(rest, 'x')]).join('') + '</div>';
        var tray = st.querySelector('.tray');
        drag(st, function (c, slot, tap) { if (tap) { var e = st.querySelector('.slot[data-s="h"]:not(:has(.chip))') || st.querySelector('.slot[data-s="v"]:not(:has(.chip))'); if (c.parentNode === tray && e) putIn(c, e, tray); else if (c.parentNode !== tray) tray.appendChild(c); }
          else if (slot === tray) tray.appendChild(c); else putIn(c, slot, tray);
          var h = st.querySelector('.slot[data-s="h"] .chip'), v = st.querySelector('.slot[data-s="v"] .chip'), war = st.querySelector('.war');
          war.classList.toggle('hon', !!h); war.classList.toggle('h0', !h); war.classList.toggle('von', !!v); war.classList.toggle('v0', !v);
          if (h && v) { var ok = h.getAttribute('data-k') === 'h' && v.getAttribute('data-k') === 'v'; if (ok) { war.classList.add('up'); setTimeout(function () { fin(true); }, 900); } else fin(false, '頭 ＝ ' + h.textContent + '、心臟 ＝ ' + v.textContent); } }); },
      why: '🧠 頭 ＝ 主詞（誰？）　❤️ 心臟 ＝ 動詞（是 什麼？做 什麼？）' },
    /* 2 三色 魔法 刷 */
    2: { ic: '🎨', nm: '三色 魔法 刷', ask: '選 刷子 ➜ 點 字：<b style="color:#8CC3FF">藍 ＝ 主詞</b>　<b style="color:#FF8A80">紅 ＝ 是（be 動詞）</b>　<b style="color:#FFB199">橘紅 ＝ 動作</b>', sec: 30, make: std,
      play: function (q, st, fin) { var W = q.W, cur = 's';
        st.innerHTML = '<div class="brush"><button class="bs on" data-c="s">🖌 藍 主詞</button><button class="bb" data-c="b">🖌 紅 ＝ 是</button><button class="bv" data-c="v">🖌 橘紅 動作</button><button class="b0" data-c="">🧽 擦掉</button></div>' +
          '<div class="paint">' + sen(W.map(function (w) { return [w[0], w[1], w[2] === 'h' ? 'h' : '', w[3]]; })) + '</div><button class="big2 b3" id="pOk">✔ 完成</button>';
        st.querySelectorAll('.brush button').forEach(function (b) { b.onclick = function () { cur = b.getAttribute('data-c'); st.querySelectorAll('.brush button').forEach(function (x) { x.classList.toggle('on', x === b); }); }; });
        st.querySelectorAll('.paint .wd').forEach(function (e) { e.onclick = function (ev) { ev.stopPropagation(); if (W[+e.getAttribute('data-i')][2] === 'h') return; e.className = 'wd ' + cur; say(W[+e.getAttribute('data-i')][0]); }; });
        st.querySelector('#pOk').onclick = function () { var ok = true, bad = []; st.querySelectorAll('.paint .wd').forEach(function (e) { var i = +e.getAttribute('data-i'), want = W[i][2] === 'h' ? 'h' : (W[i][2] || ''), got = (e.className.match(/\b(s|b|v|h)\b/) || [, ''])[1]; if (want !== got) { ok = false; bad.push(W[i][0]); } }); fin(ok, ok ? '' : '這 幾 個 字 顏色 不對：' + bad.join('、')); }; },
      why: '主詞 藍、be 動詞（is、’s ＝ 是）紅、動作（have、likes、run）橘紅；can ＝ 🤝 幫手' },
    /* 3 等號 還是 箭頭 */
    3: { ic: '⚖️', nm: '是 還是 動作', ask: '句子 飛 過來 了！是 <b style="color:#FF8A80">＝ 是（be 動詞）</b>　還是 <b style="color:#FFB199">動作</b>？（再 點 出 那 一個 字）', sec: 22, make: std,
      play: function (q, st, fin) { var be = q.W.some(function (w) { return w[2] === 'b'; });
        st.innerHTML = '<div class="lane"><div class="sen" id="fly">' + q.W.map(function (w, i) { return wd([w[0], w[1], '', w[3]], i); }).join('') + '</div></div><div class="gates"><button class="gate eq" data-g="b">＝ 是<small>be 動詞</small></button><button class="gate ar" data-g="v">做<small>動作（做 什麼）</small></button></div>';
        var f = st.querySelector('#fly'); f.animate([{ transform: 'translate(100vw,-50%)' }, { transform: 'translate(-110%,-50%)' }], { duration: 12000, easing: 'linear', fill: 'forwards' });
        say(q.en || enOf(q.W));
        st.querySelectorAll('.gate').forEach(function (g) { g.onclick = function () { var ok = (g.getAttribute('data-g') === 'b') === be, t = g.textContent.slice(0, 1); if (!ok) { fin(false, t); return; }
          var gi = []; q.W.forEach(function (w, i) { if (w[2] === (be ? 'b' : 'v')) gi.push(i); });
          step2(st, q, be ? '點 那 一個 <b style="color:#FF8A80">＝（是）</b>的 字' : '點 真正 的 <b style="color:#FFB199">動作</b>（做 什麼）', gi, fin, '選 ' + t); }; }); },
      why: 'is、’s ＝ 是（等號 ＝）；have、likes、can run ＝ 做 什麼 ＝ 動作' },
    /* 4 少了 什麼 */
    4: { ic: '🔍', nm: '少了 什麼？', ask: '句子 少了 一塊！點 對 的 那 一塊 補 上', sec: 20, make: std,
      play: function (q, st, fin) { var W = q.W, s = si(W), v = vi(W), miss = Math.random() < .5 ? s : v, ans = W[miss][0];
        var ops = miss === s ? [ans].concat(shuf(['likes', 'is', 'have', 'can']).filter(function (x) { return x !== ans; }).slice(0, 3)) : [ans].concat(shuf(['My', 'He', 'I', 'a', 'His']).filter(function (x) { return x !== ans; }).slice(0, 3));
        if (miss === v && W[v][0] === '’s') ops = ['’s', 'He', 'a', 'likes'];
        st.innerHTML = '<div class="lead">' + (miss === s ? '🧠 少了 頭（誰？）' : '❤️ 少了 心臟（是 什麼／做 什麼？）') + '</div>' + sen(W, { gap: [miss] }) + '<div class="opts">' + shuf(ops).map(function (o) { return '<button class="op" data-o="' + esc(o) + '">' + esc(o).replace(/'/g, '’') + '</button>'; }).join('') + '</div>';
        st.querySelectorAll('.op').forEach(function (b) { b.onclick = function () { var ok = b.getAttribute('data-o') === ans; b.classList.add(ok ? 'ok' : 'no'); setTimeout(function () { fin(ok, b.textContent); }, 350); }; }); },
      why: '句子 一定 要 有 🧠 頭（主詞）和 ❤️ 心臟（動詞）' },
    /* 5 完整 句 閘門 */
    5: { ic: '🚦', nm: '完整 句 閘門', ask: '完整 的 句子 ＝ <b style="color:#7CF0B0">🟢 放行</b>；少 了 頭 或 心臟 ＝ <b style="color:#FF8A8A">🔴 擋下</b>（再 說 出 為什麼）', sec: 20, make: function (n) { return std(n).map(function (q, k) { var c = Object.create(q); c.cut = k % 2 ? (Math.random() < .5 ? 's' : 'v') : ''; return c; }); },
      play: function (q, st, fin) { var W = q.W, cut = q.cut ? (q.cut === 's' ? si(W) : vi(W)) : -1, show = W.filter(function (w, i) { return i !== cut; });
        st.innerHTML = '<div class="lane"><div class="sen" id="fly">' + show.map(function (w, i) { return wd([w[0], w[1], '', w[3]], i); }).join('') + '</div></div><div class="gates"><button class="gate go" data-g="1">🟢 放行<small>完整</small></button><button class="gate st" data-g="0">🔴 擋下<small>少 了 頭／心臟</small></button></div>';
        st.querySelector('#fly').animate([{ transform: 'translate(100vw,-50%)' }, { transform: 'translate(-110%,-50%)' }], { duration: 10000, easing: 'linear', fill: 'forwards' });
        st.querySelectorAll('.gate').forEach(function (g) { g.onclick = function () { var ok = (g.getAttribute('data-g') === '1') === (cut < 0), t = g.textContent.slice(0, 4); if (!ok) { fin(false, t); return; }
          if (cut < 0) { var hv = []; q.W.forEach(function (w, i) { if (w[2] === 'b' || w[2] === 'v') hv.push(i); }); step2(st, q, '點 這 句 的 <b style="color:#7CF0B0">❤️ 心臟（動詞）</b>', hv, fin, '選 ' + t); return; }
          st.innerHTML = '<div class="s2h">✅ 第 1 步 對 了！<b>第 2 步：</b>少 了 什麼？</div>' + sen(show.map(function (w) { return [w[0], w[1], '', w[3]]; })) + '<div class="opts"><button class="op" data-o="s">🧠 少 了 頭<small>主詞（誰？）</small></button><button class="op" data-o="v">❤️ 少 了 心臟<small>動詞（是／做 什麼？）</small></button></div>';
          $('#gA').innerHTML = '🎯 少 了 🧠 頭 還是 ❤️ 心臟？';
          st.querySelectorAll('.op').forEach(function (b) { b.onclick = function () { var ok2 = b.getAttribute('data-o') === q.cut; b.classList.add(ok2 ? 'ok' : 'no'); setTimeout(function () { fin(ok2, '擋下，第 2 步 選「' + b.firstChild.textContent + '」'); }, 350); }; }); }; }); },
      why: '完整 的 句子 ＝ 🧠 頭 ＋ ❤️ 心臟 都 在' },
    /* 6 句子 工廠 */
    6: { ic: '🧩', nm: '句子 工廠', ask: '把 字塊 拖 進 格子，排 成 句子（格子 裡 的 字 可以 拖 來 交換）', sec: 35, make: std,
      play: function (q, st, fin) { var W = q.W, parts = W.map(function (w) { return w[0]; }), sh;
        do { sh = shuf(parts.map(function (p, i) { return i; })); } while (sh.every(function (x, i) { return x === i; }) && parts.length > 1);
        st.innerHTML = '<div class="tray" style="gap:8px">' + parts.map(function (p, i) { return '<div class="slot drop" data-n="' + i + '"></div>'; }).join('') + '<span class="lead" style="align-self:center">.</span></div><div class="tray drop" id="ftray">' + sh.map(function (i) { return chip(parts[i], i); }).join('') + '</div>';
        var tray = st.querySelector('#ftray');
        drag(st, function (c, slot, tap) { if (tap) { var e = [].slice.call(st.querySelectorAll('.slot')).filter(function (x) { return !x.querySelector('.chip'); })[0]; if (c.parentNode === tray && e) putIn(c, e, tray); else if (c.parentNode !== tray) tray.appendChild(c); }
          else if (slot === tray) tray.appendChild(c); else putIn(c, slot, tray);
          var S = [].slice.call(st.querySelectorAll('.slot')); if (S.every(function (x) { return x.querySelector('.chip'); })) { var got = S.map(function (x) { return x.querySelector('.chip').textContent; }); var ok = got.join(' ') === parts.join(' ').replace(/'/g, '’'); setTimeout(function () { fin(ok, got.join(' ')); }, 300); } }); },
      why: '英文 的 順序：🧠 主詞 ➜ ❤️ 動詞 ➜ 後面 的 字' },
    /* 7 is 還是 likes */
    7: { ic: '🪄', nm: 'is、have、likes、can', ask: '空格 要 放 哪 一個？', sec: 20, make: function (n) { return mix(n, [P.name, P.have, P.pnm, P.lk, P.cn, P.colF]); },
      play: function (q, st, fin) { var W = q.W, i = W[1][2] === 'h' ? 1 : vi(W), ans = W[i][0];
        st.innerHTML = sen(W, { gap: [i] }) + '<div class="opts">' + ['is', 'have', 'likes', 'can'].map(function (o) { return '<button class="op" data-o="' + o + '">' + o + '<small>' + { is: '是 ＝', have: '養、有 ➜', likes: '喜歡 ➜', can: '會 🤝' }[o] + '</small></button>'; }).join('') + '</div>';
        st.querySelectorAll('.op').forEach(function (b) { b.onclick = function () { var ok = b.getAttribute('data-o') === ans; b.classList.add(ok ? 'ok' : 'no'); setTimeout(function () { fin(ok, b.getAttribute('data-o')); }, 350); }; }); },
      why: '名字、顏色 ➜ is；養 寵物 ➜ have；喜歡 ➜ likes；會 做 ➜ can ＋ 動作' },
    /* 8 小 尾巴 s */
    8: { ic: '🐾', nm: '小 尾巴 s', ask: '要 不要 加 小 尾巴 <b style="color:#FF8A8A">s</b>？（再 點 出 為什麼）', sec: 22, make: function (n) { return mix(n, [P.lk, P.like]); },
      play: function (q, st, fin) { var W = q.W, i = vi(W), ans = W[i][0];
        st.innerHTML = sen(W, { gap: [i] }) + '<div class="opts"><button class="op" data-o="like">like</button><button class="op" data-o="likes">like<span class="tail">s</span></button></div>';
        st.querySelectorAll('.op').forEach(function (b) { b.onclick = function () { var o = b.getAttribute('data-o'), ok = o === ans; b.classList.add(ok ? 'ok' : 'no'); setTimeout(function () { if (!ok) { fin(false, o); return; }
          step2(st, q, '是 哪 一個 字 決定 ' + (ans === 'likes' ? '要 加' : '不 加') + ' 小 尾巴 <b style="color:#FF8A8A">s</b>？點 它', [si(W)], fin, '選 ' + o); }, 350); }; }); },
      why: 'He、She ＋ 動作 ➜ 加 小 尾巴 s（He likes）；I、We ➜ 不 加（I like）' },
    /* 9 一個 還是 很多 */
    9: { ic: '🐟', nm: '一個 還是 很多', ask: '把 字塊 拖 進 對 的 籃子', sec: 15, make: function (n) { return shuf(D.nouns).slice(0, n); },
      play: function (q, st, fin) {
        st.innerHTML = '<div class="tray">' + chip(q.W[0][0], q.k) + '</div><div class="baskets"><div class="bk drop" data-b="1"><b>☝️ 一個</b><small>a ___（a cat）</small></div><div class="bk drop" data-b="2"><b>✌️ 很多個 ＋s</b><small>balls</small></div><div class="bk drop" data-b="3"><b>🐟 一樣 不 變</b><small>a fish ➜ two fish</small></div></div>';
        say(q.W[0][0]);
        drag(st, function (c, slot) { if (!slot || !slot.classList.contains('bk')) return; slot.appendChild(c); var ok = slot.getAttribute('data-b') === q.k; fin(ok, slot.querySelector('b').textContent); }); },
      why: '' },
    /* 10 ⚡ 字 一個 一個 消失 接力（2026-12-10 第九十九次 老師 E：取代 記憶 翻牌）
       整句 唸 一次 ➜ 每 一回 藏 一個 字（＿）➜ 學生 大聲 說 整句 ➜〔🗣 說 完 了〕➜ 全部 藏完 ➜ 最後 點 出 第一個 藏 起來 的 字 */
    10: { ic: '⚡', nm: '字 一個 一個 消失 接力', ask: '先 看 ＋ 聽，等一下 字 會 一個 一個 消失！', sec: 0, n: 6, make: function (n) { return myStory().slice(0, n); },
      play: function (q, st, fin) { var W = q.W, p = (/[.?!]$/.exec(q.en || '') || [''])[0], order = shuf(W.map(function (w, i) { return i; })), hid = [], round = 0, fire = G.fire || 0;
        var draw = function () { st.innerHTML = '<div id="mm">' + sen(W, { gap: hid, p: p }) + '</div>' + (q.zh ? '<div class="zz">' + esc(q.zh) + '</div>' : '') +
          '<div class="rly">' + W.map(function (w, i) { return '<i class="' + (i < hid.length ? 'on' : '') + '"></i>'; }).join('') + '</div>' + (fire >= 2 ? '<div class="fire">🔥 連 對 ' + fire + '</div>' : '') +
          (hid.length ? '<div class="fbb"><button class="big2 b3" id="rlyOk">🗣 我 說 完 了</button></div><div class="tbar2"><i id="rlyT"></i></div>' : ''); };
        var nextHide = function () { if (G.done) return; if (hid.length >= W.length) { ask(); return; } hid.push(order[hid.length]); round++; draw();
          $('#gA').innerHTML = '🗣 第 ' + round + ' 回：大聲 說 出 <b style="color:#FFE07A">整句</b>（藏 起來 的 字 也 要 說）';
          var T0 = Date.now(), lim = 7000 + W.length * 600, bar = st.querySelector('#rlyT'), iv = setInterval(function () { if (G.done || !bar.isConnected) { clearInterval(iv); return; } var r = 1 - (Date.now() - T0) / lim; bar.style.width = Math.max(0, r * 100) + '%'; if (r <= 0) { clearInterval(iv); nextHide(); } }, 120);
          st.querySelector('#rlyOk').onclick = function () { clearInterval(iv); nextHide(); }; };
        var ask = function () { var ans = W[order[0]][0], ops = shuf([ans].concat(shuf(D.distract.filter(function (x) { return x.toLowerCase() !== ans.toLowerCase(); })).slice(0, 3)));
          $('#gA').innerHTML = '🎯 最後 一關：<b style="color:#FFE07A">第一個 消失 的 字</b> 是 哪 一個？';
          st.querySelector('.fbb') && st.querySelector('.fbb').remove(); var t = st.querySelector('.tbar2'); if (t) t.remove();
          var o = document.createElement('div'); o.className = 'opts'; o.innerHTML = ops.map(function (x) { return '<button class="op" data-o="' + esc(x) + '">' + esc(x).replace(/'/g, '’') + '</button>'; }).join(''); st.appendChild(o);
          o.querySelectorAll('.op').forEach(function (b) { b.onclick = function () { var ok = b.getAttribute('data-o') === ans; G.fire = ok ? fire + 1 : 0; b.classList.add(ok ? 'ok' : 'no'); setTimeout(function () { fin(ok, b.getAttribute('data-o')); }, 350); }; }); };
        draw(); say(q.en, function () { setTimeout(nextHide, 700); }, [].slice.call(st.querySelectorAll('.wd'))); },
      why: '自己 的 短文：字 一個 一個 消失 也 說 得 出來 ＝ 真的 背 起來 了' },
    /* 11 三色 跟讀 擂台（錄音）*/
    11: { ic: '🎤', nm: '三色 跟讀 擂台', ask: '先 聽 ➜ 再 跟著 說（70 分 以上 ＝ 過關）', sec: 0, n: 5, make: function (n) { return window.REC && REC.supported() ? std(n) : []; },
      play: function (q, st, fin) { var en = q.en || enOf(q.W);
        st.innerHTML = sen(q.W, { tag: 1 }) + '<div class="fbb"><button class="big2 b2" id="rL">🔊 先 聽</button><button class="big2" id="rG" disabled>🎤 開始 說</button></div><div id="rR" class="lead"></div>';
        var cells = [].slice.call(st.querySelectorAll('.wd')), R = null, f = find(en);
        if (f) REC.ref(f[0], function (x) { R = x; });
        st.querySelector('#rL').onclick = function () { say(en, function () { st.querySelector('#rG').disabled = false; }, cells); };
        st.querySelector('#rG').onclick = function () { var b = this; b.disabled = true; $('#rR').innerHTML = '🎤 打開 麥克風…';
          REC.open(function (e) { if (e) { $('#rR').innerHTML = '🙉 麥克風 打不開'; fin(false, '麥克風 打不開'); return; }
            $('#rR').innerHTML = '<div class="mic">🎤</div><div class="lvl"><i id="rLv"></i></div><button class="big2 b3" id="rS">⏹ 說 好 了</button>';
            var stop = function () { var sb = $('#rS'); if (sb) sb.disabled = true; REC.stop(function (rec) { var s = REC.score(rec, R, { text: en.replace(/[’]/g, "'") }); if (s.silent) { $('#rR').innerHTML = '🙉 沒有 聽到 聲音，大聲 一點 再 說 一次'; b.disabled = false; return; }
              $('#rR').innerHTML = '🎯 ' + Math.round(s.tot) + ' 分'; setTimeout(function () { fin(s.tot >= 70, Math.round(s.tot) + ' 分（要 70 分）'); }, 900); }); };
            REC.start(function (v) { var l = document.getElementById('rLv'); if (l) l.style.width = Math.round(v * 100) + '%'; }, stop); $('#rS').onclick = stop; }); };
        setTimeout(function () { st.querySelector('#rL').click(); }, 400); },
      why: '跟著 網站 的 聲音 說：主詞 ➜ 動詞 ➜ 後面 的 字' },
    12: { ic: '📝', nm: '25 題 闖關', link: 'index.html?go=g' },
    /* 13 🏅 背誦 總驗收（2026-12-10 第九十九次：老師 B 甲、C 甲、總驗收 丙）
       一句 一句：看 英文＋中文＋照片、聽 一次 ➜〔🙈 藏 起來〕英文 變 ＿ ➜ 看 中文＋照片 說（錄音，發音 90％＋語調 10％）；
       錄音 不 限 次數、只 留 最高 分；80 分 以上 ＝ 過關。第 1 次 ＝ 送出 作品 以後 馬上（s13）、第 2 次 ＝ 隔天 以後（s14）。 */
    13: { ic: '🏅', nm: '背誦 總驗收', ask: '先 看 ＋ 聽 這 一句', sec: 0, n: 7, make: function (n) { return window.REC && REC.supported() ? myStory().slice(0, n) : []; },
      play: function (q, st, fin) { var en = q.en || enOf(q.W), p = (/[.?!]$/.exec(en) || [''])[0], best = 0, tries = 0, R = null, f = find(en), ph = petPhoto();
        if (G.k === 0) { var rc = rcGet(); G.id = rc.d1 && rc.d1 !== today() ? '14' : '13'; $('#gT').textContent = '🏅 背誦 總驗收・第 ' + (G.id === '14' ? 2 : 1) + ' 次' + (G.id === '14' ? '（隔天）' : '（馬上）'); }
        if (f) REC.ref(f[0], function (x) { R = x; });
        var pic = ph ? '<img class="rcph" src="' + ph + '" alt="">' : '';
        st.innerHTML = '<div class="rcw">' + pic + '<div class="rcs"><div id="rcS">' + sen(q.W, { tag: 1, p: p }) + '</div>' + (q.zh ? '<div class="zz">' + esc(q.zh) + '</div>' : '') + '</div></div>' +
          '<div class="fbb"><button class="big2 b2" id="rcL">🔊 再 聽</button><button class="big2 b3" id="rcH" disabled>🙈 藏 起來，換 我 說</button></div><div id="rcR" class="lead"></div>';
        var cells = function () { return [].slice.call(st.querySelectorAll('#rcS .wd')); };
        st.querySelector('#rcL').onclick = function () { say(en, function () { st.querySelector('#rcH').disabled = false; }, cells()); };
        var rec = function () { var b = st.querySelector('#rcG'); if (b) b.disabled = true; $('#rcR').innerHTML = '🎤 打開 麥克風…';
          REC.open(function (e) { if (e) { $('#rcR').innerHTML = '🙉 麥克風 打不開'; fin(false, '麥克風 打不開'); return; }
            $('#rcR').innerHTML = '<div class="mic">🎤</div><div class="lvl"><i id="rLv"></i></div><button class="big2 b3" id="rS">⏹ 說 好 了</button>';
            var stop = function () { var sb = $('#rS'); if (sb) sb.disabled = true; REC.stop(function (x) { var sc = REC.score(x, R, { text: en.replace(/[’]/g, "'") });
              if (sc.silent) { $('#rcR').innerHTML = '🙉 沒有 聽到 聲音，大聲 一點 再 說 一次' + btns(); wire(); return; }
              tries++; var v = Math.round(sc.tot); best = Math.max(best, v);
              $('#rcR').innerHTML = '🎯 這 次 <b>' + v + '</b> 分　🏆 最高 <b>' + best + '</b> 分（第 ' + tries + ' 次）' + (best >= 80 ? '　✅ 過關！' : '　（80 分 過關）') + btns(); wire(); }); };
            REC.start(function (v) { var l = document.getElementById('rLv'); if (l) l.style.width = Math.round(v * 100) + '%'; }, stop); $('#rS').onclick = stop; }); };
        var btns = function () { return '<div class="fbb"><button class="big2" id="rcG">🎤 ' + (tries ? '再 錄 一次（只 留 最高 分）' : '開始 說') + '</button>' + (tries ? '<button class="big2 b3" id="rcN">▶ 下 一句（最高 ' + best + ' 分）</button>' : '') + '</div>'; };
        var wire = function () { var g = st.querySelector('#rcG'), n = st.querySelector('#rcN'); if (g) g.onclick = rec; if (n) n.onclick = function () { G.rcs = (G.rcs || []).concat([best]); fin(best >= 80, '最高 ' + best + ' 分（80 分 過關）'); }; };
        st.querySelector('#rcH').onclick = function () { hush(); st.querySelector('#rcS').innerHTML = sen(q.W, { gap: q.W.map(function (w, i) { return i; }), p: p }); this.parentNode.remove(); $('#gA').innerHTML = '🙈 英文 藏 起來 了：看 <b style="color:#FFE07A">中文＋照片</b> 說 出 整句';
          $('#rcR').innerHTML = btns(); wire(); };
        setTimeout(function () { st.querySelector('#rcL').click(); }, 400); },
      why: '看 中文＋照片 就 說 得 出 英文 ＝ 真的 記 住 了（隔天 再 說 一次 更 記得 久）' }
  };
  /* 自己 的 短文（寫 短文 存 在 這 台：r2my:號碼）；沒有 ＝ 範例 */
  function myStory() { var u = me(), raw = null; try { raw = localStorage.getItem('r2my:' + (u || 'last'));   /* 第一百五十次：登入了就只看自己的（以前會拿到這台平板上一位同學寫的）*/ } catch (e) {}
    var L = null; try { L = raw && JSON.parse(raw); } catch (e) {} var out = [];
    if (L && L.length) L.forEach(function (en, k) { if (!k) return; var q = D.parse(en); if (q) out.push(q); });
    if (out.length >= 4) { out.mine = true; return out; } var d = D.story.slice(); d.mine = false; return d; }
  window.SSmy = myStory;
  D.parse = function (en) { var t = String(en).replace(/’/g, "'").replace(/\.$/, ''), m, Z = D.Z, z = function (x) { return Z[x.toLowerCase()] || ''; };
    if ((m = /^My name is (.+)$/.exec(t))) return { en: en, W: [['My name', '我的 名字', 's'], ['is', '是', 'b'], [m[1], m[1], '']], zh: '我的 名字 是 ' + m[1] + '。' };
    if ((m = /^I have (a |an )?(.+)$/.exec(t))) return { en: en, W: [['I', '我', 's'], ['have', '養', 'v'], [(m[1] || '') + m[2], z((m[1] || '') + m[2]) || z(m[2]), '']], zh: '我 養 ' + (z((m[1] || '') + m[2]) || z(m[2])) + '。' };
    if ((m = /^(His|Her) name is (.+)$/.exec(t))) return { en: en, W: [[m[1] + ' name', '牠的 名字', 's'], ['is', '是', 'b'], [m[2], m[2], '']], zh: '牠的 名字 是 ' + m[2] + '。' };
    if ((m = /^(He|She)'s (.+)$/.exec(t))) return { en: en, W: [[m[1], '牠', 's'], ["'s", '是', 'b'], [m[2], z(m[2]), '']], zh: '牠 是 ' + z(m[2]) + '。' };
    if ((m = /^(He|She) likes (.+)$/.exec(t))) return { en: en, W: [[m[1], '牠', 's'], ['likes', '喜歡', 'v', 1], [m[2], z(m[2]), '']], zh: '牠 喜歡 ' + z(m[2]) + '。' };
    if ((m = /^(He|She) can (.+)$/.exec(t))) return { en: en, W: [[m[1], '牠', 's'], ['can', '會', 'h'], [m[2], z(m[2]), 'v']], zh: '牠 會 ' + z(m[2]) + '。' };
    return null; };
  /* 2026-12-11 第一百零四次 老師 3(2)：「句子 的 秘密」全部 遊戲 統整 成 🏁 25 題 闖關（遊戲 1～9 每 個 抽 2～3 題、打散；
     第 10 個 要 自己 的 短文、第 11 個 要 麥克風 ＝ 不 放；成績 g?gm_r2-s15）*/
  GAMES[15] = { ic: '🏁', nm: '句子 的 秘密 25 題 闖關', ask: '', sec: 25, n: 25, make: function (n) { var ids = ['1', '2', '3', '4', '5', '6', '7', '8', '9'], o = [];
      shuf(ids).forEach(function (g, i) { var k = i < n - 2 * ids.length ? 3 : 2, L = []; try { L = GAMES[g].make(k) || []; } catch (e) {} L.slice(0, k).forEach(function (q) { var c = {}; for (var x in q) c[x] = q[x]; c.__g = g; o.push(c); }); });
      return shuf(o).slice(0, n); }, play: function () {} };
  D.gdesc[15] = '1～9 個 遊戲 混在一起，一共 25 題';
  /* 遊戲 選單 */
  $('#ggrid').innerHTML = Object.keys(GAMES).map(function (k) { var g = GAMES[k]; return '<button class="gc" data-g="' + k + '"><span class="gbest"></span><span class="gi">' + g.ic + '</span><b>' + k + '. ' + esc(g.nm) + '</b><small>' + esc(D.gdesc[k] || '') + '</small></button>'; }).join('');
  $$('.gc[data-g]').forEach(function (c) { c.onclick = function () { startGame(c.getAttribute('data-g')); }; });
  /* 第 12 個 從 大廳 來：?g=數字 直接 開 那 個 遊戲（⚡ 現場任務 用）*/
  var mg = /[?&]g=(\d+)/.exec(location.search), ma = /[?&]ani=1/.test(location.search);
  if (mg && mg[1] === '13' && AS && PAIR) { hub(); var tn9 = document.createElement('div'); tn9.id = 'rcturn'; tn9.innerHTML = '<div class="t1">👉 輪到 ' + (PAIR[1] === AS ? '🅱 ' : '🅰 ') + AS + ' 背 短文</div><div class="t2">' + (PAIR[1] === AS ? '🅰 ' : '🅱 ') + mate() + '：請 安靜 聽，等 一下 換 你 😊</div><button class="rcnx" id="rctgo">🏅 開始 背 ▶</button>'; document.body.appendChild(tn9);
    document.getElementById('rctgo').onclick = function () { tn9.remove(); startGame('13'); }; }
  else if (mg && GAMES[mg[1]]) setTimeout(function () { startGame(mg[1]); }, 300); else if (ma) { show('ani'); scene(0); } else hub();
  window.SSG = GAMES; window.SSscene = scene; window.SSA = A;
})();
