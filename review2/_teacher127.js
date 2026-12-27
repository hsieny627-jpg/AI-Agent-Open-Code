/* review2/_teacher127.js — 2026-12-18 第一百二十七次：老師 專區 秒懂化（老師：每 一個 重點 一個 區塊、秒懂 動畫 解說 每 一個 數字；
 * 每 一位 學生 的 表現 用 秒懂 動畫＋圖示＋圖表，讓 學生 和 家長 心服口服）。只寫 ES5。接 在 _teacher85.js 後面（同 一個 <script>）。
 * **分數 一個 都 沒 改**：只 讀 _teacher85.js 的 W、DD、person()、tyQual()、spQual()、window.__T。
 * ① 分頁：📊 全班｜🪑 每一位｜🌙 課後｜🖼 作品｜🔓 開放｜📜 全部（網址 ?all=1 ＝ 一開始 全部，舊 量測 用）
 * ② 上面 5 個 大 數字：點 一下 ＝ 🎬 這 個 數字 怎麼 算（3 幕）
 * ③ 📊 全班：每 一位 ⌨️ 🎤 兩條 長條（80 分 線）
 * ④ 點 一個 人 ＝ 📋 秒懂 成績卡（5 幕 自己 演：兩個 圓環 ➜ 打字 6 句 ➜ 怎麼 算 ➜ 錄音 6 句 ➜ 👍 🎯）＋〔🔁 再 播〕〔⚡ 全部 出來〕〔🖨 列印 給 家長〕；原本 的 表格 收 進〔📋 每 一句 的 細節〕 */
