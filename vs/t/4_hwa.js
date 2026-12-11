var HW=(function () {
  function L(x1, y1, x2, y2) { var r = [], n = Math.max(2, Math.round(Math.hypot(x2 - x1, y2 - y1) * 12)); for (var i = 0; i <= n; i++) r.push([x1 + (x2 - x1) * i / n, y1 + (y2 - y1) * i / n]); return r; }
  function A(cx, cy, rx, ry, a0, a1) { var r = [], n = Math.max(6, Math.round(Math.abs(a1 - a0) / 12)); for (var i = 0; i <= n; i++) { var t = (a0 + (a1 - a0) * i / n) * Math.PI / 180; r.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t)]); } return r; }
  function S() { var r = []; for (var i = 0; i < arguments.length; i++) r = r.concat(arguments[i]); return r; }
  function D(x, y) { return [[x, y - .004], [x, y + .004]]; }   /* 2026-11-19 第六十三次 老師：i j 的 點 是 圓 的 一點（以前 0.08 格 長 ＝ 畫 出來 像 橢圓）*/
  /* 每一個字母：好幾種寫法（小朋友常見的筆順），一種寫法 ＝ 好幾筆 */
  var T = {
    A: [[S(L(0, 2, .6, 0), L(.6, 0, 1.2, 2)), L(.3, 1.25, .9, 1.25)], [L(.6, 0, 0, 2), L(.6, 0, 1.2, 2), L(.3, 1.25, .9, 1.25)]],
    B: [[L(0, 0, 0, 2), S(L(0, 0, .55, 0), A(.55, .5, .45, .5, -90, 90), L(.55, 1, 0, 1), L(0, 1, .6, 1), A(.6, 1.5, .5, .5, -90, 90), L(.6, 2, 0, 2))],
        [S(L(0, 2, 0, 0), L(0, 0, .55, 0), A(.55, .5, .45, .5, -90, 90), L(.55, 1, .6, 1), A(.6, 1.5, .5, .5, -90, 90), L(.6, 2, 0, 2))]],
    C: [[A(.7, 1, .7, 1, -40, -320)]],
    D: [[L(0, 0, 0, 2), S(L(0, 0, .35, 0), A(.35, 1, .8, 1, -90, 90), L(.35, 2, 0, 2))], [S(L(0, 2, 0, 0), L(0, 0, .35, 0), A(.35, 1, .8, 1, -90, 90), L(.35, 2, 0, 2))]],
    E: [[L(0, 0, 0, 2), L(0, 0, 1, 0), L(0, 1, .8, 1), L(0, 2, 1, 2)], [S(L(1, 0, 0, 0), L(0, 0, 0, 2), L(0, 2, 1, 2)), L(0, 1, .8, 1)]],
    F: [[L(0, 0, 0, 2), L(0, 0, 1, 0), L(0, 1, .8, 1)], [S(L(1, 0, 0, 0), L(0, 0, 0, 2)), L(0, 1, .8, 1)]],
    /* 2026-12-06 第七十六次 老師 5：大寫 G 有 第 3 筆（從 橫線 往下 的 直線）＝ 第一個（正確 答案 畫 的 就是 這 一個）：① 弧 ② 橫 ③ 直 */
    G: [[A(.7, 1, .7, 1, -40, -330), L(.85, 1.05, 1.38, 1.05), L(1.38, 1.05, 1.36, 1.55)], [S(A(.7, 1, .7, 1, -40, -360), L(1.4, 1, .8, 1))], [S(A(.7, 1, .7, 1, -40, -360), L(1.4, 1, .8, 1)), L(1.4, 1, 1.4, 2)], [S(A(.7, 1, .7, 1, -40, -355), L(1.38, 1.1, 1.38, 2)), L(.85, 1.1, 1.38, 1.1)]],
    H: [[L(0, 0, 0, 2), L(1.1, 0, 1.1, 2), L(0, 1, 1.1, 1)]],
    I: [[L(.5, 0, .5, 2)], [L(0, 0, 1, 0), L(.5, 0, .5, 2), L(0, 2, 1, 2)]],
    /* 2026-11-02 第四十次 第 5-(5) 點（老師）：大寫 J 頭頂 加 一 橫 ＝ 台灣 學生 標準 寫法 ➜ 有 橫 的 放 第一個（畫 出來、示範 都 用 它）；沒有 橫 的 照樣 算 對 */
    J: [[L(.4, 0, 1.3, 0), S(L(.9, 0, .9, 1.5), A(.5, 1.5, .4, .5, 0, 180))], [S(L(.9, 0, .9, 1.5), A(.5, 1.5, .4, .5, 0, 180))]],
    K: [[L(0, 0, 0, 2), S(L(1, 0, 0, 1.1), L(0, 1.1, 1.05, 2))], [L(0, 0, 0, 2), L(1, 0, .05, 1.1), L(.35, .85, 1.05, 2)]],
    L: [[S(L(0, 0, 0, 2), L(0, 2, .9, 2))]],
    /* 2026-11-18 第五十九次 老師 3：M、W 100% 照 課本（何嘉仁 三上 A～Z 筆順 圖）：M ＝ 4 筆（① 左 直線 往下 ② 從 左上 斜 到「紅線（底線）」中間 ③ 從 底線 中間 斜 上 到 右上 ④ 右 直線 往下），中間 的 尖 碰 到 底線；
       W ＝ 4 筆（① 從 左上 斜 下 到 底線 ② 斜 上 到 最上面 的 線 ③ 斜 下 到 底線 ④ 斜 上 到 右上），中間 的 尖 碰 到 最上面 的 線（以前 M 的 尖 只 到 1.3、W 的 尖 只 到 .5 ＝ 跟 課本 不一樣）*/
    M: [[L(0, 0, 0, 2), L(0, 0, .65, 2), L(.65, 2, 1.3, 0), L(1.3, 0, 1.3, 2)], [S(L(0, 2, 0, 0), L(0, 0, .65, 2), L(.65, 2, 1.3, 0), L(1.3, 0, 1.3, 2))]],
    N: [[S(L(0, 2, 0, 0), L(0, 0, 1.1, 2), L(1.1, 2, 1.1, 0))], [L(0, 0, 0, 2), L(0, 0, 1.1, 2), L(1.1, 0, 1.1, 2)]],
    O: [[A(.7, 1, .7, 1, -90, -450)], [A(.7, 1, .7, 1, -90, 270)]],
    P: [[L(0, 0, 0, 2), S(L(0, 0, .55, 0), A(.55, .5, .5, .5, -90, 90), L(.55, 1, 0, 1))], [S(L(0, 2, 0, 0), L(0, 0, .55, 0), A(.55, .5, .5, .5, -90, 90), L(.55, 1, 0, 1))]],
    Q: [[A(.7, 1, .7, 1, -90, -450), L(.85, 1.45, 1.4, 2.1)]],
    R: [[L(0, 0, 0, 2), S(L(0, 0, .55, 0), A(.55, .5, .5, .5, -90, 90), L(.55, 1, 0, 1), L(0, 1, 1.05, 2))], [S(L(0, 2, 0, 0), L(0, 0, .55, 0), A(.55, .5, .5, .5, -90, 90), L(.55, 1, .3, 1), L(.3, 1, 1.05, 2))]],
    S: [[S(A(.6, .5, .55, .5, -25, -270), A(.6, 1.5, .6, .5, -90, 155))]],
    T: [[L(0, 0, 1.2, 0), L(.6, 0, .6, 2)]],
    U: [[S(L(0, 0, 0, 1.4), A(.55, 1.4, .55, .6, 180, 0), L(1.1, 1.4, 1.1, 0))]],
    V: [[S(L(0, 0, .6, 2), L(.6, 2, 1.2, 0))]],
    W: [[L(0, 0, .4, 2), L(.4, 2, .8, 0), L(.8, 0, 1.2, 2), L(1.2, 2, 1.6, 0)], [S(L(0, 0, .4, 2), L(.4, 2, .8, 0), L(.8, 0, 1.2, 2), L(1.2, 2, 1.6, 0))]],
    X: [[L(0, 0, 1.1, 2), L(1.1, 0, 0, 2)]],
    Y: [[L(0, 0, .6, 1), L(1.2, 0, .6, 1), L(.6, 1, .6, 2)], [S(L(0, 0, .6, 1), L(.6, 1, .6, 2)), L(1.2, 0, .6, 1)]],
    Z: [[S(L(0, 0, 1.1, 0), L(1.1, 0, 0, 2), L(0, 2, 1.1, 2))]],
    a: [[S(A(.4, 1.5, .4, .5, -15, -360), L(.8, 1.5, .8, 1), L(.8, 1, .8, 2))], [A(.4, 1.5, .4, .5, -15, -360), L(.8, 1, .8, 2)]],
    b: [[L(0, 0, 0, 2), A(.4, 1.5, .4, .5, 180, 540)], [S(L(0, 0, 0, 2), L(0, 2, 0, 1.6), A(.4, 1.5, .4, .5, 190, 530))]],
    c: [[A(.4, 1.5, .4, .5, -40, -320)]],
    d: [[S(A(.4, 1.5, .4, .5, -15, -360), L(.8, 1.5, .8, 0), L(.8, 0, .8, 2))], [A(.4, 1.5, .4, .5, -15, -360), L(.8, 0, .8, 2)]],
    e: [[S(L(0, 1.5, .8, 1.5), A(.4, 1.5, .4, .5, 0, -320))], [S(L(.05, 1.45, .8, 1.4), L(.8, 1.4, .75, 1.1), L(.75, 1.05, .1, 1.1), L(.05, 1.15, .05, 1.75), L(.2, 1.95, .9, 2))]],   /* 第七十六次：方方 的 e（手指 寫 有 角）*/
    f: [[S(A(.65, .4, .3, .4, -20, -180), L(.35, .4, .35, 2)), L(0, 1, .75, 1)]],
    g: [[S(A(.4, 1.5, .4, .5, -15, -360), L(.8, 1.5, .8, 1), L(.8, 1, .8, 2.6), A(.4, 2.6, .4, .4, 0, 165))], [A(.4, 1.5, .4, .5, -15, -360), S(L(.8, 1, .8, 2.6), A(.4, 2.6, .4, .4, 0, 165))]],
    h: [[L(0, 0, 0, 2), S(L(0, 1.5, 0, 1.5), A(.4, 1.5, .4, .45, 180, 360), L(.8, 1.5, .8, 2))], [S(L(0, 0, 0, 2), L(0, 2, 0, 1.5), A(.4, 1.5, .4, .45, 180, 360), L(.8, 1.5, .8, 2))], [L(0, 0, .03, 1.6), S(L(.08, 2, .08, 1.4), L(.25, 1.05, .55, 1.0), L(.75, 1.25, .8, 2))]],   /* 第七十六次：直線 和 拱 分開 寫、拱 是 方 的 */
    i: [[L(.2, 1, .2, 2), D(.2, .55)], [L(.2, 1, .2, 2)]],
    j: [[S(L(.5, 1, .5, 2.6), A(.2, 2.6, .3, .4, 0, 165)), D(.5, .55)], [S(L(.5, 1, .5, 2.6), A(.2, 2.6, .3, .4, 0, 165))]],
    k: [[L(0, 0, 0, 2), S(L(.7, 1, 0, 1.6), L(0, 1.6, .75, 2))], [L(0, 0, 0, 2), L(.7, 1, .05, 1.6), L(.25, 1.45, .75, 2)]],
    l: [[L(.2, 0, .2, 2)]],
    m: [[S(L(0, 1, 0, 2), L(0, 2, 0, 1.4), A(.3, 1.4, .3, .4, 180, 360), L(.6, 1.4, .6, 2), L(.6, 2, .6, 1.4), A(.9, 1.4, .3, .4, 180, 360), L(1.2, 1.4, 1.2, 2))]],
    n: [[S(L(0, 1, 0, 2), L(0, 2, 0, 1.4), A(.4, 1.4, .4, .4, 180, 360), L(.8, 1.4, .8, 2))], [L(0, 1, 0, 2), S(A(.4, 1.4, .4, .4, 180, 360), L(.8, 1.4, .8, 2))], [L(0, 1, 0, 2), S(L(0, 1.3, .45, 1.02), L(.55, 1, .75, 1.2), L(.75, 1.2, .75, 2))]],   /* 第七十六次：拱 是 方 的 */
    o: [[A(.4, 1.5, .4, .5, -90, -450)], [A(.4, 1.5, .4, .5, -90, 270)]],
    p: [[L(0, 1, 0, 3), A(.4, 1.5, .4, .5, 180, 540)], [S(L(0, 3, 0, 1.1), A(.4, 1.5, .4, .5, -130, 210))]],
    q: [[S(A(.4, 1.5, .4, .5, -15, -360), L(.8, 1.5, .8, 1), L(.8, 1, .8, 3))], [A(.4, 1.5, .4, .5, -15, -360), L(.8, 1, .8, 3)]],
    r: [[S(L(0, 1, 0, 2), L(0, 2, 0, 1.5), A(.4, 1.5, .4, .45, 180, 300))], [L(0, 1, 0, 2), A(.4, 1.5, .4, .45, 180, 300)]],
    s: [[S(A(.4, 1.25, .35, .25, -25, -270), A(.4, 1.75, .4, .25, -90, 155))]],
    t: [[L(.35, .3, .35, 2), L(0, 1, .75, 1)], [S(L(.35, .3, .35, 1.8), A(.6, 1.8, .25, .2, 180, 60)), L(0, 1, .75, 1)]],
    u: [[S(L(0, 1, 0, 1.6), A(.4, 1.6, .4, .4, 180, 0), L(.8, 1.6, .8, 1), L(.8, 1, .8, 2))], [S(L(0, 1, 0, 1.6), A(.4, 1.6, .4, .4, 180, 0), L(.8, 1.6, .8, 1)), L(.8, 1, .8, 2)]],
    v: [[S(L(0, 1, .4, 2), L(.4, 2, .8, 1))]],
    /* 第五十九次：小寫 w 也 照 課本 ＝ 4 筆、中間 的 尖 碰 到 中間 的 線 */
    w: [[L(0, 1, .3, 2), L(.3, 2, .6, 1), L(.6, 1, .9, 2), L(.9, 2, 1.2, 1)], [S(L(0, 1, .3, 2), L(.3, 2, .6, 1), L(.6, 1, .9, 2), L(.9, 2, 1.2, 1))]],
    x: [[L(0, 1, .8, 2), L(.8, 1, 0, 2)]],
    y: [[L(0, 1, .45, 2), L(.9, 1, .2, 3)], [S(L(0, 1, .45, 2)), L(.9, 1, .25, 3)], [S(L(0, 1, 0, 1.6), A(.4, 1.6, .4, .4, 180, 0)), S(L(.8, 1, .8, 2.6), A(.4, 2.6, .4, .4, 0, 165))]],
    z: [[S(L(0, 1, .8, 1), L(.8, 1, 0, 2), L(0, 2, .8, 2))]]
  };
  var N = 40;
  function len(p) { var d = 0; for (var i = 1; i < p.length; i++) if (p[i][2] === p[i - 1][2]) d += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return d; }
  function flat(strokes) { var r = []; strokes.forEach(function (s, k) { s.forEach(function (q) { r.push([q[0], q[1], k]); }); }); return r; }
  function resample(p) {
    var I = len(p) / (N - 1), D = 0, out = [p[0].slice()], q = p.slice();
    for (var i = 1; i < q.length; i++) {
      if (q[i][2] !== q[i - 1][2]) continue;
      var d = Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]);
      if (D + d >= I && d > 0) { var t = (I - D) / d, n = [q[i - 1][0] + t * (q[i][0] - q[i - 1][0]), q[i - 1][1] + t * (q[i][1] - q[i - 1][1]), q[i][2]]; out.push(n); q.splice(i, 0, n); D = 0; }
      else D += d;
    }
    while (out.length < N) out.push(q[q.length - 1].slice());
    return out.slice(0, N);
  }
  function norm(p) {
    var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, cx = 0, cy = 0;
    p.forEach(function (q) { x0 = Math.min(x0, q[0]); y0 = Math.min(y0, q[1]); x1 = Math.max(x1, q[0]); y1 = Math.max(y1, q[1]); });
    var s = Math.max(x1 - x0, y1 - y0) || 1;
    var r = p.map(function (q) { return [(q[0] - x0) / s, (q[1] - y0) / s]; });
    r.forEach(function (q) { cx += q[0]; cy += q[1]; }); cx /= r.length; cy /= r.length;
    return r.map(function (q) { return [q[0] - cx, q[1] - cy]; });
  }
  function cloud(a, b, st) {
    var n = a.length, m = [], sum = 0, i = st;
    for (var k = 0; k < n; k++) m.push(false);
    do {
      var md = 1e9, idx = -1;
      for (var j = 0; j < n; j++) if (!m[j]) { var d = Math.hypot(a[i][0] - b[j][0], a[i][1] - b[j][1]); if (d < md) { md = d; idx = j; } }
      m[idx] = true; sum += (1 - ((i - st + n) % n) / n) * md; i = (i + 1) % n;
    } while (i !== st);
    return sum;
  }
  function pdist(a, b) { var step = Math.floor(Math.pow(a.length, .5)), best = 1e9; for (var i = 0; i < a.length; i += step) best = Math.min(best, cloud(a, b, i), cloud(b, a, i)); return best; }
  function box(strokes) { var y0 = 1e9, y1 = -1e9, x0 = 1e9, x1 = -1e9; strokes.forEach(function (s) { s.forEach(function (q) { y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); }); }); return { t: y0, b: y1, w: x1 - x0, h: y1 - y0 }; }
  /* 大字的點（i、j 的點）不算進高度 */
  function body(strokes) { var b = box(strokes); return strokes.length > 1 ? box(strokes.filter(function (s) { var q = box([s]); return q.h + q.w > .25 * (b.h || 1); })) : b; }
  var TP = [];
  Object.keys(T).forEach(function (ch) { T[ch].forEach(function (st) { var bb = body(st); TP.push({ ch: ch, p: norm(resample(flat(st))), t: bb.t, b: bb.b }); }); });
  /* 2026-12-06 第七十六次 老師 5：老師 上傳 的 7 張 截圖（三年級 學生 真的 用 手指 寫 的 E e Q q W w N n G g E e H h，**沒有 姓名**）描 成 座標 ＝「真的 小朋友 寫法」。
     只 拿來 比 形狀（rank），**不 拿來 量 頂天立地**（lines 照舊 只 用 上面 的 標準 寫法），也 不 拿來 畫 正確 答案 */
  var K = {
    'E': [[[[.18,.00],[.14,.96],[.05,1.37],[.00,1.97]],[[.18,.03],[.93,.03],[1.00,-0.02]],[[.12,.99],[.54,.96],[.95,.96]],[[.00,1.94],[1.13,1.99]]], [[[.02,.01],[.74,-0.04]],[[.00,.01],[.09,.22],[.12,.68],[.12,1.30],[.05,1.35],[.05,2.04]],[[.07,1.01],[.77,.97]],[[.05,1.97],[.88,1.97]]]],
    'e': [[[[.02,1.37],[.48,1.37],[.69,1.19],[.64,1.06],[.02,1.11],[.00,1.53],[.12,1.84],[.33,1.97],[.95,1.94]]], [[[.02,1.40],[.59,1.38],[.62,1.14],[.48,1.01],[.18,1.01],[.02,1.28],[.00,1.66],[.18,1.95],[.33,2.05],[.48,1.97],[.59,1.81]]]],
    'Q': [[[[.21,.03],[.52,.08],[.78,.50],[.83,1.32],[.72,1.63],[.41,2.00],[.21,1.94],[.05,1.53],[.00,.70],[.16,.24],[.21,.03]],[[.60,1.63],[.72,1.89],[.88,2.00]]]],
    'q': [[[[.12,1.01],[.54,1.01],[.64,1.32],[.49,1.89],[.12,1.94],[.00,1.74],[.00,1.27],[.12,1.01]],[[.59,1.74],[.54,1.94],[.56,2.36],[.49,2.46],[.51,2.98]]]],
    'W': [[[[.00,.02],[.02,1.19],[.07,1.94],[.18,1.24],[.28,.77],[.43,.36],[.56,.02],[.69,.93],[.74,1.75],[.79,1.94],[.85,1.39],[.95,.57],[1.05,.31],[1.12,.05]]]],
    'w': [[[[.00,1.01],[.05,1.44],[.13,1.94],[.22,1.44],[.34,1.08],[.44,1.44],[.49,1.94],[.57,1.60],[.65,1.24],[.72,1.06]]]],
    'N': [[[[.00,1.93],[.08,1.82],[.08,1.62],[.12,.79],[.21,.38],[.26,.07],[.36,.07],[.52,.54],[.72,.95],[.93,1.46],[1.03,1.77],[1.11,1.93],[1.22,1.82],[1.26,1.57],[1.29,.90],[1.32,.33],[1.39,.18],[1.39,.02]]]],
    'n': [[[[.10,1.00],[.06,1.31],[.05,1.88],[.00,1.93]],[[.06,1.31],[.28,1.12],[.52,1.00],[.62,1.19],[.52,1.52],[.49,2.00]]]],
    'G': [[[[.98,.29],[.85,.13],[.59,.08],[.33,.13],[.18,.49],[.07,1.06],[.02,1.16],[.00,1.99],[.23,2.06],[.54,1.94],[.71,1.68],[.88,1.37],[.90,1.06]],[[.64,1.09],[.64,1.01],[1.08,1.01],[1.10,1.47]]]],
    'g': [[[[.07,1.06],[.40,1.01],[.48,1.37],[.59,1.47],[.59,1.84],[.43,1.97],[.23,1.94],[.07,1.73],[.00,1.37],[.07,1.06]],[[.67,1.89],[.66,2.30],[.69,2.61],[.62,2.92],[.28,2.94],[.20,2.73]]]],
    'H': [[[[.00,.03],[.00,.60],[.07,.75],[.04,1.94],[.12,1.94]],[[.95,.03],[.87,.34],[.95,.49],[.95,.86],[1.00,1.01],[1.00,2.01]],[[.07,1.01],[.18,.93],[.28,1.01],[.95,1.01]]]],
    'h': [[[[.00,-0.02],[.04,.19],[.07,1.22],[.05,1.53]],[[.12,2.01],[.12,1.32],[.25,1.09],[.35,.99],[.48,1.03],[.54,1.22],[.59,1.42],[.57,2.01]]]],
  };
  /* 只 在「要 寫 的 字」＝ 那 個 字母 時 才 拿來 比（要 寫 g 才 用 真的 小朋友 的 g）➜ 不會 把 別 的 字母 搶 走（量測：加 進 全部 比較 ＝ O 被 看成 G、o 被 看成 n）*/
  var KP = []; Object.keys(K).forEach(function (ch) { K[ch].forEach(function (st) { var bb = body(st); KP.push({ ch: ch, p: norm(resample(flat(st))), t: bb.t, b: bb.b }); }); });
  /* strokes：[[x,y],…] 的陣列（四線格單位）。回傳 [{ch, d}] 由像到不像 */
  function rank(strokes, noPos, want) {
    strokes = strokes.filter(function (s) { return s.length > 0; });
    if (!strokes.length) return [];
    var f = flat(strokes.map(function (s) { return s.length === 1 ? [s[0], [s[0][0], s[0][1] + .02]] : s; }));
    if (len(f) < .15) return [];
    var p = norm(resample(f)), bb = body(strokes), best = {};
    TP.concat(KP.filter(function (t) { return t.ch === want; })).forEach(function (t) {
      var pos = noPos ? 0 : Math.abs(bb.t - t.t) + Math.abs(bb.b - t.b);
      var d = pdist(p, t.p) + 1.2 * pos;
      if (!(t.ch in best) || d < best[t.ch]) best[t.ch] = d;
    });
    return Object.keys(best).map(function (k) { return { ch: k, d: best[k] }; }).sort(function (a, b) { return a.d - b.d; });
  }
  /* 對不對：第一名 ＝ 要寫的字 ➜ 對；寫成另一個大小寫（g 寫成 G）一定錯；
     第一名是別的字但「要寫的字」幾乎一樣像（差不到 12%）➜ 也算對（小朋友寫得歪一點，不冤枉） */
  /* noPos ＝ 只看 形狀、不看 寫在 哪一條 線（2026-10-25：形狀 對 但是 沒有 頂天立地 ➜ 告訴 學生 是 線 的 問題）*/
  /* 2026-11-16 第五十六次（老師 第五十五次 問題 3 選 乙）：大寫 J 上面 沒有 一橫 ＝ 算 錯。
     看 字母 最上面 兩成 的 筆畫：左右 寬度 ≧ 整個 字母 寬 的 四成 ＝ 有 一橫（只有 一條 直線 的 頭 ＝ 沒有）*/
  /* 2026-11-18 第六十次 老師 6：手掌／手指 不小心 碰到 的 小 點、小 線（很 短，而且 整個 在 四線格 外面）＝ 不是 字，判斷 以前 先 拿掉（i j 的 點 在 格子 裡面，不會 被 拿掉）*/
  function clean(strokes) { strokes = (strokes || []).filter(function (s) { return s && s.length > 0; }); if (strokes.length < 2) return strokes;
    var k = strokes.filter(function (s) { var L = 0, y0 = 1e9, y1 = -1e9; s.forEach(function (q, i) { if (i) L += Math.hypot(q[0] - s[i - 1][0], q[1] - s[i - 1][1]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); });
      return !(L < .3 && (y0 > 3.1 || y1 < -.1)); }   /* 第六十三次（手指 量測）：手掌 碰 到 最 下面 那 條 線 下面 一點點 也 拿掉（以前 要 超過 0.3 格）*/); return k.length ? k : strokes; }
  function jbar(strokes) { strokes = clean(strokes); var b = xbox(strokes), h = Math.max(.2, b.y1 - b.y0), w = Math.max(.4, b.x1 - b.x0), lo = 1e9, hi = -1e9;
    strokes.forEach(function (s) { s.forEach(function (q) { if (q[1] <= b.y0 + h * .2) { lo = Math.min(lo, q[0]); hi = Math.max(hi, q[0]); } }); });
    return hi - lo >= w * .4; }
  /* 2026-11-19 第六十四次 老師 3：小寫 i（j）忘了 寫 點 ＝ 錯（以前 標準 寫法 有「沒有 點」的 一種 ➜ 會 算 對）。
     找 最 高 的 那 一筆（直線）；點 ＝ 另外 一筆、不大（寬＋高 < 0.6 格）、整個 在 直線 頭 的 上面 */
  function sbox(s) { var y0 = 1e9, y1 = -1e9, x0 = 1e9, x1 = -1e9; s.forEach(function (q) { y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); }); return { y0: y0, y1: y1, x0: x0, x1: x1, h: y1 - y0, w: x1 - x0 }; }
  function idot(strokes) { strokes = clean(strokes); if (strokes.length < 2) return false; var bx = strokes.map(sbox), k = 0; bx.forEach(function (b, i) { if (b.h > bx[k].h) k = i; });
    return bx.some(function (b, i) { return i !== k && b.h + b.w < .6 && (b.y0 + b.y1) / 2 < bx[k].y0 - .02; }); }
  /* 沒有 點 的 字：補 一個 點 再 判 ➜ 補了 就 對 ＝「只是 忘了 寫 點」*/
  function addDot(strokes, want) { strokes = clean(strokes); var bx = strokes.map(sbox), k = 0; bx.forEach(function (b, i) { if (b.h > bx[k].h) k = i; }); var s = strokes[k], top = s.reduce(function (m, q) { return q[1] < m[1] ? q : m; }, s[0]);
    return strokes.concat([[[top[0], top[1] - .45], [top[0], top[1] - .44]]]); }
  var SIM = {}; ['MN', 'mn', 'EF', 'PR'].forEach(function (k) { (SIM[k[0]] = SIM[k[0]] || []).push(k[1]); (SIM[k[1]] = SIM[k[1]] || []).push(k[0]); });
  function judge(strokes, want, noPos) { strokes = clean(strokes);
    var r = rank(strokes, noPos, want); if (!r.length) return { ok: false, got: '', r: r };
    /* 第七十六次：真的 小朋友 的 樣本 不 可以 把「像 但 不同 的 字母」（寫 M 要 N）放 過 ➜ 只 用 標準 寫法 排 的 第一名 是 SIM 那 一個 ＝ 不 用 樣本 */
    if (KP.some(function (t) { return t.ch === want; })) { var r0 = rank(strokes, noPos); if (r0.length && SIM[want] && SIM[want].indexOf(r0[0].ch) >= 0) r = r0; }
    var top = r[0], mine = null;
    r.forEach(function (x) { if (x.ch === want) mine = x; });
    var partner = want === want.toUpperCase() ? want.toLowerCase() : want.toUpperCase();
    /* 2026-12-06 第七十四次 老師 7-(2)：8 號 要 寫 N 卻 寫 Mn，被 判 對（M 第一名、N 差 不到 12% ＝ 寬容 放過）➜
       「長得 像 但是 是 不同 字母」的 一對（M／N、m／n、E／F、P／R；第七十四次 量測：W／V、M／W、O／Q、b／d… 放 進去 會 冤枉 寫對 的 v、m，所以 不 放；寫對 的 判對 97.6% 跟 以前 一樣）第一名 是 另外 那 一個 ＝ 一定 錯，不 給 12% 寬容 */
    var near = SIM[want] && SIM[want].indexOf(top.ch) >= 0;
    var ok = top.ch === want || (mine && !near && (noPos || top.ch !== partner) && mine.d <= top.d * 1.12);
    return { ok: !!ok, got: ok ? want : top.ch, r: r.slice(0, 4) };
  }
  /* ══ 頂天立地、不超線（2026-10-25 第二十五次 老師第 4、5 點）══
     字母的最高點、最低點、中間的部分（g 的圓圈上下、b d p q 的圓圈、h n m r 的拱、k 的手、t f 的橫線…）都要碰到線，而且不可以超出線。
     做法：從標準寫法（T）自動找出「碰到線」的點（曲線碰到線的最高／最低點、筆畫的頭尾剛好在線上；直直穿過去的不算），
     學生的字左右照比例對齊（左右寬窄、寫在格子的哪裡都沒關係），上下不動（看真的寫在哪一條線）：每一個碰線點附近，學生的筆畫要碰到同一條線（差 TOL 以內）；
     最高點、最低點不可以超過標準寫法外面的那兩條線。 */
  /* 2026-10-26 第二十六次 第 1-4 點（老師選 A＋B）：手指 寫 會 不小心 超出 ➜ 超出 外面 的 線 0.25 格 以內 不算 錯（OVT）；碰線 的 規定 照舊（TOL）。超出 更多 ＝ 網頁 給 一次「再 寫 一次」 */
  /* 2026-10-31 第三十五次 第 4 點（老師：要求 嚴格 是 好事，但是 學生 怎麼 寫 都 錯 ➜ 挫折、抗議）：手指 在 平板 上 寫 本來 就 會 歪 ➜
     碰線 差 0.3 格 以內 ＝ 有 碰到（原本 0.13，大約 一個 小 指頭 的 寬度 都 不到）；超出 外面 的 線 0.45 格 以內 不算 錯（原本 0.25）。
     大小寫（c／C、p／P…）、寫成 別的 字母 照舊 一定 錯；整個 寫 在 錯 的 格子（浮起來／沉下去 0.6 格）照舊 錯 */
  /* 2026-10-31 第三十六次 第 6 點（老師：放寬 可以，但是 一定 要 頂天、立地、不超線；頭 和 腳 完全 沒 碰到 線、超過 線 太多 ＝ 還是 錯，而且 要 告訴 學生 錯 在 哪裡）：
     頭（字母 最高 的 那一條 線）、腳（最低 的 那一條 線）＝ 筆畫 中心 離 線 0.13 格 以內 才 算 碰到（筆 粗 0.09 格 ＝ 墨水 邊 只 差 0.08 格，看起來 就是 碰到；再 遠 ＝ 看得到 縫）；
     中間 的 碰線 點（b d p q 的 圓圈 碰 中間 的 線…）照舊 0.3 格；超出 外面 的 線 0.3 格 以上 ＝ 超出 太多（原本 0.45）。 */
  var OVT = .3, TOL = .3, THF = .13, LN = ['最上面的線', '中間的線', '紅線（底線）', '最下面的線'];
  function contacts(st) { var o = [];
    st.forEach(function (s) { for (var i = 0; i < s.length; i++) { var p = s[i], a = s[i - 1], b = s[i + 1];
      for (var L = 0; L < 4; L++) if (Math.abs(p[1] - L) <= .06) { var ext = !a || !b || (p[1] <= a[1] + 1e-9 && p[1] <= b[1] + 1e-9) || (p[1] >= a[1] - 1e-9 && p[1] >= b[1] - 1e-9);
        if (ext && !o.some(function (q) { return q[1] === L && Math.abs(q[0] - p[0]) < .25; })) o.push([p[0], L]); } } });
    return o; }
  function xbox(strokes) { var x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; strokes.forEach(function (s) { s.forEach(function (q) { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); }); }); return { x0: x0, x1: x1, y0: y0, y1: y1 }; }
  function lineOne(strokes, st) { var C = contacts(st), tb = xbox(st), sb = xbox(strokes), tw = Math.max(.05, tb.x1 - tb.x0), sw = sb.x1 - sb.x0, P = [], miss = [], over = [];
    strokes.forEach(function (s) { for (var i = 0; i < s.length; i++) { P.push(s[i]); var n = s[i + 1]; if (n) { var d = Math.hypot(n[0] - s[i][0], n[1] - s[i][1]), k = Math.ceil(d / .04); for (var j = 1; j < k; j++) P.push([s[i][0] + (n[0] - s[i][0]) * j / k, s[i][1] + (n[1] - s[i][1]) * j / k]); } } });
    var mx = function (x) { return sw < .05 ? (tb.x0 + tb.x1) / 2 : tb.x0 + (x - sb.x0) / sw * tw; }, wx = Math.max(.18, tw * .2), wxh = Math.max(.3, tw * .3);   /* 第七十六次：頭／腳 的 左右 範圍 放大（q 的 圓圈 比 直線 更 右邊 ➜ 直線 腳 被 找 不到 ＝「差 很多」冤枉）*/
    var top = Math.floor(tb.y0 + .06), bot = Math.ceil(tb.y1 - .06), dmx = 0;   /* 2026-11-04 第四十四次 第 6-(3) 點：dmx ＝ 離 線 最 遠 的 那一個 碰線 點（愈 小 ＝ 愈 整齊；魔法 獎勵 用）*/
    C.forEach(function (c) { var hf = c[1] === top ? 'h' : c[1] === bot ? 'f' : 'm', best = 9; var ww = hf === 'm' ? wx : wxh; P.forEach(function (q) { if (Math.abs(mx(q[0]) - c[0]) <= ww && Math.abs(q[1] - c[1]) <= .55) best = Math.min(best, Math.abs(q[1] - c[1])); });
      c.best = best; c.hf = hf; });
    /* 2026-12-06 第七十六次 老師 5（g 的 截圖：圓圈 頂 已經 碰到 中間 的 線，只是 右邊 的 直線 頭 沒有 拉 上去 ＝ 被 判「頭 沒有 碰到」）：
       頭／腳 那 一條 線 上、左右 0.45 格 以內 的 碰線 點 ＝ 同 一個「頭」（g q 的 圓圈 頂＋直線 頭），其中 一個 碰到 就 算 碰到；
       離 很 遠 的（H 的 兩隻 腳、M 的 兩個 頭）照舊 每 一個 都 要 碰到 */
    C.forEach(function (c) { var lim = c.hf === 'm' ? TOL : THF, b = c.best;
      if (c.hf !== 'm') C.forEach(function (o) { if (o !== c && o[1] === c[1] && Math.abs(o[0] - c[0]) <= .45) b = Math.min(b, o.best); });
      if (b > lim) miss.push({ x: c[0], L: c[1], d: b, hf: c.hf }); dmx = Math.max(dmx, b); });
    if (sb.y0 < top - OVT) over.push({ L: top, d: top - sb.y0, hf: 'h' }); if (sb.y1 > bot + OVT) over.push({ L: bot, d: sb.y1 - bot, hf: 'f' });
    return { ok: !miss.length && !over.length, miss: miss, over: over, C: C, dmx: dmx, map: { tx0: tb.x0, tw: tw, sx0: sb.x0, sw: sw } }; }
  /* 要寫 want：每一種標準寫法都試，挑問題最少的那一種。words ＝ 給小朋友看的一句話 */
  function lines(strokes, want) { strokes = clean(strokes); if (!strokes.length || !T[want]) return { ok: false, miss: [], over: [], words: '' };
    var best = null; T[want].forEach(function (st) { var r = lineOne(strokes, st), k = r.miss.length + r.over.length; if (!best || k < best.k) { best = r; best.k = k; } });
    /* 一句 話 說 清楚 哪裡 錯：👆 頭（頂天）、👇 腳（立地）、中間、超出 */
    var W = { h: '頭', f: '腳', m: '中間' }, ws = [], seen = {};
    best.miss.forEach(function (m) { var k = 'm' + m.hf + m.L; if (seen[k]) return; seen[k] = 1; ws.push((m.hf === 'h' ? '⬆️ 頭 沒有 碰到 ' : m.hf === 'f' ? '⬇️ 腳 沒有 碰到 ' : '↔️ 中間 沒有 碰到 ') + LN[m.L] + (m.d > .45 ? '（差 很多）' : '（還 差 一點）')); });
    best.over.forEach(function (m) { ws.push((m.hf === 'h' ? '⬆️ 頭 超出 ' : '⬇️ 腳 超出 ') + LN[m.L] + ' 太多'); });
    best.words = ws.slice(0, 2).join('；');   /* 最多 說 2 件（字 太多 學生 看 不完、畫面 放不下）*/ best.rule = (best.miss.some(function (m) { return m.hf === 'h'; }) || best.over.some(function (m) { return m.hf === 'h'; }) ? '頂天' : '') + (best.miss.some(function (m) { return m.hf === 'f'; }) || best.over.some(function (m) { return m.hf === 'f'; }) ? '立地' : ''); return best; }
  return { T: T, K: K, clean: clean, rank: rank, judge: judge, jbar: jbar, idot: idot, addDot: addDot, body: body, lines: lines, contacts: contacts, TOL: TOL, THF: THF, OVT: OVT, LN: LN };
})();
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
VST({"k":"hwa","g":4,"nm":"✍️ 聽 字母 ➜ 寫 大寫／小寫","sec":"✍️ 字母 書寫（聽 ➜ 寫，比 誰 寫對＋快）","css":".vhw{display:flex;flex-direction:column;align-items:center;gap:8px;flex:1;min-height:0}.vhwq{font-size:clamp(22px,3.2vh,34px);font-weight:900;color:#FFE27A;text-align:center}.vhwq b{color:#fff;background:#B5442B;border-radius:12px;padding:0 .3em}.vpad{position:relative;background:#FFFDF6;border-radius:18px;box-shadow:0 0 0 5px #5FAE3B;touch-action:none}.vpad canvas{display:block;border-radius:18px;touch-action:none}.vpad.lk{opacity:.4}.vhwb{display:flex;gap:12px}.vhwb button{min-height:64px;min-width:130px;font-size:clamp(22px,3vh,30px);font-weight:900;border-radius:16px;border:0;color:#fff;cursor:pointer}.vhwb .er{background:#5A6B8C}.vhwb .go{background:#1E9E5A}.vhwb button:disabled{opacity:.4}.vhwk{color:#fff;background:#B5442B;border-radius:10px;padding:0 .25em}.vhwme{display:block;font-size:clamp(20px,2.8vh,30px);color:#FFE27A;font-weight:900}.vh.hwq .vq{font-size:clamp(22px,3.4vh,36px)}.vh.hwq .vword{font-size:clamp(30px,5vh,52px)}.vh.hwq .vlsn{font-size:clamp(24px,3.6vh,40px)}.vhwt{font-size:clamp(20px,2.6vh,28px);color:#FFD7A8;font-weight:800;text-align:center}.vhwok{display:flex;justify-content:center;margin:6px 0}.vhwl{border-radius:10px}","qs":[{"hw":"A","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">大寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/ed86c3845432.mp3",0.613],"t":[["A","大寫 A"]]}],"az":"字母 A 的 大寫 ＝ A","ae":"A","i":0,"o":["A","（答錯）"],"ot":["A","（答錯）"],"ls":1,"f":"w","ag":[["A","大寫 A"]],"au":"../g3mid/audio/ed86c3845432.mp3","h":["",""]},{"hw":"a","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">小寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/ed86c3845432.mp3",0.613],"t":[["a","小寫 a"]]}],"az":"字母 A 的 小寫 ＝ a","ae":"A","i":1,"o":["a","（答錯）"],"ot":["a","（答錯）"],"ls":1,"f":"w","ag":[["a","小寫 a"]],"au":"../g3mid/audio/ed86c3845432.mp3","h":["",""]},{"hw":"B","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">大寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/5d97ba7f7ab3.mp3",0.527],"t":[["B","大寫 B"]]}],"az":"字母 B 的 大寫 ＝ B","ae":"B","i":2,"o":["B","（答錯）"],"ot":["B","（答錯）"],"ls":1,"f":"w","ag":[["B","大寫 B"]],"au":"../g3mid/audio/5d97ba7f7ab3.mp3","h":["",""]},{"hw":"b","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">小寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/5d97ba7f7ab3.mp3",0.527],"t":[["b","小寫 b"]]}],"az":"字母 B 的 小寫 ＝ b","ae":"B","i":3,"o":["b","（答錯）"],"ot":["b","（答錯）"],"ls":1,"f":"w","ag":[["b","小寫 b"]],"au":"../g3mid/audio/5d97ba7f7ab3.mp3","h":["",""]},{"hw":"C","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">大寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/ba257718e474.mp3",0.635],"t":[["C","大寫 C"]]}],"az":"字母 C 的 大寫 ＝ C","ae":"C","i":4,"o":["C","（答錯）"],"ot":["C","（答錯）"],"ls":1,"f":"w","ag":[["C","大寫 C"]],"au":"../g3mid/audio/ba257718e474.mp3","h":["",""]},{"hw":"c","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">小寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/ba257718e474.mp3",0.635],"t":[["c","小寫 c"]]}],"az":"字母 C 的 小寫 ＝ c","ae":"C","i":5,"o":["c","（答錯）"],"ot":["c","（答錯）"],"ls":1,"f":"w","ag":[["c","小寫 c"]],"au":"../g3mid/audio/ba257718e474.mp3","h":["",""]},{"hw":"D","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">大寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/b495cd74d312.mp3",0.673],"t":[["D","大寫 D"]]}],"az":"字母 D 的 大寫 ＝ D","ae":"D","i":6,"o":["D","（答錯）"],"ot":["D","（答錯）"],"ls":1,"f":"w","ag":[["D","大寫 D"]],"au":"../g3mid/audio/b495cd74d312.mp3","h":["",""]},{"hw":"d","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">小寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/b495cd74d312.mp3",0.673],"t":[["d","小寫 d"]]}],"az":"字母 D 的 小寫 ＝ d","ae":"D","i":7,"o":["d","（答錯）"],"ot":["d","（答錯）"],"ls":1,"f":"w","ag":[["d","小寫 d"]],"au":"../g3mid/audio/b495cd74d312.mp3","h":["",""]},{"hw":"E","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">大寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/7257e79fef87.mp3",0.569],"t":[["E","大寫 E"]]}],"az":"字母 E 的 大寫 ＝ E","ae":"E","i":8,"o":["E","（答錯）"],"ot":["E","（答錯）"],"ls":1,"f":"w","ag":[["E","大寫 E"]],"au":"../g3mid/audio/7257e79fef87.mp3","h":["",""]},{"hw":"e","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">小寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/7257e79fef87.mp3",0.569],"t":[["e","小寫 e"]]}],"az":"字母 E 的 小寫 ＝ e","ae":"E","i":9,"o":["e","（答錯）"],"ot":["e","（答錯）"],"ls":1,"f":"w","ag":[["e","小寫 e"]],"au":"../g3mid/audio/7257e79fef87.mp3","h":["",""]},{"hw":"F","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">大寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/39334dce8065.mp3",0.604],"t":[["F","大寫 F"]]}],"az":"字母 F 的 大寫 ＝ F","ae":"F","i":10,"o":["F","（答錯）"],"ot":["F","（答錯）"],"ls":1,"f":"w","ag":[["F","大寫 F"]],"au":"../g3mid/audio/39334dce8065.mp3","h":["",""]},{"hw":"f","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">小寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/39334dce8065.mp3",0.604],"t":[["f","小寫 f"]]}],"az":"字母 F 的 小寫 ＝ f","ae":"F","i":11,"o":["f","（答錯）"],"ot":["f","（答錯）"],"ls":1,"f":"w","ag":[["f","小寫 f"]],"au":"../g3mid/audio/39334dce8065.mp3","h":["",""]},{"hw":"G","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">大寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/7babe997583c.mp3",0.688],"t":[["G","大寫 G"]]}],"az":"字母 G 的 大寫 ＝ G","ae":"G","i":12,"o":["G","（答錯）"],"ot":["G","（答錯）"],"ls":1,"f":"w","ag":[["G","大寫 G"]],"au":"../g3mid/audio/7babe997583c.mp3","h":["",""]},{"hw":"g","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">小寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/7babe997583c.mp3",0.688],"t":[["g","小寫 g"]]}],"az":"字母 G 的 小寫 ＝ g","ae":"G","i":13,"o":["g","（答錯）"],"ot":["g","（答錯）"],"ls":1,"f":"w","ag":[["g","小寫 g"]],"au":"../g3mid/audio/7babe997583c.mp3","h":["",""]},{"hw":"H","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">大寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/06bec7f8cd2c.mp3",0.756],"t":[["H","大寫 H"]]}],"az":"字母 H 的 大寫 ＝ H","ae":"H","i":14,"o":["H","（答錯）"],"ot":["H","（答錯）"],"ls":1,"f":"w","ag":[["H","大寫 H"]],"au":"../g3mid/audio/06bec7f8cd2c.mp3","h":["",""]},{"hw":"h","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">小寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/06bec7f8cd2c.mp3",0.756],"t":[["h","小寫 h"]]}],"az":"字母 H 的 小寫 ＝ h","ae":"H","i":15,"o":["h","（答錯）"],"ot":["h","（答錯）"],"ls":1,"f":"w","ag":[["h","小寫 h"]],"au":"../g3mid/audio/06bec7f8cd2c.mp3","h":["",""]},{"hw":"I","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">大寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/0dbadc078f53.mp3",0.656],"t":[["I","大寫 I"]]}],"az":"字母 I 的 大寫 ＝ I","ae":"I","i":16,"o":["I","（答錯）"],"ot":["I","（答錯）"],"ls":1,"f":"w","ag":[["I","大寫 I"]],"au":"../g3mid/audio/0dbadc078f53.mp3","h":["",""]},{"hw":"i","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">小寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/0dbadc078f53.mp3",0.656],"t":[["i","小寫 i"]]}],"az":"字母 I 的 小寫 ＝ i","ae":"I","i":17,"o":["i","（答錯）"],"ot":["i","（答錯）"],"ls":1,"f":"w","ag":[["i","小寫 i"]],"au":"../g3mid/audio/0dbadc078f53.mp3","h":["",""]},{"hw":"J","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">大寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/cee928481aa5.mp3",0.767],"t":[["J","大寫 J"]]}],"az":"字母 J 的 大寫 ＝ J","ae":"J","i":18,"o":["J","（答錯）"],"ot":["J","（答錯）"],"ls":1,"f":"w","ag":[["J","大寫 J"]],"au":"../g3mid/audio/cee928481aa5.mp3","h":["",""]},{"hw":"j","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">小寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/cee928481aa5.mp3",0.767],"t":[["j","小寫 j"]]}],"az":"字母 J 的 小寫 ＝ j","ae":"J","i":19,"o":["j","（答錯）"],"ot":["j","（答錯）"],"ls":1,"f":"w","ag":[["j","小寫 j"]],"au":"../g3mid/audio/cee928481aa5.mp3","h":["",""]},{"hw":"K","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">大寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/7f425ec448c0.mp3",0.645],"t":[["K","大寫 K"]]}],"az":"字母 K 的 大寫 ＝ K","ae":"K","i":20,"o":["K","（答錯）"],"ot":["K","（答錯）"],"ls":1,"f":"w","ag":[["K","大寫 K"]],"au":"../g3mid/audio/7f425ec448c0.mp3","h":["",""]},{"hw":"k","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">小寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/7f425ec448c0.mp3",0.645],"t":[["k","小寫 k"]]}],"az":"字母 K 的 小寫 ＝ k","ae":"K","i":21,"o":["k","（答錯）"],"ot":["k","（答錯）"],"ls":1,"f":"w","ag":[["k","小寫 k"]],"au":"../g3mid/audio/7f425ec448c0.mp3","h":["",""]},{"hw":"L","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">大寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/75839312fa51.mp3",0.622],"t":[["L","大寫 L"]]}],"az":"字母 L 的 大寫 ＝ L","ae":"L","i":22,"o":["L","（答錯）"],"ot":["L","（答錯）"],"ls":1,"f":"w","ag":[["L","大寫 L"]],"au":"../g3mid/audio/75839312fa51.mp3","h":["",""]},{"hw":"l","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">小寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/75839312fa51.mp3",0.622],"t":[["l","小寫 l"]]}],"az":"字母 L 的 小寫 ＝ l","ae":"L","i":23,"o":["l","（答錯）"],"ot":["l","（答錯）"],"ls":1,"f":"w","ag":[["l","小寫 l"]],"au":"../g3mid/audio/75839312fa51.mp3","h":["",""]},{"hw":"M","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">大寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/91cc83358be2.mp3",0.673],"t":[["M","大寫 M"]]}],"az":"字母 M 的 大寫 ＝ M","ae":"M","i":24,"o":["M","（答錯）"],"ot":["M","（答錯）"],"ls":1,"f":"w","ag":[["M","大寫 M"]],"au":"../g3mid/audio/91cc83358be2.mp3","h":["",""]},{"hw":"m","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">小寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/91cc83358be2.mp3",0.673],"t":[["m","小寫 m"]]}],"az":"字母 M 的 小寫 ＝ m","ae":"M","i":25,"o":["m","（答錯）"],"ot":["m","（答錯）"],"ls":1,"f":"w","ag":[["m","小寫 m"]],"au":"../g3mid/audio/91cc83358be2.mp3","h":["",""]},{"hw":"N","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">大寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/6daaf948ec0c.mp3",0.569],"t":[["N","大寫 N"]]}],"az":"字母 N 的 大寫 ＝ N","ae":"N","i":26,"o":["N","（答錯）"],"ot":["N","（答錯）"],"ls":1,"f":"w","ag":[["N","大寫 N"]],"au":"../g3mid/audio/6daaf948ec0c.mp3","h":["",""]},{"hw":"n","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">小寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/6daaf948ec0c.mp3",0.569],"t":[["n","小寫 n"]]}],"az":"字母 N 的 小寫 ＝ n","ae":"N","i":27,"o":["n","（答錯）"],"ot":["n","（答錯）"],"ls":1,"f":"w","ag":[["n","小寫 n"]],"au":"../g3mid/audio/6daaf948ec0c.mp3","h":["",""]},{"hw":"O","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">大寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/10b5c2c4bc29.mp3",0.64],"t":[["O","大寫 O"]]}],"az":"字母 O 的 大寫 ＝ O","ae":"O","i":28,"o":["O","（答錯）"],"ot":["O","（答錯）"],"ls":1,"f":"w","ag":[["O","大寫 O"]],"au":"../g3mid/audio/10b5c2c4bc29.mp3","h":["",""]},{"hw":"o","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">小寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/10b5c2c4bc29.mp3",0.64],"t":[["o","小寫 o"]]}],"az":"字母 O 的 小寫 ＝ o","ae":"O","i":29,"o":["o","（答錯）"],"ot":["o","（答錯）"],"ls":1,"f":"w","ag":[["o","小寫 o"]],"au":"../g3mid/audio/10b5c2c4bc29.mp3","h":["",""]},{"hw":"P","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">大寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/93b0a9a73bcf.mp3",0.61],"t":[["P","大寫 P"]]}],"az":"字母 P 的 大寫 ＝ P","ae":"P","i":30,"o":["P","（答錯）"],"ot":["P","（答錯）"],"ls":1,"f":"w","ag":[["P","大寫 P"]],"au":"../g3mid/audio/93b0a9a73bcf.mp3","h":["",""]},{"hw":"p","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">小寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/93b0a9a73bcf.mp3",0.61],"t":[["p","小寫 p"]]}],"az":"字母 P 的 小寫 ＝ p","ae":"P","i":31,"o":["p","（答錯）"],"ot":["p","（答錯）"],"ls":1,"f":"w","ag":[["p","小寫 p"]],"au":"../g3mid/audio/93b0a9a73bcf.mp3","h":["",""]},{"hw":"Q","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">大寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/2db394f8d72d.mp3",0.579],"t":[["Q","大寫 Q"]]}],"az":"字母 Q 的 大寫 ＝ Q","ae":"Q","i":32,"o":["Q","（答錯）"],"ot":["Q","（答錯）"],"ls":1,"f":"w","ag":[["Q","大寫 Q"]],"au":"../g3mid/audio/2db394f8d72d.mp3","h":["",""]},{"hw":"q","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">小寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/2db394f8d72d.mp3",0.579],"t":[["q","小寫 q"]]}],"az":"字母 Q 的 小寫 ＝ q","ae":"Q","i":33,"o":["q","（答錯）"],"ot":["q","（答錯）"],"ls":1,"f":"w","ag":[["q","小寫 q"]],"au":"../g3mid/audio/2db394f8d72d.mp3","h":["",""]},{"hw":"R","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">大寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/bf5ee5a818c8.mp3",0.743],"t":[["R","大寫 R"]]}],"az":"字母 R 的 大寫 ＝ R","ae":"R","i":34,"o":["R","（答錯）"],"ot":["R","（答錯）"],"ls":1,"f":"w","ag":[["R","大寫 R"]],"au":"../g3mid/audio/bf5ee5a818c8.mp3","h":["",""]},{"hw":"r","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">小寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/bf5ee5a818c8.mp3",0.743],"t":[["r","小寫 r"]]}],"az":"字母 R 的 小寫 ＝ r","ae":"R","i":35,"o":["r","（答錯）"],"ot":["r","（答錯）"],"ls":1,"f":"w","ag":[["r","小寫 r"]],"au":"../g3mid/audio/bf5ee5a818c8.mp3","h":["",""]},{"hw":"S","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">大寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/a9d798270dac.mp3",0.711],"t":[["S","大寫 S"]]}],"az":"字母 S 的 大寫 ＝ S","ae":"S","i":36,"o":["S","（答錯）"],"ot":["S","（答錯）"],"ls":1,"f":"w","ag":[["S","大寫 S"]],"au":"../g3mid/audio/a9d798270dac.mp3","h":["",""]},{"hw":"s","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">小寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/a9d798270dac.mp3",0.711],"t":[["s","小寫 s"]]}],"az":"字母 S 的 小寫 ＝ s","ae":"S","i":37,"o":["s","（答錯）"],"ot":["s","（答錯）"],"ls":1,"f":"w","ag":[["s","小寫 s"]],"au":"../g3mid/audio/a9d798270dac.mp3","h":["",""]},{"hw":"T","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">大寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/0b30d232f3f0.mp3",0.566],"t":[["T","大寫 T"]]}],"az":"字母 T 的 大寫 ＝ T","ae":"T","i":38,"o":["T","（答錯）"],"ot":["T","（答錯）"],"ls":1,"f":"w","ag":[["T","大寫 T"]],"au":"../g3mid/audio/0b30d232f3f0.mp3","h":["",""]},{"hw":"t","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">小寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/0b30d232f3f0.mp3",0.566],"t":[["t","小寫 t"]]}],"az":"字母 T 的 小寫 ＝ t","ae":"T","i":39,"o":["t","（答錯）"],"ot":["t","（答錯）"],"ls":1,"f":"w","ag":[["t","小寫 t"]],"au":"../g3mid/audio/0b30d232f3f0.mp3","h":["",""]},{"hw":"U","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">大寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/23d04cc6b7ee.mp3",0.657],"t":[["U","大寫 U"]]}],"az":"字母 U 的 大寫 ＝ U","ae":"U","i":40,"o":["U","（答錯）"],"ot":["U","（答錯）"],"ls":1,"f":"w","ag":[["U","大寫 U"]],"au":"../g3mid/audio/23d04cc6b7ee.mp3","h":["",""]},{"hw":"u","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">小寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/23d04cc6b7ee.mp3",0.657],"t":[["u","小寫 u"]]}],"az":"字母 U 的 小寫 ＝ u","ae":"U","i":41,"o":["u","（答錯）"],"ot":["u","（答錯）"],"ls":1,"f":"w","ag":[["u","小寫 u"]],"au":"../g3mid/audio/23d04cc6b7ee.mp3","h":["",""]},{"hw":"V","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">大寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/b2ca5cbb6554.mp3",0.639],"t":[["V","大寫 V"]]}],"az":"字母 V 的 大寫 ＝ V","ae":"V","i":42,"o":["V","（答錯）"],"ot":["V","（答錯）"],"ls":1,"f":"w","ag":[["V","大寫 V"]],"au":"../g3mid/audio/b2ca5cbb6554.mp3","h":["",""]},{"hw":"v","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">小寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/b2ca5cbb6554.mp3",0.639],"t":[["v","小寫 v"]]}],"az":"字母 V 的 小寫 ＝ v","ae":"V","i":43,"o":["v","（答錯）"],"ot":["v","（答錯）"],"ls":1,"f":"w","ag":[["v","小寫 v"]],"au":"../g3mid/audio/b2ca5cbb6554.mp3","h":["",""]},{"hw":"W","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">大寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/aa1ae9a92541.mp3",0.981],"t":[["W","大寫 W"]]}],"az":"字母 W 的 大寫 ＝ W","ae":"W","i":44,"o":["W","（答錯）"],"ot":["W","（答錯）"],"ls":1,"f":"w","ag":[["W","大寫 W"]],"au":"../g3mid/audio/aa1ae9a92541.mp3","h":["",""]},{"hw":"w","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">小寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/aa1ae9a92541.mp3",0.981],"t":[["w","小寫 w"]]}],"az":"字母 W 的 小寫 ＝ w","ae":"W","i":45,"o":["w","（答錯）"],"ot":["w","（答錯）"],"ls":1,"f":"w","ag":[["w","小寫 w"]],"au":"../g3mid/audio/aa1ae9a92541.mp3","h":["",""]},{"hw":"X","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">大寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/f67f52a72a2e.mp3",0.637],"t":[["X","大寫 X"]]}],"az":"字母 X 的 大寫 ＝ X","ae":"X","i":46,"o":["X","（答錯）"],"ot":["X","（答錯）"],"ls":1,"f":"w","ag":[["X","大寫 X"]],"au":"../g3mid/audio/f67f52a72a2e.mp3","h":["",""]},{"hw":"x","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">小寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/f67f52a72a2e.mp3",0.637],"t":[["x","小寫 x"]]}],"az":"字母 X 的 小寫 ＝ x","ae":"X","i":47,"o":["x","（答錯）"],"ot":["x","（答錯）"],"ls":1,"f":"w","ag":[["x","小寫 x"]],"au":"../g3mid/audio/f67f52a72a2e.mp3","h":["",""]},{"hw":"Y","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">大寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/d96eebed6d25.mp3",0.741],"t":[["Y","大寫 Y"]]}],"az":"字母 Y 的 大寫 ＝ Y","ae":"Y","i":48,"o":["Y","（答錯）"],"ot":["Y","（答錯）"],"ls":1,"f":"w","ag":[["Y","大寫 Y"]],"au":"../g3mid/audio/d96eebed6d25.mp3","h":["",""]},{"hw":"y","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">小寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/d96eebed6d25.mp3",0.741],"t":[["y","小寫 y"]]}],"az":"字母 Y 的 小寫 ＝ y","ae":"Y","i":49,"o":["y","（答錯）"],"ot":["y","（答錯）"],"ls":1,"f":"w","ag":[["y","小寫 y"]],"au":"../g3mid/audio/d96eebed6d25.mp3","h":["",""]},{"hw":"Z","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">大寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/51724cf145da.mp3",0.7],"t":[["Z","大寫 Z"]]}],"az":"字母 Z 的 大寫 ＝ Z","ae":"Z","i":50,"o":["Z","（答錯）"],"ot":["Z","（答錯）"],"ls":1,"f":"w","ag":[["Z","大寫 Z"]],"au":"../g3mid/audio/51724cf145da.mp3","h":["",""]},{"hw":"z","t":"\u003cdiv class=\"vask\">🎧 聽 字母 ➜ 寫 \u003cb class=\"vhwk\">小寫\u003c/b>\u003c/div>\u003cdiv class=\"vlsn\">🔊 🔊\u003c/div>","gl":[{"au":["../g3mid/audio/51724cf145da.mp3",0.7],"t":[["z","小寫 z"]]}],"az":"字母 Z 的 小寫 ＝ z","ae":"Z","i":51,"o":["z","（答錯）"],"ot":["z","（答錯）"],"ls":1,"f":"w","ag":[["z","小寫 z"]],"au":"../g3mid/audio/51724cf145da.mp3","h":["",""]}],"ls":1,"max":10,"tmin":20,"seq":0});