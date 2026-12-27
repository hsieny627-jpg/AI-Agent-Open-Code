/* review2/_hw150.js — 📒「第二篇要算作業成績」秒懂動畫（老師 2026-12-27 訊息 92：「第二篇必須要做，並事先以秒懂動畫告知學生：第二篇要算[作業成績]。」）只寫 ES5。
 * HWK.show({w: 1 大廳（還沒寫以前先說）｜2 要開始寫第二篇, go 按了以後}) ＝ 整頁動畫；看完〔👌 懂了〕才亮；有暫停、再播、慢速（score/_actl.js）。
 * 誰會看到、看幾次：_map121.js（「前測 ➜ 後測」＋「先後測」的班；每位學生每一種看一次：r2hw1:號碼、r2hw2:號碼）。老師怎麼打作業成績由老師決定，這裡不寫配分。
 * 量測：window.__HWFAST ＝ 不等時間。 */
if (typeof window !== 'undefined') window.HWK = (function () {
  var CSS = '#r2hwk{position:fixed;left:0;top:0;right:0;bottom:0;z-index:97;background:#0A1130;color:#fff;font-family:inherit;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:clamp(10px,2.2vh,24px);padding:16px;overflow:auto;text-align:center}' +
    '#r2hwk .hkt{font-size:clamp(32px,5.6vh,58px);font-weight:900;color:#FFE38A;line-height:1.25}' +
    '.hkr{display:flex;align-items:center;justify-content:center;gap:10px;width:min(100%,1120px)}.hkr>i{font-style:normal;font-size:clamp(24px,4vh,40px);color:#7C8CC8;font-weight:900}' +
    '.hkc{position:relative;flex:1 1 0;min-width:0;min-height:clamp(170px,30vh,300px);border-radius:26px;border:4px solid #3A4780;background:#141C40;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:10px 6px;opacity:.4;transition:opacity .4s,transform .4s,border-color .4s}' +
    '.hkc em{font-style:normal;font-size:clamp(50px,10vh,100px);line-height:1.05}.hkc b{font-size:clamp(23px,3.6vh,36px);line-height:1.25}' +
    '.hkc.on{opacity:1;transform:scale(1.06);border-color:#FFD54A;background:#2B2408}.hkc.ok{opacity:1}' +
    '.hks{position:absolute;left:50%;top:-6%;margin-left:-4.1em;width:8.2em;font-size:clamp(20px,3.1vh,31px);font-weight:900;color:#fff;background:#D81B60;border:4px solid #fff;border-radius:16px;padding:4px 0;transform:rotate(-6deg) scale(0)}.hks.on{animation:hkst .55s forwards}@keyframes hkst{0%{transform:rotate(-16deg) scale(2.3);opacity:0}70%{transform:rotate(-6deg) scale(.94);opacity:1}100%{transform:rotate(-6deg) scale(1);opacity:1}}' +
    '.hkm{min-height:1.5em;font-size:clamp(30px,5vh,50px);font-weight:900;line-height:1.35;color:#fff}.hkm u{text-decoration:none;color:#FFD54A}' +
    '.hkw{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:8px 14px;font-size:clamp(22px,3.2vh,32px);font-weight:900;color:#CFE0FF;visibility:hidden}.hkw.on{visibility:visible}.hkw span{background:#1C2650;border:3px solid #8FA4E8;border-radius:16px;padding:4px 16px;color:#fff}' +
    '#hkgo{min-height:88px;width:min(100%,640px);border:0;border-radius:26px;font:inherit;font-size:clamp(28px,4.2vh,40px);font-weight:900;color:#05301A;background:linear-gradient(#9BF5B8,#2BCB6C);box-shadow:0 8px 0 #12783C;cursor:pointer}#hkgo:disabled{filter:grayscale(1);opacity:.45}' +
    '#r2hwk .actl{margin-top:0}@media (orientation:portrait){.hkr{display:grid;grid-template-columns:1fr 1fr;gap:26px 14px}.hkr>i{display:none}.hkc{min-height:clamp(150px,19vh,230px)}}' + '@@ACSS@@';
  function ms(t) { return window.__HWFAST ? 20 : t; }
  function show(o) { var w = o.w || 1, two = w === 2, e = document.getElementById('r2hwk'), c; if (e) return; if (!document.getElementById('hkcss')) { c = document.createElement('style'); c.id = 'hkcss'; c.textContent = CSS; document.head.appendChild(c); }
    e = document.createElement('div'); e.id = 'r2hwk';
    var C = [['✍️', '第一篇'], ['😊', '第一次後測'], ['🚀', '第二篇'], ['🏆', '第二次後測']], M = two ? [[2, '現在寫<u>第二篇</u>'], [2, '<u>第二篇算作業成績</u>', 1], [3, '寫完，再做第二次後測']] : [[0, '先寫<u>第一篇</u>'], [1, '做第一次後測'], [2, '每個人都要寫<u>第二篇</u>'], [2, '<u>第二篇算作業成績</u>', 1], [3, '最後，看看自己又進步多少！']];
    e.innerHTML = '<div class="hkt">' + (two ? '🚀 第二篇，開始了！' : '📒 先告訴你：要寫兩篇短文') + '</div><div class="hkr">' + C.map(function (x, i) { return (i ? '<i>➜</i>' : '') + '<div class="hkc"><em>' + x[0] + '</em><b>' + x[1] + '</b>' + (i === 2 ? '<span class="hks">📒 作業成績</span>' : '') + '</div>'; }).join('') + '</div><div class="hkm"></div><div class="hkw">老師看得到：<span>⌨️ 打字分數</span><span>🎤 錄音分數</span><span>💛 用心程度</span></div><div class="hka"></div><button id="hkgo" disabled>' + (two ? '✍️ 懂了，開始寫第二篇 ➜' : '👌 懂了') + '</button>';
    document.body.appendChild(e); var K = e.querySelectorAll('.hkc'), S = e.querySelector('.hks'), T = e.querySelector('.hkm'), W = e.querySelector('.hkw'), G = document.getElementById('hkgo'), at = window.ACTL ? function (f, t) { ACTL.T(f, ms(t)); } : function (f, t) { setTimeout(f, ms(t)); };
    function mark(n) { [].forEach.call(K, function (x, i) { x.className = 'hkc' + (i === n ? ' on' : i < n ? ' ok' : ''); }); }
    function play() { mark(two ? 1 : -1); S.className = 'hks'; T.innerHTML = '&nbsp;'; W.className = 'hkw'; M.forEach(function (m, i) { at(function () { mark(m[0]); T.innerHTML = m[1]; if (m[2]) { S.className = 'hks'; void S.offsetWidth; S.className = 'hks on'; W.className = 'hkw on'; } }, 350 + i * 2300); }); at(function () { [].forEach.call(K, function (x) { x.className = 'hkc ok'; }); K[2].className = 'hkc on'; T.innerHTML = M[two ? 1 : 3][1]; G.disabled = false; }, 350 + M.length * 2300); }
    G.onclick = function () { if (window.ACTL) ACTL.off(); if (e.parentNode) e.parentNode.removeChild(e); if (o.go) o.go(); };
    if (window.ACTL) ACTL.on(e.querySelector('.hka'), play); play(); }
  return { show: show };
})();
if (typeof module !== 'undefined') module.exports.src = function () { return require('fs').readFileSync(__filename, 'utf8').split('if (typeof module')[0].replace("'@@ACSS@@'", JSON.stringify(require('../score/_actl.js').css)); };
