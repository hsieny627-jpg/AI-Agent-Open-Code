/* lesson/_sstruct.js — 🧩 句子 結構 的 秘密（字卡 引擎 type:'show'、fn:'sst'）
 * 2026-12-07 第七十九次 老師 第 5 點（g4l34/teach #t0 新 主題）：
 *   ① 主詞 ＋ 動詞：I eat. ／ I sleep. ／ I study. ／ I talk.
 *   ② I am.（我 是。）不 完整 ➜ I am Ken.（＝ I’m Ken.）、I am ten.（＝ I’m ten years old.）、I am in the bedroom.
 *   ③ be 動詞（am is are）也 算 動詞
 *   ④ I sleep. 完整 ➜ I am sleeping in the bedroom.（＝ I’m sleeping in the bedroom.）
 *   ⑤ 動詞 是 am 還是 sleeping？➜ am ＝ 幫手 動詞（助動詞），sleeping ＝ 主要 動詞，am sleeping 一起 ＝ 動詞 片語
 * 每 一張 卡 一件 事；上面 一句 大字；字 正下方 中文；字 上面 角色 標籤（主詞 金、動詞 綠、幫手 動詞 天藍、補充 紫）。
 * 互動：〔👆 你 來 找 動詞〕點 字 ＝ 對 ✅／錯 說 為什麼；② 點 拼圖 塊 ＝ 放 進 空格；⑤ 三選一。
 * 字 都 是 .tk[data-w]（.en）＝ 右上角〔雙語注音〕〔KK〕〔IPA〕照樣 會 換（lesson/_cardzy.js）；平常 點 字 ＝ 秒懂 頁（找 動詞 時 不 開）。
 * 用法：CSS += SST.CSS、</body> 前 塞 SST.HTML；卡片 { type:'show', fn:'sst', sst:'a'…'e', says:[…] } */
