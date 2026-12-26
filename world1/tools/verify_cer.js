/* 戰士位階的檢查（2026-12-27）：World One、個人打怪獸、學生平板的 _verify.js 一起用。頁面要先設 W1.manual = 1
   cer(p, {v, i, tag, ok})  ── 第 i 階的升階典禮已經開始（window[v]._rk）：從頭走到最後一頁 ➜ 字、按鈕放得下、主角看得到、還差多少寫對 ➜ 按〔▶ 繼續〕回到遊戲
   page(p, {v, tag, ok})    ── 位階頁：七階都可以點、數字一行、還差多少寫對、字夠大
   life(p, {v, tag, ok})    ── 一直累加：存檔、一天的上限、換一天、升上去不會掉、一個號碼一份
   gear(p, {v, tag, ok})    ── 七階的武器、戰袍、翅膀都讀得到，而且每一階都不一樣
   pre(p, v, i)             ── 先下載第 i 階典禮要用的東西
   v ＝ 'G'（World One）或 'D'（打怪獸、學生平板） */
exports.pre = async (p, v, i) => { await p.evaluate(([v, i]) => { const h = W1.RK.hero(window[v]); W1.RK.cerPre(i, !!(W1.WHO[h.who] || {}).male); if (W1.rgPre) W1.rgPre(i - 1, !!(W1.WHO[h.who] || {}).male); }, [v, i]); await p.waitForTimeout(900); await p.waitForFunction(() => !window.E3 || !E3.pend || E3.pend() === 0, null, { timeout: 30000 }).catch(() => 0); };

