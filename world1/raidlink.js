/* world1/raidlink.js — 大螢幕這一邊：每個學生的平板現在要看到什麼（全班一起打怪獸，老師 2026-12-26 訊息 55）
   R.padS(座號) ➜ {m 現在在做什麼, p 第幾個地方, n 一共幾個, st 哪一張風景, l 還剩幾隻, hp 魔王的血, k 你現在打哪一種（solo 自己的｜pair 跟同伴｜help 幫同學｜boss 魔王｜wait）, w [同伴的座號], h 同伴已經打了, pt 分數, rk 第幾名, ev [編號, 種類, 加幾分, [一起打的人]], r 第幾場}
   現場任務上線的時候，大螢幕把每個人的這一行放上去，平板每 0.7 秒看一次；示範頁直接問 */
(function () {
  'use strict';
  var W = window.W1, P = W.Raid.prototype, HT = P.hit;
  P.padS = function (s) {
    var r = this, c = r.core, q = c.S[s], on = r.mode === 'fight' || r.mode === 'boss', a = on && !c.done ? c.aim(s) : { k: 'wait', w: [] }, m = r.hw || !c.place ? 'how' : r.mode === 'load' ? 'in' : r.mode; if (!q) return null;
    return { m: m, p: c.place, n: c.last, st: r.sn, l: c.left(), hp: c.boss ? c.boss.hp / c.boss.max : 1, k: a.k, w: a.w.slice(), h: a.k === 'pair' && a.m.hit.length ? 1 : 0, pt: q.pt, sn: q.n, rk: c.rank().indexOf(q) + 1, ev: (r.evs || {})[s] || null, r: r.rn || 1, t: Math.round(r.secs || 0) };
  };
  /* 平板送來：排好一句（big ＝ 放了哪一個大招）*/
  P.hit = function (s, en, big) { var r = this, q = HT.call(r, s, en, big); if (q && (q.pt || q.ow)) { r.evs = r.evs || {}; r.evn = (r.evn || 0) + 1; q.w.forEach(function (x) { r.evs[x] = [r.evn, q.k, q.pt, q.k === 'help' ? [q.f] : q.w.filter(function (y) { return y !== x; }), x === s && q.ow ? q.ow : 0]; }); /* got ＝ 有人幫了你（還沒加分）；own ＝ 你排好自己的句子，拿到幫忙的分數 */ if (q.k === 'help') r.evs[q.f] = [r.evn, 'got', q.pt, [s], 0]; if (q.ow && (!q.pt || q.w.indexOf(s) < 0)) r.evs[s] = [r.evn, 'own', q.ow, [], 0]; } return q; };
  /* 平板送來：這個人是第幾階；up ＝ 剛剛升上去的 ➜ 成績頁多一行「升階」*/
  P.rankIs = function (s, i, up) { var r = this; r.RKS = r.RKS || {}; r.RKS[s] = i; r._rk = ''; if (up) { r.ups = (r.ups || []).filter(function (q) { return q.s !== s; }); r.ups.push({ s: s, i: i }); if (r.upsDraw) r.upsDraw(); } };
  var RS = P.reset; P.reset = function () { this.evs = {}; this.ups = []; this.rn = (this.rn || 1) + 1; return RS.apply(this, arguments); };
})();