(function () {
  var FAST = !!window.__FAST127, E = function (q) { return document.getElementById(q); };
  var CSS = '#t127{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;padding:10px 8px;background:rgba(9,13,34,.96);position:sticky;top:0;z-index:19}' +
    '#t127 button{min-height:60px;border-radius:16px;border:3px solid #3A4A86;background:#141C40;color:#CFE0FF;font-size:clamp(20px,2.4vh,24px);font-weight:900;padding:4px 16px;white-space:nowrap}' +
    '#t127 button.on{border-color:#FFD54A;background:#3A2E0A;color:#FFE38A;box-shadow:0 0 14px rgba(255,213,74,.5)}' +
    'body.t127 .h127{display:none!important}' +
    '.kp div{cursor:pointer;font-size:22px!important;position:relative;padding-bottom:30px!important}.kp b{font-size:clamp(44px,6vh,60px)!important}.kp div:after{content:"🎬 怎麼 算";position:absolute;left:0;right:0;bottom:6px;font-size:17px;color:#7FDBFF}.kp div:hover{border-color:#FFD54A}' +
    '.seat{font-size:20px!important;min-height:132px!important}.seat .n{font-size:26px!important}.seat .note{font-size:18px}.note{font-size:18px!important}.tag{font-size:17px!important}' +
    '#cc127{background:#0E1533;border-radius:22px;padding:14px}#cc127 h2{margin:0 0 4px;font-size:26px;color:#FFE38A}#cc127 .lg{font-size:19px;color:#CFE0FF;font-weight:800;margin-bottom:10px}' +
    '.cr1{display:grid;grid-template-columns:150px 1fr 1fr;gap:10px;align-items:center;padding:6px 4px;border-radius:12px;cursor:pointer;font-size:20px;font-weight:900}.cr1:hover{background:#18224A}.cr1 .id{color:#FFD54A}' +
    '.bar1{position:relative;height:30px;border-radius:10px;background:#1C2650;overflow:visible}.bar1 i{position:absolute;left:0;top:0;bottom:0;width:0;border-radius:10px;transition:width 1.1s cubic-bezier(.2,.8,.2,1)}.bar1 i.g{background:#2BCB6C}.bar1 i.y{background:#F5B829}.bar1 i.rd{background:#FF6B6B}' +
    '.bar1 u{position:absolute;left:80%;top:-4px;bottom:-4px;width:0;border-left:3px dashed #fff;opacity:.7}.bar1 span{position:absolute;left:8px;top:0;line-height:30px;font-size:18px;color:#fff;text-shadow:0 1px 3px #000;text-decoration:none}' +
    '#ex127{position:fixed;inset:0;z-index:80;background:rgba(3,5,14,.94);display:none;align-items:center;justify-content:center;padding:16px}#ex127.on{display:flex}' +
    '#ex127 .bx{width:min(100%,900px);background:#0E1533;border:3px solid #FFD54A;border-radius:26px;padding:18px;text-align:center}#ex127 h2{font-size:clamp(26px,3.6vh,34px);color:#FFE38A;margin:0 0 12px}' +
    '.ex3{display:flex;flex-direction:column;gap:12px}.ex3 div{display:flex;align-items:center;gap:14px;text-align:left;background:#18224A;border:3px solid #33407A;border-radius:18px;padding:12px 16px;font-size:clamp(22px,2.9vh,27px);font-weight:900;line-height:1.45;opacity:.15;transform:translateX(-30px);transition:all .6s}' +
    '.ex3 div.go{opacity:1;transform:none;border-color:#FFD54A}.ex3 div i{font-style:normal;font-size:44px;flex:0 0 auto}.ex3 div b{color:#FFD54A}' +
    '#ex127 .cl,.s127 .ctl button{min-height:60px;border-radius:18px;border:3px solid #8FA4D8;background:#1C2650;color:#fff;font-size:22px;font-weight:900;padding:4px 22px;margin-top:14px}' +
    '.s127{background:#0B1230;border:3px solid #33407A;border-radius:22px;padding:14px;margin:12px 0}.s127 .ttl{font-size:clamp(24px,3.2vh,30px);font-weight:900;color:#FFE38A;margin-bottom:6px}' +
    '.s127 .ctl{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}.s127 .ctl button{margin-top:0}' +
    '.sc127{opacity:0;transform:translateY(24px);transition:all .6s;border-top:2px dashed #2A3466;margin-top:14px;padding-top:12px}.sc127.go{opacity:1;transform:none}.sc127:first-of-type{border-top:0;margin-top:6px}' +
    '.sc127 h4{margin:0 0 8px;font-size:clamp(22px,2.9vh,26px);color:#9BF5B8}.sc127 h4 small{font-size:.8em;color:#CFE0FF;font-weight:700}' +
    '.rg2{display:flex;flex-wrap:wrap;gap:18px;justify-content:center;align-items:center}.rg{position:relative;width:190px;height:190px}.rg svg{width:100%;height:100%;transform:rotate(-90deg)}.rg circle{fill:none;stroke-width:16}.rg .bg{stroke:#1C2650}.rg .fg{stroke-linecap:round;transition:stroke-dashoffset 1.4s cubic-bezier(.2,.8,.2,1)}' +
    '.rg .in{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;font-weight:900}.rg .in .i{font-size:30px}.rg .in .v{font-size:54px;line-height:1;color:#fff}.rg .in .k{font-size:19px;color:#CFE0FF}' +
    '.rgx{font-size:22px;font-weight:900;line-height:1.7;text-align:left}.rgx b{color:#FFD54A}.lg3 span{display:inline-block;margin-right:12px;font-size:19px}.lg3 i{display:inline-block;width:16px;height:16px;border-radius:4px;margin-right:4px;vertical-align:-2px}' +
    '.bs6{display:flex;align-items:flex-end;justify-content:center;gap:clamp(6px,1.6vw,18px);height:240px;position:relative;padding-top:34px}.bs6:before{content:"80";position:absolute;left:0;right:0;bottom:calc(46px + 80 * 1.6px);border-top:3px dashed rgba(255,255,255,.55);font-size:16px;color:#fff;text-align:right;line-height:0;padding-right:2px}' +
    '.b6{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:2px;width:clamp(56px,11vw,110px);height:100%;font-weight:900}.b6 .v{font-size:22px;color:#fff}.b6 .c{width:100%;height:0;border-radius:12px 12px 0 0;transition:height 1s cubic-bezier(.2,.8,.2,1)}' +
    '.b6 .c.g{background:#2BCB6C}.b6 .c.y{background:#F5B829}.b6 .c.rd{background:#FF6B6B}.b6 .n{height:48px;font-size:18px;color:#CFE0FF;line-height:1.2;text-align:center}.b6 .n em{display:block;font-style:normal;font-size:20px}' +
    '.fm{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;font-size:clamp(22px,3vh,28px);font-weight:900}.fm span{background:#18224A;border:3px solid #33407A;border-radius:16px;padding:8px 14px;opacity:.15;transform:scale(.8);transition:all .5s}.fm span.go{opacity:1;transform:none}.fm span.r{border-color:#FFD54A;color:#FFE38A}.fm em{font-style:normal;color:#8FA4D8}' +
    '.fmn{font-size:19px;color:#CFE0FF;font-weight:700;margin-top:8px;text-align:center}' +
    '.gd2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}@media (max-width:700px){.gd2{grid-template-columns:1fr}}.gd2 div{border-radius:18px;padding:12px 14px;font-size:21px;font-weight:800;line-height:1.6;background:#12301F;border:3px solid #2BCB6C}.gd2 div.n{background:#33260A;border-color:#F5B829}.gd2 div>b:first-child{display:block;font-size:24px;color:#fff}.gd2 div b{color:#FFE38A}' +
    'details.d127{margin-top:12px}details.d127>summary{cursor:pointer;font-size:22px;font-weight:900;color:#7FDBFF;min-height:52px;display:flex;align-items:center}' +
    '.dlg table{font-size:20px!important}.dlg .q{font-size:21px!important}.sent{font-size:23px!important}.cr{font-size:15px!important}' +
    '@media print{body>*:not(#ov){display:none!important}#ov{position:static!important;display:block!important;background:#fff!important;padding:0}.dlg{border:0!important;background:#fff!important;color:#000!important}.dlg *{color:#000!important;text-shadow:none!important}.x,.s127 .ctl,.play{display:none!important}.sc127{opacity:1!important;transform:none!important}.s127,.q,.gd2 div,.fm span{background:#fff!important;border-color:#999!important;opacity:1!important;transform:none!important}details.d127>summary{display:none}details.d127>*{display:block}.rg .bg{stroke:#ddd}}';
  var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  var wrap = document.querySelector('.wrap');
  function col(v) { return v == null ? '' : v >= 85 ? 'g' : v >= 70 ? 'y' : 'rd'; }
  function av(a) { a = a.filter(function (x) { return x != null && !isNaN(x); }); return a.length ? Math.round(a.reduce(function (s, x) { return s + x; }, 0) / a.length) : null; }

  /* ── ③ 📊 全班 圖 ── */
  var cc = document.createElement('div'); cc.id = 'cc127'; wrap.insertBefore(cc, E('home'));
  function chart() { var T = window.__T; if (!T) return; var L = Object.keys(T.P).filter(function (id) { return T.P[id].d; }).sort(function (a, b) { var x = T.P[a].d, y = T.P[b].d; return ((y.ty && y.ty.tot || 0) + (y.sp && y.sp.tot || 0)) - ((x.ty && x.ty.tot || 0) + (x.sp && x.sp.tot || 0)); });
    var b = function (v) { return '<div class="bar1"><i class="' + col(v) + '" data-w="' + (v || 0) + '"></i><u></u><span>' + (v == null ? '—' : v) + '</span></div>'; };
    var h = '<h2>📊 全班 一眼 看：每 一位 的 ⌨️ 打字、🎤 發音</h2><div class="lg"><span class="lg3"><span><i style="background:#2BCB6C"></i>85 以上</span><span><i style="background:#F5B829"></i>70～84</span><span><i style="background:#FF6B6B"></i>不到 70</span></span>┊ 白 虛線 ＝ 80 分（解鎖 照片 的 門檻）　👆 點 一列 ＝ 那 一位 的 秒懂 成績卡</div>';
    h += L.length ? '<div class="cr1" style="cursor:default;color:#BFD3FF"><span>號碼</span><span>⌨️ 打字</span><span>🎤 發音</span></div>' + L.map(function (id) { var d = T.P[id].d; return '<div class="cr1" data-id="' + id + '"><span class="id">' + esc(id) + nm(id) + '</span>' + b(d.ty && d.ty.tot) + b(d.sp && d.sp.tot) + '</div>'; }).join('') : '<div class="q">這 一班 還 沒有 人 完成 作品。</div>';
    if (cc.__h === h) return; cc.__h = h; cc.innerHTML = h; setTimeout(function () { [].forEach.call(cc.querySelectorAll('.bar1 i'), function (i) { i.style.width = Math.min(100, +i.getAttribute('data-w')) + '%'; }); }, FAST ? 0 : 80); }
  cc.addEventListener('click', function (e) { var r = e.target.closest && e.target.closest('.cr1[data-id]'); if (r) window.open1(r.getAttribute('data-id')); });
  var p0 = window.paint; window.paint = paint = function () { p0.apply(this, arguments); chart(); mark(); };

  /* ── ① 分頁 ── */
  var TABS = [['cl', '📊 全班'], ['hw', '📒 作業成績'], ['st', '🪑 每一位'], ['hm', '🌙 課後'], ['gl', '🖼 作品'], ['wf', '📱 動態牆'], ['op', '🔓 開放'], ['ph', '📷 自拍 照'], ['all', '📜 全部']], CUR = /[?&]all=1/.test(location.search) ? 'all' : /[?&]wall=1/.test(location.search) ? 'wf' : /[?&]hw=1/.test(location.search) ? 'hw' : 'cl';   /* ?wall=1 ＝ 直接到〔📱 動態牆〕 */
  var nav = document.createElement('div'); nav.id = 't127'; nav.innerHTML = TABS.map(function (t) { return '<button type="button" data-t="' + t[0] + '">' + t[1] + '</button>'; }).join(''); wrap.parentNode.insertBefore(nav, wrap);
  function mark() { var all = CUR === 'all', M = { kp: 'cl', cc127: 'cl', hw150: 'hw', grid: 'st', home: 'hm', gal: 'gl', r2op: 'op', r2ps: 'ph', r2wf: 'wf' }; document.body.classList.toggle('t127', !all);
    for (var k in M) { var e = E(k); if (e) e.classList.toggle('h127', !all && M[k] !== CUR); }
    [].forEach.call(nav.children, function (b) { b.classList.toggle('on', b.getAttribute('data-t') === CUR); }); }
  function tab(k) { CUR = k; mark(); if (k === 'cl' || k === 'all') { cc.__h = ''; chart(); } try { scrollTo(0, 0); } catch (e) { } }
  nav.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('button'); if (b) tab(b.getAttribute('data-t')); });
  setInterval(mark, 800); mark();

  /* ── ② 🎬 這 個 數字 怎麼 算 ── */
  var EX = [
    ['✅ 完成 作品', [['✍️', '學生 打完 7 句、錄完 音，按〔送出〕'], ['✅', '送出 <b>1 篇</b> 以上 ＝ 算 <b>1 個 人</b>（寫 2 篇 也 只 算 1 人）'], ['➗', '／後面 的 數字 ＝ 這 一班 有 作品 或 名單 上 的 人數']]],
    ['🌙 課後 主動 完成', [['🕓', '看 作品 <b>送出 的 時間</b>'], ['🌙', '週一、二、四 16:00 以後；週三、五 12:40 以後；到 隔天 08:00；週六、日 整天'], ['🙋', '在 這 些 時間 送出 ＝ <b>自己 主動 做 的</b>（不是 上課 做 的）']]],
    ['⌨️ 打字 平均', [['🎯', '每 一句：<b>正確 ✕ 80%</b>（打錯 1 次 扣 分）'], ['⚡', '＋ <b>速度 ✕ 20%</b>（每 句 60 秒 內）'], ['🧮', '每 人 6 句 平均 ➜ 再 把 全班 每 人 <b>最近 一次</b> 的 分數 平均']]],
    ['🎤 發音 平均', [['🗣', '每 一句：<b>發音 ✕ 90%</b>（12/17 以前 80%）'], ['🎵', '＋ <b>語調 ✕ 10%</b>（12/17 以前 20%；語調 最低 60）'], ['🧮', '每 人 6 句 平均 ➜ 再 把 全班 每 人 <b>最近 一次</b> 的 分數 平均']]],
    ['📸 解鎖 照片＋特效', [['🎤', '6 句 都 錄 完'], ['8️⃣0️⃣', '錄音 平均 <b>80 分 以上</b>'], ['📸', '➜ 解鎖 寵物 真實 照片＋3D 特效；不到 80 可以〔🎤 再 錄〕']]]];
  var ex = document.createElement('div'); ex.id = 'ex127'; document.body.appendChild(ex); var exT = [];
  function explain(i) { var x = EX[i]; if (!x) return; exT.forEach(clearTimeout); exT = [];
    ex.innerHTML = '<div class="bx"><h2>🎬 ' + x[0] + '：這 個 數字 怎麼 算？</h2><div class="ex3">' + x[1].map(function (s) { return '<div><i>' + s[0] + '</i><span>' + s[1] + '</span></div>'; }).join('') + '</div><button class="cl" data-a="re">🔁 再 播 一次</button>　<button class="cl" data-a="x">✔ 懂了</button></div>';
    ex.classList.add('on'); [].forEach.call(ex.querySelectorAll('.ex3 div'), function (d, n) { exT.push(setTimeout(function () { d.classList.add('go'); }, FAST ? 0 : 300 + n * 1500)); }); ex.__i = i; }
  ex.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('button'); if (b && b.getAttribute('data-a') === 're') explain(ex.__i); else if (b || e.target === ex) ex.classList.remove('on'); });
  E('kp').addEventListener('click', function (e) { var d = e.target.closest && e.target.closest('.kp>div'); if (d) explain([].indexOf.call(E('kp').children, d)); });

  /* ── ④ 📋 秒懂 成績卡 ── */
  var tm = [];
  function ring(ic, k, v) { var C = 2 * Math.PI * 80, c = { g: '#2BCB6C', y: '#F5B829', rd: '#FF6B6B', '': '#56689E' }[col(v)];
    return '<div class="rg"><svg viewBox="0 0 190 190"><circle class="bg" cx="95" cy="95" r="80"/><circle class="fg" cx="95" cy="95" r="80" stroke="' + c + '" stroke-dasharray="' + C + '" stroke-dashoffset="' + C + '" data-to="' + (C * (1 - Math.min(100, v || 0) / 100)) + '"/></svg><div class="in"><span class="i">' + ic + '</span><span class="v" data-n="' + (v == null ? '' : v) + '">' + (v == null ? '—' : 0) + '</span><span class="k">' + k + '</span></div></div>'; }
  function bars(ln) { var mx = -1, mn = 999; ln.forEach(function (l) { if (l.tot > mx) mx = l.tot; if (l.tot < mn) mn = l.tot; });
    return '<div class="bs6">' + ln.map(function (l) { return '<div class="b6"><span class="v">' + (l.tot === mx && mx !== mn ? '👑 ' : l.tot === mn && mx !== mn ? '🎯 ' : '') + l.tot + '</span><span class="c ' + col(l.tot) + '" data-h="' + Math.max(4, Math.min(100, l.tot) * 1.6) + '"></span><span class="n">第 ' + l.n + ' 句</span></div>'; }).join('') + '</div><div class="fmn">👑 ＝ 最 高 的 一句　🎯 ＝ 最 需要 再 練 的 一句　虛線 ＝ 80 分</div>'; }
  function split(q) { /* tyQual／spQual 的 字 ➜ 👍、🎯 兩 張 卡 */ var m = /👍 做得 好：<\/b>([\s\S]*?)<br><b>🎯 要 加強：<\/b>([\s\S]*)$/.exec(q); return m ? [m[1], m[2]] : null; }
  function card(id) { var p = person(id), d = p.d; if (!d) return ''; var T = window.__T || { P: {} }, ct = [], cs = []; Object.keys(T.P).forEach(function (k) { var x = T.P[k].d; if (x) { ct.push(x.ty && x.ty.tot); cs.push(x.sp && x.sp.tot); } });
    var ty = d.ty || {}, sp = d.sp || {}, tl = ty.ln || [], sl = sp.ln || [], h = '<div class="s127" id="s127"><div class="ttl">📋 秒懂 成績卡　<small style="font-size:.7em;color:#CFE0FF">' + new Date(d.t).toLocaleString('zh-TW', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' }) + (r2Home(d.t) ? '　🌙 課後 主動 完成' : '　🏫 上課 完成') + '</small></div>';
    var cmp = function (v, a) { return v == null || a == null ? '' : v > a ? '比 全班 平均（' + a + '）<b>高 ' + (v - a) + ' 分</b>' : v < a ? '比 全班 平均（' + a + '）低 ' + (a - v) + ' 分' : '跟 全班 平均 一樣（' + a + '）'; };
    h += '<div class="sc127"><h4>① 兩個 總分 <small>（滿分 100）</small></h4><div class="rg2">' + ring('⌨️', '打字', ty.tot) + ring('🎤', '發音', sp.tot) + '<div class="rgx">⌨️ 打字 <b>' + (ty.tot == null ? '—' : ty.tot) + '</b>　' + cmp(ty.tot, av(ct)) + '<br>🎤 發音 <b>' + (sp.tot == null ? '—' : sp.tot) + '</b>　' + cmp(sp.tot, av(cs)) + '<br>' + (d.ok === 0 ? '🔒 錄音 平均 還 沒 到 80 ➜ 還 沒 解鎖 照片' : '📸 錄音 平均 80 以上 ➜ 解鎖 照片＋特效') +
      '<div class="lg3"><span><i style="background:#2BCB6C"></i>85 以上</span><span><i style="background:#F5B829"></i>70～84</span><span><i style="background:#FF6B6B"></i>不到 70</span></div></div></div></div>';
    if (tl.length) { h += '<div class="sc127"><h4>② ⌨️ 打字：每 一句 幾 分</h4>' + bars(tl) + '</div>';
      var l0 = tl[0], calc = Math.round(l0.acc * 0.8 + l0.spd * 0.2), okf = Math.abs(calc - l0.tot) <= 1;
      h += '<div class="sc127"><h4>③ 打字 分數 怎麼 算？<small>（電腦 照 同 一個 規則 算，每 個 人 都 一樣）</small></h4><div class="fm">' + (okf ? '<span>🎯 正確 ' + l0.acc + ' <em>✕ 0.8</em></span><span>＋</span><span>⚡ 速度 ' + l0.spd + ' <em>✕ 0.2</em></span><span>＝</span><span class="r">第 ' + l0.n + ' 句 ' + l0.tot + ' 分</span>' : '<span>🎯 正確 <em>✕ 0.8</em></span><span>＋</span><span>⚡ 速度 <em>✕ 0.2</em></span><span>＝</span><span class="r">這 一句 的 分數</span>') + '</div><div class="fmn">🎯 正確：打錯 1 次 就 扣 分　⚡ 速度：打 得 愈 快 愈 高（每 句 60 秒）　➜ 6 句 平均 ＝ ⌨️ 打字 ' + (ty.tot == null ? '—' : ty.tot) + ' 分</div></div>'; }
    if (sl.length) { var old = d.t < Date.parse('2026-12-17T00:00:00+08:00');
      h += '<div class="sc127"><h4>④ 🎤 錄音：每 一句 幾 分 <small>（發音 ' + (old ? '80' : '90') + '%＋語調 ' + (old ? '20' : '10') + '%）</small></h4>' + bars(sl) + '<div class="fm" style="margin-top:10px"><span class="go">🗣 發音 平均 ' + av(sl.map(function (l) { return l.pr; })) + '</span><span class="go">🎵 語調 平均 ' + av(sl.map(function (l) { return l['in']; })) + '</span></div></div>'; }
    var a = split(tyQual(ty)), b = split(spQual(sp));
    h += '<div class="sc127"><h4>⑤ 👍 做得 好 的　🎯 下次 可以 更 好 的</h4><div class="gd2">' + (a ? '<div><b>⌨️ 👍 做得 好</b>' + a[0] + '</div><div class="n"><b>⌨️ 🎯 下次 更 好</b>' + a[1] + '</div>' : '') + (b ? '<div><b>🎤 👍 做得 好</b>' + b[0] + '</div><div class="n"><b>🎤 🎯 下次 更 好</b>' + b[1] + '</div>' : '') + '</div></div>';
    return h + '<div class="ctl" style="margin-top:14px"><button data-a="re">🔁 再 播 一次</button><button data-a="all">⚡ 全部 出來</button><button data-a="pr">🖨 列印 給 家長</button></div></div>'; }
  function play(all) { tm.forEach(clearTimeout); tm = []; var s = E('s127'); if (!s) return; var sc = [].slice.call(s.querySelectorAll('.sc127'));
    sc.forEach(function (x) { x.classList.remove('go'); }); [].forEach.call(s.querySelectorAll('.fg'), function (c) { c.style.strokeDashoffset = c.getAttribute('stroke-dasharray'); }); [].forEach.call(s.querySelectorAll('.b6 .c'), function (c) { c.style.height = '0'; }); [].forEach.call(s.querySelectorAll('.sc127 .fm span:not(.go)'), function (c) { c.classList.remove('go2'); });
    var gap = all || FAST ? 0 : 3200;
    sc.forEach(function (x, i) { tm.push(setTimeout(function () { x.classList.add('go'); if (!all && !FAST && i) try { x.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) { }
      [].forEach.call(x.querySelectorAll('.fg'), function (c) { c.style.strokeDashoffset = c.getAttribute('data-to'); });
      [].forEach.call(x.querySelectorAll('.in .v[data-n]'), function (v) { var to = +v.getAttribute('data-n'); if (v.getAttribute('data-n') === '') return; if (all || FAST) { v.textContent = to; return; } var t0 = Date.now(), iv = setInterval(function () { var k = Math.min(1, (Date.now() - t0) / 1300); v.textContent = Math.round(to * k); if (k >= 1) clearInterval(iv); }, 40); });
      [].forEach.call(x.querySelectorAll('.b6 .c'), function (c, n) { tm.push(setTimeout(function () { c.style.height = c.getAttribute('data-h') + 'px'; }, all || FAST ? 0 : n * 180)); });
      [].forEach.call(x.querySelectorAll('.fm span'), function (c, n) { tm.push(setTimeout(function () { c.classList.add('go'); }, all || FAST ? 0 : 300 + n * 450)); }); }, 150 + i * gap)); }); }
  var o0 = window.open1; window.open1 = open1 = function (id) { o0.apply(this, arguments); var dd = E('dd'), two = dd.querySelector('.two'); if (!two || !person(id).d) return;
    var kids = [].slice.call(dd.children), i = kids.indexOf(two), rest = kids.slice(i + 1), det = document.createElement('details'); det.className = 'd127'; det.innerHTML = '<summary>📋 每 一句 的 細節（表格、▶ 聽 錄音）</summary>';
    rest.forEach(function (x) { det.appendChild(x); }); var c = document.createElement('div'); c.innerHTML = card(id); dd.appendChild(c.firstChild); dd.appendChild(det); play(0); };
  E('dd').addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('.s127 .ctl button'); if (!b) return; var a = b.getAttribute('data-a'); if (a === 're') play(0); else if (a === 'all') play(1); else { play(1); var d = E('dd').querySelector('details.d127'); if (d) d.open = true; setTimeout(function () { window.print(); }, 300); } });
  window.T127 = { tab: tab, cur: function () { return CUR; }, explain: explain, play: play };
})();