const CSS =
  '.ss{display:flex;flex-direction:column;align-items:center;gap:clamp(8px,1.5vh,16px);width:100%}' +
  '.sscap{min-height:1.3em;font-size:clamp(24px,min(4.8vh,3.9vw),48px);font-weight:900;color:#3A2600;background:#FFE14A;border-radius:.6em;padding:.05em .6em;text-align:center;line-height:1.25;box-shadow:0 0 .4em rgba(255,225,74,.45)}' +
  '.sscap.go{animation:ssCap .45s cubic-bezier(.3,1.6,.5,1)}@keyframes ssCap{0%{opacity:0;transform:translateY(.4em) scale(.85)}100%{opacity:1;transform:none}}' +
  '.ssrow{display:flex;align-items:flex-end;justify-content:center;gap:clamp(10px,1.6vw,26px);flex-wrap:nowrap;position:relative;padding-top:3.3em}' +
  '.sw{display:flex;flex-direction:column;align-items:center;position:relative;transition:transform .5s cubic-bezier(.3,1.5,.5,1),opacity .35s}' +
  '.sw .tk{display:inline-flex!important;flex-direction:column;align-items:center;margin:0!important;transform:none}' +
  '.sw .tk .en{font-size:clamp(52px,10vh,112px);font-weight:900;line-height:1.05;color:#fff;white-space:nowrap;transition:transform .16s,filter .16s}' +
  '.sw .tk .zh,.sw .tk .ic{display:none!important}' +
  '.sw .sz{font-style:normal;white-space:nowrap;font-size:clamp(30px,5.2vh,52px);font-weight:900;color:#DCEAF7;margin-top:.1em;min-height:1.2em}' +
  '.sw.pn{margin-left:calc(-1 * clamp(10px,1.6vw,26px))}.sw.pn .sz{visibility:hidden}.sw.pn .tk .en{margin-left:-.06em;padding:0!important}.sw:has(+.sw.pn) .tk .en{padding-right:.02em!important}' +
  '.sw.hid{opacity:0;transform:translateY(-.8em) scale(.7)}' +
  '.sw .tk.spk .en{transform:scale(1.14);filter:brightness(1.3);text-shadow:0 0 .25em rgba(255,255,255,.6)}' +
  /* 2026-12-13 第一百一十三次 第 9 點：主詞 ＝ 金黃 底框、一般 動詞 ＝ 紅 底框、be 動詞 ＝ 玫瑰 紅（接近 紅、但 一看 就 不同）*/
  '.sw.r-s .tk .en,.sw.r-v .tk .en,.sw.r-b .tk .en{border-radius:.16em;padding:0 .14em;box-shadow:0 0 0 .05em #fff,0 0 .3em rgba(255,255,255,.25)}.sw.r-s .tk .en{background:#FFD84A;color:#2A1D00}.sw.r-v .tk .en{background:#E0283C;color:#fff}.sw.r-b .tk .en{background:#C2185B;color:#fff;box-shadow:0 0 0 .05em #FFB3D1,0 0 .3em rgba(255,120,180,.45)}.sw.r-f .tk .en{background:#2E9E4A;color:#fff;border-radius:.16em;padding:0 .14em;box-shadow:0 0 0 .05em #fff}.sw.r-h .tk .en{color:#7FDBFF}.sw.r-x .tk .en{color:#D9C8FF}' +
  '.ssb{position:absolute;bottom:100%;left:50%;transform:translateX(-50%) scale(0);white-space:nowrap;font-size:clamp(22px,3.6vh,36px);font-weight:900;border-radius:.6em;padding:.05em .55em;transition:transform .45s cubic-bezier(.3,1.7,.5,1);color:#1B1300}' +
  '.ssb.lo{bottom:calc(100% + 1.45em)}.ssb.on{transform:translateX(-50%) scale(1)}.ssb.x{left:0;transform:scale(0);transform-origin:left bottom}.ssb.x.on{transform:scale(1)}.ssb.s{background:#FFD84A}.ssb.v{background:#E0283C;color:#fff}.ssb.b{background:#C2185B;color:#fff}.ssb.f{background:#2E9E4A;color:#fff}.ssb.h{background:#7FDBFF}.ssb.x{background:#D9C8FF}' +
  '.ssgap{display:inline-flex;align-items:center;justify-content:center;min-width:3.2em;height:1.1em;font-size:clamp(44px,8.4vh,90px);border:.06em dashed #FFE14A;border-radius:.2em;color:#FFE14A;font-weight:900;animation:ssGap 1.1s ease-in-out infinite}' +
  '@keyframes ssGap{50%{box-shadow:0 0 .35em #FFE14A;background:rgba(255,225,74,.12)}}' +
  '.ssq{font-size:clamp(60px,12vh,120px);line-height:1;color:#FF7A7A;font-weight:900;animation:ssShk .5s ease-in-out 3}@keyframes ssShk{25%{transform:rotate(-12deg)}75%{transform:rotate(12deg)}}' +
  '.sseq{font-size:clamp(20px,min(4.4vh,3.3vw),46px);font-weight:900;color:#fff;text-align:center;line-height:1.3;min-height:2.6em;visibility:hidden}.sseq.on{visibility:visible;animation:ssCap .5s cubic-bezier(.3,1.6,.5,1)}' +
  '.ss.noeq .sseq{display:none}.sseq .ssap{color:#FF5A5A}.sseq .ssma{color:#7CF0A0}' +
  '.ssok{font-size:clamp(22px,min(4.4vh,3.6vw),44px);font-weight:900;color:#0B3A1C;background:#7CF0A0;border-radius:.6em;padding:.05em .6em;visibility:hidden}.ssok.on{visibility:visible;animation:ssStamp .55s cubic-bezier(.3,1.9,.5,1)}' +
  '.ssok.no{background:#FF9A9A;color:#4A0000}@keyframes ssStamp{0%{transform:scale(2.4) rotate(-12deg);opacity:0}100%{transform:none;opacity:1}}' +
  '.ssfx{font-size:clamp(19px,min(3.6vh,3vw),36px);font-weight:900;color:#3A2600;background:linear-gradient(180deg,#FFF2A8,#FFD23F);border-radius:.6em;padding:.12em .7em;visibility:hidden;text-align:center;line-height:1.35}.ssfx.on{visibility:visible;animation:ssCap .5s cubic-bezier(.3,1.6,.5,1)}' +
  '.ssfx b{color:#8A4B00}.ssfx .ssgs{color:#7A5A00;background:#FFD84A;border-radius:.3em;padding:0 .2em}.ssfx .ssgv{color:#fff;background:#E0283C;border-radius:.3em;padding:0 .2em}.ssfx .ssgb{color:#fff;background:#C2185B;border-radius:.3em;padding:0 .2em}.ssfx .ssgh{color:#06607A}.ssfx .ssgf{color:#fff;background:#2E9E4A;border-radius:.3em;padding:0 .2em}' +
  '.ssbar{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;align-items:center}' +
  '.ssbar button{min-height:56px;padding:4px 18px;border-radius:16px;border:3px solid #6F86A6;background:#22324A;color:#fff;font-family:inherit;font-weight:900;font-size:clamp(20px,3vh,28px);line-height:1.1;cursor:pointer}' +
  '.ssbar button.on{background:#FFD24A;color:#3A2600;border-color:#FFD24A}.ssbar button.pc{background:#3B2A66;border-color:#B79CFF}.ssbar button.pc.used{opacity:.4}' +
  '.ss.hhc{gap:clamp(4px,1vh,10px)}.ss.hhc .ssrow{padding-top:2.4em}.ss.hhc .ssb.lo{bottom:100%}.ss.hhc .ssrow{padding-top:2.6em}.ss.hhc .sw .tk .en{font-size:clamp(44px,8.6vh,96px)}.ss.hhc .ssok:empty{min-height:0;height:0}' +
  '.ssbar.hh{flex-wrap:wrap;gap:6px;max-width:calc(100% - 150px);margin:0 auto}@media (min-aspect-ratio:1/1){.ssbar.hh{flex-wrap:nowrap;max-width:calc(100% - 270px)}.ssbar.hh button{font-size:clamp(16px,min(2.6vh,1.55vw),23px)!important;padding:2px 7px!important}}.ssbar.hh button{min-height:50px;padding:2px 10px;font-size:clamp(17px,min(2.6vh,1.9vw),26px);white-space:nowrap}' +
  '.ssbar button.ok{background:#1F7A3A;border-color:#7CF0A0}.ssbar button.no{background:#7A1F1F;border-color:#FF9A9A}' +
  '.ss.find .sw{cursor:pointer}.ss.find .sw .tk .en{outline:.05em dashed rgba(255,255,255,.45);border-radius:.15em}' +
  '.sw.bad{animation:ssShk .4s ease-in-out 2}' +
  '.ssbr{position:relative;height:0;width:100%}.ssbrk{position:absolute;top:.1em;height:.5em;border:.12em solid #FFE14A;border-top:0;border-radius:0 0 .4em .4em;transition:opacity .4s;opacity:0}.ssbrk.on{opacity:1}' +
  '.ssing{color:#FFE14A;display:inline-block;box-shadow:inset 0 0 0 .05em #5ED3C6;border-radius:.12em;padding:0 .04em}.ssing.in{animation:ssCap .5s cubic-bezier(.3,1.6,.5,1)}' +
  'body.reduce .sw,body.reduce .ssb{transition:none}';

