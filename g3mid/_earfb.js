/* g3mid/_earfb.js — 2026-12-25 第一百五十次：聽力〔字首音〕的答錯頁＝「秒懂重點」（三年級 g3mid、四年級 midterm 共用）
 * 老師 12/24 第 9 點：「聽力題目：[字首音]：錯題分析：缺點是：文字太多、太擠，版面太複雜，學生看不懂意思，也看不出來重點在哪裡。
 *   因此，請您優化成『秒懂重點』、簡潔清爽的版面，幫助學生秒懂：答錯什麼、什麼才是正確答案。」
 * 版面只有三樣東西：左邊「✖ 你選的」（小、暗、紅色 ✖）、右邊「✔ 正確答案」（整塊亮黃色、最大；老師 12/25：一秒分得出來）、下面那個字（那個字母放大，上面一個注音）。
 *   拿掉：整句、比一比、💡 說明、🔍 關鍵在這裡、唸 2 次、① ② 圓圈。
 * 自己演：那個字 ➜ 正確的聲音 ➜ 字母飛到那個字的最前面、聲音再一次 ➜ 那個字（字、聲音各兩次；唸到哪裡，那裡變大）。
 * 用法（網頁裡要先有 sayList、stopSay；aud(碼,'S') ＝ phonics/au/s_碼.mp3）：
 *   EFB.one({you:'v', ok:'f', w:'fan', zh:'電風扇', ic:'🪭', sl:['M1','fan'], late:1})      聽一個字 ➜ 第一個字母（late ＝ 時間到）
 *   EFB.two({you:'same', same:false, a:{w,zh,ic,tag}, b:{…}, sl:[[..],[..]]})              兩個字：一樣嗎
 *   EFB.word({you:'zit', w:'sit', zh, ic, sl})                                              聽一個字 ➜ 選那個字（只差一個聲音）
 *   EFB.hand({you:HTML, ok:HTML, want:'g', w, zh, ic, sl})                                  聽一個字 ➜ 寫第一個字母
 *   都回傳 { ef:1, body, sl, zhs, dmr }；EFB.run(box, 還在這一題嗎(), 做完()) 演一次；EFB.again(box) ＝〔🔊 再聽〕 */
