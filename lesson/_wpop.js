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
  '#wpop .wpl.v{color:#FF6B6B}#wpop .wpl.nm{color:#C00000;background:#FFD400;border-radius:.1em;padding:0 .04em;box-shadow:0 0 .14em rgba(255,212,0,.85)}#wpop .wpl.x{color:#8C92A3}#wpop .wpl.dg{color:#7FE3FF}#wpop .wpl.apo{color:#FF4D4D}' +
  '#wpop .wpc{display:flex;justify-content:center;gap:.12em;font-size:.36em;opacity:0;transform:translateY(.4em);transition:opacity .4s,transform .4s}#wpop .wpc.go{opacity:1;transform:none}' +
  '#wpop .wpc .zqt{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;position:relative;min-width:1.25em;height:1.4em;padding:0 .14em;border-radius:.28em;font:900 1em/1 "Noto Sans TC","Microsoft JhengHei",sans-serif;color:#fff;text-shadow:0 1px 1px rgba(0,0,0,.25)}' +
  '#wpop .wpc .zqt.c{background:#3F86C9}#wpop .wpc .zqt.v{background:#D9574B}' +
  '#wpop .wpc .zqt i{font-style:normal}#wpop .wpc .zqt sup{position:absolute;top:.06em;right:.08em;font-size:.56em}#wpop .wpc .zqt:has(sup){padding-right:.62em;min-width:1.9em}' +
  '#wpop .wpc .zqt.st{flex-direction:column;line-height:.86}#wpop .wpc .zqt.st span{font-size:.66em}' +
  /* 2026-12-07 第七十八次 老師：KK、IPA 也 一樣 子音 藍 框、母音 紅 框（三種 顏色 一致）；字型 不同、細 白邊 ＝ 有 質感 */ '#wpop .wpc.kk .zqt,#wpop .wpc.ip .zqt{border:1.5px solid rgba(255,255,255,.55);box-shadow:inset 0 -.08em 0 rgba(0,0,0,.18);font-family:"Charis SIL","Doulos SIL","Lucida Sans Unicode","Segoe UI",sans-serif;font-weight:700}' +
  '#wpop .wpc .zqt .k,#wpop .wpc .zqt .p{display:none}#wpop .wpc.kk .zqt .z,#wpop .wpc.ip .zqt .z{display:none}#wpop .wpc.kk .zqt .k,#wpop .wpc.ip .zqt .p{display:inline}' +
  '#wpop .wpc.zh .zqt .z{display:inline}#wpop .wpc.zh .zqt.st .z{display:flex;flex-direction:column}' +
  '#wpop .wpc.kk .zqt.st,#wpop .wpc.ip .zqt.st{flex-direction:row}' +
  '#wpop .wpc:empty{min-height:1em}' +
  '#wpop .wpsl{display:inline-block;color:#9FB2D3;font:700 .36em/1 "Charis SIL","Segoe UI",sans-serif;opacity:0;transition:opacity .4s}#wpop .wpsl.go{opacity:1}' +
  '#wpop .wpbt{display:flex;gap:18px;flex-wrap:wrap;justify-content:center}' +
  '#wpop .wpbt button{min-height:60px;padding:4px 30px;border-radius:999px;border:0;font:900 clamp(22px,3.2vh,32px)/1 "Noto Sans TC","Microsoft JhengHei",sans-serif;cursor:pointer}' +
  '#wpop .wpbt .a{background:#FFD24A;color:#2A1D00}#wpop .wpbt .b{background:#2B3858;color:#fff;border:2px solid #6F86A6}' +
  '#wpop .wpg .on{text-shadow:0 0 .25em rgba(255,214,90,.95)}' +
  /* 2026-12-07 第七十七次 老師 5：右上角〔無〕〔雙語注音〕〔KK〕〔IPA〕、點 字母 ＝ 那 個 字母 的 聲音、〔🔤 拼讀〕*/
  '#wpop .wptop{position:absolute;top:12px;left:50%;transform:translateX(-50%);display:flex;gap:10px;align-items:center;white-space:nowrap}' +
  '#wpop .wpsp{min-height:56px;padding:2px 18px;border-radius:999px;border:3px solid #FFD24A;background:#3A2A00;color:#FFE27A;font:900 clamp(18px,2.4vh,24px)/1 "Noto Sans TC","Microsoft JhengHei",sans-serif;cursor:pointer}#wpop .wpsp.on{background:#FFD24A;color:#2A1D00}' +
  '#wpop .wpg .wpl.hd{color:transparent!important;background:none!important;box-shadow:inset 0 -.07em 0 #6F86A6}#wpop .wpg .wpl.shw{animation:wpShw .45s cubic-bezier(.2,.8,.3,1.5)}@keyframes wpShw{from{transform:scale(.3) translateY(-.4em);opacity:0}}' +
  '#wpop .wpsw{display:flex;gap:6px;background:#16213E;border:2px solid #4D5E85;border-radius:999px;padding:5px}' +
  '#wpop .wpsw button{min-height:52px;padding:2px 16px;border-radius:999px;border:0;background:transparent;color:#C9D6F2;font:900 clamp(18px,2.4vh,24px)/1 "Noto Sans TC","Microsoft JhengHei",sans-serif;cursor:pointer}#wpop .wpsw button.on{background:#FFD24A;color:#2A1D00}' +
  '@media (min-width:900px){#wpop .wptop{left:auto;right:96px;transform:none}}' +
  '#wpop .wpb{padding-top:clamp(84px,11vh,100px)}' +
  '#wpop.m0 .wph,#wpop.m0 .wpc{display:none}#wpop.mzh .wpc.kk,#wpop.mzh .wpc.ip,#wpop.mzh .wph.kk,#wpop.mzh .wph.ip{display:none}#wpop.mkk .wpc.zh,#wpop.mkk .wpc.ip,#wpop.mkk .wph.zh,#wpop.mkk .wph.ip{display:none}#wpop.mip .wpc.zh,#wpop.mip .wpc.kk,#wpop.mip .wph.zh,#wpop.mip .wph.kk{display:none}' +
  '#wpop .wpl[data-n]{cursor:pointer;border-radius:.12em;transition:transform .2s,box-shadow .2s}' +
  '#wpop .wpl.ckgo{transform:scale(1.12);box-shadow:0 0 0 .05em #FFD24A,0 0 .25em rgba(255,210,74,.9);position:relative;z-index:2}' +
  '#wpop .wpg.whole{border-radius:.16em;box-shadow:0 0 0 .05em #FFD24A,0 0 .35em rgba(255,210,74,.85);transform:scale(1.05);transition:transform .3s,box-shadow .3s}' +
  '#wpop .wpg{transition:transform .3s,box-shadow .3s;padding:.06em .14em}' +
  /* 2026-12-12 第一百零七次 老師 1：〔🔤 拼讀〕〔✏️ 拼字〕從 第一個 字母 一個 一個 出來＋聲音 ➜ 最後 柔和 金框 */
  '#wpop .wpg .wpl.rh,#wpop .wpg .wpc.rh{visibility:hidden}#wpop .wpg .wpl.rs,#wpop .wpg .wpc.rs{animation:wpRs .5s cubic-bezier(.2,.8,.3,1.3)}@keyframes wpRs{from{opacity:0;transform:translateY(-.25em) scale(.7)}}' +
  '#wpop .wpg.fin{border-radius:.18em;animation:wpFin 1.6s ease-out forwards}@keyframes wpFin{0%{box-shadow:0 0 0 0 rgba(255,210,74,0),0 0 0 rgba(255,210,74,0);transform:none}45%{box-shadow:0 0 0 .05em #FFD24A,0 0 .45em rgba(255,210,74,.75);transform:scale(1.06)}100%{box-shadow:0 0 0 .045em #FFD24A,0 0 .3em rgba(255,210,74,.55);transform:scale(1.05)}}' +
  '#wpop .wpg.fin .wpl{text-shadow:0 0 .18em rgba(255,230,150,.75)}' +
  '#wpop .wpbt .a.on{box-shadow:0 0 0 4px #fff,0 0 18px rgba(255,210,74,.9)}' +
  /* 2026-12-12 第一百零八次 老師：〔🎵 音節＋重音〕＝ 母音 聲音 一個 一個 點 亮（幾 個 母音 聲音 ＝ 幾 個 音節）➜ 切開 ➜ 重音 母音 變 高 變 大（高 大 長）➜ 非重音 的 ㄜ 變 黃 ➜ 📝 練一練 3 題 */
  '#wpop.msy .wpl.nm{background:none;box-shadow:none;color:#FF6B6B}' +
  '#wpop .wpl,#wpop .wpc{transition:opacity .3s,transform .45s cubic-bezier(.2,.8,.3,1.3),margin .45s ease,color .5s}' +
  '#wpop.msy .sb{margin-left:.42em}#wpop.msy .wpg{padding-top:.42em}' +
  '#wpop .wpl{position:relative}' +
  '#wpop .wpl.sS{transform:translateY(-.13em) scale(1.2);color:#FF4E4E;text-shadow:0 0 .12em rgba(255,90,90,.45)}' +
  '#wpop .wpl.sy{color:#FFD43B!important}' +
  '#wpop .sdot{position:absolute;left:50%;top:-.16em;transform:translate(-50%,-50%);width:.15em;height:.15em;border-radius:50%;background:#FFFFFF;box-shadow:0 0 .1em rgba(255,255,255,.9);animation:wpDot .5s cubic-bezier(.2,.8,.3,1.6);pointer-events:none}' +
  '#wpop .sdot b{position:absolute;left:50%;bottom:120%;transform:translateX(-50%);font:900 .9em/1 "Noto Sans TC",sans-serif;color:#fff;display:none}' +
  '#wpop .sdot.S{width:.2em;height:.2em;background:#FFD24A;box-shadow:0 0 .16em rgba(255,210,74,.95)}' +
  '@keyframes wpDot{from{transform:translate(-50%,-50%) scale(0)}60%{transform:translate(-50%,-50%) scale(1.6)}}' +
  '#wpop .wpyp{display:none;flex-direction:column;align-items:center;gap:12px;font-family:"Noto Sans TC","Microsoft JhengHei",sans-serif;font-weight:900;color:#fff}' +
  '#wpop.msy .wpyp{display:flex}#wpop.msy .wpt{display:none}' +
  '#wpop .wpyc{font-size:clamp(28px,4.6vh,46px);opacity:0;transform:scale(.7);transition:opacity .4s,transform .4s cubic-bezier(.2,.8,.3,1.4)}#wpop .wpyc.go{opacity:1;transform:none}' +
  '#wpop .wpyc i,#wpop .wpyl i{font-style:normal;display:inline-block;width:.55em;height:.55em;border-radius:50%;background:#fff;margin:0 .12em;vertical-align:.05em}' +
  '#wpop .wpyl{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}' +
  '#wpop .wpyl span{display:inline-flex;align-items:center;gap:.35em;padding:6px 16px;border-radius:999px;background:#16213E;border:2px solid #4D5E85;font-size:clamp(20px,3vh,28px);opacity:0;transform:translateY(10px);transition:opacity .4s,transform .4s}#wpop .wpyl span.go{opacity:1;transform:none}' +
  '#wpop .wpyl .kS{font-family:Andika,sans-serif;color:#FF4E4E;font-size:1.35em;line-height:1;transform:translateY(-.1em)}#wpop .wpyl .ky{font-family:Andika,sans-serif;color:#FFD43B;font-size:1.2em;line-height:1}' +
  '#wpop .wpq{display:flex;flex-direction:column;align-items:center;gap:12px}' +
  '#wpop .wpq .qq{font-size:clamp(26px,4vh,40px);color:#FFE27A}' +
  '#wpop .wpq .qo{display:flex;gap:14px;flex-wrap:wrap;justify-content:center}' +
  '#wpop .wpq .qo button{min-width:84px;min-height:72px;padding:4px 22px;border-radius:20px;border:3px solid #6F86A6;background:#1B2540;color:#fff;font:900 clamp(30px,4.6vh,46px)/1 Andika,"Noto Sans TC",sans-serif;cursor:pointer}' +
  '#wpop .wpq .qo button u{text-decoration:none;color:#FFD43B;border-bottom:.08em solid #FFD43B}' +
  '#wpop .wpq .qo button.ok{background:#1E7B45;border-color:#7CF0A8}#wpop .wpq .qo button.ng{background:#7A2330;border-color:#FF8A8A;animation:wpNg .4s}' +
  '@keyframes wpNg{25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}' +
  '#wpop .wpq .qr{font-size:clamp(22px,3.2vh,32px);min-height:1.2em}' +
  '#wpop .wpbt .c{background:#2B3858;color:#FFE27A;border:3px solid #FFD24A}#wpop .wpbt .c.on{background:#FFD24A;color:#2A1D00}';

