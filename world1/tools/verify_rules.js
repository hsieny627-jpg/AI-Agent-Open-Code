/* 規則秒懂動畫 world1/rules.js 的檢查：三個遊戲的 _verify.js 一起用
   code(ok)            ── 規則動畫寫的數字，跟遊戲裡真的規則一樣（幾秒算快、加幾分、大招用掉一半、合作的分數）
   walk(p, {n, skip, tag, ok, nm}) ── 頁面正在演 W1._ru：從頭走到尾，每 .25 秒看一次版面；暫停、慢速、再播一次、跳過；演完 ➜ 記住看過了
     n 幾幕；skip ＝ 1 應該有〔跳過〕；nm ＝ 每一幕的標題要有的字 */
const fs = require('fs'), path = require('path'), W1 = path.join(__dirname, '..'), rd = f => fs.readFileSync(path.join(W1, f), 'utf8');
exports.code = function (ok) {
  const ru = rd('rules.js'), en = rd('energy.js'), wn = rd('wname.js'), pw = rd('power.js'), nm = rd('nm.js'), rh = rd('raidhow.js'), Core = require(path.join(W1, 'raidcore.js')), S = /S1 = (\d+), S2 = (\d+), S3 = (\d+)/.exec(ru);
  ok(S && +S[1] === 3 && +S[2] === 6, '規則動畫的碼錶不是 3 秒、6 秒'); ok(/sec <= s1 \? 30 : sec <= s2 \? 20 : 10/.test(en) && /D\.en - 10/.test(en), '能量的分數不是 30、20、10、－10');
  ok((wn.match(/\? 3 : 6, [^,;]{1,20} \? 6 : 11/g) || []).length === 2 && (pw.match(/\? 3 : 6, [^,;]{1,20} \? 6 : 11/g) || []).length === 2 && /o\.ok\(c\.el, Date\.now\(\) - t0, i\)/.test(nm), '句子和大招名字，幾秒算「快」要一樣（第一個字 6、11 秒，其他 3、6 秒）');
  ['＋30', '＋20', '＋10', '－10', '3 秒內', '6 秒內', '第一個字：6 秒內都算「快」', '大招用掉<b>一半</b>'].forEach(t => ok(ru.replace(/' \+ BO \+ '/g, '').includes(t), '規則動畫少了「' + t + '」'));
  ok(/g\.en = g\.enV = 50/.test(wn) && /D\.en = D\.enV = 50/.test(pw), '放完大招，能量不是剩一半'); ok(/W\.RaidCore\.PT/.test(rh) && Core.PT.solo === 100 && Core.PT.pair === 150 /* 老師 12/28 訊息 101：兩種合作都 ＋150 */ && Core.PT.help === 150, '合作的分數對不上');
};
exports.walk = async function (p, o) {
  const ok = o.ok, tag = (o.tag || '') + '規則動畫：';
  const r = await p.evaluate(async ([n, skip, nm]) => {
    W1.manual = 1; const bad = new Set(), RU = W1._ru; if (!RU || RU.over) return ['沒有演']; const R = RU.d, W = innerWidth, H = innerHeight, wt = ms => new Promise(r => setTimeout(r, ms)), B = k => R.querySelector('[data-k="' + k + '"]');
    const op = e => { let v = 1; for (; e && e !== R.parentNode; e = e.parentElement) { const s = getComputedStyle(e); if (s.display === 'none' || s.visibility === 'hidden') return 0; v *= +s.opacity; } return v; };
    const txt = () => { const L = [], w = document.createTreeWalker(R, NodeFilter.SHOW_TEXT); let t; while ((t = w.nextNode())) { if (!t.textContent.trim() || t.parentElement.closest('svg')) continue; if (op(t.parentElement) < .5) continue; const g = document.createRange(); g.selectNodeContents(t); const b = [...g.getClientRects()].filter(x => x.width > 1); if (b.length) L.push({ s: t.textContent.trim(), e: t.parentElement, b: b }); } return L; };
    const hit = (a, b, m) => a.left < b.right - m && a.right > b.left + m && a.top < b.bottom - m && a.bottom > b.top + m;
    /* 正在滑、正在放大的先跳到最後的樣子再量（一直在動的跳不了，不管它）*/
    const look = sc => {
      R.getAnimations({ subtree: true }).forEach(a => { try { a.finish(); } catch (e) { } });
      const L = txt(), cp = R.querySelector('.rucp').getBoundingClientRect(), ct = R.querySelector('.ruct').getBoundingClientRect(); L.forEach((q, i) => {
        q.b.forEach(b => { if (b.left < 0 || b.top < 0 || b.right > W + .5 || b.bottom > H + .5) bad.add('第 ' + sc + ' 幕「' + q.s + '」超出畫面'); }); const cd = q.e.closest && q.e.closest('.cd'); if (cd) { const r = cd.getBoundingClientRect(); q.b.forEach(b => { if (b.left < r.left + 3 || b.right > r.right - 3) bad.add('第 ' + sc + ' 幕「' + q.s + '」超出卡片'); }); } const fs = parseFloat(getComputedStyle(q.e).fontSize); if (fs < 18) bad.add('第 ' + sc + ' 幕「' + q.s + '」字太小 ' + fs.toFixed(1));
        L.forEach((z, j) => { if (j > i && !q.e.contains(z.e) && !z.e.contains(q.e)) q.b.forEach(a => z.b.forEach(b => { const h = Math.min(a.height, b.height) * .18; if (hit(a, b, Math.max(2, h))) bad.add('第 ' + sc + ' 幕「' + q.s + '」和「' + z.s + '」疊在一起'); })); });
      });
      [...R.querySelectorAll('.rusc>*')].forEach(e => { if (op(e) < .5 || e.className === 'ruob') return; const b = e.getBoundingClientRect(); if (b.width < 2) return; if (b.left < -1 || b.right > W + 1) bad.add('第 ' + sc + ' 幕 ' + e.className + ' 左右超出畫面'); if (hit(b, cp, 2)) bad.add('第 ' + sc + ' 幕 ' + e.className + ' 碰到標題 ' + Math.round(cp.bottom - b.top)); if (hit(b, ct, 2)) bad.add('第 ' + sc + ' 幕 ' + e.className + ' 碰到按鈕 ' + Math.round(b.bottom - ct.top)); });
      if (cp.left < 0 || cp.right > W) bad.add('第 ' + sc + ' 幕標題超出畫面');
    };
    [...R.querySelectorAll('.ruct button')].forEach(b => { const q = b.getBoundingClientRect(); if (q.height < 44 || q.width < 60) bad.add('按鈕「' + b.textContent + '」太小 ' + Math.round(q.width) + '×' + Math.round(q.height)); if (q.left < 0 || q.right > W || q.bottom > H) bad.add('按鈕「' + b.textContent + '」超出畫面'); if (b.scrollWidth > b.clientWidth + 1) bad.add('按鈕「' + b.textContent + '」字放不下'); });
    if (!!B('k') !== !!skip) bad.add(skip ? '沒有〔跳過〕' : '第一次就可以跳過');
    for (let i = 0; i < 40; i++) RU.up(1 / 60); B('p').click(); const t0 = RU.t; for (let i = 0; i < 30; i++) RU.up(1 / 60); if (RU.t !== t0) bad.add('暫停沒有用'); if (!/繼續/.test(B('p').textContent)) bad.add('暫停以後沒有「繼續」'); B('p').click(); RU.up(1 / 60); if (RU.t === t0) bad.add('繼續沒有用'); B('s').click(); if (!(RU.rate < 1)) bad.add('慢速沒有用'); B('s').click(); if (RU.rate !== 1) bad.add('慢速關不掉');
    RU.go(1); if (RU.n !== 2) bad.add('到不了第 2 幕'); B('r').click(); if (RU.n !== 1 || RU.t > .1) bad.add('再播一次沒有從第 1 幕開始');
    const S = [], T = {}; let c = '', sec = 0; for (let i = 0; i < 90 * 60 && !RU.over; i++) { RU.up(1 / 60); sec += 1 / 60; if (RU.over) break; T[RU.n] = (T[RU.n] || 0) + 1 / 60; if (i % 15 === 14) { look(RU.n); if (i % 300 === 299) await wt(4); } const h = R.querySelector('.rucp').textContent; if (h !== c) { c = h; S.push(h); } }
    if (!RU.over) bad.add('90 秒還沒演完'); if (R.parentNode) bad.add('演完沒有收起來'); if (localStorage.w1_rule !== '1') bad.add('演完沒有記住「看過了」'); if (Object.keys(T).length !== n) bad.add('應該 ' + n + ' 幕，演了 ' + Object.keys(T).length); (nm || []).forEach((q, i) => { if (!S.some(s => s.indexOf(String(i + 1)) === 0 && s.includes(q))) bad.add('第 ' + (i + 1) + ' 幕的標題沒有「' + q + '」：' + S.join('｜')); });
    window.ruT = [S, T, sec]; return [...bad];
  }, [o.n, o.skip ? 1 : 0, o.nm || []]);
  r.forEach(x => ok(0, tag + x)); if (!r.length) for (let i = 0; i < o.n * 4 + 8; i++) ok(1, ''); return p.evaluate(() => window.ruT);
};
