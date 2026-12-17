/* review2/_result123.js — 2026-12-17 第一百二十三次：result.html 秒懂化（老師：一個 主題 一個 區域：秒懂 動畫、圖示、精簡 文字）。只寫 ES5。
 * 接 在 _result85.js、_prac103.js、_retro116.js 後面（同 一個 <script>）。**計算 一個 字 都 沒 改**：只 讀 window.__R、paired()、mot()、svv()。
 * ① 上面 一排 分頁：🏠 總覽｜🎯 成績｜😊 動機｜🏃 練習量｜👤 每一位｜📋 題目｜✏️ 學生 的 話｜🔁 回顧｜📚 怎麼 算｜📜 全部 —— 一次 只 看 一個 主題。
 * ② 每 一個 主題 最 上面 一張「秒懂 卡」：會 長高 的 長條＋數字 跳動＋三顆 白話 圖示（🙋 幾 個 人 進步、🎲 是不是 運氣、💪 進步 多 大）；
 *    統計 數字（t、信賴 區間、Wilcoxon、α）收 進〔📋 統計 細節〕。
 * 網址 ?all=1 ＝ 一開始 就 是〔📜 全部〕（舊 量測 用）。 */
(function () {
  var E = function (q) { return document.getElementById(q); };
  var CSS = '.vd .big{background:none!important;box-shadow:none!important;color:#fff!important;display:block;min-height:0;padding:0;border-radius:0;animation:none}' +
    '.ovh{font-size:clamp(24px,3.2vh,30px);font-weight:900;color:#fff;margin:0 0 10px}.pp{font-size:17px!important}.ib .t{margin-bottom:24px}.ib .t span{top:31px;right:0;white-space:nowrap}' +
    '#tabs123{position:sticky;top:0;z-index:20;display:flex;flex-wrap:wrap;gap:8px;justify-content:center;padding:10px 6px;margin:0 0 12px;background:rgba(9,13,34,.96);border-radius:0 0 18px 18px}' +
    '#tabs123 button{min-height:60px;border-radius:16px;border:3px solid #3A4A86;background:#141C40;color:#CFE0FF;font:inherit;font-size:clamp(19px,2.3vh,23px);font-weight:900;padding:4px 14px;cursor:pointer;white-space:nowrap}' +
    '#tabs123 button.on{border-color:#FFD54A;background:#3A2E0A;color:#FFE38A;box-shadow:0 0 14px rgba(255,213,74,.5)}' +
    'body.t123 .wrap>.bx.h123{display:none}' +
    '.hero{background:#0E1533;border-radius:22px;padding:16px 14px;margin:6px 0 12px;text-align:center}' +
    '.hero .say{font-size:clamp(24px,3.2vh,34px);font-weight:900;color:#fff;line-height:1.35;margin:4px 0 12px}.hero .say b{color:#FFD54A}' +
    '.hbars{display:flex;align-items:flex-end;justify-content:center;gap:clamp(14px,3vw,40px);min-height:250px}' +
    '.hbars .col{display:flex;flex-direction:column;align-items:center;gap:6px;font-size:22px;font-weight:900;color:#CFE0FF}' +
    '.hbars .num{font-size:clamp(34px,5vh,52px);font-weight:900;color:#fff;line-height:1}' +
    '.hbars .bar{width:clamp(80px,11vw,130px);height:0;border-radius:16px 16px 0 0;background:#8FA4D8;transition:height 1.3s cubic-bezier(.2,.8,.2,1)}.hbars .bar.b{background:linear-gradient(#FFE07A,#F5B829);transition-delay:.9s}' +
    '.hbars .up{align-self:center;display:flex;flex-direction:column;align-items:center;font-weight:900;opacity:0;transform:translateY(20px);transition:all .7s 2.1s}.hbars .up.go{opacity:1;transform:none}' +
    '.hbars .up .ar{font-size:54px;line-height:1}.hbars .up .d{font-size:clamp(34px,5vh,52px);color:#7CFFB2;line-height:1.1}.hbars .up.dn .d{color:#FFB4B4}.hbars .up small{font-size:20px;color:#CFE0FF}' +
    '.chips{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;margin-top:14px}' +
    '.chip3{flex:1 1 230px;max-width:330px;background:#18224A;border:3px solid #33407A;border-radius:20px;padding:10px 8px;opacity:0;transform:scale(.7);transition:all .5s}.chip3.go{opacity:1;transform:none}' +
    '.chip3 .i{font-size:44px;line-height:1.1}.chip3 .k{font-size:20px;color:#BFD3FF;font-weight:800}.chip3 .v{font-size:clamp(24px,3vh,30px);font-weight:900;color:#fff;line-height:1.3}.chip3.g{border-color:#2BCB6C}.chip3.g .v{color:#7CFFB2}.chip3.y{border-color:#FFD54A}.chip3.y .v{color:#FFE38A}.chip3.r{border-color:#FF8A8A}.chip3.r .v{color:#FFB4B4}' +
    '.mini4{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin-top:14px}' +
    '.mini4 .m{background:#18224A;border-radius:18px;padding:10px 8px;font-weight:900}.mini4 .m .i{font-size:38px;line-height:1.1}.mini4 .m .n{font-size:22px;color:#fff}' +
    '.mini4 .trk{position:relative;height:16px;border-radius:8px;background:#2A3466;margin:8px 6px 4px}.mini4 .trk i{position:absolute;left:0;top:0;height:16px;border-radius:8px;width:0;transition:width 1.2s}.mini4 .trk i.a{background:#8FA4D8}.mini4 .trk i.b{background:#FFD54A;opacity:.9;transition-delay:.8s;height:8px;top:4px}' +
    '.mini4 .m .x{font-size:21px;color:#CFE0FF}.mini4 .m .x b{color:#7CFFB2;font-size:1.15em}.mini4 .m .x b.dn{color:#FFB4B4}' +
    '.faces{position:relative;max-width:760px;margin:26px auto 44px;height:92px}.faces .ln{position:absolute;left:6%;right:6%;top:40px;height:12px;border-radius:6px;background:linear-gradient(90deg,#FF8A8A,#FFD54A,#7CFFB2)}' +
    '.faces .f{position:absolute;top:-4px;font-size:34px;transform:translateX(-50%)}.faces .f small{display:block;font-size:17px;color:#BFD3FF;font-weight:800;margin-top:46px}' +
    '.faces .mk{position:absolute;top:22px;width:48px;height:48px;margin-left:-24px;border-radius:50%;border:5px solid #fff;display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:900;left:6%;transition:left 1.4s cubic-bezier(.2,.8,.2,1)}' +
    '.faces .mk.a{background:#8FA4D8;color:#0B1026}.faces .mk.b{background:#FFD54A;color:#2A1A00;transition-delay:1s;z-index:2}' +
    '.qrow{display:grid;grid-template-columns:54px minmax(0,1fr) minmax(120px,34%) 96px;gap:8px;align-items:center;background:#18224A;border-radius:16px;padding:8px 10px;margin-top:8px;text-align:left;font-weight:900}' +
    '.qrow .i{font-size:34px;text-align:center}.qrow .t{font-size:clamp(20px,2.4vh,23px);color:#fff;line-height:1.3}.qrow .t small{display:block;font-size:17px;color:#BFD3FF;font-weight:700}' +
    '.qrow .trk{position:relative;height:14px;border-radius:7px;background:#2A3466}.qrow .trk u{position:absolute;top:-6px;width:26px;height:26px;margin-left:-13px;border-radius:50%;left:0;transition:left 1.2s}.qrow .trk u.a{background:#8FA4D8}.qrow .trk u.b{background:#FFD54A;transition-delay:.7s}' +
    '.qrow .d{font-size:22px;text-align:right;color:#7CFFB2}.qrow .d.dn{color:#FFB4B4}.qrow .d.z{color:#BFD3FF}' +
    '.ov3{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px}' +
    '.ov3 button{background:#18224A;border:3px solid #33407A;border-radius:24px;padding:16px 10px;color:#fff;font:inherit;cursor:pointer;min-height:230px}.ov3 button:hover{border-color:#FFD54A}' +
    '.ov3 .i{font-size:60px;line-height:1.1}.ov3 .k{font-size:24px;font-weight:900;color:#FFE38A}.ov3 .v{font-size:clamp(34px,4.6vh,48px);font-weight:900;line-height:1.2}.ov3 .v.g{color:#7CFFB2}.ov3 .v.r{color:#FFB4B4}.ov3 .v.z{color:#BFD3FF;font-size:26px}.ov3 .s{font-size:21px;color:#CFE0FF;font-weight:800;line-height:1.4}.ov3 .go{font-size:19px;color:#8FA4D8;font-weight:800;margin-top:6px}' +
    '.howto{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;align-items:center;background:#0E1533;border-radius:20px;padding:12px;margin-bottom:10px}' +
    '.howto svg{width:min(100%,300px);background:#18224A;border-radius:16px}.howto .tx{flex:1 1 300px;text-align:left;font-size:clamp(21px,2.6vh,25px);font-weight:900;line-height:1.6;color:#fff}.howto .tx b{color:#FFD54A}' +
    '.hdot{animation:hd123 3s ease-in-out infinite}@keyframes hd123{0%,15%{opacity:0;transform:scale(.2)}35%,100%{opacity:1;transform:none}}.hdot{transform-origin:center;transform-box:fill-box}' +
    '.hln{stroke-dasharray:260;stroke-dashoffset:260;animation:hl123 3s ease-in-out infinite}@keyframes hl123{0%,45%{stroke-dashoffset:260}75%,100%{stroke-dashoffset:0}}' +
    '.bub{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:12px}.bub div{background:#18224A;border-radius:18px 18px 18px 4px;padding:12px 14px;font-size:22px;font-weight:800;line-height:1.5;color:#fff}.bub div small{display:block;font-size:17px;color:#8FA4D8}' +
    'details.d123{margin-top:10px}details.d123>summary{cursor:pointer;font-size:21px;font-weight:900;color:#7FDBFF;min-height:48px;display:flex;align-items:center}' +
    '.strip4{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-bottom:8px}.strip4 span{background:#18224A;border-radius:16px;padding:8px 16px;font-size:22px;font-weight:900;color:#fff}.strip4 span b{color:#FFD54A}';
  var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);

  var bx = [].slice.call(document.querySelectorAll('.wrap>.bx'));
  /* bx：0 班級、1 成績、2 動機、3 練習量、4 每一位、5 題目、6 學生 的 話、7 回顧、8 怎麼 算 */
  var TABS = [['ov', '🏠 總覽'], ['sc', '🎯 成績'], ['mo', '😊 動機'], ['pr', '🏃 練習量'], ['tb', '👤 每一位'], ['qa', '📋 題目'], ['op', '✏️ 學生 的 話'], ['rt', '🔁 回顧'], ['hw', '📚 怎麼 算'], ['all', '📜 全部']];
  var KEY = { sc: 1, mo: 2, pr: 3, tb: 4, qa: 5, op: 6, rt: 7, hw: 8 };
  /* 🏠 總覽 */
  var ov = document.createElement('div'); ov.className = 'bx hl'; ov.id = 'bxov'; ov.innerHTML = '<div class="ovh">🏠 總覽：一眼 看懂</div><div id="ov123"></div>'; bx[0].parentNode.insertBefore(ov, bx[1]);
  var nav = document.createElement('div'); nav.id = 'tabs123'; nav.innerHTML = TABS.map(function (t) { return '<button type="button" data-t="' + t[0] + '">' + t[1] + '</button>'; }).join(''); bx[0].parentNode.insertBefore(nav, ov);
  var CUR = 'ov';
  function tab(k) { CUR = k; var all = k === 'all'; document.body.classList.toggle('t123', !all);
    ov.classList.toggle('h123', !all && k !== 'ov'); for (var n = 1; n < bx.length; n++) bx[n].classList.toggle('h123', !all && KEY[k] !== n);
    [].forEach.call(nav.children, function (b) { b.classList.toggle('on', b.getAttribute('data-t') === k); });
    SIG = {}; hero(); if (!all) try { window.scrollTo(0, 0); } catch (e) { } }
  nav.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('button'); if (b) tab(b.getAttribute('data-t')); });
  window.R123 = { tab: tab, cur: function () { return CUR; } };

  /* 👤 每一位：把「每 一位 ●➜●」圖 從 成績、動機 搬 過來（一個 主題 一個 區域）*/
  (function () { var d1 = E('dmb'), d2 = E('dmb2'), tbw = bx[4].querySelector('.tbw'), dl = bx[4].querySelector('.dl');
    var h1 = d1.previousElementSibling, h2 = d2.previousElementSibling; var box = document.createElement('div'); box.id = 'who123';
    box.innerHTML = '<div class="strip4"><span>🟢 綠線 ＝ 進步</span><span>🔴 紅線 ＝ 退步</span><span>線 愈 長 ＝ 差 愈 多</span></div><h3>🎯 英文 成績：每 一位 前測 ➜ 後測（進步 最多 的 在 上面）</h3>';
    bx[4].insertBefore(box, dl); if (h1 && h1.tagName === 'H3') h1.remove(); box.appendChild(d1);
    var h3 = document.createElement('h3'); h3.textContent = '😊 學習 動機：每 一位 前 ➜ 後（1～4）'; box.appendChild(h3); if (h2 && h2.tagName === 'H3') h2.remove(); box.appendChild(d2);
    var h4 = document.createElement('h3'); h4.textContent = '📋 每 一位 的 數字'; bx[4].insertBefore(h4, dl); })();
  /* 統計 細節 收起來 */
  function fold(ids, label, at) { var d = document.createElement('details'); d.className = 'd123'; d.innerHTML = '<summary>' + label + '</summary>'; at.parentNode.insertBefore(d, at); ids.forEach(function (x) { var e = typeof x === 'string' ? E(x) : x; if (e) d.appendChild(e); }); return d; }
  var hA = document.createElement('div'); hA.id = 'h123a'; bx[1].insertBefore(hA, E('v1'));
  (function () { var ph = E('parts').previousElementSibling; fold([E('v1'), ph, E('parts')], '📋 統計 細節（t 檢定、信賴 區間、Wilcoxon、每 一 部分 的 效果量）', E('v1')); })();
  var hB = document.createElement('div'); hB.id = 'h123b'; bx[2].insertBefore(hB, E('v2'));
  fold([E('v2'), E('sv'), E('alpha')], '📋 統計 細節（t 檢定、每 一題 的 長條、問卷 信度 α）', E('v2'));
  var hC = document.createElement('div'); hC.className = 'howto'; hC.id = 'h123c';
  hC.innerHTML = '<svg viewBox="0 0 300 200"><line x1="40" y1="170" x2="285" y2="170" stroke="#8FA4D8" stroke-width="3"/><line x1="40" y1="170" x2="40" y2="15" stroke="#8FA4D8" stroke-width="3"/><text x="165" y="194" fill="#CFE0FF" font-size="17" font-weight="800" text-anchor="middle">練 得 多 ➜</text><text x="16" y="95" fill="#CFE0FF" font-size="17" font-weight="800" text-anchor="middle" transform="rotate(-90 16 95)">進步 多 ➜</text>' +
    [[70, 150], [105, 128], [140, 118], [175, 88], [215, 70], [255, 40]].map(function (p, i) { return '<circle class="hdot" style="animation-delay:' + i * 0.12 + 's" cx="' + p[0] + '" cy="' + p[1] + '" r="9" fill="#FFD54A"/>'; }).join('') + '<line class="hln" x1="60" y1="158" x2="268" y2="34" stroke="#7CFFB2" stroke-width="5" stroke-linecap="round"/></svg>' +
    '<div class="tx">🟡 一個 點 ＝ <b>一個 學生</b><br>➡ 愈 右邊 ＝ <b>練 愈 多</b><br>⬆ 愈 上面 ＝ <b>進步 愈 多</b><br>🟢 點 排 成「往 右上」＝ <b>練 愈 多，進步 愈 多</b></div>';
  bx[3].insertBefore(hC, E('pr'));
  var hQ = document.createElement('div'); hQ.className = 'strip4'; hQ.innerHTML = '<span>🎧 聽 <b>4</b> 題・25 分</span><span>📖 讀 <b>3</b> 題・25 分</span><span>⌨️ 打 <b>3</b> 題・25 分</span><span>🎤 說 <b>2</b> 題・25 分</span><span>😊 問卷 四個 笑臉</span>'; bx[5].insertBefore(hQ, E('qa'));
  var hR = document.createElement('div'); hR.className = 'strip4'; hR.innerHTML = '<span>🔁 回顧 問卷 ＝ 學生 自己 說「<b>以前 ➜ 現在</b>」</span><span>🆚 同 一個 人：<b>第一次 ➜ 最近 一次</b></span>'; bx[7].insertBefore(hR, E('rt'));
  var bub = document.createElement('div'); bub.className = 'bub'; bub.id = 'bub123'; bx[6].insertBefore(bub, E('op')); E('op').style.display = 'none';

  function r1(x) { return Math.round(x * 10) / 10; }
  function sgn(x, d) { return (x > 0 ? '+' : '') + (d === 2 ? x.toFixed(2) : r1(x)); }
  function count(el, to, d) { var t0 = Date.now(), T = window.__FAST123 ? 1 : 1300; (function f() { var k = Math.min(1, (Date.now() - t0) / T), v = to * (1 - Math.pow(1 - k, 3)); el.textContent = d === 2 ? v.toFixed(2) : String(r1(v)); if (k < 1) setTimeout(f, 30); else el.textContent = d === 2 ? to.toFixed(2) : String(r1(to)); })(); }
  function chips(o) { var sig = o.p != null && o.p < 0.05 && o.md > 0, a = Math.abs(o.dz), big = o.dz == null || isNaN(o.dz) ? '—' : a >= 0.8 ? '很 大' : a >= 0.5 ? '中等' : a >= 0.2 ? '小' : '很 小';
    return '<div class="chips"><div class="chip3 ' + (o.up >= o.n * 0.7 ? 'g' : 'y') + '"><div class="i">🙋</div><div class="k">幾 個 人 進步？</div><div class="v">' + o.up + '／' + o.n + ' 人</div></div>' +
      '<div class="chip3 ' + (sig ? 'g' : 'y') + '"><div class="i">🎲</div><div class="k">是 運氣 嗎？</div><div class="v">' + (sig ? '✅ 不是 運氣' : o.md > 0 ? '❓ 還 不能 確定' : '➖ 沒有 進步') + '</div></div>' +
      '<div class="chip3 ' + (o.md > 0 && a >= 0.5 ? 'g' : 'y') + '"><div class="i">💪</div><div class="k">進步 有 多 大？</div><div class="v">' + (o.md > 0 ? big : '—') + '</div></div></div>'; }
  function wait(n) { return '<div class="hero"><div class="say">⏳ 前、後 都 做 的 學生 還 不到 2 位</div><div class="chips"><div class="chip3 go y"><div class="i">📝</div><div class="k">現在 有 資料 的 人</div><div class="v">' + n + ' 位</div></div><div class="chip3 go y"><div class="i">👉</div><div class="k">下一步</div><div class="v">等 學生 做完 後測</div></div></div></div>'; }
  function go(root) { setTimeout(function () { [].forEach.call(root.querySelectorAll('[data-h]'), function (e) { e.style.height = e.getAttribute('data-h'); });
      [].forEach.call(root.querySelectorAll('[data-w]'), function (e) { e.style.width = e.getAttribute('data-w'); }); [].forEach.call(root.querySelectorAll('[data-l]'), function (e) { e.style.left = e.getAttribute('data-l'); });
      [].forEach.call(root.querySelectorAll('[data-c]'), function (e) { count(e, +e.getAttribute('data-c'), +e.getAttribute('data-d') || 1); });
      [].forEach.call(root.querySelectorAll('.up'), function (e) { e.classList.add('go'); });
      [].forEach.call(root.querySelectorAll('.chip3'), function (e, i) { setTimeout(function () { e.classList.add('go'); }, window.__FAST123 ? 0 : 2300 + i * 350); }); }, 60); }
  var QI = { int: '❤️', eff: '💪', rd: '📖', sp: '🗣', wr: '⌨️', per: '🔁', anx: '😌', sel: '🤝' };
  var SIG = {};
  function hero() { var R = window.__R; if (!R) return; var T = R.T || {}, M = R.M || {}, C = R.C || {};
    var both = Object.keys(C).filter(function (i) { return C[i].pre && C[i].post && !isA(i); });
    /* 🎯 */
    var sa = JSON.stringify([T.n, T.pre, T.post, T.p, both.length, R.n]);
    if (SIG.a !== sa) { SIG.a = sa;
      if (!T.n || T.n < 2) hA.innerHTML = wait(R.n || 0);
      else { var parts = [['A', '🎧', '聽'], ['B', '📖', '讀'], ['C', '⌨️', '打'], ['D', '🎤', '說']].map(function (p) { var a = [], b = []; both.forEach(function (i) { var x = C[i].pre[p[0]], y = C[i].post[p[0]]; if (x != null && y != null) { a.push(x); b.push(y); } }); var o = paired(a, b); return [p[1], p[2], o.pre, o.post]; });
        var best = parts.filter(function (p) { return p[2] != null; }).sort(function (a, b) { return (b[3] - b[2]) - (a[3] - a[2]); })[0];
        hA.innerHTML = '<div class="hero"><div class="say">全班 平均 ' + (T.md > 0 ? '進步 <b>' + r1(T.md) + ' 分</b>' : T.md < 0 ? '退步 <b>' + r1(-T.md) + ' 分</b>' : '<b>一樣</b>') + '（滿分 100）' + (best && best[3] - best[2] > 0 ? '，進步 最多 的 是 <b>' + best[0] + ' ' + best[1] + '</b>' : '') + '</div>' +
          '<div class="hbars"><div class="col"><span class="num" data-c="' + T.pre + '">0</span><div class="bar" data-h="' + Math.round(T.pre * 1.9) + 'px"></div><span>📝 前測</span></div>' +
          '<div class="up' + (T.md < 0 ? ' dn' : '') + '"><span class="ar">' + (T.md > 0 ? '⬆' : T.md < 0 ? '⬇' : '➡') + '</span><span class="d">' + sgn(T.md) + ' 分</span><small>' + (T.pct == null ? '' : '（' + sgn(T.pct) + '%）') + '</small></div>' +
          '<div class="col"><span class="num" data-c="' + T.post + '">0</span><div class="bar b" data-h="' + Math.round(T.post * 1.9) + 'px"></div><span>🏁 後測</span></div></div>' + chips(T) +
          '<div class="mini4">' + parts.map(function (p) { var d = p[2] == null ? null : p[3] - p[2]; return '<div class="m"><div class="i">' + p[0] + '</div><div class="n">' + p[1] + '（25 分）</div><div class="trk"><i class="a" data-w="' + (p[2] || 0) / 25 * 100 + '%"></i><i class="b" data-w="' + (p[3] || 0) / 25 * 100 + '%"></i></div><div class="x">' + (d == null ? '—' : r1(p[2]) + ' ➜ ' + r1(p[3]) + '　<b class="' + (d < 0 ? 'dn' : '') + '">' + sgn(d) + '</b>') + '</div></div>'; }).join('') + '</div></div>';
        go(hA); } }
    /* 😊 */
    var qi = Object.keys(DQ).filter(function (i) { return DQ[i].pre && DQ[i].post && !isA(i); });
    var sb = JSON.stringify([M.n, M.pre, M.post, M.p, qi.length]);
    if (SIG.b !== sb) { SIG.b = sb;
      if (!M.n || M.n < 2) hB.innerHTML = wait(Object.keys(DQ).length);
      else { var X = function (v) { return (6 + (v - 1) / 3 * 88) + '%'; };
        var rows = CORE.map(function (x) { var a = [], b = []; qi.forEach(function (i) { var u = svv(x, DQ[i].pre.a || {}), v = svv(x, DQ[i].post.a || {}); if (u != null && v != null) { a.push(u); b.push(v); } }); var o = paired(a, b), d = o.pre == null ? null : o.post - o.pre;
          return '<div class="qrow"><div class="i">' + (QI[x.k] || '🙂') + '</div><div class="t">' + esc(x.rev ? '不 緊張' : x.d) + '<small>' + esc(x.t) + (x.rev ? '（反過來 算：分數 高 ＝ 不 緊張）' : '') + '</small></div><div class="trk"><u class="a" data-l="' + (o.pre == null ? '0%' : (o.pre - 1) / 3 * 100 + '%') + '"></u><u class="b" data-l="' + (o.post == null ? '0%' : (o.post - 1) / 3 * 100 + '%') + '"></u></div><div class="d ' + (d == null || Math.abs(d) < 0.005 ? 'z' : d < 0 ? 'dn' : '') + '">' + (d == null ? '—' : (d > 0 ? '⬆ ' : d < 0 ? '⬇ ' : '➡ ') + sgn(d, 2)) + '</div></div>'; }).join('');
        hB.innerHTML = '<div class="hero"><div class="say">學習 動機 平均 ' + (M.md > 0 ? '提升 <b>' + M.md.toFixed(2) + '</b>' : M.md < 0 ? '下降 <b>' + (-M.md).toFixed(2) + '</b>' : '<b>一樣</b>') + '（1 ➜ 4 分，愈 高 愈 好）</div>' +
          '<div class="faces"><div class="ln"></div>' + ['😟', '😐', '🙂', '😄'].map(function (f, i) { return '<span class="f" style="left:' + X(i + 1) + '">' + f + '<small>' + (i + 1) + '</small></span>'; }).join('') +
          '<span class="mk a" data-l="' + X(M.pre) + '">前</span><span class="mk b" data-l="' + X(M.post) + '">後</span></div>' +
          '<div class="strip4"><span>🔵 前 <b data-c="' + M.pre + '" data-d="2">0</b></span><span>🟡 後 <b data-c="' + M.post + '" data-d="2">0</b></span></div>' + chips(M) + '<div style="margin-top:14px">' + rows + '</div></div>';
        go(hB); } }
    /* ✏️ */
    var so = E('op').innerHTML; if (SIG.o !== so) { SIG.o = so; var L = so.split(/<br\s*\/?>/i).filter(function (s) { return s && s.indexOf('還 沒有') < 0; });
      bub.innerHTML = L.length ? L.map(function (s) { var m = /^(前|後)・(\d+)：([\s\S]*)$/.exec(s); return m ? '<div><small>' + (m[1] === '前' ? '📝 前測' : '🏁 後測') + '・' + m[2].slice(0, 3) + ' 班 ' + m[2].slice(3) + ' 號</small>💬 ' + m[3] + '</div>' : '<div>💬 ' + s + '</div>'; }).join('') : '<div>（還 沒有 學生 留言）</div>'; }
    /* 🏠 */
    var P = window.__PR || {}, Sn = P.Sn || {}, sv = JSON.stringify([sa, sb, Sn.r, (P.P || []).length]);
    if (SIG.v !== sv) { SIG.v = sv; var tile = function (k, ic, nm, v, cls, s) { return '<button type="button" data-go="' + k + '"><div class="i">' + ic + '</div><div class="k">' + nm + '</div><div class="v ' + cls + '">' + v + '</div><div class="s">' + s + '</div><div class="go">點 我 看 ▶</div></button>'; };
      var tA = T.n >= 2 ? tile('sc', '🎯', '英文 成績', (T.md > 0 ? '⬆ ' : T.md < 0 ? '⬇ ' : '') + sgn(T.md) + ' 分', T.md >= 0 ? 'g' : 'r', r1(T.pre) + ' ➜ ' + r1(T.post) + ' 分<br>' + T.up + '／' + T.n + ' 人 進步') : tile('sc', '🎯', '英文 成績', '⏳ 等 後測', 'z', '前後 都 做 的 人 不到 2 位');
      var tB = M.n >= 2 ? tile('mo', '😊', '學習 動機', (M.md > 0 ? '⬆ ' : M.md < 0 ? '⬇ ' : '') + sgn(M.md, 2), M.md >= 0 ? 'g' : 'r', M.pre.toFixed(2) + ' ➜ ' + M.post.toFixed(2) + '（滿分 4）<br>' + M.up + '／' + M.n + ' 人 提升') : tile('mo', '😊', '學習 動機', '⏳ 等 問卷', 'z', '前後 都 填 的 人 不到 2 位');
      var tC = Sn.r != null && !isNaN(Sn.r) ? tile('pr', '🏃', '練習量 和 進步', Sn.r >= 0.3 ? '練 愈 多<br>進步 愈 多' : Sn.r <= -0.3 ? '看不出 關係' : '關係 不 明顯', Sn.r >= 0.3 ? 'g' : 'z', '相關 r ＝ ' + Sn.r.toFixed(2) + '（' + (P.P || []).length + ' 人）') : tile('pr', '🏃', '練習量 和 進步', '🔑 點 我 讀取', 'z', '要 老師 密碼 才 讀得到 練習 紀錄');
      E('ov123').innerHTML = '<div class="ov3">' + tA + tB + tC + '</div><div class="note" style="margin-top:12px;font-size:20px">👆 上面 一排 按鈕 ＝ 一個 主題 一頁。想 一次 看 全部 ➜〔📜 全部〕。</div>'; } }
  E('ov123').addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('button[data-go]'); if (b) tab(b.getAttribute('data-go')); });
  var p0 = paint; paint = function () { var r = p0.apply(this, arguments); try { hero(); } catch (e) { if (window.console) console.error(e); } return r; };
  setInterval(function () { try { hero(); } catch (e) { } }, 2000);
  tab(/[?&]all=1/.test(location.search) ? 'all' : 'ov');
})();
