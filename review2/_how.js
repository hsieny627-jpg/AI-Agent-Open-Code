/* review2/_how.js — 2026-12-16 第一百二十一次：🎬 看懂 短文（About My Pet 怎麼 寫？）秒懂 動畫。只寫 ES5。
 * 老師：「動詞 秒懂 動畫 太 長；學生 選完 選項 還是 看不懂 句子、不會 造句 ➜ 用 最 秒懂 的 方式 講解 每 一句 是 什麼 意思、怎麼 造句；
 *        還 要 有 He is ＝ He’s、his、She’s、her、名詞；每 個 英文 字 正下方 中文＋整句 中文；看完 就 能 自己 造句；第二次 可以 選 要不要 看」。
 * 兩種 用法：
 *   how.html           ＝ 🎬 造句 版：一句 一句 ➜ ① 唸（唸到 哪 亮到 哪）② 一個 重點 小 動畫 ③ 👆 換 你 選 一個 字 ＝ 你 的 句子（選 的 字 帶 去 寫 短文）
 *   how.html?my=1      ＝ 📒 我 的 短文 複習 版（25 題 闖關 以前）：用 學生 自己 寫 的 7 句；③ 換成「👆 點 出『喜歡』的 英文 字」（確定 每 一句 都 懂 中文）
 * 聲音 只 用 寫 短文 已經 有 的 美式 語音（st/aud.js 的 STAUD）；自己 取 的 名字 沒有 語音 ＝ 只 唸 前面（跟 寫 短文 一樣）。
 * 記錄：localStorage r2how_seen ＝ 1（看完 造句 版）、r2pre ＝ 選 的 字（story.html 選 單字 頁 先 幫 他 選好，可以 改）、r2myrev:號碼 ＝ 看完 複習 版。 */
