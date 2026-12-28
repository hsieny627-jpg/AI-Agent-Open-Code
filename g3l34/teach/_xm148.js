/* g3l34/teach/_xm148.js — 三年級 第四課之後：🎄 Merry Christmas（2026-12-24 第一百四十八次，老師第 12 點；課本 Culture & Festivals）
 * 老師原話：「三年級：第四課之後：請根據我提供的課本截圖，請增加：Merry Christmas 的單字和句子以及秒懂動畫以及每一個單字的[單字發音秒懂頁面]。
 *   單字: gift, stocking, Christmas tree, Santa Claus. 句子：Merry Christmas. We wish you a Merry Christmas and a happy New Year.」
 * 中文照課本：耶誕樹、長襪、禮物、耶誕老人、耶誕快樂。
 * 做法：最後一個分頁「聖誕節」8 張卡 ＝ 🎬 3D 動畫（耶誕夜）＋單字 4 張＋4 個字統整＋句子 2 張；語音 ＝ 聖誕創意卡已經有的美式錄音（xmas/au/，不用重做）；
 *   3D 引擎 ＝ xmas/x3d.js（打開動畫那一張才載入；沒有 3D 的電腦 ＝ 用同一個場景的圖）；圖 xm/*.jpg ＝ node g3l34/teach/_xm_img.js 拍的。 */
const fs = require('fs'), path = require('path');
const P = (en, zh, o) => Object.assign({ en, zh, ic: '' }, o || {});
const pic = (k, o) => '<img class="ic" src="xm/' + k + '.jpg" alt=""' + (o || '') + '>';
const DOT = () => P('.', '。', { tight: 1 });
/* 4 個單字：代號、字卡上的字、課本中文、表格用 */
const W = [['gift', [P('gift', '禮物')], 'gift', '禮物'], ['stock', [P('stocking', '長襪')], 'stocking', '長襪'],
  ['tree', [P('Christmas', '耶誕'), P('tree', '樹')], 'Christmas tree', '耶誕樹'], ['santa', [P('Santa Claus', '耶誕老人')], 'Santa Claus', '耶誕老人']];
const PICD = k => '<div class="xpic ic">' + (k === 'santa' ? pic('santa') + '<b class="xem">🎅</b>' : pic(k)) + '</div>';
const S1 = () => [P('Merry', '快樂的'), P('Christmas', '耶誕節'), DOT()];
const S2 = () => [P('We', '我們', { hl: 'wp' }), P('wish', '祝福'), P('you', '你', { hl: 'wp' }), P('a', '一個', { br: 2 }), P('merry', '快樂的'), P('Christmas', '耶誕節'), P('and', '和', { br: 1 }), P('a', '一個'), P('happy', '快樂的'), P('New', '新的'), P('Year', '年'), DOT()];
/* 🎬 一幕一件事：上面一句中文、3D 場景、英文＋正下方中文、唸 2 次。h 主角、d 裝飾（代號, x, y, 大小）、bg 底圖、fx 特效 */
const SC = [
  { p: 'tree', cap: '① 耶誕樹亮起來了！', bg: 'btree', h: 'tree', fx: ['snow'], box: [.5, .44, .8, .84], tk: W[2][1], zh: '耶誕樹' },
  { p: 'stock', cap: '② 掛上長襪，等禮物！', bg: 'fire', d: [['stock', .5, .42, 4.8]], fx: ['gold'], tk: W[1][1] },
  { p: 'santa', cap: '③ 耶誕老人來了！', bg: 'cabin', h: 'sleigh', fx: ['snow'], box: [.5, .4, .86, .76], em: '🎅', tk: W[3][1] },
  { p: 'gift', cap: '④ 打開禮物！', bg: 'red', h: 'gift', fx: ['gold'], box: [.5, .37, .62, .72], tk: W[0][1] },
  { p: 'bells', cap: '⑤ 見面說：耶誕快樂！', bg: 'gold', h: 'bells', fx: ['snow'], box: [.5, .38, .7, .7], tk: S1(), zh: '耶誕 快樂。', s: 1 },
  { p: 'year', cap: '⑥ 給全家人的祝福', bg: 'royal', h: 'year', fx: ['fire'], box: [.5, .24, .6, .28], tk: S2(), zh: '我們 祝福 你 耶誕 快樂 和 新年 快樂。', s: 1, l: 1 }
];
const one = w => ({ type: 'sent', one: 1, kind: '單字', xpic: PICD(w[0]), tk: w[1].map(x => Object.assign({}, x)) });
const TAB = [
  { type: 'show', fn: 'xm4', kind: '🎬 耶誕夜', sc: SC, lines: [] }
].concat(W.map(one), [
  { type: 'focus', eqRow: 1, left: 1, kind: '4 個單字', title: '🎄 Christmas <small class="xz">耶誕節</small>', rows: W.map(w => [w[2], w[3], w[0] === 'santa' ? '🎅' : pic(w[0], ' data-t="1"')]) },
  { type: 'sent', zh: '耶誕 快樂。', xpic: '<div class="xpic ic sm">' + pic('bells') + '</div>', tk: S1() },
  { type: 'sent', zh: '我們 祝福 你 耶誕 快樂 和 新年 快樂。', xpic: '<div class="xpic ic sm">' + pic('year') + '</div>', tk: S2() }
]);

