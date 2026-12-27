/* world1/raidcore.js — 全班一起打怪獸的規則（老師 2026-12-26 訊息 55、56、58）。只有算的，沒有畫面 ➜ 大螢幕、平板、檢查程式都用這一份
   一個地方：每個人 1 隻自己的怪獸 ➜ 再跟電腦安排的同伴一起打 1 隻大怪獸（每到一個新地方就換人）➜ 打完的人自動去幫還沒打完的同學
   第 5 個地方 ＝ 魔王：全班一起打。每排好一句英文 ＝ 出招一次（c.hit(座號, 能量)）
   分數（⚡ 能量也加在裡面）：自己打倒 1 隻 ＋100；兩個人一起打倒大怪獸，兩個人都 ＋150；幫同學打倒他的怪獸 ＋150；打魔王一次 ＋100
   🔒 老師 2026-12-27 訊息 94、101：兩種合作都 ＋150；「被幫的同學也要排好自己的句子，才 ＋150，不然會有人等別人幫」➜ 被幫的人先記著（owe），他自己排好一句的時候才拿到（一句拿一次）*/
(function (R) {
  'use strict';
  var PT = { solo: 100, pair: 150, help: 150, boss: 100 }, LAST = 5;
  function Core(seats, o) { var c = this; o = o || {}; c.o = o; c.seats = seats.slice(); c.S = {}; c.last = o.last || LAST; c.seats.forEach(function (s, i) { c.S[s] = { s: s, n: 0, pt: 0, e: 0, solo: 0, pair: 0, help: 0, got: 0, w: {}, on: 1, i: i }; }); c.place = 0; c.M = []; c.done = 0; c.t = 0; c.end = 0; c.late = []; c.id = 0; c.killed = 0; }
  var P = Core.prototype; Core.PT = PT; Core.LAST = LAST;
  /* 同伴：每一個地方都換人，沒有同一組過的先；單數 ➜ 有一組 3 個人。用固定的亂數 ➜ 每次算都一樣 */
  P.pairs = function (k) {
    var c = this, L = c.seats.filter(function (s) { return c.S[s].on; }), key = L.join(), j, H = {}, sd, rn = function () { sd = (sd * 1103515245 + 12345) & 0x7fffffff; return sd / 0x7fffffff; }; if (L.length < 2) return L.length ? [L] : []; if (c._pk !== key) { c._pk = key; c._pr = []; } if (c._pr[k]) return c._pr[k]; sd = (c.o.seed || 7) * 131 + L.length;
    for (j = 1; j <= k; j++) {
      var best = null, bn = 1e9, t; for (t = 0; t < 240 && bn > 0; t++) {
        var Q = L.slice(), i, a, b, x, o = [], n = 0; for (i = Q.length - 1; i > 0; i--) { x = Math.floor(rn() * (i + 1)); a = Q[i]; Q[i] = Q[x]; Q[x] = a; }
        while (Q.length > 1) { a = Q.shift(); x = 0; for (i = 0; i < Q.length; i++) if (!H[a + ',' + Q[i]]) { x = i; break; } b = Q.splice(x, 1)[0]; if (H[a + ',' + b]) n++; o.push([a, b]); }
        if (Q.length) { x = 0; for (i = 0; i < o.length; i++) if (!H[Q[0] + ',' + o[i][0]] && !H[Q[0] + ',' + o[i][1]]) { x = i; break; } if (H[Q[0] + ',' + o[x][0]] || H[Q[0] + ',' + o[x][1]]) n++; o[x].push(Q[0]); }
        if (n < bn) { bn = n; best = o; }
      }
      best.forEach(function (g) { g.sort(function (a, b) { return a - b; }); g.forEach(function (a) { g.forEach(function (b) { if (a !== b) H[a + ',' + b] = 1; }); }); }); c._pr[j] = best;
    }
    return c._pr[k];
  };
  P.next = function () {
    var c = this, q; c.place++; c.done = 0; c.M = []; c.mate = {}; c.boss = null;
    if (c.place >= c.last) { q = c.seats.filter(function (s) { return c.S[s].on; }).length; c.boss = { hp: q * (c.o.bossK || 3), max: q * (c.o.bossK || 3) }; }
    else { c.seats.forEach(function (s) { if (c.S[s].on) c.M.push({ id: ++c.id, own: [s], hit: [], on: 1 }); }); c.pairs(c.place).forEach(function (g) { c.M.push({ id: ++c.id, own: g, hit: [], on: 1, big: 1 }); g.forEach(function (s) { c.mate[s] = g.filter(function (x) { return x !== s; }); }); }); }
    c.all = c.M.length; q = c.late; c.late = []; return q;
  };
  P.left = function () { return this.M.filter(function (m) { return m.on; }).length; };
  function give(c, L, k) { L.forEach(function (s, i) { if (c.S[s]) { c.S[s].pt += PT[k]; c.S[s][k]++; } }); }
  /* 現在這個人在打哪一隻（平板上要寫「你的怪獸」「跟 12 號 一起打」「幫 12 號」）➜ {k, m, w:[同伴]} */
  P.aim = function (s) {
    var c = this, m, L; if (c.boss) return { k: 'boss', w: [] }; m = c.M.filter(function (m) { return m.on && !m.big && m.own[0] === s; })[0]; if (m) return { k: 'solo', m: m, w: [] };
    m = c.M.filter(function (m) { return m.on && m.big && m.own.indexOf(s) >= 0 && m.hit.indexOf(s) < 0; })[0]; if (m) return { k: 'pair', m: m, w: m.own.filter(function (x) { return x !== s; }) };
    /* 幫誰：打得最少、最久沒有動的同學先 */
    L = c.M.filter(function (m) { return m.on; }); L.sort(function (a, b) { var x = c.wait(a), y = c.wait(b); return (a.hp2 || 0) - (b.hp2 || 0) || x - y || a.id - b.id; }); m = L[0]; return m ? { k: 'help', m: m, w: m.own.filter(function (x) { return x !== s && m.hit.indexOf(x) < 0; }).slice(0, 1) } : { k: 'wait', w: [] };
  };
  P.wait = function (m) { var c = this; return Math.min.apply(0, m.own.filter(function (s) { return m.hit.indexOf(s) < 0; }).map(function (s) { return c.S[s] ? c.S[s].n : 0; }).concat([999])); };
  /* 排好一句 ➜ 出招一次。回傳 {k: solo｜hold（先打一下，等同伴）｜pair｜help｜boss｜late, m, who:[出招的人], w:[加分的人], pt, win 這個地方打完了} */
  P.hit = function (s, en) {
    var c = this, q = c.S[s], a, m, o; if (!q || c.end) return null; q.n++; q.pt += en || 0; q.e += en || 0; if (c.done || !c.place) { c.late.push(s); return { k: 'late', who: [s], w: [], pt: 0 }; }
    if (c.boss) { c.boss.hp = Math.max(0, c.boss.hp - 1); q.pt += PT.boss; o = { k: 'boss', who: [s], w: [s], pt: PT.boss }; if (!c.boss.hp) { c.done = 1; c.end = 1; o.win = 1; } return o; }
    a = c.aim(s); m = a.m; if (a.k === 'wait') { c.late.push(s); return { k: 'late', who: [s], w: [], pt: 0 }; }
    if (a.k === 'solo') { m.on = 0; c.killed++; give(c, [s], 'solo'); o = { k: 'solo', m: m, who: [s], w: [s], pt: PT.solo }; }
    else if (a.k === 'pair') { m.hit.push(s); if (m.hit.length < m.own.length) return { k: 'hold', m: m, who: [s], w: a.w, pt: 0 }; m.on = 0; c.killed++; give(c, m.own, 'pair'); m.own.forEach(function (x) { m.own.forEach(function (y) { if (x !== y) c.S[x].w[y] = (c.S[x].w[y] || 0) + 1; }); }); o = { k: 'pair', m: m, who: m.own.slice(), w: m.own.slice(), pt: PT.pair }; }
    else { var f = a.w[0] === undefined ? m.own[0] : a.w[0]; if (m.big && m.own.length - m.hit.length > 1) { m.hit.push(f); return { k: 'hold', m: m, who: [s], w: [f], pt: 0, help: 1 }; } m.on = 0; c.killed++; give(c, [s], 'help'); c.S[s].w[f] = (c.S[s].w[f] || 0) + 1; c.S[f].got++; c.S[f].owe = (c.S[f].owe || 0) + 1; o = { k: 'help', m: m, who: [s], w: [s], f: f, pt: PT.help }; }
    if (!c.left()) { c.done = 1; o.win = 1; } return o;
  };
  /* 有人幫過你 ➜ 你自己排好一句的時候，才拿到那 ＋150（o.ow）*/
  var H0 = P.hit; P.hit = function (s, en) { var c = this, q = c.S[s], w = q && !c.end && q.owe ? 1 : 0, o; if (w) { q.owe--; q.pt += PT.help; q.help++; } o = H0.call(c, s, en); if (o && w) o.ow = PT.help; return o; };
  /* 名次：分數一樣 ➜ 排好的句子多的在前面 */
  P.rank = function () { var c = this; return c.seats.map(function (s) { return c.S[s]; }).sort(function (a, b) { return b.pt - a.pt || b.n - a.n || a.s - b.s; }); };
  /* 最佳搭檔：一起打倒最多隻的兩個人 */
  P.duo = function () { var c = this, b = null; c.seats.forEach(function (x) { c.seats.forEach(function (y) { if (y <= x) return; var n = (c.S[x].w[y] || 0) + (c.S[y].w[x] || 0); if (n && (!b || n > b[2] || (n === b[2] && c.S[x].pt + c.S[y].pt > c.S[b[0]].pt + c.S[b[1]].pt))) b = [x, y, n]; }); }); return b; };
  R.RaidCore = Core; if (typeof module !== 'undefined') module.exports = Core;
})(typeof window !== 'undefined' ? (window.W1 = window.W1 || {}) : {});
