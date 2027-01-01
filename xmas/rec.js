/* 由 xmas/_build.js 產生（review2/_rec.js）*/
/* review2/_rec.js — 🎤 錄音 ＋ 發音／語調 計分（2026-12-07 第八十次；只寫 ES5，iPad iOS 14 也 能 跑）
 * 老師：「聆聽 該句 正確 發音 之後 進行 錄音；發音 70%＋語調 30% ＝ 該句 總分（百分制）」。2026-12-08 第八十五次 老師 改：發音 80%＋語調 20%。2026-12-17 第一百二十二次 老師 選 乙：發音 90%＋語調 10%、語調 最低 60（前測／後測 傳 w20 ＝ 維持 80／20）。
 * ● 錄音 只 在 平板 上 分析，聲音 檔 不 存、不 上傳。
 * ● 發音：① 聲音 特徵 比對（MFCC＋DTW；跟 網站 的 正確 發音 比，平板 自己 算）
 *         ② 平板 有 語音 辨識（webkitSpeechRecognition：iPad Safari、Chrome）＝ 再 看 每 個 字 有沒有 被 聽 出來（辨識 由 Apple／Google 服務 做）
 *         有 ② ➜ 發音 ＝ 字 60％＋聲音 40％；沒有 ② ➜ 只 用 ①。
 * ● 語調：音高 曲線（半音、對齊 DTW 路徑）跟 正確 發音 的 相關 ＋ 句尾 方向（直述句 往 下）。
 * ● 校正（review2/_verify_rec.js）：網站 女聲 ＝ 標準；男聲 同 一句 ＝ 高分、男聲 別 句 ＝ 低分。數字 在 CAL。
 * 用法：REC.open(cb) ➜ REC.start(onLevel, onAuto) ➜ REC.stop() ➜ REC.score(錄音, 標準 網址, {words, skip}) */