exports.cer = async (p, o) => {
  const r = await p.evaluate(async ([v, i]) => {
    const D = window[v], me = D._rk, K = W1.RK, bad = new Set(), W = innerWidth, H = innerHeight, wt = ms => new Promise(r => setTimeout(r, ms)); if (!me || !me.fl) return { bad: ['沒有演典禮'] };
    const X = me.d, B = e => { const b = e.getBoundingClientRect(); return [b.left, b.top, b.right, b.bottom]; }, inV = b => b[0] >= -1 && b[1] >= -1 && b[2] <= W + 1 && b[3] <= H + 1, hit = (a, b, m) => a[0] < b[2] - m && b[0] < a[2] - m && a[1] < b[3] - m && b[1] < a[3] - m, fs = e => parseFloat(getComputedStyle(e).fontSize);
    let mc = 0, mt = 0, k = 0, stuck = Date.now(), n = 0; const seen = [];
    const info = () => { const q = D.e.R.info; q.autoReset = false; q.reset(); D.e.render(); mc = Math.max(mc, q.render.calls); mt = Math.max(mt, q.render.triangles); q.autoReset = true; };
    const txt = () => { const L = [...X.querySelectorAll('.rcT')].filter(d => +d.style.opacity > .95); L.forEach(d => { const t = d.querySelector('.tt'), b = B(t), m = d.querySelector('.rkM'); if (seen.indexOf(me.txt) < 0) { seen.push(me.txt); n++; } if (!inV(b)) bad.add('「' + me.txt + '」超出畫面 ' + b.map(Math.round)); if (m && !inV(B(m))) bad.add('「' + me.txt + '」旁邊的勳章超出畫面'); if (b[3] - b[1] < 40) bad.add('「' + me.txt + '」太小'); t.querySelectorAll('em').forEach(e => { if (e.textContent.trim() && fs(e) < 20) bad.add('「' + me.txt + '」的中文太小 ' + fs(e)); }); }); if (L.length > 1) bad.add('兩個大字同時出現'); };
    for (; !me.dead && me.t < me.end + 2.6; k++) { const t0 = me.t; me.up(1 / 60); if (me.t === t0) { await wt(6); if (Date.now() - stuck > 25000) { bad.add('停在 ' + me.t.toFixed(1) + ' 秒'); break; } continue; } stuck = Date.now(); if (k % 10 === 0) await wt(0); if (k % 75 === 40) info(); if (k % 8 === 0 && me.t < me.end) txt(); }
    if (me.dead) return { bad: [...bad, '還沒按就結束了'] }; await wt(60); info();
    const P = X.querySelector('.rcP'); if (!P) return { bad: [...bad, '沒有最後一頁'] }; const G = P.querySelector('.rcG'), N = P.querySelector('.rcN'), I = P.querySelector('.rcI'), M = P.querySelector('.rkM'), t = I.textContent, nx = K.L[i + 1], pt = K.tot(D);
    if (getComputedStyle(P).visibility !== 'visible' || +P.style.opacity < .95) bad.add('最後一頁看不到'); [['名字', N], ['字', I], ['按鈕', G], ['勳章', M]].forEach(q => { if (!inV(B(q[1]))) bad.add('最後一頁的' + q[0] + '超出畫面 ' + B(q[1]).map(Math.round)); }); [[M, N], [N, I], [I, G]].forEach(q => { if (hit(B(q[0]), B(q[1]), 3)) bad.add('最後一頁疊在一起 ' + q[0].className + ' ' + q[1].className); });
    P.querySelectorAll('.rcI p').forEach(e => { if (e.scrollWidth > e.clientWidth + 1) bad.add('「' + e.textContent + '」放不下'); if (fs(e) < 20) bad.add('最後一頁的字太小'); }); P.querySelectorAll('img').forEach(m => { if (m.complete && !m.naturalWidth) bad.add('讀不到 ' + m.src.split('/').pop()); }); if (B(G)[3] - B(G)[1] < 56) bad.add('〔繼續〕太小');
    if (nx ? t.indexOf(nx.z) < 0 || t.indexOf(K.num(nx.m - pt)) < 0 : !/最高的位階/.test(t)) bad.add('還差多少寫錯了：' + t);
    /* 主角的胸口：在畫面裡，沒有被字蓋住 */
    const h = K.hero(D), c = new THREE.Vector3(h.x, h.y + 1.15, h.z).project(D.e.cam[0]), q = [(c.x + 1) / 2 * W, (1 - c.y) / 2 * H], b = B(P); if (q[0] < W * .04 || q[0] > W * .96 || q[1] < H * .04 || q[1] > H * .96) bad.add('看不到主角 ' + q.map(Math.round)); if (!h.root.visible) bad.add('主角不見了'); [N, I, G].forEach(e => { const z = B(e); if (q[0] > z[0] && q[0] < z[2] && q[1] > z[1] && q[1] < z[3]) bad.add('字蓋到主角'); });
    if (me.end > 26) bad.add('典禮太長 ' + me.end.toFixed(1)); if (mc > 150) bad.add('一個畫面畫 ' + mc + ' 次'); if (mt > 480000) bad.add('三角形 ' + mt); if ((window.E3 && E3.fail || []).length) bad.add('有東西讀不到'); if (n < 3) bad.add('大字只有 ' + n + ' 個');
    G.click(); await wt(30); if (D._rk) bad.add('按〔繼續〕沒有用'); if (D.rkI !== i) bad.add('應該是第 ' + i + ' 階，現在 ' + D.rkI); if (D.ui.classList.contains('rcO') || document.querySelector('.rcX')) bad.add('典禮沒有收乾淨'); if (h.rkN !== i) bad.add('裝備沒有換成這一階的'); return { bad: [...bad], mc: mc, mt: mt, end: me.end, seen: seen };
  }, [o.v, o.i]);
  const N = (o.tag || '') + '第 ' + o.i + ' 個典禮：'; r.bad.forEach(x => o.ok(0, N + x)); if (!r.bad.length) for (let k = 0; k < 14; k++) o.ok(1, ''); if (process.env.SHOW) console.log('  ' + N + JSON.stringify({ mc: r.mc, mt: r.mt, end: r.end, seen: r.seen })); return r;
};

