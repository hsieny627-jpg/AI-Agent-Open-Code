/* world1/rank.js — 戰士位階（老師 2026-12-26 訊息 68、69、72；2026-12-27 訊息 89 重新規劃）：World One、個人打怪獸、全班一起打怪獸共用
   🔒 規則（已經告訴老師，兩邊要一樣）：
   ・點對一個字：快 ＋30、普通 ＋20、慢 ＋10，點錯 －10。一局的 ⚡（D.pt）＝ 這一局的成績
   ・位階看「一直累加」的 ⚡（W.RK.life）：每一局都加上去，不會歸零，升上去不會掉；一天最多算 CAP（2,000）⚡ 進位階（0 ＝ 沒有上限；老師還沒回答要不要）
   ・7 階：0 見習戰士、1,000 銀刃劍士、4,000 精銳戰士、10,000 星際戰士、20,000 蒼穹戰將、40,000 雷霆統帥、80,000 戰神
     （老師 12/27：第五階 ＝ 蒼穹戰將、第六階 ＝ 雷霆統帥；「到明年 6 月一個班不到 1/5 是戰神，嚴禁太快」。數字怎麼算出來的：world1/2026-12-27_訊息89_位階_計畫.md）
   ・每一階自己的武器、戰袍、翅膀、技能 ＝ rkgear.js 的 W.RG；戰神專屬的戰袍、皇冠只有第 7 階
   ・突然的驚喜（變身機甲、星砲、騎夥伴、寶箱的武器翅膀）每個人都有，不看位階
   ・升階：到了那個 ⚡ 就自動演典禮（rkcer.js），不打斷作答
   ・⚡ 用完（左上角那一條 ＝ 0）➜ 不能走、不能跳、什麼能力都沒有，怪獸圍過來 ➜ 排好一句「充電」才能再走（只有 World One 會走路 ➜ 才會用掉）
   ・大招用掉一半 ⚡（留 50 才走得到下一個地方）
   ・勳章：rk/b0～b6.webp（老師的圖 49A～49G）。🔒 微亮、柔和，嚴禁刺眼 ➜ 光是後面單獨的一圈，慢慢呼吸，不閃
   ・名字的字：rk/n0a n0b … n6b n6c.webp（源石黑體特粗、勳章的金屬；切兩半 ➜ 每個英文字正下方對齊它的中文；重做 tools/rank/name.py）
   畫面零件：RK.badge(第幾階, 大小)、左上角的勳章按鈕（按了 ➜ 位階頁 RK.open）
   放在 energy.js、wname.js／power.js、treasure.js／raidpad.js 後面 */