/* ── 語音：聖誕創意卡已經做好的（電腦聽寫檢查過）── */
const { akey } = require('../../tools/audio_pack');
const XA = JSON.parse(/=\s*(\{[\s\S]*\})/.exec(fs.readFileSync(path.join(__dirname, '../../xmas/au/aud.js'), 'utf8'))[1]);
const TX = ['gift', 'stocking', 'Christmas', 'tree', 'Christmas tree', 'Santa Claus', 'Merry', 'Merry Christmas.', 'We wish you a merry Christmas and a happy New Year.', 'We', 'wish', 'you', 'a', 'and', 'New', 'Year', 'Happy New Year!'];
const AUD = {}; TX.forEach(t => { const k = akey(t); if (!XA[k]) { AUD[k] = null; return; } if (!fs.existsSync(path.join(__dirname, '../../xmas/au', XA[k][0]))) throw new Error('聖誕語音不見了：' + t); AUD[k] = ['../../../xmas/au/' + XA[k][0], XA[k][1]]; });
const MISS = Object.keys(AUD).filter(k => !AUD[k]); MISS.forEach(k => { delete AUD[k]; });

const CSS = '#card .xpic{position:relative;width:max-content;margin:0 auto clamp(4px,1vh,14px)}#card .xpic img{display:block;height:clamp(170px,38vh,430px);width:auto;border-radius:22px;box-shadow:0 10px 34px rgba(0,0,0,.5),0 0 0 3px rgba(255,217,122,.75);animation:xmin .6s cubic-bezier(.2,1.4,.4,1) both}#card .xpic.sm img{height:clamp(120px,25vh,280px)}@keyframes xmin{from{opacity:0;transform:scale(.7) rotate(-3deg)}}' +
  '#card .xem{position:absolute;right:4%;bottom:2%;font-size:clamp(70px,17vh,190px);line-height:1;font-weight:400;filter:drop-shadow(0 6px 10px rgba(0,0,0,.55));animation:xmhi 1.5s .5s ease-in-out infinite alternate;transform-origin:50% 90%}@keyframes xmhi{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}' +
  '.fgrid:has(img.ic){width:max-content;max-width:none;padding-left:8px;padding-right:8px}.fgrid img.ic{height:1.55em;width:2.32em;border-radius:.2em;vertical-align:middle}.focus h2 .xz{font-size:.7em;color:#FFE27A}' +
  '.xm4{width:100%;display:flex;flex-direction:column;align-items:center;gap:clamp(6px,1.2vh,14px)}.xmst{position:relative;width:100%;max-width:calc(var(--u,5px)*190);height:calc(var(--u,5px)*100);border-radius:26px;overflow:hidden;background:#060b1e center/cover;box-shadow:0 0 0 3px rgba(255,217,122,.8),0 14px 40px rgba(0,0,0,.5)}.xmst canvas{position:absolute;left:0;top:0;width:100%;height:100%;opacity:0;transition:opacity .5s}.xmst.g canvas{opacity:1}' +
  '.xmcap{position:absolute;left:0;right:0;top:0;padding:.3em .6em .5em;text-align:center;font-size:calc(var(--u,5px)*7);font-weight:900;color:#FFE27A;text-shadow:0 2px 8px #000,0 0 3px #000;background:linear-gradient(rgba(4,8,26,.75),rgba(4,8,26,0))}.xmem{position:absolute;right:3%;top:30%;font-size:min(calc(var(--u,5px)*32),17vw);line-height:1;opacity:0;filter:drop-shadow(0 8px 14px rgba(0,0,0,.6))}.xmem.on{animation:xmsa 1.3s .5s cubic-bezier(.2,1.3,.4,1) both,xmhi 1.4s 1.9s ease-in-out infinite alternate}@keyframes xmsa{from{opacity:0;transform:translate(60vw,-20vh) scale(.3)}to{opacity:1;transform:none}}' +
  '.xmw{position:absolute;left:0;right:0;bottom:0;padding:calc(var(--u,5px)*8) 1% calc(var(--u,5px)*1.6);text-align:center;background:linear-gradient(rgba(4,8,26,0),rgba(4,8,26,.82) 45%,rgba(4,8,26,.94))}.xmw .line{transition:opacity .35s,transform .45s cubic-bezier(.2,1.5,.4,1)}.xmw.off .line,.xmw.off .xmz{opacity:0;transform:translateY(.5em) scale(.9)}.xmw .tk .ic{display:none!important}.xmw .tk .en{text-shadow:0 3px 10px #000}.xmst.w .xmw .tk .en{font-size:min(calc(var(--u,5px)*20),9.2vw)}.xmst.w .xmw .tk .zh{font-size:calc(var(--u,5px)*9)}.xmst.s .xmw .tk .en{font-size:min(calc(var(--u,5px)*12),9vw)}.xmst.s .xmw .tk .zh{font-size:calc(var(--u,5px)*6)}.xmz{display:block;font-size:min(calc(var(--u,5px)*7),3.9vw);font-weight:800;color:#fff;transition:opacity .35s}#card.no-full .xmz{display:none}' +
  '.xmbar{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;margin:-4px}.xmbar button{margin:4px;min-height:52px;padding:4px 18px;border-radius:16px;border:3px solid #6F86A6;background:#22324A;color:#fff;font-family:inherit;font-weight:900;font-size:clamp(20px,2.9vh,28px);line-height:1.1;cursor:pointer}.xmbar button.on{background:#FFD24A;color:#3A2600;border-color:#FFD24A}.xmbar button:disabled{opacity:.35}.xmbar i{display:inline-block;width:14px;height:14px;margin:4px 5px;border-radius:50%;background:#42587a}.xmbar i.on{background:#FFD24A;transform:scale(1.35)}' +
  /* 唸到的字會放大：兩個字中間留寬一點，才不會疊到 */ '#card.one .xpic~.wrap .tk+.tk{margin-left:clamp(24px,4.4vw,84px)}.xmst.w .xmw .tk+.tk{margin-left:clamp(16px,2.2vw,42px)}.xmst.s .xmw .tk+.tk:not(.tight){margin-left:clamp(6px,.9vw,18px)}' +
  /* 長句分兩行（直的螢幕三行）：We wish you｜a merry Christmas｜and a happy New Year. */ '.line:has(>.lbr){flex-wrap:wrap!important;justify-content:center;width:auto!important;max-width:100%;white-space:normal}.lbr{flex:0 0 100%;height:0;width:100%}.lbr.b2{display:none}@media (max-aspect-ratio:1/1),(min-height:1000px){.lbr.b2{display:block}}@media (min-aspect-ratio:1/1){.xmst .lbr.b2{display:none}}@media (min-aspect-ratio:1/1) and (max-width:1100px){.xmbar button{padding:4px 11px;margin:3px;min-height:48px;font-size:20px}.xmbar i{display:none}}#card .xpic~.wrap .line:has(>.lbr) .tk .en{font-size:clamp(28px,min(5.8vh,5.4vw),66px)}#card .xpic~.wrap .line:has(>.lbr) .tk .zh{font-size:clamp(20px,min(3.4vh,3vw),36px)}.xmst.l .xmw{padding-top:calc(var(--u,5px)*5)}.xmst.s.l .xmw .tk .en{font-size:max(28px,min(calc(var(--u,5px)*8.4),5vw))}.xmst.s.l .xmw .tk .zh{font-size:max(18px,min(calc(var(--u,5px)*5),2.7vw))}' +
  '@media (max-aspect-ratio:1/1){.xpic~.full{font-size:clamp(24px,3.9vw,40px)!important}}';