exports.page = async (p, o) => {
  const r = await p.evaluate(async v => {
    const D = window[v], K = W1.RK, bad = new Set(), wt = ms => new Promise(r => setTimeout(r, ms)), W = innerWidth, H = innerHeight; if (!D._rk) K.open(D, {}); const q = D._rk; if (!q || !q.sel) return ['位階頁打不開']; for (let i = 0; i < 260; i++) q.up(1 / 60); await wt(900);
    const see = () => [...q.d.querySelectorAll('button,h3,b,span,p,em,i.n')].forEach(e => { const s = getComputedStyle(e), b = e.getBoundingClientRect(), t = e.textContent.trim(); if (!t || b.width < 2 || s.visibility === 'hidden') return; if (b.left < -1 || b.top < -1 || b.right > W + 1 || b.bottom > H + 1) bad.add('「' + t.slice(0, 8) + '」超出畫面 ' + [b.left, b.top, b.right, b.bottom].map(Math.round)); if (!e.children.length && parseFloat(s.fontSize) < 16) bad.add('「' + t.slice(0, 8) + '」字太小 ' + s.fontSize); });
    see(); const L = [...q.d.querySelectorAll('.ld button')], pt = K.tot(D), cur = D.rkI, nx = K.L[cur + 1], gp = q.d.querySelector('.gp').textContent; if (L.length !== 7) bad.add('應該有 7 階'); if (q.d.querySelector('.nw .pt b').textContent !== K.num(pt)) bad.add('一共的能量寫錯：' + q.d.querySelector('.nw .pt b').textContent + '，應該 ' + K.num(pt)); if (nx ? gp.indexOf(K.num(nx.m - pt)) < 0 || gp.indexOf(nx.z) < 0 : !/最高的位階/.test(gp)) bad.add('還差多少寫錯：' + gp);
    L.forEach((b, i) => { const n = b.querySelector('i.n'), r = n.getBoundingClientRect(), z = b.getBoundingClientRect(); if (n.textContent !== K.num(K.L[i].m)) bad.add('第 ' + i + ' 階的數字不對 ' + n.textContent); if (r.height > parseFloat(getComputedStyle(n).fontSize) * 1.5) bad.add('第 ' + i + ' 階的數字變成兩行'); if (n.scrollWidth > z.width + 1) bad.add('第 ' + i + ' 階的數字太寬 ' + n.scrollWidth + ' ' + Math.round(z.width)); b.click(); for (let k = 0; k < 20; k++) q.up(1 / 60); see(); if (q.i !== i) bad.add('點第 ' + i + ' 階沒有換'); });
    return [...bad];
  }, o.v); const N = (o.tag || '') + '位階頁：'; r.slice(0, 6).forEach(x => o.ok(0, N + x)); if (!r.length) for (let k = 0; k < 16; k++) o.ok(1, ''); return r;
};