(function () {
  var D = window.HOWD, $ = function (s) { return document.querySelector(s); };
  var QS = location.search, MY = /[?&]my=1/.test(QS), BACK = /[?&]back=1/.test(QS), TO25 = /[?&]to=25/.test(QS);
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var ls = function (k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } };
  var me = function () { var id = window.SCID; if (!/^\d{5}$/.test(String(id || ''))) { try { id = JSON.parse(ls('score_id_g4') || '""'); } catch (e) { id = ''; } } return /^\d{5}$/.test(String(id || '')) ? String(id) : ''; };
  var H = { i: 0, ch: { pet: 'dog', sx: 'b', nm: 'Ken', pnm: 'Max', col: 'brown', lk: 'balls', cn: 'run' }, picked: {}, slow: 0, pause: 0, run: 0, done: {}, seen: ls('r2how_seen') === '1', tm: [] };
  window.HOW = H;
  function find(k, v) { var L = D[k] || []; for (var i = 0; i < L.length; i++) if (L[i][0] === v) return L[i]; return [v, v, '']; }
  function zh(k, v) { return find(k, v)[1]; }
  function cap(s) { return s.replace(/(^| )([a-z])/g, function (m, a, b) { return a + b.toUpperCase(); }); }
  function he() { return H.ch.sx === 'b' ? 'He' : 'She'; }
  function his() { return H.ch.sx === 'b' ? 'His' : 'Her'; }
  function sc() { return H.ch.sx === 'b' ? 'sb' : 'sg'; }
  /* 一句 ＝ 一排 字：[英文, 正下方 中文, 樣子（sb 男生 主詞／sg 女生 主詞／si 我／vb 動詞／slot 可以 換 的 字／gl 黏 在 前 一個 字）] */
  var SC = [
    { k: 'nm', n: 1, ic: '🙋', t: '先 說 我 是 誰', ask: '👆 選 你 的 名字',
      tok: function (c) { return [['My', '我的', 'si'], ['name', '名字', ''], ['is', '是', 'vb'], [c.nm, c.nm, 'slot']]; }, z: function (c) { return '我的 名字 是 ' + c.nm + '。'; },
      tip: function () { var n = String(H.ch.nm || 'Ken'); return '<span class="tp1"><b class="cap">' + esc(n.charAt(0)) + '</b>' + esc(n.slice(1)) + '</span> 名字 的 第一個 字母 ＝ <b>大寫</b>' + (MY ? '' : '　<small>（寫 短文 時 可以 打 你 自己 的 英文 名字）</small>'); }, find: ['名字', 1] },
    { k: 'pet', n: 2, ic: '🐾', t: '我 養 什麼？', ask: '👆 選 你 的 寵物',
      tok: function (c) { var p = find('pet', c.pet); return [['I', '我', 'si'], ['have', '養', 'vb'], ['a', p[3] || '一隻', ''], [c.pet, p[1], 'slot']]; }, z: function (c) { var p = find('pet', c.pet); return '我 養 ' + (p[3] || '一隻') + ' ' + p[1] + '。'; },
      tip: '<b class="hl">a</b> ＝ 一隻（一條）　<b class="hl">have</b> ＝ 養、有', find: ['養', 1] },
    { k: 'pnm', n: 3, ic: '🏷', t: '牠 叫 什麼 名字？', ask: '👆 牠 是 男生 還是 女生？', sx: 1, ask2: '👆 選 牠 的 名字',
      tok: function (c) { return [[his(), '牠的', sc()], ['name', '名字', ''], ['is', '是', 'vb'], [c.pnm, c.pnm, 'slot']]; }, z: function (c) { return '牠的 名字 是 ' + c.pnm + '。'; },
      tip: '<span class="tpx"><i>👦 男生</i><b class="sb">His</b></span><span class="tpx"><i>👧 女生</i><b class="sg">Her</b></span> 都 是「牠的」', find: ['牠的', 0] },
    { k: 'col', n: 4, ic: '🎨', t: '牠 是 什麼 顏色？', ask: '👆 選 牠 的 顏色',
      tok: function (c) { return [[he(), '牠', sc()], ['’s', '是', 'vb gl'], [c.col, zh('col', c.col), 'slot']]; }, z: function (c) { return '牠 是 ' + zh('col', c.col) + '。'; },
      tip: function () { return '<span class="eq"><b class="' + sc() + '">' + he() + '</b> <b class="vbx"><u class="fly">i</u>s</b></span> <em>＝</em> <span class="eq"><b class="' + sc() + '">' + he() + '</b><b class="vbx"><u class="ap">’</u>s</b></span>　i 不見了 ➜ 換成 <u class="ap">’</u>'; }, find: ['是', 1] },
    { k: 'lk', n: 5, ic: '❤️', t: '牠 喜歡 什麼？', ask: '👆 選 牠 喜歡 的 東西',
      tok: function (c) { return [[he(), '牠', sc()], ['likes', '喜歡', 'vb'], [c.lk, zh('lk', c.lk), 'slot']]; }, z: function (c) { return '牠 喜歡 ' + zh('lk', c.lk) + '。'; },
      tip: function () { return '<b class="' + sc() + '">' + he() + '</b> ＋ like<b class="red pulse">s</b>（要 加 <b class="red">s</b>）　東西 很多 個 也 加 s：ball<b class="red">s</b>　<small>fish、milk 不 加</small>'; }, find: ['喜歡', 1] },
    { k: 'cn', n: 6, ic: '💪', t: '牠 會 做 什麼？', ask: '👆 選 牠 會 做 的 事',
      tok: function (c) { return [[he(), '牠', sc()], ['can', '會', 'hp'], [c.cn, zh('cn', c.cn), 'slot vbs']]; }, z: function (c) { return '牠 會 ' + zh('cn', c.cn) + '。'; },
      tip: '<b class="hpx">can</b>（🤝 幫手）＋ <b class="vbt">動作</b>（動詞）＝ 會…　動作 <b>不 加 s</b>：can run ✔　<s>can runs</s> ✖', find: ['會', 1] }
  ];
  function sen(s) { return s.tok(H.ch).map(function (t, i) { return (i && !/gl/.test(t[2]) ? ' ' : '') + t[0]; }).join('') + '.'; }
  function title() { return 'About My ' + cap(H.ch.pet); }
  /* ── 聲音（唸到 哪 亮到 哪；每 一次 唸 都 有 安全 計時，iPad 擋 聲音 也 不 卡）── */
  var AU = new Audio(), AUT = null;
  function akey(s) { return String(s).replace(/[’]/g, "'").replace(/\s+/g, ' ').trim().toLowerCase(); }
  function stop() { clearTimeout(AUT); try { AU.pause(); } catch (e) {} H.tm.forEach(clearTimeout); H.tm = []; [].forEach.call(document.querySelectorAll('.hw.on'), function (e) { e.classList.remove('on'); }); }
  function say(text, els, cb) { stop(); if (window.__HOWFAST) { if (cb) H.tm.push(setTimeout(cb, 15)); return; }   /* 量測 用：不 等 聲音 */ var A = window.STAUD || {}, k = A[akey(text)], pre = null;
    if (!k) { var m = /^(My name is|His name is|Her name is)\b/.exec(text); if (m) { k = A[akey(m[1])]; pre = 3; } }
    var rate = H.slow ? 0.75 : 1, dur = (k ? k[1] : 1.2) / rate * 1000, fin = false, f = function () { if (fin) return; fin = true; clearTimeout(AUT); if (cb) cb(); };
    if (els && els.length) { var L = pre ? els.slice(0, pre) : els, tot = 0, w = L.map(function (e) { var n = Math.max(2, (e.getAttribute('data-w') || '').length); tot += n; return n; }), at = 60;
      L.forEach(function (e, i) { H.tm.push(setTimeout(function () { L.forEach(function (x) { x.classList.remove('on'); }); e.classList.add('on'); }, at)); at += dur * w[i] / tot; });
      H.tm.push(setTimeout(function () { L.forEach(function (x) { x.classList.remove('on'); }); }, dur + 250)); }
    if (!k) { AUT = setTimeout(f, 900); return; }
    AU.src = 'st/' + k[0]; AU.playbackRate = rate; AU.onended = function () { setTimeout(f, 250); }; AU.onerror = f; AUT = setTimeout(f, dur + 1800);
    try { var p = AU.play(); if (p && p.catch) p.catch(function () { /* 平板 擋 聲音 ＝ 照 時間 走 */ }); } catch (e) { } }
  function later(fn, ms) { var t = setTimeout(function () { if (!H.pause) fn(); else H.wait = fn; }, window.__HOWFAST ? 10 : (H.slow ? ms * 1.4 : ms)); H.tm.push(t); }
  /* ── 畫 一句 ── */
  function rowHTML(tok, o) { o = o || {}; return '<div class="hrow' + (o.sm ? ' sm' : '') + '">' + tok.map(function (t, i) { var w = t[0], cls = t[2] || '';
      var en = w === '’s' ? '<u class="ap">’</u>s' : esc(w);
      return '<span class="hw ' + cls + '" data-w="' + esc(w) + '" data-i="' + i + '" style="animation-delay:' + (o.pop ? i * 0.22 : 0) + 's"><b>' + en + '</b><i>' + esc(t[1]) + '</i></span>'; }).join('') + '<span class="hdot">' + (o.nodot ? '' : '.') + '</span></div>'; }
  function chips(k, cur) { return '<div class="hchips">' + (D[k] || []).filter(function (o) { return !o[4]; }).map(function (o) { return '<button class="hc' + (o[0] === cur ? ' on' : '') + '" data-ck="' + k + '" data-cv="' + esc(o[0]) + '"><span>' + (o[2] || '') + '</span><b>' + esc(o[0]) + '</b>' + (o[1] === o[0] ? '' : '<i>' + esc(o[1]) + '</i>') + '</button>'; }).join('') + '</div>'; }
  function XN() { return window.HOWX ? window.HOWX.n : 0; }
  function bar() { var n = SC.length + 2 + XN(); return '<div class="hbar2">' + Array.apply(null, Array(n)).map(function (_, j) { return '<i class="' + (j < H.i ? 'd' : j === H.i ? 'n' : '') + '"></i>'; }).join('') + '</div>'; }
  function ctl(okNext, last) { return '<div class="hctl"><button data-h="p"' + (H.i ? '' : ' disabled') + '>◀ 上 一句</button><button data-h="z">' + (H.pause ? '▶ 繼續' : '⏸ 暫停') + '</button><button data-h="r">🔁 再 播 一次</button><button data-h="s" class="' + (H.slow ? 'on' : '') + '">🐢 慢速</button>' +
      '<button data-h="n" class="nx' + (okNext ? ' go' : '') + '"' + (okNext ? '' : ' disabled') + '>' + (last || '下 一句 ▶') + '</button></div>'; }
  function setNext(ok) { var b = $('.hctl .nx'); if (b) { b.disabled = !ok; b.classList.toggle('go', !!ok); } if (ok) H.done[H.i] = 1; }
  /* 2026-12-29 老師緊急（402 班好幾位學生：點完單字，〔下一步〕還是鎖住）：句子還在唸，學生先點了單字 ➜ say() 會 stop()，把「出題目」「解鎖」的計時一起清掉 ➜ 永遠卡住。
     現在：H.pend ＝ 這一頁接下來一定要出現的事（出題目／解鎖）。先點單字 ➜ 單字照樣唸，題目馬上出來；另外每秒看一次，超過 16 秒還沒出來 ➜ 自動出來 */
  function pend(f) { H.pend = f; H.pt = Date.now(); }
  function flush() { var f = H.pend; H.pend = null; if (f) { H.wait = null; f(); } }
  setInterval(function () { if (H.pause) { H.pt = Date.now(); return; } if (H.pend && Date.now() - H.pt > (H.slow ? 21000 : 16000)) flush(); }, 1000);
  function draw() { stop(); H.pend = null; H.wait = null; var st = $('#hstage'); window.scrollTo(0, 0);
    if (H.i === 0) return intro(st);
    if (H.i === SC.length + 1) return fin(st);
    if (H.i > SC.length + 1) return window.HOWX.draw(st, H.i - SC.length - 2);   /* 第一百三十次：✏️ 寫字 3 個 規則（_how130.js）*/
    var s = SC[H.i - 1], c = H.ch, tip = typeof s.tip === 'function' ? s.tip() : s.tip;
    st.innerHTML = bar() + '<div class="hhd"><span class="hn">第 ' + s.n + ' 句</span><span class="hic">' + s.ic + '</span><b>' + s.t + '</b></div>' +
      '<div class="hbox" id="hbox">' + rowHTML(s.tok(c), { pop: 1 }) + '<div class="hz" id="hz">＝ ' + esc(s.z(c)) + '</div></div>' +
      '<div class="htip" id="htip" hidden>💡 ' + tip + '</div><div class="hask" id="hask" hidden></div>' + ctl(H.done[H.i] || (H.seen && !MY));
    pend(function () { var t = $('#htip'); if (t) t.hidden = false; ask(s); });
    later(function () { say(sen(s), [].slice.call(document.querySelectorAll('#hbox .hw')), function () { later(function () { var t = $('#htip'); if (t) t.hidden = false; later(function () { ask(s); }, 2200); }, 350); }); }, 900); }
  function ask(s) { var a = $('#hask'); H.pend = null; if (!a) return; a.hidden = false;
    if (MY) { var f = s.find; a.innerHTML = '<div class="hq">👆 點 出「<b>' + f[0] + '</b>」的 英文 字</div>'; $('#hbox').classList.add('pick'); return; }
    if (s.sx && !H.picked.sx) { a.innerHTML = '<div class="hq">' + s.ask + '</div><div class="hchips"><button class="hc sx' + (H.ch.sx === 'b' ? ' on' : '') + '" data-ck="sx" data-cv="b"><span>👦</span><b class="sb">His・He</b><i>男生</i></button><button class="hc sx' + (H.ch.sx === 'g' ? ' on' : '') + '" data-ck="sx" data-cv="g"><span>👧</span><b class="sg">Her・She</b><i>女生</i></button></div>'; return; }
    a.innerHTML = '<div class="hq">' + (s.sx ? s.ask2 : s.ask) + ' <small>＝ 換 一個 字 就是 你 的 句子</small></div>' + chips(s.k, H.picked[s.k] ? H.ch[s.k] : null); }
  function repaint(s, flyK) { var b = $('#hbox'); if (!b) return; b.innerHTML = rowHTML(s.tok(H.ch)) + '<div class="hz" id="hz">＝ ' + esc(s.z(H.ch)) + '</div>'; var sl = b.querySelector('.slot'); if (sl && flyK) sl.classList.add('fly');
    var t = $('#htip'); if (t && typeof s.tip === 'function') t.innerHTML = '💡 ' + s.tip(); }
  function intro(st) { var L = [['📖', '題目'], ['🙋', '我 的 名字'], ['🐾', '我 養 什麼'], ['🏷', '牠 的 名字'], ['🎨', '牠 的 顏色'], ['❤️', '牠 喜歡 什麼'], ['💪', '牠 會 什麼']];
    st.innerHTML = bar() + '<div class="hhd big"><span class="hic">' + (MY ? '📒' : '🎬') + '</span><b>' + (MY ? '複習 我 的 短文' : '看懂 短文：7 句 話') + '</b></div>' +
      '<div class="hsub">' + (MY ? '一句 一句 看 你 自己 寫 的 短文：每 一句 點 出 一個 字 ➜ 再 去 闖關' : '一句 一句 看 ➜ 每 一句 <b>換 一個 字</b> ＝ 你 自己 的 句子（約 2 分鐘）') + '</div>' +
      '<div class="hseven">' + L.map(function (x, i) { return '<div class="h7" style="animation-delay:' + (0.3 + i * 0.28) + 's"><span>' + x[0] + '</span><b>' + (i ? i : '') + '</b><i>' + x[1] + '</i></div>'; }).join('') + '</div>' +
      (H.seen && !MY ? '<button class="hskip" data-h="skip">⏭ 我 看過 了，直接 去 寫</button>' : '') + ctl(1, '▶ 開始');
    H.done[0] = 1; }
  function fin(st) { var c = H.ch, rows = [[['About', '關於', ''], ['My', '我的', 'si'], [cap(c.pet), find('pet', c.pet)[1], 'slot']]].concat(SC.map(function (s) { return s.tok(c); })), zz = ['關於 我的 ' + find('pet', c.pet)[1]].concat(SC.map(function (s) { return s.z(c); }));
    st.innerHTML = bar() + '<div class="hhd"><span class="hic">📝</span><b>' + (MY ? '這 是 我 的 短文' : '這 就是 你 的 短文！') + '</b></div>' + (MY || XN() ? '' : '<button data-h="go" id="hwrite" style="position:fixed;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom,0px) + 96px);z-index:20;width:min(92%,720px);min-height:88px;border:0;border-radius:26px;font:inherit;font-weight:900;font-size:clamp(30px,4.6vh,44px);color:#3A2600;background:linear-gradient(#FFE07A,#F5B829);box-shadow:0 8px 0 #9A6B00;cursor:pointer">✍️ 寫 我 的 短文 ▶</button>') +
      '<div class="hall"' + (MY ? '' : ' style="padding-bottom:120px"') + '>' + rows.map(function (r, i) { return '<div class="hl1" data-li="' + i + '">' + rowHTML(r, { sm: 1, nodot: !i }) + '<div class="hz2">' + esc(zz[i]) + '</div></div>'; }).join('') + '</div>' +
      '<div class="htip">💡 題目 每 個 字 的 第一個 字母 都 <b>大寫</b>：<b class="cap">A</b>bout <b class="cap">M</b>y <b class="cap">' + esc(cap(c.pet).charAt(0)) + '</b>' + esc(cap(c.pet).slice(1)) + '</div>' +
      '<div class="hend">' + '<button class="hsm" data-h="all">🔊 全部 唸 一次</button></div>' + ctl(1, XN() ? '✏️ 寫字 3 個 規則 ▶' : MY ? (TO25 ? '🎮 開始 25 題 ▶' : '✔ 複習 完 了') : '✍️ 寫 我 的 短文 ▶');
    var nx = $('.hctl .nx'); if (nx && !XN()) nx.setAttribute('data-h', 'go');   /* 最 重要 的 按鈕 放 在 下面 固定 那 一排（不用 捲 就 看得到）*/
    if (!MY) { ls('r2how_seen', '1'); ls('r2pre', JSON.stringify({ ch: c, t: Date.now() })); H.seen = true; if (window.R2M) R2M.done('how'); }
    else { var id = me(); if (id) ls('r2myrev:' + id, String(Date.now())); if (window.R2M) R2M.done('rev'); }
    later(function () { readAll(0); }, 700); }
  function readAll(i) { var L = document.querySelectorAll('.hl1'); if (i >= L.length) return; var e = L[i]; e.style.scrollMarginBottom = '220px'; [].forEach.call(L, function (x) { x.classList.remove('cur'); }); e.classList.add('cur');
    try { e.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (er) {}
    var text = i === 0 ? title() : sen(SC[i - 1]); say(text, [].slice.call(e.querySelectorAll('.hw')), function () { e.classList.remove('cur'); later(function () { readAll(i + 1); }, 250); }); }
  function go() { stop(); if (MY) { location.href = TO25 ? 'index.html?go=g' : 'index.html'; return; } /* 2026-12-18 第一百二十六次（老師：學生 看完 動畫 沒辦法 寫）：以前 回到 寫 短文 的 封面，又 問 一次 一人／兩人 ➜ 現在 帶著 大廳 選 的 一人／兩人，直接 進 選 單字 */
    if (!BACK) { try { sessionStorage.setItem('r2mgo', ls('r2mode') === '2' ? '2' : '1'); } catch (e) { } }
    location.href = BACK ? 'story.html?res=1' : 'story.html?from=how'; }
  document.addEventListener('click', function (e) { var t = e.target, b = t.closest && t.closest('[data-h]');
    if (b && !b.disabled) { var k = b.getAttribute('data-h');
      if (k === 'p') { H.i = Math.max(0, H.i - 1); H.pause = 0; draw(); } else if (k === 'n') { H.i = Math.min(SC.length + 1 + XN(), H.i + 1); H.pause = 0; draw(); }
      else if (k === 'r') { H.pause = 0; draw(); } else if (k === 's') { H.slow = H.slow ? 0 : 1; b.classList.toggle('on', !!H.slow); }
      else if (k === 'z') { H.pause = H.pause ? 0 : 1; b.textContent = H.pause ? '▶ 繼續' : '⏸ 暫停'; if (H.pause) { try { AU.pause(); } catch (er) {} } else { try { if (AU.src && !AU.ended && AU.currentTime > 0) AU.play(); } catch (er) {} if (H.wait) { var f = H.wait; H.wait = null; f(); } } }
      else if (k === 'skip' || k === 'go') go(); else if (k === 'all') readAll(0);
      return; }
    var c = t.closest && t.closest('.hc'); if (c && H.i >= 1 && H.i <= SC.length) { var s = SC[H.i - 1], ck = c.getAttribute('data-ck'), cv = c.getAttribute('data-cv'); H.ch[ck] = cv; H.picked[ck] = 1;
      if (ck === 'sx') { repaint(s); pend(function () { ask(s); }); say(sen(s), [].slice.call(document.querySelectorAll('#hbox .hw')), flush); return; }
      [].forEach.call(document.querySelectorAll('.hc'), function (x) { x.classList.toggle('on', x === c); }); repaint(s, 1);
      pend(function () { var a = $('#hask .hq'); if (a) a.innerHTML = '✔ 這 是 <b>你 的 句子</b>！<small>（還 可以 換 別 的 字）</small>'; setNext(1); });
      say(sen(s), [].slice.call(document.querySelectorAll('#hbox .hw')), flush); return; }
    var w = t.closest && t.closest('#hbox .hw'); if (w && H.i >= 1 && H.i <= SC.length) { var s2 = SC[H.i - 1];
      if (MY && $('#hbox').classList.contains('pick')) { var ok = +w.getAttribute('data-i') === s2.find[1]; w.classList.add(ok ? 'ok' : 'no'); setTimeout(function () { w.classList.remove('no'); }, 700);
        var q = $('#hask .hq'); if (ok) { $('#hbox').classList.remove('pick'); if (q) q.innerHTML = '✔ 對！<b>' + esc(w.getAttribute('data-w')) + '</b> ＝ ' + s2.find[0]; setNext(1); } else if (q) q.innerHTML = '再 找 找：「<b>' + s2.find[0] + '</b>」的 英文 字 <small>（看 每 個 字 正下方 的 中文）</small>'; return; }
      say(w.getAttribute('data-w'), [w]); flush(); } });
  /* ── 複習 版：拿 自己 的 短文（這 台 的 r2my:號碼 ➜ Firebase r2d 最新 一篇 ➜ 範例）── */
  function fromLines(L) { try { var c = {}; c.pet = /^About My (.+)$/.exec(L[0])[1].toLowerCase(); c.nm = /^My name is (.+)\.$/.exec(L[1])[1]; var m = /^(His|Her) name is (.+)\.$/.exec(L[3]); c.sx = m[1] === 'His' ? 'b' : 'g'; c.pnm = m[2];
      c.col = /^(?:He|She)[’']s (.+)\.$/.exec(L[4])[1]; c.lk = /^(?:He|She) likes (.+)\.$/.exec(L[5])[1]; c.cn = /^(?:He|She) can (.+)\.$/.exec(L[6])[1]; return c; } catch (e) { return null; } }
  function boot() { if (!MY) { draw(); return; } var id = me(), raw = null, c = null; try { raw = ls('r2my:' + (id || 'last')); if (raw) c = fromLines(JSON.parse(raw)); } catch (e) {}
    if (c) { H.ch = c; draw(); return; }
    var fb = window.LIVE_DB; if (!fb || !id || !window.fetch) { draw(); return; } var fin2 = false, t = setTimeout(function () { if (!fin2) { fin2 = true; draw(); } }, 2500);
    fetch(fb + '/rooms/9' + id.slice(0, 3) + '/r2d/' + id + '.json?orderBy=%22$key%22&limitToLast=1', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (v) { if (fin2) return; fin2 = true; clearTimeout(t); try { var k = Object.keys(v || {})[0]; if (k && v[k].ch && v[k].ch.pet) H.ch = v[k].ch; } catch (e) {} draw(); }, function () { if (!fin2) { fin2 = true; clearTimeout(t); draw(); } }); }
  H.SC = SC; H.sen = sen; H.draw = draw; H.MY = MY; H.bar = bar; H.ctl = ctl; H.setNext = setNext; H.later = later; H.say = say; H.title = title;
  if (/[?&]rule=1/.test(QS) && XN()) H.i = SC.length + 2;   /* how.html?rule=1 ＝ 只 看 ✏️ 寫字 3 個 規則 */
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
