/* lesson/_wpop.js — 第七十六次（2026-12-06）老師：「點擊 那 一個 英文 單字 ➜ 轉化成 一個 獨立 的 秒懂 動畫 頁面，
 *   英文 和 中文 字體 放大，完整 細膩 清楚 呈現 那 一個 單字 正下方 的 雙語 注音、KK 音標、IPA 音標，以及 中文 意思 和 圖示。」
 * 用 在：g4l34/teach（老師 上課 版，每 一頁）＋ 🎰 拉霸機 造 出來 的 句子。
 * 做法：字母 一欄 一欄（跟 右上角〔雙語注音〕同 一份 資料 window.ZYMAP），每 一欄 正下方 三 行：雙語 注音 ➜ KK ➜ IPA；
 *       動畫：字母 一個 一個 跳 出來 ➜ 注音 ➜ KK ➜ IPA 一 行 一 行 亮 起來 ➜ 中文＋圖示；一 開始 就 唸 一次（美式 語音 檔 有 就 用）。
 *       〔🔊 再 聽〕〔✖ 關閉〕；點 外面 也 關。
 *   window.WPOP(英文, 中文, 圖示 HTML)
 * 頁面：CSS += WP.CSS；</body> 前 塞 WP.HTML（要 在 _cardzy.js 的 HTML 後面）
 */
const CSS =
  '#wpop{position:fixed;inset:0;z-index:300;display:none;align-items:center;justify-content:center;background:rgba(6,10,22,.78);backdrop-filter:blur(3px)}' +
  '#wpop.on{display:flex}' +
  '#wpop .wpb{position:relative;width:min(96vw,1500px);max-height:94vh;overflow:auto;background:#0E1730;border:4px solid #FFD24A;border-radius:28px;box-shadow:0 20px 70px rgba(0,0,0,.6);padding:clamp(16px,2.6vh,30px) clamp(16px,2.4vw,36px);display:flex;flex-direction:column;align-items:center;gap:clamp(10px,1.8vh,22px);animation:wpIn .35s cubic-bezier(.2,.8,.3,1.2)}' +
  '@keyframes wpIn{from{transform:scale(.7);opacity:0}to{transform:none;opacity:1}}' +
  '#wpop .wpx{position:absolute;top:12px;right:14px;min-width:64px;min-height:64px;border-radius:50%;border:3px solid #7C8AA8;background:#1B2540;color:#fff;font-size:34px;font-weight:900;cursor:pointer}' +
  '#wpop .wpt{display:flex;align-items:center;justify-content:center;gap:.5em;font-family:"Noto Sans TC","Microsoft JhengHei",sans-serif;font-weight:900;color:#FFE27A;font-size:clamp(40px,7.5vh,84px);line-height:1.1;text-align:center;opacity:0;transform:translateY(20px);transition:opacity .45s,transform .45s}' +
  '#wpop .wpt.go{opacity:1;transform:none}' +
  '#wpop .wpi{font-size:1.5em;line-height:1;display:inline-flex;align-items:center}#wpop .wpi svg{width:1.6em;height:auto}#wpop .wpi:empty{display:none}' +
  '#wpop .wpg{display:grid;grid-auto-flow:column;column-gap:clamp(6px,.8vw,14px);row-gap:clamp(6px,1vh,14px);align-items:center;justify-items:center;font-size:var(--wf,120px)}' +
  '#wpop .wph{font:800 max(18px,.2em)/1.1 "Noto Sans TC","Microsoft JhengHei",sans-serif;color:#9FB2D3;justify-self:end;white-space:nowrap;padding-right:.3em;opacity:0;transition:opacity .4s}' +
  '#wpop .wph.go{opacity:1}' +
  '#wpop .wpl{font-family:Andika,"Andika New Basic",sans-serif;font-weight:900;line-height:1.05;color:#fff;white-space:nowrap;opacity:0;transform:translateY(-.5em) scale(.6);transition:opacity .3s,transform .35s cubic-bezier(.2,.8,.3,1.4)}' +
  '#wpop .wpl.go{opacity:1;transform:none}' +
  '#wpop .wpl.v{color:#FF6B6B}#wpop .wpl.nm{color:#D00000;background:#FFE14A;border-radius:.1em;padding:0 .04em}#wpop .wpl.x{color:#8C92A3}#wpop .wpl.dg{color:#7FE3FF}#wpop .wpl.apo{color:#FF4D4D}' +
  '#wpop .wpc{display:flex;gap:.12em;font-size:.36em;opacity:0;transform:translateY(.4em);transition:opacity .4s,transform .4s}#wpop .wpc.go{opacity:1;transform:none}' +
  '#wpop .wpc .zqt{display:inline-flex;align-items:center;justify-content:center;position:relative;min-width:1.25em;height:1.4em;padding:0 .14em;border-radius:.28em;font:900 1em/1 "Noto Sans TC","Microsoft JhengHei",sans-serif;color:#fff;text-shadow:0 1px 1px rgba(0,0,0,.25)}' +
  '#wpop .wpc .zqt.c{background:#3F86C9}#wpop .wpc .zqt.v{background:#D9574B}' +
  '#wpop .wpc .zqt i{font-style:normal}#wpop .wpc .zqt sup{position:absolute;top:.06em;right:.08em;font-size:.56em}#wpop .wpc .zqt:has(sup){padding-right:.62em;min-width:1.9em}' +
  '#wpop .wpc .zqt.st{flex-direction:column;line-height:.86}#wpop .wpc .zqt.st span{font-size:.66em}' +
  '#wpop .wpc.kk .zqt,#wpop .wpc.ip .zqt{background:#24314F;border:2px solid #4D5E85;font-family:"Charis SIL","Doulos SIL","Lucida Sans Unicode","Segoe UI",sans-serif;font-weight:700}' +
  '#wpop .wpc .zqt .k,#wpop .wpc .zqt .p{display:none}#wpop .wpc.kk .zqt .z,#wpop .wpc.ip .zqt .z{display:none}#wpop .wpc.kk .zqt .k,#wpop .wpc.ip .zqt .p{display:inline}' +
  '#wpop .wpc.zh .zqt .z{display:inline}#wpop .wpc.zh .zqt.st .z{display:flex;flex-direction:column}' +
  '#wpop .wpc.kk .zqt.st,#wpop .wpc.ip .zqt.st{flex-direction:row}' +
  '#wpop .wpc:empty{min-height:1em}' +
  '#wpop .wpsl{display:inline-block;color:#9FB2D3;font:700 .36em/1 "Charis SIL","Segoe UI",sans-serif;opacity:0;transition:opacity .4s}#wpop .wpsl.go{opacity:1}' +
  '#wpop .wpbt{display:flex;gap:18px;flex-wrap:wrap;justify-content:center}' +
  '#wpop .wpbt button{min-height:60px;padding:4px 30px;border-radius:999px;border:0;font:900 clamp(22px,3.2vh,32px)/1 "Noto Sans TC","Microsoft JhengHei",sans-serif;cursor:pointer}' +
  '#wpop .wpbt .a{background:#FFD24A;color:#2A1D00}#wpop .wpbt .b{background:#2B3858;color:#fff;border:2px solid #6F86A6}' +
  '#wpop .wpg .on{text-shadow:0 0 .25em rgba(255,214,90,.95)}';

