/* review2/plandata.js — 🎯 數位學習計畫單的題目、選項、算法（老師 2026-12-28 訊息 128）。
 * 學生頁 plan.html、老師頁 plansee.html、量測 _verify_plan.js 共用。只寫 ES5。內容 ＝ 紙本 A4「我訂目標，我練到會」（定標、擇策、監評、調節）改成數位；
 * 「為什麼想進步」「什麼時候練」「覺得自己學會了嗎」是 AI 加的 3 題（各點一下），其他題目跟紙本一樣。選項裡的 | ＝ 換行。
 * 存：Firebase rooms/9班/r2pl/號碼 ＝ { a:{定標、擇策（前測以後）}, b:{監評、調節（第一次後測以後）}, c:{第二次後測以後} }；只有號碼，沒有姓名。 */
window.PLAN = (function () {
  /* 四項：代號、圖示、名字（每項 25 分）*/
  var S = [['A', '🎧', '聽'], ['B', '📖', '讀'], ['C', '⌨️', '打字'], ['D', '🎤', '說']];
  /* 為什麼想進步 */
  var W = [['low', '📈', '想把分數補起來'], ['talk', '💬', '想用英文跟別人說話'], ['pet', '🐾', '想把寵物介紹得更好'], ['like', '❤️', '我喜歡練這個'], ['top', '🏆', '想拿更高的分數'], ['try', '🔥', '想挑戰自己']];
  /* 六個方法（跟紙本一樣）：代號、圖示、名字、適合練哪一項、短的名字（圖表用）*/
  var M = [['m1', '🎧', '先聽 2 次，|再跟著唸', 'AD', '先聽再跟唸'], ['m2', '🔁', '錄完看分析，|不清楚的字再錄一次', 'D', '看分析再錄一次'], ['m3', '🙈', '遮住短文，|背給同學聽', 'BCD', '遮住短文背出來'], ['m4', '🔍', '打完先檢查：|大寫、空格、句點', 'C', '打完先檢查'], ['m5', '👥', '和同學互相聽：|2 個優點、1 個建議', 'AD', '和同學互相聽'], ['m6', '🌐', '到 Cool English|學更多寵物的英文', 'AB', '用 Cool English']];
  /* 什麼時候練 */
  var H = [['cls', '🏫', '上課的時候'], ['brk', '🔔', '下課時間'], ['home', '🏠', '放學回到家'], ['hw', '📝', '寫完功課以後'], ['bed', '🌙', '睡覺以前'], ['wk', '🌤️', '週末']];
  /* 覺得自己學會了嗎（1～4）*/
  var F = [['🌱', '還不太會'], ['🤔', '還要再練'], ['🙂', '會了'], ['😄', '很會了']];
  /* 最有用的方法：為什麼 */
  var R = [['hear', '👂', '聽得更清楚'], ['mem', '🧠', '記得更久'], ['fix', '🔍', '知道哪裡要改'], ['mate', '🤝', '同學會幫我'], ['fun', '😊', '很有趣，想一直練'], ['up', '📈', '分數真的變高']];
  function find(L, k) { for (var i = 0; i < L.length; i++) if (L[i][0] === k) return L[i]; return null; }
  function nm(L, k) { var a = find(L, k); return a ? a[2].replace('|', '') : ''; }
  /* 目標的選項：四面旗子，愈高愈難，最高 100 分 */
  function goals(t) { var r = 100 - Math.round(t), L; if (r <= 0) return [0]; L = r >= 20 ? [5, 10, 15, 20] : r >= 12 ? [3, 6, 9, 12] : r >= 8 ? [2, 4, 6, r] : r >= 4 ? [1, 2, 3, r] : []; if (!L.length) for (var i = 1; i <= r; i++) L.push(i); return L; }
  /* 前測（聽、讀重做過 ＝ 用重做的；跟 _test.js reTot 一樣）➜ {A,B,C,D,tot} */
  function base(p, r) { if (!p && !r) return null; p = p || {}; var o = { A: r && r.A != null ? r.A : p.A, B: r && r.B != null ? r.B : p.B, C: p.C, D: p.D, tot: r && r.m != null ? r.m : p.tot }; ['A', 'B', 'C', 'D'].forEach(function (k) { if (o[k] == null) o[k] = null; }); return o.tot == null || o.A == null ? null : o; }
  function pick(q) { return q && q.tot != null ? { A: q.A == null ? null : q.A, B: q.B == null ? null : q.B, C: q.C == null ? null : q.C, D: q.D == null ? null : q.D, tot: q.tot } : null; }
  function low(b) { var m = null; S.forEach(function (s) { if (b && b[s[0]] != null && (m === null || b[s[0]] < b[m])) m = s[0]; }); return m; }
  return { S: S, W: W, M: M, H: H, F: F, R: R, find: find, nm: nm, goals: goals, base: base, pick: pick, low: low };
})();
if (typeof module !== 'undefined') module.exports = window.PLAN;
