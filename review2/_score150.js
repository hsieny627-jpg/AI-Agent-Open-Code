/* review2/_score150.js — 📊 我的分數：前測、第一次後測、第二次後測（老師 2026-12-27 訊息 102：「我訂目標，我練到會 學習單：請問：學生如何得知：自己前測和後測的分數？」）
 * 任務地圖的〔📊 我的分數〕（_map121.js scoreH）。表格的欄位跟學習單一樣：聽、讀、打字、說（各 25 分）、總分（100 分），學生照著抄。
 * 分數 ＝ 這台 localStorage r2t2:pre｜re｜post｜post2:號碼（換一台平板 ➜ _map121.js sync() 從雲端拿回來）。前測的聽、讀重做過 ＝ 用重做的（跟 _test.js reTot 一樣）。
 * R2SC.rows(號碼, 1 ＝ 前測還沒重做完, 1 ＝ 有第二次後測) ➜ [{n 名稱, A, B, C, D, tot, up 比前測多幾分}]；R2SC.show([號碼], …)。只寫 ES5。檢查：_verify_150r.js（ONLY=sc）。 */
if (typeof window !== 'undefined') window.R2SC = (function () {
  function j(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function rows(id, noPre, two) { var L = [], p = j('r2t2:pre:' + id), r = j('r2t2:re:' + id), a = j('r2t2:post:' + id), b = j('r2t2:post2:' + id), base = null;
    if (p && r && r.A != null) p = { A: r.A, B: r.B, C: p.C, D: p.D, tot: r.m };
    else if (!p && r && r.A != null) p = { A: r.A, B: r.B, C: null, D: null, tot: null };
    if (p && p.A != null && !noPre) { base = p.tot; L.push({ n: '前測', A: p.A, B: p.B, C: p.C, D: p.D, tot: p.tot }); }
    function add(n, o) { if (o && o.A != null) L.push({ n: n, A: o.A, B: o.B, C: o.C, D: o.D, tot: o.tot, up: base != null && o.tot > base ? o.tot - base : 0 }); }
    add(two || b ? '第一次後測' : '後測', a); add('第二次後測', b); return L; }
  var CSS = '#r2sco{position:fixed;left:0;top:0;right:0;bottom:0;z-index:97;background:#0A1130;color:#fff;font-family:inherit;overflow:auto;display:flex;flex-direction:column;align-items:center;gap:clamp(10px,2vh,20px);padding:16px 14px 22px;text-align:center}#r2sco h2{margin:0;font-size:clamp(32px,5.4vh,52px);color:#FFE38A}' +
    '.r2sn{font-size:clamp(24px,3.6vh,36px);font-weight:900;margin-top:2px}.r2sp{margin:0;font-size:clamp(23px,3.3vh,32px);font-weight:900;color:#CFE0FF}' +
    '.r2st{border-collapse:collapse;width:min(100%,1000px);background:#fff;color:#101840;table-layout:fixed;font-weight:900}.r2st th,.r2st td{border:3px solid #101840;padding:clamp(5px,1vh,10px) 4px;text-align:center;line-height:1.15}.r2st th{background:#DDE5FF;font-size:clamp(20px,2.9vh,30px)}.r2st th small{display:block;font-size:.68em}.r2st td{font-size:clamp(28px,4.6vh,46px)}.r2st td:first-child,.r2st th:first-child{width:26%;font-size:clamp(20px,3vh,31px);background:#EEF2FF;word-break:keep-all}.r2st td.t{background:#FFF3C4}.r2st td.no{color:#8A93B8;font-size:clamp(18px,2.4vh,24px)}.r2st .up{display:block;font-size:.5em;color:#0A7A3C;white-space:nowrap}.r2st th:last-child{width:19%}@media (orientation:portrait){.r2st td{font-size:clamp(26px,3.5vh,42px)}.r2st td:first-child{font-size:clamp(20px,2.4vh,29px)}.r2st td.no{font-size:clamp(18px,2.2vh,24px)}.r2st .up{font-size:.46em}.r2st td:first-child,.r2st th:first-child{width:25%}}' +
    '#r2sco.d{gap:clamp(6px,1.1vh,14px);padding:8px 14px 14px}.d h2{font-size:clamp(28px,4.2vh,42px)}.d .r2sn{font-size:clamp(22px,3vh,30px)}.d .r2sp{font-size:clamp(20px,2.7vh,27px)}.d .r2st th,.d .r2st td{padding:clamp(3px,.6vh,7px) 4px}.d .r2st td{font-size:clamp(24px,3.7vh,38px)}.d .r2st td:first-child{font-size:clamp(20px,2.7vh,28px)}.d #r2scx{min-height:clamp(60px,8vh,84px)}' +
    '#r2scx{min-height:84px;width:min(100%,560px);border:0;border-radius:26px;font:inherit;font-size:clamp(28px,4vh,38px);font-weight:900;color:#05301A;background:linear-gradient(#9BF5B8,#2BCB6C);box-shadow:0 7px 0 #12783C;cursor:pointer}';
  function v(x) { return x == null ? '—' : String(x); }
  function table(id, noPre, two) { var L = rows(id, noPre, two), N = two ? ['前測', '第一次後測', '第二次後測'] : ['前測', '後測'], h = '<table class="r2st"><tr><th></th><th>聽<small>25 分</small></th><th>讀<small>25 分</small></th><th>打字<small>25 分</small></th><th>說<small>25 分</small></th><th>總分<small>100 分</small></th></tr>';
    if (!two && L.some(function (r) { return r.n === '第二次後測'; })) N = ['前測', '第一次後測', '第二次後測'];
    N.forEach(function (n) { var r = L.filter(function (x) { return x.n === n; })[0]; h += '<tr><td>' + n + '</td>' + (r ? '<td>' + v(r.A) + '</td><td>' + v(r.B) + '</td><td>' + v(r.C) + '</td><td>' + v(r.D) + '</td><td class="t">' + v(r.tot) + (r.up ? '<span class="up">⬆ 多 ' + r.up + ' 分</span>' : '') + '</td>' : '<td class="no" colspan="5">還沒做</td>') + '</tr>'; }); return h + '</table>'; }
  function show(I, noPre, two, nc) {   /* nc ＝ 這一班寫數位的計畫單 ➜ 不用抄 */ var o = document.getElementById('r2sco'); if (o) return; if (!document.getElementById('r2sccss')) { var c = document.createElement('style'); c.id = 'r2sccss'; c.textContent = CSS; document.head.appendChild(c); }
    o = document.createElement('div'); o.id = 'r2sco'; if (I.length > 1) o.className = 'd'; o.innerHTML = '<h2>📊 我的分數</h2>' + (two && !nc ? '<p class="r2sp">✏️ 照著抄到學習單「我的成績」</p>' : '') + I.map(function (id, i) { return '<div class="r2sn">' + (I.length > 1 ? (i ? '🅱 ' : '🅰 ') : '👤 ') + id + '</div>' + table(id, noPre && noPre(id), two); }).join('') + '<button type="button" id="r2scx">👌 看完了</button>';
    document.body.appendChild(o); document.getElementById('r2scx').onclick = function () { if (o.parentNode) o.parentNode.removeChild(o); }; }
  return { rows: rows, table: table, show: show };
})();
if (typeof module !== 'undefined') module.exports.src = function () { return require('fs').readFileSync(__filename, 'utf8').split('if (typeof module')[0]; };
