/* review2/_fair.js — ⚖️ 公平秒懂動畫（2026-12-24 第一百五十次）
 * 老師：「在前測、後測、動機問卷之前，請以秒懂動畫告訴學生：為求成績公平，請務必由作答學生自己一個人作答，另外一位同學嚴禁提示任何答案，以示公平。」
 * FAIR.show({k:'sv'｜'pre'｜'post'｜'rt'｜'x25'（25 題兩人輪流）, a:'🅰 40205'（作答的人）, b:'🅱 40206'（另一位；一個人一台 ＝ 空的）, go: 好了 })
 *   幕 1 ✖ 另一位說答案、用手指 ＝ 不公平 ➜ 幕 2 ✔ 另一位轉過去、自己作答 ＝ 公平 ➜ 兩張大卡，兩個人各按一下（答應）➜ 開始。
 *   同一台平板第二次以後（換問卷 ➜ 測驗、換人）＝ 只演幕 2（約 2 秒）。〔⏸️ 暫停〕〔🔁 再播一次〕〔🐢 慢速〕＝ score/_actl.js。
 * 量測：window.__NOFAIR ＝ 不演；window.__FAIRFAST ＝ 演很快。只寫 ES5。 */
var FAIR = (function () {
  var OV = null, SEEN = 0;
  var WHY = { sv: '問卷沒有對錯，答案只有你自己知道。', rt: '問卷沒有對錯，答案只有你自己知道。', pre: '前測分數低沒關係！自己做的分數，才看得到你進步多少。', post: '自己做的分數，才是你真正的進步！', x25: '一人一題輪流。自己答的題，才算自己的分數。' };
  var NM = { sv: '😊 心情問卷', rt: '🔁 回顧問卷', pre: '📝 前測', post: '📝 後測', x25: '🎮 25 題闖關' };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  /* 學生：臉（正面）／後腦勺（轉過去）兩種，用 class 切換 */
  function kid(x, y, shirt, dark, hair, L, long) {
    var top = long ? 'M-66 34C-76 -60 -34 -82 0 -82S76 -60 66 34C58 40 48 38 46 28C52 -8 44 -26 22 -34C-6 -20 -34 -24 -46 -14C-50 4 -46 18 -46 28C-48 38 -58 40 -66 34Z' : 'M-60 2C-68 -58 -32 -80 2 -80S70 -58 60 2C54 -20 44 -34 26 -38C0 -26 -30 -30 -44 -26C-52 -18 -56 -8 -60 2Z';
    var bk = long ? 'M-66 44C-78 -60 -34 -82 0 -82S78 -60 66 44C44 58 -44 58 -66 44Z' : 'M-60 18C-70 -58 -32 -80 0 -80S70 -58 60 18C48 50 -48 50 -60 18Z';
    return '<g transform="translate(' + x + ' ' + y + ')"><g class="fr-k fr-k' + L + '"><path d="M-84 178C-84 104 -50 74 0 74S84 104 84 178Z" fill="' + shirt + '"/><rect x="-15" y="46" width="30" height="36" rx="12" fill="#F2BE94"/>' +
      '<g class="fr-f"><path d="M-26 78Q0 100 26 78" fill="none" stroke="' + dark + '" stroke-width="7" stroke-linecap="round"/><circle cx="0" cy="134" r="27" fill="#fff"/><text x="0" y="147" text-anchor="middle" font-size="38" font-weight="900" fill="' + dark + '">' + L + '</text>' +
      '<circle cx="-57" cy="8" r="11" fill="#F2BE94"/><circle cx="57" cy="8" r="11" fill="#F2BE94"/><ellipse cx="0" cy="0" rx="57" ry="58" fill="#FFD9B8"/><path d="' + top + '" fill="' + hair + '"/>' +
      '<g class="fr-e"><ellipse cx="-20" cy="6" rx="7" ry="9" fill="#2B2140"/><ellipse cx="20" cy="6" rx="7" ry="9" fill="#2B2140"/><circle cx="-17.500" cy="2.500" r="2.600" fill="#fff"/><circle cx="22.500" cy="2.500" r="2.600" fill="#fff"/></g><circle cx="-36" cy="26" r="9" fill="#FF9E8E" opacity=".55"/><circle cx="36" cy="26" r="9" fill="#FF9E8E" opacity=".55"/>' +
      '<path class="fr-sm" d="M-14 30Q0 43 14 30" fill="none" stroke="#A5482E" stroke-width="5" stroke-linecap="round"/><ellipse class="fr-tk" cx="0" cy="34" rx="13" ry="11" fill="#8E2F25"/></g>' +
      '<g class="fr-b"><path d="' + bk + '" fill="' + hair + '"/></g></g></g>'; }
  var ART = '<svg class="fr-svg" viewBox="0 0 960 420" aria-hidden="true"><defs><linearGradient id="frD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D79A5B"/><stop offset="1" stop-color="#9C6330"/></linearGradient></defs>' +
    /* 🅰 藍、🅱 粉紅：跟大廳、25 題輪流的顏色一樣 */ kid(300, 156, '#42A5F5', '#0B3C6B', '#3A2618', 'A', 0) + kid(690, 156, '#F06292', '#880E4F', '#22253A', 'B', 1) +
    '<rect x="90" y="334" width="780" height="34" rx="12" fill="url(#frD)"/><rect x="130" y="368" width="30" height="46" fill="#7C4C22"/><rect x="800" y="368" width="30" height="46" fill="#7C4C22"/>' +
    '<g transform="translate(486 268)"><path d="M-40 66L40 66L26 40L-26 40Z" fill="#4A5570"/><rect x="-104" y="-70" width="208" height="128" rx="16" fill="#10131C"/><rect x="-92" y="-59" width="184" height="106" rx="8" fill="#EAF2FF"/>' +
    '<text x="0" y="-28" text-anchor="middle" font-size="30" font-weight="900" fill="#2B3A67">？</text><g fill="#BFD0F5"><rect x="-78" y="-16" width="72" height="24" rx="7"/><rect x="6" y="-16" width="72" height="24" rx="7"/><rect x="-78" y="14" width="72" height="24" rx="7"/><rect class="fr-op" x="6" y="14" width="72" height="24" rx="7"/></g></g>' +
    '<g class="fr-aa"><path d="M352 262C392 300 432 306 470 292" fill="none" stroke="#42A5F5" stroke-width="30" stroke-linecap="round"/><circle cx="478" cy="288" r="18" fill="#FFD9B8"/></g>' +
    '<g class="fr-ba"><path d="M604 270C576 288 562 288 548 290" fill="none" stroke="#F06292" stroke-width="28" stroke-linecap="round"/><circle cx="546" cy="290" r="17" fill="#FFD9B8"/><path d="M544 290L518 294" stroke="#FFD9B8" stroke-width="12" stroke-linecap="round"/></g>' +
    '<g class="fr-sp"><path d="M500 18h206a22 22 0 0 1 22 22v44a22 22 0 0 1-22 22h-52l-14 26l-22-26h-118a22 22 0 0 1-22-22V40a22 22 0 0 1 22-22Z" transform="translate(-62 -8)" fill="#fff" stroke="#E53935" stroke-width="6"/><text x="541" y="67" text-anchor="middle" font-size="36" font-weight="900" fill="#C62828">選這個！</text></g>' +
    '<g class="fr-no"><circle cx="150" cy="100" r="74" fill="#E53935" stroke="#fff" stroke-width="9"/><path d="M118 68L182 132M182 68L118 132" stroke="#fff" stroke-width="22" stroke-linecap="round"/></g>' +
    '<g class="fr-ye"><circle cx="150" cy="100" r="74" fill="#1DB954" stroke="#fff" stroke-width="9"/><path d="M112 102L140 130L190 74" fill="none" stroke="#fff" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/></g>' +
    '<g class="fr-qt"><path d="M812 60h70a18 18 0 0 1 18 18v40a18 18 0 0 1-18 18h-52l-22 20l4-20a18 18 0 0 1-18-18V78a18 18 0 0 1 18-18Z" fill="#fff" stroke="#1DB954" stroke-width="6"/><text x="847" y="114" text-anchor="middle" font-size="44">🤫</text></g></svg>';
  /* 一個詞不拆成兩行（在標點後面才換行）*/
  function nb(t) { return t.replace(/[^，、。！？]+[，、。！？]*/g, '<span class="fr-n">$&</span>'); }
  function T(f, ms) { if (window.__FAIRFAST) { setTimeout(f, 20); return; } if (typeof ACTL !== 'undefined') ACTL.T(f, ms); else setTimeout(f, ms); }
  function show(o) {
    if (window.__NOFAIR) { o.go(); return; }
    if (!OV) { OV = document.createElement('div'); OV.id = 'fairov'; document.body.appendChild(OV); }
    var two = !!o.b, short = SEEN > 0, my = {}; OV.__k = my; SEEN++;
    var card = function (id, c, who, t) { return '<button class="fr-c ' + c + '" id="' + id + '" disabled><b>' + esc(who) + '</b><span>' + nb(t) + '</span><i>👆 按一下</i></button>'; };
    OV.innerHTML = '<div class="fr-w"><div class="fr-h"><small>' + NM[o.k] + '開始以前</small>⚖️ 為求成績公平</div><div class="fr-t"><span>作答的人<em>自己一個人作答</em>，</span><span>' + (two ? '另外一位' : '旁邊的') + '同學<em class="r">嚴禁提示任何答案</em></span></div>' +
      '<div class="fr-s" id="frS">' + ART + '<div class="fr-cap" id="frC"></div></div><div class="fr-why">' + nb(WHY[o.k]) + '</div><div class="fr-cs">' +
      (two ? card('frB', 'b', o.b, o.k === 'x25' ? '輪到我才答，不提示' : '我不看、不說、不提示') : '') + card('frA', 'a', o.a, o.k === 'x25' ? '輪到我才答，不提示' : '我自己一個人作答') + '</div><div class="fr-ac" id="frAc"></div></div>';
    OV.className = 'on'; OV.scrollTop = 0; var S = document.getElementById('frS'), C = document.getElementById('frC'), B = document.getElementById('frB'), A = document.getElementById('frA');
    function st(n) { if (OV.__k !== my) return; S.className = 'fr-s p' + n; C.innerHTML = '<span>' + (n === 1 ? nb('✖ ' + (two ? '另一位' : '同學') + '說答案、用手指 ＝ 不公平') : n === 2 ? '✔ 自己一個人作答 ＝ 公平' : '') + '</span>'; C.className = 'fr-cap' + (n === 1 ? ' r' : n === 2 ? ' g' : ''); }
    function open() { if (OV.__k !== my) return; [A, B].forEach(function (b) { if (b && !b.classList.contains('ok')) { b.disabled = false; b.classList.add('go'); } }); }
    function play(full) { st(0); if (full) { T(function () { st(1); }, 350); T(function () { st(2); }, 3400); T(open, 5300); } else { T(function () { st(2); }, 300); T(open, 1700); } }
    function hit(b) { b.onclick = function () { if (b.disabled || b.classList.contains('ok')) return; b.classList.add('ok'); b.classList.remove('go'); b.querySelector('i').textContent = '✔ 我答應'; if (two && !(A.classList.contains('ok') && B.classList.contains('ok'))) return;
      setTimeout(function () { if (OV.__k !== my) return; if (typeof ACTL !== 'undefined') ACTL.off(); OV.__k = null; OV.className = ''; OV.innerHTML = ''; o.go(); }, window.__FAIRFAST ? 20 : 550); }; }
    hit(A); if (B) hit(B); if (typeof ACTL !== 'undefined' && !window.__FAIRFAST) ACTL.on(document.getElementById('frAc'), function () { play(true); }); if (typeof ACTL !== 'undefined' && ACTL.host) ACTL.host = OV; play(!short);
  }
  var CSS = '#fairov{position:fixed;inset:0;z-index:66;display:none;justify-content:center;align-items:flex-start;overflow:auto;padding:clamp(6px,1.4vh,16px) 14px;background:radial-gradient(ellipse at 50% 0,#26326E,#070B1E 75%);color:#fff;text-align:center;font-weight:900}#fairov.on{display:flex}' +
    '#fairov .fr-w{width:min(100%,1080px);margin:auto 0;display:flex;flex-direction:column;align-items:center;gap:clamp(6px,1.3vh,14px)}#fairov .fr-h{color:#FFE27A;font-size:clamp(30px,5vh,52px);line-height:1.2}#fairov .fr-h small{display:block;font-size:.5em;color:#BFD3FF}' +
    '#fairov .fr-t{font-size:clamp(23px,3.4vh,36px);line-height:1.4}#fairov .fr-t>span,#fairov .fr-n{display:inline-block}#fairov .fr-c .fr-n{font-size:inherit}#fairov em{font-style:normal;color:#7DF0A8;display:inline-block}#fairov em.r{color:#FF8A8A}' +
    '#fairov .fr-s{position:relative;width:min(100%,82vh,900px);background:linear-gradient(#DCEBFF,#F6FAFF);border-radius:26px;overflow:hidden;border:4px solid #6F86C9;transition:border-color .3s}#fairov .fr-s.p1{border-color:#E53935}#fairov .fr-s.p2{border-color:#1DB954}#fairov .fr-svg{display:block;width:100%;height:auto}' +
    '#fairov .fr-svg text{font-family:"Noto Sans TC","Microsoft JhengHei",sans-serif}#fairov .fr-svg g{transition:opacity .3s,transform .5s cubic-bezier(.3,1.4,.5,1);transform-box:fill-box}#fairov .fr-b,#fairov .fr-tk,#fairov .fr-sp,#fairov .fr-ba,#fairov .fr-no,#fairov .fr-ye,#fairov .fr-qt{opacity:0}' +
    '#fairov .fr-no,#fairov .fr-ye,#fairov .fr-sp,#fairov .fr-qt{transform:scale(.3);transform-origin:50% 50%}' +
    '#fairov .p1 .fr-kB{transform:translateX(-26px) rotate(-7deg);transform-origin:50% 100%}#fairov .p1 .fr-sp,#fairov .p1 .fr-no,#fairov .p1 .fr-ba{opacity:1;transform:none}#fairov .p1 .fr-kB .fr-tk{opacity:1}#fairov .p1 .fr-kB .fr-sm{opacity:0}#fairov .p1 .fr-no{transition-delay:.9s}#fairov .p1 .fr-kA .fr-e{transform:translateX(8px)}#fairov .p1 .fr-op{fill:#FF8A8A}' +
    '#fairov .p2 .fr-kB{transform:translateX(44px)}#fairov .p2 .fr-kB .fr-f{opacity:0}#fairov .p2 .fr-kB .fr-b,#fairov .p2 .fr-ye,#fairov .p2 .fr-qt{opacity:1;transform:none}#fairov .p2 .fr-ye{transition-delay:.7s}#fairov .p2 .fr-op{fill:#7DE3A5}' +
    '#fairov .fr-cap{min-height:1.7em;display:flex;align-items:center;justify-content:center;font-size:clamp(25px,3.9vh,42px);padding:2px 10px;background:#3A4676;color:#fff;transition:background .3s}#fairov .fr-cap.r{background:#C62828}#fairov .fr-cap.g{background:#138A40}' +
    '#fairov .fr-why{font-size:clamp(21px,2.8vh,29px);color:#FFE9A8}#fairov .fr-cs{display:flex;gap:14px;width:100%;justify-content:center;flex-wrap:wrap}' +
    '#fairov .fr-c{flex:1 1 320px;max-width:530px;min-height:clamp(104px,15vh,150px);border-radius:24px;border:4px solid #56689E;background:#1B2550;color:#fff;font:inherit;padding:8px 12px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;cursor:pointer;-webkit-tap-highlight-color:transparent}#fairov .fr-c b{font-size:clamp(23px,3.1vh,32px);color:#BFD3FF}#fairov .fr-c span{font-size:clamp(25px,3.6vh,38px);line-height:1.25}#fairov .fr-c i{font-style:normal;font-size:clamp(20px,2.5vh,26px);color:#FFE27A}' +
    '#fairov .fr-c:disabled{opacity:.6}#fairov .fr-c.a{border-color:#42A5F5}#fairov .fr-c.b{border-color:#EC407A}#fairov .fr-c.go{box-shadow:0 0 0 5px rgba(255,226,122,.55),0 0 30px rgba(255,226,122,.5)}#fairov .fr-c.ok{background:#138A40;border-color:#7DF0A8;opacity:1}#fairov .fr-c.ok i{color:#fff}' +
    '#fairov .fr-ac .actl{margin-top:0}@media (max-height:700px){#fairov .fr-s{width:min(100%,64vh)}}@media (orientation:portrait){#fairov .fr-s{width:min(100%,900px)}}';
  return { show: show, CSS: CSS, reset: function () { SEEN = 0; } };
})();
(function () { var s = document.createElement('style'); s.textContent = FAIR.CSS; document.head.appendChild(s); })();
