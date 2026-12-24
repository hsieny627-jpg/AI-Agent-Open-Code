/* review2/_verify_128.js — 2026-12-18 第一百二十八次：25 題「帶著 寵物 闖關」外殼（_petrun.js）量測。只 印 失敗＋一行 總結
 *   NODE_PATH=/opt/node22/lib/node_modules node review2/_verify_128.js      （VP=1180x820 只 量 一種 螢幕）
 * 三種 螢幕：A 有 短文 ➜ 開場 卡＋上面 那 一條｜B 沒有 短文 ➜ 選 寵物｜C 每 一種 題型 答對（寵物 做 動作、不 蓋 住〔下一題〕、不 超出）／答錯（綠底頁 照舊）、跟 ?shell=0 比 有沒有 多 擠 出 畫面
 * D 25 題 全對：🔥 大招、👑 守關 ✖2、🎁 寶箱、結束 頁、📖 收集冊；第 2 次 10 題；第 3 次 有「上一次 的 自己」｜E 寶箱 真的 點 3 下｜F 成績 跟 舊版（?shell=0）一樣（假 伺服器 收）
 * G ?live= 也 走 一次（假 Firebase）｜H 🎤 真的 走 錄音（假 麥克風）｜I 做 一半 存 ➜ 重新 整理 ➜〔▶ 繼續〕。絕對 不 送 真的 成績／Firebase。 */
