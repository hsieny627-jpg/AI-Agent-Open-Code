/* fbq/q.js — 📝 遊戲結束的問卷（老師 2026-12-30 訊息 166 第 4 點）。先載入 opts.js。
 *   FBQ.open({ list: ['me_drive', …], who: ['5 號', '12 號'], base: '../', cls: '410', g: 4, db: 網址, root: 元素, done: 函式 })
 *   一頁只問一件事：① 幾顆星 ② 最喜歡（照順序選 3 個）③ 幫你學會什麼（照順序選 3 個）④ 哪裡要改（選幾個都可以）⑤ 想改什麼？想增加什麼玩法？（打字，沒有寫也可以送出）
 *   選「無」➜ 要打字說原因。每個人看到的選項順序不一樣（不然大家都點第一個；Krosnick & Alwin 1987）。
 *   存 rooms/9000/fbq/遊戲/編號 ＝ {t, g 年級, c 班級, s 星星, y[3], h[3], z[…], yn hn zn 選「無」的原因, x 想說的話, d 幾秒填完}；🔒 沒有號碼、沒有姓名。
 *   class 一律 fbz 開頭、樣式前面都有 #fbzR（別的網頁的樣式蓋不過來）。root ＝ 要放進哪一個元素（平板鎖住的畫面 #xendL 在最上層，要放進它裡面）。 */