const JS = function () {
  window.SHOW = window.SHOW || {};
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); };
  /* 一個 字 ＝ 一格：英文（.tk[data-w]）＋正下方 中文；role ＝ s 主詞／v 動詞／h 幫手 動詞／x 補充 */
  var tile = function (w) { var en = w[0], zh = w[1] || '', pn = /^[.?!]$/.test(en);
    return '<span class="sw hid' + (pn ? ' pn' : '') + '" data-r="' + (w[2] || '') + '"><span class="ssb"></span><span class="tk" data-w="' + esc(en) + '"><span class="en">' + (w[3] || esc(en)) + '</span><span class="zh"></span><span class="ic"></span></span><i class="sz">' + esc(zh) + '</i></span>'; };
  var ROLE = { f: '🦶 腳', s: '🙂 主詞', v: '❤ 動詞', h: '🤝 幫手 動詞', x: '📍 在 哪裡', b: '❤ be 動詞' };   /* 標籤 短 一點，不 互相 蓋住 */
  var VERB = [['eat', '吃'], ['sleep', '睡覺'], ['study', '讀書'], ['talk', '說話']];
  SHOW.sst = function (box, c, api) {
    /* 世代 號碼：重 演、換 一張、按 互動 按鈕 ＝ 舊 的 計時 全部 作廢（不然 兩段 動畫 搶 同 一排 字）*/
    c._gen = (c._gen || 0) + 1;
    var slow = c._slow ? 1.7 : 1, W = function (f, ms) { var g = c._gen; api.T(function () { if (g === c._gen && document.body.contains(box.firstChild)) f(); }, Math.round(ms * slow)); };
    var $ = function (id) { return document.getElementById(id); };
    var bar = '<div class="ssbar" id="ssbar"></div><div class="ssbar"><button id="ssAg">🔁 再 一次</button><button id="ssSl"' + (c._slow ? ' class="on"' : '') + '>🐢 慢慢 來</button></div>';
    box.innerHTML = '<div class="ss" id="ss"><div class="sscap" id="sscap">&nbsp;</div><div class="ssrow" id="ssrow"></div><div class="ssbr" id="ssbr"></div><div class="ssok" id="ssok">&nbsp;</div><div class="sseq" id="sseq">&nbsp;</div><div class="ssfx" id="ssfx">&nbsp;</div>' + bar + '</div>';
    var row = $('ssrow'), cap = $('sscap'), ok = $('ssok'), eq = $('sseq'), fx = $('ssfx'), sb = $('ssbar'), ss = $('ss');
    var capS = function (s) { cap.classList.remove('go'); void cap.offsetWidth; cap.innerHTML = s; cap.classList.add('go'); };
    /* 放得下：一排 字 太 寬 ＝ 這 一排 等比 縮小；整個 太 高 ＝ 整個 縮小（引擎 的 fit 量不到 置中 往 兩邊 長 的 一排）*/
    var ssFit = function () { if (!ss) return; ss.style.zoom = ''; row.style.zoom = ''; var cd = box.closest('#card') || box.parentNode, cs = getComputedStyle(cd);
      var aw = cd.clientWidth - parseFloat(cs.paddingLeft || 0) - parseFloat(cs.paddingRight || 0) - 16, ts = [].slice.call(row.children), gp = parseFloat(getComputedStyle(row).columnGap) || 0;
      if (getComputedStyle(ss).display === 'grid') { var lw = ss.clientWidth - (c.sst === 'd' ? 0 : Math.max($('ssbar').offsetWidth, $('ssAg').parentNode.offsetWidth) + 26); if (lw > 200) aw = lw; }   /* 老師的電腦：按鈕在右邊一欄（lesson/_tch175.js）*/
      var need = ts.reduce(function (a, x) { return a + x.offsetWidth + (parseFloat(getComputedStyle(x).marginLeft) || 0); }, 0) + gp * Math.max(0, ts.length - 1); if (need > aw && aw > 0) row.style.zoom = (aw / need).toFixed(3);
      var ah = cd.clientHeight - parseFloat(cs.paddingTop || 0) - parseFloat(cs.paddingBottom || 0), top = ss.getBoundingClientRect().top - cd.getBoundingClientRect().top - parseFloat(cs.paddingTop || 0);
      if (ss.scrollHeight + top > ah - 14 && ah > 0) ss.style.zoom = Math.max(.45, (ah - top - 14) / ss.scrollHeight).toFixed(3); };
    var put = function (ws) { row.innerHTML = ws.map(tile).join(''); ssFit(); };
    var tiles = function () { return [].slice.call(row.querySelectorAll('.sw')); };
    var words = function () { return tiles().filter(function (m) { return !m.classList.contains('pn'); }).map(function (m) { return m.querySelector('.tk'); }); };
    var drop = function (done) { var ts = tiles(), k = 0; (function one() { if (k >= ts.length) { if (done) W(done, 200); return; } ts[k].classList.remove('hid'); k++; W(one, 220); })(); };
    /* 相鄰 兩個 標籤 一高 一低（I am 這種 短 字 才 不 疊 在 一起）；「在 哪裡」三個 字 只 標 第一個 */
    var badge = function (m, r) { var ts = tiles(), k = ts.indexOf(m), pr = ts[k - 1]; if (r === 'x' && pr && pr.getAttribute('data-r') === 'x') { m.classList.add('r-x'); return; }
      var lifted = pr && pr.querySelector('.ssb.on') && !pr.querySelector('.ssb.lo'); var b0 = m.querySelector('.ssb'); var b = b0; b.className = 'ssb ' + r + (lifted ? ' lo' : ''); b.textContent = (m._lab && m._lab[r]) || ROLE[r]; m.classList.add('r-' + r); void b.offsetWidth; b.classList.add('on'); };
    var badges = function (done) { var ts = tiles().filter(function (m) { return m.getAttribute('data-r'); }), k = 0;
      (function one() { if (k >= ts.length) { if (done) W(done, 300); return; } badge(ts[k], ts[k].getAttribute('data-r')); k++; W(one, 650); })(); };
    var say = function (txt, els, done) { var g0 = c._gen, fin0 = 0, fin = function () { if (fin0) return; fin0 = 1; if (g0 !== c._gen) return; [].forEach.call(row.querySelectorAll('.spk'), function (x) { x.classList.remove('spk'); }); if (done) done(); };
      try { window.say(txt, null, { done: fin, hl: function (k) { [].forEach.call(row.querySelectorAll('.spk'), function (x) { x.classList.remove('spk'); }); if (els && k >= 0 && els[k]) els[k].classList.add('spk'); } }); } catch (e) { fin(); }
      api.T(fin, 6000); };
    var stamp = function (s, no) { ok.className = 'ssok' + (no ? ' no' : ''); ok.innerHTML = s; void ok.offsetWidth; ok.classList.add('on'); };
    var eqS = function (h) { eq.classList.remove('on'); eq.innerHTML = h; void eq.offsetWidth; eq.classList.add('on'); };
    var fxS = function (h) { fx.classList.remove('on'); fx.innerHTML = h; void fx.offsetWidth; fx.classList.add('on'); if (ss && ss.classList.contains('hhc')) ssFit(); };
    var clr = function () { ok.classList.remove('on'); eq.classList.remove('on'); fx.classList.remove('on'); ss.classList.remove('find'); };
    var plain = function (ws) { return ws.map(function (w) { return w[0]; }).join(' ').replace(/ ([.?!])/g, '$1'); };
    var stop = function () { c._gen++; if (window.sayStop) sayStop(); };
    $('ssAg').onclick = function () { stop(); c._restart(); };
    $('ssSl').onclick = function () { c._slow = !c._slow; stop(); c._restart(); };
    /* 👆 你 來 找 動詞：點 字（不 開 秒懂 頁）*/
    var findOn = function (want, why) { ss.classList.add('find'); capS('👆 你 來 找：哪 一個 是 動詞？');
      row.onclick = function (e) { var m = e.target.closest('.sw'); if (!m || !ss.classList.contains('find')) return; e.stopPropagation(); e.preventDefault();
        var r = m.getAttribute('data-r'); if (want.indexOf(r) >= 0) { badge(m, r); stamp('✅ 對！' + (r === 'b' ? 'am（be 動詞）' : m.querySelector('.en').textContent) + ' ＝ 動詞'); say(m.querySelector('.tk').getAttribute('data-w')); ss.classList.remove('find'); }
        else { m.classList.remove('bad'); void m.offsetWidth; m.classList.add('bad'); stamp(why[r] || '再 找 一次', 1); } }; };
    /* 卡片 裡 的 按鈕、找 動詞 的 字：點 了 不要 傳 到 字卡 引擎（不然 引擎 當成「點 卡片」重 演 一次、或 打開 秒懂 頁）；平常 點 英文 字 ＝ 秒懂 頁 照舊 */
    ss.addEventListener('click', function (e) { if (!e.target.closest('.tk') || ss.classList.contains('find')) e.stopPropagation(); });
    var K = c.sst; ss.classList.add('ssk-' + K); ss.classList.toggle('noeq', K === 'a' || K === 'c' || K === 'e' || K === 'h');
    if (K === 'h') { /* 2026-12-13 第一百一十三次 第 9 點：主詞 ＝ 頭、動詞 ＝ 心；第一百一十五次（老師）：I eat. ➜ I eat rice.（rice ＝ 🦶 腳），I am. ➜ I am Ken.（Ken ＝ 🦶 腳）＝ 有 頭、心、腳 才 是 意義 完整 的 句子 */
      var HS = [['I', '我', '🧒'], ['You', '你', '👧'], ['He', '他', '👦'], ['She', '她', '👩'], ['It', '牠', '🐶'], ['Emma', '艾瑪', '👧'], ['My dad', '我的 爸爸', '👨'], ['We', '我們', '🧑‍🤝‍🧑'], ['They', '他們', '👨‍👩‍👧']];
      var one3 = function (n) { if (n === 'ken') return [['I', '我', 's'], ['am', '是', 'b'], ['Ken', '肯', 'f'], ['.', '']];
        var h = HS[n], s3 = /^(He|She|It|Emma|My dad)$/.test(h[0]), ws = [[h[0], h[1], 's']];
        ws.push([s3 ? 'eats' : 'eat', '吃', 'v', s3 ? 'eat<span class="ssing">s</span>' : null]); ws.push(['rice', '米飯', 'f']); ws.push(['.', '']); return ws; };
      var shw = function (n, done) { clr(); var ws = one3(n); put(ws); var ts = tiles(), kb = n === 'ken'; ts[0]._lab = { s: '🙂 頭' }; ts[1]._lab = kb ? { b: '❤ 心（be 動詞）' } : { v: '❤ 心' }; ts[2]._lab = { f: '🦶 腳' };
        drop(function () { badge(ts[0], 's'); W(function () { badge(ts[1], kb ? 'b' : 'v'); W(function () { badge(ts[2], 'f'); say(plain(ws), words(), function () { if (done) W(done, 700); }); }, 600); }, 600); }); };
      sb.classList.add('hh'); if (ss) ss.classList.add('hhc'); sb.innerHTML = HS.map(function (h, n) { return '<button data-hh="' + n + '">' + h[2] + ' ' + h[0] + '</button>'; }).join('') + '<button data-hh="ken">🧒 I am Ken.</button>';
      [].forEach.call(sb.querySelectorAll('[data-hh]'), function (b) { b.onclick = function () { stop(); [].forEach.call(sb.querySelectorAll('[data-hh]'), function (x) { x.classList.toggle('on', x === b); }); var v = b.getAttribute('data-hh'), kn = v === 'ken';
        shw(kn ? 'ken' : +v, function () { fxS(kn ? 'I am.（我 是。）✖ 沒有 🦶 腳 ➜ I am <span class="ssgf">Ken</span>. ✔ 意思 完整' : '🙂 頭 換 了，❤ 心 還是 <span class="ssgv">動詞</span>，🦶 腳 讓 意思 更 清楚'); }); }; });
      capS('🙂 主詞 ＝ 頭　❤ 動詞 ＝ 心　🦶 ＝ 腳');
      var k0 = 0; (function nx() { if (k0 > HS.length) { capS('🙂 頭 ＋ ❤ 心 ＋ 🦶 腳'); fxS('<span class="ssgs">🙂 頭（主詞）</span> ＋ <span class="ssgv">❤ 心（動詞）</span> ＋ <span class="ssgf">🦶 腳</span>'); stamp('✅ 有 頭、心、腳 ＝ 意義 完整 的 句子'); return; }
        var n = k0++, key = n === HS.length ? 'ken' : n; [].forEach.call(sb.querySelectorAll('[data-hh]'), function (x) { x.classList.toggle('on', x.getAttribute('data-hh') === String(key)); });
        W(function () { if (key === 'ken') capS('I am.（我 是。）不 完整 ➜ 加 上 🦶 腳'); shw(key, nx); }, n ? 200 : 400); })();
    } else if (K === 'a') { /* ① 主詞 ＋ 動詞 */
      var vk = c._v || 0, V = VERB[vk], S = [['I', '我', 's'], [V[0], V[1], 'v'], ['.', '']];
      sb.innerHTML = VERB.map(function (v, n) { return '<button class="' + (n === vk ? 'on' : '') + '" data-v="' + n + '">I ' + v[0] + '.</button>'; }).join('') + '<button id="ssFind">👆 你 來 找 動詞</button>';
      [].forEach.call(sb.querySelectorAll('[data-v]'), function (b) { b.onclick = function () { c._v = +b.getAttribute('data-v'); stop(); c._restart(); }; });
      put(S); capS('🧩 句子 最 少 要 有 什麼？');
      W(function () { drop(function () { say(plain(S), words(), function () { badges(function () { stamp('✅ 完整 的 句子！'); fxS('<span class="ssgs">👤 主詞</span> ＋ <span class="ssgv">🏃 動詞</span> ＝ ✅ 完整 的 句子'); }); }); }); }, 300);
      $('ssFind').onclick = function () { stop(); clr(); tiles().forEach(function (m) { m.classList.remove('r-s', 'r-v'); m.querySelector('.ssb').classList.remove('on'); }); findOn(['v'], { s: '❌ I ＝ 主詞（誰）', '': '❌ 句點 不是 字' }); };
    } else if (K === 'b') { /* ② I am. 不 完整 ➜ 補 上 */
      var P = [['Ken', '肯', 'I’m Ken.', 'I am Ken.'], ['ten', '十歲', 'I’m ten years old.', 'I am ten.'], ['in the bedroom', '在 這間 臥室', 'I’m in the bedroom.', 'I am in the bedroom.']];
      var base = function () { put([['I', '我', 's'], ['am', '是', 'b'], ['.', '']]); };
      base(); capS('🤔 I am.（我 是。）這樣 完整 嗎？');
      sb.innerHTML = P.map(function (p, n) { return '<button class="pc" data-p="' + n + '">🧩 ' + p[0] + '</button>'; }).join('');
      var fill = function (n, done) { var p = P[n]; clr(); var ws = [['I', '我', 's'], ['am', '是', 'b']]; p[0].split(' ').forEach(function (w, j) { ws.push([w, p[0] === 'in the bedroom' ? ['在', '這間', '臥室'][j] : p[1], 'x']); }); ws.push(['.', '']);
        put(ws); tiles().forEach(function (m, j) { if (j < 2) m.classList.remove('hid'); });
        var add = tiles().slice(2), k = 0; capS('🧩 補 上：' + p[0]);
        (function one() { if (k >= add.length) { W(function () { tiles()[0].classList.add('r-s'); tiles()[1].classList.add('r-v'); say(p[3], words(), function () { stamp('✅ 完整 了！');
          var h = p[2].replace(/’/g, '<span class="ssap">’</span>'); eqS(p[3] + '<br>＝ ' + h); W(function () { if (done) done(); }, 1400); }); }, 250); return; } add[k].classList.remove('hid'); k++; W(one, 260); })(); };
      [].forEach.call(sb.querySelectorAll('[data-p]'), function (b) { b.onclick = function () { stop(); b.classList.add('used'); fill(+b.getAttribute('data-p')); }; });
      W(function () { drop(function () { say('I am.', words(), function () { row.insertAdjacentHTML('beforeend', ''); var t = tiles(); t[t.length - 1].insertAdjacentHTML('beforebegin', '<span class="ssgap" id="ssgap">?</span>');
        stamp('❌ 不 完整：是 什麼？', 1); fxS('am（是）後面 一定 要 說 <b>是 什麼</b>：名字、幾 歲、在 哪裡');
        W(function () { fill(0, function () { fill(1, function () { fill(2, function () { capS('👆 點 拼圖 🧩 自己 補 補 看'); }); }); }); }, 1800); }); }); }, 300);
    } else if (K === 'c') { /* ③ be 動詞 也 是 動詞 */
      var R1 = [['I', '我', 's'], ['am', '是', 'b'], ['Ken', '肯'], ['.', '']], R2 = [['I', '我', 's'], ['sleep', '睡覺', 'v'], ['.', '']];
      put(R1); capS('🤔 am 是 動詞 嗎？');
      sb.innerHTML = '<button data-c="1">I am Ken.</button><button data-c="2">I sleep.</button><button id="ssFind">👆 你 來 找 動詞</button>';
      var showR = function (R, done) { clr(); put(R); drop(function () { say(plain(R), words(), function () { badges(done); }); }); };
      sb.querySelector('[data-c="1"]').onclick = function () { stop(); showR(R1); }; sb.querySelector('[data-c="2"]').onclick = function () { stop(); showR(R2); };
      $('ssFind').onclick = function () { stop(); clr(); put(R1); tiles().forEach(function (m) { m.classList.remove('hid'); }); findOn(['b'], { s: '❌ I ＝ 主詞（誰）', '': '❌ Ken ＝ 名字（是 誰）' }); };
      W(function () { showR(R1, function () { stamp('✅ am（be 動詞）也 是 動詞！');
        W(function () { fxS('<b>be 動詞</b> 家族：<span class="ssgb">am</span>　<span class="ssgb">is</span>　<span class="ssgb">are</span>　＝ 都 是 <span class="ssgv">動詞</span>'); W(function () { say('am, is, are'); }, 400); }, 900); }); }, 300);
    } else if (K === 'd') { /* ④ I sleep. ➜ I am sleeping in the bedroom. */
      put([['I', '我', 's'], ['sleep', '睡覺', 'v'], ['.', '']]); capS('✅ I sleep.（我 睡覺。）＝ 完整 的 句子');
      var grow = function () { clr(); capS('🪄 變！正在 臥室 睡覺');
        put([['I', '我', 's'], ['am', '正在', 'h'], ['sleeping', '睡覺', 'v', 'sleep<span class="ssing in">ing</span>'], ['in', '在', 'x'], ['the', '這間', 'x'], ['bedroom', '臥室', 'x'], ['.', '']]);
        var ts = tiles(); ts[0].classList.remove('hid'); ts[2].classList.remove('hid'); ts[6].classList.remove('hid');
        W(function () { ts[1].classList.remove('hid'); capS('① am（正在）跳 進來'); }, 700);
        W(function () { var gi = ts[2].querySelector('.ssing'); if (gi) { gi.classList.remove('in'); void gi.offsetWidth; gi.classList.add('in'); } capS('② sleep ＋ ing ＝ sleeping'); }, 2100);
        W(function () { capS('③ in the bedroom（在 這間 臥室）'); ts[3].classList.remove('hid'); W(function () { ts[4].classList.remove('hid'); }, 260); W(function () { ts[5].classList.remove('hid'); }, 520); }, 3500);
        W(function () { say('I am sleeping in the bedroom.', words(), function () { badges(function () { stamp('✅ 完整，還 更 清楚！'); capS('🧩 主詞 ＋ 幫手 動詞 ＋ 動詞 ＋ 在 哪裡');
          eqS('I am sleeping in the bedroom.<br>＝ I<span class="ssap">’</span>m sleeping in the bedroom.'); fxS('整句：我 正在 臥室 睡覺。'); }); }); }, 4700); };
      sb.innerHTML = '<button id="ssG">🪄 變 長 一點</button>';
      $('ssG').onclick = function () { stop(); grow(); };
      W(function () { drop(function () { say('I sleep.', words(), function () { badges(function () { stamp('✅ 完整！'); W(grow, 1300); }); }); }); }, 300);
    } else if (K === 'e') { /* ⑤ 動詞 是 am 還是 sleeping？ */
      var Sd = [['I', '我', 's'], ['am', '正在', 'h'], ['sleeping', '睡覺', 'v'], ['.', '']];
      put(Sd); capS('🤔 I am sleeping. 動詞 是 哪 一個？');
      sb.innerHTML = '<button data-a="1">am</button><button data-a="2">sleeping</button><button data-a="3">am sleeping 一起</button>';
      var explain = function () { var ts = tiles(); clr(); capS('🔍 專業 的 答案'); badge(ts[0], 's');
        badge(ts[1], 'h'); W(function () { fxS('<span class="ssgh">am</span> ＝ 🤝 幫手 動詞（助動詞）：告訴 你「現在 正在…」'); say('am', [ts[1].querySelector('.tk')]); }, 300);
        W(function () { badge(ts[2], 'v'); fxS('<span class="ssgv">sleeping</span> ＝ 🏃 主要 動詞：做 什麼？睡覺'); say('sleeping', [ts[2].querySelector('.tk')]); }, 2800);
        W(function () { var a = ts[1].getBoundingClientRect(), b = ts[2].getBoundingClientRect(), r = $('ssbr').getBoundingClientRect();
          $('ssbr').innerHTML = '<span class="ssbrk" style="left:' + (a.left - r.left) + 'px;width:' + (b.right - a.left) + 'px"></span>'; void $('ssbr').offsetWidth; $('ssbr').firstChild.classList.add('on');
          fxS('<span class="ssgh">am</span> ＋ <span class="ssgv">sleeping</span> ＝ <b>動詞 片語</b>（正在 睡覺）'); stamp('✅ 兩個 一起 ＝ 動詞'); say('am sleeping'); }, 5400); };
      [].forEach.call(sb.querySelectorAll('[data-a]'), function (b) { b.onclick = function () { stop(); var a = +b.getAttribute('data-a');
        [].forEach.call(sb.querySelectorAll('[data-a]'), function (x) { x.classList.remove('ok', 'no'); }); b.classList.add(a === 3 ? 'ok' : 'no');
        stamp(a === 3 ? '🎉 完全 正確！' : '👍 對 一半！', a !== 3); W(explain, 1300); }; });
      W(function () { drop(function () { say('I am sleeping.', words(), function () { capS('👆 先 猜 猜 看：動詞 是 哪 一個？'); }); }); }, 300);
    }
    ssFit(); if (window.addEventListener && !window.__ssRz) { window.__ssRz = 1; window.addEventListener('resize', function () { var f = window.__ssFitNow; if (f) f(); }); } window.__ssFitNow = ssFit;
  };
};
module.exports = { CSS, HTML: '<script>/* 🧩 lesson/_sstruct.js */\n(' + JS.toString() + ')();</script>',
  /* 卡片 資料（四年級 老師 上課 版 #t0）*/
  CARDS: [['h', '🙂❤🦶 頭、心、腳'], ['a', '① 主詞 ＋ 動詞'], ['b', '② I am. 完整 嗎？'], ['c', '③ be 動詞 也 是 動詞'], ['d', '④ I sleep. ➜ I am sleeping…'], ['e', '⑤ 動詞 是 am 還是 sleeping？']].map(x => ({ type: 'show', fn: 'sst', sst: x[0], kind: '🧩 句子 結構 的 秘密', sstl: x[1] })),
  SAYS: ['I eat rice.', 'You eat rice.', 'He eats rice.', 'She eats rice.', 'It eats rice.', 'Emma eats rice.', 'My dad eats rice.', 'We eat rice.', 'They eat rice.', 'rice', 'Ken', 'You eat.', 'He eats.', 'She eats.', 'It eats.', 'Emma eats.', 'My dad eats.', 'We eat.', 'They eat.', 'I eat.', 'I sleep.', 'I study.', 'I talk.', 'eat', 'sleep', 'study', 'talk', 'I am.', 'I am Ken.', 'I am ten.', 'I am in the bedroom.', 'I am sleeping in the bedroom.', 'I am sleeping.', 'am', 'is', 'are', 'am, is, are', 'sleeping', 'am sleeping'],
  WORDS: ['You', 'He', 'She', 'It', 'Emma', 'My', 'dad', 'We', 'They', 'eats', 'I', 'am', 'is', 'are', 'eat', 'sleep', 'study', 'talk', 'Ken', 'ten', 'in', 'the', 'bedroom', 'sleeping'] };
