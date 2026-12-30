/* score/_sycut.js — ✂️ 切音節秒懂動畫（老師 2026-12-29 訊息 149 第 4 點：「無論答對或答錯，請一律播放：最秒懂 創意 有趣的動畫，呈現[音節切分的過程]以及[正確的發音]，單字下方請呈現雙語注音符號」）
 * 共用：phonics/go.js（拼字遊戲：切成 2 塊、拍手拍幾下、2 塊拼起來）、vs/_vs.js（左右對戰：切成 2 塊、拍幾下、有幾個音節）。只寫 ES5（iPad iOS 14）。
 * SYCUT.play(框, 資料, 唸(聲音) ➜ Promise, 演完, 快？)；資料 ＝ {w:'rabbit', zh:'兔子', ic:'🐰', au:整個字, p:[{au:這一塊, g:[[字母, [[注音, 小字]…], 母音?1, 不發音的字母(可省)]…]}…]}
 * 🔒 樣式名字一律 yq 開頭（2026-12-30：以前用 syh、syw，跟口說題 score/_say.js 撞名，麥克風的圓圈歪掉）
 * 四步：① 母音聲音一個一個亮（幾個母音聲音 ＝ 幾個音節）② 光刃切開 ③ 一塊一塊唸 ④ 合起來唸。演完，字和注音留在畫面上。量測 node phonics/_verify_sycut.js */
const css = '.yqc{font-size:60px;line-height:1.1;color:#fff;background:linear-gradient(#16235C,#0C1438);border-radius:20px;padding:10px 8px 12px;text-align:center;overflow:hidden;width:100%;box-sizing:border-box;position:relative}' +
  '.yqh{font-size:26px;font-weight:900;min-height:1.4em;line-height:1.4;color:#FFE38A;font-family:"Noto Sans TC","PingFang TC",sans-serif}.yqh i{font-style:normal;display:inline-block;min-width:1.4em;height:1.4em;line-height:1.4em;border-radius:50%;background:#FFD24A;color:#1C1400;margin-right:.4em}' +
  '.yqw{display:inline-flex;align-items:flex-start;justify-content:center;position:relative;padding:.86em 0 .08em;white-space:nowrap}' +
  '.yqp{display:inline-flex;align-items:flex-start;position:relative;border-radius:.2em;padding:.06em .02em .1em;margin:0;background:rgba(255,255,255,0);transition:margin .38s cubic-bezier(.2,1.5,.4,1),padding .38s,background-color .3s,transform .28s,box-shadow .28s}' +
  '.yql{display:inline-flex;flex-direction:column;align-items:center;position:relative;padding:0 .02em}.yql b{display:block;font-family:Andika,sans-serif;font-weight:700;font-size:1em;line-height:1.2;padding:0 .04em;border-radius:.16em;transition:background-color .25s,transform .25s}.yql b i{font-style:normal;opacity:.45}' +
  '.yql small{display:block;font-size:.4em;line-height:1.25;min-height:1.25em;font-weight:800;color:#CFE0FF;font-family:"Noto Sans TC","PingFang TC",sans-serif;white-space:nowrap}.yql small sup{font-size:.62em;line-height:0;vertical-align:.5em}' +
  '.yql.v.on b{background:#D01C36;transform:translateY(-.03em)}.yql.v.on small{color:#FFC2CA}.yql u{position:absolute;z-index:2;top:-1.55em;left:50%;margin-left:-.65em;width:1.3em;height:1.3em;line-height:1.3em;font-size:.42em;font-size:max(.42em,16px);border-radius:50%;background:#FFD24A;color:#1C1400;font-weight:900;text-decoration:none;opacity:0;transform:scale(.3);transition:opacity .2s,transform .28s cubic-bezier(.2,1.8,.4,1);font-family:Andika,sans-serif}.yql.v.on u{opacity:1;transform:scale(1)}.yqw.nn .yql u{opacity:0;transform:scale(.3)}' +
  '.yqw.cut .yqp{margin:0 .2em;padding:.06em .12em .1em}.yqw.cut .p0{background:#1D4FB8}.yqw.cut .p1{background:#0B7A43}.yqw.cut .p2{background:#6A35B5}.yqw.cut .p3{background:#A35200}' +
  /* 老師 2026-12-30 訊息 166-3：唸到哪一個音節，那個音節的母音字母稍微放大、稍微發光；拍手放在母音字母的正上方 */
  '.yqp.yq1{transform:scale(1.05);box-shadow:0 0 0 .06em #FFD24A;z-index:2}.yql.v b{transform-origin:50% 88%}.yqp.yq1 .yql.yqk b,.yql.v.yqm b{transform:scale(1.26);text-shadow:0 0 .12em #FFF3B8,0 0 .3em #FFD24A;box-shadow:0 0 .3em .04em rgba(255,214,90,.8)}' +
  '.yql.yqk:before,.yqw.all .yql.yqh1:before{content:"👏";position:absolute;z-index:3;left:50%;font-size:.5em;top:-1.62em;margin-left:-.62em;width:1.24em;text-align:center;line-height:1.2;font-weight:400;text-shadow:none}.yql.yqk:before{animation:yqcl .42s ease-out both}@keyframes yqcl{0%{transform:scale(.6);opacity:.2}45%{transform:scale(1.22);opacity:1}100%{transform:scale(1)}}.yqw.all .yql.yqh1:before{font-size:.42em;top:-1.45em}' +
  '.yqw.all .yqp{margin:0;padding:.06em .02em .1em;background:rgba(255,255,255,0)}.yqw.all .yqp.odd{background:rgba(255,255,255,.13)}.yqw.gold .yql b{color:#FFE38A}.yqw.gold .yql.v.on b{color:#fff}' +
  '.yqbl{position:absolute;top:.3em;height:1.9em;width:.09em;margin-left:-.045em;border-radius:1em;background:linear-gradient(rgba(255,240,170,0),#FFF3B8 22%,#FFD24A 78%,rgba(255,210,74,0));transform-origin:50% 0;transform:rotate(14deg) scaleY(0);opacity:0;pointer-events:none}.yqbl.go{animation:yqbl .5s ease-out both}@keyframes yqbl{0%{transform:rotate(14deg) scaleY(0);opacity:1}45%{transform:rotate(14deg) scaleY(1);opacity:1}100%{transform:rotate(14deg) scaleY(1);opacity:0}}' +
  '.yqf{font-size:26px;line-height:1.4;font-weight:800;color:#E8EEFF;font-family:"Noto Sans TC","PingFang TC",sans-serif}.yqi{display:inline-block;vertical-align:middle;line-height:1}.yqi svg{height:1.3em;width:1.3em;display:block}.yqf b{font-family:Andika,sans-serif;color:#FFE38A;font-weight:700;letter-spacing:.02em}.yqc.sm .yqh,.yqc.sm .yqf{font-size:21px}.yqc.sm{padding:4px 6px 6px}.wsy{width:100%;max-width:760px;margin:0 auto}';
