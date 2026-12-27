/* world1/fintop.js — World One 專屬的頒獎典禮：這一次任務全班前 10 名（老師 2026-12-26 訊息 69 第 3 步）
   老師原話：「這次任務：該班前 10 名的能量（成績）排行榜的頒獎典禮，學生名字旁邊務必呈現：最秒懂且最帥、最酷、一眼就能辨識身分地位的戰士位階：稍微發光的勳章圖示」
             「老師按下『直接看結果』的按鈕，請直接呈現：這次任務全班前 5 名頒獎典禮結果畫面」
   🔒 頒獎典禮永久規則（score/CLAUDE.md 最上面）：名字簡潔；字後面有深色底；第 10 ➜ 4 名由下往上一個一個出來，前三名最後；每一次地方、出場、結尾、音樂都不一樣，輪一圈才重複
   🔒 老師 11/12：不放主題名稱、不放「恭喜！你們的用心被看見了！」、不放前三名的一句話
   🔒 光：全部慢慢變，不閃、不刺眼
   順序：飛進會場 ➜ 第 10～4 名（立體戰士卡從光圈升起來 ➜ 飛進右邊的名單，愈來愈高）➜ 第 3 名 ➜ 第 2 名 ➜ 全場變暗 ➜ 第 1 名（剛好在音樂的高潮）➜ 三個人一起＋神獸飛過 ➜ 名單回來
   W.finTop(舞台, {kick, rows:[{rk 名次, s 座號, nm, who, k 第幾階, pt}]}, {mu:{c 高潮在第幾秒, d 全長}, sty, result:1 直接看結果, onEnd})
   放在 fin3.js 後面 */