function EFBSRC() {
  var S = { cur: null, tk: 0, pend: null }, E = function (s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); };
  /* 開頭的字母 ➜ [單獨的聲音 phonics/au/s_?, 注音, 右上角小的（先唸）]；沒有注音的（v z th）＝ 空的，只有聲音 */
  var ON = { a: ['ae', 'ㄚ', 'ㄝ'], b: ['b', 'ㄅ'], c: ['k', 'ㄎ'], ch: ['ch', 'ㄔ'], d: ['d', 'ㄉ'], e: ['eh', 'ㄝ'], f: ['f', 'ㄈ'], g: ['g', 'ㄍ'], h: ['h', 'ㄏ'], i: ['ih', 'ㄜ', '一'], j: ['j', 'ㄓ'], k: ['k', 'ㄎ'], l: ['l', 'ㄌ'], m: ['m', 'ㄇ'], n: ['n', 'ㄋ'],
    o: ['aa', 'ㄚ'], p: ['p', 'ㄆ'], ph: ['f', 'ㄈ'], qu: ['kw', 'ㄎ\nㄨ'], r: ['r', 'ㄖ\nㄨ'], s: ['s', 'ㄙ'], sh: ['sh', 'ㄕ'], t: ['t', 'ㄊ'], th: ['th', ''], u: ['uh', 'ㄜ'], v: ['v', ''], w: ['w', 'ㄨ'], wh: ['w', 'ㄨ'], y: ['y', '一'], z: ['z', ''] };
  /* 最後的字母（輕輕的）*/
  var OFF = { b: ['eb', 'ㄅ', '〃'], d: ['ed', 'ㄉ', '〃'], g: ['eg', 'ㄍ', '〃'], k: ['ek', 'ㄎ', '〃'], p: ['ep', 'ㄆ', '〃'], t: ['et', 'ㄊ', '〃'], m: ['em', 'ㄇ', '～'], n: ['nv', 'ㄋ', '～'], l: ['el', 'ㄛ'], s: ['s', 'ㄙ'], x: ['x', 'ㄎ\nㄙ'], f: ['f', 'ㄈ'], z: ['z', ''] };
  /* 開頭的聲音跟上面的表不一樣的字：[幾個字母, 聲音, 注音, 小的]；'' ＝ 不放聲音、不放注音 */
  var XW = /*XW*/{}/*XW*/;
  S.on = function (w) { var l = String(w).toLowerCase(), x = XW[l]; if (x) return { i: 0, n: x[0], k: x[1], z: x[2] || '', y: x[3] || '' }; var d = l.slice(0, 2), m = ON[d] ? d : l[0], v = ON[m] || ['', '']; return { i: 0, n: m.length, k: v[0], z: v[1] || '', y: v[2] || '' }; };
  /* 兩個字從哪裡開始不一樣：只差一個字母 ＝ 有那個聲音；差很多 ＝ 只標出來 */
  S.dif = function (w, o) { var a = String(w).toLowerCase(), b = String(o).toLowerCase(), i = 0, z = 0; while (i < a.length && i < b.length && a[i] === b[i]) i++; while (z < a.length - i && z < b.length - i && a[a.length - 1 - z] === b[b.length - 1 - z]) z++;
    var n = Math.max(1, a.length - i - z), v = ['', '']; if (i >= a.length) { i = a.length - 1; n = 1; } if (!i) { v = S.on(w); if (n <= v.n) return v; v = ['', '']; } else if (n === 1 && a.length === 3) v = i === 1 ? ON[a[1]] || v : OFF[a[2]] || v; return { i: i, n: n, k: v[0] || '', z: v[1] || '', y: v[2] || '' }; };
  var mark = function (w, p, c) { return E(w.slice(0, p.i)) + '<u class="eff ' + (c || '') + '"' + (p.z ? ' data-z="' + E(p.z) + '"' : '') + (p.y ? ' data-y="' + E(p.y) + '"' : '') + ' data-s="' + E(p.k) + '">' + E(w.slice(p.i, p.i + p.n)) + '</u>' + E(w.slice(p.i + p.n)); },
    cell = function (w, zh, p, c, id) { return '<div class="gls"' + (id ? ' id="gls"' : '') + '><span class="gw"><b>' + (p ? mark(w, p, c) : E(w)) + '</b><i>' + E(zh) + '</i></span></div>'; },
    pic = function (ic) { return ic ? '<span class="efi">' + ic + '</span>' : ''; },
    card = function (k, t, h, s, c) { return '<div class="efc ' + k + '"><em>' + (k === 'no' ? '✖ ' : '✔ ') + t + '</em><div class="efl' + (s ? ' tap' : '') + (c || '') + '"' + (s ? ' data-s="' + E(s) + '"' : '') + '>' + h + '</div></div>'; },
    top = function (you, ok, late) { return '<div class="eft">' + (you || (late ? '<div class="efc no late"><em>⏰ 時間到</em></div>' : '')) + ok + '</div>'; },
    big = function (c) { var p = S.on(c); return { h: '<b' + (p.z ? ' data-z="' + E(p.z) + '"' : '') + (p.y ? ' data-y="' + E(p.y) + '"' : '') + '>' + E(c) + '</b>', s: p.k }; },
    out = function (k, o, body, zhs) { var ml = 0, lim = k === 'one' || k === 'pc' ? 9 : k === 'wd' ? 5 : 4; body.replace(/<div class="gls"[^>]*><span class="gw"><b>(.*?)<\/b>/g, function (x, w) { ml = Math.max(ml, w.replace(/<[^>]*>/g, '').length); });
      var r = { ef: 1, body: '<div class="ef ef' + k + (/data-z="[^"\n]*\n/.test(body) ? ' eftall' : '') + '" data-ef="' + k + '"' + (ml > lim ? ' style="--k:' + (lim / ml).toFixed(3) + '"' : '') + '>' + body + '</div>', sl: k === 'two' || k === 'row' ? o.sl : [o.sl], zhs: zhs, nokw: 1, no3: 1, rep: 1, dmr: function (b, al, dn) { S.run(b, al, dn, r); } }; r.dmr.n = 1; r.k = k; return r; };
  /* 聽一個字 ➜ 第一個字母 */
  S.one = function (o) { var p = o.part || S.on(o.w), ok = big(o.ok), y = o.you ? big(o.you) : null; if (o.part || XW[String(o.w).toLowerCase()]) { ok.h = '<b' + (p.z ? ' data-z="' + E(p.z) + '"' : '') + (p.y ? ' data-y="' + E(p.y) + '"' : '') + '>' + E(o.ok) + '</b>'; ok.s = p.k; }
    return out('one', o, top(y ? card('no', '你選的', y.h, y.s) : '', card('ok', '正確答案', ok.h, ok.s), o.late) + '<div class="efw">' + pic(o.ic) + cell(o.w, o.zh, p, '', 1) + '</div>', o.zh); };
  /* 聽一個字 ➜ 寫第一個字母（你寫的／正確的都畫在四條線上）*/
  S.hand = function (o) { var p = S.on(o.w); return out('one', o, top(o.you ? card('no', '你寫的', o.you, '', ' nox') : '', card('ok', '正確答案', o.ok), o.late) + '<div class="efw">' + pic(o.ic) + cell(o.w, o.zh, p, '', 1) + '</div>', o.zh); };
  var SD = { same: '<b>Same</b><i>一樣</i>', diff: '<b>Different</b><i>不一樣</i>' };
  /* 兩個字：開頭（或中間）的聲音一樣嗎 */
  S.two = function (o) { var a = o.a, b = o.b, pa = o.whole ? (o.same ? null : S.dif(a.w, b.w)) : S.on(a.w), pb = o.whole ? (o.same ? null : S.dif(b.w, a.w)) : S.on(b.w), q = function (x, p, c, id) { return '<div class="efq' + (x.ic ? '' : ' noi') + '">' + (x.tag ? '<span class="efg">' + x.tag + '</span>' : '') + pic(x.ic) + cell(x.w, x.zh, p, c, id) + '</div>'; };
    return out('two', o, top(o.you ? card('no', '你選的', SD[o.you]) : '', card('ok', '正確答案', SD[o.same ? 'same' : 'diff']), o.late) + '<div class="efp">' + q(a, pa, o.same ? 'c' : 'a', 1) + q(b, pb, o.same ? 'c' : 'b') + '</div>', o.same ? '一樣' : '不一樣'); };
  /* 聽一個字 ➜ 選那個字 */
  S.word = function (o) { var p = o.you || o.alt ? S.dif(o.w, o.you || o.alt) : S.on(o.w); return out('wd', o, top(o.you ? card('no', '你選的', cell(o.you, o.yz || '', S.dif(o.you, o.w), 'x')) : '', card('ok', '正確答案', cell(o.w, o.zh, p, '', 1)), o.late) + (o.ic ? '<div class="efw">' + pic(o.ic) + '</div>' : ''), o.zh); };
  /* 聽一個字 ➜ 點錯圖：兩張圖（你選的、正確的），圖下面是那個字 */
  S.pics = function (o) { var c = function (x, id) { return pic(x.ic) + cell(x.w, x.zh, null, '', id); }; return out('pc', o, top(card('no', '你選的', c(o.you)), card('ok', '正確答案', c(o.ok, 1))), o.ok.zh); };
  /* 聽 3 個字 ➜ 照順序排：一格一格 ①②③（錯的那一格下面寫「你放 哪一個」）*/
  S.row = function (o) { return out('row', o, '<div class="efr">' + o.L.map(function (x, i) { return '<div class="efq' + (x.ok ? '' : ' bad') + (x.ic ? '' : ' noi') + '"><span class="efn">' + (i + 1) + '</span>' + pic(x.ic) + cell(x.w, x.zh, S.on(x.w), '', i ? 0 : 1) + '<span class="efz ' + (x.ok ? 'y">✔' : 'n">✖ ' + (x.you ? '你放 <b>' + E(x.you) + '</b>' : '沒有放')) + '</span></div>'; }).join('') + '</div>', o.L.map(function (x) { return x.zh; }).join('、')); };
  /* 演一次 */
  S.run = function (box, alive, done, r) { r = r || S.cur; if (!r) { if (done) done(); return; } S.cur = r; var my = ++S.tk, F = window.__NOGO || window.__EFFAST ? .1 : 1, $1 = function (s) { return box.querySelector(s); }, A = function (s) { return [].slice.call(box.querySelectorAll(s)); }, ok = function () { return my === S.tk && alive(); }, T = function (f, ms) { setTimeout(function () { if (ok()) f(); }, ms * F); };
    S.pend = done || null; S.al = alive; var u = A('.eff'), g = A('.gls .gw'), L = [], k = 0, root = $1('.ef'), nx = function () { if (!ok()) return; var f = L[k++]; if (f) f(); else { S.pend = null; if (done) done(); } }, off = function () { A('.efon').forEach(function (e) { e.classList.remove('efon'); }); };
    if (!root) { S.pend = null; if (done) done(); return; } off(); root.classList.remove('land');
    var word = function (i) { L.push(function () { var e = r.k === 'wd' || r.k === 'pc' ? $1('.efc.ok .gw') : g[i]; if (e) e.classList.add('efon'); sayList([r.sl[i]], function () { off(); T(nx, 260); }); }); },
      snd = function (e, c) { if (!e || !c) return; L.push(function () { e.classList.add('efon'); sayList([['S', c]], function () { off(); T(nx, 260); }); }); },
      fly = function (from, to) { if (!from || !to) return; L.push(function () { var a = from.getBoundingClientRect(), b = to.getBoundingClientRect(), c = document.createElement('div'); c.className = 'effly'; c.textContent = to.textContent; c.style.cssText = 'left:' + (a.left + a.width / 2) + 'px;top:' + (a.top + a.height / 2) + 'px;font-size:' + getComputedStyle(to).fontSize; document.body.appendChild(c); to.style.opacity = '.12'; void c.offsetWidth; c.style.transform = 'translate(-50%,-50%) translate(' + ((b.left + b.width / 2) - (a.left + a.width / 2)) + 'px,' + ((b.top + b.height / 2) - (a.top + a.height / 2)) + 'px) scale(1)'; setTimeout(function () { if (c.parentNode) c.parentNode.removeChild(c); to.style.opacity = ''; }, 460 * F); T(nx, 480); }); };
    if (r.k === 'one') { var cb = $1('.efc.ok .efl b'), s1 = u[0] ? u[0].dataset.s : ''; word(0); snd($1('.efc.ok'), s1); fly(cb || $1('.efc.ok .efl'), u[0]); snd(u[0], s1); word(0); }
    else if (r.k === 'two') { word(0); word(1); if (u[0]) { snd(u[0], u[0].dataset.s); snd(u[1], u[1] && u[1].dataset.s); } word(0); word(1); }
    else if (r.k === 'row') { r.sl.forEach(function (x, i) { word(i); }); A('.efr .efq').forEach(function (b, i) { if (b.classList.contains('bad') && u[i]) { snd(u[i], u[i].dataset.s); word(i); } }); }
    else if (r.k === 'pc') { word(0); word(0); }
    else { var w = $1('.efc.ok .eff'); word(0); snd(w, w && w.dataset.s); word(0); }
    T(nx, 420); };
  S.again = function (box) { if (S.cur && box.querySelector('.ef')) S.run(box, S.al || function () { return true; }, S.pend, S.cur); };
  /* 點字母卡 ＝ 聽那個字母的聲音 */
  document.addEventListener('click', function (e) { var t = e.target.closest ? e.target.closest('.efl.tap') : null; if (!t || !t.dataset.s) return; t.classList.add('efon'); sayList([['S', t.dataset.s]], function () { t.classList.remove('efon'); }); });
  return S;
}
const CSS = `
/* 聽力〔字首音〕答錯頁：秒懂重點（g3mid/_earfb.js）*/
.ef{--e0:min(1.2vh,1.3vw);--e:var(--e0);display:flex;flex-direction:column;align-items:center;gap:calc(var(--e)*3);margin:0 auto}
.ef.efone{gap:calc(var(--e)*6.6)}
.eft{display:flex;justify-content:center;align-items:center;gap:calc(var(--e)*7)}
.efc{display:flex;flex-direction:column;align-items:center;gap:calc(var(--e)*1)}
.efc.no{--e:calc(var(--e0)*.74)}
/* 2026-12-30 放不下的時候整個一起縮小，不可以只縮小單字（以前橫的平板上圖很大、單字很小）*/
#fb .box.f1 .ef{--e:calc(var(--e0)*.9)}#fb .box.f2 .ef{--e:calc(var(--e0)*.82)}#fb .box.f3 .ef{--e:calc(var(--e0)*.74)}#fb .box.f1 .ef .gw b,#fb .box.f2 .ef .gw b,#fb .box.f3 .ef .gw b{font-size:calc(var(--e)*11*var(--k,1))}#fb .box.f1 .ef .gw i,#fb .box.f2 .ef .gw i,#fb .box.f3 .ef .gw i{font-size:max(18px,calc(var(--e)*4.4))}#fb .box .eftwo .efq .efi{font-size:calc(var(--e)*7);margin-bottom:calc(var(--e)*5.6)}#fb .box .eftwo.eftall .efq .efi{margin-bottom:calc(var(--e)*9.6)}.efc>em{font-style:normal;font-weight:900;font-size:calc(var(--e0)*3.9);line-height:1.3;white-space:nowrap;color:#fff;border-radius:99px;padding:0 .7em}.efc.no>em{background:#E5213F;font-size:calc(var(--e0)*3.2)}.efc.ok>em{background:#FFE13A;color:#0B3D1C}
.efl{position:relative;box-sizing:border-box;min-width:calc(var(--e)*20);min-height:calc(var(--e)*19);padding:calc(var(--e)*1) calc(var(--e)*2.4);border-radius:calc(var(--e)*3);background:#fffdf4;color:#143D9E;display:flex;flex-direction:column;align-items:center;justify-content:center;transition:transform .22s,box-shadow .22s}
.efl.tap{cursor:pointer}.efc.no .efl{background:#A9BAB1;color:#3F4B46}.efc.ok .efl{background:#FFE13A;box-shadow:0 0 0 calc(var(--e)*.7) #fff,0 0 calc(var(--e)*5) rgba(255,214,40,.85);animation:efp .45s cubic-bezier(.2,1.6,.4,1) .12s both}
.efc.late{align-self:center}.efc.no{animation:efs .4s}
@keyframes efp{from{transform:scale(.5);opacity:0}}@keyframes efs{25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}
.efl>b{position:relative;font-family:Andika,Arial,sans-serif;font-weight:700;font-size:calc(var(--e)*13.5);line-height:1.12}
.efl>i{font-style:normal;font-weight:800;font-size:calc(var(--e)*4.4);line-height:1.25}
.eftwo .efl>b,.eftwo .efl{min-height:0}.eftwo .efl>b{font-size:calc(var(--e)*6)}.eftwo .efl{min-width:calc(var(--e)*28);padding:calc(var(--e)*1.2) calc(var(--e)*2.4)}.eftwo .eft{gap:calc(var(--e)*5)}
.efl>b[data-z]::before{content:attr(data-z)}.efl>b[data-z]::before,.efl>b[data-y]::after{position:absolute;white-space:pre;font-family:"Noto Sans TC","Microsoft JhengHei",sans-serif;font-weight:800;line-height:1}
.efl>b[data-z]{margin-right:1.0em;margin-left:0}.efl>b[data-z]::before{left:112%;top:50%;transform:translateY(-50%);font-size:.4em;color:#A34A06;background:#FFF9DC;border-radius:.24em;padding:.16em .22em}.efl>b[data-y]::after{content:attr(data-y);left:calc(112% + .66em);top:30%;font-size:.24em;color:#B4530A}
.efc.no .efl>b[data-z]::before,.efc.no .efl>b[data-y]::after{color:#4F5B56;background:#C4D0CA}.efc.no .efl>b[data-y]::after{background:none}
.efw{display:flex;align-items:center;justify-content:center;gap:calc(var(--e)*3)}
.efi{font-size:calc(var(--e)*13);line-height:1.1;display:inline-flex;align-items:center;justify-content:center}.efi img,.efi svg{height:calc(var(--e)*15);width:auto;border-radius:calc(var(--e)*1.6);background:#fff}
#fb .ef .gls,#wf .ef .gls,#okv .ef .gls,.wrv .ef .gls,.ef .gls{display:flex;justify-content:center;gap:0;margin:0}
#fb .ef .gw,#wf .ef .gw,#okv .ef .gw,.wrv .ef .gw,.ef .gw{display:flex;flex-direction:column;align-items:center;transition:transform .2s;padding:0 calc(var(--e)*1)}
#fb .ef .gw b,#wf .ef .gw b,#okv .ef .gw b,.wrv .ef .gw b,.ef .gw b{font-family:Andika,Arial,sans-serif;font-size:calc(var(--e)*11*var(--k,1));line-height:1.2;color:#fff;letter-spacing:.01em;white-space:nowrap}
#fb .ef .gw i,#wf .ef .gw i,#okv .ef .gw i,.wrv .ef .gw i,.ef .gw i{font-style:normal;font-size:calc(var(--e)*4.6);line-height:1.3;color:#fff;font-weight:800;white-space:nowrap;min-height:0}
.eff{position:relative;display:inline-block;text-decoration:none;color:#14244F;background:#FFD23E;border-radius:.16em;padding:0 .1em;margin:0 .05em;line-height:1.02;transition:transform .2s,opacity .15s,box-shadow .2s}.eff.a{background:#2F6BFF}.eff.b{background:#F26A1B}.eff.c{background:#0F9D58}.eff.x{background:#FFDBE0}.efc.ok .eff{background:#fff;box-shadow:0 0 0 calc(var(--e)*.5) #0C8A40}.efc.no .eff{box-shadow:0 0 0 calc(var(--e)*.4) #E5213F}#fb .ef .gw b u.eff,#wf .ef .gw b u.eff,.wrv .ef .gw b u.eff,.ef .gw b u.eff{color:#14244F}#fb .ef .gw b u.eff.a,#fb .ef .gw b u.eff.b,#fb .ef .gw b u.eff.c,#wf .ef .gw b u.eff.a,#wf .ef .gw b u.eff.b,#wf .ef .gw b u.eff.c,.wrv .ef .gw b u.eff.a,.wrv .ef .gw b u.eff.b,.wrv .ef .gw b u.eff.c,.ef .gw b u.eff.a,.ef .gw b u.eff.b,.ef .gw b u.eff.c{color:#fff}
.eff[data-z]::before,.eff[data-y]::after{position:absolute;white-space:pre;font-family:"Noto Sans TC","Microsoft JhengHei",sans-serif;font-weight:800;line-height:1;color:#FFE07A}
.eff[data-z]::before{content:attr(data-z);left:50%;bottom:102%;transform:translateX(-50%);font-size:.42em}.eff[data-y]::after{content:attr(data-y);left:calc(50% + .78em);bottom:calc(102% + .72em);font-size:.27em}.eff.a[data-z]::before,.eff.a[data-y]::after{color:#A9C8FF}.eff.b[data-z]::before,.eff.b[data-y]::after{color:#FFC08A}.eff.c[data-z]::before,.eff.c[data-y]::after{color:#8CF0B8}
.efwd .gw{color:#143D9E}#fb .efpc .gw b,#wf .efpc .gw b,.wrv .efpc .gw b,.efpc .gw b,#fb .efwd .gw b,#wf .efwd .gw b,#okv .efwd .gw b,.wrv .efwd .gw b,.efwd .gw b{color:#143D9E;font-size:calc(var(--e)*9.4*var(--k,1))}#fb .efpc .gw i,#wf .efpc .gw i,.wrv .efpc .gw i,.efpc .gw i,#fb .efwd .gw i,#wf .efwd .gw i,#okv .efwd .gw i,.wrv .efwd .gw i,.efwd .gw i{color:#143D9E}.efwd .eff[data-z]::before,.efwd .eff[data-y]::after{color:#A34A06}#fb .efc.no .gw b,#wf .efc.no .gw b,#okv .efc.no .gw b,.wrv .efc.no .gw b,.efc.no .gw b,#fb .efc.no .gw i,#wf .efc.no .gw i,.wrv .efc.no .gw i,.efc.no .gw i{color:#3F4B46}.efwd .efl{padding-top:calc(var(--e)*5.4);min-width:calc(var(--e)*26)}
.efone.eftall{gap:calc(var(--e)*10.6)}.eftall .efq .efi{margin-bottom:calc(var(--e)*9.4)}.eftall .efq.noi{padding-top:calc(var(--e)*10)}.efwd.eftall .efl{padding-top:calc(var(--e)*9)}.efr .efq.noi .efn{margin-bottom:calc(var(--e)*5)}.eftall .efr .efq.noi .efn{margin-bottom:calc(var(--e)*9)}
.efp{display:flex;justify-content:center;gap:calc(var(--e)*4)}.efq{position:relative;min-width:calc(var(--e)*30);display:flex;flex-direction:column;align-items:center;padding:calc(var(--e)*1) calc(var(--e)*2) calc(var(--e)*1.4);border-radius:calc(var(--e)*3);background:rgba(255,255,255,.1)}.efq .efi{font-size:calc(var(--e)*9);margin-bottom:calc(var(--e)*5.2)}.efq.noi{padding-top:calc(var(--e)*6)}.efg{font-size:calc(var(--e)*3.6);font-weight:800;color:#DDF7E6;margin-bottom:calc(var(--e)*.6)}
.ef.efone{--e0:min(1.2vh,1.25vw)}.ef.efwd{--e0:min(1.2vh,1.22vw)}.ef.eftwo{--e0:min(1.2vh,1.1vw,12.4px)}.ef.efrow{--e0:min(1.2vh,.98vw,10.8px)}.efr{display:flex;justify-content:center;gap:calc(var(--e)*3)}.efr .efq{min-width:calc(var(--e)*27);padding-top:calc(var(--e)*1.6);background:#FFE13A;box-shadow:0 0 0 calc(var(--e)*.6) #fff}.efr .efq.bad{box-shadow:0 0 0 calc(var(--e)*.9) #E5213F}#fb .efr .gw b,#wf .efr .gw b,.wrv .efr .gw b,.efr .gw b,#fb .efr .gw i,#wf .efr .gw i,.wrv .efr .gw i,.efr .gw i{color:#143D9E}.efr .eff{background:#fff}.efr .eff[data-z]::before,.efr .eff[data-y]::after{color:#A34A06}.efn{display:flex;align-items:center;justify-content:center;width:1.5em;height:1.5em;border-radius:50%;background:#143D9E;color:#fff;font:800 calc(var(--e)*5)/1 Andika,Arial,sans-serif;margin-bottom:calc(var(--e)*1)}
.efz{margin-top:calc(var(--e)*1);font-size:calc(var(--e)*4);line-height:1.2;font-weight:800;white-space:nowrap}.efz.y{color:#0A7034}.efz.n{color:#fff;background:#D4213D;border-radius:99px;padding:calc(var(--e)*.3) calc(var(--e)*2)}.efz b{font-family:Andika,Arial,sans-serif}
.efon{transform:scale(1.1)!important;z-index:3}.eff.efon{transform:scale(1.18)!important;box-shadow:0 0 calc(var(--e)*3) rgba(255,236,150,.95)}.efc.ok.efon .efl{box-shadow:0 0 0 calc(var(--e)*1.1) #fff,0 0 calc(var(--e)*8) #FFE13A}
.effly{position:fixed;z-index:99999;transform:translate(-50%,-50%) scale(1.2);transition:transform .44s cubic-bezier(.5,0,.3,1);font-family:Andika,Arial,sans-serif;font-weight:700;line-height:1.1;color:#14244F;background:#FFD23E;border-radius:.16em;padding:0 .1em;pointer-events:none;box-shadow:0 0 24px rgba(255,225,110,.95)}
.efcv canvas,.efcv img{display:block;background:#fff;border-radius:calc(var(--e)*1.6);height:calc(var(--e)*18);width:auto}.efc.no .efcv canvas,.efc.no .efcv img{height:calc(var(--e)*11.5)!important}.efy{display:block;margin-top:calc(var(--e)*.4);font-size:calc(var(--e)*3);line-height:1.2;font-weight:800;color:#C2203A;white-space:nowrap}.efy b{color:#C2203A}
#fb .efx .ft,#wf .efx .ft{margin-top:calc(1vh + 1.6vh)}.efx .n3{display:none!important}#fb .box.efx,#wf .box.efx{padding-top:clamp(12px,2.6vh,30px)}
.wrc .ef{--e0:min(.78vh,1.02vw)}.wrc .ef .efon{transform:none!important;box-shadow:none!important}
@media (prefers-reduced-motion:reduce){.efc.no,.efc.ok .efl{animation:none}}
`;
/* 開頭的聲音不照表的字（build 的時候檢查：網站用到的每一個字都對過 lesson/_zy.js 的發音）*/
const XW = { unicorn: [1, 'yu', 'ㄨ', '一'], uniform: [1, 'yu', 'ㄨ', '一'], ice: [1, 'ii', 'ㄞ'], orange: [1, 'ao', 'ㄛ'], eight: [4, 'ai', '一', 'ㄝ'], old: [1, 'oa', 'ㄨ', 'ㄜ'], giraffe: [1, 'j', 'ㄓ'], gem: [1, 'j', 'ㄓ'], city: [1, 's', 'ㄙ'], who: [2, 'h', 'ㄏ'], one: [1, 'w', 'ㄨ'], this: [2, 'dh', ''], that: [2, 'dh', ''], then: [2, 'dh', ''], they: [2, 'dh', ''] };
const SRC = EFBSRC.toString().replace('/*XW*/{}/*XW*/', JSON.stringify(XW));
module.exports = { css: CSS, js: 'var EFB=(' + SRC + ')();', XW, make: () => { global.document = global.document || { addEventListener() { } }; return eval('(' + SRC + ')')(); } };