var REC = (function () {
  var CAL = { LO: 0.5, HI: 0.9, M0: 50, MK: 500, K: 2 };   /* 沒有 對照 句：DTW 距離 ≦LO ＝ 100、≧HI ＝ 0；有 對照 句：40＋400 ×（對照 句 平均 距離 − 這 句 距離）÷ 對照 句 平均（_verify_rec.js 校正）*/
  var AC = null, ST = null, SRC = null, PROC = null, BUF = [], ON = false, LV = null, AUTO = null, T0 = 0, VO = 0, SIL = 0, MAXMS = 9000, SR = null, SRTXT = [], SRDONE = null, NOSR = false, REF = {};
  /* 🔧 2026-12-29 第一百五十次（老師：「一開始可以錄音，但是後來第二次準備錄音的時候，平板卻無法錄音。」）
     iPad 會讓網頁的麥克風停住：睡著、換到別的 App、鬧鐘或來電、語音辨識卡住（WebKit 283419、321436）。以前網頁不知道，一直用那一支停住的麥克風 ➜ 怎麼按都錄不到。現在：
     ① 每次打開以前先看麥克風還活著嗎，停住了就換新的 ② 錄的時候每 0.3 秒看一次「真的有聲音進來嗎」，沒有 ➜ 自己重新打開，再請學生說一次（自動 2 次 ➜ 請學生按一下 ➜ 重新打開這一頁）
     ③ 錄完發現整段沒有聲音 ➜ 下一次全部換新的 ④ 離開畫面再回來 ➜ 下一次換新的 ⑤ 出問題的時候把原因記到雲端 rooms/9班級/r2mic/號碼（只有原因，沒有聲音）。量測 node review2/_verify_mic.js */
  var FRESH = 0, DEADN = 0, HL = 0, HEAL = 0, GEN = 0, W = 0, CBN = 0, LAST = 0, PK = 0, TP = 0, TK = 0, MXN = 9000, SLN = 1300, RATE = 48000, SROFF = 0, SOFT = 0, Z2 = 0, QUIET = 0, BADN = 0, SRN = 0, LOGN = 0, TIP = 0;
  /* iPad 的狀態除了 suspended，還有 interrupted（被打斷）：只要不是 running 就叫醒 */
  function ctx() { if (AC && AC.state === 'closed') AC = null; if (!AC) { var C = window.AudioContext || window.webkitAudioContext; AC = new C(); } if (AC.state !== 'running' && AC.resume) { try { var p = AC.resume(); if (p && p.then) p.then(null, function () {}); } catch (e) {} } return AC; }
  function shut() { var a = AC; AC = null; try { if (a && a.close && a.state !== 'closed') { var p = a.close(); if (p && p.then) p.then(null, function () {}); } } catch (e) {} }
  function track() { try { return (ST && ST.getAudioTracks()[0]) || null; } catch (e) { return null; } }
  function alive() { var t = track(); return !!t && t.readyState !== 'ended' && !t.muted; }
  function drop(s) { try { s.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {} }
  function mic() { return navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); }
  function log(w, x) { try { if (LOGN++ > 9 || typeof LDB === 'undefined' || !LDB.on || !LDB.on()) return; var id = String(window.SCID || sessionStorage.getItem('sc_ok') || ''), u = navigator.userAgent, v = /Version\/([\d.]+)/.exec(u) || /Chrome\/(\d+)/.exec(u), k = track(), t = Date.now(); if (!/^\d{5}$/.test(id)) return;
      LDB.must('PUT', 'rooms/9' + id.slice(0, 3) + '/r2mic/' + id + '/' + t.toString(36), { w: String(w).slice(0, 30), x: String(x == null ? '' : x).slice(0, 40), p: location.pathname.split('/').slice(-2).join('/').slice(-40), a: AC ? AC.state : '', m: k ? k.readyState + (k.muted ? ' muted' : '') : '', v: v ? v[1] : '', t: t }, 2); } catch (e) {} }
  try { document.addEventListener('visibilitychange', function () { if (document.hidden && ST) FRESH = 1; }); window.addEventListener('pagehide', function () { drop(ST); ST = null; shut(); }); } catch (e) {}
  function supported() { return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && (window.AudioContext || window.webkitAudioContext)); }
  var QTD = '';   /* 🤫 老師 2026-12-29 訊息 143：第一次打開麥克風以前先演「全程安靜」（score/_quiet.js）；網頁裡沒有那支程式 ＝ 照舊 */
  function open(cb) {
    var qw = window.QUIET && window.QUIET.rec ? window.QUIET.who() || '-' : ''; if (qw && QTD !== qw) { QTD = qw; ctx(); window.QUIET.rec(function () { open(cb); }); return; }   /* 同一頁換另一位學生 ＝ 再演一次；一定要寫 window.：這支程式裡面也有一個叫 QUIET 的數字 */
    if (FRESH || (ST && !alive())) { if (ST) log('reopen', FRESH ? 'fresh' : 'dead'); off(); FRESH = 0; }
    ctx(); if (ST) { cb(null); return; }
    gate(mic, function (e, s) { if (e) { log('open', e.name || e); cb(e); return; } ST = s; cb(null); });
  }
  /* 🎤 2026-12-24 第一百五十次（老師：「學生在錄音之前，請用秒懂動畫事先提醒學生：iPad 點選錄音之前，會跳出視窗，請務必點選：『同意』。」）
     這一頁第一次打開麥克風以前：畫一台 iPad ➜ 跳出小視窗 ➜ 手指點〔允許〕➜ 又跳一次、再點一次 ➜ 麥克風亮起來 ➜〔👌 我知道了〕➜ 才真的打開。
     ・iPad 真的會問兩次：麥克風、語音辨識（WebKit 原始碼 Source/WebCore/en.lproj/Localizable.strings），按鈕都是「允許／不允許」。
       兩個都在這裡先問完（warm），錄到一半才不會又被視窗打斷。
     ・已經允許過（permissions ＝ granted）＝ 不演；真的視窗跳出來的時候，後面一直有大字「點〔允許〕」。
     ・點到〔不允許〕➜〔🔄 再試一次〕（手指點的那一下，iPad 會再問一次）➜ 還是不行 ➜〔🔄 重新打開這一頁〕；真的不能錄 ＝〔先跳過〕（各頁原本的做法）。
     ・沒有麥克風、別的錯誤 ＝ 不攔，照各頁原本的做法。
     gate(打開麥克風的函式, function (錯誤, 聲音))：聖誕創意卡 XR.open 也用這一個。量測：window.__MICOK ＝ 不演；window.__MICFAST ＝ 演很快。 */
  var PM = '', PASS = 0, MQ = null, MQT = [], MQN = 0;
  try { if (navigator.permissions && navigator.permissions.query) navigator.permissions.query({ name: 'microphone' }).then(function (p) { PM = p.state; p.onchange = function () { PM = p.state; }; }, function () {}); } catch (e) {}
  function gate(get, cb) {
    var skip = !!(window.__MICOK || PM === 'granted'), tries = 0, tok = 0;
    function out(e) { tok++; mq(''); cb(e); }
    function run() {
      var my = ++tok, t0 = Date.now(), hint = setTimeout(function () { if (my === tok) mq('wait', { none: function () { tok++; mq('no2', { skip: function () { out('no'); } }); }, ms: skip || PASS ? 4000 : 9000 }); }, skip || PASS ? 1200 : 0);
      tries++;
      get().then(function (s) { clearTimeout(hint); if (my !== tok) { try { s.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {} return; }
        if (skip || PASS) { PASS = 1; mq(''); cb(null, s); return; }
        PASS = 1; warm(function () { mq('ok'); mqLater(900, function () { mq(''); cb(null, s); }); }); },
        function (e) { clearTimeout(hint); if (my !== tok) return; var n = e && e.name || ''; if (n !== 'NotAllowedError' && n !== 'PermissionDeniedError') { mq(''); cb(e || 'no'); return; }
          mq(tries > 1 || (Date.now() - t0 < 250 && PM === 'denied') ? 'no2' : 'no', { again: run, skip: function () { out(e); } }); });
    }
    if (skip || PASS || PM === 'denied') run(); else mq('show', { go: run });
  }
  /* iPad 的第二個視窗（語音辨識）也先問完；沒有這個功能、不給用 ＝ 直接往下（分數只用聲音比對，跟以前一樣）*/
  function warm(next) {
    var C = window.SpeechRecognition || window.webkitSpeechRecognition, r, d = false, w = 0, z = 0; if (!C || NOSR) { next(); return; }
    function fin() { if (d) return; d = true; clearTimeout(w); clearTimeout(z); srKill(r); next(); }
    try { r = new C(); r.lang = 'en-US'; r.interimResults = false; r.continuous = false;
      r.onstart = function () { clearTimeout(z); z = setTimeout(fin, 1500); setTimeout(function () { try { r.stop(); } catch (e) { fin(); } }, 150); };
      r.onerror = function (e) { var k = e && e.error; if (k === 'not-allowed' || k === 'service-not-allowed' || k === 'network') NOSR = true; fin(); };
      r.onend = fin; r.start(); w = setTimeout(function () { if (!d) mq('wait2', { none: fin, ms: 4000 }); }, 700); z = setTimeout(fin, 20000);
    } catch (e) { fin(); }
  }
  function mqLater(ms, f) { MQT.push(setTimeout(f, window.__MICFAST ? 30 : ms)); }
  function mq(st, o) {
    o = o || {}; MQT.forEach(clearTimeout); MQT = []; MQN++; if (!st) { if (MQ) { MQ.parentNode && MQ.parentNode.removeChild(MQ); MQ = null; } return; }
    if (!document.getElementById('mcqcss')) { var c = document.createElement('style'); c.id = 'mcqcss'; c.textContent = MQCSS; document.head.appendChild(c); }
    if (!MQ) { MQ = document.createElement('div'); MQ.id = 'mcq'; document.body.appendChild(MQ); }
    MQ.setAttribute('data-st', st); MQ.scrollTop = 0;
    var H = MQ, N = function (t) { return '<span class="mcq-n">' + t + '</span>'; }, B = function (id, cls, t) { return '<button id="' + id + '" class="mcq-b ' + cls + '">' + t + '</button>'; }, on = function (id, f) { var b = document.getElementById(id); if (b) b.onclick = f; };
    if (st === 'show') { var seen = 0; try { seen = +localStorage.getItem('micseen') || 0; } catch (e) {}
      H.innerHTML = '<div class="mcq-t">🎤 ' + N('錄音之前，') + N('先看這裡') + '</div><div class="mcq-s">' + N('iPad 跳出視窗，') + N('務必點<em>〔允許〕</em>') + N('才能錄音') + '</div>' +   /* 2026-12-29 老師訊息 148：「錄音之前，iPad 跳出來的視窗, 請務必 點 :「允許」，才能夠錄音。」＋秒懂圖示 */
        '<div class="mcq-x"><div class="mcq-p" id="mcqP"><div class="mcq-m">🎤</div><div class="mcq-ok">可以錄音了！</div>' +
        '<div class="mcq-w"><div class="mcq-q" id="mcqQ"></div><div class="mcq-r"><span class="n">不允許</span><span class="y">允許</span></div></div><div class="mcq-f">👆</div></div>' +
        '<div class="mcq-c"><div class="mcq-k y"><span>〔允許〕</span><span>➜</span><span class="mk">🎤</span><span>可以錄音</span></div><div class="mcq-k n"><span>〔不允許〕</span><span>➜</span><span class="mk">🎤</span><span>不能錄音</span></div></div></div>' +
        '<div class="mcq-l">' + N('跳出 2 次，') + N('就點 2 次<em>〔允許〕</em>') + '</div>' + B('mcqGo', 'go', seen ? '👌 我知道了，打開麥克風' : '👀 先看一次……');
      var P = document.getElementById('mcqP'), g = document.getElementById('mcqGo'); if (!seen) g.disabled = true;
      g.onclick = function () { if (g.disabled) return; try { localStorage.setItem('micseen', '1'); } catch (e) {} o.go(); };
      var Q = ['允許這個網站使用您的<br>麥克風？', '允許這個網站使用<br>語音辨識？'], step = function (c) { P.className = 'mcq-p ' + c; };
      (function loop() { var t = 0, at = function (d, f) { t += d; mqLater(t, f); }; step('');
        [0, 1].forEach(function (k) { at(k ? 250 : 350, function () { document.getElementById('mcqQ').innerHTML = Q[k]; step('w'); }); at(650, function () { step('w f'); }); at(620, function () { step('w f tap'); }); at(480, function () { step('f'); }); });
        at(250, function () { step('done'); if (g.disabled) { g.disabled = false; g.textContent = '👌 我知道了，打開麥克風'; } }); at(2200, loop); })(); return; }
    if (st === 'wait' || st === 'wait2') { H.innerHTML = '<div class="mcq-t big">' + (st === 'wait2' ? '又跳出來了，再點一次' : '現在點') + '<em>〔允許〕</em></div><div class="mcq-a">👇</div><div class="mcq-gap"></div><div class="mcq-a">👆</div><div class="mcq-t big">點〔允許〕才能錄音</div>'; if (o.none) mqLater(o.ms || 9000, function () { var d = document.createElement('button'); d.className = 'mcq-b sm'; d.id = 'mcqNo'; d.textContent = '沒有跳出視窗？按這裡'; H.appendChild(d); d.onclick = o.none; }); return; }
    if (st === 'ok') { H.innerHTML = '<div class="mcq-big">✅</div><div class="mcq-t big">麥克風打開了！</div><div class="mcq-s">準備開始說……</div>'; return; }
    if (st === 'slp') { H.innerHTML = '<div class="mcq-big">🎤</div><div class="mcq-t">麥克風停住了</div><div class="mcq-s">' + N('按下面的按鈕，') + N('重新打開，') + N('再說一次') + '</div>' + B('mcqGo2', 'go', '🎤 重新打開麥克風') + B('mcqRl', 'sm', '🔄 重新打開這一頁'); document.getElementById('mcqGo2').onclick = o.go; document.getElementById('mcqRl').onclick = function () { location.reload(); }; return; }
    if (st === 'no') { H.innerHTML = '<div class="mcq-big">😮</div><div class="mcq-t">剛剛點到〔不允許〕了</div><div class="mcq-s">' + N('沒關係！') + N('再按一次，') + N('這次點<em>〔允許〕</em>') + '</div>' + B('mcqRe', 'go', '🔄 再試一次') + B('mcqSk', 'sm', '這台不能錄音，先跳過'); }
    else { H.innerHTML = '<div class="mcq-big">🎤</div><div class="mcq-t">麥克風還是關著</div><div class="mcq-s">' + N('① 按〔重新打開這一頁〕　') + N('② 跳出視窗，') + N('點<em>〔允許〕</em>') + '</div>' + B('mcqRl', 'go', '🔄 重新打開這一頁') + B('mcqSk', 'sm', '這台不能錄音，先跳過') +
      '<div class="mcq-l">還是不行，請舉手找老師。<br>老師：按網址列左邊的圖示 ➜ 網站設定 ➜ 麥克風 ➜ 允許</div>'; }
    on('mcqRe', o.again); on('mcqSk', o.skip); on('mcqRl', function () { location.reload(); });
  }
  var MQCSS = '#mcq{all:initial;position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147480000;display:flex;flex-direction:column;align-items:center;justify-content:safe center;gap:clamp(8px,1.8vh,22px);padding:14px;box-sizing:border-box;background:rgba(5,9,26,.97);color:#fff;font-family:"Noto Sans TC","Microsoft JhengHei",sans-serif;font-weight:900;font-size:20px;line-height:1.35;text-align:center;overflow:auto}' +
    '#mcq div,#mcq b,#mcq em,#mcq span,#mcq button{all:unset;box-sizing:border-box}#mcq div{display:block}#mcq .mcq-n{display:inline-block}' +
    '#mcq .mcq-t{color:#FFE27A;font-size:clamp(32px,5.6vh,58px)}#mcq .mcq-t.big{font-size:clamp(34px,min(7.4vh,9vw),84px)}#mcq .mcq-s{font-size:clamp(26px,4.2vh,44px)}#mcq .mcq-l{font-size:clamp(22px,3vh,32px);color:#C9D6F5;max-width:980px}' +
    '#mcq em{color:#5DF29A;margin:0 .1em}#mcq b.y{color:#5DF29A}#mcq .mcq-big{font-size:clamp(80px,17vh,170px);line-height:1.1}' +
    '#mcq .mcq-p{position:relative;width:min(90vw,66vh,760px);height:calc(min(90vw,66vh,760px)/1.5);flex:none;border:clamp(9px,1.6vh,16px) solid #0B0E18;outline:3px solid #55627F;border-radius:clamp(22px,4vh,40px);background:linear-gradient(160deg,#EAF2FF,#C3D8FF);overflow:hidden;font-size:clamp(17px,min(3.6vw,3vh),32px)}' +
    '#mcq .mcq-m{position:absolute;left:0;right:0;top:20%;font-size:5.4em;line-height:1;filter:grayscale(1);opacity:.32;transition:all .45s cubic-bezier(.3,1.7,.5,1)}#mcq .mcq-ok{position:absolute;left:0;right:0;bottom:11%;font-size:1.7em;color:#0B7A3B;opacity:0;transition:opacity .3s}' +
    '#mcq .done .mcq-m{filter:drop-shadow(0 0 .22em #17C964);opacity:1;transform:scale(1.18)}#mcq .done .mcq-ok{opacity:1}' +
    '#mcq .mcq-w{position:absolute;left:50%;top:50%;width:80%;transform:translate(-50%,-50%) scale(.55);opacity:0;background:#FCFCFF;color:#10131C;border-radius:1em;box-shadow:0 .5em 1.8em rgba(8,16,50,.45);transition:transform .32s cubic-bezier(.3,1.6,.5,1),opacity .2s;overflow:hidden}#mcq .w .mcq-w{transform:translate(-50%,-50%) scale(1);opacity:1}' +
    '#mcq .mcq-q{padding:.8em .6em;font-size:1.12em;line-height:1.35}#mcq .mcq-r{display:grid;grid-template-columns:1fr 1fr;border-top:2px solid #C9CEDB}#mcq .mcq-r span{padding:.6em 0;font-size:1.36em;color:#0A6CFF;transition:background .15s,color .15s}#mcq .mcq-r .n{border-right:2px solid #C9CEDB;color:#8A93A6}#mcq .mcq-r .y{background:#DDF8E7;color:#0B7A3B}#mcq .tap .mcq-r .y{background:#17C964;color:#fff}' +
    '#mcq .mcq-f{position:absolute;left:86%;top:98%;font-size:3.4em;line-height:1;transform:translate(-50%,0);opacity:0;transition:left .5s ease-out,top .5s ease-out,transform .14s,opacity .2s;filter:drop-shadow(0 3px 5px rgba(0,0,0,.45))}#mcq .f .mcq-f{left:80%;top:68%;opacity:1}#mcq .tap .mcq-f{transform:translate(-50%,-.12em) scale(.82)}' +
    '#mcq .mcq-b{cursor:pointer;min-height:clamp(66px,10vh,100px);padding:0 1.2em;border-radius:26px;font-size:clamp(26px,4.2vh,42px);display:flex;align-items:center;justify-content:center;-webkit-tap-highlight-color:transparent}#mcq .mcq-b.go{width:min(92vw,760px);color:#05301A;background:linear-gradient(#9BF5B8,#2BCB6C);box-shadow:0 8px 0 #12783C}#mcq .mcq-b.go:disabled{background:#46527A;color:#D5DEF7;box-shadow:none}#mcq .mcq-b.sm{min-height:62px;font-size:clamp(22px,3vh,28px);color:#DCE6FF;border:3px solid #6F7FB0}' +
    '#mcq .mcq-gap{height:min(36vh,360px);flex:none}#mcq .mcq-a{font-size:clamp(44px,8vh,84px);line-height:1;animation:mcqa .7s ease-in-out infinite alternate}@keyframes mcqa{to{transform:translateY(12px)}}' +
    '#mcq .mcq-x{display:flex;align-items:center;justify-content:center;width:100%}#mcq .mcq-c{flex:none;margin-left:clamp(14px,2.6vw,40px)}#mcq .mcq-k{display:flex;align-items:center;justify-content:center;padding:.45em .7em;margin:clamp(8px,1.6vh,18px) 0;border-radius:.7em;font-size:clamp(25px,min(4.6vh,3vw),46px);line-height:1.3;white-space:nowrap}#mcq .mcq-k span+span{margin-left:.32em}' +
    '#mcq .mcq-k.y{background:#0C5A33;box-shadow:inset 0 0 0 4px #5DF29A}#mcq .mcq-k.n{background:#4A1524;box-shadow:inset 0 0 0 4px #FF8C9A;color:#FFD9DF}#mcq .mcq-k .mk{position:relative;font-size:1.5em;line-height:1;padding-right:.36em}#mcq .mcq-k .mk:after{content:"✔";position:absolute;right:0;bottom:-.1em;font-size:.62em;line-height:1;color:#5DF29A;text-shadow:0 0 .12em #062,0 0 .12em #062}#mcq .mcq-k.n .mk{filter:none}#mcq .mcq-k.n .mk:after{content:"✖";color:#FF4D61;text-shadow:0 0 .12em #300,0 0 .12em #300}' +
    '@media (max-height:520px){#mcq .mcq-p{width:min(70vw,56vh);height:calc(min(70vw,56vh)/1.5)}#mcq .mcq-m{font-size:3.7em;top:15%}#mcq .mcq-ok{bottom:7%}}@media (max-aspect-ratio:1/1){#mcq .mcq-s{font-size:clamp(26px,min(4.2vh,4.7vw),44px)}#mcq .mcq-x{display:block}#mcq .mcq-p{margin:0 auto;width:min(84vw,48vh);height:calc(min(84vw,48vh)/1.5);font-size:clamp(17px,min(3.1vw,2.3vh),30px)}#mcq .mcq-m{font-size:4.5em;top:15%}#mcq .mcq-ok{bottom:8%}#mcq .mcq-c{margin:clamp(8px,1.4vh,16px) 0 0;display:flex;flex-direction:column;align-items:center}#mcq .mcq-k{width:min(90vw,560px);margin:6px 0;font-size:clamp(25px,4vw,40px)}}';
  function off() { drop(ST); ST = null; shut(); }   /* 下一次打開 ＝ 麥克風、聲音程式全部換新的 */
  function close() { ON = false; AUTO = null; HEAL = 0; clearInterval(W); unplug(); srKill(SR); off(); }
  /* lim：{max 最長幾毫秒, sil 說完安靜多久自動停}；沒寫 ＝ 照舊 9 秒、1.3 秒。最後一句比較長、中間會停一下 ➜ 放寬（2026-12-26 第一百五十次） */
  function start(onLevel, onAuto, lim) { MXN = (lim && lim.max) || MAXMS; SLN = (lim && lim.sil) || 1300;
    ON = true; HQ = 0; QT = lim && lim.nosr ? 1 : 0; LV = onLevel; AUTO = onAuto; SRDONE = null; HL = HEAL = SROFF = SOFT = Z2 = BADN = 0; zero(); watch();
    if (FRESH || !alive()) { FRESH = 0; HEAL = 1; off(); ctx(); grab(1); return; }   /* 有的網頁「再說一次」不會先打開麥克風 */
    plug(); srStart(); }
  /* 2027-01-01 老師按〔🔒 上鎖〕（live/_xlive_rt.js 的 xhold）：錄到一半 ➜ 先拔掉麥克風、停掉辨識；開鎖 ➜ 這一次從頭錄。REC.drop（這裡叫 toss，因為 drop 是上面那個關麥克風的）＝ 丟掉這一次，不分析 */
  var HQ = 0, QT = 0;
  function toss() { ON = false; AUTO = null; HEAL = HQ = 0; clearInterval(W); unplug(); srKill(SR); }
  try { window.addEventListener('xhold', function (e) { if (e.detail) { if (ON && !HEAL) { HQ = 1; unplug(); srKill(SR); } return; } if (!HQ) return; HQ = 0; if (!ON) return; zero(); plug(); if (!SROFF) srStart(); if (!QT) tip(2); }); } catch (e) {}
  function zero() { BUF = []; T0 = Date.now(); VO = 0; SIL = 0; SRTXT = []; }
  function plug() {
    var my = ++GEN, a; CBN = LAST = PK = TK = 0; TP = Date.now();
    try { a = ctx(); RATE = a.sampleRate; SRC = a.createMediaStreamSource(ST); PROC = (a.createScriptProcessor || a.createJavaScriptNode).call(a, 4096, 1, 1); } catch (e) { SRC = PROC = null; return; }   /* 接不上 ➜ watch 會發現 ➜ 重新打開 */
    PROC.onaudioprocess = function (e) {
      if (!ON || my !== GEN) return; var x = e.inputBuffer.getChannelData(0), c = new Float32Array(x.length), s = 0, i; for (i = 0; i < x.length; i++) { c[i] = x[i]; s += x[i] * x[i]; } BUF.push(c); CBN++; LAST = Date.now(); if (s > PK) PK = s;
      var r = Math.sqrt(s / x.length); if (LV) LV(Math.min(1, r * 12));
      var dt = x.length / RATE * 1000; if (r > 0.02) { VO += dt; SIL = 0; } else if (VO > 300) SIL += dt;
      if ((VO > 400 && SIL > SLN) || Date.now() - T0 > MXN) { if (AUTO) { var f = AUTO; AUTO = null; setTimeout(f, 0); } }
    };
    SRC.connect(PROC); PROC.connect(a.destination);
  }
  function unplug() { GEN++; try { if (PROC) PROC.onaudioprocess = null; if (SRC) SRC.disconnect(); if (PROC) PROC.disconnect(); } catch (e) {} SRC = PROC = null; }
  /* 每 0.3 秒看一次：真的有聲音進來嗎？連續兩次都不對才算停住（平板忙一下不算）*/
  function watch() { clearInterval(W); W = setInterval(function () {
    if (!ON) { clearInterval(W); return; } if (HEAL) return; TK++; var now = Date.now(), t = track(), y = '';
    if (now - T0 > MXN + 1500) { if (AUTO) { var f = AUTO; AUTO = null; f(); } return; }   /* 時間到一定會停，不會卡住 */
    if (!t || t.readyState === 'ended') y = 'ended'; else if (t.muted && now - TP > 900) y = 'muted'; else if (!CBN && now - TP > 1200) y = 'nothing'; else if (CBN && now - LAST > 1400) y = 'stopped'; else if (CBN > 8 && !PK && now - TP > 2000) { if (SOFT || QUIET) Z2 = 1; else y = 'zero'; }
    if (!y || TK < 4) { BADN = 0; return; } if (++BADN < 2) return; BADN = 0; if (y === 'zero') SOFT = 1; heal(y);
  }, 300); }
  function heal(y) { HEAL = 1; HL++; log(y, HL); unplug(); srKill(SR); if (HL > 1) SROFF = 1; off(); PASS = 1;
    if (HL > 3) { mq('no2', { skip: function () { mq(''); HEAL = 0; give(); } }); return; }
    if (HL > 2) { mq('slp', { go: function () { mq(''); ctx(); grab(); } }); return; }
    grab(); }
  function grab(a) { gate(mic, function (e, s) { if (!ON) { drop(s); HEAL = 0; return; } if (e) { log('heal', e.name || e); HEAL = 0; give(); return; }
    ST = s; zero(); plug(); if (!SROFF) srStart(); HEAL = 0; tip(a); }); }
  function give() { FRESH = 1; if (AUTO) { var f = AUTO; AUTO = null; f(); } }
  function tip(a) { var d = document.getElementById('mcqtip'); if (!d) { d = document.createElement('div'); d.id = 'mcqtip'; d.style.cssText = 'position:fixed;left:50%;top:12px;transform:translateX(-50%);z-index:2147479000;pointer-events:none;background:#0B7A3B;color:#fff;font:900 clamp(24px,3.6vh,38px)/1.3 "Noto Sans TC","Microsoft JhengHei",sans-serif;padding:12px 26px;border-radius:22px;border:3px solid #9BF5B8;text-align:center;max-width:92vw'; document.body.appendChild(d); } d.textContent = a === 2 ? '🎤 請再說一次' : a ? '🎤 麥克風打開了，請說' : '🎤 麥克風打開了，請再說一次'; clearTimeout(TIP); TIP = setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, 3200); }
  function srStart() {
    var C = window.SpeechRecognition || window.webkitSpeechRecognition, r; if (!C || NOSR || SROFF) return;
    try {
      r = SR = new C(); r.lang = 'en-US'; r.interimResults = false; r.maxAlternatives = 5; r.continuous = false;
      r.onresult = function (e) { for (var i = 0; i < e.results.length; i++) for (var j = 0; j < e.results[i].length; j++) SRTXT.push(String(e.results[i][j].transcript || '')); };
      r.onerror = function (e) { var k = e && e.error; if (k === 'not-allowed' || k === 'service-not-allowed' || k === 'audio-capture' || k === 'network') NOSR = true; if (SR === r && SRDONE) { var f = SRDONE; SRDONE = null; f(); } };
      r.onend = function () { if (SR !== r) return; SR = null; if (SRDONE) { var f = SRDONE; SRDONE = null; f(); } };   /* 上一次的辨識晚一點才結束，不可以把這一次的關掉 */
      r.start();
    } catch (e) { SR = null; }
  }
  function srKill(r) { if (!r) return; if (SR === r) SR = null; try { r.onresult = r.onerror = r.onend = r.onstart = null; r.abort(); } catch (e) {} }
  /* 停 ➜ 等 辨識 結果（最多 1.6 秒）➜ cb({pcm, sr, txt:[…], srOk, dead 整段沒有聲音進來}) */
  function stop(cb) {
    var dead = !CBN || !PK, r = SR; ON = false; AUTO = null; HEAL = HQ = 0; clearInterval(W); unplug();
    var n = 0, i, k = 0; for (i = 0; i < BUF.length; i++) n += BUF[i].length; var pcm = new Float32Array(n); for (i = 0; i < BUF.length; i++) { pcm.set(BUF[i], k); k += BUF[i].length; }
    var out = { pcm: pcm, sr: RATE, txt: SRTXT, srOk: false, dead: dead }, done = false;
    if (dead) { FRESH = 1; DEADN++; log('dead', DEADN); } else { DEADN = 0; if (Z2) QUIET = 1; if (HL === 2) { NOSR = true; log('sr', 'off'); } }   /* 這台安靜的時候本來就是 0（不是停住）➜ 以後不為了這個重新打開 */
    function fin(late) { if (done) return; done = true; if (SRDONE === fin) SRDONE = null; if (late === 1) { SRN++; if (SRN > 1) { NOSR = true; log('sr', 'hang'); } } else if (SRTXT.length) SRN = 0; if (r && SR === r) srKill(r); out.txt = SRTXT.slice(); out.srOk = out.txt.length > 0; cb(out);
      if (dead && DEADN > 1) setTimeout(function () { if (!ON) mq('no2', { skip: function () { mq(''); } }); }, 500); }   /* 連續兩次整段沒有聲音 ➜ 請學生重新打開這一頁 */
    if (r) { SRDONE = fin; try { r.stop(); } catch (e) { fin(); } setTimeout(function () { fin(1); }, 1600); } else fin();
  }
  /* ── 聲音 特徵 ── */
  function resample(x, sr) { if (sr === 16000) return x; var r = sr / 16000, n = Math.floor(x.length / r), y = new Float32Array(n), i;
    for (i = 0; i < n; i++) { var p = i * r, a = Math.floor(p), f = p - a, s = 0, c = 0, w = Math.max(1, Math.floor(r)), j; for (j = 0; j < w && a + j < x.length; j++) { s += x[a + j]; c++; } y[i] = c ? s / c : 0; } return y; }
  var FFTN = 512, MEL = null, HAM = null;
  function melInit() {
    if (MEL) return; HAM = new Float32Array(400); var i; for (i = 0; i < 400; i++) HAM[i] = 0.54 - 0.46 * Math.cos(2 * Math.PI * i / 399);
    var nb = 26, lo = 80, hi = 7600, m = function (f) { return 2595 * Math.log(1 + f / 700) / Math.LN10; }, im = function (v) { return 700 * (Math.pow(10, v / 2595) - 1); }, pts = [], b;
    for (i = 0; i < nb + 2; i++) pts.push(Math.floor((FFTN + 1) * im(m(lo) + (m(hi) - m(lo)) * i / (nb + 1)) / 16000));
    MEL = []; for (b = 1; b <= nb; b++) { var w = new Float32Array(FFTN / 2 + 1); for (i = pts[b - 1]; i < pts[b]; i++) w[i] = (i - pts[b - 1]) / Math.max(1, pts[b] - pts[b - 1]); for (i = pts[b]; i <= pts[b + 1]; i++) w[i] = (pts[b + 1] - i) / Math.max(1, pts[b + 1] - pts[b]); MEL.push(w); }
  }
  function fft(re, im) { var n = re.length, i, j = 0, k, l, t; for (i = 1; i < n; i++) { var bit = n >> 1; for (; j & bit; bit >>= 1) j ^= bit; j ^= bit; if (i < j) { t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } }
    for (l = 2; l <= n; l <<= 1) { var a = -2 * Math.PI / l, wr = Math.cos(a), wi = Math.sin(a); for (i = 0; i < n; i += l) { var cr = 1, ci = 0; for (k = 0; k < l / 2; k++) { var ur = re[i + k], ui = im[i + k], vr = re[i + k + l / 2] * cr - im[i + k + l / 2] * ci, vi = re[i + k + l / 2] * ci + im[i + k + l / 2] * cr;
      re[i + k] = ur + vr; im[i + k] = ui + vi; re[i + k + l / 2] = ur - vr; im[i + k + l / 2] = ui - vi; t = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = t; } } } }
  function feat(x0, sr) {
    melInit(); var x = resample(x0, sr), H = 160, nf = Math.max(0, Math.floor((x.length - 640) / H)), E = [], i, j, mx = 0;
    for (i = 0; i < nf; i++) { var s = 0; for (j = 0; j < 400; j++) { var v = x[i * H + j]; s += v * v; } E.push(Math.sqrt(s / 400)); if (E[i] > mx) mx = E[i]; }
    if (!nf || mx < 0.004) return null;
    var thr = Math.max(mx * 0.06, 0.003), a = 0, b = nf - 1; while (a < nf && E[a] < thr) a++; while (b > a && E[b] < thr) b--; a = Math.max(0, a - 5); b = Math.min(nf - 1, b + 5);
    var M = [], F = [], re = new Float32Array(FFTN), im = new Float32Array(FFTN), pre = 0.97;
    for (i = a; i <= b; i++) {
      var o = i * H; for (j = 0; j < FFTN; j++) { re[j] = j < 400 ? (x[o + j] - pre * (o + j > 0 ? x[o + j - 1] : 0)) * HAM[j] : 0; im[j] = 0; } fft(re, im);
      var P = new Float32Array(FFTN / 2 + 1); for (j = 0; j <= FFTN / 2; j++) P[j] = (re[j] * re[j] + im[j] * im[j]) / FFTN;
      var L = [], q; for (q = 0; q < MEL.length; q++) { var w = MEL[q], z = 0; for (j = 0; j < w.length; j++) if (w[j]) z += w[j] * P[j]; L.push(Math.log(z + 1e-10)); }
      var c = new Float32Array(12); for (q = 1; q <= 12; q++) { var t = 0; for (j = 0; j < L.length; j++) t += L[j] * Math.cos(Math.PI * q * (j + 0.5) / L.length); c[q - 1] = t; } M.push(c);
      F.push(E[i] > thr * 1.5 ? pitch(x, o) : 0);
    }
    /* CMVN：每 一句 自己 減 平均、除 標準差（男生、女生、小朋友 的 聲音 才 比得 了）*/
    var n = M.length, mu = new Float32Array(12), sd = new Float32Array(12); for (i = 0; i < n; i++) for (j = 0; j < 12; j++) mu[j] += M[i][j] / n;
    for (i = 0; i < n; i++) for (j = 0; j < 12; j++) sd[j] += Math.pow(M[i][j] - mu[j], 2) / n; for (j = 0; j < 12; j++) sd[j] = Math.sqrt(sd[j]) || 1;
    for (i = 0; i < n; i++) for (j = 0; j < 12; j++) M[i][j] = (M[i][j] - mu[j]) / sd[j];
    M = post(M);
    var vd = 0; for (i = 0; i < F.length; i++) if (F[i]) vd++;
    return { M: M, F: F, n: n, dur: n / 100, vd: vd / 100, pk: mx };
  }
  /* 特徵 後處理：CFG.nc 個 倒頻譜＋（CFG.dl）變化量（delta：說話 的 人 不同，變化 比較 像）*/
  var CFG = { nc: 8, dl: 1, w: 1 };   /* 校正：8 個 倒頻譜＋變化量 ＝ 男聲／女聲 24 句 都 是「自己 那 一句 最 近」*/
  function post(M) { var n = M.length, out = [], i, j, K = 2;
    for (i = 0; i < n; i++) { var v = []; if (CFG.w) for (j = 0; j < CFG.nc; j++) v.push(M[i][j] * CFG.w);
      if (CFG.dl) for (j = 0; j < CFG.nc; j++) { var a = 0, b = 0, k; for (k = 1; k <= K; k++) { a += k * (M[Math.min(n - 1, i + k)][j] - M[Math.max(0, i - k)][j]); b += 2 * k * k; } v.push(a / b * CFG.dl); }
      out.push(v); } return out; }
  function pitch(x, o) { var N = 640, lo = 32, hi = 229, best = 0, bl = 0, e0 = 0, i, l; if (o + N + hi >= x.length) return 0;
    for (i = 0; i < N; i++) e0 += x[o + i] * x[o + i]; if (e0 <= 0) return 0;
    var R = []; for (l = lo; l <= hi; l++) { var s = 0, e1 = 0; for (i = 0; i < N; i++) { s += x[o + i] * x[o + i + l]; e1 += x[o + i + l] * x[o + i + l]; } var r = s / Math.sqrt(e0 * e1 + 1e-12); R.push(r); if (r > best) { best = r; bl = l; } }
    if (best < 0.5) return 0; var k = bl - lo, d = 0; if (k > 0 && k < R.length - 1) { var y0 = R[k - 1], y1 = R[k], y2 = R[k + 1], den = y0 - 2 * y1 + y2; if (den) d = 0.5 * (y0 - y2) / den; } return 16000 / (bl + d); }
  function dtw(A, B) {
    var n = A.length, m = B.length, D = new Float32Array((n + 1) * (m + 1)), i, j, W = m + 1; for (i = 0; i < D.length; i++) D[i] = 1e18; D[0] = 0;
    var dist = function (a, b) { var s = 0, L = a.length; for (var k = 0; k < L; k++) { var t = a[k] - b[k]; s += t * t; } return Math.sqrt(s / L); };
    var band = Math.max(Math.abs(n - m) + 10, Math.floor(Math.max(n, m) * 0.4));
    for (i = 1; i <= n; i++) { var c0 = Math.max(1, Math.floor(i * m / n) - band), c1 = Math.min(m, Math.floor(i * m / n) + band); for (j = c0; j <= c1; j++) { var d = dist(A[i - 1], B[j - 1]); D[i * W + j] = d + Math.min(D[(i - 1) * W + j], D[i * W + j - 1], D[(i - 1) * W + j - 1]); } }
    var P = [], L = 0; i = n; j = m; if (D[n * W + m] >= 1e17) return { d: 9, P: [] };
    while (i > 0 && j > 0) { P.push([i - 1, j - 1]); L++; var a = D[(i - 1) * W + j - 1], b = D[(i - 1) * W + j], c = D[i * W + j - 1]; if (a <= b && a <= c) { i--; j--; } else if (b <= c) i--; else j--; }
    return { d: D[n * W + m] / L, P: P.reverse() };
  }
  /* ── 標準 發音（網站 語音 mp3）── */
  function ref(url, cb) {
    if (REF[url]) { cb(REF[url]); return; }
    fetch(url).then(function (r) { return r.arrayBuffer(); }).then(function (ab) {
      var cp = ab.slice(0), n = 0, go = function (b) { var a = ctx(), p, no = function () { if (a !== AC && n++ < 2) { go(cp.slice(0)); return; } cb(null); };   /* 解到一半麥克風重新打開 ➜ 再解一次 */
        try { p = a.decodeAudioData(b, function (buf) { var f = feat(buf.getChannelData(0), buf.sampleRate); REF[url] = f; cb(f); }, no); if (p && p.then) p.then(function () {}, function () {}); } catch (e) { no(); } }; go(ab);
    }, function () { cb(null); });
  }
  /* ── 字 有沒有 被 聽 出來 ── */
  function toks(s) { return String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z' ]/g, ' ').split(/\s+/).filter(Boolean); }
  function lev(a, b) { var m = [], i, j; for (i = 0; i <= a.length; i++) { m[i] = [i]; } for (j = 0; j <= b.length; j++) m[0][j] = j; for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++) m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return m[a.length][b.length]; }
  var EXP = { "he's": ['he', 'is'], "she's": ['she', 'is'], "it's": ['it', 'is'], "i'm": ['i', 'am'] };
  function wordMatch(target, alts, skip) {
    var T = toks(target).filter(function (w) { return !skip || skip.indexOf(w) < 0; }); if (!T.length) return { s: 100, miss: [] };
    var best = { s: -1, miss: T };
    alts.forEach(function (al) { var H = toks(al), hs = {}; H.forEach(function (w) { hs[w] = 1; }); var got = 0, miss = [];
      T.forEach(function (w) { var ok = hs[w] || (EXP[w] && EXP[w].every(function (x) { return hs[x]; })) || (w.length > 3 && H.some(function (h) { return lev(w, h) <= 1; })); if (ok) got++; else miss.push(w); });
      var s = Math.round(got / T.length * 100); if (s > best.s) best = { s: s, miss: miss }; });
    return best.s < 0 ? { s: 0, miss: T } : best;
  }
  function slope(v) { var n = v.length; if (n < 3) return 0; var mx = (n - 1) / 2, my = 0, i; for (i = 0; i < n; i++) my += v[i] / n; var a = 0, b = 0; for (i = 0; i < n; i++) { a += (i - mx) * (v[i] - my); b += (i - mx) * (i - mx); } return a / b; }
  function corr(x, y) { var n = x.length, mx = 0, my = 0, i; for (i = 0; i < n; i++) { mx += x[i] / n; my += y[i] / n; } var a = 0, b = 0, c = 0; for (i = 0; i < n; i++) { a += (x[i] - mx) * (y[i] - my); b += Math.pow(x[i] - mx, 2); c += Math.pow(y[i] - my, 2); } return b && c ? a / Math.sqrt(b * c) : 0; }
  function semi(F) { var v = F.filter(function (f) { return f > 0; }).sort(function (a, b) { return a - b; }), md = v.length ? v[Math.floor(v.length / 2)] : 1; return F.map(function (f) { return f > 0 ? 12 * Math.log(f / md) / Math.LN2 : null; }); }
  /* 計分：rec ＝ stop() 的 結果；R ＝ ref() 的 特徵；o ＝ {text, skip:[自己 取 的 名字…]} */
  function score(rec, R, o) {
    o = o || {}; var S = feat(rec.pcm, rec.sr), out = { pron: 0, inton: 0, tot: 0, ac: 0, wm: null, miss: [], silent: false, end: 0 };
    if (!S || S.vd < (o.mv || 0.25)) { out.silent = true; return out; }
    if (!R) { out.ac = 60; } else {
      var d = dtw(S.M, R.M), ac = 100 * (CAL.HI - d.d) / (CAL.HI - CAL.LO);
      /* 對照 句（同 一篇 的 別 句）：說 的 是 這 一句 ＝ 離 這 一句 比 離 別 句 近（說話 的 人 不同 也 一樣）*/
      var FO = (o.foils || []).filter(function (f) { return f && f !== R; });
      if (FO.length >= 2) { var dl = FO.map(function (f) { return dtw(S.M, f.M).d; }).sort(function (a, b) { return a - b; }), k3 = Math.min(CAL.K, dl.length), mu = 0, q; for (q = 0; q < k3; q++) mu += dl[q] / k3; out.m = (mu - d.d) / mu; ac = CAL.M0 + CAL.MK * out.m; }
      ac = Math.max(0, Math.min(100, ac));
      var rr = S.vd / Math.max(0.2, R.vd); if (rr < 0.45) ac *= rr / 0.45; if (rr > 2.6) ac *= 2.6 / rr; out.ac = Math.round(ac); out.d = d.d;
      /* 語調：DTW 對齊 以後 兩邊 都 有 音高 的 地方 */
      var sA = semi(S.F), sB = semi(R.F), xa = [], xb = []; d.P.forEach(function (p) { var a = sA[p[0]], b = sB[p[1]]; if (a != null && b != null) { xa.push(a); xb.push(b); } });
      if (xa.length >= 10) { var c = corr(xa, xb), k = Math.max(4, Math.floor(xa.length * 0.3)), ea = slope(xa.slice(-k)), eb = slope(xb.slice(-k));
        var dir = (eb < -0.02 ? (ea < -0.02 ? 1 : ea < 0.02 ? 0.5 : 0) : eb > 0.02 ? (ea > 0.02 ? 1 : ea > -0.02 ? 0.5 : 0) : 0.8);
        out.inton = Math.round(Math.max(0, Math.min(1, (c + 0.1) / 0.8)) * 60 + dir * 40); out.end = eb < -0.02 ? -1 : eb > 0.02 ? 1 : 0; out.endOk = dir >= 0.8; out.c = c; }
      else out.inton = 40;
      /* 給 學生 看 的 分析（秒懂 圖表）：① 高低 起伏 曲線（照 正確 發音 的 時間 分 40 格）② 每 個 字 清不清楚 ③ 速度 ④ 音量 */
      var NB = 40, cr = [], cs = [], cnt = []; for (var q = 0; q < NB; q++) { cr.push(0); cs.push(0); cnt.push(0); }
      d.P.forEach(function (p) { var a = sA[p[0]], b = sB[p[1]], k = Math.min(NB - 1, Math.floor(p[1] / R.n * NB)); if (a != null && b != null) { cr[k] += b; cs[k] += a; cnt[k]++; } });
      out.cv = { r: cr.map(function (v, k) { return cnt[k] ? +(v / cnt[k]).toFixed(2) : null; }), s: cs.map(function (v, k) { return cnt[k] ? +(cs[k] / cnt[k]).toFixed(2) : null; }) };
      var W = toks(o.text || ''), tl = 0; W.forEach(function (w) { tl += w.length + 1; }); var ws = W.map(function () { return [0, 0]; }), dd = function (a, b) { var t = 0; for (var z = 0; z < a.length; z++) t += (a[z] - b[z]) * (a[z] - b[z]); return Math.sqrt(t / a.length); };
      d.P.forEach(function (p) { var pos = p[1] / R.n * tl, acc = 0, k = 0; while (k < W.length - 1 && acc + W[k].length + 1 <= pos) { acc += W[k].length + 1; k++; } ws[k][0] += dd(S.M[p[0]], R.M[p[1]]); ws[k][1]++; });
      var wc = ws.map(function (x) { return x[1] ? x[0] / x[1] : 0; }), wm0 = wc.reduce(function (a, b) { return a + b; }, 0) / Math.max(1, wc.length);
      out.words = W.map(function (w, k) { return { w: w, c: wc[k], weak: wc[k] > wm0 * 1.18 && (!o.skip || o.skip.indexOf(w) < 0) }; });
      out.rate = S.vd / Math.max(0.2, R.vd);
    }
    if (rec.srOk) { var w = wordMatch(o.text || '', rec.txt, o.skip); out.wm = w.s; out.miss = w.miss; out.pron = Math.round(0.6 * w.s + 0.4 * out.ac); } else out.pron = out.ac;
    /* 字 沒 說 對，語調 也 不 算 數 */
    if (out.pron < 50) out.inton = Math.round(out.inton * out.pron / 50);
    out.vol = S.pk || 0;
    /* 老師（第八十次）：分數 一定 要 正向、不 偏低；只有 完全 錯（唸 別 句、亂 說）才 低。
       有 唸 這 一句（字 被 聽到 ≧ 50％，或 聲音 比對 ≧ 35）＝ 70～100；20～35 ＝ 55～70；更 低 ＝ 唸 了 別 的 句子。原始 分數 留在 raw。 */
    out.raw = { pron: out.pron, inton: out.inton };
    var lift = function (v) { return v >= 35 ? 70 + 30 * (v - 35) / 65 : v >= 20 ? 55 + 15 * (v - 20) / 15 : v * 2.75; };
    out.onTask = out.wm != null ? out.wm >= 50 : out.ac >= 35;
    out.pron = Math.round(out.wm != null ? (out.onTask ? 70 + 30 * (0.6 * out.wm + 0.4 * out.ac) / 100 : Math.min(69, lift(out.pron))) : lift(out.pron));
    out.inton = Math.round(out.onTask ? 70 + 0.3 * out.inton : out.inton * 0.6);
    /* 2026-12-17 第一百二十二次（老師 選 乙）：語調 20% ➜ 10%，而且 有 出聲 ＝ 語調 最低 60（o.w20 ＝ 前測／後測：同 一輪 要 用 同 一把 尺，維持 80／20、不 加 底）*/
    if (o.w20) { out.tot = Math.round(0.8 * out.pron + 0.2 * out.inton); return out; }
    out.inton = Math.max(60, out.inton);
    out.tot = Math.round(0.9 * out.pron + 0.1 * out.inton); return out;
  }
  /* 聽 自己：PCM ➜ WAV 網址 */
  function wav(rec) { var x = rec.pcm, sr = rec.sr, n = x.length, b = new ArrayBuffer(44 + n * 2), v = new DataView(b), i, w = function (o, s) { for (var k = 0; k < s.length; k++) v.setUint8(o + k, s.charCodeAt(k)); };
    w(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); w(8, 'WAVE'); w(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, sr, true); v.setUint32(28, sr * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, n * 2, true);
    for (i = 0; i < n; i++) v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, x[i])) * 32767, true); return URL.createObjectURL(new Blob([b], { type: 'audio/wav' })); }
  function srGo() { SRTXT = []; SRDONE = null; srStart(); }
  function srEnd(cb) { var d = false; function f() { if (d) return; d = true; cb(SRTXT.slice()); } if (SR) { SRDONE = f; try { SR.stop(); } catch (e) { f(); } setTimeout(f, 1600); } else f(); }
  return { srGo: srGo, srEnd: srEnd, supported: supported, gate: gate, open: open, close: close, start: start, stop: stop, drop: toss, ref: ref, score: score, feat: feat, dtw: dtw, CFG: CFG, CAL: CAL, clear: function () { REF = {}; }, wordMatch: wordMatch, wav: wav, CAL: CAL, srOn: function () { return !!(window.SpeechRecognition || window.webkitSpeechRecognition) && !NOSR; } };
})();
