/* score/_eff.js — 💪 最認真 怎麼 算？秒懂 動畫（2026-12-14 第一百一十八次；老師 Q-B 丙：公式 不改，做 秒懂 動畫）
 * 公式 的 唯一 真相 ＝ score/_teacher.js effCls()：
 *   最認真 ＝ ⏱ 用心 練習 時間 40% ＋ 📅 練習 天數 20% ＋ 👀 看完 才 按 20% ＋ ✏️ 錯了 會 改 20%（只 算 非 上課 時段）
 *   用心 練習 時間 ＝ 練習 時間 ✕ 👀%；時間、天數 跟「全班 前 10%（30 人 ＝ 第 3 名）」比，到了 ＝ 100
 *   班級 總平均 ＝ 正確率 ✕ ½ ＋ 最認真 ✕ ½；作答 次數 0%（只 列 出來 參考）
 * 改 effCls 的 時候 一定 要 一起 改 這裡 的 字，並 跑 node score/_verify_eff.js。
 * 小華 的 例子：前 10% 用心 60 分鐘、5 天；小華 練 40 分鐘 👀 90% ＝ 用心 36 分鐘 ➜ 60；4 天 ➜ 80；👀 90；✏️ 80
 *   ➜ 60✕0.4 ＋ 80✕0.2 ＋ 90✕0.2 ＋ 80✕0.2 ＝ 24＋16＋18＋16 ＝ 74；正確率 86 ➜ 總平均 43＋37 ＝ 80 */
