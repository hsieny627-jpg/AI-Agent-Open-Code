/* lesson/_tch175.js — 老師的電腦（畫面放大 175% ➜ 網頁只剩大約 1080×466）：三、四年級「老師上課版」字放到最大、按鈕縮成一排
 * （老師 2026-12-28 訊息 126 第 1 點：「字小、按鈕佔兩三排：要一起放大。」）
 * 只有「橫的、很矮（高度 ≦ 640）」的畫面才換；平板、教室觸控螢幕完全不變。g3l34/teach、g4l34/teach 共用（g3l34/teach/_data.js 的 mkFix 放進去）。
 *  最上面一排：〔📑 目次〕＋分頁＋〔無〕〔雙語注音〕〔KK〕〔IPA〕
 *  最下面一排：〔⏸ 暫停〕〔🔁 唸 2 次〕〔🔊 唸 1 次〕〔🔊 唸 3 次〕〔▶ 自動播放〕〔⚡ 全部出來〕〔⬅ 回到 上一頁〕〔⚙ 更多〕；其他的按鈕按〔⚙ 更多〕才出來
 *  字卡：整張卡片的內容一起放大，放大到剛好放得下（up）；同一張卡只會變小、不會忽大忽小 */
const MQ = '(orientation:landscape) and (max-height:640px)';
const CSS = '#bar #tmGo{display:none}@keyframes t175{from{opacity:0}to{opacity:1}}@media ' + MQ + '{' +
  ':root{--edge:8px;--navW:58px}' +
  '#bar #tmGo{display:inline-flex}' +
  '#tocBtn.tocbig{top:5px!important;left:8px!important;height:36px;min-height:0!important;font-size:17px!important;padding:0 11px!important;border-radius:11px!important}' +
  '#tabs{top:5px!important;left:112px;right:252px;padding:0!important;gap:4px;flex-wrap:nowrap}' +
  '#tabs .tb{font-size:16px;padding:0 7px;height:36px;min-height:0;flex:none}#tabs .tb b{margin-right:3px}' +
  '#tabs .lv{margin-left:2px;padding:2px;flex:none}#tabs .lv button{font-size:16px;padding:4px 8px;white-space:nowrap}' +
  '#tabs.tight .tb{font-size:14.5px;padding:0 5px}#tabs.tight .lv button{font-size:14.5px;padding:4px 6px}' +
  'body.hastabs #dots{top:44px;flex-wrap:nowrap;gap:4px}#dots i{width:5px;height:5px;flex:none}body.hastabs #stage{padding-top:46px}' +
  '#mdsw{top:5px!important;right:8px!important;border-width:2px!important;border-radius:11px!important}#mdsw button{height:32px!important;min-height:0!important;font-size:16px!important;padding:0 9px!important}' +
  '#bar.cbar{padding-top:4px!important;padding-bottom:calc(4px + var(--safeB,0px))!important}' +
  '#bar.cbar .r1{display:flex!important;flex-wrap:nowrap;justify-content:center;gap:7px}#bar.cbar .r1 .R{display:contents}' +
  '#bar.cbar .r1 #t75p,#bar.cbar .r1 #t75r{position:static!important;transform:none!important}' +
  '#bar.cbar .r1 button{font-size:17px!important;height:42px;min-height:0;padding:0 12px!important;margin:0!important;white-space:nowrap}' +
  '#t75p{order:1}#t75r{order:2}#sayBtn{order:3}#say3{order:4}#bar #play{order:5}#bar #allGo{order:6}#pgBack{order:7}#tmGo{order:8}' +
  '#bar.cbar .r2{display:none}' +
  'body.tmore #bar.cbar .r2{display:flex;position:absolute;left:8px;right:8px;bottom:calc(100% + 4px);z-index:60;background:#141C28;border:2px solid #6F86A6;border-radius:16px;padding:10px;gap:8px;box-shadow:0 0 40px #000}' +
  'body.tmore #bar.cbar .r2 button,body.tmore #bar.cbar .r2 a,body.tmore #bar.cbar .r2 .grp button{font-size:17px;padding:8px 12px}' +
  'body.tmore #tmGo{background:#FFD24A;color:#3A2600}' +
  '#card{max-width:none;padding-top:9px;padding-bottom:9px;border-radius:16px}' +
  '#card .kind{top:6px;left:12px}' +
  /* 換卡只淡入、不左右飛：一出來就量得到字真的在哪裡，字馬上就是最大（飛的時候量會量錯）*/
  '#card.turnR,#card.turnL{animation:t175 .28s ease-out}' +
  /* 📝 複習題那一排：還沒講完就不留位置，字卡可以多高 56 像素；最後一張卡才讓出來 */
  'body.hastq #stage{padding-bottom:calc(var(--barH,50px) + 6px)}body.hastq.tqshow #stage{padding-bottom:calc(var(--barH,50px) + 60px)}#tqBar.wait{visibility:hidden}' +
  '#card .subs{bottom:6px}#card .subs .sub,#card .subs.many .sub{min-height:40px;font-size:17px;padding:2px 10px}#card .subs .ssw{min-height:38px;font-size:16px}' +
  '#tqBar{bottom:calc(var(--barH,50px) + 6px)!important}#tqBar button{min-height:44px!important;font-size:20px!important;padding:0 20px!important}' +
  '.moreq.rows>.t175b{grid-column:3;grid-row:1/3;margin:0 0 0 18px!important;align-self:center;white-space:nowrap}' +
  '#t175sd{position:absolute;right:72px;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;align-items:center;gap:14px;max-width:250px}#t175sd .full{font-size:24px!important;margin:0!important;white-space:normal;text-align:center;line-height:1.35}#t175sd .subs{position:static!important;width:auto;max-width:250px}#t175sd button{margin:0!important}' +
  '#card.t175r #cardIn .tk .ic{display:none!important}#card.t175r .eq{gap:6px 12px}#card.t175r .eqrow{padding-top:2px!important;padding-bottom:2px!important}' +
  '#card .mor{gap:10px}#card .cmp>h2>.t175h{display:inline-block;margin:0 0 0 16px!important;padding:3px 12px!important;font-size:.82em!important;vertical-align:middle}' +
  '#b146{top:52px!important;left:78px!important;height:40px}#b146 button{font-size:17px!important;padding:0 12px!important}' +
  /* 💬 一問一答：整句中文搬到句子右邊、每個字下面的小圖示收起來 ➜ 字可以放大 */
  '#card .pair{width:max-content;max-width:none;gap:8px}#card .pair .bub{padding:7px 18px;box-sizing:border-box;width:100%}#card .pair .bub .bt{display:flex;flex-direction:row;justify-content:flex-start;height:auto;align-items:center;gap:26px;flex:0 0 auto}#card .pair .bub .wrap{width:max-content;max-width:none;padding-right:6px}#card .pair .bub .full{margin:0!important;white-space:nowrap;text-align:left}#card .pair .tk .ic{display:none!important}' +
  /* 比較卡：標題搬到左上角那一行、四句排成左右兩欄 */
  '#card>h2.t175t{position:absolute;left:78px;top:3px;margin:0!important;font-size:19px!important;line-height:1.5;z-index:3;white-space:nowrap}#card>h2.t175t .t175h{font-size:16px!important;padding:2px 12px!important;min-height:0;margin-left:14px!important}' +
  '#card .cg.t175c2{grid-template-columns:auto auto!important;grid-auto-flow:column;grid-template-rows:repeat(2,auto)!important;column-gap:64px;row-gap:14px}' +
  /* 有大圖的卡：圖在左邊、字在右邊 */
  '#cardIn.t175x{display:grid!important;grid-template-columns:auto auto;justify-content:center;align-items:center;align-content:center;column-gap:30px}#cardIn.t175x>*{grid-column:2}#cardIn.t175x>.xpic{grid-column:1;grid-row:1/9;margin:0}' +
  /* 🧩 句子結構的秘密（四年級）：按鈕搬到右邊一欄，左邊整塊給句子 */
  '#card .shw{max-width:none!important;width:100%}' +
  '#card .ss{display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:22px;row-gap:6px;justify-items:center;align-items:center;align-content:center;min-height:calc(100vh - 46px - var(--barH,50px) - 44px)}' +
  '#card .ss>*{grid-column:1}#card .ss>.ssbar{grid-column:2;max-width:270px;margin:0;gap:8px;flex-wrap:wrap}' +
  '#card .ss>#ssbar{grid-row:1/4;align-self:end;flex-direction:column;align-items:stretch}#card .ss>#ssbar.hh{display:grid;grid-template-columns:1fr 1fr}#card .ss>#ssbar.hh [data-hh=ken]{grid-column:1/3}' +
  '#card .ss>.ssbar:last-child{grid-row:4/7;align-self:start;margin-top:4px}' +
  '#card .ss .ssbar button{min-height:42px!important;font-size:19px!important;padding:3px 12px!important;border-radius:13px;white-space:nowrap}' +
  '#card .ss.ssk-d>.sscap,#card .ss.ssk-d>.ssrow,#card .ss.ssk-d>.ssbr{grid-column:1/3}#card .ss.ssk-d>#ssbar{grid-row:4;align-self:center}#card .ss.ssk-d>.ssbar:last-child{grid-row:5/7;align-self:center}#card .ss.ssk-d .ssrow{padding-top:92px}#card .ss.ssk-d .ssb{font-size:27px}#card .ss.ssk-d .ssok{font-size:24px}#card .ss.ssk-d .sseq{font-size:24px}#card .ss.ssk-b>.sseq,#card .ss.ssk-b>.ssfx{grid-row:5}#card .ss.ssk-b .ssrow{padding-top:14px}#card .ss .sscap{font-size:26px}#card .ss .ssok{font-size:27px}#card .ss .ssfx{font-size:23px}#card .ss .sseq{font-size:26px;min-height:0}#card .ss .ssb{font-size:23px}' +
  '#card .ss .ssrow{padding-top:74px;gap:20px}#card .ss.hhc .ssrow{padding-top:44px}#card .ss .sw .tk .en,#card .ss.hhc .sw .tk .en{font-size:84px}#card .ss .sw .sz{font-size:38px}#card .ss .sw.pn{margin-left:-20px}#card .ss .ssgap{font-size:70px}' +
  /* 🎰 拉霸機：〔Spin!〕搬到轉輪右邊，下面整排給句子 */
  '#card .gxsl{display:grid;grid-template-columns:auto auto;justify-content:center;align-items:center;column-gap:18px;row-gap:12px}#card .gxsl .rl{grid-column:1;grid-row:1}#card .gxsl .gpl{grid-column:2;grid-row:1;padding:4px 26px;min-height:74px;font-size:27px;border-radius:20px}#card .gxsl .gout{grid-column:1/3;grid-row:2;min-height:104px}' +
  '}';