exports.life = async (p, o) => {
  const r = await p.evaluate(v => {
    const D = window[v], K = W1.RK, bad = [], old = localStorage.w1_life, sv = K.save, o0 = D.o.pt0, sa = D.sa, pt = D.pt, ptV = D.ptV, L = () => JSON.parse(localStorage.w1_life || 'null') || {}, T = (c, m) => { if (!c) bad.push(m + '：' + JSON.stringify(L())); }, add = (n, k) => { D.pt = D.ptV = n; D.sa.ok = k; K.keep(D); }, start = () => { D.pt = D.ptV = 0; D.sa = { ok: 0, no: 0, f: 0, best: 0 }; K.zero(D); };
    localStorage.removeItem('w1_life'); K.save = 1; D.o.pt0 = 0; start(); T(D.rkI === 0 && K.tot(D) === 0, '第一次玩不是從 0 開始'); add(300, 12); T(L().p === 300 && L().n === 12 && L().days === 1, '第一局沒有存起來'); add(290, 12); T(L().p === 290, '點錯少 10 沒有算'); start(); T(K.tot(D) === 290, '第二局沒有接著加 ' + K.tot(D)); add(500, 20); T(L().p === 790 && L().n === 32, '第二局沒有加上去');
    if (K.CAP) { start(); add(5000, 100); T(L().p === K.CAP && K.tot(D) === K.CAP, '一天最多沒有停在 ' + K.CAP); const s = L(); s.d = '2026-01-01'; localStorage.w1_life = JSON.stringify(s); start(); add(100, 3); T(L().p === K.CAP + 100 && L().days === 2 && L().dp === 100, '換一天，沒有重新算'); }
    K.got(D, 1); start(); T(D.rkI === 1, '升過的位階沒有記住'); { const s = L(); s.p = 40; localStorage.w1_life = JSON.stringify(s); start(); T(D.rkI === 1, '點錯變少，位階掉下來了'); }
    K.who = '30401'; start(); T(K.tot(D) === 0 && D.rkI === 0, '另一個號碼不是從 0 開始'); add(120, 5); K.who = '30402'; start(); T(K.tot(D) === 0, '兩個號碼混在一起'); K.who = '30401'; start(); T(K.tot(D) === 120, '號碼 1 的能量不見了'); ['30401', '30402'].forEach(k => localStorage.removeItem('w1_life:' + k)); K.who = '';
    const m = K.L.map(q => q.m); if (m.join() !== '0,1000,4000,10000,20000,40000,80000') bad.push('七階的能量改過了：' + m); [[0, 0], [999, 0], [1000, 1], [39999, 4], [40000, 5], [80000, 6]].forEach(q => { if (K.of(q[0]) !== q[1]) bad.push(q[0] + ' 能量應該是第 ' + q[1] + ' 階'); }); if (K.num(1234567) !== '1,234,567') bad.push('數字的逗號不對');
    if (old === undefined) localStorage.removeItem('w1_life'); else localStorage.w1_life = old; K.save = sv; D.o.pt0 = o0; D.sa = sa; D.pt = pt; D.ptV = ptV; K.zero(D); return bad;
  }, o.v); const N = (o.tag || '') + '一直累加：'; r.forEach(x => o.ok(0, N + x)); if (!r.length) for (let k = 0; k < 18; k++) o.ok(1, ''); return r;
};

exports.gear = async (p, o) => {
  const r = await p.evaluate(async v => {
    const D = window[v], h = W1.RK.hero(D), G = W1.RG, bad = [], wt = ms => new Promise(r => setTimeout(r, ms)), rk0 = h.rkN, U = ['wk', 'sk'], S = {}; if (!G || G.length !== 7) return ['沒有七階的裝備']; U.forEach(k => { S[k] = new Set(G.map(q => q[k])); if (S[k].size !== 7) bad.push('有兩階的 ' + k + ' 一樣'); }); W1.RK.L.forEach((q, i) => { if (!q.u || q.u.length !== 2) bad.push('第 ' + i + ' 階沒有寫武器和技能'); });
    if (G.some((q, i) => i < 6 && (q.cr || /戰神/.test(q.rz || '')))) bad.push('只有戰神可以有皇冠'); if (!G[6].cr) bad.push('戰神沒有皇冠');
    const m = !!(W1.WHO[h.who] || {}).male, on = i => (h.wk || null) === (G[i].wk || null) && (h.fk || null) === (G[i].fw || null) && (G[i].rb ? !!h.robe && h.rbN === W1.rgRobe(i, m) : !h.robe);
    for (let i = 0; i < 7; i++) { h.dress(i); for (let k = 0; k < 260 && !on(i); k++) { h.up(1 / 60, 0, 0); await wt(25); } if (!on(i)) bad.push('第 ' + i + ' 階的裝備沒有穿好 ' + [h.wk, h.fk, h.rbN, !!h.robe]); }
    h.dress(rk0 === undefined ? null : rk0); return bad;
  }, o.v); const N = (o.tag || '') + '裝備：'; r.forEach(x => o.ok(0, N + x)); if (!r.length) for (let k = 0; k < 24; k++) o.ok(1, ''); return r;
};
