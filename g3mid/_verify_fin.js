/* g3mid/_verify_fin.js — 2026-11-26 第六十五次 量測：🏁 期末 25 題 闖關（三年級 g3mid/fin.html、四年級 midterm/fin.html）。只 印 失敗 項。
 *   node g3mid/_verify_fin.js          （GR=3 或 GR=4 只 量 一個 年級；VP=1024 只 量 一種 螢幕）
 * 假 的 成績 伺服器（不送 真的 成績表）、不連 Firebase。
 * 量：沒 登入 ＝ 登入 頁 大字；封面（大字、按鈕 ≧ 72px、不 超出）；按〔▶ 開始〕＝ 題庫 F、25 題、🔓 解碼 8 題（第 3 課 一半、第 4 課 一半）、類似 約 30%、每 一關 都 有；
 *     每 一關 第 1 題 畫得 出來（不 超出 螢幕、字 夠 大、圖 在）、時間 到 ＝ 綠底 答錯頁（逐字 中文、整句 中文、放得下）；
 *     秒懂 動畫 用 期末 自己 的（RVDF，不是 期中 的）；做完 送 成績 g3gm_g3f-f25／g4gm_g4f-f25；回去 ＝ 期末 封面（🏆 最高）；沒有 JS 錯誤 */
const { chromium } = require('playwright'), path = require('path');
const ROOT = path.join(__dirname, '..'), E = []; let n = 0;
const GRS = process.env.GR ? [+process.env.GR] : [3, 4], VPS = [[1024, 768], [820, 1180], [1920, 1080]].filter(v => !process.env.VP || v[0] === +process.env.VP);
(async () => {
  const br = await chromium.launch();
  for (const gr of GRS) for (const vp of VPS) {
    const site = gr === 3 ? 'g3mid' : 'midterm', tag = gr + '年級 ' + vp.join('×'), id = gr === 3 ? '30401' : '40201', sent = [];
    for (const login of [0, 1]) {
      const ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] } });
      await ctx.route(/^https?:\/\//, r => r.abort());
      await ctx.route(/script\.test/, r => { const b = r.request().postData() || ''; if (b) sent.push(b); r.fulfill({ contentType: 'application/json', body: '{"ok":true,"dup":[]}' }); });
      await ctx.addInitScript(([id, login]) => { Object.defineProperty(window, 'SCORE_URL', { get: () => 'https://script.test/exec', set: () => {} });
        Object.assign(window, { __NOUNLOCK: 1, __NODFXI: 1, __NOSNH: 1, __NOGO: 1, __NOTUT: 1, __NORVA: 1, __NOMEM: 1, __NOWHEEL: 1, __NOLIFE: 1, __FBWDG: 400, __WRVFAST: 1, __RD: 1 });
        HTMLMediaElement.prototype.play = function () { const a = this; setTimeout(() => a.onended && a.onended(), 40); return Promise.resolve(); };
        try { localStorage.setItem('g3m_war', 'b1'); localStorage.setItem('t25ok', String(Date.now() + 864e5)); } catch (e) {}   /* 第六十六次：學生 網址 收起來 ➜ 量 老師 專用 tfin.html */
        if (login) { localStorage.setItem('score_last', '"' + id + '"'); localStorage.setItem('score_id_g' + id[0], '"' + id + '"'); localStorage.setItem('score_act', String(Date.now())); sessionStorage.setItem('sc_ok', id); } }, [id, login]);
      const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
      await p.goto('file://' + path.join(ROOT, site, 'tfin.html')); await p.waitForTimeout(900);
      if (!login) {
        n++; const l = await p.evaluate(() => { const b = document.querySelector('.sclog'); return b ? b.textContent : ''; });
        if (!/期末 25 題 闖關/.test(l) || !/老師依課本、習作自己設計的期末複習練習題。/.test(l)) E.push(tag + ' 沒 登入：登入 頁 最上面 沒有 期末 的 大字：' + l.slice(0, 60));
      } else {
        n++; const c = await p.evaluate(() => { const o = document.getElementById('hm25'), w = o && o.querySelector('.hmw'), r = w && w.getBoundingClientRect(), g = document.getElementById('hmgo');
          return { on: !!o && !o.hidden, t: o ? o.querySelector('.hmt').textContent : '', s: o ? o.querySelector('.hms').textContent : '', fs: o ? parseFloat(getComputedStyle(o.querySelector('.hms')).fontSize) : 0,
            in: !!r && r.bottom <= innerHeight + 1 && r.top >= -1, g: g ? g.getBoundingClientRect().height : 0, ox: document.documentElement.scrollWidth - innerWidth }; });
        if (!c.on || !/🏁 .年級 期末 25 題 闖關/.test(c.t) || c.s !== '老師依課本、習作自己設計的期末複習練習題。' || c.fs < 28 || !c.in || !(c.g >= 72) || c.ox > 1) E.push(tag + ' 封面 不對 ' + JSON.stringify(c));
        await p.evaluate(() => document.querySelectorAll('.scfull').forEach(x => x.remove()));
        await p.click('#hmgo', { force: true }); await p.waitForTimeout(600);
        n++; const r = await p.evaluate(() => { const L = R.qs || R.gs.map((g, k) => (g.id === 'dc' ? XBX().dc : XBX()[g.id])[R.idx[k]]), lv = R.lvOf, ids = (LVS || []).map(g => g.id);
          return { bk: R.bk, x: R.x, n: L.length, sim: L.filter(q => q && q.sim).length, dc: lv.filter(v => v === 0).length, u: L.filter((q, k) => lv[k] === 0).map(q => q.u), ids, used: [...new Set(lv)].length }; });
        const halves = r.u.slice(0, 4).every(u => u === 3) && r.u.slice(4).every(u => u === 4);
        if (r.bk !== 'F' || r.x !== 25 || r.n !== 25 || r.dc !== 8 || !halves || r.sim < 5 || r.sim > 10 || r.used !== r.ids.length) E.push(tag + ' 開始 ＝ 題庫 F 25 題（解碼 8：第 3 課 4＋第 4 課 4、類似 約 30%、每 一關 都 有）不對 ' + JSON.stringify(r));
        /* 秒懂 動畫 ＝ 期末 自己 的 */
        n++; const rv = await p.evaluate(() => (LVS || []).map(g => g.id).filter(id => !RVDF[id] || (RVD[id] && RVDF[id].sc[0].en === RVD[id].sc[0].en && RVDF[id].sc[0].h === RVD[id].sc[0].h)));
        if (rv.length) E.push(tag + ' 這 幾關 沒有 期末 自己 的 秒懂 動畫：' + rv.join('、'));
        /* 每 一關 第 1 題：畫面 ＋ 答錯頁 */
        const firsts = await p.evaluate(() => { const o = []; R.lvOf.forEach((lv, k) => { if (!o.some(x => x[0] === lv)) o.push([lv, k]); }); return o; });
        for (const [lv, k] of firsts) {
          const gid = await p.evaluate(([lv, k]) => { decClose && decClose(); if (typeof clr === 'function') clr(); if (typeof stopSay === 'function') stopSay(); R.lock = false;   /* 上一關 答錯頁 的 計時 先 清掉（不然 會 自己 跳 下一題）*/
            $('#fb') && $('#fb').classList.remove('on'); var W = document.getElementById('wf'); if (W) W.classList.remove('on');
            if (R.gs) { R.k = k; R.lv = -1; R.g = R.gs[k]; if (typeof show === 'function') show(); } else { R.k = k - 1; R.lv = -1; R.dcu = R.qs[k].u; next(); }
            return (LVS[lv] || {}).id; }, [lv, k]);
          await p.waitForTimeout(gid === 'q2' ? 1600 : 900);
          if (gid === 'm8') { await p.waitForTimeout(1400); await p.evaluate(() => { const g = document.getElementById('rdgo'); if (g && !g.disabled) g.click(); }); await p.waitForTimeout(700); }   /* 短文 偵探：先 讀（__RD 1 秒）➜〔▶ 開始 回答〕*/
          n++; const s = await p.evaluate(gid => { const st = document.getElementById('stage') || document.getElementById('app'), q = R.q || (R.gs && (R.gs[R.k].id === 'dc' ? XBX().dc : XBX()[R.gs[R.k].id])[R.idx[R.k]]);
            const over = [...st.querySelectorAll('button,b,.cap,.crt,.ore,.slot,.qb,.bub,.pc')].filter(e => { const b = e.getBoundingClientRect(); return b.width && (b.right > innerWidth + 2 || b.left < -2); }).length;
            const small = [...st.querySelectorAll('button')].filter(e => { const b = e.getBoundingClientRect(); return b.width && b.height && (b.height < 44 || b.width < 44); }).length;
            const ck = { q6: () => !!st.querySelector('.p6 svg, .p6') && /Spell the word/.test(st.textContent), q10: () => st.querySelectorAll('.crt').length === 3 && /^[A-Z]{3}$/.test(st.querySelector('.crt b').textContent),
              q3: () => st.querySelectorAll('.cap').length === 4 && [...st.querySelectorAll('.cap .cw')].every(c => c.innerHTML.length > 1), q1: () => st.querySelectorAll('button').length >= 4,
              q4: () => st.querySelectorAll('.ore').length === 3, q2: () => st.querySelectorAll('.q2svg, .q2sc').length >= 3, dc: () => /Lesson|Christmas|Halloween/.test(st.textContent),
              m3: () => st.querySelectorAll('.pc').length === 3 && [...st.querySelectorAll('.pc .pj')].every(x => x.textContent), m11: () => !!st.querySelector('.pc .pj'), m8: () => !!st.querySelector('.pq'), m5: () => st.querySelectorAll('.tg button').length === 4 };
            return { ok: ck[gid] ? ck[gid]() : true, over, small, ox: document.documentElement.scrollWidth - innerWidth, txt: st.textContent.slice(0, 50), en: q && (q.en || q.ae || q.say) }; }, gid);
          if (!s.ok || s.over || s.ox > 1) E.push(tag + ' 第 ' + (lv + 1) + ' 關 ' + gid + ' 畫面 不對 ' + JSON.stringify(s));
          if (s.small) E.push(tag + ' 第 ' + (lv + 1) + ' 關 ' + gid + ' 有 ' + s.small + ' 個 按鈕 小於 44px');
          /* 時間 到 ＝ 答錯頁 */
          await p.evaluate(() => { try { if (typeof miss === 'function' && !R.gs) miss(null); else if (typeof tOut === 'function') tOut(); else if (typeof pick === 'function') pick(-1); } catch (e) { window.__ERR = e.message; } });
          await p.waitForTimeout(gid === 'm8' ? 3600 : 700);   /* 短文 偵探 答錯 ＝ 先 原文 那一句 綠底 唸 一次 才 換 答錯頁 */
          n++; const f = await p.evaluate(() => { const x = document.getElementById('fbx') || document.getElementById('wbox'), on = x && (x.closest('.on') || (x.offsetParent !== null)), g = x && x.querySelector('#gls, .gls, .gl'), tr = x && x.querySelector('.tr, .wz, .fz');
            const r = x && x.getBoundingClientRect(), b = g && g.querySelector('b'); return { on: !!on, gl: g ? [...g.querySelectorAll('i')].filter(i => i.textContent.trim()).length : -1, tr: tr ? tr.textContent : '', ef: x ? !!x.querySelector('.ef .efc.ok,.ef .efr') : false, fs: b ? parseFloat(getComputedStyle(b).fontSize) : 0, fit: r ? r.bottom <= innerHeight + 2 : false, err: window.__ERR || '' }; });
          if (!f.on || f.err) E.push(tag + ' 第 ' + (lv + 1) + ' 關 ' + gid + ' 時間 到 沒有 答錯頁 ' + JSON.stringify(f));
          else { if (!f.ef && !/[一-鿿]/.test(f.tr))   /* 第一百五十次 第 9 點：字首音新版面沒有整句，那個字下面有中文（下面一行會量）*/ E.push(tag + ' 第 ' + (lv + 1) + ' 關 ' + gid + ' 答錯頁 沒有 整句 中文 ' + JSON.stringify(f));
            if (gid !== 'q10' && gid !== 'q5' && gid !== 'q4' && f.gl === 0) E.push(tag + ' 第 ' + (lv + 1) + ' 關 ' + gid + ' 答錯頁 英文 字 下面 沒有 中文');
            if (f.fs && f.fs < 24) E.push(tag + ' 第 ' + (lv + 1) + ' 關 ' + gid + ' 答錯頁 英文 字 太 小 ' + f.fs); }
          await p.evaluate(() => { try { stopSay && stopSay(); } catch (e) {} });
        }
        /* 做完：送 期末 成績 */
        await p.evaluate(() => { decClose && decClose(); R.Q = []; for (let i = 0; i < 25; i++) R.Q.push([1, 0, 3, 0, .5, 0]); R.sent = 0; if (typeof endX === 'function') { R.score = 100; R.res = R.qs.map(() => 1); R.wrong = []; endX(); } else { R.sc = 100; R.W = []; R.k = R.idx.length; finX(); } });
        await p.waitForTimeout(1800);
        n++; const S = decodeURIComponent(sent.join('\n')); if (!new RegExp(gr === 3 ? 'g3gm_g3f-f25' : 'g4gm_g4f-f25').test(S)) E.push(tag + ' 做完 沒有 送 期末 成績：' + S.slice(0, 160));
        await p.evaluate(() => (typeof lobby === 'function' ? lobby : hub)()); await p.waitForTimeout(300);
        n++; if (!(await p.evaluate(() => !document.getElementById('hm25').hidden && /期末/.test(document.getElementById('hm25').textContent) && /最高/.test(document.getElementById('hm25').textContent)))) E.push(tag + ' 做完 回去 不是 期末 封面（或 沒有 🏆 最高）');
      }
      n++; if (errs.length) E.push(tag + (login ? '' : ' 沒登入') + ' JS 錯誤：' + [...new Set(errs)].slice(0, 3).join(' | '));
      await ctx.close();
    }
  }
  /* 第六十六次：學生、家長 的 fin.html ＝「老師 正在 檢查 題目」；總首頁、在家複習 的 按鈕 收起來 */
  /* 2026-12-08：第七十二次 老師 同意 上架（score/_cfin.js HOLD false）➜ 照 現在 的 開關 量：收著 ＝ 審核 頁、打開 ＝ 真的 闖關 */
  { const fs = require('fs'), HOLD = require('../score/_cfin.js').HOLD || {}; for (const [f, g] of [['g3mid/fin.html', 3], ['midterm/fin.html', 4]]) { n++; const h = fs.readFileSync(path.join(ROOT, f), 'utf8'), held = /老師 正在 檢查 題目/.test(h) && !/FIN25/.test(h); if (held !== !!HOLD[g]) E.push(f + ' 學生 網址 跟 開關 不一樣（HOLD ' + !!HOLD[g] + '）'); }
    for (const [f, gs] of [['index.html', [3, 4]], ['g3-review/index.html', [3]], ['g4-review/index.html', [4]]]) { const h = fs.readFileSync(path.join(ROOT, f), 'utf8'); gs.forEach(g => { n++; if (new RegExp('\\.cfin' + g + '\\{display:none!important\\}').test(h) !== !!HOLD[g]) E.push(f + ' ' + g + ' 年級 期末 按鈕 跟 開關 不一樣'); }); } }
  await br.close();
  E.forEach(e => console.log('✗ ' + e)); console.log((E.length ? '❌' : '✅') + ' 期末 25 題 闖關（第六十五次）：' + n + ' 項，' + E.length + ' 個失敗'); process.exit(E.length ? 1 : 0);
})();
