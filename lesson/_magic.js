/* lesson/_magic.js — 🪄 魔法 變身 秀（字卡 引擎 type:'show'、fn:'doq'）
 * 2026-12-05 第七十二次 1(10)：老師「You have a dog. ➜ Do you have a dog? 必須 是 最 好玩 最 有趣 的 變身 學習 動畫，
 *   讓 學生 一看 就 秒懂，並且 永生 不忘。」
 * 一幕 一件 事（每 一幕 上面 一句 大字）：
 *   ① 直述句 一個 字 一個 字 跳 出來＋唸（字 正下方 中文）
 *   ② 🎩 魔術帽 抖一抖、冒 星星 ➜ 金色 Do 跳 出來（唸 Do）
 *   ③ Do 飛 到 最 前面，其他 字 往 右 讓位（彈 一下）
 *   ④ 大寫 Y 變 小寫 y（Y 先 放大 ➜ 縮小 ➜ 變 y）
 *   ⑤ 句點 轉 一圈 變成 問號
 *   ⑥ 🪞 鏡子 規則：Do 下面 的「嗎」飛 到 中文 句子 最 後面（英文 Do 在 最 前面 ＝ 中文 嗎 在 最 後面）
 *   ⑦ 唸 問句，句尾 ↗ 聲音 往 上
 *   ⑧ 一行 魔法 公式（Do ＋ 句子 ＋ ？ ＝ … 嗎？）
 *   按鈕：〔🔁 再 變 一次〕〔🐢 慢慢 變〕＋ 換 寵物（🐶🐱🐦🐰🐢，fish 的 a ＝ 一條 所以 不 放）
 * 字 都 是 .tk[data-w]（.en）＝ 右上角〔雙語注音〕〔KK〕〔IPA〕照樣 會 換（lesson/_cardzy.js）。
 * 用法：頁面 </body> 前 塞 MAGIC.HTML、CSS += MAGIC.CSS；卡片 { type:'show', fn:'doq', pets:[[en,zh,svg],…], lines:[…] }
 */
