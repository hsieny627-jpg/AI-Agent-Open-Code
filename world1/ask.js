/* world1/ask.js — World One 用老師選的題目（老師訊息 42、68；計畫 world1/2026-12-27_全部題目_計畫.md）
   題目的轉換 ＝ topic.js（W.TP）。這裡是「遊戲裡怎麼出現、怎麼答」：
     S 排句子（跟原本一樣，上面多一行：聽一聽／看圖／變成問句）、D 解碼（英文寫好了，照順序點中文）、
     C 選一個（三題一組：上面是題目，點對的答案；答對 ➜ 上面寫正確答案＋中文、唸一次 ➜ 下一題）。
   引擎只開小小的入口（play ui wonder wname end tire），沒有選題目的時候跟以前一模一樣。
   字牌的 on：1 ＝ 照順序點的字（走路碰到也算）、4 ＝ 選項（只有手指點才算）、3 ＝ 睡著（這一題用不到）、2 ＝ 正在飛過去。 */
(function () {
  'use strict';
  var W = window.W1, U = E3.U, el = W.el, esc = W.esc, SV = W.SV, P = W.Game.prototype, clamp = U.clamp, CH = W.CH = { C: {} }, TP = W.TP, u = TP.u;
  var LS = function (k, v) { try { if (v === undefined) return localStorage['w1_' + k]; localStorage['w1_' + k] = v; } catch (e) { return ''; } };
  var shuf = function (L) { var i, n, t; L = L.slice(); for (i = L.length - 1; i > 0; i--) { n = Math.floor(Math.random() * (i + 1)); t = L[i]; L[i] = L[n]; L[n] = t; } return L; }, key = function (r) { return r.k + '#' + r.i; };

  /* ===== 樣子 ===== 題目板 .tqb、句子板 .tqc、題目和選項裡面的字一律在 .tqh 底下（⚔️ 的 class 名字很短，不可以漏到外面）*/
  var CSS = '.w1ui .sq.tqb{align-items:center;gap:calc(1.6*var(--u));padding:calc(1*var(--u)) calc(2*var(--u)) calc(1.1*var(--u));width:max-content}.w1ui .tqb .hr{flex:none}.w1ui .sq.tqb.no .tqm{animation:w1no .4s}.w1ui .tqd{display:flex;flex-direction:column;gap:calc(.9*var(--u));flex:none}.w1ui .tqd i{display:block;width:calc(2.1*var(--u));height:calc(2.1*var(--u));border-radius:50%;border:calc(.3*var(--u)) solid rgba(160,205,255,.75);background:rgba(120,170,255,.14)}.w1ui .tqd i.on{border-color:#5fe6ff;background:rgba(70,200,255,.55);box-shadow:0 0 calc(1.4*var(--u)) rgba(80,215,255,.9)}.w1ui .tqd i.ok{border-color:#fff;background:#ffd23c}' +
    '.w1ui .tqm{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:calc(.5*var(--u));flex:0 1 auto;min-width:calc(34*var(--u));min-height:calc(11*var(--u))}.w1ui .tqa{font-size:calc(3.1*var(--u));line-height:1.3;color:#bfe4ff;text-align:center}.w1ui .hr.tqs{width:calc(8.6*var(--u));height:calc(8.6*var(--u));margin:calc(.9*var(--u)) 0 calc(.7*var(--u))}.w1ui .hr.pl{animation:w1sp .55s infinite alternate}@keyframes w1sp{to{box-shadow:0 0 0 calc(1.1*var(--u)) rgba(255,170,60,.45)}}' +
    /* 句子板：上面一行說明＋格子 */
    '.w1ui .sq.tqc{flex-direction:column;align-items:center;gap:calc(.6*var(--u));width:max-content}.w1ui .tqc.nz .sl .z{display:none}.w1ui .tqr{display:flex;align-items:flex-start;justify-content:center;gap:calc(.7*var(--u))}.w1ui .tqr>div,.w1ui .tqr>button{flex:none}.w1ui .tqc .tqa b{color:#fff;font-size:calc(3.9*var(--u))}.w1ui .tqc .tqa em{font-style:normal;display:inline-block;white-space:nowrap;line-height:1.35;color:#1b1036;background:#ffd23c;border-radius:calc(1*var(--u));padding:0 calc(1*var(--u));margin-left:calc(.8*var(--u))}.w1ui .tqp{align-self:center;margin-right:calc(1*var(--u))}' +
    /* 解碼：英文寫好了，下面的中文是空的 */
    '.w1ui .sl.rv .e{border:0;background:none;color:#fff;font-size:calc(4.8*var(--u));padding:0 calc(.5*var(--u)) calc(.4*var(--u));min-width:0;box-shadow:none}.w1ui .sl.rv .e .gy{color:#aeb6cc}.w1ui .sl.rv.bf{align-items:flex-end}.w1ui .sl.rv.bf .e{padding-right:0}.w1ui .sl.rv.ap{align-items:flex-start;margin-left:calc(-.7*var(--u))}.w1ui .sl.rv.ap .e{padding-left:0}.w1ui .sl.rv.bf .z,.w1ui .sl.rv.ap .z{align-self:stretch}.w1ui .sl.rv.ap .z{margin-left:calc(.5*var(--u))}.w1ui .sl.rv .z{min-width:calc(7*var(--u));min-height:calc(4.6*var(--u));text-align:center;border:3px dashed rgba(160,205,255,.75);border-radius:calc(1.2*var(--u));background:rgba(120,170,255,.14)}.w1ui .sl.rv.nx .z{border-style:solid;border-color:#5fe6ff;background:rgba(70,200,255,.3);box-shadow:0 0 calc(2*var(--u)) rgba(80,215,255,.75)}.w1ui .sl.rv.ok .z{background:#ffe13a;color:#1b1036;border:3px solid #fff}.w1ui .sl.rv.lt .e{color:#ffe13a;transform:scale(1.12);background:none}' +
    /* 答對以後的板子：一個英文字一欄，中文在正下方 */
    '.w1ui .tqb.an{background:linear-gradient(180deg,rgba(30,66,58,.96),rgba(8,30,34,.96));border-color:#7dffb0}.w1ui .tqk{display:flex;flex-wrap:wrap;justify-content:center;gap:calc(.2*var(--u)) calc(1.7*var(--u))}.w1ui .tqk .kk{display:flex;flex-direction:column;align-items:center}.w1ui .tqk b{display:block;font-size:calc(5.2*var(--u));line-height:1.2;color:#fff;white-space:nowrap;transition:transform .14s}.w1ui .tqk .kk.on b{color:#ffe13a;transform:scale(1.1)}.w1ui .tqk.all{background:#ffe13a;border-radius:calc(1.2*var(--u));padding:calc(.2*var(--u)) calc(1.5*var(--u)) calc(.4*var(--u))}.w1ui .tqk.all b{color:#1b1036}.w1ui .tqk.all small{color:#3d3566}.w1ui .tqk.all .gy{color:#87816a}.w1ui .tqk.all .ap{color:#d3122e}.w1ui .tqk.all .kk.on b{color:#1c55d0}.w1ui .sg{display:flex;flex-wrap:wrap;justify-content:center;gap:calc(.2*var(--u)) calc(1.7*var(--u))}.w1ui .tqk .tqy{background:#ffe13a;color:#1b1036;border-radius:calc(.8*var(--u));padding:0 calc(.5*var(--u));margin:0 calc(.1*var(--u))}.w1ui .tqk .tqy .ap{color:#d3122e}.w1ui .tqk .tqy .gy{color:#87816a}.w1ui .tqk .kk.vw b{color:#ff8a9c}.w1ui .tqk .kk.zy small{background:#ffe13a;color:#1b1036;border-radius:calc(1*var(--u));padding:0 calc(1.3*var(--u)) calc(.2*var(--u));font-size:calc(4.6*var(--u));font-weight:700}.w1ui .tqg{display:flex;align-items:center;gap:calc(2.4*var(--u))}.w1ui .tqv{display:flex;flex-direction:column;align-items:center;gap:calc(.5*var(--u))}.w1ui .tqi{flex:none;background:#fff;border-radius:calc(1.3*var(--u));padding:calc(.5*var(--u)) calc(.9*var(--u));font-size:calc(7*var(--u));line-height:1.2;white-space:nowrap}.w1ui .tqi svg{display:block;width:calc(16*var(--u));height:auto;border-radius:calc(.8*var(--u))}.w1ui .tqi .oi svg{width:calc(8*var(--u))}.w1ui .tqb.nw .tqa,.w1ui .tqb.nw .vtx,.w1ui .tqb.nw .vqq,.w1ui .tqb.nw .qen,.w1ui .tqb.nw .vseQ,.w1ui .tqb.nw .tqz,.w1ui .tqb.nw small{white-space:nowrap}.w1ui .tqb.nw .tqk,.w1ui .tqb.nw .sg{flex-wrap:nowrap}.w1ui .tqk .kk.lg.on b{transform:none}.w1ui .tqk .to{align-self:center;font-size:calc(4*var(--u));color:#bfe4ff}.w1ui .tqz.key{background:#ffe13a;color:#1b1036;border-radius:calc(1*var(--u));padding:0 calc(1.2*var(--u));font-size:calc(4.2*var(--u))}.w1ui .tqt{background:#ffe13a;border-radius:calc(1.2*var(--u));padding:calc(.5*var(--u)) calc(1*var(--u))}.w1ui .tqt .tqh{color:#1b1036;flex-wrap:nowrap;font-family:Andika,"Noto Sans TC",sans-serif;font-weight:700;font-size:calc(4.6*var(--u));line-height:1.2}.w1ui .tqt .gy{color:#87816a}.w1ui .tqt .ap{color:#d3122e}.w1ui .tqt .tqh .vzy b{font-size:calc(4.4*var(--u))}.w1ui .tqt .tqh .vzy sup{font-size:calc(2.4*var(--u))}.w1ui .tqt .tqh .vzy small{font-size:calc(2.3*var(--u))}.w1ui .tqt .tqh .gok,.w1ui .tqt .tqh .gok b,.w1ui .tqt .tqh .gos{font-size:calc(3.6*var(--u))}.w1ui .tqt .tqh .vazz small,.w1ui .tqt .tqh .vzy small{color:#33305c}.w1ui .tqk .kk.key b{background:#ffe13a;color:#1b1036;border-radius:calc(1*var(--u));padding:0 calc(1*var(--u))}.w1ui .tqk small{display:block;font-size:calc(3.2*var(--u));line-height:1.3;color:#d9f7e6;white-space:nowrap;min-height:1.3em}.w1ui .tqk .gy{color:#aeb6cc}.w1ui .tqk .key .gy{color:#87816a}.w1ui .tqk .ap{color:#ff8a9c}.w1ui .tqk .key .ap{color:#d3122e}.w1ui .tqz{font-size:calc(3.3*var(--u));line-height:1.35;color:#ffe9a8;text-align:center}' +
    /* 選項的牌子 */
    '.w1ui .wd.tqo{height:auto;min-height:68px;padding:5px 20px 8px;line-height:1.14;text-align:center}.w1ui .wd.tqo b{display:inline;white-space:inherit}.w1ui .wd.tqo.zs{visibility:hidden;pointer-events:none}.w1ui .wd.tqo.m1{font-size:34px}.w1ui .wd.tqo.m2{font-size:30px;white-space:normal;max-width:44vw}.w1ui .wd.tqo.let{font-size:50px;min-width:96px}.w1ui .wd.tqo.pic{background:linear-gradient(180deg,#fff,#dfeaff);color:#1b1036;padding:7px;border-radius:18px;font-size:30px}.w1ui .wd.tqo.yes{background:#ffe13a;color:#1b1036;border-color:#fff;box-shadow:0 0 0 4px #17a34a,0 0 34px 8px rgba(255,225,90,.9)}.w1ui .wd.tqo.nope{background:linear-gradient(180deg,#7a1c2c,#3c0a16);border-color:#ff9a6a}' +
    /* 題目、選項裡面的東西（⚔️ 的 HTML）*/
    '.w1ui .tqh{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:calc(.4*var(--u)) calc(2*var(--u));color:#fff;text-align:center;font-size:calc(4.8*var(--u));line-height:1.3}.w1ui .tqh .vseQ{font-family:Andika,sans-serif;font-weight:700;font-size:calc(5.4*var(--u));line-height:1.3}.w1ui .tqh .vseQ b{font-weight:700}.w1ui .tqh svg{display:block}.w1ui .tqh u{text-decoration:none}.w1ui .tqh i{font-style:normal}.w1ui .tqh .vbl,.w1ui .tqh .blk{display:inline-block;width:auto;min-width:1.25em;height:1em;vertical-align:-.12em;border-bottom:calc(.55*var(--u)) solid #5fe6ff;background:rgba(70,200,255,.22);border-radius:.18em .18em 0 0;color:transparent;margin:0 .08em}' +
    '.w1ui .tqh .vword{font-family:Andika,sans-serif;font-weight:700;font-size:calc(7.2*var(--u));line-height:1.2;white-space:nowrap}.w1ui .tqh .vword i{color:#ffe13a}.w1ui .tqh .gow{letter-spacing:.06em}.w1ui .tqh .vh4f{display:inline-block;line-height:1.1;border:calc(.45*var(--u)) solid #ffb000;background:#fff3c4;color:#1b1036;border-radius:.2em;padding:0 .12em}.w1ui .tqh .vqq,.w1ui .tqh .vtx{font-family:Andika,"Noto Sans TC","PingFang TC",sans-serif;font-weight:700;font-size:calc(5*var(--u));line-height:1.28}.w1ui .tqh .vtx{flex:0 1 auto}.w1ui .tqh .qen{font-family:Andika,sans-serif;font-weight:700;font-size:calc(5.6*var(--u));line-height:1.25}.w1ui .tqh .qz{font-size:calc(5*var(--u));line-height:1.3}.w1ui .tqh .vseZ{flex:0 0 100%;order:3;font-size:calc(3.6*var(--u));line-height:1.35;color:#ffe9a8}.w1ui .tqh small{font-size:calc(3.4*var(--u));line-height:1.35;color:#ffe9a8}.w1ui .tqh br{display:none}.w1ui .tqb .tqh>small{flex:0 0 100%}' +
    '.w1ui .tqh .qic{display:inline-flex;align-items:center;justify-content:center;font-size:calc(7.6*var(--u));line-height:1.15}.w1ui .tqh .qic svg{width:calc(10*var(--u));height:calc(10*var(--u))}.w1ui .tqh .qic.s{font-size:1.25em;vertical-align:-.12em;margin-right:.3em}.w1ui .tqh .qic.s svg{width:1.5em;height:1.5em}.w1ui .tqh .vpic,.w1ui .tqh .vpo{display:inline-block;background:#fff;border-radius:calc(1.2*var(--u));padding:calc(.4*var(--u));line-height:1.2}.w1ui .tqh .vpic svg,.w1ui .tqh .vpo svg{width:calc(17*var(--u));height:auto}.w1ui .tqh .vem{font-size:calc(8*var(--u));line-height:1.15;padding:0 calc(.8*var(--u))}' +
    '.w1ui .tqh .vdl{display:flex;flex-direction:column;align-items:flex-start;gap:calc(.4*var(--u));font-family:Andika,sans-serif;font-weight:700;font-size:calc(4.5*var(--u));line-height:1.25;text-align:left}.w1ui .tqh .vdl>div{display:flex;align-items:flex-start;gap:calc(1*var(--u))}.w1ui .tqh .vdl>div>b{flex:none;width:1.45em;text-align:center;border-radius:.4em;background:#2f7de0;color:#fff}.w1ui .tqh .vdl>.B>b{background:#d6397e}.w1ui .tqh .vdl .vbl{min-width:6em}' +
    '.w1ui .tqh .goz{display:flex;align-items:center;justify-content:center;font-size:calc(6*var(--u));line-height:1.2}.w1ui .tqh .goz b{white-space:nowrap;border-radius:.26em;padding:.02em .36em;background:#2a3f86;color:#fff;font-family:Andika,"Noto Sans TC",sans-serif}.w1ui .tqh .goz i{margin:0 .22em}.w1ui .tqh b.gh{background:#1c55d0;color:#fff}.w1ui .tqh b.gc{background:#d01c36;color:#fff}.w1ui .tqh b.gf{background:#0f8a3f;color:#fff}.w1ui .tqh .goz .goq{background:#ffd24a;color:#1c1400}.w1ui .tqh .vps{flex:0 1 auto;max-width:calc(86*var(--u));padding:calc(.7*var(--u)) calc(1.6*var(--u));border-radius:calc(1.4*var(--u));background:#fff8e1;color:#2b1d00;font-family:Andika,sans-serif;font-weight:700;font-size:calc(3.7*var(--u));line-height:1.36;text-align:left}' +
    /* 選項：注音、音標、結構、圖＋中文 */
    '.w1ui .wd .tqh{gap:8px;color:inherit;flex-wrap:nowrap;font-size:inherit;line-height:inherit}.w1ui .wd.m2 .tqh{flex-wrap:wrap}.w1ui .tqh .vaz{display:inline-flex;align-items:center;gap:12px}.w1ui .tqh .vazz,.w1ui .tqh .vzy{display:inline-flex;gap:5px}.w1ui .tqh .vazz>span,.w1ui .tqh .vzy>span{display:inline-flex;flex-direction:column;align-items:center;line-height:1}.w1ui .tqh .vazz b,.w1ui .tqh .vzy b{position:relative;display:inline-block;font-family:"Noto Sans TC","PingFang TC",sans-serif;font-weight:900;font-size:36px;line-height:1.2;border-radius:9px;padding:1px 9px 3px;background:#90c2e7;color:#12213a}.w1ui .tqh .vzy .zv b{background:#f4a69e}.w1ui .tqh .vazz sup,.w1ui .tqh .vzy sup{position:absolute;top:0;right:3px;font-size:20px;line-height:1}.w1ui .tqh .vazz b.hs,.w1ui .tqh .vzy b.hs{padding-right:26px}.w1ui .tqh .vazz small,.w1ui .tqh .vzy small{font-family:"Noto Sans","Segoe UI",system-ui,sans-serif;font-size:19px;line-height:1.1;margin-top:3px;color:#d9ecff}.w1ui .tqh .vazL{font-family:Andika,sans-serif;font-weight:700;white-space:nowrap}.w1ui .tqh .vgp{opacity:.5;margin:0 3px}.w1ui .wd.tile{padding:8px 18px 9px}.w1ui .wd.tile .vazL{font-size:46px}' +
    '.w1ui .wd.pic .tqh .vpo,.w1ui .wd.pic .tqh .vpic{padding:0;background:none}.w1ui .wd.pic .vpo svg{width:178px;border-radius:12px}.w1ui .tqh .opic{display:inline-flex;flex-direction:column;align-items:center;min-width:118px;line-height:1.15}.w1ui .tqh .oi{font-size:52px;line-height:1.12}.w1ui .tqh .oi svg{width:66px;height:66px}.w1ui .tqh .oz{font-size:29px;color:#1b1036;white-space:nowrap}.w1ui .tqh .gok{display:inline-flex;align-items:center;font-size:32px}.w1ui .tqh .gok b{display:inline-flex;align-items:center;justify-content:center;width:1.55em;height:1.45em;margin:0 2px;border:2px solid #fff;border-radius:9px;font-size:29px}.w1ui .tqh .gos{font-size:29px;white-space:nowrap}' +
    /* 錯題頁 */
    '.w1e .cq{display:flex;flex-direction:column;align-items:center;gap:calc(.3*var(--u));border-radius:calc(1.4*var(--u));padding:calc(.6*var(--u)) calc(1.2*var(--u));background:#16265e;max-width:100%}.w1e .cq .tqa{font-size:calc(2.7*var(--u))}.w1e .cq .tqh .vword{font-size:calc(4.6*var(--u))}.w1e .cq .tqh .vqq,.w1e .cq .tqh .vtx,.w1e .cq .tqh .qen,.w1e .cq .tqh .qz,.w1e .cq .tqh .goz{font-size:calc(3.7*var(--u))}.w1e .cq .tqh .vdl,.w1e .cq .tqh .vps{font-size:calc(3.2*var(--u))}.w1e .cq .tqh .vseZ,.w1e .cq .tqh small{font-size:calc(2.8*var(--u))}.w1e .cq .tqh .qic,.w1e .cq .tqh .vem{font-size:calc(5*var(--u))}.w1e .cq .tqh .qic svg{width:calc(6.4*var(--u));height:calc(6.4*var(--u))}.w1e .cq .tqh .vpic svg,.w1e .cq .tqh .vpo svg{width:calc(11*var(--u))}' +
    '.w1e .cx{display:flex;align-items:center;gap:calc(.8*var(--u));color:#a3142c;opacity:.92}.w1e .cx s{text-decoration:none;font-size:calc(3.4*var(--u))}.w1e .cx .tqh,.w1e .ca .tqh{color:#17103c;font-size:calc(3.4*var(--u));flex-wrap:nowrap}.w1e .cx .tqh{color:#a3142c;border:calc(.25*var(--u)) solid #d98a97;border-radius:calc(1*var(--u));padding:calc(.2*var(--u)) calc(.9*var(--u));background:#fbe9ec}.w1e .tqh .vazL{font-size:calc(4*var(--u))}.w1e .ca{background:#ffe13a;border-radius:calc(1.2*var(--u));padding:calc(.3*var(--u)) calc(1.4*var(--u));box-shadow:0 0 0 calc(.25*var(--u)) #f0a11c}.w1e .ca .tqh{font-size:calc(5*var(--u))}.w1e .ca .vazL{font-size:calc(5.4*var(--u))}.w1e .cx .tqh .vazz small,.w1e .ca .tqh .vazz small,.w1e .cx .tqh .vzy small,.w1e .ca .tqh .vzy small{color:#33305c}.w1e .cx .tqh .vpo svg{width:calc(9.5*var(--u))}.w1e .ca .tqh .vpo svg{width:calc(14*var(--u))}.w1e .cx .tqh .oi{font-size:calc(3.8*var(--u))}.w1e .cx .tqh .oz{font-size:calc(2.7*var(--u));color:#a3142c}.w1e .cx .tqh .opic{min-width:0}' +
    '.w1e .cl{display:flex;flex-wrap:wrap;align-items:flex-end;gap:0 calc(1.7*var(--u))}.w1e .cl.key,.w1e .cl .k.key{background:#ffe13a;border-radius:calc(1.2*var(--u));padding:0 calc(1.2*var(--u));box-shadow:0 0 0 calc(.25*var(--u)) #f0a11c}' +
    '@media (max-aspect-ratio:10/11){.w1ui .wd.pic .vpo svg{width:156px}.w1ui .tqm{min-width:calc(46*var(--u))}}';
  function css() { if (document.getElementById('w1tq')) return; var s = document.createElement('style'); s.id = 'w1tq'; s.textContent = CSS; document.head.appendChild(s); }

  /* ===== 題目 ➜ 遊戲用的樣子 ===== */
  /* 灰色字母：題目、選項裡不發音的字母 ＝ 灰（老師訊息 68）。選項裡有查不到的字（拼錯的 shi、tiem）➜ 這一題都不標，不然看灰色就知道答案 */
  function know(t) { var T = window.W1GYT, L = String(t || '').replace(/['‘]/g, '’').match(/[A-Za-zé]+(?:’[a-z]+)?/g) || []; return !!T && L.every(function (w) { return w.length < 2 || T.k.indexOf(' ' + w.toLowerCase() + ' ') >= 0; }); }
  function gyOK(r) { if (r.gok === undefined) r.gok = r.ot.every(know) && !/不發音/.test(r.ask); return r.gok; }
  function txt(t) { return '<span class="tx">' + t + '</span>'; }
  /* 題目裡的英文句子也標灰色（自然發音的大字 vword 不標：題目就在問字母）*/
  function shade(d) { [].slice.call(d.querySelectorAll('.vtx,.vqq,.qen,.vps,.vdl span,.vseQ b')).forEach(function (e) { [].slice.call(e.childNodes).forEach(function (n) { if (n.nodeType !== 3 || !/[A-Za-z]{2}/.test(n.nodeValue)) return; var s = document.createElement('span'); s.innerHTML = n.nodeValue.replace(/['‘]/g, '’').split(/(\s+)/).map(function (w) { return /^[A-Za-z]/.test(w) && know(w) ? W.wd(w) : esc(w); }).join(''); e.replaceChild(s, n); }); }); }
  function wide(t) { var n = 0, i; for (i = 0; i < t.length; i++) n += t.charCodeAt(i) > 0x2e80 ? 1.9 : 1; return n; }
  function card(r, k) {
    var h = r.o[k], t = r.ot[k], c = '', n, g = gyOK(r), pl = function () { return txt(g ? W.wd(t) : esc(t)); };
    if (/class="(vpo|opic)"/.test(h)) c = 'pic'; else if (/class="(vaz|vzy|gok)"/.test(h)) { c = 'tile'; if (!/vazz|vzy|gok/.test(h)) { c = 'let'; h = pl(); } } else if (/class="vazL/.test(h)) { c = 'let'; h = pl(); } else { n = wide(t); c = n > 23 ? 'm2' : n > 14 ? 'm1' : ''; h = pl(); }
    return ['wd en tqo' + (c ? ' ' + c : ''), '<div class="tqh">' + h + '</div>'];
  }
  /* 橋上的字：短的答案＋中文；沒有短的 ➜ GOOD! GREAT! SUPER! */
  var OKW = [['GOOD!', '很好！'], ['GREAT!', '很棒！'], ['SUPER!', '超級棒！']], GK = 0;
  function sign(r, j) { var z = ''; if (!r.lb) return OKW[j % 3]; (r.al || []).forEach(function (x) { if (x.t.length === 1 && u.low(x.t[0][0]) === u.low(r.lb)) z = u.zh1(x.t[0][1]); }); return [r.lb, z]; }
  function group(L) { var e = L[L.length - 1]; return { ch: 1, tp: 1, en: '#' + (++GK), z: e.z, it: L, j: 0, t: L.map(sign), d: [], a: e.a ? e.a[0] : '', s: e.a ? e.a[1] : .8, tm: 1.8 }; }
  function sen(r) { return { tp: 1, it: [r], en: r.en, z: r.z, t: r.t, d: r.d || [], a: r.a ? r.a[0] : '', s: r.a ? r.a[1] : 1.4, how: r.how || '', rv: r.rv || 0, from: r.from, pic: r.pic, tm: r.t.length > 6 ? 1.35 : 1 }; }

  /* ===== 出哪一題 ===== 照學習順序（⚔️ 的 seq：每一種出幾題，由易到難）；上一次錯的先出、做過的放後面 */
  function order(T, st) {
    var by = {}, L = [], seen = {}, F, n, more = 1, k = 0; T.L.forEach(function (r) { (by[r.f] = by[r.f] || []).push(r); }); for (F in by) by[F] = shuf(by[F]);
    if (T.seq && T.seq.length) { F = T.seq.filter(function (f, i) { return by[f] && T.seq.indexOf(f) === i; }); Object.keys(by).forEach(function (f) { if (F.indexOf(f) < 0) F.push(f); }); n = Math.max(1, Math.round(25 / F.length)); while (more) { more = 0; F.forEach(function (f) { var a = by[f].slice(k * n, (k + 1) * n); if (a.length) { more = 1; L = L.concat(a); } }); k++; } } else L = shuf(T.L);
    var w = (st.w || []).slice(0, 6), d = st.d || []; return L.filter(function (r) { return w.indexOf(r.i) >= 0; }).concat(L.filter(function (r) { return w.indexOf(r.i) < 0 && d.indexOf(r.i) < 0; }), L.filter(function (r) { return w.indexOf(r.i) < 0 && d.indexOf(r.i) >= 0; }));
  }
  function store(T) { try { return JSON.parse(LS('tp_' + T.g + '_' + T.k) || '{}') || {}; } catch (e) { return {}; } }
  CH.begin = function (g) { var T = g.o.tp; g.tpS = store(T); g.tpS.d = g.tpS.d || []; g.tpS.w = g.tpS.w || []; if (g.tpS.d.length >= T.L.length * .8) g.tpS.d = []; g.tpQ = order(T, g.tpS); g.tpR = []; g.tpA = []; T.L.forEach(function (r) { r.m0 = 0; r.w0 = []; r.nn = 0; }); };
  function pull(g, f) { var Q = g.tpQ, i; if (!Q.length) Q = g.tpQ = order(g.o.tp, { d: [], w: [] }); for (i = 0; i < Q.length; i++) if (!f || f(Q[i], i)) return Q.splice(i, 1)[0]; return null; }
  CH.pick = function (g, s) {
    var R = g.tpR, dun = !!(s && s.dun && !s.chg), hot = dun || !!(s && s.last), i = -1, k, r, x, L, n; if (!g.tpQ) CH.begin(g);
    for (k = 0; k < R.length && i < 0; k++) if (hot || g.nq - R[k].n >= 2) i = k;
    if (i >= 0 && (hot || !g.wasR)) { r = R.splice(i, 1)[0].it; g.wasR = 1; } else { g.wasR = 0; r = pull(g, dun ? function (q) { return q.m === 'C' || q.t.length <= 6; } : null) || pull(g); }
    if (r.m !== 'C') return sen(r); L = [r]; n = dun ? 2 : 3;
    /* 湊成一組：先拿說明一樣、選項一樣多的（往後看 30 題），再拿下一個 */
    while (L.length < n) { x = pull(g, function (q, j) { return j < 30 && q.m === 'C' && q.ask === r.ask && q.o.length === r.o.length && L.indexOf(q) < 0; }) || pull(g, function (q) { return q.m === 'C' && L.indexOf(q) < 0; }); if (!x) break; L.push(x); }
    return group(L);
  };
  /* 掉進地宮 ➜ 錯的那一題＋下一題；其他的放回去等一下再出 */
  CH.rest = function (q) { var g = W._g, L = q.it.slice(q.j), a = L.slice(0, 2); if (g && g.tpQ) L.slice(2).reverse().forEach(function (r) { g.tpQ.unshift(r); }); return group(a.length ? a : q.it.slice(-1)); };

  /* ===== 記錄 ===== 一題一筆：[第幾題, 1 對／0 錯（看第一次）, 選了第幾個, 幾秒] ＝ 跟左右對戰的題庫同一個號碼 */
  function rec(g, r, sec) {
    var S = g.tpS, i, bad = r.m0 || 0; if (g.demoQ) return; if (!r.nn) { g.tpA.push([r.i, bad ? 0 : 1, bad ? r.w0[0] : 0, Math.round((sec || 0) * 10) / 10]); i = S.w.indexOf(r.i); if (i >= 0) S.w.splice(i, 1); if (bad) S.w.push(r.i); if (S.d.indexOf(r.i) < 0) S.d.push(r.i); LS('tp_' + g.o.tp.g + '_' + g.o.tp.k, JSON.stringify(S)); } r.nn = (r.nn || 0) + 1;
    if (r.m === 'C') g.stat.sen.push({ en: key(r), z: r.z, t: line(r), miss: bad, wr: (r.w0 || []).slice(), q: { c1: 1, it: r, a: r.a ? r.a[0] : '', s: r.a ? r.a[1] : .8 } });
    if (bad) g.tpR.push({ it: r, n: g.nq }); r.m0 = 0; r.w0 = [];
  }
  /* 時間到，還有點錯沒改好的 ➜ 記下來 */
  CH.left = function (g, q) { q.it.forEach(function (r) { if (r.m0) rec(g, r); }); };
  /* 排好一句（句子、解碼）*/
  CH.done = function (g, s, q) { if (q.ch || !g.tpS) return; var r = q.it[0]; r.m0 = s.miss; r.w0 = (s.wr || []).map(function (w) { return w[1]; }); rec(g, r, (g.rt || 0) - (s.rt0 || 0)); };
  function line(r) { var o = []; (r.al || []).forEach(function (x) { x.t.forEach(function (w) { o.push([w[0], w[1]]); }); }); return o; }

  /* ===== 選一個 ===== */
  CH.go = function (g, s, q) {
    var N = 0, L = [], i, pos; W._g = g; css(); q.it.forEach(function (r, j) { N = Math.max(N, r.o.length + j); }); for (i = 0; i < N; i++) L.push({ w: '', i: i }); pos = g.spread(s, L);
    L.forEach(function (w, i) { var o = g.addW('', i, pos[i][0], pos[i][1], 0); o.on = 3; o.el.className = 'wd en tqo zs'; }); s.hold = 0; g.slots(q, s); put(g, s); g.nova.face('happy'); g.bridge(s, q);
  };
  CH.can = function (g, q) { var s = g.cur; return q.on === 4 && !s.hold && g.p.st === 'play'; };
  function sleep(w) { if (w.on === 2) return; w.on = 3; w.hot = false; w.el.className = 'wd en tqo zs'; }
  /* 現在這一題的選項放到字牌上（用不到的睡著）*/
  function put(g, s) {
    var r = s.q.it[s.i], n = r.o.length, A, k = shuf(r.o.map(function (x, i) { return i; })); g.words.forEach(sleep); A = shuf(g.words.filter(function (w) { return w.on === 3; })).slice(0, n);
    A.forEach(function (w, j) { var c = card(r, k[j]), d = w.el; w.on = 4; w.o = k[j]; w.w = r.ot[k[j]]; w.i = k[j] ? -1 : s.i; w.t0 = g.t + .05 + j * .07; w.wd = w.hz = w.ox = w.oy = w.sh = 0; w.lx = undefined; d.className = c[0]; d.innerHTML = c[1]; d.style.opacity = 0; w.hh = Math.max(34, d.offsetHeight / 2); });
    s.hold = 0; s.hint = 0; s.t0 = g.t; s.rt0 = g.rt || 0; g.tT = (g.rt || 0) + .5; if (g.sky && g.sky.lay && s.gd) g.sky.lay(); if (r.ls) play(g, r, 2);
  }
  /* 聽力：唸兩次（答了就停；喇叭可以再聽）*/
  function play(g, r, n) {
    var id = g.qk = (g.qk || 0) + 1, i = 0, L = (r.q || []).filter(Boolean), tot = L.reduce(function (a, x) { return a + x[1]; }, 0), b = g.H.sq && g.H.sq.querySelector('.hr'); if (!L.length) return; g.tT = (g.rt || 0) + tot * n + .3; if (b) b.classList.add('pl');
    (function next() { if (g.qk !== id || g.hold) return stop(); if (i >= L.length * n) return stop(); var x = L[i % L.length]; i++; W.say(x[0], function () { setTimeout(next, i % L.length ? 260 : 620); }, x[1]); })();
    function stop() { if (g.qk === id && b) b.classList.remove('pl'); }
  }
  CH.hear = function (g, q) { var s = g.cur, r; g.nova.face('happy'); if (!q.ch) return W.say(q.a, null, q.s); r = q.it[Math.min(s ? s.i : 0, q.it.length - 1)]; if (s && s.hold && r.a) return W.say(r.a[0], null, r.a[1]); if (r.ls) play(g, r, 1); };
  /* 點對了一題 */
  CH.took = function (g, s, i) {
    var q = s.q, r = q.it[i], last = s.i >= q.t.length, t0 = g.t; g.qk = (g.qk || 0) + 1; q.j = s.i; s.hold = 1; rec(g, r, (g.rt || 0) - (s.rt0 || 0)); g.words.forEach(sleep); answer(g, s, r, i); if (last) return;
    say2(r, function () { g.after(Math.max(.25, 1.25 - (g.t - t0)), function () { if (g.cur !== s || s.done || s.i !== i + 1) return; board(g, s); put(g, s); }); }); say1(g, r);
  };
  /* 唸答案（一定會叫 cb）；「聽兩個字，開頭一樣嗎」➜ 兩個字都唸 */
  function say2(r, cb) { var L = r.two && r.al.length > 1 ? [r.al[0].a, r.al[1].a].filter(Boolean) : [r.a], i = 0; (function nx() { var x = L[i++]; W.sayT(x ? x[0] : '', i < L.length ? nx : cb, x ? x[1] : .6); })(); }
  /* 點錯：正確的那一張亮起來 */
  CH.bad = function (g, s, q) { var r = s.q.it[s.i]; if (!r) return; g.qk = (g.qk || 0) + 1; r.m0 = (r.m0 || 0) + 1; (r.w0 = r.w0 || []).push(q.o); s.hold = 1; q.el.classList.add('nope'); g.words.forEach(function (w) { if (w.on === 4 && w.o === 0) w.el.classList.add('yes'); }); g.after(1.6, function () { if (g.cur === s && !s.done && !g.vk) { s.hold = 0; g.words.forEach(function (w) { w.el.classList.remove('yes', 'nope'); }); } }); };
  /* 整組做完：唸最後一題的答案（P.full 會唸），唸到哪個字那個字亮 */
  CH.lit = function (g, q) { var s = g.cur, r = q.it[q.it.length - 1]; if (s && g.H.sq && !g.H.sq.classList.contains('an')) answer(g, s, r, q.it.length - 1); g.after(.36, function () { say1(g, r); }); g.plates.forEach(function (a, i) { if (a.s === s) g.after(.2 + a.n * .3, function () { a.pu = 1; a.sw = 1; }); }); };
  function say1(g, r) { var d = g.H.sq, K, n, sum, t = .08, sec = r.a ? r.a[1] : .8; if (!d) return; K = [].slice.call(d.querySelectorAll('.tqk .kk.sy')); if (!K.length) K = [].slice.call(d.querySelectorAll('.tqk .kk')); n = K.map(function (k) { return 1 + k.firstChild.textContent.length * .32; }); sum = n.reduce(function (a, b) { return a + b; }, 0) || 1; K.forEach(function (k, i) { g.after(t, function () { K.forEach(function (x) { x.classList.toggle('on', x === k); }); }); t += sec * n[i] / sum; }); g.after(t + .15, function () { K.forEach(function (x) { x.classList.remove('on'); }); }); }

  /* ===== 題目板 ===== */
  /* 板子的大小和位置：上面 ＝ 左邊勳章和右邊暫停的中間；高到會碰到 ⚡、血、時間 ➜ 往右移，不可以蓋住。太寬、太高 ➜ 整塊縮小；句子縮到 8 成還放不下 ➜ 折成兩行 */
  function fit(g, d) {
    var w0 = g.ui.clientWidth, H0 = g.ui.clientHeight, H = g.H, m = H.rk, z = H.pz, mL = (m && m.offsetHeight ? m.offsetLeft + m.offsetWidth : 0) + 10, R0 = (z && z.offsetHeight ? z.offsetLeft : w0) - 10, L0 = mL, T0 = 1e9, hm = H0 * (w0 < H0 ? .3 : .36), row = d.querySelector('.tqr'), k = 1, n, w, h, W0, two = 0, low, nw = !row;
    ['en', 'hp', 'tm', 'co'].forEach(function (k) { var e = H[k]; if (e && e.offsetHeight) { L0 = Math.max(L0, e.offsetLeft + e.offsetWidth + 10); T0 = Math.min(T0, e.offsetTop); } });
    d.style.removeProperty('--u'); d.style.left = '50%'; d.style.width = ''; if (row) row.style.flexWrap = ''; W0 = R0 - mL; d.style.maxWidth = row || nw ? 'none' : W0 + 'px'; if (!row) d.classList.add('nw');
    for (n = 0; n < 34; n++) {
      low = d.offsetTop + d.offsetHeight > T0 - 2; W0 = R0 - (low ? L0 : mL); if (!row && !nw || two) d.style.maxWidth = W0 + 'px'; w = Math.max(d.offsetWidth, d.scrollWidth); h = d.offsetHeight; if (w <= W0 + 1 && h <= hm || k < .5) break;
      if (nw && w > W0 + 1 && k < .8) { nw = 0; k = 1; d.classList.remove('nw'); d.style.maxWidth = W0 + 'px'; }     /* 縮到 8 成，一行還放不下 ➜ 原來的大小，折成兩行 */
      else if (row && !two && w > W0 && k < .82) { two = 1; k = Math.min(1, k / .9); d.style.maxWidth = W0 + 'px'; row.style.flexWrap = 'wrap'; } else k *= w > W0 + 1 ? Math.max(.86, Math.min(.97, W0 / w)) : .95;
      d.style.setProperty('--u', 'calc(min(.98vw,1.3vh)*' + k.toFixed(3) + ')');
    }
    if (!row) { d.style.maxWidth = W0 + 'px'; tight(d); }
    w = d.offsetWidth; low = d.offsetTop + d.offsetHeight > T0 - 2; d.style.left = (Math.min(Math.max(w0 / 2 - w / 2, low ? L0 : mL), Math.max(low ? L0 : mL, R0 - w)) + w / 2).toFixed(1) + 'px'; d.fk = k; g.topY = d.getBoundingClientRect().bottom + 44; if (g.hudNow) g.hudNow();
  }
  /* 兩邊空空的 ➜ 收窄到剛好（字的位置不變、不可以多一行）*/
  function tight(d) {
    var L = 1e9, R = -1e9, h = d.offsetHeight, c = getComputedStyle(d), w = document.createTreeWalker(d, NodeFilter.SHOW_TEXT, null, false), rg = document.createRange(), n, add = function (e) { var r = e.getClientRects(), i; for (i = 0; i < r.length; i++) if (r[i].width > 1) { L = Math.min(L, r[i].left); R = Math.max(R, r[i].right); } }; while ((n = w.nextNode())) if (/\S/.test(n.nodeValue)) { rg.selectNodeContents(n); add(rg); }
    [].forEach.call(d.querySelectorAll('svg,.vbl,.blk,.vps,.hr,.tqd,.kk,.tqz.key,.tqt,.tqi,.goz b,.vpic,.vpo'), add); if (R < L) return; n = Math.ceil(R - L + (parseFloat(c.paddingLeft) || 0) + (parseFloat(c.paddingRight) || 0) + 2 * (parseFloat(c.borderLeftWidth) || 0)) + 6; if (d.querySelector('.tqk.all')) n += 2 * (parseFloat(getComputedStyle(d.querySelector('.tqk.all')).paddingLeft) || 0);
    if (n < d.offsetWidth - 6) { d.style.width = n + 'px'; if (d.offsetHeight > h + 2) d.style.width = ''; }
  }
  window.addEventListener('resize', function () { var g = W._g, d = g && g.H && g.H.sq; if (d && /\btq[bc]\b/.test(d.className)) setTimeout(function () { if (g.H.sq === d) { fit(g, d); g.words.forEach(function (w) { if (w.on === 4) { w.wd = w.hz = 0; w.hh = Math.max(34, w.el.offsetHeight / 2); } }); } }, 60); });
  function spk(g, d, q, big) { var b = el(d, 'hr' + (big ? ' tqs' : ''), SV.spk); b.addEventListener('pointerdown', function (e) { e.stopPropagation(); e.preventDefault(); W.unlock(); g.hear(q); }); return b; }
  function dots(d, q, i, ok) { var h = ''; if (q.it.length > 1) { q.it.forEach(function (r, j) { h += '<i class="' + (j < i || j === i && ok ? 'ok' : j === i ? 'on' : '') + '"></i>'; }); el(d, 'tqd', h); } }
  function board(g, s) {
    var q = s.q, d = g.H.sq, r = q.it[s.i], m, f; if (!d || !r) return; d.className = 'sq tqb'; d.innerHTML = ''; dots(d, q, s.i); m = el(d, 'tqm'); if (r.ask) el(m, 'tqa', esc(r.ask)); f = r.h; if (f) shade(el(m, 'tqh', f)); else if (r.ls) spk(g, m, q, 1); if (f && r.ls) spk(g, d, q); fit(g, d);
  }
  /* 答對：一個英文字一欄，中文（或注音）在正下方。正確答案 ＝ 金底（TP.mark 算好在哪裡：整句、一格、一格裡的幾個字母）；
     選圖的題 ➜ 圖放左邊；答案是中文 ➜ 中文金底；句子裡找不到（結構、幾個音節）➜ 上面另外一塊金底 */
  var SAY = { 'What’s your name?': [['What’s', '什麼 是'], ['your', '你的'], ['name?', '名字']], 'How old are you?': [['How old', '幾歲'], ['are', '是'], ['you?', '你']], 'No, he doesn’t.': [['No,', '不'], ['he', '他'], ['doesn’t.', '沒有']] };
  function eqz(a, b) { var f = function (x) { return String(x || '').replace(/（[^）]*）|[\s。？！；，、]/g, ''); }; return !!f(a) && f(a) === f(b); }
  /* 一個字裡的第 a～b 個字母金底 */
  function part(t, a, b) { var d = document.createElement('div'), o = '', i = 0; d.innerHTML = W.wd(t); [].slice.call(d.childNodes).forEach(function (n) { var c = n.nodeType === 1 ? n.className : '', x = n.textContent, j; for (j = 0; j < x.length; j++, i++) { if (i === a) o += '<span class="tqy">'; o += c ? '<i class="' + c + '">' + x.charAt(j) + '</i>' : x.charAt(j); if (i === b - 1) o += '</span>'; } }); return o; }
  function cols(t, ml, sy, zy) {
    var h = '<div class="sg">'; t.forEach(function (w, j) { var k = ml.k[j]; h += '<div class="kk' + (k === 1 ? ' key' : '') + (sy ? ' sy' : '') + (ml.v && ml.v[j] ? ' vw' : '') + (zy ? ' zy' : '') + (w[0].length > 12 ? ' lg' : '') + '"><b class="en">' + (k && k !== 1 ? part(w[0], k[0], k[1]) : W.wd(w[0])) + '</b><small>' + esc(u.zh1(w[1] || '')) + '</small></div>'; if (/[.?!]$/.test(w[0]) && j < t.length - 1) h += '</div><div class="sg">'; }); return h + '</div>';
  }
  function answer(g, s, r, i) {
    var q = s.q, d = g.H.sq, m, A = r.al || [], M = TP.mark(r), two = A.length === 2 && A.every(function (x) { return x.t.length < 7 && x.t.map(function (w) { return w[0]; }).join('').length < 10; }) && !/class="vdl"/.test(r.h), P1 = A.length === 1 && A[0].t.length === 1, zy = M.zh && P1 && eqz(A[0].t[0][1], r.ot[0]), zk = M.zh && !zy && eqz(r.z, r.ot[0]), h, top = '', p; if (!d) return;
    d.className = 'sq tqb an'; d.innerHTML = ''; dots(d, q, i, 1); m = el(d, 'tqm');
    h = A.map(function (x, n) { return cols(x.t, M.L[n], x.a && r.a && x.a[0] === r.a[0], zy); });
    h = two ? '<div class="tqk">' + h[0] + '<i class="to">' + (/換/.test(r.ask) ? '➜' : '　') + '</i>' + h[1] + '</div>' : h.map(function (x, n) { return '<div class="tqk' + (M.L[n].all ? ' all' : '') + '">' + x + '</div>'; }).join('');
    if (SAY[r.ot[0]] && M.tile) top = '<div class="tqk all">' + cols(SAY[r.ot[0]], { k: [] }, 0) + '</div>'; else if (M.tile || M.zh && !zy && !zk && !M.pic) top = '<div class="tqt">' + card(r, 0)[1] + '</div>';
    if (M.pic) { p = /<span class="oi">[\s\S]*?<\/span>/.exec(r.o[0]); m.innerHTML = '<div class="tqg"><div class="tqi">' + (p ? p[0] : r.o[0]) + '</div><div class="tqv">' + top + h + '</div></div>'; m = m.firstChild.lastChild; } else m.innerHTML = top + h;
    if (zk) el(m, 'tqz key keepsp', esc(r.z)); else if (r.z && !zy && !/class="vzy"/.test(r.o[0]) && note(r)) el(m, 'tqz keepsp', esc(r.z)); fit(g, d);
  }
  /* 整句中文／一句說明：上面的逐字中文已經看得懂（一個字、一個片語）➜ 不再寫一次 */
  function note(r) { var L = line(r), z = u.nosp(r.z).replace(/[。？！]/g, ''); if (!z || /：字[首中尾] ＝/.test(z) || L.length === 1 && u.nosp(L[0][0] + '（' + L[0][1] + '）') === z) return 0; return !L.some(function (w) { return eqz(w[1], z); }); }
  /* 錯題頁的一張卡（end.js）：題目（小）➜ ✖ 你選的（小、紅）➜ 正確答案（整塊黃、最大）＋每個英文字正下方中文。one(j) ＝ 第 j 個字（唸到哪個字那個字變大）*/
  CH.wrong = function (q, one) {
    var r = q.q.it, f = r.h, j = 0, lh = '', seen = {}, M = TP.mark(r), hit = !M.zh && !M.ltr && !M.tile && !M.pic && M.one; css();
    (r.al || []).forEach(function (L, n) { var l = M.L[n]; lh += '<div class="cl' + (hit && l.all ? ' key' : '') + '">' + L.t.map(function (w, i) { return '<div class="k' + (hit && l.k[i] ? ' key' : '') + '"><div class="bs">' + one(j++) + '</div><u>' + esc(u.zh1(w[1] || '')) + '</u></div>'; }).join('') + '</div>'; });
    return '<div class="cq">' + (r.ask ? '<div class="tqa">' + esc(r.ask) + '</div>' : '') + (f ? '<div class="tqh">' + f + '</div>' : '') + '</div><div class="cx"><s>✖</s>' + (q.wr || []).filter(function (k) { return seen[k] ? 0 : seen[k] = 1; }).slice(0, 2).map(function (k) { return card(r, k)[1]; }).join('') + '</div>' + (hit ? '' : '<div class="ca">' + card(r, 0)[1] + '</div>') + lh;
  };
  /* 排好了：聽、看圖的題目，每個字下面的中文這時候才出來 */
  CH.open = function (g) { var d = g.H.sq; if (d && d.classList.contains('nz')) { d.classList.remove('nz'); fit(g, d); } };
  /* 句子、解碼的格子 */
  CH.board = function (g, q, s) {
    var H = g.H, d, row, t; css(); W._g = g; if (q.ch) { d = H.sq = el(g.ui, 'sq tqb'); d.st = s; d.L = []; return board(g, s); }
    s.rt0 = g.rt || 0; d = H.sq = el(g.ui, 'sq tqc' + (!q.rv && (s.hear || q.how === 'pic') ? ' nz' : '')); d.st = s; t = q.rv ? '🔓 照順序點每一個英文字的中文' : q.how === 'hear' ? '🎧 聽一聽，排出這一句' : q.how === 'pic' ? '👀 看圖，排出這一句' : q.how === 'turn' ? '<b class="en">' + W.wd(q.from[0]) + '</b><em>➜ ' + esc(q.from[1]) + '</em>' : ''; if (t) el(d, 'tqa', t); row = el(d, 'tqr'); if (q.pic) el(row, 'tqp tqh', /^<svg/.test(q.pic) ? '<div class="vpic">' + q.pic + '</div>' : '<span class="qic">' + q.pic + '</span>');
    d.L = q.t.map(function (w, i) { var pn = /^[.?]$/.test(w[0]), no = q.rv, nx = q.t[i + 1]; return el(row, 'sl' + (pn ? ' p' : '') + (q.rv ? ' rv' : '') + (q.rv && /^[’']/.test(w[0]) ? ' ap' : '') + (q.rv && nx && /^[’']/.test(nx[0]) ? ' bf' : '') + (i ? '' : ' nx'), '<div class="e en">' + (q.rv ? W.wd(w[0]) : '<s>' + esc(w[0]) + '</s>') + '</div><div class="z">' + (no ? '　' : esc(w[1])) + '</div>'); }); spk(g, row, q); fit(g, d);
  };
  /* 點對的牌子飛到上面 */
  CH.fly = function (g, q, i) {
    var d = g.H.sq, s = g.cur, f, w, h, r, b; if (!d) return; f = el(g.ui, q.el.className.replace(/ (hot|yes|nope|no|zs)\b/g, '') + ' fl', q.el.innerHTML); w = f.offsetWidth; h = f.offsetHeight; f.style.transform = 'translate3d(' + (q.sx - w / 2) + 'px,' + (q.sy - h / 2) + 'px,0)'; void f.offsetWidth; b = s.q.rv ? d.L[i].lastChild : d.querySelector('.tqm') || d; r = b.getBoundingClientRect(); f.style.transform = 'translate3d(' + (r.left + r.width / 2 - w / 2) + 'px,' + (r.top + r.height / 2 - h / 2) + 'px,0) scale(' + (s.q.rv ? .8 : .7) + ')';
    if (s.q.rv) d.L.forEach(function (c, j) { c.classList.toggle('nx', j === i + 1); }); setTimeout(function () { if (f.parentNode) f.parentNode.removeChild(f); if (s.q.rv) { b.textContent = s.q.t[i][1]; b.parentNode.classList.add('ok', 'lt'); setTimeout(function () { b.parentNode.classList.remove('lt'); }, 200); } }, 350);
  };
  /* 聽力題還在唸 ➜ NOVA 不插話 */
  var TL = P.tell; P.tell = function (k, cb) { var s = this.cur, r = s && !s.done && s.q && s.q.ch && s.q.it[s.i]; if (r && r.ls && !cb) return; return TL.call(this, k, cb); };

  /* ===== 下載題目 ===== */
  function js(src, cb) { var s = document.createElement('script'), d = 0, f = function (e) { if (d) return; d = 1; clearTimeout(t); if (s.parentNode) s.parentNode.removeChild(s); cb(e.type === 'load'); }, t = setTimeout(function () { f({ type: 'x' }); }, 9000); s.onload = s.onerror = f; s.src = W.root + src; document.head.appendChild(s); }
  /* key ＝ '3_l3b1'；cb(題目 或 null) */
  CH.load = function (k, cb) {
    var m = /^([34])_([\w-]+)$/.exec(k || ''), T = null, n = 3, f = function () { if (--n) return; var o = null; try { o = T && !T.enc && T.qs ? TP.conv(T) : null; } catch (e) { o = null; } if (o && !o.L.length) o = null; if (o) CH.C[k] = o; cb(o); }; if (!m) return cb(null); if (CH.C[k]) return cb(CH.C[k]);
    window.VST = function (d) { if (d && d.g + '_' + d.k === k) T = d; }; js('vs/t/' + k + '.js', f); if (window.WPSND) f(); else js('lesson/wsnd.js', f); if (window.W1GYT) f(); else js('world1/gyt.js', function () { var T = window.W1GYT, w; if (T) for (w in T.g) if (!W1GY[w]) W1GY[w] = T.g[w]; f(); });
  };
  CH.use = function (g, T) { g.o.tp = T || 0; g.o.set = T ? T.g + '_' + T.k : ''; if (T) g.o.g = T.g; g.tpQ = null; };
})();