const JS = function () {
  var esc = function (s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); };
  var T = [], clr = function () { T.forEach(clearTimeout); T = []; };
  var box = document.createElement('div'); box.id = 'wpop';
  box.innerHTML = '<div class="wpb" role="dialog" aria-label="單字"><button type="button" class="wpx" aria-label="關閉">✖</button>' +
    '<div class="wptop"><button type="button" class="wpsp" id="wpSP">✏️ 拼字</button><div class="wpsw" id="wpSW"><button type="button" data-wm="0">無</button><button type="button" data-wm="zh">雙語注音</button><button type="button" data-wm="kk">KK</button><button type="button" data-wm="ip">IPA</button><button type="button" data-wm="all">全部符號</button></div></div>' +
    '<div class="wpg" id="wpG"></div><div class="wpt" id="wpT"><span class="wpi" id="wpI"></span><span id="wpZ"></span></div><div class="wpyp" id="wpYP"></div>' +
    '<div class="wpbt"><button type="button" class="c" id="wpY">🎵 音節＋重音</button><button type="button" class="a" id="wpB">🔤 拼讀</button><button type="button" class="a" id="wpS">🔊 再 聽 一次</button><button type="button" class="b" id="wpC">✖ 關閉</button></div></div>';
  document.body.appendChild(box);
  var W0 = '', SK = '';
  var GEN = 0, AU = window.WPAU || '../../phonics/au/', A1 = null, TW = { is: 1, am: 1, are: 1 };   /* 第七十九次：am、are 也 是 老師 錄音｜老師 錄 的 單字（phonics/au/tw_*.mp3）*/
  var stopA = function () { GEN++; try { if (A1) A1.pause(); } catch (e) {} A1 = null; [].forEach.call(box.querySelectorAll('.ckgo'), function (x) { x.classList.remove('ckgo'); }); var g = document.getElementById('wpG'); if (g) g.classList.remove('whole'); [].forEach.call(box.querySelectorAll('.wpl.hd'), function (x) { x.classList.remove('hd'); }); var sp = document.getElementById('wpSP'); if (sp) sp.classList.remove('on'); var bb = document.getElementById('wpB'); if (bb) bb.classList.remove('on'); [].forEach.call(box.querySelectorAll('.rh,.rs'), function (x) { x.classList.remove('rh', 'rs'); }); if (g) g.classList.remove('fin'); };
  var close = function () { clr(); stopA(); try { sylOff(); } catch (e) {} box.classList.remove('on'); try { sayStop(); } catch (e) {} };
  var speak = function (done) { if (!W0) { done && done(); return; } try { sayStop(); } catch (e) {} var f = false, fin = function () { if (f) return; f = true; done && done(); };
    /* 2026-12-07 第七十八次 老師：is 字卡 ＝ 老師 的 錄音（phonics/au/tw_is.mp3，tools/teacher_word78.py）*/
    if (TW[String(W0).toLowerCase()]) { var a0 = new Audio(AU + 'tw_' + String(W0).toLowerCase() + '.mp3'); A1 = a0; a0.onended = fin; a0.onerror = fin; try { var pr0 = a0.play(); if (pr0 && pr0.catch) pr0.catch(fin); } catch (e) { fin(); } setTimeout(fin, 2600); return; }
    try { if (window.L3AUD) window.say(SK || W0, '', fin); else window.say(W0, null, { done: fin }); } catch (e) { fin(); } setTimeout(fin, 2600); };   /* L3AUD ＝ lesson 引擎（學生 自學 版）：say(字, 聲音, done) */
  /* 一個 聲音 檔（phonics/au），唸完 或 2.5 秒 才 往 下 */
  var play1 = function (c, g, done) { if (g !== GEN) return; var a = new Audio(AU + c + '.mp3'), f = false, fin = function () { if (f) return; f = true; if (g === GEN) done(); }; A1 = a; a.onended = function () { setTimeout(fin, 120); }; a.onerror = fin; try { var pr = a.play(); if (pr && pr.catch) pr.catch(fin); } catch (e) { fin(); } setTimeout(fin, 2500); };
  var playL = function (L, g, done) { var i = 0; (function nx() { if (g !== GEN) return; if (i >= L.length) { done(); return; } play1(L[i++], g, nx); })(); };
  /* 字母 一欄 ➜ 聲音 碼（IPA ➜ phonics/au 的 s_…）；字 最後 的 b d g k p t m n l ch ＝ 字尾 輕 聲音；母音＋r ＝ ar or er ear air */
  var IP = { 'aɪ': 's_ii', j: 's_y', 'uː': 's_uu', 'ɪ': 's_ih', t: 's_t', w: 's_w', 'iː': 's_ee', 'ð': 's_dh', 'ɛ': 's_eh', 'æ': 's_ae', h: 's_h', 'oʊ': 's_oa', m: 's_m', z: 's_z', 'ɑː': 's_aa', 'ɹ': 's_r', 'ɔː': 's_ao', 'ɜ': 's_er', 'aʊ': 's_ou', f: 's_f', n: 's_n', 'ɡ': 's_g', g: 's_g', 'ʊ': 's_oo', d: 's_d', 'dʒ': 's_j', b: 's_b', 'ə': 's_uh', 'ʌ': 's_uh', 'eɪ': 's_ai', l: 's_l', k: 's_k', p: 's_p', s: 's_s', 'ŋ': 's_ng', v: 's_v', ks: 's_x', 'tʃ': 's_ch', 'θ': 's_th', 'ʃ': 's_sh', 'ɚ': 's_er', 'ʒ': 's_zh', kw: 's_kw' };
  var CODA = { 's_b': 's_eb', 's_d': 's_ed', 's_g': 's_eg', 's_k': 's_ek', 's_p': 's_ep', 's_t': 's_et', 's_m': 's_em', 's_n': 's_en', 's_l': 's_el', 's_ch': 's_ech' };
  var RV = { 's_aa': 's_ar', 's_ao': 's_or', 's_er': 's_er', 's_ih': 's_ear', 's_ee': 's_ear', 's_eh': 's_air' };
  var auOfIp = function (ip) { if (!ip) return []; if (IP[ip]) return [IP[ip]]; var o = [], i = 0, ks = Object.keys(IP).sort(function (a, b) { return b.length - a.length; });
    while (i < ip.length) { var hit = ks.filter(function (k) { return ip.substr(i, k.length) === k; })[0]; if (!hit) { i++; continue; } o.push(IP[hit]); i += hit.length; } return o; };
  var auCols = function (C) { var A = C.map(function (c) { return c.sp ? null : auOfIp(c.ip); }), last = -1;
    A.forEach(function (a, i) { if (a && a.length) last = i; });
    A.forEach(function (a, i) { if (!a || !a.length) return; var nx = A.slice(i + 1).filter(function (x) { return x && x.length; })[0];
      /* 2026-12-07 第七十八次 老師：your、short 拼讀 時 R 沒有 聲音 ➜ 母音 不再 跟 r 合成 一個 聲音（以前 o＋r ＝ s_or、r 不唸），r 自己 唸 s_r */
      if (i === last && a.length && CODA[a[a.length - 1]]) a[a.length - 1] = CODA[a[a.length - 1]]; });
    for (var i = 1; i < A.length; i++) { if (A[i] && A[i][0] === 's_r') { var j = i - 1; while (j >= 0 && (!A[j] || !A[j].length)) j--; if (j >= 0 && A[j].r) A[i].skip = 1; } }
    return A; };
  var AC = [];
  var MODE = (function () { try { return localStorage.getItem('wpmode') || 'zh'; } catch (e) { return 'zh'; } })();
  var setMode = function (m) { MODE = m; try { localStorage.setItem('wpmode', m); } catch (e) {} box.classList.remove('m0', 'mzh', 'mkk', 'mip', 'mall'); box.classList.add('m' + m);
    [].forEach.call(box.querySelectorAll('#wpSW button'), function (b) { b.classList.toggle('on', b.getAttribute('data-wm') === m); }); fit(); };
  var fit = function () { var G = document.getElementById('wpG'); if (!G || !box.classList.contains('on')) return; var f = Math.min(170, Math.round(innerHeight * .17)); G.style.setProperty('--wf', f + 'px');
    var bw = box.querySelector('.wpb').clientWidth - 40, bh = innerHeight * .94;
    while (f > 40 && (G.scrollWidth > bw || box.querySelector('.wpb').scrollHeight > bh)) { f -= 4; G.style.setProperty('--wf', f + 'px'); } };
  box.querySelector('#wpSW').addEventListener('click', function (e) { var b = e.target.closest('[data-wm]'); if (b) setMode(b.getAttribute('data-wm')); });
  /* 點 一個 字母 ＝ 那 個 字母 的 聲音（金框、放大、發光）*/
  box.addEventListener('click', function (e) { var L = e.target.closest && e.target.closest('#wpG .wpl[data-n]'); if (!L) return; stopA(); try { sayStop(); } catch (er) {} var n = +L.getAttribute('data-n'), a = AC[n]; if (!a || !a.length) return;
    var g = GEN; L.classList.add('ckgo'); playL(a, g, function () { L.classList.remove('ckgo'); }); });
  /* 2026-12-12 第一百零七次 老師 1（選 甲：兩 個 方向 不同）——兩顆 都 從 第一個 字母 一個 一個 自動 播放，前面 的 留著，最後 柔和 金框＋整個 字 稍微 放大 發亮＋美式 發音：
   〔🔤 拼讀〕看字 ➜ 讀音：字母 先 出來 ➜ 正下方 注音／音標 出來＋唸 那 個 聲音
   〔✏️ 拼字〕聽音 ➜ 寫字：先 唸 聲音＋正下方 注音／音標 出來 ➜ 字母 才 出來
   不 發音 的 字母（灰）：字母＋符號 一起 出來，不 唸 */
  var seq = function (dir) { sylOff(); stopA(); try { sayStop(); } catch (e) {} clr(); var g = GEN, G = document.getElementById('wpG'), k = 0, btn = document.getElementById(dir === 'spell' ? 'wpSP' : 'wpB');
    [].forEach.call(G.querySelectorAll('.wpl,.wpc,.wph'), function (x) { x.classList.add('go'); }); document.getElementById('wpT').classList.add('go');
    var LS = [].slice.call(G.querySelectorAll('.wpl[data-n]')), CS = function (L) { return [].slice.call(G.querySelectorAll('.wpc[data-c="' + L.getAttribute('data-n') + '"]')); };
    LS.forEach(function (L) { [L].concat(CS(L)).forEach(function (x) { x.classList.add('rh'); }); }); if (btn) btn.classList.add('on');
    var pop = function (xs) { xs.forEach(function (x) { x.classList.remove('rh'); void x.offsetWidth; x.classList.add('rs'); }); };
    (function nx() { if (g !== GEN) return;
      if (k >= LS.length) { setTimeout(function () { if (g !== GEN) return; G.classList.add('fin'); speak(function () { if (btn) btn.classList.remove('on'); }); }, 250); return; }
      var L = LS[k++], a = AC[+L.getAttribute('data-n')];
      if (!a || !a.length || a.skip) { pop([L].concat(CS(L))); setTimeout(nx, 520); return; }
      if (dir === 'spell') { pop(CS(L)); L.classList.add('ckgo'); playL(a, g, function () { pop([L]); setTimeout(function () { L.classList.remove('ckgo'); setTimeout(nx, 300); }, 260); }); }
      else { pop([L]); setTimeout(function () { if (g !== GEN) return; pop(CS(L)); L.classList.add('ckgo'); playL(a, g, function () { L.classList.remove('ckgo'); setTimeout(nx, 380); }); }, 380); }
    })(); };

  /* ===== 2026-12-12 第一百零八次 老師：〔🎵 音節＋重音〕（資料 window.SYLMAP ＝ lesson/_syl.js：每 欄「音節 號碼＋角色」）=====
     ① 母音 聲音 一個 一個 點 亮（白 點＋唸 那 個 母音）➜「● ● ● ＝ 3 個 音節」② 音節 之間 拉開 ③ 重音 母音 變 高 變 大＋唸 整個 字（高 大 長）
     ④ 非重音 唸 ㄜ 的 母音 字母 變 黃 ➜〔📝 練一練〕3 題（老師 丙：幾 個 音節／重音 在 哪 一節／哪 個 母音 唸 ㄜ）；這 個 模式 黃底（唸 名字）先 拿掉（老師 甲）*/
  var SY = null, VW = { s_ae: 1, s_eh: 1, s_ih: 1, s_aa: 1, s_ao: 1, s_uh: 1, s_ee: 1, s_uu: 1, s_ii: 1, s_oa: 1, s_ai: 1, s_ou: 1, s_oo: 1, s_er: 1, s_ar: 1, s_or: 1, s_ear: 1, s_air: 1, s_oy: 1 };
  var sylOf = function (C) { var SM = window.SYLMAP || {}, ks = {}; C.forEach(function (c) { if (!c.sp && c.wk) ks[c.wk] = 1; }); var K = Object.keys(ks); if (K.length !== 1 || C.some(function (c) { return c.sp; })) return null;
    var code = SM[K[0]]; if (!code) return null; var R = code.match(/\d[A-Za-z-]\+?/g) || [], idx = []; C.forEach(function (c, n) { idx.push(n); }); if (R.length !== idx.length) return null;
    var o = { s: [], r: [], N: [] }; R.forEach(function (x, i) { var sI = +x[0], r = x.slice(1); o.s.push(sI); o.r.push(r);
      if (/^[SyvnN]$/.test(r)) o.N.push({ n: i, s: sI, S: /^[SN]$/.test(r), c: [i], y: r === 'y', vl: /^[Syv]$/.test(r) }); else if (/\+$/.test(r) && o.N.length) { var q = o.N[o.N.length - 1]; q.c.push(i); if (r === 'y+') q.y = true; } });
    o.cnt = o.N.length; o.st = (o.N.filter(function (q) { return q.S; })[0] || {}).s; return o; };
  var LE = function (n) { return document.querySelector('#wpG .wpl[data-n="' + n + '"]'); }, CE = function (n) { return [].slice.call(document.querySelectorAll('#wpG .wpc[data-c="' + n + '"]')); };
  var mkDot = function (q, k) { var L = LE(q.n); if (!L || L.querySelector('.sdot')) return; var d = document.createElement('span'); d.className = 'sdot' + (q.S && SY.cnt > 1 ? ' S' : ''); d.innerHTML = '<b>' + k + '</b>'; L.appendChild(d); };
  var mkGap = function () { SY.s.forEach(function (sI, i) { if (i && sI !== SY.s[i - 1]) { var L = LE(i); if (L) L.classList.add('sb'); CE(i).forEach(function (x) { x.classList.add('sb'); }); } }); };
  var mkUp = function () { SY.N.forEach(function (q) { if (q.S) q.c.forEach(function (i) { var L = LE(i); if (L) L.classList.add('sS'); }); }); };
  var mkY = function () { SY.N.forEach(function (q) { if (q.y) q.c.forEach(function (i) { var L = LE(i); if (L && /[aeiouy]/i.test(L.textContent)) L.classList.add('sy'); }); }); };
  var clrMk = function () { [].forEach.call(box.querySelectorAll('.sdot'), function (x) { x.remove(); }); [].forEach.call(box.querySelectorAll('.sb,.sS,.sy'), function (x) { x.classList.remove('sb', 'sS', 'sy'); }); };
  var sylOff = function () { box.classList.remove('msy'); var b = document.getElementById('wpY'); if (b) b.classList.remove('on'); clrMk(); var P = document.getElementById('wpYP'); if (P) P.innerHTML = ''; };
  var vowAu = function (q) { var a = []; q.c.forEach(function (i) { (AC[i] || []).forEach(function (x) { if (VW[x]) a.push(x); }); }); return a; };
  var chunks = function () { var T = []; SY.s.forEach(function (sI, i) { var L = LE(i); T[sI] = (T[sI] || '') + (L ? L.firstChild ? L.firstChild.textContent : L.textContent : ''); }); return T; };
  var dotsTxt = function () { var h = ''; for (var i = 0; i < SY.cnt; i++) h += '<i></i>'; return h + ' ＝ ' + SY.cnt + ' 個 音節'; };
  var legend = function () { var V = SY.N.filter(function (q) { return q.S; })[0], Lv = V && LE(V.n), Y = SY.N.filter(function (q) { return q.y; })[0], Ly = Y && LE(Y.c.filter(function (i) { var L = LE(i); return L && /[aeiouy]/i.test(L.textContent); })[0]);
    return '<span id="wpL1">' + dotsTxt().replace(' ＝ ', '&nbsp;＝ ') + '</span>' +
      (SY.cnt > 1 ? '<span id="wpL2"><b class="kS">' + esc(Lv ? Lv.firstChild.textContent : '') + '</b>高 大 長 ＝ 重音</span>' : '') +
      (Ly ? '<span id="wpL3"><b class="ky">' + esc(Ly.firstChild.textContent) + '</b>唸 ㄜ</span>' : ''); };
  var sylShow = function (P) { P.innerHTML = '<div class="wpyl">' + legend() + '</div><div class="wpq" id="wpQ"><div class="qo"><button type="button" id="wpQgo">📝 練一練</button></div></div>';
    [].forEach.call(P.querySelectorAll('.wpyl span'), function (x) { x.classList.add('go'); }); document.getElementById('wpQgo').onclick = quiz; fit(); };
  var sylRun = function () { clr(); stopA(); try { sayStop(); } catch (e) {} sylOff(); if (!SY) return; var g = GEN, G = document.getElementById('wpG'), P = document.getElementById('wpYP');
    box.classList.add('msy'); document.getElementById('wpY').classList.add('on'); [].forEach.call(G.querySelectorAll('.wpl,.wpc,.wph'), function (x) { x.classList.add('go'); });
    P.innerHTML = '<div class="wpyl"></div>'; fit(); var Lg = P.querySelector('.wpyl'), k = 0;
    var chip = function (h) { var sp = document.createElement('span'); sp.innerHTML = h; Lg.appendChild(sp); void sp.offsetWidth; sp.classList.add('go'); fit(); };
    var step = function (fn, ms) { T.push(setTimeout(function () { if (g === GEN) fn(); }, ms)); };
    (function dot() { if (g !== GEN) return; if (k >= SY.cnt) { chip(dotsTxt()); step(gap, 700); return; } var q = SY.N[k++]; mkDot(q, k); var a = vowAu(q); if (a.length) playL(a, g, function () { step(dot, 220); }); else step(dot, 650); })();
    function gap() { mkGap(); step(up, 900); }
    function up() { if (SY.cnt > 1) { mkUp(); var V = SY.N.filter(function (q) { return q.S; })[0], Lv = LE(V.n); chip('<b class="kS">' + esc(Lv ? Lv.firstChild.textContent : '') + '</b>高 大 長 ＝ 重音'); }
      else mkUp(); speak(function () { step(yel, 450); }); }
    function yel() { if (SY.N.some(function (q) { return q.y; })) { mkY(); var P3 = legend().match(/<span id="wpL3">([\s\S]*?)<\/span>$/); if (P3) chip(P3[1]); step(fin, 900); } else fin(); }
    function fin() { sylShow(P); }
  };
  /* 📝 練一練（老師 丙：3 題）：先 把 記號 拿掉 ➜ 一題 一題 問，答了 就 把 那 一種 記號 演 回來 */
  var quiz = function () { stopA(); clr(); clrMk(); var g = GEN, P = document.getElementById('wpYP'), Q = [], ok = 0, qi = 0, step = function (fn, ms) { T.push(setTimeout(function () { if (g === GEN) fn(); }, ms)); };
    Q.push({ q: '有 幾 個 音節？', o: [1, 2, 3, 4].concat(SY.cnt >= 4 ? [5] : []).slice(0, Math.max(4, SY.cnt + 1)).map(function (x) { return { h: String(x), ok: x === SY.cnt }; }), done: function () { SY.N.forEach(function (q, k) { mkDot(q, k + 1); }); mkGap(); return dotsTxt(); } });
    if (SY.cnt > 1) { var CH = chunks(); Q.push({ q: '重音（高 大 長）在 哪 一節？', o: CH.map(function (t, i) { return { h: esc(t), ok: i === SY.st }; }), done: function () { mkUp(); speak(); return '「' + esc(CH[SY.st]) + '」唸 得 高、大、長'; } }); }
    var VO = SY.N.filter(function (q) { return q.vl; });
    if (SY.N.some(function (q) { return q.y; }) && VO.length > 1) { var Ls = [].slice.call(document.querySelectorAll('#wpG .wpl[data-n]'));
      Q.push({ q: '哪 一個 母音 唸 ㄜ？', o: VO.map(function (q) { var j = q.c.filter(function (i) { var L = LE(i); return L && /[aeiouy]/i.test(L.textContent); }); return { h: Ls.map(function (L, i) { var t = esc(L.firstChild ? L.firstChild.textContent : L.textContent); return j.indexOf(i) >= 0 ? '<u>' + t + '</u>' : t; }).join(''), ok: q.y }; }), done: function () { mkY(); return '黃色 的 母音 唸 ㄜ（輕 輕 短 短）'; } }); }
    var ask = function () { if (g !== GEN) return;
      if (qi >= Q.length) { P.innerHTML = '<div class="wpyl">' + legend() + '</div><div class="wpq"><div class="qq">' + (ok === Q.length ? '🎉 ' : '') + '答對 ' + ok + '／' + Q.length + '</div><div class="qo"><button type="button" id="wpQa">🔁 再 練 一次</button><button type="button" id="wpQb">🎬 再 看 動畫</button></div></div>';
        document.getElementById('wpQa').onclick = quiz; document.getElementById('wpQb').onclick = sylRun; SY.N.forEach(function (q, k) { mkDot(q, k + 1); }); mkGap(); mkUp(); mkY(); [].forEach.call(P.querySelectorAll('.wpyl span'), function (x) { x.classList.add('go'); }); fit(); return; }
      var x = Q[qi++]; P.innerHTML = '<div class="wpq"><div class="qq">' + (qi) + '／' + Q.length + '　' + x.q + '</div><div class="qo">' + x.o.map(function (o, i) { return '<button type="button" data-i="' + i + '">' + o.h + '</button>'; }).join('') + '</div><div class="qr"></div></div>'; fit();
      var B = [].slice.call(P.querySelectorAll('.qo button')), lock = 0;
      B.forEach(function (b) { b.onclick = function () { if (lock) return; lock = 1; var o = x.o[+b.getAttribute('data-i')], R = P.querySelector('.qr');
        if (o.ok) { ok++; b.classList.add('ok'); R.innerHTML = '✔ ' + x.done(); step(ask, 1800); }
        else { b.classList.add('ng'); x.o.forEach(function (oo, i) { if (oo.ok) B[i].classList.add('ok'); }); R.innerHTML = '正確 答案：' + x.done(); step(ask, 2600); } }; }); };
    box.classList.add('msy'); document.getElementById('wpY').classList.add('on'); ask(); };
  document.getElementById('wpY').onclick = sylRun;
  var blend = function () { seq('blend'); }, spell = function () { seq('spell'); }, reveal = blend;
  window.WPREVEAL = reveal;
  box.addEventListener('click', function (e) { e.stopPropagation(); if (e.target === box) close(); });
  box.querySelector('.wpx').onclick = close; document.getElementById('wpC').onclick = close; document.getElementById('wpS').onclick = function () { stopA(); speak(); }; document.getElementById('wpB').onclick = blend; document.getElementById('wpSP').onclick = spell;
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && box.classList.contains('on')) close(); });
  /* 一個 字（或 片語）➜ 欄：[{l 字母, k 顏色, t:[{z html, k, p}]}]；片語 中間 空 一欄 */
  var cols = function (w) { var Z = window.ZYMAP || {}, out = [];
    var one = function (x) { var h = Z[x] || Z[x.toLowerCase()]; if (!h) return false; var wk = Z[x] ? x : x.toLowerCase(); var d = document.createElement('div'); d.innerHTML = h;
      [].forEach.call(d.children, function (q) { if (!q.classList.contains('zq')) return; var b = q.querySelector('b'); var k = ['v', 'nm', 'x', 'dg', 'apo', 'c'].filter(function (c) { return q.classList.contains(c); })[0] || '';
        if (q.classList.contains('gsp')) { out.push({ l: ' ', sp: 1 }); return; }
        out.push({ wk: wk, l: b ? b.textContent : '', k: k, t: [].map.call(q.querySelectorAll('.zqt'), function (t) { return t.outerHTML; }), kk: [].map.call(q.querySelectorAll('.zqt .k'), function (t) { return t.textContent; }).join(''), ip: [].map.call(q.querySelectorAll('.zqt .p'), function (t) { return t.textContent; }).join('') }); });
      return true; };
    var parts = String(w).replace(/[.,?!]+$/g, '').replace(/’/g, "'").split(/([\s-])/).filter(function (x) { return x !== ''; });
    if (one(String(w).replace(/[.,?!]+$/g, '').replace(/’/g, "'"))) return out;
    out = []; var ok = true;
    parts.forEach(function (p) { if (/^\s$/.test(p)) { out.push({ l: ' ', sp: 1 }); return; } if (p === '-') { out.push({ l: '-', sp: 1 }); return; } var m = /^(.+?)('.+)$/.exec(p), f = function (y) { return Z[y] || Z[y.toLowerCase()]; }; if (m && !f(p) && f(m[1]) && f(m[2])) { one(m[1]); one(m[2]); return; }   /* 第九十五次：He’s ＝ He ＋ ’s */
      if (!one(p)) { ok = false; out.push({ l: p, k: '', t: [], kk: '', ip: '' }); } });
    return out; };
  window.WPOP = function (w, zh, ic, sk) {
    clr(); stopA(); W0 = String(w || '').trim(); SK = sk || ''; if (!W0) return;
    sylOff(); var C = cols(W0); AC = auCols(C); SY = sylOf(C); document.getElementById('wpY').style.display = SY ? '' : 'none'; var G = document.getElementById('wpG'), h = '';
    /* 第 1 欄 ＝ 標題（英文 ／ 雙語 注音 ／ KK ／ IPA）*/
    h += '<span class="wph" style="grid-row:1"></span><span class="wph zh" style="grid-row:2">雙語 注音</span><span class="wph kk" style="grid-row:3">KK</span><span class="wph ip" style="grid-row:4">IPA</span>';
    C.forEach(function (c, n) {
      var r = function (row, inner, cls) { return '<span ' + (cls ? 'class="' + cls + '" ' : '') + 'style="grid-row:' + row + '">' + inner + '</span>'; };
      if (c.sp) { h += r(1, '<span class="wpl">' + (c.l === '-' ? '-' : '&nbsp;') + '</span>') + r(2, '') + r(3, '') + r(4, ''); return; }
      h += '<span class="wpl ' + c.k + '" data-n="' + n + '" style="grid-row:1">' + esc(c.l) + '</span>' +
        '<span class="wpc zh" data-c="' + n + '" style="grid-row:2">' + c.t.join('') + '</span>' + '<span class="wpc kk" data-c="' + n + '" style="grid-row:3">' + c.t.join('') + '</span>' + '<span class="wpc ip" data-c="' + n + '" style="grid-row:4">' + c.t.join('') + '</span>';
    });
    G.innerHTML = h; document.getElementById('wpZ').textContent = zh || ''; var I = document.getElementById('wpI'); I.innerHTML = ic || '';
    var Tt = document.getElementById('wpT'); Tt.classList.remove('go');
    box.classList.add('on'); G.classList.remove('whole');
    /* 字 愈 大 愈 好，但 一定 放得下（直 的 iPad 也 是）*/
    setMode(MODE);
    /* 動畫：字母 一個 一個 ➜ 注音 ➜ KK ➜ IPA ➜ 中文＋圖示 */
    var L = G.querySelectorAll('.wpl'), d = 0;
    [].forEach.call(L, function (x) { T.push(setTimeout(function () { x.classList.add('go'); }, d)); d += 110; });
    speak();
    ['zh', 'kk', 'ip'].forEach(function (k, j) { var at = d + 250 + j * 650;
      T.push(setTimeout(function () { G.querySelectorAll('.wph')[j + 1].classList.add('go'); [].forEach.call(G.querySelectorAll('.wpc.' + k), function (x) { x.classList.add('go'); }); }, at)); });
    T.push(setTimeout(function () { Tt.classList.add('go'); }, d + 250 + 3 * 650));
  };
  /* 第七十七次 老師：三、四年級 學生 自學 版（lesson 引擎）：點 秒懂 動畫 的 英文 字（.w[data-w]）＝ 打開（動畫 先 暫停）*/
  document.addEventListener('click', function (e) {
    var t = e.target; if (!t.closest) return; if (window.WPZOOM) return;   /* 第一百零二次：改 成〔🔍〕才 打開（lesson/_wpzoom.js）*/ var k = t.closest('#ani #card .w[data-w]'); if (!k || t.closest('button,#wpop')) return;
    var w = k.getAttribute('data-w') || ''; if (!/[A-Za-z]/.test(w) || /^’/.test(w)) return;
    var pb = document.getElementById('cPause'); if (pb && window.A && A.busy && !A.pause) pb.click();
    var z = k.querySelector('.zh'), kk = k.getAttribute('data-k') || ''; window.WPOP(w, z ? z.textContent.trim() : '', '', kk === 'i' ? 'I' : kk);
  });
  /* 老師 上課 版：點 卡片 上 的 英文 字（.tk）＝ 打開（引擎 本來 就 會 唸 那 個 字 ➜ 這裡 再 唸 一次 的 時候 先 停）*/
  document.addEventListener('click', function (e) {
    var t = e.target; if (!t.closest) return;
    if (window.WPZOOM) return;   /* 第九十五次 E 老師 乙：句型卡、Review 1、單字 網站 ＝ 點 字 照舊 唸，旁邊〔🔍〕才 打開（lesson/_wpzoom.js）*/
    var k = t.closest('#card .tk[data-w]'); if (!k || t.closest('button,.sub,.chip,#wpop')) return;
    var w = k.getAttribute('data-w') || ''; if (!/[A-Za-z]/.test(w) || /_/.test(w)) return;
    var z = k.querySelector('.zh'), ic = k.querySelector('.ic');
    window.WPOP(w, z ? z.textContent.trim() : '', ic ? ic.innerHTML : '');
  });
};
/* 第一百零八次：〔🎵 音節＋重音〕的 資料（lesson/_syl.js；全部 _zy.js＋phonics/_book.js 的 字）*/
const SYLMAP = (function () { const SL = require('./_syl.js'), Z = require('./_zy.js'), B = require('../phonics/_book.js'), M = {};
  [...new Set([...Object.keys(Z.W), ...Object.keys(B.W || {}), ...Object.keys(B.WX || {})])].forEach(w => { const c = SL.syl(w); if (c) M[w] = c.replace(/ /g, ''); }); return M; })();
const HTML = '<script>/* 🔍 lesson/_wpop.js */\nwindow.SYLMAP=Object.assign(window.SYLMAP||{},' + JSON.stringify(SYLMAP) + ');(' + JS.toString() + ')();</script>';
/* 第七十七次：點 字母 的 聲音 ＝ phonics/au（base ＝ 從 這 一頁 到 phonics/au/ 的 路）*/
const html = base => '<script>window.WPAU=' + JSON.stringify(base || '../../phonics/au/') + '</script>' + HTML;
module.exports = { CSS, HTML, html, SYLMAP };