function EFFSRC() {
  var E = {};
  E.SLIDES = [
    { ic: '{M}', t: '最認真 ＝ 看「你 怎麼 練」', s: '不是 只 看 分數；四件 事 加起來，滿分 100', an: 'pie' },
    { ic: '🌙', t: '只 算 下課 以後 自己 練 的', s: '上課 時間 老師 帶著 練，大家 都 一樣，所以 不算', an: 'week' },
    { ic: '⏱', t: '① 用心 練習 時間（40%）', s: '練習 時間 ✕ 看完 才 按 的 比例 ＝ 用心 的 時間', an: 'time' },
    { ic: '🏁', t: '跟 全班 前 10% 比', s: '30 人 的 班 ＝ 第 3 名 的 時間 當 滿分；到了 就 100 分', an: 'top' },
    { ic: '📅', t: '② 練習 天數（20%）', s: '一樣 跟 全班 前 10% 比：分 好幾 天 練，記得 最 久', an: 'cal' },
    { ic: '👀', t: '③ 看完 才 按（20%）', s: '題目 看完、聽完 才 選；不到 1 秒 就 按 ＝ 太快 亂按', an: 'dots' },
    { ic: '✏️', t: '④ 錯了 會 改（20%）', s: '答錯 的 題目，後來 改對 了 幾 題；一題 都 沒 錯 ＝ 100', an: 'fix' },
    { ic: '🧮', t: '小華 的 例子：最認真 74 分', s: '60✕0.4 ＋ 80✕0.2 ＋ 90✕0.2 ＋ 80✕0.2 ＝ 74', an: 'sum' },
    { ic: '📝', t: '做 很多 次 不會 多 加分', s: '亂按 很多 次 沒有 用；要 認真 看、錯了 去 改', an: 'cnt' },
    { ic: '📊', t: '班級 總平均 ＝ 正確率 一半 ＋ 最認真 一半', s: '小華：正確率 86 ✕ ½ ＋ 最認真 74 ✕ ½ ＝ 80', an: 'avg' },
    { ic: '⚖️', t: '同 一把 尺、規則 公開', s: '每 一個 人 都 用 一樣 的 算法；老師、家長、學生 看 同 一頁', an: 'fin' }];
  E.CSS = '.efp{display:flex;align-items:center;justify-content:center;gap:2vw;flex-wrap:wrap;min-height:18vh;animation:stUp .5s .5s both}' +
    '.efseg{display:flex;width:min(86vw,900px);height:clamp(54px,9vh,90px);border-radius:16px;overflow:hidden;border:3px solid #FFE08A}' +
    '.efseg i{font-style:normal;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:clamp(18px,2.8vh,28px);color:#10172A;transform-origin:left;animation:stGrow2 .7s both}' +
    '.efseg .s1{flex:4;background:#7FD1FF}.efseg .s2{flex:2;background:#FFE27A;animation-delay:.5s}.efseg .s3{flex:2;background:#8CEBA9;animation-delay:.9s}.efseg .s4{flex:2;background:#FFB3C7;animation-delay:1.3s}' +
    '.efwk{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;width:min(90vw,860px)}.efwk div{border-radius:12px;padding:6px 2px;font-weight:800;font-size:clamp(16px,2.4vh,24px);text-align:center;color:#fff}' +
    '.efwk .d{background:#2A3550}.efwk .on{background:#22C77E;animation:stPop .5s both}.efwk .h{font-size:clamp(14px,2vh,20px);font-weight:700;color:#10172A;background:#FFE08A}' +
    '.efbig{font-size:clamp(34px,6vh,64px);font-weight:900;color:#5BE38C}.efbig s{color:#FF8A8A}.eflab{font-size:clamp(18px,2.6vh,26px);color:#DDE6EE}' +
    '.efdots{display:flex;gap:8px}.efdots i{width:clamp(30px,4vw,48px);height:clamp(30px,4vw,48px);border-radius:50%;background:#22C77E;animation:stPop .4s both}.efdots i.x{background:#FF6B6B}' +
    '.efsum{display:grid;grid-template-columns:repeat(4,auto);gap:8px 18px;font-size:clamp(20px,3vh,32px);font-weight:800}.efsum span{padding:4px 12px;border-radius:12px;color:#10172A;animation:stPop .5s both}' +
    '@keyframes stGrow2{from{transform:scaleX(0)}to{transform:none}}' +
    '@media (max-width:600px){.efwk div{font-size:14px}.efsum{grid-template-columns:repeat(2,auto);font-size:18px}}';
  function an(a) {
    if (a === 'pie') return '<div class="efp"><div class="efseg"><i class="s1">⏱ 40</i><i class="s2">📅 20</i><i class="s3">👀 20</i><i class="s4">✏️ 20</i></div></div>';
    if (a === 'week') return '<div class="efp"><div class="efwk">' + ['一', '二', '三', '四', '五', '六', '日'].map(function (d) { return '<div class="d">' + d + '</div>'; }).join('') +
      ['16:00 後', '16:00 後', '12:40 後', '16:00 後', '12:40 後', '整天', '整天'].map(function (t, i) { return '<div class="on" style="animation-delay:' + (0.7 + i * 0.25) + 's">' + t + '</div>'; }).join('') +
      '<div class="h" style="grid-column:1/-1">早上 8:00 以前 也 算 ✔</div></div></div>';
    if (a === 'time') return '<div class="efp"><div><div class="efbig">40 分鐘 ✕ 90% ＝ 36 分鐘</div><div class="eflab">小華：練 40 分鐘，10 題 有 9 題 看完 才 按</div></div></div>';
    if (a === 'top') return '<div class="efp"><div class="stcol"><div class="stbar b2" style="height:16vh">60</div><div class="stlab">🏁 第 3 名</div></div><div class="stcol"><div class="stbar" style="height:9.6vh">36</div><div class="stlab">小華</div></div><div class="starr">36 ÷ 60 ＝ 60 分</div></div>';
    if (a === 'cal') return '<div class="efp"><div class="stdays">' + '一二三四五六日'.split('').map(function (d, i) { return '<i data-on="' + (i === 0 || i === 2 || i === 3 || i === 5 ? 1 : 0) + '">' + d + '</i>'; }).join('') + '</div><div class="starr">4 ÷ 5 天 ＝ 80 分</div></div>';
    if (a === 'dots') { var h = ''; for (var i = 0; i < 10; i++) h += '<i class="' + (i === 6 ? 'x' : '') + '" style="animation-delay:' + (0.6 + i * 0.15) + 's"></i>'; return '<div class="efp"><div class="efdots">' + h + '</div><div class="starr">9 ／ 10 ＝ 90 分</div></div>'; }
    if (a === 'fix') return '<div class="efp"><div><div class="efbig">答錯 5 題 ➜ 改對 4 題</div><div class="starr">4 ÷ 5 ＝ 80 分</div></div></div>';
    if (a === 'sum') return '<div class="efp"><div class="efsum"><span style="background:#7FD1FF">⏱ 24</span><span style="background:#FFE27A;animation-delay:.4s">📅 16</span><span style="background:#8CEBA9;animation-delay:.8s">👀 18</span><span style="background:#FFB3C7;animation-delay:1.2s">✏️ 16</span></div><div class="starr">＝ 74</div></div>';
    if (a === 'cnt') return '<div class="efp"><div class="efbig">📝 次數 ✕ 0% ＝ <s>不 加分</s></div></div>';
    if (a === 'avg') return '<div class="efp"><div class="efsum"><span style="background:#7FD1FF">🎯 86 ÷ 2 ＝ 43</span><span style="background:#FFE27A;animation-delay:.5s">{M} 74 ÷ 2 ＝ 37</span></div><div class="starr">＝ 80</div></div>';
    return '<div class="stan" style="font-size:clamp(50px,9vh,90px)">⚖️✨</div>'; }
  E.play = function (host, opt) { opt = opt || {}; var i = 0, tm = null, pause = false, N = E.SLIDES.length;
    function show() { clearTimeout(tm); var x = E.SLIDES[i];
      host.innerHTML = '<div class="stv"><div class="sic">' + x.ic + '</div><h2>' + x.t + '</h2><p>' + x.s + '</p>' + an(x.an) + '</div>' +
        '<div class="stdot">' + E.SLIDES.map(function (_, j) { return '<i class="' + (j === i ? 'on' : '') + '"></i>'; }).join('') + '</div>' +
        '<div class="stctl"><button data-st="p">◀ 上一頁</button><button data-st="z">' + (pause ? '▶ 繼續' : '⏸ 暫停') + '</button><button data-st="r">🔁 再 一次</button><button data-st="n">' + (i < N - 1 ? '下一頁 ▶' : '✔ 看完 了') + '</button></div>';
      [].forEach.call(host.querySelectorAll('[data-on="1"]'), function (e, j) { setTimeout(function () { e.classList.add('on'); }, 900 + j * 500); });
      if (!pause && opt.auto && i < N - 1) tm = setTimeout(function () { i++; show(); }, opt.auto); }
    host.onclick = function (e) { var b = e.target.closest && e.target.closest('[data-st]'); if (!b) return; var k = b.getAttribute('data-st');
      if (k === 'p') i = Math.max(0, i - 1); else if (k === 'n') { if (i >= N - 1) { if (opt.done) opt.done(); return; } i++; } else if (k === 'r') i = 0; else pause = !pause; show(); };
    show(); return { go: function (j) { i = j; show(); }, stop: function () { clearTimeout(tm); } }; };
  return E;
}
/* 老師 第一百零六次：最認真 不用 💪 ➜ 一律 用 自己 畫 的 獎牌（score/_honor_rt.js 的 EFF）；{M} ＝ 獎牌 */
var MEDAL = typeof require !== 'undefined' ? (require('fs').readFileSync(require('path').join(__dirname, '_honor_rt.js'), 'utf8').match(/var EFF='([^']+)'/) || [, ''])[1] : '';
if (typeof module !== 'undefined') module.exports = { JS: ('var PEFF=(' + EFFSRC.toString() + ')();').replace(/\{M\}/g, MEDAL.replace(/class="heff"/, 'class="heff efm"')), CSS: EFFSRC().CSS + '.efm{height:1.1em;width:auto;vertical-align:-.15em}.sic .efm{height:1em}', EFF: EFFSRC(), MEDAL: MEDAL };
