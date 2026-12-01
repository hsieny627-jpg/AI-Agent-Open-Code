/* g3mid/_verify_life.js — 第六十八次：🔓 解碼 答對 的「🌟 生活 裡 什麼 時候 說？」＋答錯 綠底頁 的 情境 小 條（三、四年級 ✕ 3 種 螢幕）。
 * 只 印 失敗 項。不連 網路、不送 成績（成績 伺服器 ＝ 假 網址、外面 的 連線 全部 擋掉）。node g3mid/_verify_life.js（ONLY=g3mid／midterm、VP=1024x768 只 量 一種）
 * ① 每一句 解碼 句子（三年級 132、四年級 134）都 有 自己 的 情境（不是 一律 名牌），圖 跟 句子 對得上（抽查 關鍵 句）
 * ② 每一句 ✕ 3 種 螢幕：一頁 放得下、字 夠 大、圖 夠 大、對話框 數 對、中文 有、活用 有、沒有 undefined／null、對話框 不 蓋 圖
 * ③ 節奏（真的 時間）：唸 的 時候〔▶ 下一題〕鎖住 ➜ 唸完 才 開＋活用 出現＋4 秒 倒數 ➜ 自己 下一題；懂了 可以 馬上 按；〔🔊 再聽〕倒數 停住 再 唸
 * ④ 真的 玩：25 題 挑戰 第 1 關 解碼 答錯 ＝ 綠底頁 有 同一張 圖＋「什麼 時候 說」而且 不 用 捲動；答對 ＝ 生活 頁 是 這一句 */
const { chromium } = require('playwright'), path = require('path'), ROOT = path.join(__dirname, '..'), E = []; let n = 0;
const ok = (c, m) => { n++; if (!c) E.push(m); };
const L = require('./_life.js'), D = require('./_data.js'), M = require('../midterm/_data.js');
const Q3 = [].concat(D.XB.dc, D.XB2.dc, D.FIN.XF.dc), Q4 = [].concat(M.XB.dc, M.XB2.dc, M.FIN4.XBF.dc);
/* ① node：表 */
const T3 = L.table(Q3, 3).S, T4 = L.table(Q4, 4).S;
ok(Object.keys(T3).length >= 120 && Object.keys(T4).length >= 120, '句子 數 不對 ' + Object.keys(T3).length + '／' + Object.keys(T4).length);
const want = { "I'm tall.": /^sv:tall/, 'Are you tired?': /^sv:tired/, "How are you? I'm fine.": /howfine/, 'Merry Christmas.': /merry/, "Wow! I'm hungry.": /hungry/, 'Can you help me?': /reach/,
  'Do you have a turtle?': /^pets:turtle:q/, 'Happy Halloween!': /^hal:happy/, "I'm in the bedroom.": /^house:bedroom:🙋/, 'Please help yourself.': /^serve/, "Where's the dog? It's in the bedroom.": /^house:bedroom:🐶/,
  "Who’s he? He’s my father.": /^fam:👨/, 'Is she a nurse? No, she isn’t. She’s a cook.': /^job:👩:nurse:cook:n/, "What's your name? My name is Bill.": /meet/, 'How old are you? I’m two.': /^cake:2/ };