const JS = function () {
  var esc = function (s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); };
  var T = [], clr = function () { T.forEach(clearTimeout); T = []; };
  var box = document.createElement('div'); box.id = 'wpop';
  box.innerHTML = '<div class="wpb" role="dialog" aria-label="單字"><button type="button" class="wpx" aria-label="關閉">✖</button>' +
    '<div class="wpg" id="wpG"></div><div class="wpt" id="wpT"><span class="wpi" id="wpI"></span><span id="wpZ"></span></div>' +
    '<div class="wpbt"><button type="button" class="a" id="wpS">🔊 再 聽 一次</button><button type="button" class="b" id="wpC">✖ 關閉</button></div></div>';
  document.body.appendChild(box);
  var W0 = '';
  var close = function () { clr(); box.classList.remove('on'); try { sayStop(); } catch (e) {} };
  var speak = function () { if (!W0) return; try { sayStop(); } catch (e) {} try { window.say(W0, null, {}); } catch (e) {} };
  box.addEventListener('click', function (e) { e.stopPropagation(); if (e.target === box) close(); });
  box.querySelector('.wpx').onclick = close; document.getElementById('wpC').onclick = close; document.getElementById('wpS').onclick = speak;
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && box.classList.contains('on')) close(); });
  /* 一個 字（或 片語）➜ 欄：[{l 字母, k 顏色, t:[{z html, k, p}]}]；片語 中間 空 一欄 */
  var cols = function (w) { var Z = window.ZYMAP || {}, out = [];
    var one = function (x) { var h = Z[x] || Z[x.toLowerCase()]; if (!h) return false; var d = document.createElement('div'); d.innerHTML = h;
      [].forEach.call(d.children, function (q) { if (!q.classList.contains('zq')) return; var b = q.querySelector('b'); var k = ['v', 'nm', 'x', 'dg', 'apo', 'c'].filter(function (c) { return q.classList.contains(c); })[0] || '';
        if (q.classList.contains('gsp')) { out.push({ l: ' ', sp: 1 }); return; }
        out.push({ l: b ? b.textContent : '', k: k, t: [].map.call(q.querySelectorAll('.zqt'), function (t) { return t.outerHTML; }), kk: [].map.call(q.querySelectorAll('.zqt .k'), function (t) { return t.textContent; }).join(''), ip: [].map.call(q.querySelectorAll('.zqt .p'), function (t) { return t.textContent; }).join('') }); });
      return true; };
    var parts = String(w).replace(/[.,?!]+$/g, '').replace(/’/g, "'").split(/([\s-])/).filter(function (x) { return x !== ''; });
    if (one(String(w).replace(/[.,?!]+$/g, '').replace(/’/g, "'"))) return out;
    out = []; var ok = true;
    parts.forEach(function (p) { if (/^\s$/.test(p)) { out.push({ l: ' ', sp: 1 }); return; } if (p === '-') { out.push({ l: '-', sp: 1 }); return; } if (!one(p)) { ok = false; out.push({ l: p, k: '', t: [], kk: '', ip: '' }); } });
    return out; };
  window.WPOP = function (w, zh, ic) {
    clr(); W0 = String(w || '').trim(); if (!W0) return;
    var C = cols(W0), G = document.getElementById('wpG'), h = '';
    /* 第 1 欄 ＝ 標題（英文 ／ 雙語 注音 ／ KK ／ IPA）*/
    h += '<span class="wph" style="grid-row:1"></span><span class="wph" style="grid-row:2">雙語 注音</span><span class="wph" style="grid-row:3">KK</span><span class="wph" style="grid-row:4">IPA</span>';
    C.forEach(function (c, n) {
      var r = function (row, inner, cls) { return '<span ' + (cls ? 'class="' + cls + '" ' : '') + 'style="grid-row:' + row + '">' + inner + '</span>'; };
      if (c.sp) { h += r(1, '<span class="wpl">' + (c.l === '-' ? '-' : '&nbsp;') + '</span>') + r(2, '') + r(3, '') + r(4, ''); return; }
      h += '<span class="wpl ' + c.k + '" data-n="' + n + '" style="grid-row:1">' + esc(c.l) + '</span>' +
        '<span class="wpc zh" style="grid-row:2">' + c.t.join('') + '</span>' + '<span class="wpc kk" style="grid-row:3">' + c.t.join('') + '</span>' + '<span class="wpc ip" style="grid-row:4">' + c.t.join('') + '</span>';
    });
    G.innerHTML = h; document.getElementById('wpZ').textContent = zh || ''; var I = document.getElementById('wpI'); I.innerHTML = ic || '';
    var Tt = document.getElementById('wpT'); Tt.classList.remove('go');
    box.classList.add('on');
    /* 字 愈 大 愈 好，但 一定 放得下（直 的 iPad 也 是）*/
    var f = Math.min(170, Math.round(innerHeight * .17)); G.style.setProperty('--wf', f + 'px');
    var bw = box.querySelector('.wpb').clientWidth - 40, bh = innerHeight * .94;
    while (f > 40 && (G.scrollWidth > bw || box.querySelector('.wpb').scrollHeight > bh)) { f -= 4; G.style.setProperty('--wf', f + 'px'); }
    /* 動畫：字母 一個 一個 ➜ 注音 ➜ KK ➜ IPA ➜ 中文＋圖示 */
    var L = G.querySelectorAll('.wpl'), d = 0;
    [].forEach.call(L, function (x) { T.push(setTimeout(function () { x.classList.add('go'); }, d)); d += 110; });
    speak();
    ['zh', 'kk', 'ip'].forEach(function (k, j) { var at = d + 250 + j * 650;
      T.push(setTimeout(function () { G.querySelectorAll('.wph')[j + 1].classList.add('go'); [].forEach.call(G.querySelectorAll('.wpc.' + k), function (x) { x.classList.add('go'); }); }, at)); });
    T.push(setTimeout(function () { Tt.classList.add('go'); }, d + 250 + 3 * 650));
  };
  /* 老師 上課 版：點 卡片 上 的 英文 字（.tk）＝ 打開（引擎 本來 就 會 唸 那 個 字 ➜ 這裡 再 唸 一次 的 時候 先 停）*/
  document.addEventListener('click', function (e) {
    var t = e.target; if (!t.closest) return;
    var k = t.closest('#card .tk[data-w]'); if (!k || t.closest('button,.sub,.chip,#wpop')) return;
    var w = k.getAttribute('data-w') || ''; if (!/[A-Za-z]/.test(w) || /_/.test(w)) return;
    var z = k.querySelector('.zh'), ic = k.querySelector('.ic');
    window.WPOP(w, z ? z.textContent.trim() : '', ic ? ic.innerHTML : '');
  });
};
const HTML = '<script>/* 🔍 lesson/_wpop.js */\n(' + JS.toString() + ')();</script>';
module.exports = { CSS, HTML };