const CSS =
  '.mq{position:relative;display:flex;flex-direction:column;align-items:center;gap:clamp(8px,1.6vh,18px);width:100%;padding:0}' +
  '.mqcap{min-height:1.3em;font-size:clamp(26px,4.2vh,42px);font-weight:900;color:#3A2600;background:#FFE14A;border-radius:.6em;padding:.05em .6em;box-shadow:0 0 .4em rgba(255,225,74,.45);text-align:center;line-height:1.25;transition:opacity .25s,transform .25s}' +
  '.mqcap.go{animation:mqCap .45s cubic-bezier(.3,1.6,.5,1)}@keyframes mqCap{0%{opacity:0;transform:translateY(.4em) scale(.85)}100%{opacity:1;transform:none}}' +
  '.mqst{position:relative;width:100%;display:flex;align-items:center;justify-content:center;padding-top:clamp(10px,2.4vh,30px)}' +
  '.mqrow{display:flex;align-items:flex-start;justify-content:center;gap:clamp(10px,1.6vw,26px);position:relative;z-index:2}' +
  '.mt{display:flex;flex-direction:column;align-items:center;will-change:transform}' +
  '.mt .tk{display:inline-flex!important;flex-direction:column;align-items:center;margin:0!important;transform:none}' +
  '.mt .tk .en{font-size:clamp(48px,9vh,96px);font-weight:900;line-height:1.05;color:#fff;white-space:nowrap}' +
  '.mt .tk.wp .en{color:#5A0A44}' + /* 主詞 you ＝ Word 粉紅 底（跟 其他 卡 一樣），字 用 深 紫 才 看得 清楚 */
  '.mt .tk .zh,.mt .tk .ic{display:none!important}' +
  '.mt .mz{white-space:nowrap;font-style:normal;font-size:clamp(28px,4.6vh,46px);font-weight:900;color:#DCEAF7;margin-top:.12em;min-height:1.2em;transition:transform .2s,color .2s,text-shadow .2s}' +
  '.mt.pn{margin-left:calc(-1 * clamp(8px,1.3vw,22px))}.mt.pn .tk .en{color:#FFE14A}.mt.pn .mz{visibility:hidden}' +
  '.mt.in{animation:mqDrop .55s cubic-bezier(.3,1.7,.5,1) both}@keyframes mqDrop{0%{opacity:0;transform:translateY(-1.4em) scale(.6)}100%{opacity:1;transform:none}}' +
  '.mt.hid{opacity:0}' +
  '.mt .tk.spk .en{transform:scale(1.14);filter:brightness(1.3);text-shadow:0 0 .25em rgba(255,255,255,.55)}' +
  '.mt .tk .en{transition:transform .16s,filter .16s}' +
  '.mt.gold .tk .en{color:#3A2600;background:linear-gradient(180deg,#FFF2A8,#FFD23F 60%,#F5B300);border-radius:.18em;padding:0 .16em;box-shadow:0 0 .3em rgba(255,210,63,.85),inset 0 -.06em 0 rgba(0,0,0,.18)}' +
  '.mt.gold .mz{color:#FFE14A}' +
  '.mt.land{animation:mqLand .5s ease-out}@keyframes mqLand{0%{transform:scale(1.25,.75)}45%{transform:scale(.9,1.12)}100%{transform:none}}' +
  '.mqpet{width:clamp(56px,7.5vh,90px);height:auto;margin-top:.05em;border-radius:.3em}' +
  '.mqhat{position:absolute;left:4%;top:-2%;font-size:clamp(70px,13vh,130px);line-height:1;opacity:0;transform:scale(.3) rotate(-20deg);transition:opacity .35s,transform .45s cubic-bezier(.3,1.6,.5,1);z-index:3;filter:drop-shadow(0 .06em .1em rgba(0,0,0,.45))}' +
  '.mqhat.on{opacity:1;transform:none}.mqhat.shake{animation:mqShake .5s ease-in-out 2}@keyframes mqShake{25%{transform:rotate(-14deg)}75%{transform:rotate(14deg)}}' +
  '.mqhat.bye{opacity:0;transform:scale(.4) translateY(-1em)}' +
  '.mqsp{position:absolute;z-index:4;font-size:clamp(28px,5vh,52px);pointer-events:none;animation:mqSp .9s ease-out forwards}@keyframes mqSp{0%{opacity:1;transform:translate(0,0) scale(.4)}100%{opacity:0;transform:translate(var(--dx),var(--dy)) scale(1.3) rotate(160deg)}}' +
  '.mqlab{position:absolute;z-index:5;left:50%;bottom:100%;transform:translateX(-50%);white-space:nowrap;font-size:clamp(22px,3.6vh,36px);font-weight:900;color:#3A2600;background:#FFE14A;border-radius:.5em;padding:.06em .5em;animation:mqCap .45s cubic-bezier(.3,1.6,.5,1)}' +
  '.mqcp{display:inline-block;color:#FF5A5A}.mqcp.big{animation:mqBig .7s ease-in-out forwards}@keyframes mqBig{0%{transform:scale(1)}40%{transform:scale(1.6);text-shadow:0 0 .3em #FF5A5A}100%{transform:scale(.15);opacity:0}}' +
  '.mqcp.sm{color:#7CF0A0;animation:mqSm .5s cubic-bezier(.3,1.8,.5,1)}@keyframes mqSm{0%{transform:scale(0)}100%{transform:none}}' +
  '.mt.spin .tk .en{animation:mqSpin .7s ease-in forwards}@keyframes mqSpin{100%{transform:rotate(720deg) scale(0);opacity:0}}' +
  '.mt.pop .tk .en{animation:mqPop .6s cubic-bezier(.3,1.9,.5,1)}@keyframes mqPop{0%{transform:scale(0) rotate(-90deg)}100%{transform:none}}' +
  '.mqzh{display:flex;gap:.42em;align-items:center;justify-content:center;font-size:clamp(34px,6vh,60px);font-weight:900;color:#fff;min-height:1.3em;position:relative;z-index:2}' +
  '.mqzh span{transition:transform .2s,color .2s}.mqzh .ma{color:#FFE14A;text-shadow:0 0 .3em rgba(255,225,74,.8)}.mqzh .ma.in{animation:mqLand .5s ease-out}' +
  '.mqfly{position:fixed;z-index:60;font-size:clamp(34px,6vh,60px);font-weight:900;color:#FFE14A;text-shadow:0 0 .35em rgba(255,225,74,.9);pointer-events:none;transition:left 1.1s cubic-bezier(.45,0,.4,1),top 1.1s cubic-bezier(.3,-.9,.5,1)}' +
  '.mqmir{position:absolute;inset:auto 0 -2px 0;height:0;z-index:1}' +
  '.mt.pn{position:relative}.mqrise{position:absolute;left:85%;top:-.1em;font-size:clamp(56px,10vh,100px);font-weight:900;color:#7CF0A0;opacity:0;transform:translate(-.3em,.3em) scale(.5);transition:opacity .3s,transform .6s cubic-bezier(.3,1.6,.5,1)}.mqrise.on{opacity:1;transform:none}@media (orientation:portrait){.mqrise{left:auto;right:0;top:-1.05em}}' +
  '.mqfx{font-size:clamp(24px,4vh,40px);font-weight:900;color:#3A2600;background:linear-gradient(180deg,#FFF2A8,#FFD23F);border-radius:.6em;padding:.12em .7em;visibility:hidden;text-align:center;white-space:nowrap}.mqfx.on{visibility:visible;animation:mqCap .5s cubic-bezier(.3,1.6,.5,1)}' +
  '.mqfx b{color:#8A4B00}' +
  '.mqbar{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;align-items:center}' +
  '.mqbar button{min-height:56px;padding:4px 20px;border-radius:16px;border:3px solid #6F86A6;background:#22324A;color:#fff;font-family:inherit;font-weight:900;font-size:clamp(22px,3.2vh,30px);line-height:1.1;cursor:pointer}' +
  '.mqbar button.on{background:#FFD24A;color:#3A2600;border-color:#FFD24A}' +
  '.mqbar .mqp{min-width:60px;padding:2px 8px;font-size:clamp(28px,4vh,38px)}' +
  'body.reduce .mt.in,body.reduce .mt.land{animation:none}';

