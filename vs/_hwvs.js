/* vs/_hwvs.js — 2026-12-11 第一百零五次 D：⚔️ 左右 對戰 ✍️ 字母 書寫（聽 字母／字首音／字中音／字尾音 ➜ 用 手指 寫，比 誰 寫對＋快）
 * 判 字 ＝ g3mid/_hw.js 同 一套（頂天立地、不超線、i j 的 點、J 的 一橫、M／N 不 放過）；判斷 流程 ＝ g3mid/_build.js hwDecide 同 一套。
 * 這 一份 程式 只 放 在 ✍️ 主題 的 題目 檔（vs/t/3_hwa.js…）前面，別的 主題 不 載入。 */
const HWM = require('../g3mid/_hw.js');
const JS = HWM.js + `
window.VSHW = (function () {
  function H(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  /* 四線格：y 0 最上面、1 中間、2 紅色 底線、3 最下面（跟 三年級 複習 一樣）；手掌 防 誤觸（用 過 筆 以後 手指 不 算）*/
  function Pad(host, opt) { var self = this, u = 0, W = 0, Hh = 0, cv = document.createElement('canvas'), wrap = H('div', 'vpad'), cx = cv.getContext('2d'), strokes = [], cur = null, dpr = Math.min(2, window.devicePixelRatio || 1), pid = null;
    wrap.appendChild(cv); host.appendChild(wrap);
    function Y(g) { return u * (g + .25); }
    function draw() { cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, W, Hh);
      [[0, '#9AA7B5', 2, [10, 8]], [1, '#9AA7B5', 2, [10, 8]], [2, '#E53935', 5, []], [3, '#9AA7B5', 2, [10, 8]]].forEach(function (l) { cx.beginPath(); cx.setLineDash(l[3]); cx.strokeStyle = l[1]; cx.lineWidth = l[2]; cx.moveTo(8, Y(l[0])); cx.lineTo(W - 8, Y(l[0])); cx.stroke(); });
      cx.setLineDash([]); cx.strokeStyle = '#1A237E'; cx.lineWidth = Math.max(8, u * .09); cx.lineCap = 'round'; cx.lineJoin = 'round';
      strokes.forEach(function (s) { cx.beginPath(); s.forEach(function (p, i) { var X = p[0] * u, YY = Y(p[1]); if (i) cx.lineTo(X, YY); else cx.moveTo(X, YY); }); if (s.length === 1) cx.lineTo(s[0][0] * u + .1, Y(s[0][1])); cx.stroke(); }); }
    function size() { var r = host.getBoundingClientRect(), avH = opt.h(), avW = Math.max(160, r.width - 8); u = avH / 3.5; Hh = avH; W = Math.min(avW, u * 3.4);
      cv.width = W * dpr; cv.height = Hh * dpr; cv.style.width = W + 'px'; cv.style.height = Hh + 'px'; draw(); }
    function pt(e) { var r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / u, (e.clientY - r.top) / u - .25]; }
    cv.addEventListener('pointerdown', function (e) { if (opt.lock && opt.lock()) return; e.preventDefault(); if (e.pointerType === 'pen') window.__HWPEN = 1; if (window.__HWPEN && e.pointerType === 'touch') return;
      if (cur && pid != null && e.pointerId !== pid) return; pid = e.pointerId; try { cv.setPointerCapture(e.pointerId); } catch (x) { } cur = [pt(e)]; strokes.push(cur); draw(); });
    cv.addEventListener('pointermove', function (e) { if (!cur || (pid != null && e.pointerId !== pid)) return; e.preventDefault(); var p = pt(e), l = cur[cur.length - 1]; if (Math.hypot(p[0] - l[0], p[1] - l[1]) > .015) { cur.push(p); draw(); } });
    function up(e) { if (e && pid != null && e.pointerId !== pid) return; cur = null; pid = null; } cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    self.clear = function () { strokes = []; draw(); }; self.strokes = function () { return strokes; }; self.empty = function () { return !strokes.length; }; self.size = size; self.cv = cv;
    setTimeout(size, 0); addEventListener('resize', size); }
  /* 判 字（＝ g3mid/_build.js hwDecide）*/
  function decide(sk, want, noOut) {
    if ((want === 'i' || want === 'j') && !HW.idot(sk)) { var D0 = decide(HW.addDot(sk, want), want, noOut); if (D0.k === 'ok' || D0.k === 'line') return { k: 'idot', got: want, ln: null }; D0.got = HW.judge(sk, want).got; return D0; }
    var j = HW.judge(sk, want), ln = HW.lines(sk, want), yy = []; HW.clean(sk).forEach(function (t) { t.forEach(function (p) { yy.push(p[1]); }); });
    var outG = Math.min.apply(0, yy) < -.2 || Math.max.apply(0, yy) > 3.2, got = j.got;
    if (outG && !noOut) return { k: 'out', got: got, ln: null };
    if (!j.ok) { var j2 = HW.judge(sk, want, 1), pt = want === want.toUpperCase() ? want.toLowerCase() : want.toUpperCase(); if (j2.ok && ln.ok && j.got !== pt) { j.ok = true; got = want; } }
    if (!j.ok) { var j3 = HW.judge(sk, want, 1); if (j3.ok && !ln.ok) return { k: 'line', got: got, ln: ln }; return { k: 'draw', got: got, ln: null }; }
    if (!ln.ok) return { k: 'line', got: got, ln: ln }; if (want === 'J' && !HW.jbar(sk)) return { k: 'jbar', got: got, ln: ln }; return { k: 'ok', got: got, ln: ln }; }
  /* 錯 在 哪裡：一句 話（答錯頁「你 寫 的」）*/
  function why(D, want) { if (D.k === 'idot') return '小寫 ' + want + ' 忘了 寫 點'; if (D.k === 'jbar') return '大寫 J 上面 要 有 一橫';
    if (D.k === 'line') return (D.ln && D.ln.words) || '沒有 頂天立地'; if (!D.got) return '看不出 是 哪 一個 字母';
    if (D.got.toLowerCase() === want.toLowerCase()) return '寫成 ' + (D.got === D.got.toUpperCase() ? '大寫 ' : '小寫 ') + D.got + '（要 ' + (want === want.toUpperCase() ? '大寫' : '小寫') + '）';
    return '寫成 ' + D.got; }
  /* 正確 的 寫法（答錯頁）*/
  function letter(ch, hpx) { var st = HW.T[ch][0], u = hpx / 3.5, xs = []; st.forEach(function (s) { s.forEach(function (p) { xs.push(p[0]); }); });
    var x0 = Math.min.apply(0, xs), x1 = Math.max.apply(0, xs), W = Math.max(u * 2.2, (x1 - x0) * u + u * 1.2), ox = (W - (x1 - x0) * u) / 2 - x0 * u, c = document.createElement('canvas'), d = 2;
    c.width = W * d; c.height = hpx * d; c.style.height = hpx + 'px'; c.className = 'vhwl'; var cx = c.getContext('2d'); cx.scale(d, d); cx.fillStyle = '#fff'; cx.fillRect(0, 0, W, hpx);
    function Y(g) { return u * (g + .25); }
    [[0, '#9AA7B5', 2, [8, 6]], [1, '#9AA7B5', 2, [8, 6]], [2, '#E53935', 4, []], [3, '#9AA7B5', 2, [8, 6]]].forEach(function (l) { cx.beginPath(); cx.setLineDash(l[3]); cx.strokeStyle = l[1]; cx.lineWidth = l[2]; cx.moveTo(4, Y(l[0])); cx.lineTo(W - 4, Y(l[0])); cx.stroke(); });
    cx.setLineDash([]); cx.strokeStyle = '#1B8A3A'; cx.lineWidth = Math.max(6, u * .1); cx.lineCap = 'round'; cx.lineJoin = 'round';
    st.forEach(function (s) { cx.beginPath(); s.forEach(function (p, i) { if (i) cx.lineTo(ox + p[0] * u, Y(p[1])); else cx.moveTo(ox + p[0] * u, Y(p[1])); }); cx.stroke(); }); return c; }
  return { Pad: Pad, decide: decide, why: why, letter: letter };
})();
`;
const CSS = '.vhw{display:flex;flex-direction:column;align-items:center;gap:8px;flex:1;min-height:0}.vhwq{font-size:clamp(22px,3.2vh,34px);font-weight:900;color:#FFE27A;text-align:center}.vhwq b{color:#fff;background:#B5442B;border-radius:12px;padding:0 .3em}' +
  '.vpad{position:relative;background:#FFFDF6;border-radius:18px;box-shadow:0 0 0 5px #5FAE3B;touch-action:none}.vpad canvas{display:block;border-radius:18px;touch-action:none}.vpad.lk{opacity:.4}' +
  '.vhwb{display:flex;gap:12px}.vhwb button{min-height:64px;min-width:130px;font-size:clamp(22px,3vh,30px);font-weight:900;border-radius:16px;border:0;color:#fff;cursor:pointer}.vhwb .er{background:#5A6B8C}.vhwb .go{background:#1E9E5A}.vhwb button:disabled{opacity:.4}' +
  '.vhwk{color:#fff;background:#B5442B;border-radius:10px;padding:0 .25em}.vhwme{display:block;font-size:clamp(20px,2.8vh,30px);color:#FFE27A;font-weight:900}.vh.hwq .vq{font-size:clamp(22px,3.4vh,36px)}.vh.hwq .vword{font-size:clamp(30px,5vh,52px)}.vh.hwq .vlsn{font-size:clamp(24px,3.6vh,40px)}' +
  '.vhwt{font-size:clamp(20px,2.6vh,28px);color:#FFD7A8;font-weight:800;text-align:center}.vhwok{display:flex;justify-content:center;margin:6px 0}.vhwl{border-radius:10px}';
module.exports = { JS, CSS };
