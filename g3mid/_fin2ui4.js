/* g3mid/_fin2ui4.js — 🏁 四年級 期末〔新版〕的 5 種 新 題型（2026-12-22 第一百四十五次；規格 g3mid/CLAUDE.md 最上面「第一百四十五次」）
 *   n3 🔤 聽 3 個 字 ➜ 3 張 字卡 排 順序（一組 ＝ 2 題 的 分，一張 一張 算）
 *   nw 👀 看 一個 字＋聽 一個 字 ➜ 一樣 ⭕／不一樣 ❌
 *   nx ✍️ 聽 一個 字 ➜ 手指 寫 第一個 字母（小寫，四線格，跟 ✍️ 字母 書寫 同 一個 改字 引擎）
 *   ny ✏️ 看 圖 ➜ 一句 兩個 空格 拼字（一格 ＝ 1 題 的 分）
 *   nr 📖 讀 短文 ➜ 三張 圖 選 一張
 * 其他（聽 句子 選 圖 nc、聽 4 個 詞 nd、對話 3 選 1 ne）跟 三年級 共用（_fin2ui.js）。
 * 四年級 的 班 用 同 一頁（g3mid/index.html?live=04班）；題目、圖、字典、每 大題 幾 題 全部 在 加密 題庫 fin2enc4.js，這 個 檔 沒有 題目。素面版：遊戲 外殼 等 老師 選。 */
