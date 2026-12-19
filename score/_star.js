/* score/_star.js — 🌟 進步之星 每週／每月（2026-12-13 第一百一十七次；老師 第一百零六次 甲＋第一百零八次 Q5 丙、Q6 甲＋乙、1-2 甲 甲）
 * 只 在 老師看板 算（瀏覽器 裡，用 已經 有 的 成績）＝ **不用 重新 部署**。
 *
 * 規則（100% 公開，規則 秒懂 動畫 ＝ score/star.html；在家複習 首頁、老師看板〔❓〕、〔📱 給 家長〕都 連 這一頁）：
 *   進步 ＝ 這週（這個 月）正確率 − 上週（上個 月）正確率。正確率 ＝ 題目 答對 ÷ 題數（太快 亂按 超過 一半 的 那一次 不算）。
 *   門檻：① 上週、這週 各自 ≧ 20 題「不是 太快 亂按」的 **題目**（字卡 不算：沒有 對錯）② **這週** 至少 練 2 天
 *        一天 ＝ 非 上課 時段 那 一天：🎧 聽完 字卡 ≧ 10 張 或 不 亂按 的 題目 ≧ 10 題，**而且** 那 一天 練習 時間 ≧ 5 分鐘（第一百零七次 第四節）。
 *        舊 的 🎧 紀錄 沒有 張數（raw 0）＝ 不 算 張數（第一百零八次 Q4 甲）。
 *   每 一班 前 5 名（進步 ＞ 0）；進步 最多 的 班級（每 個 年級 只 頒 第 1 名，第一百零六次 甲）＝
 *        班上 達到 門檻 的 人 進步 平均（負 的 算 0）✕ ½ ＋ 達到 門檻 的 人數 ÷ 全班 人數 ✕ 100 ✕ ½（Q5 丙）。
 *   最認真 第 1 名 也 可以 同時 是 進步之星（不是 給 落後 的 人 專用）。 */