/* 拼字遊戲的字（phonics/_go_build.js 的 W[w]）➜ 動畫要的資料；網頁和 build 用同一個（ES5）*/
function from(x) { function zz(L) { return (L || []).map(function (t) { return [t[0], t[1] || '']; }); } function sil(L) { return (L || []).map(function (g) { return g[0].split('').map(function () { return g[1] ? 'x' : '.'; }).join(''); }).join(''); }
  if (x.syl) return { w: x.w, zh: x.zh, ic: x.ic || '', au: x.au, p: x.syl.map(function (y) { return { au: y.au, g: ['h', 'c', 'f'].filter(function (k) { return y[k]; }).map(function (k) { return [y[k].l, zz(y[k].z), k === 'c' ? 1 : 0, sil(y[k].gr)]; }) }; }) };
  if (!x.g || !x.cut) return null; var P = [[], []], n = 0; x.g.forEach(function (g) { P[n >= x.cut ? 1 : 0].push([g.l, zz(g.z), g.v ? 1 : 0, g.x ? g.l.replace(/./g, 'x') : '']); n += g.l.length; });
  return { w: x.w, zh: x.zh, ic: x.ic || '', au: x.au, p: P.map(function (g, i) { return { au: 'sy_' + x.w + '_' + i, g: g }; }) }; }