/* 網頁 上 跑 的 程式（字串）*/
const JS = function () {
  window.SHOW = window.SHOW || {};
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); };
  SHOW.doq = function (box, c, api) {
    var P = c.pets, pk = c._pet || 0, slow = c._slow ? 1.7 : 1, pet = P[pk];
    var M = pet[2] || '一隻', ST = 'You have a ' + pet[0] + '.', QU = 'Do you have a ' + pet[0] + '?';
    var W = function (f, ms) { api.T(f, Math.round(ms * slow)); };
    var tile = function (en, zh, cls, inner) {
      return '<span class="mt hid ' + (cls || '') + '"><span class="tk' + (/^you$/i.test(en) ? ' wp' : '') + '" data-w="' + esc(en) + '"><span class="en">' + (inner || esc(en)) + '</span><span class="zh"></span><span class="ic"></span></span><i class="mz">' + (zh || '') + '</i></span>';
    };
    box.innerHTML = '<div class="mq">' +
      '<div class="mqst"><div class="mqhat" id="mqhat">🎩</div><div class="mqrow" id="mqrow">' +
      tile('You', '你', '', '<span class="mqcp lo" id="mqY">Y</span>ou') + tile('have', '養') + tile('a', P[pk][2] || '一隻') +
      tile(pet[0], pet[1], 'pet') + tile('.', '', 'pn') + '</div></div>' +
      '<div class="mqzh" id="mqzh"></div><div class="mqcap" id="mqcap"></div><div class="mqfx" id="mqfx"></div>' +
      '<div class="mqbar"><button id="mqAg">🔁 再 變 一次</button><button id="mqSl"' + (c._slow ? ' class="on"' : '') + '>🐢 慢慢 變</button>' +
      P.map(function (p, n) { return '<button class="mqp' + (n === pk ? ' on' : '') + '" data-n="' + n + '" title="' + esc(p[0]) + '">' + p[3] + '</button>'; }).join('') + '</div></div>';
    var $ = function (id) { return document.getElementById(id); }, row = $('mqrow'), cap = $('mqcap'), zh = $('mqzh');
    row.lastChild.insertAdjacentHTML('beforeend', '<span class="mqrise" id="mqrise">↗</span>');
    var petT = row.querySelector('.mt.pet .mz'); if (petT && pet[4]) petT.insertAdjacentHTML('afterend', pet[4].replace('<svg ', '<svg class="mqpet" '));
    var capS = function (s) { cap.style.visibility = ''; cap.classList.remove('go'); void cap.offsetWidth; cap.innerHTML = s; cap.classList.add('go'); };
    var tiles = function () { return [].slice.call(row.children); };
    var say = function (txt, els, done) {
      var ok = 0, fin = function () { if (ok) return; ok = 1; [].forEach.call(row.querySelectorAll('.spk'), function (x) { x.classList.remove('spk'); }); if (done) done(); };
      try { window.say(txt, null, { done: fin, hl: function (k) { [].forEach.call(row.querySelectorAll('.spk'), function (x) { x.classList.remove('spk'); }); if (els && k >= 0 && els[k]) els[k].classList.add('spk'); } }); } catch (e) { fin(); }
      api.T(fin, 6000);
    };
    var words = function () { return tiles().filter(function (m) { return !m.classList.contains('pn'); }).map(function (m) { return m.querySelector('.tk'); }); };
    var spark = function (el, n) { var r = el.getBoundingClientRect(), b = box.getBoundingClientRect();
      for (var k = 0; k < (n || 8); k++) { var s = document.createElement('span'); s.className = 'mqsp'; s.textContent = k % 2 ? '✨' : '⭐';
        var a = Math.PI * 2 * k / (n || 8); s.style.left = (r.left - b.left + r.width / 2 - 16) + 'px'; s.style.top = (r.top - b.top + r.height / 2 - 16) + 'px';
        s.style.setProperty('--dx', Math.round(Math.cos(a) * 120) + 'px'); s.style.setProperty('--dy', Math.round(Math.sin(a) * 90) + 'px');
        box.firstChild.appendChild(s); (function (s) { setTimeout(function () { if (s.parentNode) s.parentNode.removeChild(s); }, 1000); })(s); } };
    var zhSet = function (arr) { zh.innerHTML = arr.map(function (x) { return '<span' + (x[1] ? ' class="' + x[1] + '"' : '') + '>' + x[0] + '</span>'; }).join(''); };
    var steps = [
      /* ① 直述句 */
      function (n) { capS('👀 直述句：你 養 ' + M + ' ' + pet[1] + '。'); var ts = tiles(), k = 0;
        (function one() { if (k >= ts.length) { zh.style.visibility = ''; W(function () { say(ST, words(), function () { W(n, 500); }); }, 250); return; }
          ts[k].classList.remove('hid'); ts[k].classList.add('in'); k++; W(one, 230); })(); },
      /* ② 魔術帽 變出 Do */
      function (n) { capS('🎩 魔術帽 變出 Do！'); var h = $('mqhat'); h.classList.add('on');
        W(function () { h.classList.add('shake'); }, 450);
        W(function () { spark(h, 10); var d = document.createElement('span'); d.innerHTML = tile('Do', '嗎', 'gold'); d = d.firstChild; d.id = 'mqDo';
          d.style.position = 'absolute'; d.style.zIndex = 4; var hr = h.getBoundingClientRect(), sr = h.parentNode.getBoundingClientRect();
          d.style.left = (hr.left - sr.left + hr.width * .1) + 'px'; d.style.top = (hr.top - sr.top - hr.height * .2) + 'px'; h.parentNode.appendChild(d);
          d.classList.remove('hid'); d.classList.add('in'); W(function () { say('Do', [d.querySelector('.tk')], function () { W(n, 350); }); }, 450); }, 1500); },
      /* ③ Do 飛 到 最 前面 */
      function (n) { capS('⬅ Do 跳到 最 前面！'); tiles().forEach(function (m) { m.classList.remove('in'); }); var d = $('mqDo'), ts = tiles(), old = ts.map(function (m) { return m.getBoundingClientRect(); }), od = d.getBoundingClientRect();
        d.parentNode.removeChild(d); d.style.position = ''; d.style.left = d.style.top = ''; d.classList.remove('in'); row.insertBefore(d, row.firstChild);
        ts.forEach(function (m, k) { var r = m.getBoundingClientRect(); m.style.transition = 'none'; m.style.transform = 'translate(' + (old[k].left - r.left) + 'px,0)'; });
        var nr = d.getBoundingClientRect(); d.style.transition = 'none'; d.style.transform = 'translate(' + (od.left - nr.left) + 'px,' + (od.top - nr.top) + 'px)';
        void row.offsetWidth; var tr = 'transform ' + (0.9 * slow) + 's cubic-bezier(.3,1.45,.5,1)';
        ts.forEach(function (m) { m.style.transition = tr; m.style.transform = ''; }); d.style.transition = tr; d.style.transform = '';
        $('mqhat').classList.add('bye');
        W(function () { d.classList.add('land'); spark(d, 6); W(n, 700); }, 950); },
      /* ④ Y ➜ y */
      function (n) { capS('🔡 大寫 Y 變 小寫 y'); var y = $('mqY'), you = y.parentNode.parentNode.parentNode;
        you.insertAdjacentHTML('afterbegin', '<span class="mqlab" id="mqLab">Y ➜ y</span>'); you.style.position = 'relative'; y.classList.add('big');
        W(function () { var en = y.parentNode; en.innerHTML = '<span class="mqcp sm lo">y</span>ou'; en.parentNode.setAttribute('data-w', 'you'); spark(en, 6);
          W(function () { en.innerHTML = 'you'; var l = $('mqLab'); if (l) l.parentNode.removeChild(l); W(n, 300); }, 1100); }, 750); },
      /* ⑤ 。➜ ？ */
      function (n) { capS('🔄 句點 . 變成 問號 ?'); var p = row.querySelector('.mt.pn'); p.classList.add('spin');
        W(function () { p.classList.remove('spin'); var en = p.querySelector('.en'); en.textContent = '?'; p.querySelector('.tk').setAttribute('data-w', '?'); p.classList.add('pop'); spark(p, 8); W(n, 900); }, 720); },
      /* ⑥ 🪞 Do 在 最 前面 ＝ 嗎 在 最 後面 */
      function (n) { capS('🪞 Do 在 最 前面 ＝ 嗎 在 最 後面'); var d = $('mqDo'), mz = d.querySelector('.mz'); mz.style.transform = 'scale(1.4)'; mz.style.textShadow = '0 0 .3em #FFE14A';
        W(function () { var f = document.createElement('span'); f.className = 'mqfly'; f.textContent = '嗎'; var r = mz.getBoundingClientRect(); f.style.left = r.left + 'px'; f.style.top = r.top + 'px'; document.body.appendChild(f);
          var dot = zh.lastChild, ma = document.createElement('span'); ma.className = 'ma'; ma.textContent = '嗎'; ma.style.visibility = 'hidden'; zh.insertBefore(ma, dot); dot.textContent = '？';
          var tr = ma.getBoundingClientRect(); void f.offsetWidth; f.style.left = tr.left + 'px'; f.style.top = tr.top + 'px';
          api.T(function () { if (f.parentNode) f.parentNode.removeChild(f); }, 1400 * slow + 400);
          W(function () { if (f.parentNode) f.parentNode.removeChild(f); ma.style.visibility = ''; ma.classList.add('in'); mz.style.transform = ''; spark(ma, 6); W(n, 1200); }, 1200); }, 500); },
      /* ⑦ 唸 問句 ↗ */
      function (n) { capS('↗ 問句：聲音 往 上！'); $('mqrise').classList.add('on');
        say(QU, words(), function () { W(n, 400); }); },
      /* ⑧ 魔法 公式 */
      function (n) { capS('🪄 變身 成功！'); var fx = $('mqfx'); fx.innerHTML = '🪄 <b>Do</b> ＋ 句子 ＋ <b>?</b>　＝　句子 ＋ <b>嗎？</b>'; fx.classList.add('on'); n(); }
    ];
    var k = 0, go = function () { if (k >= steps.length) { if (c._done) { var f = c._done; c._done = null; f(); } return; } steps[k++](go); };
    $('mqAg').onclick = function () { if (window.sayStop) sayStop(); c._restart(); };
    $('mqSl').onclick = function () { c._slow = !c._slow; if (window.sayStop) sayStop(); c._restart(); };
    [].forEach.call(box.querySelectorAll('.mqp'), function (b) { b.onclick = function () { c._pet = +b.getAttribute('data-n'); if (window.sayStop) sayStop(); c._restart(); }; });
    zhSet([['你'], ['養'], [M], [pet[1]], ['。']]); zh.style.visibility = 'hidden'; cap.innerHTML = '&nbsp;'; cap.style.visibility = 'hidden';
    /* 先 放 一個 看不見 的 Do 量 寬度（變身 以後 句子 變長，一開始 就 縮好，動畫 中間 不 跳）*/
    row.insertAdjacentHTML('afterbegin', tile('Do', '嗎', 'gold ghost')); if (api.fit) api.fit(); row.removeChild(row.firstChild);
    W(go, 350);
  };
};
module.exports = { CSS, HTML: '<script>/* 🪄 lesson/_magic.js */\n(' + JS.toString() + ')();</script>' };