function STARSRC() {
  var S = {}, DAY = 864e5, TZ = 8 * 36e5;
  var isQ = function (r) { return r.m !== 'l' && r.m !== 'lv' && r.m !== 'v' && r.m !== 'mem' && r.n > 0; };
  /* 期間：k ＝ 'w'（週）／'m'（月）；back ＝ 0 這週（這個 月）、1 上週（上個 月）… ➜ [開始, 結束) */
  S.range = function (SC, now, k, back) {
    if (k === 'w') { var s = SC.weekStart(now) - back * 7 * DAY; return [s, s + 7 * DAY]; }
    var d = new Date(now + TZ), y = d.getUTCFullYear(), m = d.getUTCMonth() - back;
    var a = Date.UTC(y, m, 1) - TZ, b = Date.UTC(y, m + 1, 1) - TZ; return [a, b]; };
  S.label = function (SC, now, k, back) { var r = S.range(SC, now, k, back), f = function (t) { var d = new Date(t + TZ); return (d.getUTCMonth() + 1) + '/' + d.getUTCDate(); };
    if (k === 'w') return f(r[0]) + '～' + f(r[1] - 1); return (new Date(r[0] + TZ).getUTCMonth() + 1) + ' 月'; };
  /* 一個 人 一段 時間 */
  S.stat = function (SC, rs) { var q = 0, ok = 0, n = 0, D = {};
    rs.forEach(function (r) {
      if (isQ(r)) { q += Math.max(0, r.n - (+r.fast || 0)); if (!((+r.fast || 0) * 2 > r.n)) { ok += r.ok; n += r.n; } }
      if (SC.offF(r.t, r.cls)) { var d = SC.day(r.t), x = D[d] || (D[d] = { q: 0, c: 0, s: 0 }); if (isQ(r)) x.q += Math.max(0, r.n - (+r.fast || 0)); if (r.m === 'l') x.c += +r.raw || 0; x.s += SC.secOf(r); } });
    var nd = Object.keys(D).filter(function (d) { var x = D[d]; return (x.q >= 10 || x.c >= 10) && x.s >= 300; }).length;
    return { q: q, acc: n ? Math.round(ok / n * 1000) / 10 : null, nd: nd }; };
  /* 一個 年級：每 一班 前 5 名＋班級 分數 */
  S.calc = function (SC, ALL, RCLS, SIZES, g, now, k, back) {
    var cur = S.range(SC, now, k, back), pre = S.range(SC, now, k, back + 1), out = { cls: [], best: null, cur: cur, pre: pre };
    (SC.CLASSES[g] || []).forEach(function (c) {
      var ids = {}; (RCLS[c] || []).forEach(function (id) { ids[id] = 1; }); ALL.forEach(function (r) { if (r.cls === c && !r.x) ids[r.id] = 1; });
      var by = {}; Object.keys(ids).forEach(function (id) { by[id] = [[], []]; });
      ALL.forEach(function (r) { if (r.cls !== c || r.x || !by[r.id]) return; if (r.t >= cur[0] && r.t < cur[1]) by[r.id][0].push(r); else if (r.t >= pre[0] && r.t < pre[1]) by[r.id][1].push(r); });
      var L = Object.keys(by).sort().map(function (id) { var a = S.stat(SC, by[id][0]), b = S.stat(SC, by[id][1]);
        var ok = a.q >= 20 && b.q >= 20 && a.nd >= 2 && a.acc != null && b.acc != null;
        return { id: id, a: a, b: b, ok: ok, pr: ok ? Math.round((a.acc - b.acc) * 10) / 10 : null, why: !(b.q >= 20) ? '上 一段 題目 不到 20 題' : !(a.q >= 20) ? '這 一段 題目 不到 20 題' : !(a.nd >= 2) ? '這 一段 練 不到 2 天' : '' }; });
      var Q = L.filter(function (x) { return x.ok; }), P = Q.filter(function (x) { return x.pr > 0; }).sort(function (x, y) { return y.pr - x.pr || (x.id < y.id ? -1 : 1); });
      var rk = 0; P.forEach(function (x, i) { if (!i || x.pr !== P[i - 1].pr) rk = i + 1; x.rk = rk; });
      var size = Math.max(+SIZES[c] || 0, L.length, 1), avg = Q.length ? Q.reduce(function (s, x) { return s + Math.max(0, x.pr); }, 0) / Q.length : 0;
      var sc = Math.round((avg * .5 + Q.length / size * 100 * .5) * 10) / 10;
      out.cls.push({ c: c, L: L, top: P.filter(function (x) { return x.rk <= 5; }), nq: Q.length, size: size, avg: Math.round(avg * 10) / 10, sc: Q.length ? sc : null }); });
    var B = out.cls.filter(function (x) { return x.sc != null; }).sort(function (x, y) { return y.sc - x.sc; });
    out.best = B.length ? B.filter(function (x) { return x.sc === B[0].sc; }) : []; return out; };
  /* 📜 規則 秒懂 動畫（一頁 一件 事；學生、家長、老師 投影 同 一套）*/
  S.SLIDES = [
    { ic: '🌟', t: '進步之星 ＝ 跟「上一次 的 自己」比', s: '不是 跟 同學 比，是 跟 你 自己 比', an: 'bars' },
    { ic: '📈', t: '進步 ＝ 這週 正確率 − 上週 正確率', s: '例：上週 72 分 ➜ 這週 85 分 ＝ 進步 ＋13', an: 'calc' },
    { ic: '📝', t: '門檻 ①：上週、這週 都 要 ≧ 20 題', s: '要 看完 才 按（太快 亂按 的 不算）；字卡 沒有 對錯，不算', an: 'count' },
    { ic: '📅', t: '門檻 ②：這週 至少 練 2 天', s: '一天 ＝ 下課 以後、做 ≧ 10 題（或 聽完 ≧ 10 張 字卡），而且 練 ≧ 5 分鐘', an: 'cal' },
    { ic: '🏅', t: '每 一班 進步 最多 的 前 5 名', s: '每週 一次、每 個 月 一次', an: 'top' },
    { ic: '🏫', t: '進步 最多 的 班級（每 個 年級 第 1 名）', s: '班上 做到 門檻 的 人 進步 平均 一半 ＋ 做到 門檻 的 人數 比例 一半', an: 'cls' },
    { ic: '💪', t: '不是 送 的，是 你 做到 的', s: '每 一個 人 都 有 機會；最認真 的 人 也 可以 同時 得 進步之星', an: 'fin' }];
  S.CSS = '.stv{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.2vh;min-height:62vh;text-align:center;color:#FFF8E1;padding:2vh 3vw}' +
    '.stv .sic{font-size:clamp(70px,13vh,140px);animation:stPop .6s cubic-bezier(.2,1.4,.4,1) both}.stv h2{margin:0;font-size:clamp(30px,5.4vh,58px);line-height:1.25;animation:stUp .5s .15s both}' +
    '.stv p{margin:0;font-size:clamp(22px,3.4vh,36px);color:#FFE08A;line-height:1.4;animation:stUp .5s .35s both;max-width:1100px}.stan{display:flex;align-items:flex-end;justify-content:center;gap:3vw;min-height:20vh;animation:stUp .5s .5s both}' +
    '.stbar{width:clamp(70px,9vw,130px);border-radius:14px 14px 4px 4px;background:linear-gradient(#7FD1FF,#2E86DE);display:flex;align-items:flex-start;justify-content:center;font-weight:900;font-size:clamp(22px,3.4vh,34px);color:#fff;padding-top:6px;animation:stGrow 1.2s .6s both;transform-origin:bottom}' +
    '.stbar.b2{background:linear-gradient(#FFE27A,#F0A500)}.stlab{font-size:clamp(18px,2.6vh,26px);margin-top:6px;color:#DDE6EE}.stcol{display:flex;flex-direction:column;align-items:center}.starr{font-size:clamp(40px,7vh,70px);color:#5BE38C;font-weight:900;align-self:center;animation:stPop .6s 1.6s both}' +
    '.stdays{display:flex;gap:10px}.stdays i{font-style:normal;width:clamp(54px,7vw,84px);height:clamp(54px,7vw,84px);border-radius:14px;background:#2A3550;display:flex;align-items:center;justify-content:center;font-size:clamp(20px,3vh,30px);font-weight:900;color:#8FA3BF}' +
    '.stdays i.on{background:#22C77E;color:#fff;animation:stPop .5s both}.stcnt{font-size:clamp(60px,11vh,120px);font-weight:900;color:#5BE38C}' +
    '.stctl{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:1vh}.stctl button{min-height:56px;min-width:120px;font-size:clamp(20px,2.8vh,28px);font-weight:800;border-radius:16px;border:3px solid #FFE08A;background:#2A2150;color:#FFF8E1;cursor:pointer}' +
    '.stdot{display:flex;gap:8px;justify-content:center}.stdot i{width:14px;height:14px;border-radius:50%;background:#55607A}.stdot i.on{background:#FFD54F}' +
    '@media (max-width:600px){.stv{min-height:0;gap:1.4vh;padding:1vh 3vw}.stv .sic{font-size:60px}.stv h2{font-size:28px}.stv p{font-size:20px}.stan{min-height:12vh;gap:4vw}.stdays{gap:4px}.stdays i{width:40px;height:40px;font-size:18px}.stbar{width:72px}.stctl button{min-width:0;padding:4px 12px;font-size:20px}}' +
    '@keyframes stPop{from{transform:scale(.2);opacity:0}to{transform:none;opacity:1}}@keyframes stUp{from{transform:translateY(30px);opacity:0}to{transform:none;opacity:1}}@keyframes stGrow{from{transform:scaleY(0)}to{transform:none}}';
  function anHTML(a) {
    if (a === 'bars' || a === 'calc') return '<div class="stan"><div class="stcol"><div class="stbar" style="height:14vh">72</div><div class="stlab">上週 的 你</div></div><div class="starr">' + (a === 'calc' ? '＋13' : '➜') + '</div><div class="stcol"><div class="stbar b2" style="height:17vh">85</div><div class="stlab">這週 的 你</div></div></div>';
    if (a === 'count') return '<div class="stan"><div class="stcnt" data-cnt="20">0</div><div class="stlab" style="align-self:center">題 ✔</div></div>';
    if (a === 'cal') return '<div class="stan"><div class="stdays">' + '一二三四五六日'.split('').map(function (d, i) { return '<i data-on="' + (i === 1 || i === 5 ? 1 : 0) + '">' + d + '</i>'; }).join('') + '</div></div>';
    if (a === 'top') return '<div class="stan" style="font-size:clamp(40px,7vh,70px)">🥇🥈🥉🏅🏅</div>';
    if (a === 'cls') return '<div class="stan" style="font-size:clamp(40px,7vh,70px)">🏫 👑</div>';
    return '<div class="stan" style="font-size:clamp(50px,9vh,90px)">🌟✨</div>'; }
  /* 播放器：host ＝ 一個 div；opt.auto ＝ 自己 下一頁（毫秒）*/
  S.rules = function (host, opt) { opt = opt || {}; var i = 0, tm = null, pause = false, N = S.SLIDES.length;
    function show() { clearTimeout(tm); var x = S.SLIDES[i];
      host.innerHTML = '<div class="stv"><div class="sic">' + x.ic + '</div><h2>' + x.t + '</h2><p>' + x.s + '</p>' + anHTML(x.an) + '</div>' +
        '<div class="stdot">' + S.SLIDES.map(function (_, j) { return '<i class="' + (j === i ? 'on' : '') + '"></i>'; }).join('') + '</div>' +
        '<div class="stctl"><button data-st="p">◀ 上一頁</button><button data-st="z">' + (pause ? '▶ 繼續' : '⏸ 暫停') + '</button><button data-st="r">🔁 再 一次</button><button data-st="n">' + (i < N - 1 ? '下一頁 ▶' : '✔ 看完 了') + '</button></div>';
      var c = host.querySelector('[data-cnt]'); if (c) { var v = +c.getAttribute('data-cnt'), t0 = Date.now(); (function f() { var k = Math.min(1, (Date.now() - t0 - 600) / 1200); c.textContent = Math.max(0, Math.round(v * k)); if (k < 1 && host.contains(c)) requestAnimationFrame(f); })(); }
      [].forEach.call(host.querySelectorAll('[data-on="1"]'), function (e, j) { setTimeout(function () { e.classList.add('on'); }, 900 + j * 700); });
      if (!pause && opt.auto && i < N - 1) tm = setTimeout(function () { i++; show(); }, opt.auto); }
    host.onclick = function (e) { var b = e.target.closest && e.target.closest('[data-st]'); if (!b) return; var k = b.getAttribute('data-st');
      if (k === 'p') i = Math.max(0, i - 1); else if (k === 'n') { if (i >= N - 1) { if (opt.done) opt.done(); return; } i++; } else if (k === 'r') i = 0; else pause = !pause; show(); };
    show(); return { go: function (j) { i = j; show(); }, stop: function () { clearTimeout(tm); } }; };
  return S;
}
var PSTAR = STARSRC();
if (typeof module !== 'undefined') module.exports = { STAR: PSTAR, JS: 'var PSTAR=(' + STARSRC.toString() + ')();', CSS: PSTAR.CSS };