const JS = function (MQS) {
  var q = window.matchMedia ? matchMedia(MQS) : null, bar = document.getElementById('bar'), card = document.getElementById('card'); if (!q || !bar || !card || typeof fit !== 'function') return;
  var r1 = bar.querySelector('.r1'), r2 = bar.querySelector('.r2'), more = document.createElement('button'), yn = document.getElementById('ynGrp'), pb = document.getElementById('pgBack'), mk = document.createComment('yn'), mp = document.createComment('pb'), on = 0;
  more.id = 'tmGo'; more.type = 'button'; more.textContent = '⚙ 更多'; r1.appendChild(more); if (yn) yn.parentNode.insertBefore(mk, yn); if (pb) pb.parentNode.insertBefore(mp, pb);
  more.onclick = function () { document.body.classList.toggle('tmore'); };
  document.addEventListener('click', function (e) { if (document.body.classList.contains('tmore') && !(e.target.closest && e.target.closest('#bar'))) document.body.classList.remove('tmore'); });
  function mv() { var w = q.matches ? 1 : 0; if (w === on) return; on = w; document.body.classList.remove('tmore');
    if (w) { if (yn) r2.insertBefore(yn, r2.firstChild); if (pb) r1.insertBefore(pb, more); } else { var rd = card.querySelector('h2.t175t,#t175sd,#cardIn.t175x'); card.classList.remove('t175r'); card.style.paddingRight = ''; if (rd) setTimeout(function () { try { draw(0); } catch (e) {} }, 0); if (yn) mk.parentNode.insertBefore(yn, mk.nextSibling); if (pb) mp.parentNode.insertBefore(pb, mp.nextSibling); } }
  /* 內容真的佔多大（還沒縮放的大小）*/
  function box(inn) { var a = inn.getBoundingClientRect(), z = inn.offsetWidth ? a.width / inn.offsetWidth : 1, cx = a.left + a.width / 2, cy = a.top + a.height / 2, x = 0, t = 0, b = 0; if (!z) return null;
    [].forEach.call(inn.querySelectorAll('*'), function (e) { if (e.closest('svg') && e.tagName.toLowerCase() !== 'svg') return; var own = e.tagName.toLowerCase() === 'svg' || /^(IMG|BUTTON)$/.test(e.tagName) || [].some.call(e.childNodes, function (n) { return n.nodeType === 3 && n.nodeValue.trim(); }); if (!own) return; var r = e.getBoundingClientRect(); if (!r.width || !r.height) return; x = Math.max(x, cx - r.left, r.right - cx); t = Math.max(t, cy - r.top); b = Math.max(b, r.bottom - cy); });
    return { x: x / z, y: Math.max(t, b) / z }; }
  function hit(inn, L) { return [].some.call(inn.querySelectorAll('.en,.zh,.ic,button,img'), function (e) { var r = e.getBoundingClientRect(); return r.width && L.some(function (o) { return r.left < o.right + 2 && r.right > o.left - 2 && r.top < o.bottom + 1 && r.bottom > o.top - 1; }); }); }
  /* 三句以上的卡：① 每個字下面的小圖示先收起來 ② 等句的〔🔁 再聽一次〕、整句中文、替換字搬到右邊直的一排 ➜ 三句才放得大 */
  function side(inn) { var eq = inn.querySelector('.eq'), cg = inn.querySelector('.cmp .cg'), rows = eq ? eq.querySelectorAll('.eqrow').length : cg ? cg.querySelectorAll('.crow').length : 0, sd = document.getElementById('t175sd'), b, f, sb; card.classList.toggle('t175r', rows > 2);
    if (cg) cg.classList.toggle('t175c2', rows === 4 && !/--gxr/.test(cg.getAttribute('style') || ''));
    /* 比較卡的標題（統整：I、變問句…）搬到左上角那一行，下面整塊給句子 */
    var h2 = inn.querySelector('.cmp>h2'), old = card.querySelectorAll('h2.t175t'); if (h2) { [].forEach.call(old, function (x) { card.removeChild(x); }); var hq = inn.querySelector('.cmp>button.swapbtn'); if (hq) { h2.appendChild(hq); hq.classList.add('t175h'); } h2.classList.add('t175t'); card.appendChild(h2); } else if (!cg) [].forEach.call(old, function (x) { card.removeChild(x); });
    /* 圖在上、字在下的卡 ➜ 圖在左、字在右 */
    var xp = [].filter.call(inn.children, function (x) { return x.classList.contains('xpic'); })[0], wr = [].filter.call(inn.children, function (x) { return x.classList.contains('wrap'); })[0]; inn.classList.toggle('t175x', !!(xp && wr));
    if (xp && wr) { wr.style.width = ''; var z0 = inn.offsetWidth ? inn.getBoundingClientRect().width / inn.offsetWidth : 1, G = {}, mw = 0; [].forEach.call(wr.querySelectorAll('.tk'), function (t) { var r = t.getBoundingClientRect(), y = Math.round(r.top / 12), g = G[y] || (G[y] = [1e9, 0]); if (!r.width) return; g[0] = Math.min(g[0], r.left); g[1] = Math.max(g[1], r.right); mw = Math.max(mw, g[1] - g[0]); }); if (mw) wr.style.width = Math.ceil(mw / (z0 || 1) + 14) + 'px'; }
    if (!eq || rows < 3) { if (sd) sd.parentNode.removeChild(sd); return; }
    if (!sd) { sd = document.createElement('div'); sd.id = 't175sd'; card.appendChild(sd); } b = eq.querySelector('#eqGo'); f = inn.querySelector('.full'); sb = card.querySelector('.subs'); if (f && f.parentNode !== sd) { [].forEach.call(sd.querySelectorAll('.full'), function (x) { sd.removeChild(x); }); sd.insertBefore(f, sd.firstChild); } if (b) sd.appendChild(b); if (sb && sb.parentNode !== sd) sd.appendChild(sb);
    card.style.paddingBottom = '9px'; card.style.paddingRight = (sd.offsetWidth + 84) + 'px'; }
  /* 放大到剛好放得下。同一張卡多了一行（變小）或收起一行（變大）＝ 慢慢變，不會跳 */
  var key = '', kl = 1, f0 = fit;
  function up() { if (!on) return; var inn = document.getElementById('cardIn'), id = (typeof TCUR === 'undefined' ? 0 : TCUR) + ':' + (typeof i === 'undefined' ? 0 : i), k0 = parseFloat(card.getAttribute('data-k') || 1), k, B, cs, W, H, n, L, same = id === key; if (!inn) return; key = id;
    /* 圖還沒載入 ➜ 載入以後再量一次（不然圖一出來，字就被擠出去）*/ [].forEach.call(inn.querySelectorAll('img'), function (m) { if (!m.complete && !m._t175) { m._t175 = 1; m.addEventListener('load', function () { fit(); }); } });
    card.style.paddingRight = ''; side(inn); f0(); k0 = parseFloat(card.getAttribute('data-k') || 1);
    /* 🎰 拉霸機、🧩 句子結構的秘密：自己會算大小（轉輪停的位置照自己的高度算，整張再放大就會停歪）➜ 這裡不放大 */
    if (inn.querySelector('.gxsl,.ss')) { kl = k0; return; }
    /* 〔🔁 再演一次〕搬到兩行等式的右邊（少佔一行，字才放得更大）*/ var rp = inn.querySelector('.mor>button'), eq = inn.querySelector('.mor .moreq.rows'); if (rp && eq) { eq.appendChild(rp); rp.classList.add('t175b'); f0(); k0 = parseFloat(card.getAttribute('data-k') || 1); }
    inn.style.transition = 'none'; if (k0 < 1) { kl = k0; return; } B = box(inn); if (!B || !B.x || !B.y) return; cs = getComputedStyle(card); W = (card.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)) / 2; H = (card.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom)) / 2;
    var km = inn.querySelector('.pair,.xpic') ? .55 : 1; k = Math.max(km, Math.min(W * .97 / B.x, H * .97 / B.y, 2.8)); inn.style.transform = 'scale(' + k.toFixed(3) + ')';
    L = [].map.call(card.querySelectorAll('.kind,.subs,#t175sd'), function (e) { return e.getBoundingClientRect(); }); ['b146', 'prev', 'next'].forEach(function (x) { var e = document.getElementById(x); if (e && e.offsetWidth) L.push(e.getBoundingClientRect()); });
    for (n = 0; n < 16 && k > km && hit(inn, L); n++) { k = Math.max(km, k * .95); inn.style.transform = 'scale(' + k.toFixed(3) + ')'; }
    if (same && Math.abs(kl - k) > .02) { inn.style.transform = 'scale(' + kl.toFixed(3) + ')'; inn.offsetWidth; inn.style.transition = 'transform .22s ease-out'; inn.style.transform = 'scale(' + k.toFixed(3) + ')'; } kl = k; }
  fit = function () { f0(); up(); };
  /* 分頁一排放不下 ➜ 字再小一點點 */
  var tb = document.getElementById('tabs'), tq = document.getElementById('tqBar');
  function tabs() { if (!tb) return; tb.classList.remove('tight'); if (on && tb.scrollWidth > tb.clientWidth + 1) tb.classList.add('tight'); }
  function tqs() { if (!tq) return; var s = on && !tq.hidden && !tq.classList.contains('wait'); if (document.body.classList.contains('tqshow') !== !!s) { document.body.classList.toggle('tqshow', !!s); if (on) { try { padBottom(); } catch (e) {} fit(); } } }
  if (tq && window.MutationObserver) new MutationObserver(tqs).observe(tq, { attributes: true });
  if (tb && window.MutationObserver) new MutationObserver(tabs).observe(tb, { attributes: true, subtree: true, attributeFilter: ['hidden'] });
  function all() { mv(); try { fixBar(); padBottom(); } catch (e) {} tabs(); tqs(); fit(); }
  addEventListener('resize', all); all(); setTimeout(all, 700); try { document.fonts.ready.then(all); } catch (e) {}
};
module.exports = { CSS: CSS, HTML: '<style>' + CSS + '</style><script>(' + JS.toString() + ')(' + JSON.stringify(MQ) + ')</script>' };