const js = '(function(){' + from.toString() + ';(' + function (from) {
  if (window.SYCUT) return;
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function lt(g, n) { var sil = g[3] || '', L = String(g[0]), a = 0, h = ''; while (a < L.length) { h += sil.charAt(a) === 'x' ? '<i>' + esc(L.charAt(a)) + '</i>' : esc(L.charAt(a)); a++; }
    return '<span class="yql' + (g[2] ? ' v' : '') + '">' + (n ? '<u>' + n + '</u>' : '') + '<b>' + h + '</b><small>' + (g[1] || []).map(function (t) { return '<span>' + esc(t[0]) + (t[1] ? '<sup>' + esc(t[1]) + '</sup>' : '') + '</span>'; }).join('') + '</small></span>'; }
  function play(box, x, say, cb, fast, still) {
    var n = x.p.length, k = 0, vn = 0, h = x.p.map(function (p, i) { var one = 0; return '<span class="yqp p' + i + (i % 2 ? ' odd' : '') + '">' + p.g.map(function (g) { var v = g[2] && !one ? (one = 1, ++vn) : 0; return lt(g, v); }).join('') + '</span>'; }).join('');
    box.innerHTML = '<div class="yqc"><div class="yqh"></div><div class="yqw">' + h + '</div><div class="yqf">' + (x.ic ? '<span class="yqi">' + x.ic + '</span> ' : '') + esc(x.zh || '') + '　<b>' + x.p.map(function (p) { return esc(p.g.map(function (g) { return g[0]; }).join('')); }).join(' · ') + '</b></div></div>';
    var R = box.firstChild, W = R.querySelector('.yqw'), H = R.querySelector('.yqh'), P = [].slice.call(W.querySelectorAll('.yqp')), V = P.map(function (p) { return p.querySelector('.yql.v'); }), F = R.querySelector('.yqf'), D = [];
    F.style.visibility = 'hidden'; if (x.nf) F.style.display = 'none';
    /* 字的大小：切開以後也放得進這一格 */
    function fit() { var sm = R.clientWidth < 560 || window.innerHeight < 520; R.classList.toggle('sm', sm); R.style.fontSize = '100px'; W.className = 'yqw cut'; W.style.transition = 'none'; P.forEach(function (p) { p.style.transition = 'none'; }); void W.offsetWidth; var w = W.offsetWidth + 14, s = Math.min(100 * (R.clientWidth - 20) / w, x.max || (window.innerHeight < 520 ? 58 : 96), R.clientWidth * .2, window.innerHeight * (x.mh || .13)); R.style.fontSize = Math.max(24, Math.floor(s)) + 'px'; W.className = 'yqw'; void W.offsetWidth; P.forEach(function (p) { p.style.transition = ''; }); }
    fit();
    function live() { return document.documentElement.contains(R); }
    function w8(ms) { return new Promise(function (ok) { setTimeout(ok, fast ? Math.max(10, ms / 14) : ms); }); }
    function sp(a) { return Promise.race([Promise.resolve().then(function () { return a ? say(a) : 0; }).then(null, function () {}), w8(fast ? 6000 : 3800)]); }   /* 保險：聲音卡住也會往下走 */
    function cap(i, t) { k = i; H.innerHTML = '<i>' + i + '</i>' + t; }
    function each(L, f) { return L.reduce(function (q, e, i) { return q.then(function () { return live() ? f(e, i) : 0; }); }, Promise.resolve()); }
    /* 合起來唸：母音也照順序一個一個放大發光（時間照每一塊唸多久估）*/
    function glide() { var a = 0, m = 0, i; for (i = 0; i < n; i++) m += D[i] || 400; V.forEach(function (e, j) { var s = a / m * m * .68; a += D[j] || 400; setTimeout(function () { if (!live()) return; V.forEach(function (v) { if (v) v.classList.remove('yqm'); }); if (e) e.classList.add('yqm'); }, s); }); setTimeout(function () { V.forEach(function (v) { if (v) v.classList.remove('yqm'); }); }, m * .68 + 260); }
    if (still) { V.forEach(function (e) { if (e) e.classList.add('yqh1'); }); F.style.visibility = ''; H.innerHTML = n + ' 個音節'; V.forEach(function (e) { if (e) e.classList.add('on'); }); W.classList.add('nn'); W.classList.add('all'); return R; }   /* 還沒輪到這一邊：先放著，不演 */
    cap(1, n + ' 個母音聲音 ＝ ' + n + ' 個音節');
    w8(260).then(function () { return each(V, function (e) { if (e) e.classList.add('on'); return w8(420); }); }).then(function () { return w8(260); }).then(function () { if (!live()) return 0;
      if (n < 2) return 0; cap(2, '切開'); W.classList.add('nn');
      for (var i = 0; i < n - 1; i++) { var b = document.createElement('i'); b.className = 'yqbl go'; b.style.left = (P[i].offsetLeft + P[i].offsetWidth) + 'px'; b.style.animationDelay = i * .12 + 's'; W.appendChild(b); }
      return w8(230 + n * 60).then(function () { W.classList.add('cut'); return w8(520); }); })
    .then(function () { if (!live()) return 0; cap(3, n > 1 ? '一塊一塊唸，一塊拍一下' : '拍一下'); if (n < 2) W.classList.add('nn'); return n < 2 ? 0 : each(P, function (p, i) { var t0 = Date.now(); p.classList.add('yq1'); if (V[i]) V[i].classList.add('yqk'); return sp(x.p[i].au).then(function () { D[i] = Math.max(120, Date.now() - t0); return w8(160); }).then(function () { p.classList.remove('yq1'); if (V[i]) V[i].classList.remove('yqk'); }); }); })
    .then(function () { if (!live()) return 0; if (n > 1) cap(4, '合起來唸'); else P[0].classList.add('yq1'); W.classList.remove('cut'); W.classList.add('all'); W.classList.add('gold'); F.style.visibility = ''; V.forEach(function (e) { if (e) e.classList.add('yqh1'); }); if (n < 2 && V[0]) V[0].classList.add('yqk'); return w8(n > 1 ? 380 : 60).then(function () { if (!live()) return 0; if (n > 1) glide(); return sp(x.au); }); })
    .then(function () { return w8(420); }).then(function () { if (P[0]) P[0].classList.remove('yq1'); V.forEach(function (e) { if (e) { e.classList.remove('yqk'); e.classList.remove('yqm'); } }); R.setAttribute('data-done', '1'); if (live() && cb) cb(); });
    return R; }
  window.SYCUT = { play: play, from: from, still: function (box, x) { return play(box, x, null, null, 0, 1); } };
} + ')(from);})();';
module.exports = { css, js, from };