for (const en in want) { const s = T3[en] || T4[en] || T3[en.replace(/’/g, "'")] || T4[en.replace(/'/g, '’')]; ok(s && want[en].test(s.k), '情境 圖 配錯：' + en + ' ➜ ' + (s && s.k)); }
const badge = [...Object.entries(T3), ...Object.entries(T4)].filter(([en, s]) => /meet/.test(s.k) && !/name|^hi|^hello|^i'm [a-z]+\.$/i.test(en.replace(/’/g, "'")));
ok(!badge.length, '不是 介紹 名字 的 句子 配到 認識 新 朋友：' + badge.map(x => x[0]).slice(0, 5).join(' | '));
[...Object.values(T3), ...Object.values(T4)].forEach(s => { ok(s.c && s.c.replace(/\s/g, '').length <= 18, '什麼 時候 說 太 長：' + s.c); s.b.forEach(b => ok(b.z && b.en, '對話框 沒有 英文 或 中文 ' + JSON.stringify(b))); });

(async () => {
  const br = await chromium.launch(), VPS = (process.env.VP ? [process.env.VP.split('x').map(Number)] : [[1024, 768], [820, 1180], [1920, 1080]]);
  for (const site of (process.env.ONLY ? [process.env.ONLY] : ['g3mid', 'midterm'])) for (const vp of VPS) {
    const tag = site + ' ' + vp.join('×'), ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] } }); await ctx.route(/^https?:\/\//, r => r.abort());
    const id = site === 'g3mid' ? '30401' : '40201'; await ctx.route(/script\.test/, r => r.fulfill({ contentType: 'application/json', body: '{"ok":true,"dup":[]}' }));
    await ctx.addInitScript(id => { localStorage.setItem('score_last', '"' + id + '"'); localStorage.setItem('score_id_g' + id[0], '"' + id + '"'); localStorage.setItem('score_act', String(Date.now())); sessionStorage.setItem('sc_ok', id); window.__DUOPICK = 1; }, id);
    await ctx.addInitScript(() => { Object.defineProperty(window, 'SCORE_URL', { get: () => 'https://script.test/exec', set: () => {} }); Object.assign(window, { __NODFXI: 1, __NOSNH: 1, __NOWB: 1, __NOUNLOCK: 1, __NOMEM: 1, __NOWHEEL: 1, __NORVA: 1, __FBWDG: 600, __WRVFAST: 1 });
      window.__AUMS = 60; HTMLMediaElement.prototype.play = function () { const a = this; setTimeout(() => a.onended && a.onended(), window.__AUMS); return Promise.resolve(); }; try { speechSynthesis.speak = u => setTimeout(() => u.onend && u.onend(), 60); } catch (e) { } });
    const p = await ctx.newPage(), er = []; p.on('pageerror', e => er.push(e.message)); await p.goto('file://' + path.join(ROOT, site, 'index.html')); await p.waitForTimeout(400);
    /* ② 每一句（快：__NOGO）*/
    const all = await p.evaluate(() => Object.keys(window.LIFESIT || {})), VV = {}; (site === 'g3mid' ? Q3 : Q4).forEach(q => { if (q && q.en) VV[q.en] = q.v || ''; });
    ok(all.length >= 120, tag + ' 網頁 裡 的 生活 頁 表 只有 ' + all.length);
    const fails = await p.evaluate(async ([L, VV]) => {
      window.__NOGO = 1; const out = [], vis = e => { const r = e.getBoundingClientRect(); return r; };
      for (const en of L) { const s = LIFESIT[en]; let done = 0; LIFE.go({ en, v: VV[en] }, () => { done = 1; });
        const w = document.getElementById('lfw'), r = w.getBoundingClientRect(), fs = e => e ? parseFloat(getComputedStyle(e).fontSize) : 0, pic = document.querySelector('#lfp svg'), pr = document.getElementById('lfp').getBoundingClientRect();
        const bs = [...document.querySelectorAll('#lfw .lb')], z = [...document.querySelectorAll('#lfw .lbz')].map(x => x.textContent.trim()), txt = document.getElementById('lifev').textContent;
        const lap = bs.some(b => { const q = b.getBoundingClientRect(); return Math.min(q.right, pr.right) - Math.max(q.left, pr.left) > 8 && Math.min(q.bottom, pr.bottom) - Math.max(q.top, pr.top) > 8; });
        const f = [];
        if (!(r.bottom <= innerHeight + 1 && r.right <= innerWidth + 1 && r.top >= -1 && r.left >= -1)) f.push('超出 畫面 ' + Math.round(r.bottom) + '/' + innerHeight);
        if (fs(document.querySelector('.lfc')) < 22) f.push('什麼 時候 說 字 太 小 ' + fs(document.querySelector('.lfc')));
        if (bs.length !== s.b.length) f.push('對話框 ' + bs.length);
        if (Math.min(...[...document.querySelectorAll('.lbe')].map(fs)) < 28) f.push('英文 太 小');
        if (z.some(x => !x) || Math.min(...[...document.querySelectorAll('.lbz')].map(fs)) < 18) f.push('中文 沒有／太 小');
        if (!pic || pic.querySelectorAll('*').length < 3 || pr.height < 140) f.push('圖 沒有／太 小 ' + Math.round(pr.height));
        if (!!s.u !== !!document.getElementById('lfu')) f.push('活用 不對');
        if (s.u && Math.min(...[...document.querySelectorAll('.lfa b')].map(fs)) < 20) f.push('活用 字 太 小');
        if (/undefined|null|NaN/.test(txt)) f.push('有 undefined／null');
        if (lap) f.push('對話框 蓋到 圖');
        if (!document.getElementById('lfgo').disabled) f.push('一開始〔▶ 下一題〕就 可以 按');
        for (let i = 0; i < 120 && !done; i++) await new Promise(r => setTimeout(r, 25));
        if (!done) f.push('沒有 自己 走');
        if (f.length) out.push(en + '：' + f.join('、'));
      } return out; }, [all, VV]);
    fails.slice(0, 8).forEach(x => E.push(tag + ' ' + x)); n += all.length * 11; if (fails.length > 8) E.push(tag + ' …還有 ' + (fails.length - 8) + ' 句');
    /* ③ 節奏（真的 時間；只 量 一句 對話＋一句 一個 人）*/
    if (vp[0] === 1024) {
      const two = site === 'g3mid' ? "What's your name? My name is Bill." : 'Is she a nurse? No, she isn’t. She’s a cook.';
      const tm = await p.evaluate(async (en) => { window.__NOGO = 0; window.__AUMS = 1500; let done = 0; const t0 = performance.now(), w = ms => new Promise(r => setTimeout(r, ms)), now = () => performance.now() - t0;
        const st = () => ({ go: !document.getElementById('lfgo').disabled, re: !document.getElementById('lfre').disabled, u: (document.getElementById('lfu') || {}).className || '', on2: document.getElementById('lfp').classList.contains('on2'), dim: !!document.querySelector('.lb.dim') });
        LIFE.go({ en, v: '' }, () => { done = now(); }); await w(700); const a = st(); let ta = 0; while (!ta && now() < 9000) { await w(40); if (!document.getElementById('lfgo').disabled) ta = now(); }
        const b = st(); while (!done && now() < 15000) await w(40); return { a, b, ta: Math.round(ta), wait: Math.round(done - ta) }; }, two);
      ok(!tm.a.go && !tm.a.re && tm.a.dim && !tm.a.on2, tag + ' 唸 的 時候 按鈕 要 鎖、B 還 暗、答案 還沒 出 ' + JSON.stringify(tm.a));
      ok(tm.ta > 900 && tm.b.go && tm.b.re && /in/.test(tm.b.u) && tm.b.on2 && !tm.b.dim, tag + ' 唸完 要 開 按鈕＋活用＋答案 ' + JSON.stringify(tm));
      ok(tm.wait >= 3800 && tm.wait <= 4500, tag + ' 唸完 4 秒 才 自己 走（不 太 快 也 不 太 慢）' + JSON.stringify(tm));
      const tk = await p.evaluate(async (en) => { let done = 0; const w = ms => new Promise(r => setTimeout(r, ms)), open = async () => { for (let i = 0; i < 300; i++) { const g = document.getElementById('lfgo'); if (g && !g.disabled) return 1; await w(30); } return 0; };
        LIFE.go({ en, v: '' }, () => { done = 1; }); await open(); document.getElementById('lfgo').click(); await w(50); const quick = done; done = 0;
        LIFE.go({ en, v: '' }, () => { done = 1; }); await open(); await w(2500); document.getElementById('lfre').click(); const lk = document.getElementById('lfgo').disabled; await w(2000); const held = done;
        const t1 = performance.now(); await open(); await w(3500); const held2 = done; while (!done && performance.now() - t1 < 9000) await w(40);
        return { quick, lk, held, held2, done }; }, two);
      ok(tk.quick === 1, tag + ' 懂了 按〔▶ 下一題〕要 馬上 走');
      ok(tk.lk && tk.held === 0 && tk.held2 === 0 && tk.done === 1, tag + '〔🔊 再聽〕要 停住 倒數、再 唸 一次、唸完 再 等 4 秒 ' + JSON.stringify(tk));
      await p.evaluate(() => { window.__AUMS = 60; window.__NOGO = 1; });
    }
    /* ④ 真的 玩：25 題 挑戰 第 1 關 🔓 解碼（⚡ 現場任務 自己 答）*/
    await p.evaluate(() => { window.__NOGO = 1; window.__NOTUT = 1; LDB.set = LDB.must = LDB.patch = () => Promise.resolve(true); CR = { room: '0304', t: 1, cfg: { on: 1, t: 1, set: 'x25', gs: [], m: 'self' }, acc: {}, n: 0, ok: 0, q: -9, rd: {} };
      Object.keys(localStorage).filter(k => /^(mt|g3m)_xs/.test(k)).forEach(k => localStorage.removeItem(k)); (typeof lobby === 'function' ? lobby : hub)(); document.querySelectorAll('.scfull').forEach(x => x.remove());
      const og = LIFE.go; LIFE.go = function (q, d) { og(q, d); window.__snap = { en: q.en, on: document.getElementById('lifev').classList.contains('on'), c: (document.querySelector('.lfc') || {}).textContent }; }; });
    await p.waitForTimeout(200); await p.click(site === 'midterm' ? '.xrow .xb[data-xn="25"]' : '[data-x="25"]').catch(() => {}); await p.waitForTimeout(500);
    for (let k = 0; k < 6 && await p.evaluate(() => document.getElementById('dcl').classList.contains('on')); k++) { await p.waitForSelector('#dlgo,#dlsk', { timeout: 30000 }).catch(() => {}); await p.click('#dlgo,#dlsk').catch(() => {}); await p.waitForTimeout(300); }
    await p.waitForSelector('.dcbox .dcs', { timeout: 15000 }).catch(() => {});
    const fill = right => p.evaluate(right => { const st = document.querySelector('.dcbox'); if (!st || !window.R || !R.q) return 'none'; const q = R.q, ss = [...st.querySelectorAll('.dcs')], tl = [...st.querySelectorAll('.dctl')];
      const want = q.t.map(x => x[1]); if (!right) want.reverse(); if (!right && want.join() === q.t.map(x => x[1]).join()) want.push(want.shift());
      const tap = el => { const r = el.getBoundingClientRect(), o = { bubbles: true, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2, pointerId: 1 }; el.dispatchEvent(new PointerEvent('pointerdown', o)); el.dispatchEvent(new PointerEvent('pointerup', o)); };
      ss.forEach((s, i) => { const t = tl.find(b => !b.classList.contains('used') && b._z === want[i]); if (t) { tap(t); s.click(); } }); return q.en; }, right);
    const en1 = await fill(false); await p.waitForTimeout(1500);
    const box = site === 'midterm' ? '#wbox' : '#fbx';
    const w1 = await p.evaluate(([box, en]) => { const b = document.querySelector(box), s = b && b.querySelector('.lfst'), sv = s && s.querySelector('svg'), r = s && s.getBoundingClientRect(), br = b && b.getBoundingClientRect();
      return { on: !!b && getComputedStyle(b.parentNode).display !== 'none', st: !!s, svg: !!sv && sv.querySelectorAll('*').length > 2, c: s && s.querySelector('b').textContent, want: (LIFESIT[en] || {}).c, ph: sv ? Math.round(sv.getBoundingClientRect().height) : 0,
        in: !!r && r.bottom <= Math.min(innerHeight, br.bottom) + 2, scr: b ? b.scrollHeight - b.clientHeight : 99, fs: s ? parseFloat(getComputedStyle(s.querySelector('b')).fontSize) : 0 }; }, [box, en1]);
    ok(w1.st && w1.svg && w1.c === w1.want && w1.ph >= 56 && w1.in && w1.scr <= 2 && w1.fs >= 18, tag + ' 答錯 綠底頁 的 情境 條 不對（' + en1 + '）' + JSON.stringify(w1));
    await p.waitForFunction(b => !document.querySelector(b) || !document.querySelector(b).closest('.on') && !document.querySelector(b + ' .lfst'), box, { timeout: 15000 }).catch(() => {});
    await p.click(site === 'midterm' ? '#wfn' : '#fbn').catch(() => {}); await p.waitForTimeout(600);
    await p.waitForSelector('.dcbox .dcs', { timeout: 15000 }).catch(() => {});
    const en2 = await fill(true); for (let i = 0; i < 60 && !(await p.evaluate(() => window.__snap)); i++) await p.waitForTimeout(150);
    const sn = await p.evaluate(() => window.__snap);
    ok(sn && sn.en === en2 && sn.on && sn.c, tag + ' 答對 以後 生活 頁 不是 這一句（' + en2 + '）' + JSON.stringify(sn));
    ok(!er.length, tag + ' JS 錯誤：' + er.slice(0, 3).join(' | '));
    await ctx.close();
  }
  await br.close();
  E.forEach(e => console.log('✗ ' + e)); console.log((E.length ? '❌' : '✅') + ' 🌟 生活 頁（第六十八次）：' + n + ' 項，' + E.length + ' 個失敗'); process.exit(E.length ? 1 : 0);
})();