const JS = function () {
  /* 🔤 聽 3 個 字：跟 🔢 排 順序 同 一套（字卡 取代 圖）*/
  REN.n3 = REN.nd; FB.n3 = function (q, p) { var o = FB.nd(q, p), g = p || null;
    o.efb = function () { return EFB.row({ L: q.ln.map(function (l, i) { var w = l.say.map(function (s) { return s[1]; }).join(' '), A = NW[l.t] || NW[w] || ['', ''], y = null; if (g) q.ln.forEach(function (z, j) { if (g[j] === i + 1) y = z; }); return { w: w, zh: A[0], ic: A[1], ok: !!g && g[i] === i + 1, you: y ? (y.t || y.say.map(function (s) { return s[1]; }).join(' ')) : '' }; }), sl: q.ln.map(function (l) { return l.say[0]; }) }); }; return o; };

  /* 👀 看 字＋聽 字（唸 2 次；題目 畫面 沒有 單字 圖）*/
  REN.nw = function (q, st) { $('#how').textContent = ''; var my = QID, w = H('div', 'n4w'), sp;
    w.innerHTML = '<div class="n4a"><span class="n4l">👀 看到 的 字</span><b class="n4b">' + esc(q.w) + '</b></div><button class="n4s"><span class="n4l">🔊 聽到 的 字</span><span class="n4k">🔊</span></button>'; sp = w.querySelector('.n4s');
    function say(d) { sp.classList.add('on'); sayList([n4V(q, q.a)], function () { sp.classList.remove('on'); if (d) d(); }); }
    sp.onclick = function () { if (!BUSY) say(); };
    st.appendChild(H('div', 'ask', '看到 的 字 和 聽到 的 字 <b>一樣</b> 嗎？')); st.appendChild(w); var O = H('div', 'gso');
    [['same', '⭕', 'Same', '一樣'], ['diff', '❌', 'Different', '不一樣']].forEach(function (x) { var b = H('button', 'gsk ' + x[0], '<b>' + x[1] + '</b><span>' + x[2] + '<i>' + x[3] + '</i></span>'); b.onclick = function () { if (BUSY) return; if (x[0] === q.o[0]) { b.classList.add('ok'); good(b); } else { b.classList.add('no'); R.pick = x[0]; miss(x[0]); } }; O.appendChild(b); }); st.appendChild(O);
    setTimeout(function () { if (R.q !== q || my !== QID) return; tPause(); say(function () { setTimeout(function () { if (my === QID) say(function () { if (R.q === q && !BUSY) tGo(); }); }, 700); }); }, 400); };
  /* 2026-12-30（老師訊息 168）：這一題寫的是男聲就播男聲 —— 每一題選最清楚的那個聲音；以前一律播女聲 */
  function n4V(q, t) { var h = (q.sl || []).filter(function (x) { return x[1] === t; })[0]; return [h ? h[0] : '', t]; }
  FB.nw = function (q, p) { var f = function (l, x, y) { return '<div class="n4f"><span class="n4l">' + l + '</span><span class="n4e">' + (NW[x] || ['', ''])[1] + '</span><b>' + x.split('').map(function (c, i) { return y && y[i] !== c ? '<u class="n2yy">' + c + '</u>' : c; }).join('') + '</b><i>' + esc((NW[x] || [''])[0]) + '</i></div>'; };
    return { efb: function () { var A = NW[q.w] || ['', ''], B = NW[q.a] || ['', '']; return EFB.two({ whole: 1, you: p, same: q.same, a: { w: q.w, zh: A[0], ic: A[1], tag: '👀 看到的字' }, b: { w: q.a, zh: B[0], ic: B[1], tag: '🔊 聽到的字' }, sl: [n4V(q, q.w), n4V(q, q.a)], late: p == null }); },
      you: p ? (p === 'same' ? '⭕ Same' : '❌ Different') : '', body: '<div class="gsfb">' + f('👀 看到', q.w, q.same ? '' : q.a) + '<span class="gsx ' + (q.same ? 'y' : 'n') + '">' + (q.same ? '⭕ 一樣' : '❌ 不一樣') + '</span>' + f('🔊 聽到', q.a, q.same ? '' : q.w) + '</div>' + (p == null ? '' : nErr(q)),
      say: q.a, sl: q.same ? [n4V(q, q.w)] : [n4V(q, q.w), n4V(q, q.a)], show: q.same ? q.w : q.w + ' ／ ' + q.a, nokw: 1, no3: 1 }; };

  /* ✍️ 聽 字 ➜ 寫 第一個 字母（小寫）；上面 的 提示 字母 ＝ 題庫 NL.E.hl */
  REN.nx = function (q, st) { $('#how').textContent = ''; var my = QID, SL = [n4V(q, q.w), n4V(q, q.w)]; R.lastImg = null; R.lastLn = null; R.lastSk = null;
    writeUI(st, q, function (L) { var mi = H('div', 'mirror lis', '<button class="mlis" aria-label="聽">🔊</button>'); L.appendChild(mi); mi.querySelector('.mlis').onclick = function () { sayList(SL.slice(0, 1)); };
      L.appendChild(H('div', 'ask', '🔊 聽 一個 字 ➜ 寫 <b>第一個 字母</b><small>小寫、頂天立地、不超線</small>'));
      L.appendChild(H('div', 'n4h', '<span>從 這 ' + G.hl.length + ' 個 選：</span>' + G.hl.split('').map(function (c) { return '<b>' + c + '</b>'; }).join('')));
      setTimeout(function () { if (R.q !== q || my !== QID) return; tPause(); sayList(SL, function () { if (R.q === q && !BUSY) tGo(); }); }, 350); });
    WOK = function (q2, L) { good(L); }; };
  FB.nx = function (q, p) { var o = fbWrite(q), A = NW[q.w] || ['', ''];
    o.body = '<div class="n4x"><div class="ltr" id="ltr"></div><div class="n4f"><span class="n4e">' + A[1] + '</span><b><u class="n2yy">' + esc(q.w[0]) + '</u>' + esc(q.w.slice(1)) + '</b><i>' + esc(A[0]) + '</i></div></div>' + (p == null ? '' : nErr(q)); o.efb = function () { return efHand(q, p, q.w, A[0], A[1], n4V(q, q.w)); };
    o.after = function (rt) { var l = (rt || document).querySelector('#ltr'); if (!l) return; var big = Math.round(Math.min(innerHeight * .2, 200)), f = H('div', 'ltf', '<span>✅ 小寫 <b>' + esc(q.want) + '</b></span>'); f.appendChild(letterCanvas(q.want, big, '#0A5E2D', 1)); l.appendChild(f);
      var ln = R.lastLn && !R.lastLn.ok ? R.lastLn : null, m = $('#mysk'); if (m && ln && R.lastSk) m.appendChild(skCanvas(R.lastSk, Math.round(Math.min(innerHeight * .13, 130)), ln)); };
    o.say = q.w; o.sl = [n4V(q, q.w)]; o.show = q.w; o.nokw = 1; o.no3 = 1; return o; };

  /* ✏️ 看 圖 ➜ 兩個 空格 拼字：第一個 字母 已經 有；點 字母 ➜ 放進 亮 的 那 一格 */
  REN.ny = function (q, st) { $('#how').textContent = ''; n2Zh4(st); var my = QID, act = 0, B = q.bl.map(function (w) { var ps = []; for (var i = 1; i < w.length; i++) if (w[i] !== ' ') ps.push(i); var T = shuf(ps.map(function (i) { return w[i]; })), t = 0; while (T.join('') === ps.map(function (i) { return w[i]; }).join('') && t++ < 9) T = shuf(T); return { w: w, ps: ps, T: T, put: {} }; });
    st.appendChild(H('div', 'ask', '✏️ 看 圖 ➜ 點 字母，把 <b>兩個 空格</b> 拼 完'));
    var w = H('div', 'n4y'), r = H('div', 'n4r'), s = H('div', 'n4t'), tl = H('div', 'n4g'), ok = H('button', 'n2ok', '✔ 確定'); w.innerHTML = '<div class="n2u">' + gcPic(q.k) + '</div>'; r.appendChild(s); r.appendChild(tl); r.appendChild(ok); w.appendChild(r); st.appendChild(w);
    function full(b) { return b.ps.every(function (i) { return b.put[i] != null; }); }
    function str(b) { return b.w.split('').map(function (c, i) { return i === 0 || c === ' ' ? c : b.put[i] != null ? b.T[b.put[i]] : '_'; }).join(''); }
    function bh(k) { var b = B[k]; return '<span class="n4z' + (k === act ? ' cur' : '') + (full(b) ? ' full' : '') + '" data-nb="' + k + '"><span class="n4n">' + '①②'[k] + '</span><span class="n4q">' + b.w.split('').map(function (c, i) { return c === ' ' ? '<span class="n4p"></span>' : i === 0 ? '<span class="n4c g">' + c + '</span>' : '<button class="n4c' + (b.put[i] != null ? ' f' : '') + '" data-ns="' + i + '" data-nk="' + k + '">' + (b.put[i] != null ? b.T[b.put[i]] : '') + '</button>'; }).join('') + '</span><i>' + esc(q.bz[k]) + '</i></span>'; }
    function paint() { s.innerHTML = '<div class="n4d">' + window.n2W(q.tx[0]) + '<span class="n4nw">' + bh(0) + '<b class="n4dt">.</b></span></div><div class="n4d">' + window.n2W(q.tx[1].replace(/^\. /, '')) + '<span class="n4nw">' + bh(1) + '<b class="n4dt">.</b></span></div>';
      var b = B[act]; tl.innerHTML = b.T.map(function (c, i) { var u = b.ps.some(function (p) { return b.put[p] === i; }); return '<button class="n4v" data-nt="' + i + '"' + (u ? ' disabled' : '') + '>' + c + '</button>'; }).join(''); ok.disabled = !B.every(full); }
    function fin(el) { R.pre = null; var f = B.map(function (b) { return str(b) === b.w ? 1 : 0; }), k = R.k; R.nya = B.map(str); R.nh = f; R.frac = f[0] + f[1] === 2 ? 0 : f[0] + f[1];
      if (f[0] + f[1] === 2) { BUSY = false; good(el); var gn = $('#gain'); if (gn) gn.innerHTML = '<b>＋' + Math.round(R.pt * 20) / 10 + ' 分</b><span>✅ 兩格 都 對 ＝ 2 題 的 分</span>'; } else { BUSY = true; miss(R.nya); }
      R.res[k] = f[0]; R.res[k + 1] = f[1]; R.k = k + 1; dots(); $('#sc').textContent = R.score; }
    R.pre = function () { fin(null); };
    w.onclick = function (e) { if (BUSY || my !== QID) return; var b = e.target.closest('button'), z = e.target.closest('.n4z');
      if (b === ok) { if (!ok.disabled) fin(s); return; }
      if (b && b.dataset.nt != null) { var c = B[act], p = c.ps.filter(function (i) { return c.put[i] == null; })[0]; if (p != null) { c.put[p] = +b.dataset.nt; if (full(c) && !full(B[1 - act])) act = 1 - act; paint(); } return; }
      if (b && b.dataset.ns != null) { act = +b.dataset.nk; delete B[act].put[b.dataset.ns]; paint(); return; }
      if (z) { act = +z.dataset.nb; paint(); } }; paint(); };
  FB.ny = function (q, p) { var a = p && p.join ? p : null, bad = a ? q.bl.filter(function (w, i) { return a[i] !== w; }) : q.bl;
    var d = document.createElement('div'); d.innerHTML = gloss(q.en); [].forEach.call(d.querySelectorAll('.gw b'), function (b) { if (bad.indexOf(b.textContent.replace(/[.,?!]/g, '')) >= 0) b.classList.add('kwok'); });
    return { you: a && a.some(function (x) { return x.replace(/^./, '').replace(/[_ ]/g, ''); }) ? a.map(function (x, k) { return '<span class="n2sp">' + '①②'[k] + ' ' + x.split('').map(function (c, i) { return c === ' ' ? '&nbsp;' : c === q.bl[k][i] ? c : '<u class="n2xx">' + (c === '_' ? '&nbsp;' : esc(c)) + '</u>'; }).join('') + (x === q.bl[k] ? ' ✔' : '') + '</span>'; }).join('　') : '', nokw: 1, no3: 1,
      body: '<div class="gcfb n2fb">' + gcPic(q.k) + '</div>' + d.innerHTML + nErr(q), say: q.en, sl: [[q.v || '', q.en]], show: q.en }; };

  /* 📖 讀 短文 ➜ 三張 圖 選 一張（難 的 字 旁邊 的 中文 一直 看得到）*/
  REN.nr = function (q, st) { $('#how').textContent = ''; n2Zh4(st); st.appendChild(H('div', 'ask', '📖 讀 一讀 ➜ 選 對 的 <b>圖</b>'));
    var t = H('div', 'n4o'), o = shuf(q.o.slice()), w = H('div', 'gcw n4i'); t.innerHTML = q.ln.map(function (l) { return '<div class="n4d">' + window.n2W(l) + '</div>'; }).join('') + '<div class="n4d n4u">' + window.n2W(q.q) + '</div>';
    [].forEach.call(t.querySelectorAll('.n2w'), function (x) { if ((q.hw || []).indexOf(x.querySelector('b').textContent.replace(/[.,?!]/g, '').replace(/’/g, "'").toLowerCase()) >= 0) x.classList.add('hw'); });
    w.innerHTML = o.map(function (k, i) { return '<button class="gcp" data-k="' + k + '"><span class="gcn">' + (i + 1) + '</span>' + gcPic(k) + '</button>'; }).join(''); st.appendChild(t); st.appendChild(w);
    [].forEach.call(w.children, function (b) { b.onclick = function () { if (BUSY) return; var k = b.dataset.k; if (k === q.o[0]) { b.classList.add('ok'); good(b); } else { b.classList.add('no'); R.pick = k; miss(k); } }; }); };
  FB.nr = function (q, p) { var K = q.hw || [], L = String(q.tip || '').split('➜')[0], d = document.createElement('div'); d.innerHTML = q.ln.map(function (s) { return gloss(s); }).join('').replace(/ id="gls"/g, '').replace('class="gls"', 'class="gls" id="gls"');
    var ks = L.replace(/（[^）]*）/g, ' ').replace(/’/g, "'").toLowerCase().split(/[^a-z'-]+/).filter(function (x) { return x && ['a', 'my', 'in', 'the'].indexOf(x) < 0; }), all = ks.join(' ');
    [].forEach.call(d.querySelectorAll('.gw b'), function (b) { var x = b.textContent.replace(/[.,?!]/g, '').replace(/’/g, "'").toLowerCase(); if (ks.indexOf(x) >= 0 || (/ /.test(x) && all.indexOf(x) >= 0)) b.classList.add('kwok'); });
    return { you: p && p !== q.o[0] ? '<span class="gcy">' + gcPic(p) + '</span>' : '', nokw: 1, body: '<div class="n4x"><div class="gcfb n2fb">' + gcPic(q.o[0]) + '</div><div class="n4j">' + d.innerHTML + '</div></div>' + (q.tip ? '<div class="lnh">🔎 ' + esc(q.tip) + '</div>' : ''), say: q.en, sl: q.say, show: q.en, rep: 1 }; };
};
const CSS = `
.n2cd{display:flex;align-items:center;justify-content:center;width:100%;height:100%;min-height:clamp(120px,22vh,240px);font:700 clamp(44px,min(12vh,8.4vw),130px)/1 Andika,sans-serif;color:#1B2A6B}
.n2d.n2d3{grid-template-columns:repeat(3,1fr);width:min(100%,1200px)}.n2d.n2d3 .gcp{aspect-ratio:auto}.n2d3 .n2m{font-size:clamp(34px,5.4vh,58px)}
.n4w{display:flex;justify-content:center;align-items:stretch;gap:clamp(14px,3vw,44px);width:min(100%,1100px)}.n4a,.n4s{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;border-radius:26px;padding:12px;min-height:clamp(170px,30vh,320px);font-family:inherit}.n4a{background:#fff;color:#1B2A6B}.n4s{background:#17306E;border:5px solid #7FD4FF;color:#fff;cursor:pointer;transition:transform .15s}.n4s.on{background:#FFD54A;color:#3A2600;border-color:#fff;transform:scale(1.04);box-shadow:0 0 30px #FFD54A}
.n4l{font-size:clamp(22px,3vh,30px);font-weight:700}.n4b{font:700 clamp(84px,17vh,180px)/1.05 Andika,sans-serif}.n4k{font-size:clamp(70px,14vh,140px);line-height:1}
.n4f{display:flex;flex-direction:column;align-items:center;line-height:1.15}.n4f b{font:700 clamp(46px,8vh,86px)/1.1 Andika,sans-serif;color:#fff}.n4f b{display:flex;align-items:center;margin:.06em 0}.n4f u{text-decoration:none;border-radius:.16em;padding:0 .06em .06em;line-height:1.02}.n4x .n2fb{flex:0 1 auto;margin:0}.n4f i{font-style:normal;font-size:clamp(24px,3.2vh,34px);color:#FFE9A8}.n4e{font-size:clamp(40px,7vh,72px);line-height:1.1}
.n4h{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:8px;font-size:clamp(22px,2.8vh,28px);font-weight:700;color:#FFE9A8}.n4h b{font:700 clamp(34px,5vh,52px)/1 Andika,sans-serif;background:#fff;color:#1B2A6B;border-radius:14px;min-width:1.5em;padding:.12em 0 .2em;text-align:center}.n4h span{width:100%;text-align:center}
.n4x{display:flex;align-items:center;justify-content:center;gap:clamp(14px,3vw,44px);flex-wrap:nowrap}.n4j{display:flex;flex-direction:column;align-items:flex-start}
.n4y{display:flex;align-items:center;justify-content:center;gap:clamp(12px,2vw,30px);width:min(100%,1500px)}.n4y .n2u{width:clamp(230px,29vw,460px)}.n4r{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;gap:clamp(10px,2vh,24px)}.n4t{background:#fff;color:#1B2A6B;border-radius:24px;padding:10px 14px;width:100%;font-size:clamp(30px,4.4vh,48px)}.n4d{display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:center;row-gap:4px}.n4t .n4d+.n4d{border-top:2px dashed #D7DEEE;margin-top:6px;padding-top:6px}
.n4z{display:inline-flex;flex-direction:column;align-items:center;position:relative;border-radius:16px;padding:4px 8px 0 34px;margin:0 4px;border:4px solid transparent;cursor:pointer}.n4z.cur{border-color:#F59E0B;background:#FFF7D6}.n4z.full{background:#E9FFE8}.n4z>i{font-style:normal;font-size:.68em;color:#5B6478;line-height:1.25;min-height:1.25em}.n2off .n4z>i{visibility:hidden}.n4n{position:absolute;left:4px;top:10px;font-size:26px;font-weight:900;color:#B45309}.n4q{display:flex;gap:4px}.n4c{width:clamp(34px,3.5vw,58px);height:clamp(46px,7vh,72px);border:0;border-bottom:4px solid #94A3B8;border-radius:8px 8px 0 0;background:#F1F5FF;color:#1D4ED8;font:700 clamp(32px,5vh,52px)/1 Andika,sans-serif;padding:0;display:flex;align-items:center;justify-content:center;cursor:pointer}.n4c.g{background:none;color:#1B2A6B;border-color:transparent}.n4c.f{background:#fff;border-color:#F59E0B}.n4p{width:clamp(12px,1.6vw,26px)}
.n4g{display:flex;flex-wrap:wrap;justify-content:center;gap:clamp(8px,1vw,14px)}.n4v{width:clamp(62px,5.6vw,92px);height:clamp(64px,9.6vh,94px);border-radius:18px;border:4px solid #fff;background:linear-gradient(160deg,#7C3AED,#2563EB);color:#fff;font:700 clamp(38px,6vh,62px)/1 Andika,sans-serif;cursor:pointer;box-shadow:0 6px 0 rgba(0,0,0,.3)}.n4v:disabled{opacity:.16;box-shadow:none}
.n4o{background:#fff;color:#1B2A6B;border-radius:24px;padding:8px 18px;font-size:clamp(30px,4.3vh,48px);width:min(100%,1300px)}.n4o .n4u{border-top:3px solid #FFE0A3;margin-top:4px;padding-top:4px;color:#B45309;font-weight:700}.n2off .n4o .n2w.hw i{visibility:visible;color:#B45309;font-weight:700}.n4i{width:min(100%,1300px)}.n4i .gcp{flex:1 1 0;min-width:0}

body.f2on .rvpic svg.scv{height:2.3em}
#fb .gcfb{width:min(60vw,420px,40vh)}#fb .gcfb.n2fb{width:min(34vw,260px,32vh)}
.n4nw{display:inline-flex;align-items:flex-start;white-space:nowrap}.n4dt{line-height:1.7;margin-left:-2px}
@media (max-aspect-ratio:1/1){.gcw.n4i{grid-template-columns:repeat(3,1fr)}.n4h{gap:6px}.n4h span{width:auto}.n4h b{font-size:34px}.n4y{flex-direction:column}.n4y .n2u{width:min(38vw,310px)}.n4r{width:100%}.n4c{width:clamp(34px,5.4vw,52px)}.n4v{width:clamp(62px,9vw,86px)}.n4x{flex-wrap:wrap;gap:8px}}
`;
module.exports = { css: CSS, js: '(' + JS.toString() + ')();' };
