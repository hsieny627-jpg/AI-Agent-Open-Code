/* vs/a3/me_pick2.js — 新的「選主角」：左邊三位、右邊三位，兩邊完全不一樣（2027-01-02；總清單 1-10）
   老師 2027-01-01 訊息 188-5：「左邊和右邊的主角選擇圖片太少，左邊的男女主角和右邊男女主角一模一樣，沒有區別感。」
   A3.pickMe2({host, base ＝ world1/h/ 的位置, sides:[{name,who,bot}], one ＝ 一個人一台, wait, done(sides)})
   兩個人：一人一半，各三張全身的大卡；一個人一台：整個畫面六張。點一張 ➜ 那一位放大站出來 ➜ 兩邊都好了就上場；15 秒沒有點 ➜ 自動上場。
   🔒 現在只有預覽頁 listen/2027-01-02_HERO/（網址 hr=1）才下載這個檔；正式的左右對戰還是 me_pick.js，老師說「同意」才換。
   卡片 ＝ <代號>k.webp（透明背景，從真的 3D 主角拍的，做法 world1/_hero8/）；class 一律 mep2 開頭（hf 是給 _step.js 認「現在在選主角」用的）。只寫 iOS 14 看得懂的寫法。 */
(function (A) {
  'use strict';
  var C = 0, el = A.U.el, TM = [['b26', 'b27', 'b30'], ['b28', 'b29', 'b31']],
    /* [英文, 中文, 深色, 亮色, 身體在卡片的哪裡（左 0～右 1）] */
    K = { b26: ['Ice', '冰', '#0a2463', '#3b95ff', .33], b27: ['Star', '星星', '#4b3a80', '#cbb0ff', .64], b30: ['Wind', '風', '#08432f', '#3ddc97', .61], b28: ['Fire', '火', '#6a0d1c', '#ff5b47', .62], b29: ['Sun', '太陽', '#5c2e08', '#ffbd3d', .67], b31: ['Moon', '月亮', '#45126b', '#e266ff', .40] };
  var FIN = '<svg viewBox="0 0 100 100"><path d="M24 8c6 0 10 4 11 10l5 28 1-6c1-5 5-8 10-7 4 1 6 4 6 8 2-3 5-5 9-4 5 1 7 5 6 10 2-2 5-3 8-2 5 2 6 6 5 11l-3 18c-3 14-12 22-26 22-13 0-20-5-27-15L14 62c-3-5-2-9 2-12 3-2 7-2 10 1L14 20C12 13 17 8 24 8z" fill="#ffe0bd" stroke="#17103c" stroke-width="5" stroke-linejoin="round"/></svg>';
  function css() { if (C) return; C = 1; var s = document.createElement('style'), P = 'polygon(13% 0,100% 0,87% 100%,0 100%)'; s.textContent = '.mep2{position:absolute;left:0;top:0;right:0;bottom:0;background:#05040f;color:#fff;font-family:"Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif;font-weight:900;overflow:hidden;-webkit-user-select:none;user-select:none;touch-action:manipulation;animation:mep2z .25s}' +
    '.mep2 .mep2h{position:absolute;top:0;bottom:0;overflow:hidden;background:linear-gradient(160deg,#123a8f,#070b2c 62%)}.mep2 .mep2h.r{background:linear-gradient(200deg,#8f1f22,#25060f 62%)}.mep2 .mep2h.o{background:linear-gradient(100deg,#123a8f,#0a0a26 50%,#8f1f22)}' +
    '.mep2 .mep2t{position:absolute;left:0;right:0;top:0;text-align:center;white-space:nowrap;text-shadow:0 2px 8px rgba(0,0,0,.6)}' +
    '.mep2 .mep2c{position:absolute;padding:0;border:0;margin:0;background:rgba(255,255,255,.85);cursor:pointer;touch-action:manipulation;transition:opacity .25s,transform .25s;color:#fff;font:inherit}.mep2 .mep2c:active,.mep2 .mep2c.hot{background:#FFE13A}.mep2 .mep2c.hot{transform:scale(1.04)}.mep2 .mep2c[disabled]{cursor:default}' +
    '.mep2 .mep2c,.mep2 .mep2i{-webkit-clip-path:' + P + ';clip-path:' + P + '}.mep2.w .mep2c,.mep2.w .mep2i{-webkit-clip-path:none;clip-path:none;border-radius:18px;overflow:hidden}' +
    '.mep2 .mep2i{position:absolute;left:5px;right:5px;top:5px;bottom:5px;overflow:hidden;background:radial-gradient(ellipse at 50% 42%,var(--b) 0,var(--a) 78%)}.mep2 .mep2i:after{content:"";position:absolute;left:0;right:0;bottom:0;height:34%;background:linear-gradient(rgba(4,3,14,0),rgba(4,3,14,.88))}.mep2 img{position:absolute;display:block;pointer-events:none;max-width:none}' +
    '.mep2 .mep2n{position:absolute;left:0;right:0;z-index:2;line-height:1.02;text-align:center;font-family:Andika,"Noto Sans TC",sans-serif;text-shadow:0 2px 6px #000,0 0 3px #000;pointer-events:none}.mep2 .mep2n small{display:block;font-size:.52em;line-height:1.25;color:#fff;font-family:"Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif}' +
    '.mep2 .mep2b{position:absolute;left:0;right:0;top:0;bottom:0;overflow:hidden;background:radial-gradient(ellipse at 50% 46%,var(--b) 0,var(--a) 62%,#07051a 100%);animation:mep2z .22s}.mep2 .mep2y{position:absolute;left:50%;top:46%;width:240vmax;height:240vmax;margin:-120vmax 0 0 -120vmax;background:repeating-conic-gradient(rgba(255,255,255,.13) 0 7deg,rgba(255,255,255,0) 7deg 20deg);animation:mep2r 40s linear infinite}' +
    '.mep2 .mep2b img{animation:mep2p .42s cubic-bezier(.2,1.25,.4,1)}.mep2 .mep2b .mep2n{text-align:left;right:auto}.mep2 .mep2k{display:inline-flex;align-items:center;justify-content:center;border-radius:50%;background:#FFE13A;vertical-align:middle}.mep2 .mep2k svg{width:66%;height:66%}.mep2 .mep2e{position:absolute;z-index:3;white-space:nowrap;line-height:1.2;text-shadow:0 2px 6px #000,0 0 4px #000}.mep2 .mep2w{display:block;margin-top:.35em}' +
    '.mep2 .mep2v{position:absolute;top:0;bottom:0;left:50%;width:6px;margin-left:-3px;background:#fff;z-index:4}.mep2 .mep2s{position:absolute;left:50%;z-index:5;border-radius:50%;background:#FFE13A;color:#17103c;text-align:center;box-shadow:0 0 0 5px #17103c;transition:background .2s}.mep2 .mep2s.l5{background:#FF9F2E}' +
    '.mep2 .mep2f{position:absolute;pointer-events:none;z-index:6;animation:mep2g 1.6s infinite}.mep2 .mep2f svg{width:100%;height:100%;display:block}' +
    '@keyframes mep2g{0%,100%{transform:translate(20px,24px)}45%,62%{transform:none}}@keyframes mep2z{from{opacity:0}}@keyframes mep2p{from{transform:scale(.78);opacity:.2}}@keyframes mep2r{to{transform:rotate(360deg)}}'; document.head.appendChild(s); }
  function px(e, o) { for (var k in o) e.style[k] = typeof o[k] === 'number' ? Math.round(o[k]) + 'px' : o[k]; return e; }
  function nmH(n) { return '<b>' + K[n][0] + '</b><small>' + K[n][1] + '</small>'; }
  A.pickMe2 = function (o) {
    css(); var R = el('mep2', o.host), S = o.sides, one = o.one ? 1 : 0, me = S[0].bot ? 1 : 0, dead = 0, T = [], tk = 0, d = Math.ceil((o.wait || 15000) / 1000), W, H, v, hw, t, TH, HF, BT, hot = '', bk = function (n) { return o.base + n + 'k.webp'; };
    function stop() { dead = 1; T.forEach(clearTimeout); clearInterval(tk); if (R.parentNode) R.parentNode.removeChild(R); }
    function fin() { if (dead) return; stop(); o.done(S); }
    function lat(f, ms) { T.push(setTimeout(function () { if (!dead) f(); }, ms)); }
    function all() { return S.every(function (z) { return z.ok; }); }
    /* 一張卡：x y w ht ＝ 位置；圖放大到剛好滿，身體在中間 */
    function card(h, n, x, y, w, ht) { var k = K[n], b = document.createElement('button'), i, g, ih, iw, f = Math.max(20, Math.min(w * .25, H * .11)), L = k[4] < .5; b.type = 'button'; b.className = 'mep2c'; b.setAttribute('data-n', n); b.setAttribute('aria-label', k[0] + ' ' + k[1]); h.appendChild(b); px(b, { left: x, top: y, width: w, height: ht }); b.style.setProperty('--a', k[2]); b.style.setProperty('--b', k[3]);
      i = el('mep2i', b, '<img src="' + bk(n) + '" alt=""><div class="mep2n">' + nmH(n) + '</div>'); g = i.firstChild;
      if (v && !one) { ih = ht * 2.05; iw = ih * .5625; f = Math.min(ht * .21, H * .07); px(g, { height: ih, width: iw, left: w * (L ? .60 : .40) - k[4] * iw, top: -ih * .025 }); px(i.lastChild, { bottom: 6, fontSize: f, left: L ? w * .02 : w * .52, right: L ? w * .52 : w * .02 }); }
      else { ih = Math.min(ht, w * 2.55); iw = ih * .5625; px(g, { height: ih, width: iw, left: (w - 10) * (L ? .46 : .54) - k[4] * iw, bottom: ih > ht - f * 1.2 ? ht - 10 - ih : f * .9 }); px(i.lastChild, { bottom: 5, fontSize: f }); i.lastChild.style.transform = 'translateX(-' + Math.round(w * .05) + 'px)'; }
      b.onclick = function () { var k = one ? me : h === HF[1] ? 1 : 0; if (!S[k].bot) take(k, n); }; return b; }
    /* 選好了：那一位放大，站滿自己那一半（直放 ＝ 站滿整個高度，左右可以超出去）*/
    function big(h, n, k) { var q = K[n], w = h.clientWidth, b = el('mep2b', h, '<div class="mep2y"></div><img src="' + bk(n) + '" alt=""><div class="mep2n">' + nmH(n) + '</div><div class="mep2e"><span class="mep2k"><svg viewBox="0 0 40 40"><path d="M7 21l9 9L33 10" fill="none" stroke="#17103c" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg></span>' + (all() ? '' : '<span class="mep2w">等對手<br>選好</span>') + '</div>'), ih = H * 1.03, iw = ih * .5625, f = Math.max(34, Math.min(w * .15, H * .15, 120)), c = b.children, sd = k ? 'right' : 'left'; b.style.setProperty('--a', q[2]); b.style.setProperty('--b', q[3]);
      px(c[1], { height: ih, width: iw, left: w * (k ? .44 : .56) - q[4] * iw, top: -ih * .01 }); px(c[2], { bottom: H * .03, fontSize: f }); c[2].style.left = 'auto'; c[2].style[sd] = Math.round(w * .05) + 'px'; px(c[3], { top: t * .5, fontSize: t * .82 }); c[3].style[sd] = Math.round(w * .04) + 'px'; c[3].style.textAlign = sd; px(c[3].firstChild, { width: t * 1.6, height: t * 1.6 }); }
    /* 一排卡（或三排）放進 h */
    function deal(h, L, tt, bot) { var w = h.clientWidth, n = L.length, B = [], p = Math.max(4, w * .012), i, cw, ch, y0 = TH, x, r, c, f, m, z; el('mep2t', h, tt); px(h.lastChild, { fontSize: t, lineHeight: TH });
      if (v && !one) { ch = (H - TH - p) / n - p; for (i = 0; i < n; i++) B.push(card(h, L[i], p * 1.6, TH + i * (ch + p), w - p * 3.2, ch)); }
      else { r = one && v ? 2 : 1; c = n / r; cw = (w - p * 2) / (c - (c - 1) * .115); ch = Math.min((H - TH - p * 1.5) / r - (r - 1) * p, cw * 2.75); y0 = TH + Math.max(0, (H - TH - p - r * ch - (r - 1) * p) * .4); for (i = 0; i < n; i++) { x = i % c; B.push(card(h, L[i], p + x * cw * .885, y0 + Math.floor(i / c) * (ch + p), cw, ch)); } }
      if (bot) B.forEach(function (b) { b.disabled = true; if (b.getAttribute('data-n') === hot) b.classList.add('hot'); }); else { f = el('mep2f', h, FIN); m = B[n > 3 ? (v ? 1 : 2) : 1]; z = Math.max(70, Math.min(w * .17, 120)); px(f, { width: z, height: z, left: m.offsetLeft + m.offsetWidth * (v && !one ? .29 : .5), top: m.offsetTop + m.offsetHeight * (v && !one ? .64 : .47) }); } }
    /* 整個畫面照現在的情況畫一次（平板轉方向、上面那一條晚一點才出現 ➜ 大小變了就重畫，選好的不會不見）*/
    function draw() { W = R.clientWidth; H = R.clientHeight; v = H > W; hw = one ? W : W / 2; t = Math.max(21, Math.min(hw * (one ? .05 : .072), H * .075, 56)); TH = t * 1.62; R.innerHTML = ''; HF = []; R.classList.toggle('w', v && !one);   /* 直放、兩個人 ➜ 一邊三排橫的卡（看上半身）；其他 ＝ 斜斜的全身大卡 */
      if (one && !S[me].ok) { px(HF[0] = el('mep2h hf o', R, ''), { left: 0, width: W }); deal(HF[0], TM[0].concat(TM[1]), '選你的主角', 0); }
      else { S.forEach(function (s, k) { px(HF[k] = el('mep2h hf ' + (k ? 'r' : 'l'), R, ''), { left: k ? W / 2 : 0, width: W / 2 }); }); el('mep2v', R, ''); S.forEach(function (s, k) { if (s.ok) big(HF[k], s.who, k); else if (one) { el('mep2t', HF[k], '電腦'); px(HF[k].lastChild, { fontSize: t, lineHeight: TH }); } else deal(HF[k], TM[k], s.bot ? '電腦' : (s.name ? s.name + ' ' : '') + '選主角', s.bot); }); }
      if (!all()) { var u = el('mep2s', R, '' + Math.max(0, d)), z = Math.max(40, Math.min(t * 1.5, 84)); px(u, { width: z, height: z, lineHeight: z, marginLeft: -z / 2, top: 7, fontSize: z * .56 }); if (d <= 5) u.classList.add('l5'); if (one) { u.style.left = 'auto'; u.style.right = Math.round(z * .4) + 'px'; } } }
    /* 第 k 個人選了 n */
    function take(k, n) { var s = S[k], e = S[1 - k], A2 = one && !s.bot ? TM[0].concat(TM[1]) : TM[one && !K[n] ? 0 : k]; if (s.ok || dead) return; if (!(one && s.bot) && A2.indexOf(n) < 0) n = A2[0]; s.ok = 1; s.who = n; [].forEach.call((HF[one ? 0 : k] || R).querySelectorAll('.mep2c'), function (b) { var on = b.getAttribute('data-n') === n; b.disabled = true; b.classList.toggle('hot', on); if (!on) b.style.opacity = .3; }); var f = (HF[one ? 0 : k] || R).querySelector('.mep2f'); if (f) f.parentNode.removeChild(f);
      if (one && !s.bot) lat(function () { var q = TM[TM[0].indexOf(n) >= 0 ? 1 : 0]; take(1 - k, q[Math.floor(Math.random() * 3)]); }, 900);   /* 一個人一台：電腦從另一隊選一位 */
      lat(function () { draw(); if (all()) lat(fin, 1150); }, s.bot && one ? 0 : 200); }
    draw(); S.forEach(function (s, k) { s.take = function (n) { take(k, n); }; if (s.who && !s.bot && K[s.who]) lat(function () { take(k, s.who); }, 500); else s.who = ''; });
    /* 電腦：三張輪流亮一下，停在一張 */
    S.forEach(function (s, k) { if (!s.bot || one) return; var z = Math.floor(Math.random() * 3), i = 0, go = function () { if (s.ok) return; hot = TM[k][i % 3]; [].forEach.call(HF[k].querySelectorAll('.mep2c'), function (b) { b.classList.toggle('hot', b.getAttribute('data-n') === hot); }); if (i++ >= 6 + z) { lat(function () { take(k, hot); }, 320); return; } lat(go, 110 + i * 22); }; lat(go, 900); });
    /* 倒數（0 ➜ 自動上場）；每 0.25 秒看一次畫面大小有沒有變 */
    var n4 = 0; tk = setInterval(function () { var u = R.querySelector('.mep2s'); if (R.clientWidth !== W || R.clientHeight !== H) { draw(); u = R.querySelector('.mep2s'); } if (++n4 % 4 || all()) return; d--; if (u) { u.textContent = Math.max(0, d); u.classList.toggle('l5', d <= 5); } if (d <= 0) S.forEach(function (s, k) { if (!s.ok && !(one && s.bot)) take(k, TM[k][Math.floor(Math.random() * 3)]); }); }, 250);
    return { stop: stop };
  };
  A.pickMe2.K = K; A.pickMe2.TM = TM;
})(A3);