const { chromium } = require('playwright'), path = require('path');
const U = 'file://' + path.join(__dirname, 'index.html');
const VPS = (process.env.VP || '1180x820,820x1180,1366x1024').split(',').map(s => s.split('x').map(Number));
let n = 0, bad = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.log('❌ ' + m); } };
const STORY = ['About My Rabbit', 'My name is Amy.', 'I have a rabbit.', 'Her name is Lulu.', 'She’s white.', 'She likes carrots.', 'She can hop.'];
async function mk(b, w, h, o) { o = o || {}; const p = await b.newPage({ viewport: { width: w, height: h } }); p._er = []; p.on('pageerror', e => p._er.push(e.message));
  await p.route('**/*', r => /^file:/.test(r.request().url()) ? r.continue() : r.abort());
  await p.addInitScript(o => { window.__R2OPEN = 1; window.__SCORE_TEST_OFF = 1; window.__NORNDB = 1; if (o.fast) window.__L34FAST = 1; if (o.pick) window.__PR28PICK = 1; if (o.live) { window.__L34NOLOGIN = 1; window.__LSET = [];
      window.__L34LIVE = { on: () => true, poll(pa, ms, cb) { setTimeout(() => cb({ on: 1, set: 'l34', t: Date.now() - 5000 }), 700); return () => {}; }, set(pa, v) { window.__LSET.push([pa, v]); return Promise.resolve(); }, get() { return Promise.resolve({}); } }; }
    if (!o.mic) HTMLMediaElement.prototype.play = function () { const a = this; setTimeout(() => a.onended && a.onended(), 20); return Promise.resolve(); };
    if (o.seed) { let s = o.seed >>> 0; Math.random = function () { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
    if (!sessionStorage.getItem('v128')) { sessionStorage.setItem('v128', '1'); try { localStorage.clear(); if (o.story) localStorage.setItem('r2my:40230', JSON.stringify(o.story)); if (o.t25) localStorage.setItem('t25ok', String(Date.now() + 9e6)); if (o.how) localStorage.setItem('pr28how', '1'); } catch (e) {} } }, o);
  await p.goto(U + (o.q || '')); await p.waitForTimeout(350);
  await p.evaluate(() => { SCID = '40230'; window.__SENT = []; window.scQAdd = r => window.__SENT.push(JSON.parse(JSON.stringify(r))); window.scLive = () => true; });
  return p; }
const qReady = (p, k) => p.waitForFunction(k => { const g = window.__L34.g; return g && g.k === k && !g.lock && document.querySelector('#qbox').children.length && !document.querySelector('.pr28ov'); }, k, { timeout: 15000 });
const fbReady = p => p.waitForFunction(() => { const b = document.querySelector('#fbk.on #fbgo'); return b && !b.disabled; }, null, { timeout: 20000 });
/* 走 一場：pat(k) ＝ true 答對；回傳 每 一題 的 紀錄 */
async function run(p, tag, pat, each) { const N = await p.evaluate(() => window.__L34.g.Q.length); for (let k = 0; k < N; k++) {
    try { await qReady(p, k); } catch (e) { ok(0, tag + ' 第 ' + (k + 1) + ' 題 沒 出來'); return false; }
    if (each) await each(k, 'q'); await p.evaluate(r => window.__L34.answer(r ? 0 : 1), pat(k));
    try { await fbReady(p); } catch (e) { ok(0, tag + ' 第 ' + (k + 1) + ' 題 卡 在 答案 頁'); return false; }
    if (each) await each(k, 'fb'); await p.evaluate(() => document.querySelector('#fbgo').click()); }
  try { await p.waitForFunction(() => document.querySelector('#end.on') && !document.querySelector('.pr28ov'), null, { timeout: 15000 }); } catch (e) { ok(0, tag + ' 沒有 到 結束 頁'); return false; } return true; }

(async () => {
  const b = await chromium.launch({ args: ['--allow-file-access-from-files', '--autoplay-policy=no-user-gesture-required'] });
  for (const [w, h] of VPS) { const T = w + 'x' + h + ' ';
    /* ── A 有 短文：開場 卡 ➜ 第 1 題；上面 那 一條 ── */
    { const p = await mk(b, w, h, { story: STORY }); await p.evaluate(() => window.__L34.startGame()); await p.waitForTimeout(500);
      const a = await p.evaluate(() => { const o = document.querySelector('.pr28ov'), g = document.querySelector('#pr28go'); if (!o || !g) return null; const r = g.getBoundingClientRect(), im = o.querySelector('.pr28c img');
        return { t: o.textContent, img: im && im.getAttribute('src'), bh: r.height, in: r.bottom <= innerHeight + 1 && r.top >= 0, fs: Math.min(...[...o.querySelectorAll('.pr28feat div')].map(e => parseFloat(getComputedStyle(e).fontSize))), sw: document.documentElement.scrollWidth <= innerWidth + 1 }; });
      ok(a, T + 'A 有 短文 沒有 開場 卡'); if (a) { ok(/Lulu/.test(a.t) && /rabbit/.test(a.img || ''), T + 'A 開場 卡 不是 短文 裡 的 寵物 ' + a.img); ok(a.bh >= 56 && a.in, T + 'A〔開始 闖關〕太小 或 超出 ' + JSON.stringify(a)); ok(a.fs >= 18, T + 'A 開場 卡 字 太小 ' + a.fs); ok(a.sw, T + 'A 開場 卡 左右 超出'); await p.click('#pr28go'); }
      try { await qReady(p, 0); } catch (e) { ok(0, T + 'A 按〔開始〕以後 第 1 題 沒 出來'); }
      const hd = await p.evaluate(() => { const H = document.querySelector('#pr28hud'), q = document.querySelector('#qbox'), R = H.getBoundingClientRect(), fs = [...H.querySelectorAll('b,small,span')].filter(e => e.offsetParent && e.textContent.trim() && !e.children.length).map(e => parseFloat(getComputedStyle(e).fontSize));
        const out = [...H.querySelectorAll('.pr28map b,.pr28me,.pr28race')].filter(e => { const r = e.getBoundingClientRect(); return r.right > innerWidth + 1 || r.left < -1; }).length;
        return { vis: R.height > 40, above: R.bottom <= q.getBoundingClientRect().top + 2, out, minFs: Math.min(...fs), chips: H.querySelectorAll('.pr28map b').length, now: H.querySelectorAll('.pr28map b.now').length, img: H.querySelector('#pr28avc img').getAttribute('src'), nm: document.querySelector('#pr28nm').textContent, hudH: Math.round(R.height),
          trail: getComputedStyle(document.querySelector('#trail')).display, sw: document.documentElement.scrollWidth <= innerWidth + 1, gh: getComputedStyle(document.querySelector('#pr28rg')).display, rl: document.querySelector('#pr28rl').textContent, how: localStorage.getItem('pr28how') }; });
      ok(hd.vis && hd.above && hd.out === 0 && hd.sw, T + 'A 上面 那 一條 蓋到 題目 或 超出 ' + JSON.stringify(hd)); ok(hd.minFs >= 18, T + 'A 上面 那 一條 字 太小 ' + hd.minFs); ok(hd.chips === 7 && hd.now === 1, T + 'A 25 題 應該 7 關 ' + hd.chips);
      ok(/rabbit/.test(hd.img) && hd.nm === 'Lulu', T + 'A 上面 的 寵物 不對 ' + hd.img + hd.nm); ok(hd.trail === 'none', T + 'A 舊 的 那 一排 圖示 還在'); ok(hd.gh === 'none' && /第一次/.test(hd.rl), T + 'A 第一次 不 應該 有 上一次 的 自己'); ok(hd.how === '1', T + 'A 開場 卡 看過 沒 記');
      /* I 做 一半 存 ➜ 重新 整理 ➜〔▶ 繼續〕*/
      for (let k = 0; k < 2; k++) { await qReady(p, k); await p.evaluate(() => window.__L34.answer(0)); await fbReady(p); await p.evaluate(() => document.querySelector('#fbgo').click()); } await qReady(p, 2);
      const sv = await p.evaluate(() => { const r = JSON.parse(localStorage.getItem(Object.keys(localStorage).filter(k => k.indexOf('l34run_review2') === 0)[0] || '-') || 'null'); return r && r.pr ? { k: r.k, tm: r.pr.tm.length, sg: r.pr.sg.length } : null; }); ok(sv && sv.tm === 2 && sv.sg === 7, T + 'I 做 一半 沒有 一起 存 ' + JSON.stringify(sv));
      await p.reload(); await p.waitForTimeout(400); /* 第一百五十次：分人存 ➜ 登入以後 0.7 秒內〔繼續〕才出現 */ await p.evaluate(() => { SCID = '40230'; }); await p.waitForFunction(() => { const b = document.querySelector('#goR'); return b && !b.hidden; }, null, { timeout: 4000 }).catch(() => 0); await p.evaluate(() => { const b = document.querySelector('#goR'); if (b && !b.hidden) b.click(); });
      try { await qReady(p, 2); const r2 = await p.evaluate(() => ({ hud: document.querySelector('#pr28hud').getBoundingClientRect().height > 40, ov: !!document.querySelector('.pr28ov'), tm: window.__L34.g.pr.tm.length, en: document.querySelector('#pr28enl').textContent })); ok(r2.hud && !r2.ov && r2.tm === 2 && /2／3/.test(r2.en), T + 'I〔▶ 繼續〕以後 外殼 不對 ' + JSON.stringify(r2)); } catch (e) { ok(0, T + 'I 重新 整理 以後〔▶ 繼續〕沒 接上'); }
      p._er.forEach(e => ok(0, T + 'A 程式 錯誤 ' + e)); await p.close(); }
    /* ── B 沒有 短文：選 寵物 ➜ 取 名字 ➜ 開始 ── */
    { const p = await mk(b, w, h, { fast: 1, pick: 1 }); await p.evaluate(() => window.__L34.startGame()); await p.waitForTimeout(400);
      const a = await p.evaluate(() => { const B = [...document.querySelectorAll('.pr28pets button')]; return { n: B.length, need: Object.keys(PR28.D.P).length, minH: Math.min(...B.map(x => x.getBoundingClientRect().height)), out: B.filter(x => { const r = x.getBoundingClientRect(); return r.right > innerWidth + 1 || r.left < -1; }).length, fs: Math.min(...B.map(x => parseFloat(getComputedStyle(x.querySelector('i')).fontSize))) }; });
      ok(a.n >= 48 && a.n === a.need, T + 'B 選 寵物 應該 48 種 ' + a.n); ok(a.minH >= 56 && a.out === 0 && a.fs >= 18, T + 'B 選 寵物 格子 太小／超出 ' + JSON.stringify(a));
      await p.click('.pr28pets button[data-k="cat"]'); await p.waitForTimeout(100); ok(await p.isDisabled('#pr28ok'), T + 'B 還 沒 取 名字 就 能 開始');
      await p.click('#pr28n button[data-n="Mimi"]'); await p.click('#pr28h button[data-h="0"]');
      const c = await p.evaluate(() => { const L = [...document.querySelectorAll('.pr28ov button')].map(x => x.getBoundingClientRect()); return { minH: Math.min(...L.map(r => r.height)), out: L.filter(r => r.right > innerWidth + 1 || r.left < -1).length, dis: document.querySelector('#pr28ok').disabled }; });
      ok(c.minH >= 56 && c.out === 0 && !c.dis, T + 'B 取 名字 頁 按鈕 太小／超出 ' + JSON.stringify(c)); await p.click('#pr28ok');
      try { await qReady(p, 0); const r = await p.evaluate(() => ({ pet: JSON.parse(localStorage.getItem('pr28pet:40230')), img: document.querySelector('#pr28avc img').getAttribute('src'), nm: document.querySelector('#pr28nm').textContent })); ok(r.pet && r.pet.k === 'cat' && r.pet.he === 0 && /cat/.test(r.img) && r.nm === 'Mimi', T + 'B 選 的 寵物 沒 記／沒 出現 ' + JSON.stringify(r)); } catch (e) { ok(0, T + 'B 選完 寵物 第 1 題 沒 出來'); }
      /* 之後 寫 了 短文 ➜ 換成 短文 裡 的 那 一隻 */
      const sw = await p.evaluate(s => { localStorage.setItem('r2my:40230', JSON.stringify(s)); const x = PR28.pet(); return x.k + x.nm; }, STORY); ok(sw === 'rabbitLulu', T + 'B 寫 了 短文 沒有 換成 短文 的 寵物 ' + sw);
      p._er.forEach(e => ok(0, T + 'B 程式 錯誤 ' + e)); await p.close(); }
    /* ── C 每 一種 題型：答對／答錯；跟 ?shell=0 比 ── */
    { const p = await mk(b, w, h, { fast: 1, story: STORY, how: 1 }), p0 = await mk(b, w, h, { fast: 1, story: STORY, t25: 1, q: '?shell=0' });
      ok(await p0.evaluate(() => !window.PR28 && !document.body.classList.contains('pr28on') && !document.querySelector('#pr28hud')), T + 'C 老師 電腦 ?shell=0 還是 有 外殼');
      const TY = await p.evaluate(() => Object.keys(QB)), kinds = {};
      const qm = pg => pg.evaluate(() => { const q = document.querySelector('#qbox'), L = [...q.querySelectorAll('button,input,.row,.qpic')].filter(e => e.offsetParent).map(e => e.getBoundingClientRect().bottom); return Math.round(Math.max(q.getBoundingClientRect().bottom - 14, ...L)); });
      for (const k of TY) for (const i of [0, 1]) { const lab = T + 'C 題型 ' + k + (i + 1) + ' ';
        for (const pg of [p, p0]) await pg.evaluate(x => { document.querySelector('#fbk').className = 'fbk'; if (window.PR28) PR28.closeAll(); window.__L34.startWith([x]); }, [k, i]);
        try { await qReady(p, 0); await qReady(p0, 0); } catch (e) { ok(0, lab + '題目 沒 出來'); continue; }
        const m1 = await qm(p), m0 = await qm(p0); ok(m1 <= h + 1 || m0 > h + 1 || m1 - m0 <= 0, lab + '題目 畫面 被 外殼 擠 出 畫面（有 外殼 ' + m1 + '、沒有 ' + m0 + '、螢幕 ' + h + '）');
        const right = i === 0; for (const pg of [p, p0]) await pg.evaluate(r => window.__L34.answer(r ? 0 : 1), right);
        try { await p.waitForSelector('#fbk.on', { timeout: 5000 }); await p0.waitForSelector('#fbk.on', { timeout: 5000 }); } catch (e) { ok(0, lab + '答案 頁 沒 出來'); continue; }
        await p.waitForTimeout(90); if (!right) { try { await fbReady(p); await fbReady(p0); } catch (e) {} }   /* 答錯頁 的 三拍 一拍 一拍 出來：兩 頁 都 演完 才 比 高度 */
        const fm = pg => pg.evaluate(() => { const g = document.querySelector('#fbgo').getBoundingClientRect(), c = document.querySelector('#pr28rc'), cr = c && c.getBoundingClientRect(), bb = document.querySelector('#pr28rb'), br = bb && bb.getBoundingClientRect(), ad = document.querySelector('#pr28add');
          return { cls: document.querySelector('#fbk').className, top: !!document.querySelector('#fbi .pr28top'), go: Math.round(g.bottom), goTop: g.top, pet: cr ? { in: cr.left >= -1 && cr.right <= innerWidth + 1 && cr.top >= -1, hit: !(cr.bottom <= g.top || cr.top >= g.bottom || cr.right <= g.left || cr.left >= g.right), w: cr.width } : null,
            bub: br ? { on: bb.classList.contains('on'), in: br.left >= -1 && br.right <= innerWidth + 1 && br.top >= -1, t: bb.textContent } : null, add: ad ? ad.textContent : '', adFs: ad ? parseFloat(getComputedStyle(ad).fontSize) : 0, last: window.PR28 ? PR28.last : '', wout: [...document.querySelectorAll('#fbi .w')].filter(x => { const r = x.getBoundingClientRect(); return r.right > innerWidth + 1 || r.left < -1; }).length,
            w3: !!document.querySelector('#fbi .fbmy,#fbi .w3,#fbi [class*=w3]'), rp2: !!document.querySelector('#fbi .rp2') }; });
        const f1 = await fm(p), f0 = await fm(p0);
        if (right) { ok(/good/.test(f1.cls) && f1.top && f1.pet && f1.pet.in && !f1.pet.hit && f1.pet.w >= 80, lab + '答對 頁 沒有 寵物／超出／蓋 住〔下一題〕' + JSON.stringify(f1.pet)); ok(f1.bub && f1.bub.on && f1.bub.in && f1.bub.t.length > 3, lab + '答對 寵物 沒有 說話／超出 ' + JSON.stringify(f1.bub));
          ok(/＋\d/.test(f1.add) && f1.adFs >= 20, lab + '答對 沒有 ⭐ ＋分 ' + f1.add); ok(f1.wout === 0, lab + '答對 頁 句子 超出'); ok(f1.go <= h + 1 || f0.go > h + 1, lab + '答對 頁〔下一題〕被 擠 出 畫面（' + f1.go + '、舊版 ' + f0.go + '）'); kinds[f1.last] = (kinds[f1.last] || 0) + 1; }
        else { ok(/bad/.test(f1.cls) && !f1.top && !f1.pet, lab + '答錯 頁 不 應該 有 寵物 特效'); ok(f1.go === f0.go && f1.rp2 === f0.rp2 && f1.w3 === f0.w3 && f1.wout === 0, lab + '答錯 綠底頁 跟 舊版 不 一樣 ' + JSON.stringify([f1.go, f0.go, f1.rp2, f0.rp2])); } }
      if (w === VPS[0][0]) ['like', 'can', 'col', 'name', 'have'].forEach(x => ok(kinds[x] > 0, T + 'C 寵物 沒有 做 過「' + x + '」的 動作 ' + JSON.stringify(kinds)));
      p._er.concat(p0._er).forEach(e => ok(0, T + 'C 程式 錯誤 ' + e)); await p.close(); await p0.close(); }
    /* ── D 25 題 全對 ➜ 第 2 次 10 題 ➜ 第 3 次 ── */
    { const p = await mk(b, w, h, { fast: 1, story: STORY, how: 1 }); await p.evaluate(() => window.__L34.startGame()); const gd = [];
      const fin = await run(p, T + 'D', () => true, async (k, ph) => { const s = await p.evaluate(() => { const g = window.__L34.g; return { gd: PR28.guard(g.k), badge: !document.querySelector('#pr28gd').hidden, add: g.pr.add, pgd: g.pr.gd, st: g.st, chip: !!document.querySelector('.pr28map b.now.gd'), ad: (document.querySelector('#pr28add') || {}).textContent || '' }; });
        if (ph === 'q') { ok(s.gd === s.badge && s.gd === s.chip, T + 'D 第 ' + (k + 1) + ' 題 守關 標示 不對 ' + JSON.stringify(s)); if (s.gd) gd.push(k); }
        else ok(s.add === (s.st >= 3 ? 8 : 4) * (s.gd ? 2 : 1) && (!!s.pgd === s.gd) && (!s.gd || /✖2/.test(s.ad)), T + 'D 第 ' + (k + 1) + ' 題 ⭐ 加分 不對 ' + JSON.stringify(s)); });
      if (fin) { ok(gd.join() === '3,7,10,13,17,21,24', T + 'D 守關 題 位置 ' + gd.join());
        const e = await p.evaluate(() => { const g = window.__L34.g, x = document.querySelector('#pr28end'), bk = PR28.book(PR28.pet()), R = x.getBoundingClientRect(), ag = document.querySelector('#again'); return { log: PR28.log.join(','), n1: document.querySelector('#pr28n1').textContent, n2: document.querySelector('#pr28n2').textContent, n3: document.querySelector('#pr28n3').textContent, sc: g.sc, got: g.pr.got.length, loot: x.querySelectorAll('.pr28loot .pr28it').length, own: Object.keys(bk.it).length, worn: Object.keys(bk.w).length, runs: bk.n,
          out: [...x.querySelectorAll('*')].filter(el => { const r = el.getBoundingClientRect(); return r.width && (r.right > innerWidth + 1 || r.left < -1); }).length, fs: Math.min(...[...x.querySelectorAll('div,button,span,b')].filter(el => el.textContent.trim() && !el.children.length && !el.closest('.pr28c')).map(el => parseFloat(getComputedStyle(el).fontSize))), albH: document.querySelector('#pr28alb').getBoundingClientRect().height, again: !ag.disabled, sent: window.__SENT.length, raw: window.__SENT[0] && window.__SENT[0].raw, set: window.__SENT[0] && window.__SENT[0].set, qs: window.__SENT[0] && window.__SENT[0].qs.length, gh: !!localStorage.getItem('pr28gh:40230:25'), note: /不 算進 100 分/.test(x.textContent), cmp: document.querySelector('#pr28cmp').textContent, sw: document.documentElement.scrollWidth <= innerWidth + 1 }; });
        const L = e.log.split(','); ok(L.filter(x => x === 'fx').length === 8, T + 'D 🔥 大招 應該 8 次 ' + e.log); ok(L.filter(x => /^ch[01]$/.test(x)).length === 7 && L.indexOf('ch3') >= 0, T + 'D 🎁 寶箱 應該 7 關＋👑 傳說 ' + e.log);
        ok(e.n1 === '25' && e.n2 === '25' && +e.n3 === e.sc && e.sc === 4 * 2 + 8 * 23 + 8 * 7 /* 守關 題 第 4、8、11、14、18、22、25 題 都 在 連對 ≧3 以後 ＝ 各 多 8 */, T + 'D 結束 頁 三 個 數字 ' + JSON.stringify([e.n1, e.n2, e.n3, e.sc])); ok(e.got === 8 && e.loot === 8 && e.own >= 1 && e.worn >= 1 && e.runs === 1, T + 'D 收集品 沒 進 收集冊 ' + JSON.stringify(e));
        ok(e.out === 0 && e.sw && e.fs >= 18 && e.albH >= 56, T + 'D 結束 頁 超出／字 太小 ' + JSON.stringify([e.out, e.fs, e.albH])); ok(e.again, T + 'D 全對 不能 再 玩'); ok(e.sent === 1 && e.raw === 100 && e.set === 'g4gm_r2-x25' && e.qs === 25, T + 'D 成績 送出 不對 ' + JSON.stringify([e.sent, e.raw, e.set, e.qs])); ok(e.gh && e.note && /第一次/.test(e.cmp), T + 'D 上一次 的 自己 沒 存／沒有「不 算進 100 分」');
        /* 📖 收集冊 */
        await p.click('#pr28alb'); await p.waitForTimeout(150);
        const al = await p.evaluate(() => { const o = document.querySelector('.pr28ov'), I = [...o.querySelectorAll('.pr28it')], own = I.filter(x => !x.classList.contains('no')), on0 = o.querySelectorAll('.pr28it.on').length; const t = own.find(x => x.classList.contains('on')); t.click(); const on1 = document.querySelectorAll('.pr28ov .pr28it.on').length; document.querySelector('.pr28ov .pr28it[data-it="' + t.getAttribute('data-it') + '"]').click();
          const I2 = [...document.querySelectorAll('.pr28ov .pr28it')]; return { n: I.length, cats: o.querySelectorAll('.pr28cat').length, own: own.length, on0, on1, on2: document.querySelectorAll('.pr28ov .pr28it.on').length, minH: Math.min(...I2.map(x => x.getBoundingClientRect().height)), out: I2.filter(x => { const r = x.getBoundingClientRect(); return r.right > innerWidth + 1 || r.left < -1; }).length, fs: Math.min(...I2.map(x => parseFloat(getComputedStyle(x).fontSize))), rar: [1, 2, 3, 4].map(r => PR28.IT.filter(x => x.r === r).length).join(), cnt: document.querySelector('#pr28cnt').textContent, cred: /照片/.test(o.textContent), xh: document.querySelector('#pr28alx').getBoundingClientRect().height }; });
        ok(al.n === 48 && al.cats === 8 && al.rar === '16,16,8,8', T + 'D 收集冊 應該 48 種 8 類 ' + JSON.stringify(al)); ok(al.on1 === al.on0 - 1 && al.on2 === al.on0, T + 'D 收集冊 點 一下 沒有 戴上／拿下'); ok(al.minH >= 56 && al.out === 0 && al.fs >= 18 && al.xh >= 56 && al.cred, T + 'D 收集冊 格子 太小／超出 ' + JSON.stringify(al));
        await p.click('#pr28alx'); ok(!(await p.$('.pr28ov')), T + 'D 收集冊 關 不掉');
        /* 第 2 次 ＝ 10 題（5 關）；錯 1 題 */
        await p.evaluate(() => { PR28.log.length = 0; document.querySelector('#again').click(); });
        try { await qReady(p, 0); } catch (e) { ok(0, T + 'D 第 2 次 沒 開始'); }
        const r2 = await p.evaluate(() => ({ n: window.__L34.g.Q.length, rn: window.__L34.g.rn, sg: window.__L34.g.pr.sg.length, chips: document.querySelectorAll('.pr28map b').length, gh: getComputedStyle(document.querySelector('#pr28rg')).display })); ok(r2.n === 10 && r2.rn === 2 && r2.sg === 5 && r2.chips === 5 && r2.gh === 'none', T + 'D 第 2 次 應該 10 題 5 關 ' + JSON.stringify(r2));
        if (await run(p, T + 'D2', k => k !== 4)) { const e2 = await p.evaluate(() => ({ nm: window.__SENT[1] && window.__SENT[1].name, qs: window.__SENT[1] && window.__SENT[1].qs.length, raw: window.__SENT[1] && window.__SENT[1].raw, log: PR28.log.join(','), wl: document.querySelectorAll('#wl div').length, l3: document.querySelectorAll('#end .l3d').length, ag: document.querySelector('#again').disabled, head: !!document.querySelector('#end .rndh'), n1: document.querySelector('#pr28n1').textContent }));
          ok(/第 2 次 10 題/.test(e2.nm || '') && e2.qs === 10 && e2.raw === 90, T + 'D 第 2 次 成績 ' + JSON.stringify(e2)); ok(e2.log.split(',').filter(x => /^ch[01]$/.test(x)).length === 4 && e2.log.indexOf('ch2') >= 0, T + 'D 第 2 次 寶箱（4 關 全對＋🏆 9 成）' + e2.log); ok(e2.wl === 1 && e2.l3 >= 1 && e2.ag && e2.head && e2.n1 === '9', T + 'D 第 2 次 錯題 聽 3 次／上一次 ➜ 這一次 不見了 ' + JSON.stringify(e2));
          await p.evaluate(() => { window.__L3FAST = 1; }); await p.waitForFunction(() => !document.querySelector('#again').disabled, null, { timeout: 60000 }).catch(() => {}); ok(!(await p.isDisabled('#again')), T + 'D 錯題 聽完 還是 不能 再 玩');
          await p.evaluate(() => document.querySelector('#again').click()); try { await qReady(p, 0); const r3 = await p.evaluate(() => ({ n: window.__L34.g.Q.length, gh: getComputedStyle(document.querySelector('#pr28rg')).display, rl: document.querySelector('#pr28rl').textContent })); ok(r3.n === 10 && r3.gh !== 'none' && /上一次 的 自己/.test(r3.rl), T + 'D 第 3 次 沒有 跟 上一次 的 自己 賽跑 ' + JSON.stringify(r3)); } catch (e) { ok(0, T + 'D 第 3 次 沒 開始'); } } }
      p._er.forEach(e => ok(0, T + 'D 程式 錯誤 ' + e)); await p.close(); }
    /* ── E 不 快轉：🔥 大招 點 一下 跳過；🎁 寶箱 真的 點 3 下 ── */
    { const p = await mk(b, w, h, { story: STORY, how: 1 }); await p.evaluate(() => window.__L34.startWith([['V', 0], ['B', 1], ['C', 2]]));
      for (let k = 0; k < 3; k++) { try { await qReady(p, k); } catch (e) { ok(0, T + 'E 第 ' + (k + 1) + ' 題 沒 出來'); break; } await p.evaluate(() => window.__L34.answer(0)); try { await fbReady(p); } catch (e) { ok(0, T + 'E 答案 頁 卡住'); break; } await p.evaluate(() => document.querySelector('#fbgo').click()); }
      const fx = await p.waitForSelector('#pr28fxh canvas', { timeout: 3000 }).catch(() => null); ok(fx, T + 'E 連對 3 題 沒有 大招');
      if (fx) { const f = await p.evaluate(() => { const o = document.querySelector('.pr28ov'), c = document.querySelector('#pr28fxh').getBoundingClientRect(); return { t: o.querySelector('h2').textContent, in: c.bottom <= innerHeight + 1 && c.right <= innerWidth + 1 && c.top >= 0, skip: /跳過/.test(o.textContent) }; }); ok(/連對 3 題/.test(f.t) && /Lulu/.test(f.t) && f.in && f.skip, T + 'E 大招 畫面 ' + JSON.stringify(f)); const t0 = Date.now(); await p.click('.pr28ov', { position: { x: 20, y: 20 } }); }
      const ch = await p.waitForSelector('#pr28ch', { timeout: 3000 }).catch(() => null); ok(ch, T + 'E 一關 全對 沒有 寶箱（或 大招 點 了 沒 跳過）');
      if (ch) { const c0 = await p.evaluate(() => { const r = document.querySelector('#pr28ch').getBoundingClientRect(); return { h: r.height, in: r.bottom <= innerHeight + 1 && r.top >= 0, t: document.querySelector('.pr28ov').textContent }; }); ok(c0.h >= 120 && c0.in && /點 3 下/.test(c0.t), T + 'E 寶箱 畫面 ' + JSON.stringify(c0));
        await p.click('#pr28ch', { force: true }); await p.click('#pr28ch', { force: true }); ok(await p.$('#pr28ch') && await p.evaluate(() => document.querySelectorAll('.pr28taps i.on').length === 2), T + 'E 點 2 下 就 開 了／燈 沒 亮'); await p.click('#pr28ch', { force: true }); await p.waitForTimeout(150);
        const g = await p.evaluate(() => { const o = document.querySelector('.pr28ov'), nb = document.querySelector('#pr28chn'), r = nb && nb.getBoundingClientRect(); return nb ? { t: o.textContent, h: r.height, in: r.bottom <= innerHeight + 1, rar: !!o.querySelector('.pr28rar'), card: !!o.querySelector('.pr28c img'), sw: document.documentElement.scrollWidth <= innerWidth + 1 } : null; });
        ok(g && /得到 了/.test(g.t) && /新 的 收集品|升到|滿 5 星/.test(g.t) && g.rar && g.card && g.h >= 56 && g.in && g.sw, T + 'E 開 寶箱 以後 的 畫面 ' + JSON.stringify(g)); if (g) await p.click('#pr28chn'); }
      await p.waitForSelector('#end.on', { timeout: 4000 }).catch(() => ok(0, T + 'E 寶箱 以後 沒 到 結束 頁')); p._er.forEach(e => ok(0, T + 'E 程式 錯誤 ' + e)); await p.close(); }
    /* ── F 成績：有 外殼 vs ?shell=0，同 一組 題目、同 樣 的 對錯 ➜ 送出 的 內容 一樣 ── */
    { const R = []; for (const q of ['', '?shell=0']) { const p = await mk(b, w, h, { fast: 1, story: STORY, how: 1, t25: 1, seed: 20261218, q }); await p.evaluate(() => window.__L34.startGame());
        await run(p, T + 'F' + q, k => k % 4 !== 0); R.push(await p.evaluate(() => { const s = window.__SENT[0] || {}; return JSON.stringify({ n: window.__SENT.length, set: s.set, name: s.name, m: s.m, raw: s.raw, fix: s.fix, src: s.src, id: s.id, qs: (s.qs || []).map(x => [x[0], x[1], x[5]]), Q: window.__L34.g.Q, ok: window.__L34.g.ok, wrong: window.__L34.g.wrong, wl: document.querySelectorAll('#wl div').length, shell: !!window.PR28 }); })); p._er.forEach(e => ok(0, T + 'F 程式 錯誤 ' + e)); await p.close(); }
      const A = JSON.parse(R[0]), B = JSON.parse(R[1]); ok(A.shell && !B.shell, T + 'F 兩 頁 應該 一個 有 外殼 一個 沒有'); delete A.shell; delete B.shell; ok(A.n === 1 && A.qs.length === 25 && A.raw === 72 && A.wl === 7, T + 'F 有 外殼 的 成績 ' + JSON.stringify([A.n, A.qs.length, A.raw, A.wl])); ok(JSON.stringify(A) === JSON.stringify(B), T + 'F 成績 內容 跟 舊版 不 一樣\n   新 ' + JSON.stringify(A).slice(0, 300) + '\n   舊 ' + JSON.stringify(B).slice(0, 300)); }
    /* 沒有 登入 過 老師看板 的 平板 ?shell=0 沒 用 */
    { const p = await mk(b, w, h, { fast: 1, q: '?shell=0' }); ok(await p.evaluate(() => !!window.PR28 && document.body.classList.contains('pr28on')), T + 'F 學生 平板 ?shell=0 不 應該 關掉 外殼'); await p.close(); }
    /* ── G ⚡ 現場任務 ?live= ── */
    { const p = await mk(b, w, h, { fast: 1, story: STORY, how: 1, live: 1, q: '?live=0402' });
      try { await qReady(p, 0); const a = await p.evaluate(() => ({ live: window.__L34.g.live, hud: document.querySelector('#pr28hud').getBoundingClientRect().height > 40, n: window.__L34.g.Q.length })); ok(a.live === 1 && a.hud && a.n === 25, T + 'G 現場任務 沒有 外殼 ' + JSON.stringify(a));
        for (let k = 0; k < 4; k++) { await qReady(p, k); await p.evaluate(() => window.__L34.answer(0)); await fbReady(p); await p.evaluate(() => document.querySelector('#fbgo').click()); }
        await p.waitForTimeout(120); const c = await p.evaluate(() => { const L = window.__LSET.filter(x => /crp\/40230/.test(x[0])), last = L[L.length - 1]; return { n: L.length, last: last && last[1], sc: window.__L34.g.sc }; });
        ok(c.n >= 4 && c.last && c.last.n === 4 && c.last.ok === 4 && c.last.s === 100 && c.last.gp === c.sc, T + 'G 現場 進度 沒 送／積分 不 一致 ' + JSON.stringify(c));
        const x = await p.evaluate(() => { const r = window.xForce(); return { r, ov: !!document.querySelector('.pr28ov'), msg: document.querySelector('#lmsg.on') && document.querySelector('#lmsg').textContent, sent: window.__SENT.length, qs: window.__SENT[0] && window.__SENT[0].qs.length }; });
        ok(x.r && !x.ov && /時間 到/.test(x.msg || '') && x.sent === 1 && x.qs === 4, T + 'G 時間 到：答 幾題 送 幾題 ' + JSON.stringify(x)); } catch (e) { ok(0, T + 'G 現場任務 第 1 題 沒 出來 ' + e.message.slice(0, 80)); }
      p._er.forEach(e => ok(0, T + 'G 程式 錯誤 ' + e)); await p.close(); }
  }
  await b.close();
  /* ── H 🎤 說 的 題目 真的 走 錄音（Chromium 假 麥克風；不 快轉）── */
  { const b2 = await chromium.launch({ args: ['--allow-file-access-from-files', '--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', '--autoplay-policy=no-user-gesture-required'] });
    const ctx = await b2.newContext({ viewport: { width: 1180, height: 820 }, permissions: ['microphone'] }).catch(() => b2.newContext({ viewport: { width: 1180, height: 820 } })), p = await ctx.newPage(); const er = []; p.on('pageerror', e => er.push(e.message));
    await p.route('**/*', r => /^file:/.test(r.request().url()) ? r.continue() : r.abort());
    await p.addInitScript(s => { window.__R2OPEN = 1; window.__SCORE_TEST_OFF = 1; localStorage.setItem('r2my:last', JSON.stringify(s)); localStorage.setItem('pr28how', '1'); HTMLMediaElement.prototype.play = function () { const a = this; setTimeout(() => a.onended && a.onended(), 20); return Promise.resolve(); }; }, STORY);
    await p.goto(U); await p.waitForTimeout(350); await p.evaluate(() => window.__L34.startWith([['S', 0]])); await p.waitForTimeout(500);
    const s0 = await p.evaluate(() => ({ btn: !!document.querySelector('#spkR'), opts: document.querySelectorAll('#qbox .opts button').length, sup: !!(window.REC && REC.supported()), hud: !!document.querySelector('#pr28hud') })); ok(s0.btn && !s0.opts && s0.sup && s0.hud, 'H 🎤 題 沒有〔按 我 開始 說〕（變成 選 一句）' + JSON.stringify(s0));
    if (s0.btn) { await p.click('#spkR'); const rec = await p.waitForFunction(() => /說 完 了/.test(document.querySelector('#spkR').textContent), null, { timeout: 8000 }).then(() => 1, () => 0); ok(rec, 'H 麥克風 沒有 開始 錄（' + await p.evaluate(() => document.querySelector('#spkM').textContent) + '）');
      if (rec) { await p.waitForTimeout(1500); await p.evaluate(() => { const b = document.querySelector('#spkR'); if (b && /說 完 了/.test(b.textContent)) b.click(); });
        const end = await p.waitForFunction(() => document.querySelector('#fbk.on') || /再 說 一次/.test((document.querySelector('#spkR') || {}).textContent || ''), null, { timeout: 15000 }).then(() => 1, () => 0); ok(end, 'H 錄 完 沒有 打 分數');
        const r = await p.evaluate(() => ({ my: window.__L34.g.my, fb: (document.querySelector('#fbk') || {}).className, m: (document.querySelector('#spkM') || {}).textContent })); ok(/🎤 \d+ 分/.test(r.my || '') || /沒有 聽到 聲音/.test(r.m || ''), 'H 錄音 沒有 走 真的 計分 ' + JSON.stringify(r)); } }
    er.forEach(e => ok(0, 'H 程式 錯誤 ' + e)); await b2.close(); }
  console.log('review2 _verify_128 量測 ' + n + ' 項，' + bad + ' 個 失敗'); process.exit(bad ? 1 : 0);
})();
