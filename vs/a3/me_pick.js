/* vs/a3/me_pick.js — 選自己的主角（老師 2026-12-28 訊息 131：「學生就是上半部的主角」）
   A3.pickMe({host, base ＝ world1/h/ 的位置, sides:[{name,who,bot}], done(sides)})：左右各兩張大圖，點一張就上場；已經選過的那一邊直接站好；12 秒沒有點 ➜ 自動上場。 */
(function (A) {
  'use strict';
  var C = 0, el = A.U.el, WH = ['b24', 'b25'], CK = '<svg viewBox="0 0 40 40"><path d="M7 21l9 9L33 10" fill="none" stroke="#17103c" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var FIN = '<svg viewBox="0 0 100 100"><path d="M24 8c6 0 10 4 11 10l5 28 1-6c1-5 5-8 10-7 4 1 6 4 6 8 2-3 5-5 9-4 5 1 7 5 6 10 2-2 5-3 8-2 5 2 6 6 5 11l-3 18c-3 14-12 22-26 22-13 0-20-5-27-15L14 62c-3-5-2-9 2-12 3-2 7-2 10 1L14 20C12 13 17 8 24 8z" fill="#ffe0bd" stroke="#17103c" stroke-width="5" stroke-linejoin="round"/></svg>';
  function css() { if (C) return; C = 1; var s = document.createElement('style'); s.textContent = '.mepk{position:absolute;left:0;top:0;right:0;bottom:0;display:flex;background:#070620;color:#fff;font-family:"Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif;font-weight:900;overflow:hidden;-webkit-user-select:none;user-select:none;touch-action:manipulation}' +
    '.mepk .hf{position:relative;width:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:10px;background:linear-gradient(#0c1a4a,#070a26)}.mepk .hf.r{background:linear-gradient(#43200c,#1a0a14);border-left:4px solid #fff}' +
    '.mepk h2{margin:0 0 .5em;font-size:var(--t);line-height:1.2;white-space:nowrap}.mepk .cs{display:flex;justify-content:center;width:100%}.mepk.v .cs{flex-direction:column;align-items:center}' +
    '.mepk .cd{position:relative;width:var(--w);height:var(--w);margin:0 calc(var(--w)*.04);border:5px solid rgba(255,255,255,.75);border-radius:20px;padding:0;overflow:hidden;background:#1b2150;cursor:pointer;transition:transform .28s,opacity .28s;touch-action:manipulation}.mepk.v .cd{margin:6px 0}.mepk .cd img{display:block;width:100%;height:100%;object-fit:cover;pointer-events:none}.mepk .cd:active{border-color:#FFE13A}' +
    '.mepk .cd.ok{transform:scale(1.07);border-color:#FFE13A}.mepk .cd.no{opacity:.22;transform:scale(.9)}.mepk .cd em{position:absolute;right:8px;bottom:8px;width:26%;height:26%;border-radius:50%;background:#FFE13A;display:none;align-items:center;justify-content:center}.mepk .cd.ok em{display:flex}.mepk .cd em svg{width:70%;height:70%}' +
    '.mepk .fg{position:absolute;width:88px;height:88px;pointer-events:none;z-index:3;margin:-8px 0 0 -22px;animation:mepk 1.6s infinite}.mepk .fg svg{width:100%;height:100%}@keyframes mepk{0%,100%{transform:translate(20px,24px)}45%,62%{transform:none}}'; document.head.appendChild(s); }
  A.pickMe = function (o) {
    css(); var R = el('mepk', o.host), W = R.clientWidth, H = R.clientHeight, hw = W / 2, v = H > W, S = o.sides, t = Math.max(22, Math.min(hw * .078, H * .07, 54)), w = v ? Math.min(hw * .8, (H - t * 2) * .40) : Math.min((hw - 40) * .47, H - t * 3.4), dead = 0, T = [];
    R.classList.toggle('v', v); R.style.setProperty('--t', t + 'px'); R.style.setProperty('--w', Math.round(w) + 'px');
    function fin() { if (dead) return; dead = 1; T.forEach(clearTimeout); if (R.parentNode) R.parentNode.removeChild(R); o.done(S); }
    S.forEach(function (s, k) { var h = el('hf ' + (k ? 'r' : 'l'), R, '<h2>' + (s.bot ? '電腦' : '選你的主角') + '</h2><div class="cs">' + WH.map(function (n) { return '<button class="cd" type="button" data-n="' + n + '"><img src="' + o.base + n + 'p.webp" alt=""><em>' + CK + '</em></button>'; }).join('') + '</div>'), B = [].slice.call(h.querySelectorAll('.cd')), f = null;
      function take(n) { if (s.ok || dead) return; s.ok = 1; s.who = n; if (f && f.parentNode) f.parentNode.removeChild(f); B.forEach(function (b) { b.classList.add(b.getAttribute('data-n') === n ? 'ok' : 'no'); }); if (S.every(function (z) { return z.ok; })) T.push(setTimeout(fin, 900)); }
      s.take = take; B.forEach(function (b) { b.onclick = function () { if (!s.bot) take(b.getAttribute('data-n')); }; });
      if (!s.bot && !s.who) { f = el('fg', h, FIN); var r = B[0].getBoundingClientRect(), q = h.getBoundingClientRect(); f.style.left = r.left - q.left + r.width * .5 + 'px'; f.style.top = r.top - q.top + r.height * .6 + 'px'; } });
    S.forEach(function (s, k) { if (s.who) T.push(setTimeout(function () { s.take(s.who); }, 500)); else if (s.bot) T.push(setTimeout(function () { var a = S[1 - k]; s.take(a && a.who === 'b25' ? 'b24' : 'b25'); }, 1500)); else T.push(setTimeout(function () { s.take(WH[k]); }, o.wait || 12000)); });
    return { stop: function () { dead = 1; T.forEach(clearTimeout); if (R.parentNode) R.parentNode.removeChild(R); } };
  };
})(A3);