(function () {
  'use strict';
  var T = THREE, W = window.W1, U = E3.U, V = U.V, lin = U.lin, clamp = U.clamp, lerp = U.lerp, rnd = U.rnd, TAU = U.TAU, el = W.el, EN = W.EN || { css: function () { } }, S = W.sh, B = W.B;
  /* m 一共幾 ⚡、z 名字、en 英文、zh 每個字的中文、tt 大字的顏色、c 勳章後面的光、u 這一階自己的武器和技能（跟 rkgear.js 的 W.RG 一樣）*/
  var L = [
    { m: 0, z: '見習戰士', en: 'NEW WARRIOR', zh: ['見習', '戰士'], tt: 'fire', c: '#d09a62', u: ['鋼劍', '火球'] },
    { m: 1000, z: '銀刃劍士', en: 'SILVER BLADE', zh: ['銀刃', '劍士'], tt: 'steel', c: '#b9cdf0', u: ['雙刀', '虎爪'] },
    { m: 4000, z: '精銳戰士', en: 'ELITE WARRIOR', zh: ['精銳', '戰士'], tt: 'red', c: '#ef8a6a', u: ['鳳凰長槍', '火焰獅'] },
    { m: 10000, z: '星際戰士', en: 'STAR WARRIOR', zh: ['星際', '戰士'], tt: 'ice', c: '#5c9bff', u: ['蓮花劍', '流星'] },
    { m: 20000, z: '蒼穹戰將', en: 'SKY GENERAL', zh: ['蒼穹', '戰將'], tt: 'gold', c: '#f0b23a', u: ['太陽劍', '金龍'] },
    { m: 40000, z: '雷霆統帥', en: 'THUNDER COMMANDER', zh: ['雷霆', '統帥'], tt: 'ice', c: '#58d8f6', u: ['雷霆鎚', '閃電虎'] },
    { m: 80000, z: '戰神', en: 'WAR GOD', zh: ['戰', '神'], tt: 'gold', c: '#ffe6a0', u: ['水晶劍', '天劍'] }
  ], N = L.length;
  L.forEach(function (q, i) { if (W.TTD) W.TTD[q.en + '!'] = W.TTD[q.en] = q.zh; });
  if (W.TTD) { W.TTD['WAR GODDESS'] = W.TTD['WAR GODDESS!'] = ['戰', '女神']; W.TTD['NO ENERGY!'] = ['沒有', '能量']; }
  if (W.TTC) { W.TTC['沒有能量！'] = ['NO ENERGY!', 'steel']; W.TTC['充滿能量！'] = ['POWER UP!', 'gold']; }
  /* 一共的 ⚡ ＝ 這一局以前的（D.rk0）＋ 這一局的（今天還能算的部分：D.rkCap）*/
  function tot(D, v) { return (D.rk0 || 0) + Math.min(Math.max(0, v === undefined ? D.pt || 0 : v), D.rkCap === undefined ? 1e9 : D.rkCap); }
  function num(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, ','); }

  /* ===== 一直累加 ===== 存在這台平板（localStorage w1_life；登入以後 ➜ RK.who ＝ 號碼，一個人一份）
     p 一共的 ⚡、d 上次玩的日期、dp 今天已經算了幾 ⚡、n 答對幾個字、days 練習了幾天、r 到過第幾階（典禮演過了）、c 現在這一局、h 最近 6 局各得幾 ⚡
     量測、拍照（網址有 man、pt0、bot）不讀也不存 */
  var SAVE = !/[?&](man|pt0|bot|life=0)/.test(location.search);
  function lk() { return 'w1_life' + (RK && RK.who ? ':' + RK.who : ''); }
  function day() { return new Date(Date.now() + 288e5).toISOString().slice(0, 10); }      /* 台灣時間的今天 */
  function life() { var s = null; try { s = JSON.parse(localStorage.getItem(lk()) || 'null'); } catch (e) { s = null; } s = s && s.p >= 0 ? s : { p: 0, d: '', dp: 0, n: 0, days: 0, r: 0, c: 0, h: [] }; if (s.d !== day()) s.dp = 0; return s; }
  function put(s) { try { localStorage.setItem(lk(), JSON.stringify(s)); } catch (e) { } }
  /* 把這一局新得到的 ⚡ 加進去（一有變就存 ➜ 平板關掉也不會不見）*/
  function keep(D) {
    if (!RK.save || !D.rkLv || D._how) return; var s, g = Math.min(Math.max(0, D.pt || 0), D.rkCap), a = g - D.rkSv, n = ((D.sa || {}).ok || 0) - D.rkOk; if (!a && n <= 0) return; s = life();
    if (s.d !== day()) { if (a <= 0) return; s.d = day(); s.dp = 0; s.days++; } s.p = Math.max(0, s.p + a); s.dp = Math.max(0, s.dp + a); s.c = Math.max(0, D.pt || 0); if (n > 0) { s.n += n; D.rkOk += n; } D.rkSv = g; put(s);
  }
  /* 平常一局大概得幾 ⚡（最近 6 局的平均；還沒玩過 ➜ 0）*/
  function avg(s) { var h = (s.h || []).concat(s.c > 60 ? [s.c] : []); return h.length ? h.reduce(function (a, b) { return a + b; }, 0) / h.length : 0; }
  function url(i) { return W.root + 'world1/rk/b' + i + '.webp'; }
  function of(pt) { var i = 0, k; for (k = 1; k < N; k++) if (pt >= L[k].m) i = k; return i; }
  function male(D) { var h = hero(D); return !!((W.WHO && W.WHO[h && h.who]) || {}).male; }
  function hero(D) { return D.hero || (D.A && D.A.b && D.A.b.h); }
  function nameE(D, i) { return i === N - 1 && !male(D) ? 'WAR GODDESS' : L[i].en; }
  /* 名字的金屬字：q ＝ 'a' 前半、'b' 後半、'c' 女神；h ＝ 一個字多高（幾個 u）*/
  function half(i, q, z, h) { return '<img class="rkZ" src="' + W.root + 'world1/rk/n' + i + q + '.webp" alt="' + z + '" draggable="false" style="--f:' + h + '">'; }
  function nameZ(i, h) { return '<span class="rkY">' + half(i, 'a', L[i].zh[0], h) + half(i, 'b', L[i].zh[1], h) + '</span>'; }
  /* 英文在上，正下方對齊它的中文。h ＝ 英文多高、zh ＝ 中文一個字多高、w ＝ 最寬（都是幾個 u）；放不下 ➜ 一起縮小 */
  function nameH(D, i, h, w, zh, x) {
    var en = nameE(D, i), g = en === 'WAR GODDESS', W2 = en.split(' ').map(function (t, j) { return t + (j ? x || '' : ''); }), Z = [L[i].zh[0], g ? '女神' : L[i].zh[1]], n = 0, k;
    W2.forEach(function (t, j) { n += Math.max(W.TTw(t) * h, (Z[j].length * 1.12 + .08) * zh); }); k = Math.min(1, w / (n + 2)); if (W.TTcss) W.TTcss();
    return '<span class="rkX" style="--g:' + (2 * k).toFixed(2) + '">' + W2.map(function (t, j) { return '<span>' + W.TT(t, { c: L[i].tt, h: h * k, nz: 1 }) + half(i, j ? g ? 'c' : 'b' : 'a', Z[j], (zh * k).toFixed(2)) + '</span>'; }).join('') + '</span>';
  }
  function pre(i) { if (i > 0 && i < N && !pre[i]) { pre[i] = ['a', 'b'].concat(i === N - 1 ? ['c'] : []).map(function (q) { var im = new Image(); im.src = W.root + 'world1/rk/n' + i + q + '.webp'; return im; }); } }

  var BO = '<i class="rkB">' + (W.BOLT || '') + '</i>';
  var CSS = '.rkM{position:relative;display:inline-block;width:calc(var(--m)*var(--u));height:calc(var(--m)*var(--u));flex:none}.rkM img{position:absolute;left:0;top:0;width:100%;height:100%;display:block;z-index:1}.rkM s{position:absolute;left:-14%;top:-14%;right:-14%;bottom:-14%;border-radius:50%;opacity:.5;animation:rkbr 3.2s ease-in-out infinite alternate;pointer-events:none}@keyframes rkbr{from{opacity:.34;transform:scale(.95)}to{opacity:.62;transform:scale(1.03)}}.rkM.dk img{opacity:.30;-webkit-filter:grayscale(1) brightness(.55);filter:grayscale(1) brightness(.55)}.rkM.dk s{display:none}' +
    '.rkZ{display:block;width:auto;height:calc(1.2*var(--f)*var(--u));flex:none;pointer-events:none}.rkY{display:flex;align-items:center}.rkY .rkZ+.rkZ{margin-left:calc(-.08*var(--f)*var(--u))}.rkX{display:flex;align-items:flex-end;justify-content:center;gap:calc(var(--g)*var(--u))}.rkX>span{display:flex;flex-direction:column;align-items:center;gap:calc(.2*var(--u))}.rkX .tt{animation:none}' +
    '.rkB{display:inline-block;width:.72em;height:.96em;vertical-align:-.13em;margin:0 .1em 0 0}.rkB svg{width:100%;height:100%;display:block}' +
    /* 左上角的勳章按鈕 */
    '.rkb{position:absolute;left:calc(.8*var(--u));top:calc(.7*var(--u));width:calc(10.3*var(--u));height:calc(10.3*var(--u));z-index:7;padding:0;border:0;background:none;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;transition:opacity .2s}.rkb:before{content:"";position:absolute;left:-12px;top:-12px;right:-12px;bottom:-12px}.rkb .rg{position:absolute;left:0;top:0;width:100%;height:100%;-webkit-transform:rotate(-90deg);transform:rotate(-90deg)}.rkb .rg circle{fill:none;stroke-width:5}.rkb .rg .a{stroke:rgba(8,16,44,.72);fill:rgba(8,16,44,.46)}.rkb .rg .b{stroke-linecap:round;transition:stroke-dashoffset .5s}.rkb .rkM{position:absolute;left:calc(.35*var(--u));top:calc(.35*var(--u))}.rkb.go .rkM{animation:rkpo .5s cubic-bezier(.2,.8,.3,1)}@keyframes rkpo{40%{transform:scale(1.22)}}' +
    /* World One 左上角：勳章 ➜ ⚡ ➜ 血 ➜ 時間、星幣 */
    '.w1ui.rk1:not(.nmq):not(.fd) .en0{top:calc(13.7*var(--u))}.w1ui.rk1:not(.fd) .en0 b{font-size:max(20px,calc(3*var(--u)))}.w1ui.rk1:not(.fd) .hp{top:calc(18.8*var(--u))}.w1ui.rk1:not(.fd) .tm{top:calc(24.2*var(--u));font-size:calc(3.4*var(--u))}.w1ui.rk1:not(.fd) .tm svg{width:calc(3.8*var(--u));height:calc(3.8*var(--u))}.w1ui.rk1:not(.fd) .co{left:calc(14*var(--u));top:calc(24.2*var(--u));padding:0;gap:calc(.6*var(--u));border:0;background:none;box-shadow:none;font-size:calc(3.4*var(--u));color:#fff;text-shadow:0 2px 0 #12204a,0 0 6px #12204a}.w1ui.rk1:not(.fd) .co svg{width:calc(3.8*var(--u));height:calc(3.8*var(--u))}.w1ui.rk1:not(.fd) .pw{top:calc(29.2*var(--u))}.w1ui.nmq .rkb,.w1ui.rk0 .rkb{opacity:0;pointer-events:none}' +
    '.en0.nd{animation:rknd .5s}@keyframes rknd{25%{transform:scale(1.12)}50%{transform:scale(1)}75%{transform:scale(1.12)}}.en0{-webkit-transform-origin:0 50%;transform-origin:0 50%}.en0.low .ba{border-color:#ff9c8c}.en0.low .bo{animation:rklo .8s ease-in-out infinite alternate}@keyframes rklo{to{opacity:.35}}.w1ui .pad.zz,.w1ui .jp.zz{opacity:.26;-webkit-filter:grayscale(1);filter:grayscale(1)}.w1ui .pad,.w1ui .jp{transition:opacity .3s}' +
    /* 打怪獸：勳章在 ⚡ 的左邊 */
    '.fd.rk1 .rkb{left:calc(1*var(--u));top:calc(8.4*var(--u));width:calc(8.6*var(--u));height:calc(8.6*var(--u))}.fd.rk1 .rkb .rkM{--m:7.9!important}.fd.rk1 .en0{left:calc(10.2*var(--u))}.fd.mn .rkb,.fd.dm .rkb{visibility:hidden}.fd.ci .rkb,.fd.ul .rkb,.fd.nq .rkb{opacity:0;pointer-events:none}' +
    /* 升階 */
    '.rku{position:absolute;left:50%;top:calc(2*var(--u));z-index:9;pointer-events:none;display:flex;flex-direction:column;align-items:center;gap:calc(.7*var(--u));-webkit-transform:translateX(-50%);transform:translateX(-50%)}.rku .rkM{animation:rkin .55s cubic-bezier(.2,.9,.3,1.2) both}@keyframes rkin{0%{opacity:0;transform:scale(2.1) rotate(-14deg)}60%{opacity:1;transform:scale(.96)}100%{transform:none}}.rku .rkX{animation:w1tt .3s .28s cubic-bezier(.2,.8,.3,1) both}.rku p{margin:0;padding:calc(.7*var(--u)) calc(2.2*var(--u)) calc(.8*var(--u));border-radius:calc(3*var(--u));background:rgba(7,14,44,.88);border:calc(.28*var(--u)) solid #ffd45a;color:#fff;font-weight:900;font-size:max(22px,calc(3.5*var(--u)));line-height:1.15;white-space:nowrap;animation:rkup .3s .55s ease-out both}.rku p b{color:#ffe13a}@keyframes rkup{0%{opacity:0;transform:translateY(calc(1.4*var(--u)))}}.rku.off{opacity:0;transition:opacity .3s}.rku.off .rkM{transition:transform .36s cubic-bezier(.4,0,.6,1)}' +
    /* 位階頁 */
    '.rko>*:not(.rkp){visibility:hidden!important}.rkp{position:absolute;left:0;top:0;right:0;bottom:0;z-index:40;color:#fff;font-weight:900;touch-action:manipulation;animation:rkfi .25s ease-out}@keyframes rkfi{0%{opacity:0}}.rkp .rkl{position:absolute;left:0;bottom:calc(2.6*var(--u));width:42%;display:flex;flex-direction:column;align-items:center;pointer-events:none}.rkp .rkl>b{display:block;-webkit-filter:drop-shadow(0 0 calc(.9*var(--u)) rgba(5,10,36,.85));filter:drop-shadow(0 0 calc(.9*var(--u)) rgba(5,10,36,.85))}.rkp .rkl p{margin:calc(.9*var(--u)) 0 0;padding:calc(.7*var(--u)) calc(2.2*var(--u));border-radius:calc(3*var(--u));background:rgba(7,14,44,.82);border:calc(.24*var(--u)) solid rgba(255,214,90,.75);font-size:max(20px,calc(2.9*var(--u)));line-height:1.15;white-space:nowrap}.rkp .rkl p b{font-size:inherit;color:#ffe13a;letter-spacing:0;text-shadow:none}' +
    '.rkp .rkr{position:absolute;left:42%;right:calc(2.2*var(--u));top:calc(2.2*var(--u));bottom:calc(2.2*var(--u));display:flex;flex-direction:column;justify-content:space-between;gap:calc(1.1*var(--u));padding:calc(1.8*var(--u)) calc(2.2*var(--u));border-radius:calc(2.6*var(--u));background:linear-gradient(180deg,rgba(18,34,86,.90),rgba(7,13,42,.93));border:calc(.3*var(--u)) solid #d9a94f;box-shadow:inset 0 0 0 1px rgba(255,240,195,.22),0 calc(1*var(--u)) calc(3*var(--u)) rgba(3,6,22,.6)}' +
    '.rkp .nw{display:flex;align-items:center;gap:calc(1.6*var(--u))}.rkp .nw div{flex:1 1 auto;min-width:0}.rkp .nw h3{margin:0;font-size:calc(5.6*var(--u));line-height:1.1;color:#ffe9a6}.rkp .gp{padding:calc(1.1*var(--u)) calc(1.5*var(--u)) calc(1.3*var(--u));border-radius:calc(1.6*var(--u));background:rgba(255,214,90,.10);border:calc(.24*var(--u)) solid rgba(255,214,90,.62)}.rkp .gp p{margin:0;display:flex;align-items:baseline;justify-content:space-between;gap:calc(1.4*var(--u));font-size:max(20px,calc(2.7*var(--u)));line-height:1.15;color:#fff;white-space:nowrap}.rkp .gp p b{color:#ffe13a;font-size:calc(4.1*var(--u));line-height:1;font-variant-numeric:tabular-nums}.rkp .gp p em{font-style:normal;color:#cfdcff}.rkp .gp p em b{font-size:inherit}.rkp .gl{position:relative;height:calc(3*var(--u));margin:calc(1.5*var(--u)) calc(7.4*var(--u)) calc(.9*var(--u)) 0;border-radius:calc(1.5*var(--u));background:rgba(140,165,225,.30);box-shadow:inset 0 0 0 calc(.2*var(--u)) rgba(200,218,255,.34)}.rkp .gl i{position:absolute;left:0;top:0;bottom:0;width:0;min-width:calc(3*var(--u));border-radius:calc(1.5*var(--u));background:linear-gradient(180deg,#fff3b8,#ffd23c 45%,#f0a11c);transition:width 1.1s cubic-bezier(.2,.8,.3,1)}.rkp .gl .rkM{position:absolute;right:calc(-8.6*var(--u));top:50%;margin-top:calc(-3.9*var(--u))}.rkp .nw .pt{flex:none;text-align:right;font-size:max(20px,calc(2.8*var(--u)));line-height:1.15;color:#cfdcff}.rkp .nw .pt b{display:block;font-size:calc(7*var(--u));line-height:1;color:#ffe13a;font-variant-numeric:tabular-nums}' +
    '.rkp .ld{position:relative;display:flex;justify-content:space-between}.rkp .ld:before,.rkp .ld .tk{content:"";position:absolute;left:7.14%;right:7.14%;top:calc(3.6*var(--u));height:calc(.7*var(--u));border-radius:calc(.4*var(--u));background:rgba(140,165,225,.30)}.rkp .ld .tk{background:#ffd23c;-webkit-transform-origin:0 50%;transform-origin:0 50%;transform:scaleX(0);transition:transform .16s linear}.rkp .ld button{position:relative;flex:1 1 0;min-width:0;padding:0 0 calc(.5*var(--u));border:0;background:none;color:#aebbe0;font:inherit;font-weight:900;display:flex;flex-direction:column;align-items:center;gap:calc(.5*var(--u));cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;border-radius:calc(1.4*var(--u))}.rkp .ld button span{font-size:max(20px,calc(2.3*var(--u)));line-height:1.12}.rkp .ld button i.n{font-style:normal;font-size:max(20px,calc(2.15*var(--u)));line-height:1.1;letter-spacing:-.02em;white-space:nowrap;font-variant-numeric:tabular-nums}.rkp .ld button.ok{color:#fff}.rkp .ld button.ok i.n{color:#ffe13a}.rkp .ld button.me{background:rgba(255,214,90,.16);box-shadow:0 0 0 calc(.25*var(--u)) #ffd45a}.rkp .ld button.se:not(.me){box-shadow:0 0 0 calc(.25*var(--u)) #8fb4ff}.rkp .ld button.in .rkM{animation:rkpo .42s cubic-bezier(.2,.8,.3,1)}' +
    '.rkp .an{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:calc(.9*var(--u)) calc(1.4*var(--u))}.rkp .an>div{padding:calc(.7*var(--u)) calc(1.4*var(--u));border-radius:calc(1.6*var(--u));background:rgba(8,16,48,.72);border:calc(.2*var(--u)) solid rgba(140,170,240,.42)}.rkp .an .h{display:flex;align-items:center;gap:calc(.8*var(--u));font-size:max(20px,calc(2.8*var(--u)));line-height:1.1;color:#dbe6ff;white-space:nowrap}.rkp .an .h svg{width:calc(3.4*var(--u));height:calc(3.4*var(--u));flex:none}.rkp .an .h b{margin-left:auto;font-size:calc(3.9*var(--u));line-height:1;color:#fff;font-variant-numeric:tabular-nums}.rkp .an .h b small{font-size:.54em;color:#cfdcff;margin-left:.1em}.rkp .an .br{position:relative;height:calc(1.2*var(--u));margin-top:calc(.6*var(--u));border-radius:calc(.75*var(--u));background:rgba(140,165,225,.24);overflow:hidden}.rkp .an .br i{position:absolute;left:0;top:0;bottom:0;right:0;border-radius:calc(.75*var(--u));-webkit-transform-origin:0 50%;transform-origin:0 50%;transform:scaleX(0);transition:transform .8s cubic-bezier(.2,.8,.3,1)}' +
    '.rkp .gb{align-self:center;min-width:calc(38*var(--u));height:calc(7.8*var(--u));flex:none;min-height:56px;border-radius:calc(4.4*var(--u));border:calc(.4*var(--u)) solid #7c4a0c;font:inherit;font-weight:900;font-size:max(24px,calc(4.4*var(--u)));line-height:1;color:#2a1703;background:linear-gradient(180deg,#fff3b8,#ffc93a 46%,#f0a11c);box-shadow:0 calc(.5*var(--u)) 0 #6d420c;cursor:pointer;touch-action:manipulation}' +
    '@media(orientation:portrait){.rkp .rkl{width:100%;bottom:auto;top:calc(41.4*var(--u))}.rkp .rkr{left:calc(2.2*var(--u));top:calc(60*var(--u))}.rkp .ld:before,.rkp .ld .tk{top:calc(4.8*var(--u))}.rkp .ld .rkM{--m:10.4!important}.rkp .ld button span,.rkp .ld button i.n{font-size:max(20px,calc(2.8*var(--u)))}.rku{top:calc(15*var(--u))}}' +
    /* 最後一頁 */
    '.w1e .cn .rke{display:inline-flex;align-items:center;gap:calc(.8*var(--u));margin-right:calc(1.4*var(--u));vertical-align:middle}.w1e .cn .rke u{text-decoration:none;font-size:max(20px,calc(3.4*var(--u)));color:#ffe9a6;white-space:nowrap}';
  function css() { if (document.getElementById('w1rkcss')) return; EN.css(); if (W.TTcss) W.TTcss(); var s = document.createElement('style'); s.id = 'w1rkcss'; s.textContent = CSS; document.head.appendChild(s); }

  /* ===== 勳章：圖＋後面一圈柔和的光 ===== */
  function badge(i, m, dk) { css(); return '<span class="rkM' + (dk ? ' dk' : '') + '" style="--m:' + m + '"><s style="background:radial-gradient(circle,' + L[i].c + ' 12%,rgba(0,0,0,0) 69%)"></s><img src="' + url(i) + '" alt="' + L[i].z + '" draggable="false"></span>'; }

  /* ===== 左上角的勳章按鈕：外面一圈 ＝ 離下一階還有多遠 ===== */
  var RC = 2 * Math.PI * 46;
  function hud(D) {
    var H = D.H, b = H.rk; css(); if (b) return b; b = H.rk = document.createElement('button'); b.className = 'rkb'; b.setAttribute('aria-label', '戰士位階'); b.innerHTML = '<svg class="rg" viewBox="0 0 100 100"><circle class="a" cx="50" cy="50" r="46"/><circle class="b" cx="50" cy="50" r="46" stroke-dasharray="' + RC.toFixed(1) + '"/></svg><span></span>'; D.ui.appendChild(b); D.ui.classList.add('rk1'); b.r = b.querySelector('.b');
    ['pointerdown', 'pointerup'].forEach(function (k) { b.addEventListener(k, function (e) { e.stopPropagation(); }); }); b.onclick = function (e) { e.stopPropagation(); W.unlock(); RK.open(D); }; b.i = -1; return b;
  }
  function draw(D) { var b = hud(D), i = D.rkI || 0, n = L[i + 1], v = tot(D, D.ptV), k = n ? clamp((v - L[i].m) / (n.m - L[i].m), 0, 1) : 1, o = Math.round((1 - k) * RC); if (n && D._cpN !== i && n.m - v < 900 && RK.cerPre) { D._cpN = i; RK.cerPre(i + 1, male(D)); }   /* 快要升階了 ➜ 先下載典禮的畫、下一階的裝備 */
    if (b.i !== i) { b.i = i; pre(i + 1); b.lastChild.innerHTML = badge(i, 9.6); b.r.setAttribute('stroke', L[Math.min(N - 1, i + 1)].c); b.o = -1; } if (b.o !== o) { b.o = o; b.r.style.strokeDashoffset = o; } }

  /* ===== 一局開始 ＝ 接著上次的位階（一直累加）===== 網址 pt0 ＝ 假裝已經有幾 ⚡（試玩、量測）*/
  function zero(D) {
    var p = +(D.o && D.o.pt0) || 0, s; D.rkCap = 1e9; D.rkLv = 0;
    if (RK.save && !p) { s = life(); if (s.c > 60) s.h = (s.h || []).concat(Math.round(s.c)).slice(-6); s.c = 0; put(s); D.rk0 = s.p; D.rkCap = RK.CAP ? Math.max(0, RK.CAP - s.dp) : 1e9; D.rkLv = 1; D.rkSv = 0; D.rkOk = (D.sa || {}).ok || 0; D.rkI = s.r = clamp(s.r | 0, 0, N - 1); } else { if (p) D.rk0 = p; D.rkI = of(D.rk0 || 0); }
    D.rkQ = D.rkI; if (D._rkU && D._rkU.parentNode) D._rkU.parentNode.removeChild(D._rkU); D._rkU = null; D.rkT = 0; draw(D);
  }

  /* ===== 升階：等學生做完這一句才演，不打斷 =====
     D.rkCalm() ＝ 現在可不可以演；D.rkGo(i) ＝ 這個遊戲自己要做的事（拿到武器、翅膀…）*/
  function up(D, dt) {
    var n; if (D.rkI === undefined || !D.H.en) return; if (D.pt !== D._rkP || (D.sa && D.sa.ok !== D._rkO)) { D._rkP = D.pt; D._rkO = D.sa && D.sa.ok; keep(D); } draw(D); D.H.en.classList.toggle('low', !!D.rkLow && D.enV <= 20); n = of(tot(D, D.ptV)); if (n > D.rkQ) D.rkQ = n; if (D.rkT > 0) { D.rkT -= dt; return; } if (D.rkQ > D.rkI && !D._rkU && D.rkCalm && D.rkCalm()) rise(D, D.rkQ);
  }
  /* 位階頁、成績頁用：到第幾階了 ➜ 記下來（典禮演過了，不會再演）*/
  function got(D, i) { D.rkI = i; D.rkQ = Math.max(D.rkQ || 0, i); if (RK.save && D.rkLv) { var s = life(); if (s.r < i) { s.r = i; put(s); } } }
  /* 一次升好幾階（不會發生，保險）➜ 只演最高的那一個典禮 */
  function rise(D, i) { if (W.RK.cer) { if (W.RK.cer(D, i)) return; } promo(D, i); }
  function promo(D, i, sec) {
    var q = L[i], pt = D.ui.clientWidth < D.ui.clientHeight, d = D._rkU = el(D.ui, 'rku', badge(i, 15) + nameH(D, i, 3.9, pt ? 84 : 58, 5.8, '!') + '<p>⚔ <b>' + q.u[0] + '</b>　✨ <b>' + q.u[1] + '</b></p>'), jump = i - D.rkI; got(D, i); D.rkT = sec || 2.6;
    W.say('world1/wa/rk' + (i === N - 1 && !male(D) ? 'g' : i) + '.mp3', null, 1.4); if (D.rkGo) D.rkGo(i, jump);
    var fin = function () { if (!d.parentNode) return; var m = d.firstChild, a = m.getBoundingClientRect(), b = hud(D).getBoundingClientRect(); d.classList.add('off'); m.style.animation = 'none'; void m.offsetWidth; m.style.transform = 'translate(' + (b.left + b.width / 2 - a.left - a.width / 2).toFixed(0) + 'px,' + (b.top + b.height / 2 - a.top - a.height / 2).toFixed(0) + 'px) scale(.5)'; setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); if (D._rkU === d) D._rkU = null; var k = hud(D); k.classList.remove('go'); void k.offsetWidth; k.classList.add('go'); }, 360); };
    setTimeout(fin, (sec || 2.6) * 1000 - 700); return d;
  }

  /* 題目要開始了 ➜ 升階的字馬上收起來 */
  function dropU(D) { var d = D._rkU; if (!d) return; D._rkU = null; D.rkT = 0; if (d.parentNode) d.parentNode.removeChild(d); }

  /* ===== 這一階可以用什麼 ===== 只有「自己的裝備」看位階；突然的驚喜（機甲、星砲、寶箱、夥伴）每個人都有 */
  var LV = { triple: 1 };
  function can(D, k) { return D.rkI === undefined || D.rkI >= (LV[k] || 0); }

  /* ============================================================ 位階頁 ============================================================ */
  var IC = {
    ok: '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="none" stroke="#5fe39a" stroke-width="5"/><circle cx="24" cy="24" r="9.5" fill="none" stroke="#5fe39a" stroke-width="5"/><circle cx="24" cy="24" r="3" fill="#fff"/></svg>',
    fast: '<svg viewBox="0 0 48 48"><circle cx="24" cy="27" r="17" fill="none" stroke="#ffd23c" stroke-width="5"/><path d="M19 4h10M24 4v6M24 27V17M24 27l7 5" fill="none" stroke="#ffd23c" stroke-width="5" stroke-linecap="round"/></svg>',
    run: '<svg viewBox="0 0 48 48"><path d="M26 3C28 12 38 17 38 29a14 14 0 0 1-28 0c0-6 3-9 6-13 1 4 3 6 5 6 4-5 1-12 5-19Z" fill="#ff9a4a"/><path d="M25 24c1 5 6 6 6 12a7 7 0 0 1-14 0c0-4 3-5 4-8 1 2 2 2 3 2 1-2 0-4 1-6Z" fill="#ffe9a6"/></svg>',
    ult: '<svg viewBox="0 0 48 48"><path d="M24 2l5.6 13.6L44 17 33 26.6 36.4 41 24 33.2 11.6 41 15 26.6 4 17l14.4-1.4Z" fill="#b58cff" stroke="#efe2ff" stroke-width="2.4" stroke-linejoin="round"/></svg>',
    help: '<svg viewBox="0 0 48 48"><circle cx="15" cy="13" r="8" fill="#8fd6ff"/><circle cx="33" cy="13" r="8" fill="#ffd23c"/><path d="M2 42c0-11 5-17 13-17s13 6 13 17Z" fill="#8fd6ff"/><path d="M20 42c0-11 5-17 13-17s13 6 13 17Z" fill="#ffd23c"/></svg>'
  };
  function pct(a, b) { return b ? Math.round(a / b * 100) : null; }
  /* 四格：前兩格就是規則「正確 ＋ 快」，都是百分比 ➜ 同一種長條；後兩格 ＝ 次數，只寫數字 */
  function stats(D) {
    var a = D.sa || { ok: 0, no: 0, f: 0, best: 0 }, p = pct(a.ok, a.ok + a.no), f = pct(a.f, a.ok), nt = W.NM ? Object.keys(W.NM).length : 17, L4 = [{ k: 'ok', t: '正確', v: p, c: '#5fe39a' }, { k: 'fast', t: '快', v: f, c: '#ffd23c' }, { k: 'run', t: '連續答對', n: a.best, s: '' }, a.hlp !== undefined && D.seat ? { k: 'help', t: '幫助同學', n: a.hlp, s: '次' } : { k: 'ult', t: '大招', n: (D.nmU || []).length, s: '／' + nt + ' 種' }];
    return L4.map(function (q) { return '<div><div class="h">' + IC[q.k] + q.t + '<b>' + (q.v === undefined ? q.n + '<small>' + q.s + '</small>' : q.v === null ? '—' : q.v + '<small>%</small>') + '</b></div>' + (q.v === undefined ? '' : '<div class="br"><i data-v="' + (q.v || 0) / 100 + '" style="background:' + q.c + '"></i></div>') + '</div>'; }).join('');
  }

  /* 「還差多少」：現在這一階 ➜ 下一階的長條；照平常一局得幾 ⚡，大約再玩幾局 */
  function need(D, i, pt) {
    var q = L[i], n = L[i + 1], s, a, k, t; if (!n) return '<p><span><b>最高的位階！</b></span><em>' + (RK.save ? '一共答對 <b>' + num(life().n) + '</b> 個字' : '') + '</em></p>';
    k = clamp((pt - q.m) / (n.m - q.m), 0, 1); s = RK.save && D.rkLv ? life() : null; a = s ? avg(s) : Math.max(0, D.pt || 0); if (a < 60) a = 0; if (RK.CAP && a > RK.CAP) a = RK.CAP;
    t = s && RK.CAP && s.dp >= RK.CAP ? '今天的 ⚡ 存滿了，明天再來！' : a ? '大約再玩 <b>' + num(Math.max(1, Math.ceil((n.m - pt) / a))) + '</b> 局' : '';
    return '<p><span>還差 <b>' + BO + num(Math.max(1, n.m - pt)) + '</b> ➜ ' + n.z + '</span><em>' + t + '</em></p><div class="gl"><i data-w="' + (k * 100).toFixed(1) + '"></i>' + badge(i + 1, 7.8) + '</div>';
  }

  /* 畫面先記下來，關掉的時候全部放回去 */
  function snap(e) {
    var C = e.C, p = e.pp, r = W.rim, s = { v: e.S.children.map(function (o) { return [o, o.visible]; }), pp: {}, C: { p: C.p.clone(), l: C.l.clone(), fov: C.fov, sp: C.sp, ro: C.ro, sh: C.sh }, f2: C.f2, p2: C.p2.clone(), l2: C.l2.clone(), key: [e.key.color.clone(), e.key.intensity, e.key.position.clone(), e.key.target.position.clone()], hem: [e.hem.color.clone(), e.hem.groundColor.clone(), e.hem.intensity], rim: r && [r.color.clone(), r.intensity, r.position.clone(), r.target.position.clone()], kd: W.kd && W.kd.clone(), rd: W.rd && W.rd.clone(), gy: S.uGy.value, tm: S.uTm.value, sn: S.uSn && S.uSn.value.clone(), sc: S.uSc && S.uSc.value.clone(), am: S.uAm && S.uAm.value.clone(), fg: S.uFg && S.uFg.value.clone(), fog: e.S.fog && [e.S.fog.color.clone(), e.S.fog.density], spl: e.spL, B: {}, dt: e.dt };
    Object.keys(p).forEach(function (k) { s.pp[k] = p[k] && p[k].clone ? p[k].clone() : p[k]; }); if (B) ['ring', 'zc', 'tw', 'side', 'drop', 'wa', 'px', 'py'].forEach(function (k) { s.B[k] = B[k]; }); e.spL = []; return s;
  }
  function back(e, s) {
    var C = e.C, p = e.pp, r = W.rim; (e.spL || []).forEach(function (q) { e.S.remove(q.o); q.m.dispose(); }); e.spL = s.spl; s.v.forEach(function (q) { q[0].visible = q[1]; }); Object.keys(s.pp).forEach(function (k) { if (p[k] && p[k].copy) p[k].copy(s.pp[k]); else p[k] = s.pp[k]; });
    C.p.copy(s.C.p); C.l.copy(s.C.l); C.fov = s.C.fov; C.sp = s.C.sp; C.ro = s.C.ro; C.sh = s.C.sh; C.p2.copy(s.p2); C.l2.copy(s.l2); C.f2 = s.f2; e.key.color.copy(s.key[0]); e.key.intensity = s.key[1]; e.key.position.copy(s.key[2]); e.key.target.position.copy(s.key[3]); e.key.target.updateMatrixWorld(); e.hem.color.copy(s.hem[0]); e.hem.groundColor.copy(s.hem[1]); e.hem.intensity = s.hem[2]; if (r && s.rim) { r.color.copy(s.rim[0]); r.intensity = s.rim[1]; r.position.copy(s.rim[2]); r.target.position.copy(s.rim[3]); r.target.updateMatrixWorld(); } if (s.kd) W.kd.copy(s.kd); if (s.rd) W.rd.copy(s.rd);
    S.uGy.value = s.gy; S.uTm.value = s.tm; if (s.sn) S.uSn.value.copy(s.sn); if (s.sc) S.uSc.value.copy(s.sc); if (s.am) S.uAm.value.copy(s.am); if (s.fg) S.uFg.value.copy(s.fg); if (s.fog) { e.S.fog.color.copy(s.fog[0]); e.S.fog.density = s.fog[1]; } if (B) Object.keys(s.B).forEach(function (k) { B[k] = s.B[k]; }); if (W.bendUp) W.bendUp(); e.dt = s.dt;
  }
  /* 後面那一張畫：老師的「銀河之心」；主角後面一圈位階的光 */
  function drop(e) {
    var im = new Image(), t = new T.Texture(), m = new T.ShaderMaterial({ depthTest: false, depthWrite: false, fog: false, toneMapped: false, uniforms: { t: { value: t }, uA: { value: 0 }, uS: { value: new T.Vector4(1, 1, 0, 0) }, uP: { value: new T.Vector3(.21, .5, 1.44) }, uG: { value: lin('#4fa8ff') }, uGy: { value: 0 }, uTm: S.uTm }, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,.99998,1.);}',
      fragmentShader: 'precision highp float;uniform sampler2D t;uniform float uA,uTm;uniform vec4 uS;uniform vec3 uP,uG;varying vec2 v;' + W.inv({ ex: 1, sat: 1.04, con: 1.03 }) + 'void main(){vec3 c=texture2D(t,(v-.5)*uS.xy+.5+uS.zw).rgb*(.42+.40*uA);vec2 q=(v-uP.xy)*vec2(uP.z,1.);float d=length(q),b=exp(-q.x*q.x*(26.-14.*v.y))*smoothstep(-.42,.20,q.y);c+=uG*(exp(-d*d*8.)*.42+b*.20*(1.+.12*sin(uTm*1.3)))*uA;c*=1.-.55*smoothstep(.45,1.1,length(v-.5));gl_FragColor=vec4(w1I(clamp(c,0.,1.)),1.);}' }), o; t.colorSpace = T.NoColorSpace; t.generateMipmaps = false; t.minFilter = T.LinearFilter; im.onload = function () { t.image = im; t.needsUpdate = true; }; im.src = W.root + 'world1/sky/sk_gala_0.webp'; m.userData.nb = 1; o = new T.Mesh(new T.PlaneGeometry(2, 2), m); o.frustumCulled = false; o.renderOrder = -200; e.S.add(o); return { o: o, m: m, t: t };
  }
  var ENV = { kc: '#ffe9cc', ki: 2.5, kd: [-.55, .60, .60], rc: '#9fd0ff', ri: 3.0, rd: [.60, .42, -.70], hs: '#8fb4ff', hg: '#3a3560', hi: .85, sd: [-.55, .60, .60], gs: '#ffe9cc', ga: '#6d8fdc' };

  function open(D, o) {
    var e = D.e, h = hero(D), u = D.ui; if (D._rk || !h || !h.rig || D._menu || D._how || D._pz || (D.hold && !D._rk) || D.pause || D._end || D._cg) return null; css(); o = o || {}; W.hush(); if (D.relax) D.relax();
    var g1 = !!D.hero, st0 = h.st, w0 = {}, s0 = snap(e), pos = [h.x, h.y, h.z, h.yaw, h.pit, h.roll, h.look, h.fl, h.big, h.sq, h.ckOn, h.swF, h.wgF, h.lx, h.air, h.root.visible], k, wk0 = h.wk, fk0 = h.fk, rk0 = h.rkN, me = { t: 0, i: -1, X: h.x, Y: h.y }, cur = D.rkI || 0, bd = drop(e), sk = [], pet = null, SD = null; for (k in h.w) w0[k] = h.w[k];
    if (g1) D.hold = 1; else { D.pause = 1; } D.last = 0; D._rk = me;
    e.S.children.forEach(function (q) { if (!q.isLight && q !== h.root && q !== bd.o && q.type !== 'Object3D') q.visible = false; }); if (D.bdy) D.bdy.visible = false;
    if (B) { B.ring = B.zc = B.tw = B.side = B.drop = B.wa = 0; B.px = h.x; B.py = h.y; if (W.bendUp) W.bendUp(); }
    S.uGy.value = 0; e.pp.ex = 1; e.pp.sat = 1.04; e.pp.con = 1.03; e.pp.vig = 0; e.pp.ca = e.pp.rad = e.pp.fl = 0; e.pp.bloom = .34; e.pp.tint.copy(lin('#ffffff')); e.pp.lift.copy(lin('#000000')); e.key.color.copy(lin(ENV.kc)); e.key.intensity = ENV.ki; W.kd = V(ENV.kd[0], ENV.kd[1], ENV.kd[2]).normalize(); e.hem.color.copy(lin(ENV.hs)); e.hem.groundColor.copy(lin(ENV.hg)); e.hem.intensity = ENV.hi; if (W.rim) { W.rim.color.copy(lin(ENV.rc)); W.rim.intensity = ENV.ri; W.rd = V(ENV.rd[0], ENV.rd[1], ENV.rd[2]).normalize(); } if (S.uFg) S.uFg.value.w = 0; if (e.S.fog) e.S.fog.density = 0; W.lamp && W.lamp(e, h.x, h.y, 17);
    h.z = 0; h.pit = h.roll = h.look = h.fl = h.sq = 0; h.big = 0; h.ckOn = 0; h.swF = h.wgF = h.lx = 0; h.air = 0; h.root.visible = true; if (h.tr) h.tr.cut(); if (W.RK.Stand) SD = new W.RK.Stand(h);

    /* 主角照第 i 階的裝備。fl ＝ 學生自己點的 ➜ 地上一圈柔柔的光（老師：不可以刺眼、不可以一直閃）*/
    function gear(i, fl) {
      if (me.i === i) return; me.i = i; var c = L[i].c; if (h.dress) h.dress(i); if (SD) SD.go(i); else { h.set(i ? 'win' : 'idle', 0); h.ts = 0; } h.K = h.rig.K; bd.m.uniforms.uG.value.copy(lin(c));
      sk.forEach(function (q) { if (q && q.q) q.q.off = 1; }); sk = [];
      sk.push(W.spr(e, 'cir', i >= 4 ? 0 : i >= 2 ? 1 : 4, { x: me.X, y: me.Y + .03, z: 0, lay: 1, s: 2.5 + .28 * i, d: 600, in: 0, out: 0, a: .40 + .03 * i, c: c, ca: i >= 4 ? .35 : .7, g0: 1, g1: 1, rv: .35, dt: 1, ro: 3 }));
      if (i >= 5) sk.push(W.spr(e, 'aura', i >= 6 ? 1 : 0, { x: me.X, y: me.Y + 1.0, z: -.35, s: 3.1, sx: .72, d: 600, in: 0, out: 0, a: i >= 6 ? .30 : .26, c: c, ca: .35, g0: 1, g1: 1, wv: .05, wy: .7, dt: 1, ro: 2 }));
      if (fl) W.spr(e, 'cir', 1, { x: me.X, y: me.Y + .04, z: 0, lay: 1, s: 4, d: .9, a: .42, c: c, ca: .6, g0: .3, g1: 1.05, rv: 1.5, dt: 1, ro: 3, in: .25, out: .6 });
      petOn(i >= 4 && pr0());      /* 橫的平板左邊放不下夥伴 */
    }
    function petOn(v) {
      var PT = W.PETS, n = D.petk || (PT && PT[D.nxP] ? D.nxP : 'tig'), c; if (!PT || !W.R2 || !W.R2.cre) return; if (!v) { if (pet) pet.G.visible = false; return; } pet = pet || D._rkPet; if (pet && pet.k !== n) { e.S.remove(pet.G); pet = null; }
      if (!pet) { c = PT[n]; pet = D._rkPet = { k: n, K: c, G: new T.Group(), t: rnd(0, 9), a: 0, f: 0 }; pet.A = W.R2.cre(D, n, c.em, function (m) { pet.m = m; }); pet.A.scale.setScalar(c.s * 1.02); pet.I = new T.Group(); pet.I.add(pet.A); pet.G.add(pet.I); e.S.add(pet.G); } else if (pet.G.parent !== e.S) e.S.add(pet.G); pet.G.visible = true; pet.G.position.set(me.X - 1.02, me.Y + (pet.K.up ? .55 : 0), .95); pet.G.rotation.y = -.62; pet.G.scale.setScalar(.01); pet.sc = 0;
    }

    /* 畫面 */
    u.classList.add('rko'); var P = me.d = el(u, 'rkp', '<div class="rkl"><b></b><p></p></div><div class="rkr"><div class="nw"></div><div class="gp"></div><div class="ld"><div class="tk"></div></div><div class="an">' + stats(D) + '</div><button class="gb">▶ ' + (o.go || '繼續玩') + '</button></div>'), q = L[cur], n = L[cur + 1], pt = tot(D), nm = P.querySelector('.rkl b'), un = P.querySelector('.rkl p'), LD = P.querySelector('.ld'), tk = P.querySelector('.tk'), BT;
    P.querySelector('.nw').innerHTML = badge(cur, 10.4) + '<div><h3>' + nameZ(cur, nameF()) + '</h3></div><div class="pt"><b>' + BO + '0</b>一共的能量</div>'; me.pb = P.querySelector('.pt b'); P.querySelector('.gp').innerHTML = need(D, cur, pt); me.gf = P.querySelector('.gl i');
    BT = L.map(function (x, i) { var b = document.createElement('button'); b.innerHTML = badge(i, 7.2, i > cur) + '<span>' + (x.z.length > 2 ? x.z.slice(0, 2) + '<br>' + x.z.slice(2) : x.z + '<br>&nbsp;') + '</span><i class="n">' + num(x.m) + '</i>'; b.className = i <= cur ? 'ok' : ''; b.onclick = function () { W.unlock(); if (me.t < me.T1) return; sel(i, 1); }; LD.appendChild(b); return b; });
    P.addEventListener('pointerdown', function (ev) { ev.stopPropagation(); W.unlock(); }); ['pointermove', 'pointerup'].forEach(function (z) { P.addEventListener(z, function (ev) { ev.stopPropagation(); }); }); P.querySelector('.gb').onclick = function () { W.unlock(); me.out(); };
    function pr0() { return u.clientWidth < u.clientHeight; }
    function uw() { var w = u.clientWidth; return w / Math.min(w * .0098, u.clientHeight * .013); }      /* 畫面寬 ＝ 幾個 u */
    function nameF() { return Math.min(5.2, (uw() * (pr0() ? 1 : .58) - (pr0() ? 9.2 : 7) - 10.4 - 3.2 - (num(pt).length * 3.8 + 6)) / (q.z.length * 1.12 + .08)); }
    function sel(i, fl) { BT.forEach(function (b, j) { b.classList.toggle('se', j === i); b.classList.toggle('me', j === cur && me.k1 >= cur); }); nm.innerHTML = nameH(D, i, 2.7, pr0() ? 90 : uw() * .42 - 3, 6.6); un.innerHTML = '⚔ <b>' + L[i].u[0] + '</b>　✨ <b>' + L[i].u[1] + '</b>'; gear(i, fl); }
    /* 一打開：主角已經穿好現在這一階的裝備（一次只下載一套）；下面的勳章一個一個亮到現在的位階 */
    me.k1 = 0; me.T0 = .35; me.TS = .20; me.T1 = me.T0 + cur * me.TS + .3; sel(cur, 0); BT.forEach(function (b, i) { if (i) b.classList.remove('ok'); });

    me.up = function (dt) {
      var pr = e.W / e.H < 1, k, D0, x; me.t += dt; k = clamp(Math.floor((me.t - me.T0) / me.TS), 0, cur); if (k > me.k1) { me.k1 = k; BT[k].classList.add('ok', 'in'); tk.style.transform = 'scaleX(' + (k / (N - 1)).toFixed(3) + ')'; } if (me.t > me.T1 && !me.dn) { me.dn = 1; sel(cur, 0); if (me.gf) me.gf.style.width = me.gf.getAttribute('data-w') + '%'; tk.style.transform = 'scaleX(' + ((cur + (n ? clamp((pt - q.m) / (n.m - q.m), 0, 1) : 0)) / (N - 1)).toFixed(3) + ')'; [].forEach.call(P.querySelectorAll('.br i'), function (b) { b.style.transform = 'scaleX(' + b.getAttribute('data-v') + ')'; }); }
      x = Math.round(pt * U.eo(clamp((me.t - .3) / Math.max(.9, me.T1), 0, 1))); if (x !== me.pn) { me.pn = x; me.pb.innerHTML = BO + num(x); }
      bd.m.uniforms.uA.value = clamp(me.t / .5, 0, 1); var as = e.W / e.H, ia = 2048 / 878, z = 1.06 + .03 * Math.sin(me.t * .12); bd.m.uniforms.uS.value.set(Math.min(1, as / ia) / z, Math.min(1, ia / as) / z, pr ? -.17 : -.06 + .01 * Math.sin(me.t * .16), pr ? .10 : .02); bd.m.uniforms.uP.value.set(pr ? .5 : .21, pr ? .74 : .52, as);
      S.uTm.value += dt; k = SD ? SD.up1 || 0 : 0; me.hy = me.hy === undefined ? k : me.hy + (k - me.hy) * Math.min(1, dt * 4); h.x = me.X; h.y = me.Y + me.hy + (k ? Math.sin(me.t * 1.5) * .03 : 0); h.z = 0; h.yaw += ((SD ? .12 + .24 * Math.sin(me.t * .55) : .34 + .30 * Math.sin(me.t * .55)) - h.yaw) * Math.min(1, dt * 4); if (SD) SD.pre(dt); h.up(Math.max(dt, .0001), 0, 0); if (SD) SD.up(); h.root.visible = true;
      if (pet && pet.G.visible && pet.m) { pet.t += dt; pet.a += dt * 5; pet.f += dt * (pet.K.up ? 7 : 5); pet.sc = Math.min(1, (pet.sc || 0) + dt * 3); pet.G.scale.setScalar(U.back(pet.sc) * .60); if (pet.k === 'phx') { W.flap(pet.m.bn, pet.f, .8, pet.t); pet.I.rotation.z = -.40; } else { W.gallop(pet.m.bn, pet.a, pet.f, 0, pet.t, 0); if (W.petFold) W.petFold(pet.m.bn, 1, pet.a, pet.t); } }
      W.sprUp(e, dt); e.dt = dt; D0 = pr ? 8.8 : 4.5; e.look(pr ? [me.X, me.Y - .95, D0] : [me.X + D0 * .30, me.Y + 1.18, D0], pr ? [me.X, me.Y - 1.28, 0] : [me.X + D0 * .30, me.Y + .95, 0], 42, 1);
    };
    me.out = function () {
      if (D._rk !== me) return; D._rk = null; u.classList.remove('rko'); if (P.parentNode) P.parentNode.removeChild(P); if (pet) e.S.remove(pet.G); e.S.remove(bd.o); bd.m.dispose(); bd.t.dispose(); if (SD) SD.out(); if (h.dress) h.dress(rk0); h.arm(wk0); h.fly(fk0); h.w = w0; h.st = st0; h.x = pos[0]; h.y = pos[1]; h.z = pos[2]; h.yaw = pos[3]; h.pit = pos[4]; h.roll = pos[5]; h.look = pos[6]; h.fl = pos[7]; h.big = pos[8]; h.sq = pos[9]; h.ckOn = pos[10]; h.swF = pos[11]; h.wgF = pos[12]; h.lx = pos[13]; h.air = pos[14]; if (g1 && D.arm && D.el) { h.K = Object.assign({}, W.WHO[h.who], { fx: W.WP[D.el.k].fx, glow: W.WP[D.el.k].c }); } back(e, s0); h.root.visible = pos[15]; if (h.tr) h.tr.cut();
      D.last = 0; if (g1) D.hold = 0; else D.pause = 0; if (o.done) o.done();
    };
    me.sel = sel; me.up(.0001); var last = 0; me.raf = function (t) { if (D._rk !== me || D.dead) return; requestAnimationFrame(me.raf); var dt = last ? Math.min(.05, (t - last) / 1000) : .016; last = t; me.up(dt); e.render(); }; if (!W.manual) requestAnimationFrame(me.raf); return me;
  }

  var RK = W.RK = { save: SAVE, CAP: 2000, who: '', life: life, avg: avg, num: num, got: got, keep: keep, snap: snap, back: back, male: male, hero: hero, L: L, N: N, of: of, tot: tot, badge: badge, url: url, hud: hud, draw: draw, zero: zero, up: up, promo: promo, drop: dropU, nameH: nameH, nameZ: nameZ, can: can, css: css, stats: stats, IC: IC, en: nameE, LV: LV, open: open, sky: drop };
  L.forEach(function (q, i) { var im = new Image(); im.src = url(i); });
})();