(function () {
  'use strict';
  var T = THREE, W = window.W1, U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, rnd = U.rnd, TAU = U.TAU, el = W.el, RK = W.RK, RG = W.RG, C = RK.C, PI = Math.PI, R = PI / 180, sin = Math.sin, cos = Math.cos;
  function io(x) { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); } function so(x) { x = clamp(x, 0, 1); return x * x * x * (x * (x * 6 - 15) + 10); } function eo(x) { return 1 - Math.pow(1 - clamp(x, 0, 1), 3); } function li(x) { return x; }
  function hot(c, k) { return lin(c).multiplyScalar(k); }
  if (W.TTD) { [['FIRST PLACE!', ['第一', '名']], ['SECOND PLACE!', ['第二', '名']], ['THIRD PLACE!', ['第三', '名']], ['TOP 10', ['前', '十名']], ['TOP 5', ['前', '五名']], ['TOP 3', ['前', '三名']]].forEach(function (q) { W.TTD[q[0]] = q[1]; }); }

  /* ===== 十種會場：b 爆開的圖（brs 第幾格）、ci 魔法陣（cir 第幾格）、pt 粒子種類 ===== */
  var FX = { stad: [12, 1, 0], cast: [2, 0, 5], neon: [11, 2, 0], volc2: [1, 0, 4], auro: [4, 1, 7], crys3: [10, 6, 3], base: [13, 7, 0], stage5: [11, 1, 0], colo: [9, 0, 5], stage4: [0, 5, 3] };
  W.FINTOP = { pl: Object.keys(FX), en: ['comet', 'gate', 'wing', 'card', 'gather', 'spiral'], fi: ['dragon', 'phoenix', 'meteor', 'firework', 'pets', 'ring'], cd: ['rise', 'fall', 'spin', 'flip'] };
  /* 每一次都不同：用過最少次的先出（記在這台電腦，換一班、重新打開都接著輪）*/
  W.finPick = function (n, L) { var k = 'w1_fp_' + n, m = {}, b, a; try { m = JSON.parse(localStorage.getItem(k) || '{}') || {}; } catch (e) { } b = Math.min.apply(0, L.map(function (x) { return m[x] || 0; })); a = L.filter(function (x) { return (m[x] || 0) === b; }); a = a[Math.floor(Math.random() * a.length)]; m[a] = (m[a] || 0) + 1; try { localStorage.setItem(k, JSON.stringify(m)); } catch (e) { } return a; };
  /* 結尾配合地方：看得到星空才有流星，山洞、機甲基地裡 ＝ 神獸或魔法陣 */
  var FP = { stad: ['dragon', 'firework', 'phoenix', 'ring'], cast: ['phoenix', 'dragon', 'firework', 'ring'], neon: ['firework', 'dragon', 'ring', 'phoenix'], volc2: ['phoenix', 'dragon', 'pets', 'ring'], auro: ['meteor', 'phoenix', 'dragon', 'pets'], crys3: ['pets', 'ring', 'phoenix'], base: ['pets', 'ring', 'dragon'], stage5: ['dragon', 'phoenix', 'ring', 'pets'], colo: ['meteor', 'dragon', 'ring', 'phoenix'], stage4: ['meteor', 'firework', 'dragon', 'ring'] };
  W.FINTOP.fp = FP;
  W.finSty = function () { var B = W.FINTOP, p = W.finPick, k = p('pl', B.pl), e1 = p('e1', B.en), e2 = p('en', B.en.filter(function (x) { return x !== e1; })), e3 = p('en', B.en.filter(function (x) { return x !== e1 && x !== e2; })); return { pl: k, e3: e3, e2: e2, e1: e1, fi: p('fi', FP[k] || B.fi), cd: p('cd', B.cd) }; };

  var BO = '<i class="fbo">' + (W.BOLT || '⚡') + '</i>';
  function num(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, ','); }
  W.finNum = num;
  var CSS =
    /* 右邊的名單：第 10 名在最下面，愈高愈前面 */
    '.fi .ftL{--lw:min(48*var(--u),36.5vw);--f:calc(var(--lw)/51);position:absolute;right:calc(1.6*var(--u));top:calc(12*var(--u));bottom:calc(12.4*var(--u));width:var(--lw);display:flex;flex-direction:column;justify-content:flex-end;gap:calc(.9*var(--f))}' +
    '.fi .ftR{position:relative;box-sizing:border-box;flex:0 1 calc(9*var(--f));min-height:0;display:flex;align-items:center;gap:calc(1*var(--f));padding:0 calc(1.3*var(--f)) 0 calc(.8*var(--f));border-radius:calc(2*var(--f));background:linear-gradient(90deg,rgba(16,30,82,.94),rgba(10,18,56,.90));border:calc(.28*var(--f)) solid rgba(255,214,120,.62);font-size:calc(4.7*var(--f));white-space:nowrap;visibility:hidden;will-change:transform}.fi .ftR.on{visibility:visible}.fi .ftR>b{flex:none;width:calc(5*var(--f));text-align:center;font-size:1.16em;color:#ffd84a;font-variant-numeric:tabular-nums;line-height:1}.fi .ftR>u{text-decoration:none;flex:1 1 auto;min-width:0;overflow:hidden;line-height:1.25}.fi .ftR>.fno{flex:none;font-size:.80em}.fi .ftR>s{flex:none;text-decoration:none;color:#ffe9a8;font-size:.68em;font-variant-numeric:tabular-nums;line-height:1}' +
    /* 台子下面的名牌 */
    '.fi .ftN{position:absolute;left:0;top:0;transform-origin:0 0;padding:calc(.5*var(--u)) calc(1.1*var(--u)) calc(.6*var(--u)) calc(.7*var(--u));border-radius:calc(1.5*var(--u));background:rgba(9,16,50,.88);border:calc(.26*var(--u)) solid #e9b64c;font-size:calc(3.9*var(--u));line-height:1.12;white-space:nowrap;opacity:0;will-change:transform}.fi .ftN p{margin:0;display:flex;align-items:center;justify-content:center;gap:.22em}.fi .ftN p+p{font-size:.78em;color:#ffe9a8;margin-top:.10em;gap:.4em}.fi .ftN s{text-decoration:none;font-variant-numeric:tabular-nums}.fi .ftN.r1{border-color:#ffe28a}' +
    /* 前三名出場：下面一大條名字 */
    '.fi .ftB{position:absolute;left:0;right:0;bottom:calc(11.4*var(--u));display:flex;justify-content:center;pointer-events:none;opacity:0}.fi .ftB>div{display:flex;align-items:center;gap:calc(1.8*var(--u));padding:calc(.9*var(--u)) calc(4*var(--u)) calc(.9*var(--u)) calc(2.2*var(--u));border-radius:calc(3*var(--u));background:linear-gradient(90deg,rgba(8,14,46,.40),rgba(8,14,46,.90) 14%,rgba(8,14,46,.90) 86%,rgba(8,14,46,.40));border-top:calc(.34*var(--u)) solid #f0bd52;border-bottom:calc(.34*var(--u)) solid #f0bd52;font-size:calc(8.2*var(--u));line-height:1.1;white-space:nowrap}.fi .ftB s{text-decoration:none;color:#ffe9a8;font-size:.72em;margin-left:.3em;font-variant-numeric:tabular-nums}.fi .ftB .fno{font-size:.86em}.fi .ftW{display:block;flex:none;width:calc(15.4*var(--u));height:calc(14.2*var(--u));margin:0 calc(-1*var(--u)) 0 calc(-.6*var(--u));background:center/calc(28.4*var(--u)) calc(14.2*var(--u)) no-repeat}' +
    '.fi .ftH{position:absolute;left:0;top:calc(2.2*var(--u));right:calc(min(48*var(--u),36.5vw) + 1.6*var(--u));display:flex;justify-content:center;align-items:flex-start;gap:calc(2.6*var(--u));font-size:calc(6.6*var(--u));opacity:0}.fi .ftH.al{right:0}.fi .ftH .tt{animation:none}' +
    '.fi .ftH:before{content:"";position:absolute;z-index:-1;left:-20%;right:-20%;top:calc(-6*var(--u));height:calc(26*var(--u));background:radial-gradient(ellipse 50% 60% at 50% 38%,rgba(5,10,34,.86),rgba(5,10,34,.60) 46%,rgba(5,10,34,0))}.fi .ftT{position:absolute;left:0;right:0;top:calc(4*var(--u));display:flex;justify-content:center;pointer-events:none;opacity:0}.fi .ftT .tt{animation:none}.fi .ftK{position:absolute;left:0;right:0;top:calc(24*var(--u));text-align:center;font-size:calc(11*var(--u));opacity:0;pointer-events:none}' +
    '@media(orientation:portrait){.fi .ftL{--lw:calc(100vw - 4*var(--u));--f:calc(var(--lw)/104);left:calc(2*var(--u));right:auto;top:auto;bottom:calc(12*var(--u));flex-flow:row wrap;align-content:flex-end;justify-content:flex-start;gap:calc(1*var(--f)) calc(2*var(--f))}.fi .ftR{flex:0 0 auto;width:calc(51*var(--f));height:calc(9*var(--f))}.fi .ftH{right:0}.fi .ftB{bottom:calc(14*var(--u))}.fi .ftT{top:calc(10*var(--u))}.fi .ftK{top:calc(31*var(--u))}}';

  W.finTop = function (st, D, o) {
    o = o || {}; W.finCss('w1ftcss', CSS); if (W.TTcss) W.TTcss(); st.clearX(); var me = { t0: st.t }, e = st.e, sty = o.sty || W.finSty(), mu = o.mu || { c: 36, d: 66 }, rows = D.rows.slice().sort(function (a, b) { return a.rk - b.rk; }).slice(0, o.result ? 5 : 10), top = rows.slice(0, 3), rest = rows.slice(3), fx = FX[sty.pl] || FX.stad, X = me.d = el(st.ui, 'ftX'), c = mu.c, res = !!o.result, TN = rows.length > 5 ? 10 : rows.length > 3 ? 5 : 3;
    X.style.cssText = 'position:absolute;left:0;top:0;right:0;bottom:0'; me.sty = sty; W.finCards(rows); st.place(sty.pl, e.W < e.H ? 12 : e.W / e.H < 1.5 ? 9 : 6.8); var q = st.q, col = q.c;
    function at(s, f) { st.at(Math.max(0, s - (st.t - me.t0)), f); } function tw(s, d, f, z) { st.tw(s, d, f, z); }
    function pt() { return e.W < e.H; } function lw() { return pt() || !rest.length ? 0 : Math.min(48 * W.finU(st), e.W * .365) + 1.6 * W.finU(st); }
    var S3 = [{ n: 1, x: 0, z: .42, h: 1.06, r: 1.14 }, { n: 2, x: -2.34, z: -.52, h: .76, r: 1.02 }, { n: 3, x: 2.34, z: -.52, h: .54, r: 1.02 }], L = top.map(function (r, i) { return Object.assign({}, S3[i], { n: r.rk }); });
    me.L = L; var PD = me.pd = new W.FinPodium(st, L), A = me.A = top.map(function (r, i) { var a = new W.FinAct(st, { who: r.who, rk: r.k }); a.x = L[i].x; a.y = L[i].h; a.z = L[i].z; a.yaw = [0, .16, -.16][i]; L[i].act = a; return a; });

    /* ===== 名單 ===== */
    var LS = el(X, 'ftL'), RW = rest.map(function (r) { return { r: r }; }); RW.forEach(function (w) { w.d = el(LS, 'ftR', '<b>' + w.r.rk + '</b>' + RK.badge(w.r.k, 1) + '<i class="fno">' + w.r.s + '</i><u>' + W.esc(w.r.nm) + '</u><s>' + BO + num(w.r.pt) + '</s>'); w.d.querySelector('.rkM').style.setProperty('--m', '1'); });
    var lk = 0; function list(on) { var a = lk; if (Math.abs(a - on) < .001) return; tw(0, .6, function (k) { lk = lerp(a, on, k); LS.style.opacity = Math.min(1, lk * 1.4); LS.style.transform = lk > .999 ? '' : 'translateX(' + ((1 - lk) * 112).toFixed(1) + '%)'; }, so); } function list0(k) { lk = k; LS.style.opacity = k; LS.style.transform = k ? '' : 'translateX(112%)'; }
    /* 名單上名字那一格有多寬，名字就縮到放得下 */
    function fitN() { RW.forEach(function (w) { var u = w.d.querySelector('u'), i, k = 1; u.style.fontSize = ''; for (i = 0; i < 24 && u.scrollWidth > u.clientWidth + 1; i++) { k *= .955; u.style.fontSize = k.toFixed(3) + 'em'; } }); }
    function rowM() { var f = (LS.clientWidth || 400) / (pt() ? 104 : 51); RW.forEach(function (w) { var m = w.d.querySelector('.rkM'); m.style.setProperty('--m', (f * 7.8 / W.finU(st)).toFixed(2)); }); fitN(); }

    /* ===== 最後一頁的標題 ===== */
    function head() { var h = el(X, 'ftH' + (rest.length ? '' : ' al'), '<div class="hd wt">' + (D.kick || '') + '</div>' + W.TT('TOP ' + TN, { c: 'gold', h: pt() ? 6.4 : 5.4 })); tw(0, .7, function (k) { h.style.opacity = k; h.style.transform = 'translateY(' + ((1 - k) * -14).toFixed(1) + 'px)'; }, eo); }
    /* ===== 台子下面的名牌 ===== */
    var PN = top.map(function (r, i) { var d = el(X, 'ftN r' + r.rk, '<p>' + RK.badge(r.k, i ? 6 : 6.6) + '<span>' + W.esc(r.nm) + '</span></p><p><i class="fno">' + r.s + '</i><s>' + BO + num(r.pt) + '</s></p>'); W.finFit(d.querySelector('p>span:last-child'), 3.25); return { d: d, a: 0 }; });
    function plv(i) { return st.scr(L[i].x, 0, L[i].z + L[i].r * .90); }
    function platUp() {
      if (!PN.some(function (p) { return p.a >= .01; })) { PN.forEach(function (p) { p.d.style.opacity = 0; }); return; }
      var v = PN.map(function (p, i) { return plv(i); }), gp = PN.length > 1 ? Math.abs(v[1].x - v[0].x) * .97 : e.W * .5; PN.forEach(function (p, i) { var w = p.w || (p.w = p.d.offsetWidth), z = clamp(gp / Math.max.apply(0, PN.map(function (x) { return x.w || x.d.offsetWidth; })), .4, 1.22); p.d.style.opacity = p.a; p.d.style.transform = 'translate(' + (v[i].x - w * z / 2).toFixed(1) + 'px,' + (v[i].y + 1.0 * W.finU(st) + (1 - p.a) * 16).toFixed(1) + 'px) scale(' + z.toFixed(3) + ')'; });
    }

    /* ===== 大字、名字 ===== */
    function txt(en, cl, sec, au, h) { var d = el(X, 'ftT', W.TT(en, { c: cl, h: Math.min(h || 7.2, (pt() ? 88 : 90) / W.TTw(en)) })); tw(0, .55, function (k) { d.style.opacity = k; d.style.transform = 'translateY(' + ((1 - k) * 18).toFixed(1) + 'px)'; }, eo); st.at(sec, function () { tw(0, .5, function (k) { d.style.opacity = 1 - k; }); st.at(.55, function () { if (d.parentNode) d.parentNode.removeChild(d); }); }); if (au && o.say) o.say(au); return d; }
    function big(r, sec) { var d = el(X, 'ftB', '<div><em class="ftW" style="background-image:url(' + W.finWreath(r.rk) + ')"></em>' + RK.badge(r.k, 12.5) + '<i class="fno">' + r.s + '</i><span>' + W.esc(r.nm) + '</span><s>' + BO + num(r.pt) + '</s></div>'); W.finFit(d.querySelector('div>span:not(.rkM)'), 3.3); tw(0, .6, function (k) { d.style.opacity = k; d.style.transform = 'translateY(' + ((1 - k) * 26).toFixed(1) + 'px)'; }, eo); st.at(sec, function () { tw(0, .5, function (k) { d.style.opacity = 1 - k; }); st.at(.55, function () { if (d.parentNode) d.parentNode.removeChild(d); }); }); }

    /* ===== 鏡頭 ===== */
    var F = 36, TF = Math.tan(F / 2 * R);
    /* 全部看得到的距離：台子左右一共 7 公尺 */
    function wide(z) { var a = e.W / e.H, fr = pt() ? 1 : 1 - lw() / e.W, d = Math.max(8.6, 7.8 / fr / a / 2 / TF) * (z && !pt() ? rest.length ? 1.08 : 1.24 : 1); return { p: [0, 2.05 + (d - 8.8) * .10, d], l: [0, 1.62, 0], f: F, bx: q.o[0], by: q.o[1], bz: q.z || 1.06 }; }
    /* on ＝ 右邊有名單；v ＝ 往上移幾成（下面有名字的大條、名牌）*/
    function side(on, v) { var a = st.sh, b = st.sv, ta = on && !pt() ? lw() / e.W / 2 : 0, tb = pt() ? (on ? .22 : .04) : v || 0; tw(0, .95, function (k) { st.sh = lerp(a, ta, k); st.sv = lerp(b, tb, k); }, so); }
    function shot(i, big1) { var p = L[i], s = i === 1 ? -1 : i === 2 ? 1 : -.6, m = pt() ? 1.62 : e.W / e.H < 1.5 ? 1.12 : 1, d = big1 ? 6.7 : 6.3; return [{ p: [p.x + s * 1.7, p.h + .30, p.z + (d - .5) * m], l: [p.x, p.h + 1.10, p.z], f: 40, bx: q.o[0] + s * .05, by: q.o[1] - .02, bz: (q.z || 1.06) + .10, bl: .0012 }, { p: [p.x + s * .35, p.h + (big1 ? .70 : .85), p.z + d * m], l: [p.x, p.h + (big1 ? .98 : .86), p.z], f: 40, bx: q.o[0] - s * .03, by: q.o[1] + .04, bz: (q.z || 1.06) + .05, bl: .0008 }]; }

    /* ===== 出場（hit ＝ 開始以後第幾秒「到了」）===== */
    function ring(p, y, k) { st.wave(col, 1.7); W.spr(e, 'cir', fx[1], { x: p.x, y: p.h + .02, z: p.z, lay: 1, s: 3.3 * (k || 1), d: 2.6, a: .60, g0: .35, g1: 1.05, rv: .5, dt: 1, ro: 3, in: .10, out: .45 }); st.glow(p.x, p.h + (y || .6), p.z + .2, 34, col, 2.6, .24, 1.4); }
    function burst(p, k) { W.spr(e, 'brs', fx[0], { x: p.x, y: p.h + 1.0, z: p.z - .5, s: 4.4 * (k || 1), d: 1.7, a: .46, g0: .30, g1: 1.12, rv: .12, in: .16, out: .60, dt: 1, ro: 2 }); }
    /* 落地 ➜ 跪著 ➜ 站起來，武器舉高 ➜ 自己那一階的站姿 */
    function land(a, i, s0) { a.on = 1; a.go(C.KN, .001); tw(0, .5, function (k) { a.sc = lerp(.72, 1, k); }, eo); st.at(s0 || .55, function () { a.h.swF = 1; a.go({ clip: 'swu', f0: 6, f1: 56, d: 1.0 }, .45); if (a.rk > 2) a.wings(1, 1.1); }); st.at((s0 || .55) + 1.15, function () { a.stand(.55); }); }
    var EN = {
      comet: function (a, p, i) { var s = i === 1 ? -1 : 1, f = V(p.x + s * 7.5, 8.2, -9), g = V(p.x, p.h + .8, p.z), ang = Math.atan2(g.y - f.y, g.x - f.x); /* 圖的頭在右邊 */ W.spr(e, 'comet', 0, { x: f.x, y: f.y, z: f.z, s: 5.4, sx: 1.6, sy: .46, r: ang, d: 1.05, a: .82, c: col, ca: .30, g0: .7, g1: 1, in: .12, out: .10, dt: 1, ro: 6, at: function (z, x) { var k = x * x * (1.6 - .6 * x); z.x = lerp(f.x, g.x, k); z.y = lerp(f.y, g.y, k); z.z = lerp(f.z, g.z, k); } }); st.at(1.0, function () { burst(p); ring(p, .8, 1.1); land(a, i); }); },
      gate: function (a, p, i) { W.spr(e, 'tsw', 0, { x: p.x, y: p.h + 1.25, z: p.z - .75, s: 3.7, d: 4.2, a: .72, g0: .10, g1: 1, gp: 3, rv: .7, in: .10, out: .24, dt: 1, ro: 1 }); W.spr(e, 'cir', fx[1], { x: p.x, y: p.h + 1.25, z: p.z - .80, s: 4.6, d: 4.2, a: .40, g0: .2, g1: 1, rv: -.35, in: .12, out: .24, dt: 1, ro: 1 }); st.at(1.0, function () { a.on = 1; a.sc = .3; a.go({ clip: 'hero', f0: 0, lp: 1 }, .001); tw(0, 1.0, function (k) { a.sc = lerp(.30, 1, k); a.z = lerp(p.z - .6, p.z, k); }, so); st.at(.55, function () { ring(p); }); st.at(1.05, function () { a.h.swF = 1; a.go({ clip: 'swu', f0: 6, f1: 56, d: 1.0 }, .4); if (a.rk > 2) a.wings(1, 1.1); }); st.at(2.1, function () { a.stand(.55); }); }); },
      wing: function (a, p, i) { for (var j = 0; j < 7; j++) (function (j) { st.at(j * .22, function () { W.fx(e, 'feather', { x: p.x + rnd(-1, 1), y: p.h + rnd(1.6, 3.2), z: p.z + rnd(-.6, .4), s: rnd(1.6, 2.6), d: 1.8, a: .55, r: rnd(-.6, .6), g0: .8, g1: 1.1, hold: 1, dt: 1 }); }); })(j); a.on = 1; a.wg = a.rk > 2 ? 1 : 0; a.go(C.PO.op, .001); a.y = p.h + 5.4; tw(0, 1.9, function (k) { a.y = lerp(p.h + 5.4, p.h, k); a.yw = 0; }, function (x) { return 1 - Math.pow(1 - x, 2.4); }); a.h.air = 1; W.spr(e, 'brs', 9, { x: p.x, y: p.h + 1.6, z: p.z - .6, s: 5.2, d: 3.0, a: .34, g0: .5, g1: 1, rv: .06, in: .3, out: .5, dt: 1, ro: 1 }); st.at(1.0, function () { st.glow(p.x, p.h + 2, p.z, 24, col, 1.6, .24, 1.6); }); st.at(1.65, function () { a.h.air = 0; ring(p, .4); a.h.swF = 1; a.go({ clip: 'swu', f0: 6, f1: 56, d: 1.0 }, .45); }); st.at(2.75, function () { a.stand(.55); }); },
      card: function (a, p, i) { var cd = new W.FinCard(st, a.q.who, a.rk), G = cd.G; G.visible = true; G.position.set(p.x, p.h - 2.2, p.z + .1); G.scale.setScalar(1.06); tw(0, 1.0, function (k) { G.position.y = lerp(p.h - 1.4, p.h + 1.14, k); G.rotation.y = lerp(-5.2, 0, k); }, eo); tw(.75, .7, function (k) { cd.m.uniforms.uS.value = lerp(-.4, 1.8, k); }, li);
        st.at(1.35, function () { a.on = 1; a.go(C.ST[a.rk], .001); a.wg = a.rk > 2 ? 1 : 0; a.stand(.02); a.sc = .92; ring(p, 1.1, 1.05); tw(0, .7, function (k) { a.sc = lerp(.92, 1, k); G.position.z = lerp(p.z + .1, p.z - 1.5, k); G.scale.setScalar(lerp(1.06, 1.45, k)); }, so); tw(.8, .8, function (k) { G.scale.setScalar(lerp(1.45, .02, k)); G.rotation.y = -k * 3; if (k >= 1) G.visible = false; }, so); }); },
      gather: function (a, p, i) { var n = e.q > 1 ? 90 : 40, j; for (j = 0; j < n; j++) (function (j) { st.at(j / n * .95, function () { var an = rnd(0, TAU), r = rnd(2.4, 3.8), y = rnd(-.2, 2.6), t = rnd(.75, 1.0); e.p(p.x + cos(an) * r, p.h + 1 + (y - 1), p.z + sin(an) * r, -cos(an) * r / t, (1 - y) * .7 / t, -sin(an) * r / t, t, rnd(.10, .24), hot(j % 3 ? col : '#ffffff', 1.5), fx[2], 0, .02); }); })(j); W.spr(e, 'brs', fx[0], { x: p.x, y: p.h + 1.0, z: p.z - .4, s: 3.8, d: 1.5, a: .42, g0: 1.25, g1: .35, rv: 1.0, in: .35, out: .30, dt: 1, ro: 2 }); st.at(1.05, function () { ring(p, 1.0, 1.1); st.glow(p.x, p.h + 1.1, p.z, 36, col, 3.0, .26, 1.3); land(a, i, .35); }); },
      spiral: function (a, p, i) { var j, N = e.q > 1 ? 120 : 60; for (j = 0; j < N; j++) (function (j) { st.at(j / N * 1.5, function () { var k = j / N, an = k * 15, r = lerp(1.75, .75, k), y = p.h + k * 2.7, q2; for (q2 = 0; q2 < 2; q2++) { var b = an + q2 * PI; e.p(p.x + cos(b) * r, y, p.z + sin(b) * r, -sin(b) * .8, .5, cos(b) * .8, rnd(.9, 1.3), rnd(.12, .24), hot(q2 ? col : '#fff2c8', 1.35), fx[2], 0, .3); } }); })(j); W.spr(e, 'cir', fx[1], { x: p.x, y: p.h + .02, z: p.z, lay: 1, s: 3.6, d: 3.4, a: .58, g0: .2, g1: 1.05, rv: 1.2, dt: 1, ro: 3, in: .1, out: .35 }); st.at(1.2, function () { burst(p, .9); ring(p, 1.2); land(a, i, .4); }); }
    }, HIT = { comet: 1.0, gate: 1.5, wing: 1.65, card: 1.35, gather: 1.05, spiral: 1.2 };

    /* ===== 第 10～4 名的卡片怎麼出來 ===== */
    var CX = 0, CZ = 1.6, CY = 2.04, CM = 1.30;
    function toW(px, py, z) { var cm = e.cam[0], v = V(px / e.W * 2 - 1, 1 - py / e.H * 2, .5).unproject(cm), d = v.sub(cm.position), k = (z - cm.position.z) / d.z; return cm.position.clone().addScaledVector(d, k); }
    function card(w, iv, i) {
      var cd = w.cd, G = cd.G, cc = RK.L[w.r.k].c, dn = Math.min(.70, iv * .42), up = sty.cd, y0 = up === 'fall' ? 6 : up === 'rise' ? -1.7 : CY, m = CM * (pt() ? .86 : 1); G.visible = true;
      tw(0, dn, function (k) { G.position.set(up === 'flip' ? lerp(-5.5, CX, k) : CX, lerp(y0, CY, k), up === 'spin' ? lerp(-9, CZ, k) : CZ); G.rotation.set(up === 'flip' ? (1 - k) * .6 : 0, up === 'flip' ? (1 - k) * -4.2 : (1 - k) * (i % 2 ? 7 : -7), up === 'spin' ? (1 - k) * 1.2 : 0); G.scale.setScalar(m * (up === 'spin' ? lerp(.3, 1, k) : 1)); }, eo);
      st.at(dn * .55, function () { st.fl.u.uC.value.copy(lin(cc)); st.wave(cc, 1.3); st.glow(CX, CY - .9, CZ, 16, cc, 1.7, .20, 1.0); });
      tw(dn * .8, .75, function (k) { cd.m.uniforms.uS.value = lerp(-.4, 1.8, k); }, li);
      /* 名單上那一格：先放大在卡片下面，再跟著卡片飛回自己的位置 */
      st.at(dn * .72, function () { var d = w.d, dw = d.offsetWidth, dh = d.offsetHeight, v = e.scr(V(CX, CY - 1.06 * m, CZ)), z = Math.min(1.42, (pt() ? e.W * .94 : (e.W - lw()) * .92) / dw), tx = v.x - (LS.offsetLeft + d.offsetLeft + dw / 2), ty = Math.min(v.y + dh * z * .44, e.H - dh * z * .5 - 10) - (LS.offsetTop + d.offsetTop + dh / 2); d.classList.add('on'); w.fl = { x: tx, y: ty, z: z, k: 0, a: 0 }; tw(0, .30, function (k) { w.fl.a = k; }, eo); });
      st.at(iv - .42, function () { var z0 = V().copy(G.position), id = toW(LS.offsetLeft + w.d.offsetWidth * .2, LS.offsetTop + w.d.offsetTop + w.d.offsetHeight / 2, CZ); tw(0, .48, function (k) { if (w.fl) w.fl.k = k; G.position.set(lerp(z0.x, id.x, k), lerp(z0.y, id.y, k) + sin(k * PI) * .25, lerp(z0.z, CZ - .2, k)); G.scale.setScalar(m * lerp(1, .10, k)); G.rotation.y = k * PI * 2; if (k >= 1) { G.visible = false; w.fl = null; w.d.style.transform = ''; w.d.style.opacity = ''; } }, io); });
    }
    function rowUp() { RW.forEach(function (w) { var f = w.fl; if (!f) return; var k = 1 - f.k; w.d.style.opacity = f.a; w.d.style.transform = 'translate(' + (f.x * k).toFixed(1) + 'px,' + (f.y * k + (1 - f.a) * 20).toFixed(1) + 'px) scale(' + lerp(1, f.z, k).toFixed(3) + ')'; }); }

    /* ===== 結尾 ===== */
    var FI = {
      dragon: function () { if (!W.LongDragon) return FI.meteor(); var g = new W.LongDragon(e), a, P0 = [[10, 5.6, -9], [6.4, 4.6, -5.4]], j; for (j = 0; j < 14; j++) { a = .5 - j * .52; P0.push([cos(a) * 4.4, 3.3 + sin(j * .7) * .5, -1.6 + sin(a) * -2.6 - .6]); } P0.push([-7, 6, -7], [-12, 9, -12]); g.path(P0, 9); var ta = 0; me.gx = g; st.P.push({ up: function (dt) { ta += dt; var k = 1 + ta * 5.2; g.up(k, st.t, Math.min(1, ta / .8) * clamp((g.L + 7 - k) / 6, 0, 1) * .85); if (k > g.L + 7) { this.off = 1; g.up(0, st.t, 0); if (g.kill) g.kill(); } } }); },
      phoenix: function () { var p = new C.Pet({ e: e }, 'phx', { x: 9, y: 5, z: -9, ry: PI, s: 2.7, tilt: .06, em: .85 }), t = 0, cv = new T.CatmullRomCurve3([[10, 6.2, -10], [6, 4.6, -6.6], [1.5, 4.0, -4.6], [-3.2, 4.3, -4.0], [-6.4, 5.4, -5.4], [-5.2, 6.2, -9], [1, 5.6, -9.5], [7, 6.6, -8], [12, 9, -8]].map(function (z) { return V(z[0], z[1], z[2]); }), false, 'centripetal'), a = V(), b = V(); st.X.push(p); st.P.push({ up: function (dt) { t += dt; var k = clamp(t / 7.4, 0, 1); p.sc.k = Math.min(1, t / .7) * clamp((7.5 - t) / .7, 0, 1); cv.getPointAt(k, a); cv.getPointAt(Math.min(1, k + .02), b); if (k < .98) p.G.rotation.y = Math.atan2(-(b.z - a.z), b.x - a.x); p.G.position.copy(a); if (Math.random() < dt * 26) e.p(a.x + rnd(-.8, .8), a.y + rnd(-.5, .4), a.z + rnd(-.4, .4), rnd(-.4, .4), -rnd(.3, .9), rnd(-.3, .3), rnd(1.6, 2.6), rnd(.16, .32), hot(Math.random() < .5 ? '#ffd66a' : '#ff9a3c', 1.4), 4, 0, .4); if (t > 7.6) this.off = 1; } }); },
      meteor: function () { for (var j = 0; j < 15; j++) (function (j) { st.at(j * .40, function () { var x = rnd(-9, 4), y = rnd(6.4, 9.4), z = rnd(-13, -8), k0 = rnd(.8, 1.25); W.spr(e, 'comet', j % 2, { x: x, y: y, z: z, s: 5.6 * k0, sx: 1.7, sy: .42, r: -.60, d: 1.8, a: .72, c: j % 3 ? '#fff3d0' : col, ca: .35, in: .18, out: .35, g0: 1, g1: 1, dt: 1, ro: 1, at: function (p, k) { p.x = x + k * 8.5 * k0; p.y = y - k * 5.8 * k0; } }); }); })(j); },
      firework: function () { var cl = [['#ffd66a', '#fff2c8'], ['#7fd4ff', '#e8f8ff'], ['#ff9ac8', '#ffe6f2'], ['#c8a8ff', '#f0e6ff'], ['#ffb06a', '#fff0dc'], ['#9affd0', '#eafff6']]; for (var j = 0; j < 13; j++) (function (j) { st.at(j * .52, function () { var s = j % 2 ? 1 : -1, x = s * rnd(1.2, 7.6), y = rnd(4.6, 7.2), z = rnd(-10, -7), c1 = cl[j % 6], i, n = e.q > 1 ? 120 : 60, v0 = rnd(4.3, 5.6); W.spr(e, 'brs', 13, { x: x, y: y, z: z, s: 3.4, d: 1.0, a: .30, c: c1[0], ca: .7, g0: .3, g1: 1, in: .12, out: .7, dt: 1, ro: 1 }); for (i = 0; i < n; i++) { var a = rnd(0, TAU), b = Math.acos(rnd(-1, 1)), v = i % 5 ? v0 * rnd(.93, 1.04) : v0 * rnd(.3, .75); e.p(x, y, z, sin(b) * cos(a) * v, cos(b) * v, sin(b) * sin(a) * v, rnd(1.5, 2.4), i % 5 ? rnd(.24, .36) : rnd(.16, .26), hot(i % 5 ? c1[0] : c1[1], 1.7), i % 4 ? 0 : 3, 1.1, 1.5); } }); })(j); },
      pets: function () { [['tig', -4.1, .3, -.20], ['kir', 4.1, .3, PI + .20], ['gdr', -4.6, -2.2, -.3], ['phx', 4.6, -2.2, PI + .3]].forEach(function (z, j) { st.at(j * .22, function () { var p = new C.Pet({ e: e }, z[0], { x: z[1], z: z[2], ry: z[3], s: 1.25, fold: .4, tilt: -.38, em: .85 }); st.X.push(p); (me.pets = me.pets || []).push(p); tw(0, .9, function (k) { p.sc.k = eo(k); }); ring({ x: z[1], z: z[2], h: 0 }, .5, .8); }); }); },
      ring: function () { [[fx[1], 9.4, .46, .20], [0, 6.4, .40, -.28]].forEach(function (z, j) { W.spr(e, 'cir', z[0], { x: 0, y: 2.8, z: -3.4 - j * .4, s: z[1], d: 9, a: z[2], g0: .15, g1: 1, gp: 2.2, rv: z[3], in: .10, out: .20, dt: 1, ro: 1 }); }); }
    };
    /* 金色的光點慢慢飄下來（不擋住人）*/
    function rain(s) { var t = 0, n = 0; st.P.push({ up: function (dt) { t += dt; n += dt * (e.q > 1 ? 26 : 12) * clamp((s - t) / 1.5, 0, 1); while (n > 1) { n--; e.p(rnd(-6, 6), rnd(4.6, 6.6), rnd(-4.5, 1.4), rnd(-.3, .3), -rnd(.9, 1.5), rnd(-.2, .2), rnd(3.0, 4.4), rnd(.08, .16), hot(Math.random() < .3 ? '#ffffff' : '#ffd66a', 1.15), 5, 0, .05); } if (t > s) this.off = 1; } }); }
    /* 第 1 名背後的神環（戰神自己就有，不重複）*/
    var HL = null; function halo() { if (!A[0] || A[0].rk === 6 || !W.Halo) return; var h = HL = new W.Halo(e, 1 + (sty.pl.length + A[0].rk) % 6, 1); st.X.push({ kill: function () { h.kill(); }, up: function (dt) { h.t += dt; var c0 = e.cam[0], b = V(L[0].x, L[0].h + 1.55 + A[0].hv, L[0].z), f = b.clone().sub(c0.position).normalize(); h.o.visible = h.k > .01; h.o.position.copy(b).addScaledVector(f, 1.1); h.o.quaternion.copy(c0.quaternion); h.o.rotateZ(h.t * .05); h.o.scale.set(4.4, 4.4, 1); h.m.uniforms.uA.value = .30 * h.k; } }); tw(0, 1.6, function (k) { h.k = k; }); }
    /* 每一格都要做的事 */
    st.tick = function () { rowUp(); platUp(); }; rowM(); me.resize = function () { rowM(); PN.forEach(function (p) { p.w = 0; }); };

    function plates(s) { PN.forEach(function (p, i) { tw(s + i * .16, .6, function (k) { p.a = k; }, eo); }); }
    function last(s) { (me.pets || []).forEach(function (p) { st.glow(p.G.position.x, 1.2, p.G.position.z, 16, col, 1.4, .24, 1.2); tw(0, .8, function (k) { p.sc.k = 1 - eo(k); }); }); list(1); side(1, .125); st.cam(now(), wide(1), s || 1.4, so); plates(.9); st.at(1.8, fin); }
    /* 現在鏡頭在哪裡（接著往下移，不會跳）*/
    function now() { return st.now(); }
    me.now = now;

    /* ===== 先把全部要用的東西下載好才開始（卡片、戰士、畫）===== */
    RW.forEach(function (w) { w.cd = new W.FinCard(st, w.r.who, w.r.k); });
    me.ready = function () { return !E3.pend() && st.placeOK() && W.finCards(rows) && A.every(function (x) { return x.ready(); }); };
    var wt = 0, tick0 = st.tick; st.tick = function (dt) { tick0(dt); if (me.on) return; wt += dt; if ((wt > .1 && me.ready() && (!o.wait || o.wait())) || wt > (o.max || 14)) { st.warm(RW.map(function (w, i) { return [w.cd.G, [(i - RW.length / 2) * .9, 2.2, 2]]; })); me.on = 1; me.t0 = st.t; if (o.onStart) o.onStart(me); (res ? result : full)(); } };
    if (!st.cs) st.cam({ p: [0, 2.2, 15], l: [0, 2.2, 0], f: 44, bx: q.o[0], by: q.o[1], bz: 1.0 });
    function up(i, s, d) { var p = L[i], y0 = p.up === undefined ? 1 : p.up; tw(s, d || 1.1, function (k) { p.up = lerp(y0, 1, k); }, so); st.at(s + (d || 1.1) * .55, function () { st.glow(p.x, .25, p.z + p.r * .8, 18, col, 1.7, .26, 1.2); }); }

    /* ============ 直接看結果：前 5 名 ============ */
    function result() {
      var g = wide(1); st.dk = 1; st.dim(0, 0, .8); RW.forEach(function (w) { w.d.classList.add('on'); }); st.sh = pt() ? 0 : lw() / e.W / 2; st.sv = pt() ? .22 : .125; st.cam(Object.assign({}, g, { p: [g.p[0], g.p[1] + .5, g.p[2] + 1.6] }), g, 2.0); A.forEach(function (a, i) { a.on = 1; a.go(C.ST[a.rk], .001); a.wg = 0; a.stand(.02); ring(L[i], .6, .9); PD.lit(i, 1, 1); }); halo(); rain(9); st.at(.5, function () { FI[sty.fi === 'pets' ? 'ring' : sty.fi](); }); plates(.5); st.at(1.2, fin); list0(0); st.at(.2, function () { list(1); });
    }
    function fin() { me.end = 1; head(); if (o.onEnd) o.onEnd(me); }

    /* ============ 完整的典禮 ============ */
    function full() {
      var n = rest.length, t3 = top.length > 2 ? c - 14 : top.length > 1 ? c - 7.4 : c - 3, t2 = c - 7.4, iv = n ? clamp((t3 - 3.5) / n, 1.0, 1.7) : 0, s0 = t3 - .45 - iv * n, w0 = wide(), k0 = pt() ? 1.5 : 1, first = A[0], up1 = Math.max(.2, t3 - .5);
      list0(0); st.dk = 1; st.dim(0, 0, 1.3); if (n) L.forEach(function (p) { p.up = 0; });
      /* 1 飛進會場：地上的魔法陣亮起來 */
      st.cam({ p: [5.2, 5.4, 15], l: [0, 2.4, 0], f: 44, bx: q.m[0] + .06, by: q.m[1] - .04, bz: 1.0 }, { p: [0, 2.2, w0.p[2] - .4], l: [0, 1.75, 0], f: F, bx: q.o[0], by: q.o[1], bz: (q.z || 1.06) }, Math.max(2.6, s0 + .4), so);
      var kc = el(X, 'ftK hd wt', D.kick || ''); at(.5, function () { tw(0, .6, function (k) { kc.style.opacity = k; }, eo); txt('TOP ' + TN, 'gold', Math.max(1.6, s0 - 1.2), 'fi_top' + TN, 9.5); }); at(Math.max(2.0, s0 - .7), function () { tw(0, .5, function (k) { kc.style.opacity = 1 - k; }); });
      /* 2 第 10～4 名 */
      if (n) { at(.5, function () { W.spr(e, 'cir', fx[1], { x: CX, y: .05, z: CZ - .5, lay: 1, s: 5.2, d: s0 + iv * n + .4, a: .55, g0: .3, g1: 1, gp: 3, rv: .35, dt: 1, ro: 3, in: .10, out: .05 }); }); at(s0 - .9, function () { side(1, 0); list(1); }); at(s0 - .5, function () { st.cam(now(), { p: [0, 2.05, 8.3 * k0], l: [0, 1.62, 0], f: F, bx: q.o[0] + .02, bz: (q.z || 1.06) + .03 }, iv * n + .8, li); }); RW.slice().reverse().forEach(function (w, i) { at(s0 + i * iv, function () { card(w, iv, i); }); }); L.forEach(function (p, i) { at(up1 + (2 - i) * .12, function () { up(i, 0, 1.15); }); }); }
      /* 3 第 3 名、第 2 名 */
      if (top.length > 2) go(2, t3, sty.e3, 'THIRD PLACE!', 'fire', 'fi_p3'); if (top.length > 1) go(1, t2, sty.e2, 'SECOND PLACE!', 'steel', 'fi_p2');
      /* 4 全場慢慢變暗 ➜ 音樂的高潮 ＝ 第 1 名 */
      var h1 = HIT[sty.e1] || 1, sp = shot(0, 1);
      at(c - 1.95, function () { list(0); side(0, .10); st.cam(now(), { p: [-1.1, .75, L[0].z + 5.2 * k0], l: [0, 1.9, L[0].z], f: 42, bx: q.o[0], by: q.o[1] - .03, bz: (q.z || 1.06) + .08, bl: .0016 }, 1.7, so); st.dim(.46, 0, 1.1); W.spr(e, 'brs', 2, { x: 0, y: L[0].h + 1.3, z: L[0].z - .6, s: 5.4, d: 3.2, a: .34, g0: .4, g1: 1, rv: .08, dt: 1, ro: 1, in: .35, out: .35 }); txt('FIRST PLACE!', 'gold', 2.3, 'fi_p1', 8.6); A.slice(1).forEach(function (a) { if (a.rk > 2) a.wings(.42, 1.3); }); });
      at(c - h1, function () { EN[sty.e1](first, L[0], 0); });
      at(c, function () { st.dim(0, 0, .8); PD.lit(0, 1, 1.0); st.cam(now(), sp[1], 6.0); W.spr(e, 'cir', 0, { x: 0, y: L[0].h + .03, z: L[0].z, lay: 1, s: 5.6, d: 5, a: .5, g0: .25, g1: 1.05, rv: .3, dt: 1, ro: 3, in: .08, out: .4 }); st.wave('#ffe6a0', 2.2); rain(16); });
      at(c + .9, halo); at(c + 1.15, function () { big(rows[0], 4.75); }); at(c + 3.2, function () { st.wave('#ffe6a0', 2.4); st.glow(0, L[0].h + 1.4, L[0].z, 30, '#ffe6a0', 2.4, .26, 1.6); });
      /* 5 三個人一起、神獸飛過 ➜ 名單回來 */
      at(c + 6.1, function () { A.slice(1).forEach(function (a) { if (a.rk > 2) a.wings(1, 1.2); }); });
      at(c + 6.9, function () { A.forEach(function (a) { a.free(); a.h.swF = 1; a.go({ clip: 'swu', f0: 6, f1: 56, d: 1.25 }, .45); }); st.wave('#ffe6a0', 2.0); st.at(1.9, function () { A.forEach(function (a) { a.stand(.7); }); }); });
      at(c + 5.95, function () { var g = wide(1); side(0, .06); st.cam(now(), Object.assign({}, g, { p: [0, 1.5, g.p[2] - .9], l: [0, 1.95, 0] }), 3.0, so); FI[sty.fi](); }); at(c + 9.2, function () { last(1.7); });
      me.c = c; me.s0 = s0; me.iv = iv; me.t3 = t3; me.t2 = t2;
    }
    function go(i, t, en, tx, cl, au) { var p = L[i], a = A[i], h = HIT[en] || 1; at(t - .3, function () { list(0); side(0, .11); }); at(t, function () { var s = shot(i); st.cam(now(), s[0], .75, so); st.at(.76, function () { st.cam(s[0], s[1], 7.4); }); txt(tx, cl, 2.3, au); }); at(t + 1.75 - h, function () { EN[en](a, p, i); }); at(t + 1.75, function () { PD.lit(i, 1, 1.2); }); at(t + 2.3, function () { big(rows[i], i === 1 ? 3.1 : 4.2); }); }
    return me;
  };
  /* 一個 --u 是幾個像素 */
  W.finU = function (st) { return Math.min(st.e.W * .0098, st.e.H * .013); };
})();