/* 網頁上跑的程式 */
const JS = function () {
  window.SHOW = window.SHOW || {}; var X = window.XM3 = { cv: null, E: null, st: 0, q: [] }, B = '../../xmas/';
  /* 3D 引擎：要演才載入（一次）；載不到、電腦不支援 ＝ 用同一個場景的圖 */
  function eng(f) { if (X.st === 2) return f(X.E); X.q.push(f); if (X.st) return; X.st = 1; if (location.protocol === 'file:') { X.st = 2; X.q.splice(0).forEach(function (g) { g(null); }); return; }   /* 離線直接開檔案：3D 讀不到底圖 ➜ 用拍好的圖 */ var L = ['lib/three.min.js', 'shapes.js', 'data.js', 'x3d.js'], k = 0, fin = function () { X.st = 2; X.q.splice(0).forEach(function (g) { g(X.E); }); };
    (function nx() { if (k >= L.length) { try { X.cv = document.createElement('canvas'); X.E = window.THREE && window.X3 ? window.X3(X.cv, { low: /[?&]low=1/.test(location.search) }) : null; } catch (e) { X.E = null; } fin(); return; } var s = document.createElement('script'); s.src = B + L[k++]; s.onload = nx; s.onerror = fin; document.head.appendChild(s); })(); }
  /* 換到別張卡 ＝ 3D 停下來（省電） */
  setInterval(function () { if (X.rt != null && X.box && !document.contains(X.box)) { window.RATE = X.rt; X.rt = null; } if (X.E && X.cv && X.on && !document.contains(X.cv)) { X.E.pause(); X.on = 0; } }, 400);
  SHOW.xm4 = function (box, c, api) {
    var n = c._k || 0, stop = 0, run = 0, L = c.sc, done = c._done; c._done = null; if (done) n = 0;
    box.innerHTML = '<div class="xm4"><div class="xmst"><div class="xmem"></div><div class="xmcap"></div><div class="xmw off"></div></div><div class="xmbar"><button data-a="pv">◀ 上一幕</button><button data-a="ps">⏸️ 暫停</button><button data-a="ag">🔁 再播一次</button><button data-a="sl">🐢 慢速</button>' + L.map(function () { return '<i></i>'; }).join('') + '<button data-a="nx">下一幕 ▶</button></div></div>';
    var st = box.querySelector('.xmst'), cap = box.querySelector('.xmcap'), w = box.querySelector('.xmw'), em = box.querySelector('.xmem'), bt = {}; [].forEach.call(box.querySelectorAll('button'), function (b) { bt[b.getAttribute('data-a')] = b; });
    /* 畫面多高 ＝ 卡片剩下的地方（按鈕不會被縮小）；裡面的字照畫面高度（--u ＝ 1%）*/
    (function () { var cs = getComputedStyle(card), H = card.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - box.querySelector('.xmbar').offsetHeight - 26; st.style.setProperty('--u', Math.max(2.6, Math.min(7, H / 100)) + 'px'); })();
    var T = function (f, ms) { var r = run; api.T(function () { if (r === run && !stop) f(); }, Math.round(ms * (c._slow ? 1.7 : 1))); };
    var hush = function () { try { sayStop(); } catch (e) {} };
    /* 🐢 慢速：這一張唸慢一點、每一拍久一點；離開這張卡就換回原本的語速 */
    function rate() { if (c._slow) { if (X.rt == null) X.rt = window.RATE; window.RATE = Math.min(X.rt, .62); } else if (X.rt != null) { window.RATE = X.rt; X.rt = null; } } X.box = st;
    function bars() { bt.ps.textContent = stop ? '▶️ 繼續' : '⏸️ 暫停'; bt.ps.className = stop ? 'on' : ''; bt.sl.className = c._slow ? 'on' : ''; bt.pv.disabled = n === 0; bt.nx.disabled = n === L.length - 1; [].forEach.call(box.querySelectorAll('.xmbar i'), function (x, k) { x.className = k === n ? 'on' : ''; }); }
    function talk(t, f) { var els = [].slice.call(w.querySelectorAll('.tk')), r = run, ok = 0, fin = function () { if (ok || r !== run || stop) return; ok = 1; f(); }; sayEls(els, { done: fin }); T(fin, 9000); }
    function play(k) { run++; stop = 0; n = c._k = k; hush(); rate(); var s = L[k]; bars(); st.className = 'xmst ' + (s.s ? 's' : 'w') + (s.l ? ' l' : '') + (X.st === 2 && X.E ? ' g' : ''); st.style.backgroundImage = 'url(xm/' + s.p + '.jpg)'; cap.textContent = s.cap; w.className = 'xmw off'; em.className = 'xmem'; em.textContent = s.em || ''; void em.offsetWidth; if (s.em) em.className = 'xmem on';
      w.innerHTML = lineHTML(s.tk) + (s.zh && s.s ? '<span class="xmz">' + s.zh + '</span>' : ''); if (window.applyMode) applyMode(); api.fit();
      var r = run; eng(function (E) { if (r !== run || !document.contains(st) || !E) return; if (X.cv.parentNode !== st) st.insertBefore(X.cv, st.firstChild); E.resize(st.clientWidth, st.clientHeight); E.set({ bgu: B + 'bg/' + s.bg + '.jpg', dark: 1, h: s.h || 'star', box: s.h ? s.box : [4, 4, .1, .1], fx: s.fx || [], d: s.d || [] }); E.pop(); E.play(); X.on = 1; st.classList.add('g'); });
      T(function () { w.className = 'xmw'; T(function () { talk(0, function () { T(function () { talk(1, function () { T(function () { if (k + 1 < L.length) play(k + 1); else { bars(); var d = done; done = null; if (d) d(); } }, 900); }); }, 650); }); }, 500); }, s.em ? 1500 : 900); }
    bt.pv.onclick = function () { done = null; play(Math.max(0, n - 1)); }; bt.nx.onclick = function () { done = null; play(Math.min(L.length - 1, n + 1)); }; bt.ag.onclick = function () { done = null; play(0); };
    function hold() { stop = 1; run++; hush(); w.className = 'xmw'; if (X.E) { X.E.pause(); X.on = 0; } bars(); }
    bt.ps.onclick = function () { if (stop) play(n); else hold(); };
    /* 點英文字 ＝ 動畫先暫停，再開那個字的發音秒懂頁；點別的地方不會重播 */
    var RT = box.firstChild; RT.addEventListener('click', function (e) { if (e.target.closest('.xmst .tk') && !stop) hold(); }, true); RT.addEventListener('click', function (e) { if (!e.target.closest('.xmst .tk')) e.stopPropagation(); }); bt.sl.onclick = function () { c._slow = !c._slow; play(n); };
    play(n);
  };
  /* 網址直接開到這一張（teach/index.html#t6）：引擎先畫好才載入這一段 ➜ 再畫一次才會演 */
  setTimeout(function () { try { if (CARDS[i] && CARDS[i].fn === 'xm4' && !document.querySelector('.xmst')) draw(0); } catch (e) {} }, 30);
};
/* 📝 複習題 5 題（題目、選項全英文；1 認讀、2 聽力、3～5 陷阱） */
const R = '🔊 Listen 1–4. Which one says this?', H = '🔊 What do you hear?', C = 'Which one is correct?';
const TQ = [
  { k: 'read', show: 'stocking', o: ['stocking', 'gift', 'Christmas tree', 'Santa Claus'], q: R, h: 'stocking ＝ 長襪。' },
  { k: 'listen', say: 'Christmas tree', o: ['Christmas tree', 'Christmas gift', 'Christmas stocking', 'Santa Claus'], q: H, h: 'tree ＝ 樹：Christmas tree ＝ 耶誕樹。' },
  { k: 'trap', o: ['Santa Claus', 'Christmas tree', 'stocking', 'gift'], q: '🎅 = ?', h: '耶誕老人 ＝ Santa Claus（兩個字都大寫）。' },
  { k: 'trap', o: ['gift', 'stocking', 'Santa Claus', 'Christmas tree'], q: '🎁 = ?', h: '禮物 ＝ gift。' },
  { k: 'trap', o: ['Merry Christmas.', 'Merry christmas.', 'merry Christmas.', 'Merry Christmas'], q: C, h: 'Christmas 第一個字母大寫；句子開頭大寫、最後有句點。' }
];
const TRX = { 'Merry Christmas.': '耶誕 快樂。', 'stocking': '長襪', 'gift': '禮物', 'Christmas tree': '耶誕樹', 'Santa Claus': '耶誕老人' };
/* 答錯頁：每一個英文字正下方的中文（2026-12-29：以前這 5 題的答錯頁沒有中文）*/
const GLX = { stocking: '長襪', gift: '禮物', christmas: '耶誕節', tree: '樹', santa: '耶誕', claus: '老人', merry: '快樂的' };
/* 引擎的卡片中間多放一張圖（只有這一頁） */
const REP = [["    tk.map(tkHTML).join('')+'</div></div>';", "    tk.map(function(x,n,a){return (x.br?'<i class=\"lbr b'+x.br+'\"></i>':'')+tkHTML(x,n,a)}).join('')+'</div></div>';", 1],
  ["'</span><div id=\"cardIn\">'+sceneHTML(c)+h+", "'</span><div id=\"cardIn\">'+sceneHTML(c)+(c.xpic||'')+h+", 1]];
module.exports = { TAB, CSS, HTML: '<script>(' + JS.toString() + ')()</script>', AUD, MISS, TQ, TRX, GLX, REP, SC, W };