(function () {
  'use strict';
  var Q = window.FBQO, R = null, D = document;
  function mk(t, c, h) { var e = D.createElement(t); if (c) e.className = c; if (h !== undefined) e.innerHTML = h; return e; }
  function shuf(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function pic(n) { return R.base + 'fbq/pic/' + n + '.webp'; }
  function img(n, c) { return '<img src="' + pic(n) + '" alt=""' + (c ? ' class="' + c + '"' : '') + '>'; }
  var CSS = `#fbzR.fbz{position:fixed;left:0;right:0;top:0;bottom:0;z-index:2147483000;display:flex;flex-direction:column;box-sizing:border-box;padding:14px 22px 16px;color:#fff;font-family:Andika,"Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif;font-weight:700;background:radial-gradient(120% 90% at 50% 0,#26357f 0,#141c50 46%,#0a0f30 100%);opacity:0;transition:opacity .25s;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;touch-action:manipulation}
    #fbzR.fbz.fbzON{opacity:1}
    #fbzR.fbz *{box-sizing:border-box}
    #fbzR.fbz button{min-width:0;min-height:0;border-radius:0;line-height:inherit;letter-spacing:0;text-align:center;box-shadow:none;animation:none;font-family:inherit;font-weight:900;cursor:pointer;color:inherit;border:0;background:none;padding:0;margin:0}
    #fbzR .fbzt{display:flex;align-items:center;flex:none;min-height:52px}
    #fbzR .fbzt b{font-size:clamp(22px,2.4vw,40px);white-space:nowrap}
    #fbzR .fbzt .fbzg{width:clamp(66px,7.2vw,120px);height:clamp(44px,4.8vw,80px);border-radius:12px;background:#0a0f30 50% 50%/cover;border:2px solid rgba(255,255,255,.55);margin-right:14px;flex:none}
    #fbzR .fbzt .fbzg.fbzIM{border:0;background-size:contain;background-repeat:no-repeat;background-color:transparent;width:clamp(44px,4.8vw,80px)}
    #fbzR .fbzt i{font-style:normal;font-size:clamp(22px,2.2vw,36px);color:#241a00;background:#FFD54F;border-radius:24px;padding:3px 18px;margin-left:16px;white-space:nowrap}
    #fbzR .fbzp{margin-left:auto;display:flex;align-items:center}
    #fbzR .fbzp u{display:block;width:44px;height:12px;border-radius:7px;background:rgba(255,255,255,.22);margin-left:8px;overflow:hidden;text-decoration:none}
    #fbzR .fbzp u:after{content:"";display:block;height:100%;width:0;border-radius:7px;background:#FFD54F;transition:width .4s}
    #fbzR .fbzp u.fbzAC:after{width:100%}
    #fbzR .fbzx{width:52px;height:52px;border-radius:26px!important;background:rgba(255,255,255,.14)!important;font-size:28px;margin-left:18px!important;flex:none}
    #fbzR .fbzm{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;justify-content:center;align-items:stretch;animation:fbzin .32s ease-out both}
    @keyframes fbzin{0%{transform:translateX(34px);opacity:0}}#fbzR .fbzh{display:flex;align-items:center;justify-content:center;font-size:clamp(32px,4.2vw,72px);line-height:1.15;font-weight:900;text-align:center}
    #fbzR .fbzh img{width:1.25em;height:1.25em;margin-right:.28em}
    #fbzR .fbzh small{font-size:.6em;margin-left:.7em;color:#cdd6ff;white-space:nowrap}
    #fbzR .fbzs{display:flex;justify-content:center;margin:3.2vh 0 1.4vh}
    #fbzR .fbzs button{width:clamp(96px,15vw,230px);height:clamp(96px,15vw,230px);margin:0 .4vw}
    #fbzR .fbzs svg{width:100%;height:100%;display:block;overflow:visible}
    #fbzR .fbzs path{fill:rgba(255,255,255,.09);stroke:rgba(255,255,255,.5);stroke-width:3;stroke-linejoin:round;transition:fill .2s,stroke .2s}
    #fbzR .fbzs .fbzON path{fill:url(#fbzgd);stroke:#FFF3B0}
    #fbzR .fbzs .fbzON svg{filter:drop-shadow(0 6px 16px rgba(255,190,40,.45))}
    #fbzR .fbzs .fbzPO svg{animation:fbzpop .42s cubic-bezier(.3,1.6,.5,1) both}
    @keyframes fbzpop{0%{transform:scale(.6) rotate(-14deg)}}#fbzR .fbzl{text-align:center;font-size:clamp(28px,3.4vw,58px);min-height:1.4em;color:#FFE13A;font-weight:900}
    #fbzR .fbzk{display:flex;justify-content:center;align-items:stretch;margin:1.4vh 0 1.6vh}
    #fbzR .fbzk button{position:relative;display:flex;align-items:center;justify-content:center;width:30%;max-width:460px;min-height:clamp(66px,10.4vh,120px);margin:0 .7vw;border-radius:20px;border:3px dashed rgba(255,255,255,.42);background:rgba(255,255,255,.06);padding:6px 10px 6px 58px}
    #fbzR .fbzk em{position:absolute;left:9px;top:50%;width:42px;height:42px;margin-top:-21px;border-radius:50%;font-style:normal;font-size:26px;line-height:42px;text-align:center;color:#241a00;background:#cfd6f0}
    #fbzR .fbzk button:nth-child(1) em{background:linear-gradient(160deg,#FFEFA0,#F0AE16);width:50px;height:50px;line-height:50px;margin-top:-25px;left:6px;font-size:30px}
    #fbzR .fbzk button:nth-child(2) em{background:linear-gradient(160deg,#fff,#AEB9D6)}
    #fbzR .fbzk button:nth-child(3) em{background:linear-gradient(160deg,#FFD3A8,#D07F3C)}
    #fbzR .fbzk .fbzFU{border-style:solid;border-color:#FFD54F;background:#fff;color:#142462}
    #fbzR .fbzk .fbzFU img{width:clamp(38px,5.4vh,64px);height:clamp(38px,5.4vh,64px);margin-right:8px;flex:none}
    #fbzR .fbzk span{font-size:clamp(22px,2.3vw,40px);line-height:1.15;white-space:nowrap}
    #fbzR .fbzo{display:grid;grid-template-columns:repeat(4,1fr);grid-gap:clamp(8px,1.3vh,18px) clamp(10px,1.1vw,22px)}
    #fbzR .fbzo button{position:relative;display:flex;align-items:center;min-height:clamp(74px,14.4vh,170px);padding:6px 8px 6px 12px;border-radius:20px;background:#fff;color:#142462;box-shadow:0 5px 0 rgba(0,0,0,.28),0 10px 22px rgba(0,0,0,.28);text-align:left;transition:transform .14s,opacity .2s}
    #fbzR .fbzo button:active{transform:translateY(4px)}
    #fbzR .fbzo img{width:clamp(46px,7.2vh,92px);height:clamp(46px,7.2vh,92px);margin-right:10px;flex:none;pointer-events:none}
    #fbzR .fbzo span{font-size:clamp(22px,2.25vw,40px);line-height:1.18;font-weight:900}
    #fbzR .fbzo .fbzSE{background:#FFF1B8;box-shadow:0 0 0 5px #FFC527,0 10px 22px rgba(0,0,0,.3)}
    #fbzR .fbzo .fbzSE:after{content:attr(data-r);position:absolute;right:-6px;top:-12px;width:44px;height:44px;border-radius:50%;background:#FFC527;color:#241a00;font-size:26px;line-height:44px;text-align:center;font-weight:900;border:3px solid #fff;line-height:38px}
    #fbzR .fbzb{flex:none;display:flex;align-items:center;justify-content:space-between;min-height:70px;padding-top:12px}
    #fbzR .fbzb button{min-height:58px;padding:4px 26px;border-radius:30px;font-size:clamp(24px,2.3vw,38px);white-space:nowrap}
    #fbzR .fbzb .fbzBK{background:rgba(255,255,255,.14)}
    #fbzR .fbzb .fbzNO{background:transparent;border:3px solid rgba(255,255,255,.4);display:flex;align-items:center}
    #fbzR .fbzb .fbzNO img{width:40px;height:40px;margin-right:8px}
    #fbzR .fbzb .fbzNO.fbzSE{background:#FFF1B8;color:#142462;border-color:#FFC527}
    #fbzR .fbzb .fbzNX{background:#5b6590;color:#cfd6f5;min-width:200px}
    #fbzR .fbzb .fbzNX.fbzOK{background:linear-gradient(160deg,#18c07f,#0c8a58);color:#fff;box-shadow:0 6px 0 rgba(0,0,0,.3)}
    #fbzR .fbzb .fbzNX.fbzOK.fbzGL{animation:fbzgl 1.8s ease-in-out infinite}
    @keyframes fbzgl{50%{transform:scale(1.045)}}#fbzR .fbzy{position:fixed;z-index:9;pointer-events:none;display:flex;align-items:center;border-radius:20px;background:#fff;color:#142462;box-shadow:0 14px 34px rgba(0,0,0,.45);transition:all .34s cubic-bezier(.3,.8,.3,1);overflow:hidden;padding:6px 12px;font-weight:900}
    #fbzR .fbzy img{width:46px;height:46px;margin-right:8px;flex:none}
    #fbzR .fbzy span{font-size:24px;white-space:nowrap}
    #fbzR .fbzd{position:fixed;z-index:10;pointer-events:none;font-size:62px;line-height:1;transition:left .9s cubic-bezier(.4,0,.3,1),top .9s cubic-bezier(.4,0,.3,1),transform .18s,opacity .3s;filter:drop-shadow(0 5px 8px rgba(0,0,0,.5))}
    #fbzR .fbzw{display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding-top:2vh}
    #fbzR .fbzw textarea{width:min(900px,94%);height:clamp(120px,24vh,260px);margin-top:2.4vh;border-radius:22px;border:4px solid #FFD54F;padding:14px 18px;font:inherit;font-size:clamp(24px,2.5vw,40px);line-height:1.4;color:#142462;background:#fff;-webkit-user-select:text;user-select:text;resize:none;outline:0}
    #fbzR .fbzq{font-size:clamp(30px,3.9vw,64px)}
    #fbzR .fbzq b,#fbzR .fbzq em{font-style:normal;font-weight:900;white-space:nowrap}
    #fbzR .fbzq em{color:#FFD54F}
    #fbzR .fbzu{text-align:center;margin-top:1.2vh;font-size:clamp(26px,2.9vw,50px);line-height:1.2;color:#FFD54F;font-weight:900}
    #fbzR .fbzgm .fbzPR{transform:translateY(5px);box-shadow:0 0 0 6px #FFC527}
    #fbzR .fbzc{text-align:center}
    #fbzR .fbzc svg{width:min(34vh,34vw);height:min(34vh,34vw)}
    #fbzR .fbzc circle{fill:none;stroke:#5DF29A;stroke-width:9;stroke-dasharray:290;stroke-dashoffset:290;animation:fbzdr .6s ease-out forwards}
    #fbzR .fbzc path{fill:none;stroke:#5DF29A;stroke-width:12;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:90;stroke-dashoffset:90;animation:fbzdr .35s .5s ease-out forwards}
    @keyframes fbzdr{to{stroke-dashoffset:0}}#fbzR .fbzc div{font-size:clamp(38px,5vw,84px);font-weight:900;margin-top:1.6vh}
    #fbzR .fbzn{text-align:center}
    #fbzR .fbzn strong{display:inline-block;font-size:clamp(56px,9vw,150px);line-height:1.1;color:#FFE13A}
    #fbzR .fbzn .fbzNX,#fbzR .fbzgm button{cursor:pointer}
    #fbzR .fbzn .fbzNX{display:inline-block;margin-top:4vh!important;min-height:80px;padding:6px 52px!important;border-radius:42px;font-size:clamp(32px,3.6vw,60px);background:linear-gradient(160deg,#18c07f,#0c8a58)!important;color:#fff;box-shadow:0 7px 0 rgba(0,0,0,.3)}
    #fbzR .fbzgm{display:flex;flex-wrap:wrap;justify-content:center;margin-top:3vh}
    #fbzR .fbzgm button{width:clamp(210px,28vw,420px);margin:10px 1vw;border-radius:22px;overflow:hidden;background:#fff;color:#142462;box-shadow:0 7px 0 rgba(0,0,0,.3)}
    #fbzR .fbzgm i{display:block;height:clamp(96px,17vh,220px);background:#1b2a6b 50% 50%/cover}
    #fbzR .fbzgm i.fbzIM{background-size:auto 74%;background-repeat:no-repeat}
    #fbzR .fbzgm b{display:block;padding:8px 6px 10px;font-size:clamp(24px,2.6vw,44px)}
    #fbzR .fbzgm .fbzDN{opacity:.5}
    #fbzR .fbzMA button{width:23%;margin:7px 1%}
    #fbzR .fbzMA i{height:clamp(66px,13vh,170px)}
    #fbzR .fbzMA b{font-size:clamp(22px,2.1vw,38px);padding:5px 4px 7px}
    @media (orientation:portrait){#fbzR .fbzMA button{width:30%}
    #fbzR.fbz{padding:16px 18px 20px}
    #fbzR .fbzo{grid-template-columns:repeat(3,1fr)}
    #fbzR .fbzo button{min-height:clamp(96px,11.6vh,170px);padding:6px 4px 6px 10px}
    #fbzR .fbzo img{width:clamp(52px,7.4vw,84px);height:clamp(52px,7.4vw,84px);margin-right:8px}
    #fbzR .fbzo span{font-size:clamp(23px,3.05vw,40px);white-space:nowrap}
    #fbzR .fbzk button{width:32%;margin:0 .6vw;padding-left:50px}
    #fbzR .fbzk .fbzFU img{display:none}
    #fbzR .fbzk span{font-size:clamp(22px,2.9vw,34px)}
    #fbzR .fbzh{font-size:clamp(36px,5.8vw,72px)}
    #fbzR .fbzt b{font-size:clamp(24px,3.2vw,40px)}
    #fbzR .fbzp u{width:32px}
    #fbzR .fbzs button{width:17.5vw;height:17.5vw}
    #fbzR .fbzb button{font-size:clamp(26px,3.3vw,38px);padding:4px 22px}
    #fbzR .fbzw textarea{height:26vh;font-size:clamp(26px,3.3vw,40px)}
    #fbzR .fbzq b,#fbzR .fbzq em{display:block}
    #fbzR .fbzu{font-size:clamp(30px,4.4vw,50px)}
    }@media (orientation:landscape) and (max-height:640px){#fbzR.fbz{padding:6px 14px 8px}
    #fbzR .fbzt{min-height:44px}
    #fbzR .fbzt .fbzg{height:40px;width:60px}
    #fbzR .fbzt .fbzg.fbzIM{width:40px}
    #fbzR .fbzt b{font-size:22px}
    #fbzR .fbzt i{font-size:22px;padding:1px 14px}
    #fbzR .fbzx{width:44px;height:44px}
    #fbzR .fbzh{font-size:30px}
    #fbzR .fbzo{grid-template-columns:repeat(6,1fr);grid-gap:8px 9px}
    #fbzR .fbzo button{flex-direction:column;justify-content:center;min-height:96px;padding:4px 2px 6px;text-align:center;border-radius:16px}
    #fbzR .fbzo img{width:46px;height:46px;margin:0 0 2px}
    #fbzR .fbzo span{font-size:21px;white-space:nowrap}
    #fbzR .fbzo .fbzSE:after{right:-3px;top:-8px;width:36px;height:36px;font-size:22px;line-height:30px}
    #fbzR .fbzk{margin:5px 0 8px}
    #fbzR .fbzk button{min-height:52px;padding:2px 8px 2px 56px;border-radius:16px}
    #fbzR .fbzk .fbzFU img{width:36px;height:36px}
    #fbzR .fbzk span{font-size:23px}
    #fbzR .fbzk em,#fbzR .fbzk button:nth-child(1) em{width:38px;height:38px;line-height:38px;margin-top:-19px;font-size:24px;left:8px}
    #fbzR .fbzb{min-height:54px;padding-top:6px}
    #fbzR .fbzb button{min-height:46px;font-size:22px;padding:2px 22px}
    #fbzR .fbzs{margin:8px 0 2px}
    #fbzR .fbzs button{width:116px;height:116px}
    #fbzR .fbzl{font-size:30px}
    #fbzR .fbzw textarea{height:120px;margin-top:8px;font-size:24px}
    #fbzR .fbzq{font-size:36px}
    #fbzR .fbzu{font-size:26px;margin-top:2px}
    #fbzR .fbzgm i{height:110px}
    #fbzR .fbzMA i{height:68px}
    #fbzR .fbzgm{margin-top:8px}
    }`;
  function css() { if (D.getElementById('fbzcss')) return; var s = mk('style'); s.id = 'fbzcss'; s.textContent = CSS + (window.__FBFAST ? '#fbzR,#fbzR *{animation:none!important;transition:none!important}' : ''); D.head.appendChild(s); }

  /* ---- 一頁一頁 ---- */
  var ORD = ['s', 'y', 'h', 'z', 'x'], IC = { s: 'star', y: 'heart', h: 'up', z: 'stick', x: 'chat' };
  function game() { var k = R.list[R.gi], g = Q.gm[k] || [k, 'g', '']; return { k: k, n: g[0], K: g[1], p: g[2] }; }
  function top() {
    var g = game(), t = R.el.querySelector('.fbzt'); t.innerHTML = '<span class="fbzg' + (g.p ? '' : ' fbzIM') + '" style="background-image:url(' + (g.p ? R.base + g.p : pic('mic')) + ')"></span><b>' + g.n + '</b>' + (R.who.length > 1 ? '<i>' + R.who[R.wi] + '</i>' : '') + '<span class="fbzp">' + ORD.map(function (o, i) { return '<u' + (i <= R.pi ? ' class="fbzAC"' : '') + '></u>'; }).join('') + '</span><button type="button" class="fbzx" aria-label="關閉">✕</button>';
    t.querySelector('.fbzx').onclick = function () { shut(); };
  }
  function body(html, cls) { var o = R.el.querySelector('.fbzm'), m = mk('div', 'fbzm' + (cls ? ' ' + cls : ''), html); o.parentNode.replaceChild(m, o); clearInterval(R.dm); R.el.querySelectorAll('.fbzd').forEach(function (e) { e.parentNode.removeChild(e); }); return m; }
  function foot(html) { var b = R.el.querySelector('.fbzb'); b.innerHTML = html; b.style.visibility = html ? '' : 'hidden'; return b; }
  function who() {   /* 兩個人一台：先告訴學生輪到誰 */
    R.pi = -1; R.a = { t0: Date.now() }; if (R.who.length < 2) { R.pi = 0; page(); return; } top(); var m = body('<div class="fbzn"><div class="fbzh">' + img('chat') + '輪到你說說想法</div><strong>' + R.who[R.wi] + '</strong><br><button type="button" class="fbzNX">開始 ▶</button></div>'); foot(''); m.querySelector('.fbzNX').onclick = function () { R.a = { t0: Date.now() }; R.pi = 0; page(); };
  }
  /* 小手示範：移過去 ➜ 點一下 */
  function hand(b, done) { var r = b.getBoundingClientRect(), h = mk('div', 'fbzd', '👆'), s = h.style; s.left = r.right + 40 + 'px'; s.top = r.bottom + 60 + 'px'; s.opacity = 0; R.el.appendChild(h); h.offsetWidth; s.opacity = 1; s.left = r.left + r.width * .5 - 24 + 'px'; s.top = r.top + r.height * .45 + 'px'; setTimeout(function () { s.transform = 'scale(.82)'; }, 950); setTimeout(function () { s.transform = ''; if (h.parentNode) done(); }, 1150); setTimeout(function () { s.opacity = 0; }, 1700); setTimeout(function () { if (h.parentNode) h.parentNode.removeChild(h); }, 2100); }
  function page() { top(); var o = ORD[R.pi]; if (o === 's') stars(); else if (o === 'x') words(); else pick(o); }
  function go(d) { R.pi += d; if (R.pi >= ORD.length) return send(); if (R.pi < 0) R.pi = 0; page(); }
  function nav(ok, tx, no) {
    var b = foot((R.pi > 0 ? '<button type="button" class="fbzBK">⬅</button>' : '<span></span>') + (no || '') + '<button type="button" class="fbzNX"' + (ok ? '' : ' disabled') + '>' + tx + '</button>');
    var k = b.querySelector('.fbzBK'); if (k) k.onclick = function () { go(-1); }; b.querySelector('.fbzNX').onclick = function () { go(1); }; b.querySelector('.fbzNX').classList.toggle('fbzOK', !!ok); return b;
  }
  var STAR = 'M50 6 62.8 35.2 94.4 38.2 70.6 59.2 77.6 90.2 50 74 22.4 90.2 29.4 59.2 5.6 38.2 37.2 35.2Z';
  function stars() {
    var K = game().K, a = R.a, m = body('<div class="fbzh">' + Q.q.s[K] + '</div><div class="fbzs">' + [1, 2, 3, 4, 5].map(function (i) { return '<button type="button" data-n="' + i + '" aria-label="' + i + ' 顆星"><svg viewBox="0 0 100 96"><defs><linearGradient id="fbzgd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF08A"/><stop offset="1" stop-color="#FFA91F"/></linearGradient></defs><path d="' + STAR + '"/></svg></button>'; }).join('') + '</div><div class="fbzl"></div>');
    function pt(n, pop) { [].forEach.call(m.querySelectorAll('.fbzs button'), function (b, i) { b.classList.toggle('fbzON', i < n); b.classList.remove('fbzPO'); if (pop && i < n) setTimeout(function () { b.classList.add('fbzPO'); }, i * 70); }); m.querySelector('.fbzl').textContent = n ? Q.st[K][n - 1] : ''; }
    pt(a.s || 0); nav(a.s, '下一題 ▶');
    m.querySelector('.fbzs').onclick = function (e) { var b = e.target.closest('button'); if (!b) return; a.s = +b.getAttribute('data-n'); pt(a.s, 1); nav(1, '下一題 ▶'); };
  }
  /* 選 3 個（照順序）或選幾個都可以 */
  function pick(o) {
    var K = game().K, a = R.a, L = Q[o][K].slice(0, 12), N = o === 'z' ? 0 : 3, od = R.od[o + K] = R.od[o + K] || shuf(L.map(function (x) { return x.c; })), by = {}; L.forEach(function (x) { by[x.c] = x; }); a[o] = a[o] || [];
    var m = body('<div class="fbzh">' + img(IC[o]) + Q.q[o] + (N ? '' : '<small>可以選很多個</small>') + '</div>' + (N ? '<div class="fbzk">' + [1, 2, 3].map(function (i) { return '<button type="button" data-k="' + (i - 1) + '"><em>' + i + '</em></button>'; }).join('') + '</div>' : '<div style="height:2.4vh"></div>') + '<div class="fbzo">' + od.map(function (c) { return '<button type="button" data-c="' + c + '">' + img(by[c].i) + '<span>' + by[c].t + '</span></button>'; }).join('') + '</div>');
    function pt() {
      var S = a[o], left = N ? N - S.length : 0; [].forEach.call(m.querySelectorAll('.fbzo button'), function (b) { var i = S.indexOf(b.getAttribute('data-c')); b.classList.toggle('fbzSE', i >= 0); if (i >= 0) b.setAttribute('data-r', N ? i + 1 : '✔'); });
      [].forEach.call(m.querySelectorAll('.fbzk button'), function (b, i) { var x = by[S[i]]; b.className = x ? 'fbzFU' : ''; b.innerHTML = '<em>' + (i + 1) + '</em>' + (x ? img(x.i) + '<span>' + x.t + '</span>' : ''); });
      var none = !!a[o + 'n'], ok = none || (N ? S.length === N : S.length > 0), b = nav(ok, !ok && N && S.length ? '再選 ' + left + ' 個' : '下一題 ▶', '<button type="button" class="fbzNO' + (none ? ' fbzSE' : '') + '">' + img(o === 'z' ? 'smile' : 'flat') + Q.no[o] + '</button>');
      if (ok) b.querySelector('.fbzNX').classList.add('fbzGL'); b.querySelector('.fbzNO').onclick = function () { if (a[o + 'n']) { a[o + 'n'] = ''; pt(); } else why(o); };
    }
    function fly(btn, i) { var t = m.querySelectorAll('.fbzk button')[i]; if (!t || !btn) return; var r = btn.getBoundingClientRect(), q = t.getBoundingClientRect(), f = mk('div', 'fbzy', btn.innerHTML), s = f.style; s.left = r.left + 'px'; s.top = r.top + 'px'; s.width = r.width + 'px'; s.height = r.height + 'px'; R.el.appendChild(f); f.offsetWidth; s.left = q.left + 'px'; s.top = q.top + 'px'; s.width = q.width + 'px'; s.height = q.height + 'px'; setTimeout(function () { s.opacity = 0; }, 330); setTimeout(function () { if (f.parentNode) f.parentNode.removeChild(f); }, 560); }
    m.querySelector('.fbzo').onclick = function (e) {
      var b = e.target.closest('button'), S = a[o], c, i; if (!b) return; stopD(); c = b.getAttribute('data-c'); i = S.indexOf(c); a[o + 'n'] = '';
      if (i >= 0) S.splice(i, 1); else { if (N && S.length >= N) S.pop(); S.push(c); if (N) fly(b, S.length - 1); } pt();
    };
    var kk = m.querySelector('.fbzk'); if (kk) kk.onclick = function (e) { var b = e.target.closest('button'); if (!b) return; var i = +b.getAttribute('data-k'); if (a[o][i]) { a[o].splice(i, 1); pt(); } };
    /* 秒懂動畫：還沒有人點 ➜ 小手示範「點一下 ➜ 變成第 1 名」 */
    function stopD() { clearTimeout(R.dm); R.dm = 0; [].forEach.call(R.el.querySelectorAll('.fbzd'), function (e) { e.parentNode.removeChild(e); }); }
    function demo() { if (!R || a[o].length || a[o + 'n'] || !m.parentNode) return; var B = m.querySelectorAll('.fbzo button'), b = B[Math.floor(B.length / 2) - 1]; hand(b, function () { if (N && !a[o].length) fly(b, 0); }); R.dm = setTimeout(demo, 5200); }
    pt(); stopD(); R.dm = setTimeout(demo, 1100);
  }
  /* 選「無」➜ 一定要打字說原因（老師訊息 166） */
  function why(o) {
    clearTimeout(R.dm); var a = R.a, m = body('<div class="fbzh">' + img('chat') + '為什麼？</div><textarea maxlength="120" placeholder="打字告訴老師"></textarea>', 'fbzw'), t = m.querySelector('textarea');
    t.value = a[o + 'w'] || ''; var b = foot('<button type="button" class="fbzBK">⬅ 回去選</button><button type="button" class="fbzNX" disabled>好了 ▶</button>'), n = b.querySelector('.fbzNX'), f = function () { var ok = t.value.replace(/\s/g, '').length > 1; a[o + 'w'] = t.value; n.disabled = !ok; n.classList.toggle('fbzOK', ok); };
    t.oninput = f; f(); b.querySelector('.fbzBK').onclick = function () { pick(o); }; n.onclick = function () { a[o] = []; a[o + 'n'] = t.value.replace(/\s+/g, ' ').trim().slice(0, 120); t.blur(); go(1); }; try { t.focus(); } catch (e) {}
  }
  var MX = 300;   /* 最多打幾個字（老師訊息 174：說明愈詳細愈好；以前 160）*/
  function words() {
    var a = R.a, X = typeof Q.q.x === 'string' ? ['想改什麼？想增加什麼玩法？', '說明愈詳細愈好。'] : Q.q.x,   /* 平板裡還是舊的 opts.js 也不會壞 */ m = body('<div class="fbzh fbzq">' + img('chat') + '<span><b>' + X[0] + '</b><em>' + X[1] + '</em></span></div><textarea maxlength="' + MX + '" placeholder="' + ((Q.eg || {})[game().K] || '') + '"></textarea>', 'fbzw'), t = m.querySelector('textarea'); t.value = a.x || ''; m.onclick = function (e) { if (e.target !== t) t.blur(); };   /* 點旁邊 ➜ 收起鍵盤，看得到〔送出〕*/ t.oninput = function () { a.x = t.value; }; var b = nav(1, '📮 送出'); b.querySelector('.fbzNX').classList.add('fbzGL');
  }
  function send() {
    var g = game(), a = R.a, r = { t: Date.now(), s: a.s || 0, y: a.y || [], h: a.h || [], z: a.z || [], d: Math.round((Date.now() - a.t0) / 1000) }; if (R.g) r.g = R.g; if (R.cls) r.c = R.cls;
    ['y', 'h', 'z'].forEach(function (k) { if (a[k + 'n']) r[k + 'n'] = a[k + 'n']; }); var x = (a.x || '').replace(/\s+/g, ' ').trim(); if (x) r.x = x.slice(0, MX);
    try { var pf = JSON.parse(sessionStorage.a3pf || '[]'); if (pf.length) { r.p = [0, 1, 2].map(function (i) { return i === 1 ? Math.max.apply(null, pf.map(function (x) { return x[1]; })) : Math.round(pf.reduce(function (a, x) { return a + x[i]; }, 0) / pf.length); }).concat(pf.length); } } catch (e) {} /* p ＝ 平板跑得順不順：平均一秒畫幾張、最慢一張幾毫秒、算一張幾毫秒、玩了幾場 */
    R.out.push([g.k, r]); if (R.db && window.fetch) { try { fetch(R.db + '/rooms/9000/fbq/' + g.k + '.json', { method: 'POST', body: JSON.stringify(r) }).catch(function () {}); } catch (e) {} }
    R.pi = ORD.length; top(); body('<div class="fbzc"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44"/><path d="M29 52 44 67 73 35"/></svg><div>謝謝你！</div></div>'); foot(''); var my = R;
    setTimeout(function () { if (R !== my) return; R.dn[g.k + '|' + R.wi] = 1; if (R.wi + 1 < R.who.length) { R.wi++; who(); } else if (R.list.length > 1) { R.wi = 0; games(); } else shut(1); }, window.__FBFAST ? 250 : 1700);
  }
  /* 這一場玩了好幾種 ➜ 先點一種。老師訊息 174：「說說哪一個遊戲？」看不懂 ➜ 直接說要做什麼＋小手示範；寫完一種 ➜ 可以再點一個，或按〔寫完了〕 */
  function games() {
    var t = R.el.querySelector('.fbzt'), done = function (k) { return R.dn[k + '|' + (R.who.length - 1)]; }, left = R.list.filter(function (k) { return !done(k); }); var more = left.length < R.list.length; if (!left.length) return shut(1);
    t.innerHTML = '<b></b><span class="fbzp"></span><button type="button" class="fbzx" aria-label="關閉">✕</button>'; t.querySelector('.fbzx').onclick = function () { shut(Object.keys(R.dn).length ? 1 : 0); };
    var m = body('<div class="fbzh">' + img('chat') + (more ? '還可以再點一個遊戲' : '請點一個剛剛玩過的遊戲') + '</div>' + (more ? '' : '<div class="fbzu">告訴老師：好玩嗎？哪裡要改？</div>') + '<div class="fbzgm' + (R.list.length > 4 ? ' fbzMA' : '') + '">' + R.list.map(function (k, i) { var g = Q.gm[k] || [k, 'g', '']; return '<button type="button" data-i="' + i + '"' + (done(k) ? ' class="fbzDN" disabled' : '') + '><i' + (g[2] ? '' : ' class="fbzIM"') + ' style="background-image:url(' + (g[2] ? R.base + g[2] : pic('mic')) + ')"></i><b>' + (done(k) ? '✔ ' : '') + g[0] + '</b></button>'; }).join('') + '</div>'), b = foot(more ? '<span></span><button type="button" class="fbzNX fbzOK fbzGL">寫完了 ✔</button>' : ''), f = b.querySelector('.fbzNX'); if (f) f.onclick = function () { shut(1); };
    function demo() { var c = m.querySelector('.fbzgm button'); if (!R || !m.parentNode) return; hand(c, function () { c.classList.add('fbzPR'); setTimeout(function () { c.classList.remove('fbzPR'); }, 420); }); R.dm = setTimeout(demo, 5200); } if (!more) R.dm = setTimeout(demo, 1100);
    m.querySelector('.fbzgm').onclick = function (e) { var b = e.target.closest('button'); if (!b) return; R.gi = +b.getAttribute('data-i'); if (R.qk) { var o = R.qk; o.list = [R.list[R.gi]]; quick(o); return; } R.wi = 0; R.od = {}; who(); };
  }
  function shut(ok) { if (!R) return; var r = R; clearTimeout(r.dm); R = null; r.el.classList.remove('fbzON'); setTimeout(function () { if (r.el.parentNode) r.el.parentNode.removeChild(r.el); }, 260); if (r.done) r.done(!!ok, r.out); }
  function open(o) {
    if (R) shut(); css(); var el = mk('div', 'fbz', '<div class="fbzt"></div><div class="fbzm"></div><div class="fbzb"></div>'); el.id = 'fbzR'; (o.root || D.body).appendChild(el);
    var live = /github\.io$/.test(location.hostname) && !navigator.webdriver;
    R = { el: el, base: o.base || '../', list: (o.list || []).filter(function (k) { return Q.gm[k]; }), who: o.who && o.who.length ? o.who : [''], wi: 0, gi: 0, pi: 0, a: {}, od: {}, dn: {}, out: [], cls: o.cls || '', g: o.g || 0, db: o.try ? '' : (window.__FBQDB || (live ? o.db || window.LIVE_DB || '' : '')), done: o.done };
    if (!R.list.length) R.list = ['me_vs']; el.offsetWidth; el.classList.add('fbzON'); if (R.list.length > 1) games(); else who();
    ['touchmove', 'gesturestart'].forEach(function (n) { el.addEventListener(n, function (e) { if (!(e.target.tagName === 'TEXTAREA') && e.cancelable) e.preventDefault(); }, { passive: false }); });
    return { close: shut, el: el };
  }
  /* ===== ⏱ 15 秒版（老師 2026-12-31 訊息 175；🔒 現在用的是這一版。上面 5 頁的版本和打字「暫時關閉」：opts.js 的 full 改成 1 才會打開）=====
   * 先演秒懂動畫：星星越多 ＝ 分數越高（3.6 秒）➜ 點星星 ➜ 點 3 個理由 ➜ 15 秒到上鎖 ➜ 看大螢幕（5 秒）➜ 15 秒：一個人一台 ＝ 一整頁；兩個人一台 ＝ 左右兩邊同時各填各的 ➜ 時間到、或老師按〔停止問卷〕➜ 一起上鎖。
   * 點一下就記住，沒有〔送出〕。時間到，點了多少就送多少（沒有點星星 ＝ 不送）。
   * o.end() ＝ 現場任務：離「全班一起上鎖」還有幾毫秒（用雲端的時間算，每一台平板一樣）；沒有 ＝ 自己算 8.6＋15 秒。o.hold ＝ 上鎖以後一直鎖著（等老師開下一個任務）。o.full() ＝ 這一台的人都寫完了 */
  /*STAIR> ⭐「星星越多 ＝ 分數越高」（老師 2027-01-01 訊息 186：「請您用簡潔、秒懂的動畫事先提示學生：星星給予越多，分數越高。」）
     星星一顆一顆疊高：1 顆 ＝ 20 分 … 5 顆 ＝ 100 分。每一格一樣亮、不特別標「最好」（不暗示學生要給幾顆）。平板的問卷、大螢幕共用（live/_build.js 抄這一段，不要在那邊另外改）*/
  var FBSTAIR = {
    css: '.fst{--fh:min(70vh,64vw);display:flex;align-items:flex-end;justify-content:center;width:100%;max-width:calc(var(--fh)*1.9);margin:0 auto}.fst>div{flex:1 1 0;min-width:0;margin:0 .8%}.fst b{display:block;text-align:center;font-size:calc(var(--fh)*.11);line-height:1.25;font-weight:900;color:#fff;white-space:nowrap;opacity:0;transform:translateY(60%);transition:opacity .25s,transform .25s}.fst b small{font-size:.58em;margin-left:.12em}.fst u{display:flex;flex-direction:column;align-items:center;border-radius:16px;background:rgba(255,197,39,.2);box-shadow:inset 0 0 0 3px rgba(255,213,79,.6);padding:calc(var(--fh)*.012) 0;text-decoration:none;transform:scaleY(0);transform-origin:50% 100%;transition:transform .4s cubic-bezier(.3,1.25,.5,1)}.fst svg{display:block;height:calc(var(--fh)*.145);width:calc(var(--fh)*.15);margin:calc(var(--fh)*.004) 0}.fst path{fill:#FFC527;stroke:#FFF3B0;stroke-width:4;stroke-linejoin:round}.fst .on b{opacity:1}.fst .on b,.fst .on u{transform:none}',
    html: function () { var P = '<svg viewBox="0 0 100 96"><path d="M50 6 62.8 35.2 94.4 38.2 70.6 59.2 77.6 90.2 50 74 22.4 90.2 29.4 59.2 5.6 38.2 37.2 35.2Z"/></svg>', o = '', i, j; for (i = 1; i < 6; i++) { o += '<div><b>' + i * 20 + '<small>分</small></b><u>'; for (j = 0; j < i; j++) o += P; o += '</u></div>'; } return '<div class="fst">' + o + '</div>'; },
    /* ms ＝ 幾毫秒長完五格；at(毫秒, 做什麼) ＝ 排時間（離開這一頁就不做）*/
    play: function (el, ms, at) { [].forEach.call(el.querySelectorAll('.fst>div'), function (d, i) { at(ms * (.08 + i * .23), function () { d.classList.add('on'); }); }); }
  };
  /*<STAIR*/
  var CSS2 = FBSTAIR.css + `#fbzR.fbyR{padding:0;overflow:hidden}
    #fbzR .fbyV{position:absolute;left:0;right:0;top:0;bottom:0;display:flex}
    #fbzR .fbyH{flex:1 1 0;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:12px 16px 14px}
    #fbzR .fbyH+.fbyH{border-left:4px solid rgba(255,255,255,.3)}
    #fbzR .fbyT{display:flex;align-items:center;width:100%;min-height:clamp(54px,8.6vh,92px);flex:none}
    #fbzR .fbyH+.fbyH .fbyT{flex-direction:row-reverse}
    #fbzR .fbyT i{font-style:normal;font-weight:900;font-size:clamp(24px,2.6vw,42px);line-height:1.25;color:#241a00;background:#FFD54F;border-radius:26px;padding:2px 18px;white-space:nowrap;margin:0 10px 0 0}
    #fbzR .fbyH+.fbyH .fbyT i{margin:0 0 0 10px}
    #fbzR .fbyT span{width:clamp(56px,6vw,104px);height:clamp(40px,4.2vw,70px);border-radius:10px;background:#0a0f30 50% 50%/cover;border:2px solid rgba(255,255,255,.55);flex:none}
    #fbzR .fbyT span.fbzIM{border:0;background-size:contain;background-repeat:no-repeat;background-color:transparent}
    #fbzR .fbyT b{font-size:clamp(20px,1.9vw,34px);margin:0 10px;white-space:nowrap}
    #fbzR .fbyQ{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;width:100%;flex:none;margin:.6vh 0}
    #fbzR .fbyQ strong{font-size:clamp(28px,3.2vw,58px);font-weight:900;margin-right:12px;white-space:nowrap}
    #fbzR .fbyZ{display:flex}
    #fbzR .fbyZ button{width:clamp(56px,6vw,112px);height:clamp(56px,6vw,112px);margin:0 2px;padding:3px}
    #fbzR .fbyZ svg{width:100%;height:100%;display:block;overflow:visible;pointer-events:none}
    #fbzR .fbyZ path{fill:rgba(255,255,255,.1);stroke:rgba(255,255,255,.6);stroke-width:4;stroke-linejoin:round}
    #fbzR .fbyZ .fbzON path{fill:#FFC527;stroke:#FFF3B0}
    #fbzR .fbyW{flex:none;font-size:clamp(25px,2.6vw,46px);line-height:1.2;font-weight:900;color:#FFD54F;margin:.4vh 0 1vh;white-space:nowrap}
    #fbzR .fbyW.fbzOK{color:#5DF29A}
    #fbzR .fbyO{display:grid;grid-template-columns:repeat(2,1fr);grid-gap:clamp(5px,1vh,12px) 10px;width:100%;min-height:calc(5*clamp(48px,9.8vh,104px) + 4*clamp(5px,1vh,12px));flex:none}
    #fbzR .fbyO button{position:relative;display:flex;align-items:center;height:clamp(48px,9.8vh,104px);padding:2px 8px 2px 10px;border-radius:18px;background:#fff;color:#142462;box-shadow:0 5px 0 rgba(0,0,0,.28);text-align:left}
    #fbzR .fbyO img{width:clamp(36px,6vh,68px);height:clamp(36px,6vh,68px);margin-right:9px;flex:none;pointer-events:none}
    #fbzR .fbyO span{font-size:clamp(21px,2.5vw,42px);line-height:1.12;white-space:nowrap}
    #fbzR .fbyO .fbzSE{background:#FFE58A;box-shadow:0 0 0 5px #FFC527}
    #fbzR .fbyO .fbzSE:after{content:attr(data-r);position:absolute;right:-5px;top:-9px;width:42px;height:42px;border-radius:50%;background:#FFC527;color:#241a00;border:3px solid #fff;font-size:25px;line-height:36px;text-align:center;font-weight:900}
    #fbzR .fbyC{position:absolute;left:50%;top:8px;width:clamp(74px,11.4vh,132px);height:clamp(74px,11.4vh,132px);margin-left:calc(clamp(74px,11.4vh,132px)/-2);z-index:3;background:#0d1440;border-radius:50%;box-shadow:0 0 0 6px #0d1440}
    #fbzR.fby1 .fbyC{left:auto;right:18px;margin:0}
    #fbzR .fbyC svg,#fbzR .fbyP .fbyG svg{width:100%;height:100%;display:block;transform:rotate(-90deg)}
    #fbzR .fbyC circle,#fbzR .fbyP circle{fill:none;stroke:rgba(255,255,255,.2);stroke-width:10}
    #fbzR .fbyC .fbyF,#fbzR .fbyP .fbyF{stroke:#5DF29A;stroke-dasharray:276.5;stroke-linecap:round;transition:stroke-dashoffset .12s linear}
    #fbzR .fbyC b,#fbzR .fbyG b{position:absolute;left:0;right:0;top:50%;transform:translateY(-50%);text-align:center;font-size:clamp(36px,6vh,68px);line-height:1;font-weight:900}
    #fbzR.fbyLo .fbyC .fbyF{stroke:#FFB02E}
    #fbzR.fbyLo .fbyC b{color:#FFB02E}
    #fbzR.fby1 .fbyO{grid-template-columns:repeat(5,1fr);max-width:1500px;min-height:0}
    #fbzR.fby1 .fbyO button{flex-direction:column;justify-content:center;height:clamp(104px,20vh,210px);text-align:center;padding:4px}
    #fbzR.fby1 .fbyO img{width:clamp(48px,9.4vh,112px);height:clamp(48px,9.4vh,112px);margin:0 0 4px}
    #fbzR.fby1 .fbyZ button{width:clamp(66px,9.4vw,150px);height:clamp(66px,9.4vw,150px)}
    #fbzR.fby1 .fbyQ strong{font-size:clamp(34px,4.6vw,78px)}
    #fbzR.fby1 .fbyW{font-size:clamp(28px,3.4vw,58px)}
    #fbzR .fbyI,#fbzR .fbyL{position:absolute;left:0;right:0;top:0;bottom:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:14px}
    #fbzR .fbyI h2{margin:0 0 3vh;font-size:clamp(44px,8vh,104px);line-height:1.1;font-weight:900}
    #fbzR .fbyI h2 em{font-style:normal;color:#FFD54F;margin-left:.35em}
    #fbzR .fbyJ h2{margin-bottom:2vh}#fbzR .fbyJ h2 i{font-style:normal;margin:0 .16em}#fbzR .fbyJ h2 em{margin-left:0}
    #fbzR .fbyS{display:flex;align-items:stretch;justify-content:center;width:100%;max-width:1500px}
    #fbzR .fbyA{flex:1 1 0;min-width:0;margin:0 1vw;padding:2.2vh 8px;border-radius:26px;background:rgba(255,255,255,.09);border:4px solid transparent;opacity:.3;transition:opacity .3s,border-color .3s,background .3s}
    #fbzR .fbyA.fbzON{opacity:1;background:rgba(255,255,255,.16)}
    #fbzR .fbyA.fbzAC{border-color:#FFD54F}
    #fbzR .fbyA>b{display:block;font-size:clamp(25px,3.1vw,56px);line-height:1.2;font-weight:900;margin-top:1.6vh;white-space:nowrap}
    #fbzR .fbyP{position:relative;height:clamp(96px,19vh,220px);display:flex;align-items:center;justify-content:center}
    #fbzR .fbyP>svg{width:18%;max-width:74px;margin:0 1px;overflow:visible}
    #fbzR .fbyP>svg path{fill:rgba(255,255,255,.14);stroke:#fff;stroke-width:4;transition:fill .2s}
    #fbzR .fbyP>svg.fbzON path{fill:#FFC527;stroke:#FFF3B0}
    #fbzR .fbyP>u{position:relative;width:27%;max-width:104px;margin:0 2%;padding:4% 0;border-radius:16px;background:#fff;text-decoration:none;display:block}
    #fbzR .fbyP>u img{width:78%;display:block;margin:0 auto}
    #fbzR .fbyP>u:after{content:attr(data-r);position:absolute;right:-8px;top:-12px;width:38px;height:38px;line-height:38px;border-radius:50%;background:#FFC527;color:#241a00;font-weight:900;font-size:24px;text-align:center;transform:scale(0);transition:transform .22s}
    #fbzR .fbyP>u.fbzON{box-shadow:0 0 0 5px #FFC527}
    #fbzR .fbyP>u.fbzON:after{transform:none}
    #fbzR .fbyG{position:relative;height:100%;width:clamp(96px,19vh,220px)}
    #fbzR .fbyG .fbyF{transition:stroke-dashoffset 1.2s linear}
    #fbzR .fbyG b{font-size:clamp(40px,8vh,92px)}
    #fbzR .fbyE{margin-top:3.4vh;font-size:clamp(30px,5vh,66px);line-height:1.2;font-weight:900;color:#FFD54F;opacity:0;transition:opacity .3s}
    #fbzR .fbyE.fbzON{opacity:1}
    #fbzR .fbyL .fbyK{font-size:clamp(110px,24vh,280px);line-height:1.1;animation:fbylk .45s cubic-bezier(.3,1.5,.5,1) both}
    @keyframes fbylk{0%{transform:scale(.4);opacity:0}}
    #fbzR .fbyL .fbyB{font-size:clamp(48px,9vh,116px);line-height:1.15;font-weight:900}
    @media (orientation:portrait){#fbzR .fbyH{padding:14px 10px 18px}
    #fbzR.fby2 .fbyT{flex-wrap:wrap;padding-right:46px;min-height:104px}
    #fbzR.fby2 .fbyH+.fbyH .fbyT{padding:0 0 0 46px}
    #fbzR.fby2 .fbyT b{font-size:22px;margin:4px 0 0;width:100%}
    #fbzR.fby2 .fbyH+.fbyH .fbyT b{text-align:right}
    #fbzR.fby2 .fbyQ strong{width:100%;text-align:center;margin:0 0 4px;font-size:clamp(32px,4.6vw,52px)}
    #fbzR.fby2 .fbyZ button{width:clamp(60px,8.6vw,92px);height:clamp(60px,8.6vw,92px)}
    #fbzR.fby2 .fbyW{font-size:clamp(25px,3.5vw,38px)}
    #fbzR.fby2 .fbyO button{flex-direction:column;justify-content:center;height:clamp(86px,9.6vh,120px);text-align:center;padding:4px 2px}
    #fbzR.fby2 .fbyO{min-height:calc(5*clamp(86px,9.6vh,120px) + 4*clamp(5px,1vh,12px))}
    #fbzR.fby2 .fbyO img{width:clamp(38px,4.4vh,56px);height:clamp(38px,4.4vh,56px);margin:0 0 2px}
    #fbzR .fbyO span{font-size:clamp(21px,2.9vw,34px)}
    #fbzR.fby1 .fbyO{grid-template-columns:repeat(2,1fr)}
    #fbzR.fby1 .fbyO button{flex-direction:row;justify-content:flex-start;height:clamp(76px,8.6vh,112px);text-align:left;padding:4px 14px}
    #fbzR.fby1 .fbyO img{width:clamp(48px,5.8vh,76px);height:clamp(48px,5.8vh,76px);margin:0 14px 0 0}
    #fbzR.fby1 .fbyO span{font-size:clamp(28px,4vw,46px)}
    #fbzR.fby1 .fbyZ button{width:14vw;height:14vw}
    #fbzR.fby1 .fbyQ strong{width:100%;text-align:center;margin:0}
    #fbzR .fbyA>b{font-size:clamp(24px,3.5vw,40px)}
    #fbzR .fbyI h2{font-size:clamp(50px,8.6vw,96px)}
    }@media (orientation:landscape) and (max-height:640px){#fbzR .fbyH{padding:4px 12px 6px}
    #fbzR .fbyT{min-height:44px}
    #fbzR .fbyT i{font-size:24px}
    #fbzR .fbyT span{height:38px;width:58px}
    #fbzR .fbyQ{margin:0}
    #fbzR .fbyQ strong{font-size:28px}
    #fbzR .fbyZ button{width:54px;height:54px}
    #fbzR .fbyW{font-size:25px;margin:0 0 6px}
    #fbzR .fbyO{min-height:260px;grid-gap:6px 10px}
    #fbzR .fbyO button{height:47px;border-radius:14px}
    #fbzR .fbyO img{width:36px;height:36px}
    #fbzR .fbyO span{font-size:22px}
    #fbzR .fbyO .fbzSE:after{width:36px;height:36px;font-size:22px;line-height:30px}
    #fbzR.fby1 .fbyO{min-height:0}
    #fbzR.fby1 .fbyO button{height:104px}
    #fbzR.fby1 .fbyO img{width:50px;height:50px}
    #fbzR.fby1 .fbyZ button{width:78px;height:78px}
    #fbzR .fbyI h2{margin-bottom:12px}
    }`;
  var RG = 276.5;
  function ringH(n) { return '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44"/><circle class="fbyF" cx="50" cy="50" r="44"/></svg><b>' + n + '</b>'; }
  function post(k, r) {
    try { var pf = JSON.parse(sessionStorage.a3pf || '[]'); if (pf.length) { r.p = [0, 1, 2].map(function (i) { return i === 1 ? Math.max.apply(null, pf.map(function (x) { return x[1]; })) : Math.round(pf.reduce(function (a, x) { return a + x[i]; }, 0) / pf.length); }).concat(pf.length); } } catch (e) {} /* p ＝ 平板跑得順不順：平均一秒畫幾張、最慢一張幾毫秒、算一張幾毫秒、玩了幾場 */
    R.out.push([k, r]); if (R.db && window.fetch) { try { fetch(R.db + '/rooms/9000/fbq/' + k + '.json', { method: 'POST', body: JSON.stringify(r) }).catch(function () {}); } catch (e) {} }
  }
  function quick(o) {
    if ((o.list || []).length > 1 && !o.hold) { open(o); if (R) R.qk = o; return; }   /* 試玩頁：好幾種遊戲 ➜ 先點一種 */
    if (R) { R.done = 0; shut(); } css(); if (!D.getElementById('fbycss')) { var s0 = mk('style'); s0.id = 'fbycss'; s0.textContent = CSS2; D.head.appendChild(s0); }
    var L = (o.list || []).filter(function (k) { return Q.gm[k]; }), k = L[L.length - 1] || 'me_vs', g = Q.gm[k], K = g[1], RS = Q.r[g[3] || K], W = o.who && o.who.length ? o.who : [''], TM = window.__FBSEC || [8.6, 15], sec = TM[1] * 1000, t0 = Date.now(), T1 = 0, tms = [], me;
    var el = mk('div', 'fbz fbyR ' + (W.length > 1 ? 'fby2' : 'fby1'), ''); el.id = 'fbzR'; (o.root || D.body).appendChild(el);
    var live = /github\.io$/.test(location.hostname) && !navigator.webdriver;
    me = R = { q1: 1, el: el, base: o.base || '../', k: k, who: W, A: W.map(function () { return { s: 0, p: [], t: 0, od: {} }; }), out: [], st: 'i', done: o.done, db: o.try ? '' : (window.__FBQDB || (live ? o.db || window.LIVE_DB || '' : '')), lock: lock, left: function () { return o.end ? o.end() : t0 + TM[0] * 1000 + sec - Date.now(); } };
    function at(ms, f) { tms.push(setTimeout(function () { if (R === me && me.st === 'i') f(); }, ms)); }
    /* 秒懂動畫：① 星星越多 ＝ 分數越高（3.6 秒）② 怎麼填、15 秒到會上鎖（5 秒）*/
    function notice() { var m = TM[0] * 420; el.innerHTML = '<div class="fbyI fbyJ"><h2>星星越多<i>＝</i><em>分數越高</em></h2>' + FBSTAIR.html() + '</div>'; el.offsetWidth; FBSTAIR.play(el, m * .66, at); at(m, how); }
    function how() {
      var st = '<svg viewBox="0 0 100 96"><path d="' + STAR + '"/></svg>', ic = RS.y.split(' ').slice(0, 3).map(function (c) { return find('y:' + c).i; });
      el.innerHTML = '<div class="fbyI"><h2>問卷<em>' + TM[1] + ' 秒</em></h2><div class="fbyS"><div class="fbyA"><div class="fbyP">' + st + st + st + st + st + '</div><b>點星星</b></div><div class="fbyA"><div class="fbyP">' + ic.map(function (x, i) { return '<u data-r="' + (i + 1) + '">' + img(x) + '</u>'; }).join('') + '</div><b>點 3 個理由</b></div><div class="fbyA"><div class="fbyP"><div class="fbyG">' + ringH(TM[1]) + '</div></div><b>時間到，上鎖</b></div></div><div class="fbyE">👀 ' + (o.hold ? '看大螢幕' : '時間到就結束') + '</div></div>';
      var A = el.querySelectorAll('.fbyA'), S = A[0].querySelectorAll('svg'), U = A[1].querySelectorAll('u'), f = A[2].querySelector('.fbyF'), b = A[2].querySelector('.fbyG b'), on = function (i) { [].forEach.call(A, function (e, j) { if (j === i) e.classList.add('fbzON'); e.classList.toggle('fbzAC', j === i); }); }, z = TM[0] * .58 / 5;
      at(30, function () { on(0); }); [0, 1, 2, 3, 4].forEach(function (i) { at((280 + i * 110) * z, function () { S[i].classList.add('fbzON'); }); });
      at(1350 * z, function () { on(1); }); [0, 1, 2].forEach(function (i) { at((1600 + i * 300) * z, function () { U[i].classList.add('fbzON'); }); });
      at(2800 * z, function () { on(2); f.style.strokeDashoffset = RG; }); [1, 2, 3, 4, 5].forEach(function (i) { at((2800 + i * 230) * z, function () { b.textContent = Math.round(TM[1] * (1 - i / 5)); }); }); at(4050 * z, function () { b.textContent = '🔒'; el.querySelector('.fbyE').classList.add('fbzON'); });
    }
    function find(c) { return Q[c.charAt(0)][K].filter(function (x) { return x.c === c.slice(2); })[0]; }
    function form() {
      me.st = 'f'; T1 = Date.now(); el.innerHTML = '<div class="fbyV">' + W.map(function (n, i) { return '<section class="fbyH" data-p="' + i + '"><div class="fbyT">' + (n ? '<i>' + n + '</i>' : '') + '<span' + (g[2] ? '' : ' class="fbzIM"') + ' style="background-image:url(' + (g[2] ? me.base + g[2] : pic('mic')) + ')"></span><b>' + g[0] + '</b></div><div class="fbyQ"><strong>' + Q.q.s[K] + '</strong><div class="fbyZ">' + [1, 2, 3, 4, 5].map(function (j) { return '<button type="button" data-n="' + j + '" aria-label="' + j + ' 顆星"><svg viewBox="0 0 100 96"><path d="' + STAR + '"/></svg></button>'; }).join('') + '</div></div><div class="fbyW">👆 先點星星</div><div class="fbyO"></div></section>'; }).join('') + '</div><div class="fbyC">' + ringH(TM[1]) + '</div>';
      [].forEach.call(el.querySelectorAll('.fbyH'), function (h, i) { var a = me.A[i];
        h.querySelector('.fbyZ').onclick = function (e) { var b = e.target.closest('button'), n; if (!b || me.st !== 'f') return; n = +b.getAttribute('data-n'); var was = band(a.s); a.s = n; a.t = Date.now(); [].forEach.call(h.querySelectorAll('.fbyZ button'), function (x, j) { x.classList.toggle('fbzON', j < n); }); if (band(n) !== was) { a.p = []; opts(h, a); } mark(h, a); };
        h.querySelector('.fbyO').onclick = function (e) { var b = e.target.closest('button'); if (!b || me.st !== 'f') return; var c = b.getAttribute('data-c'), i = a.p.indexOf(c); a.t = Date.now(); if (i >= 0) a.p.splice(i, 1); else { if (a.p.length > 2) a.p.pop(); a.p.push(c); } mark(h, a); };
      });
    }
    function band(n) { return !n ? '' : n > 3 ? 'y' : n < 3 ? 'z' : 'm'; }
    function opts(h, a) { var B = band(a.s), c = function (x, n) { return RS[x].split(' ').slice(0, n).map(function (q) { return x + ':' + q; }); }; a.od[B] = a.od[B] || shuf(B === 'm' ? c('y', 5).concat(c('z', 5)) : c(B, 10)); h.querySelector('.fbyO').innerHTML = a.od[B].map(function (x) { var q = find(x); return '<button type="button" data-c="' + x + '">' + img(q.i) + '<span>' + q.t + '</span></button>'; }).join(''); }
    function mark(h, a) { [].forEach.call(h.querySelectorAll('.fbyO button'), function (b) { var i = a.p.indexOf(b.getAttribute('data-c')); b.classList.toggle('fbzSE', i >= 0); if (i >= 0) b.setAttribute('data-r', i + 1); }); var w = h.querySelector('.fbyW'), ok = a.p.length === 3; w.classList.toggle('fbzOK', ok); w.textContent = ok ? '✔ 寫完了' : '為什麼？' + (a.p.length ? '再點 ' + (3 - a.p.length) + ' 個' : '點 3 個'); if (me.A.every(function (x) { return x.p.length === 3; }) && !me.fl) { me.fl = 1; if (o.full) o.full(); } }
    /* 一起上鎖 */
    function lock() {
      if (me.st === 'l' || R !== me) return; clearInterval(me.iv); tms.forEach(clearTimeout); me.st = 'l';
      me.A.forEach(function (a) { if (!a.s) return; var r = { t: Date.now(), q: 1, s: a.s, y: [], h: [], z: [], d: Math.round((a.t - T1) / 100) / 10 }; a.p.forEach(function (c) { r[c.charAt(0)].push(c.slice(2)); }); if (o.g) r.g = o.g; if (o.cls) r.c = o.cls; post(k, r); });
      el.classList.remove('fbyLo'); el.innerHTML = '<div class="fbyL"><div class="fbyK">🔒</div><div class="fbyB">時間到</div><div class="fbyE fbzON">' + (o.hold ? '👀 看大螢幕' : '謝謝你！') + '</div></div>'; if (o.onlock) o.onlock(me.out); if (!o.hold) setTimeout(function () { if (R === me) shut(1); }, window.__FBFAST ? 300 : 2200);
    }
    function tick() {
      if (R !== me) { clearInterval(me.iv); tms.forEach(clearTimeout); return; } var l = me.left(), c; if (me.st === 'i' && l <= sec) form();
      if (me.st === 'f') { c = el.querySelector('.fbyC'); c.querySelector('b').textContent = Math.max(0, Math.min(TM[1], Math.ceil(l / 1000))); c.querySelector('.fbyF').style.strokeDashoffset = RG * (1 - Math.max(0, Math.min(1, l / sec))); el.classList.toggle('fbyLo', l <= 5000); if (l <= 0) lock(); }
    }
    ['touchmove', 'gesturestart'].forEach(function (n) { el.addEventListener(n, function (e) { if (e.cancelable) e.preventDefault(); }, { passive: false }); });
    el.offsetWidth; el.classList.add('fbzON'); if (me.left() > sec + 900) notice(); me.iv = setInterval(tick, 100); tick();
    return { close: shut, el: el, lock: lock };
  }
  window.FBQ = { open: function (o) { return Q.full || window.__FBFULL ? open(o) : quick(o); }, close: shut, st: function () { return R; } };
})();
