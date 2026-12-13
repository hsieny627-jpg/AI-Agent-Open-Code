/* review2/_open116.js — 2026-12-13 第一百一十六次（老師 Q3 甲）：老師 專區 最上面〔🔓 每 一班 開放〕。只寫 ES5。
 * 每 一班 三選一（存 Firebase rooms/9000/r2open/班）：
 *   🔒 不 開（沒有 這 一筆）／🧪 前測 ➜ 上課 ➜ 後測（'pp'，建議 406：還 沒 上過 Review 2 ＝ 真正 的 起點）／🔁 作品＋回顧 問卷（'rt'，建議 410、409、402：已經 練過）。
 * 學生 那 一邊：_andika.js 的 鎖（看 這台 登入 的 號碼 是 哪 一班）、四年級 在家複習〔🐾 Review 2〕大 按鈕（只有 開 的 班 看得到）、_toff.js（'pp' ＝ 前後測 打開）。 */
(function () {
  var CL = ['402', '406', '409', '410', '400'], REC = { '406': 'pp', '402': 'rt', '409': 'rt', '410': 'rt' }, OPEN = {};
  var M = [['', '🔒 不 開', '學生 看不到'], ['pp', '🧪 前測 ➜ 後測', '先 問卷＋前測 ➜ 上課 ➜ 後測'], ['rt', '🔁 作品＋回顧 問卷', '不 做 前測；比 第一次 vs 最近 一次']];
  var RT = 'https://hsieny627-jpg.github.io/AI-Agent-Open-Code/review2/retro.html';
  function css() { var s = document.createElement('style'); s.textContent = '#r2op{margin:10px 12px;padding:12px 14px;border-radius:18px;background:#14204A;border:3px solid #FFD54A}#r2op h2{margin:0 0 8px;font-size:26px;color:#FFD54A}#r2op .rw{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:6px 0}#r2op .cn{min-width:86px;font-size:24px;font-weight:900}#r2op button{min-height:56px;padding:6px 14px;border-radius:14px;border:3px solid #3D4C85;background:#0F1838;color:#fff;font-size:20px;font-weight:700;display:flex;flex-direction:column;align-items:center}#r2op button small{font-size:14px;color:#BFD0F5;font-weight:500}#r2op button.on{background:#FFD54A;color:#2A1D00;border-color:#FFD54A}#r2op button.on small{color:#5A4000}#r2op .rec{font-size:16px;color:#7CF0A8}#r2op .st{font-size:18px;color:#BFD0F5;margin-top:6px}#r2op .rt{font-size:18px;margin-top:8px;line-height:1.6}#r2op .rt a{color:#7FDBFF}'; document.head.appendChild(s); }
  function draw(msg) { var d = document.getElementById('r2op'); if (!d) return;
    d.innerHTML = '<h2>🔓 每 一班 開放（老師 Q3 甲）</h2>' + CL.map(function (c) { return '<div class="rw"><span class="cn">' + c + ' 班</span>' + M.map(function (m) { return '<button data-c="' + c + '" data-m="' + m[0] + '" class="' + ((OPEN[c] || '') === m[0] ? 'on' : '') + '">' + m[1] + '<small>' + m[2] + '</small></button>'; }).join('') + (REC[c] ? '<span class="rec">👉 建議：' + (REC[c] === 'pp' ? '🧪' : '🔁') + '</span>' : '') + '</div>'; }).join('') +
      '<div class="rt">🔁 回顧 問卷（一個 人 一台、約 3 分鐘）：<a href="' + RT + '" target="_blank">' + RT + '</a>　｜　結果 ＝ <a href="result.html" target="_blank">📊 前後測＋問卷 分析</a> ⑧</div><div class="st">' + (msg || '') + '</div>';
    [].forEach.call(d.querySelectorAll('button[data-c]'), function (b) { b.onclick = function () { var c = b.getAttribute('data-c'), m = b.getAttribute('data-m'); OPEN[c] = m; draw('⏳ 存 中…');
      (m ? LDB.must('PUT', 'rooms/9000/r2open/' + c, m) : LDB.must('DELETE', 'rooms/9000/r2open/' + c)).then(function (ok) { draw(ok ? '✅ ' + c + ' 班 設定 好 了（學生 重新 打開 就 生效）' : '📶 沒有 存到，請 再 按 一次'); }); }; }); }
  function init() { if (!(window.LDB && LDB.on())) return; css(); var d = document.createElement('div'); d.id = 'r2op'; var t = document.querySelector('.top'); if (t && t.parentNode) t.parentNode.insertBefore(d, t.nextSibling); else document.body.insertBefore(d, document.body.firstChild);
    draw('⏳ 讀取 中…'); LDB.get('rooms/9000/r2open').then(function (v) { OPEN = v || {}; draw(''); }, function () { draw('📶 讀不到'); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.__R2OP = { draw: draw, OPEN: function () { return OPEN; } };
})();
