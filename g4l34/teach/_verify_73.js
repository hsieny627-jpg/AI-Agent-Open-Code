/* g4l34/teach/_verify_73.js — 第七十三次 新 的 卡＋按鈕 量測（只 印 失敗 ＋ 一行 總結；不 連 網路、不 送 成績）
 *   node g4l34/teach/_verify_73.js
 * 三種 螢幕（1024×768、820×1180 直立 iPad、1920×1080 教室 大 螢幕）✕ 每 一張 新 的 卡：
 *   卡片 沒 超出 畫面、按鈕 都 在 而且 夠 大（≧ 52px 高、字 ≧ 20px）、主詞 切換 一排 跳 對 卡、
 *   每 一顆 大 視窗 按鈕 打得開、內容 有 出來、關得掉；縮寫 魔法／問句 魔法 每 一行 變 成 對 的 句子；
 *   比較 卡 的 替換字 換 了 以後 每 一行 都 換、整 頁 不 超出；the 卡 中文 ＝ 這；拉霸機 出 句子；找碴 每 一關 點 錯 的 ➜ 出現 對 的 句子；
 *   新 句子 的 語音 檔 都 在。
 */
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const fs = require('fs'), path = require('path'), { pathToFileURL } = require('url');
const DIR = __dirname, D = require('./_data.js'), { akey } = require('../../tools/audio_pack');
const E = []; let n = 0; const F = m => E.push(m);
const AUD = JSON.parse(/=\s*(\{[\s\S]*\});/.exec(fs.readFileSync(path.join(DIR, 'audio', 'aud.js'), 'utf8'))[1]);
D.MORE.SAY.forEach(s => { n++; const a = AUD[akey(s)]; if (!a) F('語音 沒有 做：' + s); else if (!/^\.\.\//.test(a[0]) && !fs.existsSync(path.join(DIR, 'audio', a[0]))) F('語音 檔 不見：' + s); });
(async () => {
  const br = await chromium.launch();
  for (const [w, h] of [[1024, 768], [820, 1180], [1920, 1080]]) {
    const tag = w + '×' + h, p = await (await br.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 })).newPage();
    const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(() => { window.speechSynthesis && (speechSynthesis.speak = u => setTimeout(() => { u.onend && u.onend(); }, 60)); HTMLMediaElement.prototype.play = function () { var a = this; setTimeout(() => a.dispatchEvent(new Event('ended')), 30); return Promise.resolve(); }; });
    await p.goto(pathToFileURL(path.join(DIR, 'index.html')).href + '#t0');
    await p.waitForTimeout(600);
    const ids = await p.evaluate(() => CARDS.map((c, k) => (c.gx || c.gxs || c.fn === 'gxslot' || c.fn === 'gxspot') ? k : -1).filter(k => k >= 0));
    if (ids.length < 40) F(tag + ' 新 的 卡 太 少：' + ids.length);
    for (const k of ids) {
      n++;
      const r = await p.evaluate(k => { try { stopPlay(); sayStop(); } catch (e) {} i = k; draw(0); const c = CARDS[k], cd = document.getElementById('card').getBoundingClientRect();
        const bs = [...document.querySelectorAll('#card [data-gx],#card [data-gxsj],#card [data-gxt]')].map(b => { const r = b.getBoundingClientRect(), s = getComputedStyle(b); return [b.textContent, r.height, parseFloat(s.fontSize), r.right <= innerWidth + 1 && r.left >= -1 && r.bottom <= innerHeight + 1]; });
        const over = [...document.querySelectorAll('#cardIn .crow, #cardIn .gxsl, #cardIn .gxsp')].some(e => { const r = e.getBoundingClientRect(); return r.right > innerWidth + 2 || r.left < -2; });
        const en = document.querySelector('#cardIn .crow .tk .en'), fz = en ? parseFloat(getComputedStyle(en).fontSize) * (+document.getElementById('card').getAttribute('data-k') || 1) : 99;
        /* 按鈕 不 可以 蓋到 句子 */
        const rows = [...document.querySelectorAll('#cardIn .crow')].map(e => e.getBoundingClientRect()), btn = [...document.querySelectorAll('#card .gxtb, #card .gxbar')].map(e => e.getBoundingClientRect());
        const cover = rows.some(r => btn.some(b => r.bottom > b.top + 2 && r.top < b.bottom - 2 && r.right > b.left && r.left < b.right));
        return { t: c.title || c.kind, gx: (c.gx || []).length, gxs: !!c.gxs, bs: bs, over: over, ox: document.documentElement.scrollWidth - innerWidth, fz, cover }; }, k);
      if (r.cover) F(tag + ' 卡 ' + k + ' 按鈕 蓋到 句子：' + r.t);
      if (r.fz < 15) F(tag + ' 卡 ' + k + ' 句子 太 小（' + r.fz.toFixed(1) + 'px）：' + r.t);
      if (r.over || r.ox > 2) F(tag + ' 卡 ' + k + ' 超出 畫面：' + r.t);
      r.bs.forEach(b => { if (b[1] < 50 || b[2] < 20 || !b[3]) F(tag + ' 卡 ' + k + ' 按鈕 太小 或 跑出 畫面：' + b[0] + ' ' + Math.round(b[1]) + 'px／' + b[2] + 'px'); });
      if (r.gx && r.bs.filter(b => !/^\d+$/.test(b[0])).length < r.gx) F(tag + ' 卡 ' + k + ' 按鈕 沒 出來：' + r.t);
      /* 主詞 切換：點 最後 一顆 ➜ 跳 到 那 一張 */
      if (r.gxs && w === 1024) { const ok = await p.evaluate(k => { document.querySelector('#card [data-gxsj]').click(); const b = [...document.querySelectorAll('#gxo [data-gxj]')].pop(); if (!b) return false; const to = +b.getAttribute('data-gxj'); b.click(); const r = i === to && CARDS[i].gxs.g === CARDS[k].gxs.g && !document.getElementById('gxo').classList.contains('on'); i = k; draw(0); return r; }, k); n++; if (!ok) F(tag + ' 卡 ' + k + ' 主詞 切換 跳 錯'); }
      /* 替換字 視窗：每 一類 打開 ➜ 在 畫面 裡、不 被 右上角 蓋、選 一個 字 ➜ 收 起來 */
      const tabs = await p.evaluate(() => [...document.querySelectorAll('#card [data-gxt]')].map(b => b.getAttribute('data-gxt')));
      for (const tk of tabs) {
        n++;
        const q = await p.evaluate(tk => { document.querySelector('#card [data-gxt="' + tk + '"]').click(); const pn = document.querySelector('#card .gxpn'), r = pn.getBoundingClientRect(), md = document.getElementById('mdsw').getBoundingClientRect(), tb = document.querySelector('#card .gxtb').getBoundingClientRect();
          const vis = [...pn.querySelectorAll('.sub')].filter(b => b.offsetParent && b.getAttribute('data-k') === tk); const bad = !pn.classList.contains('on') || r.top < md.bottom - 1 && r.right > md.left || r.bottom > tb.top + 1 || r.top < 0 || !vis.length;
          const small = vis.filter(b => b.getBoundingClientRect().height < 44 || parseFloat(getComputedStyle(b).fontSize) < 20).length;
          const pick = vis[vis.length - 1], wd = pick.getAttribute('data-w'); pick.click(); const pn2 = document.querySelector('#card .gxpn');
          const shut = !pn2.classList.contains('on'), has = [...document.querySelectorAll('#cardIn .crow')].some(e => e.textContent.indexOf(wd.split(' ').pop()) >= 0);
          return { bad, small, shut, has, wd }; }, tk);
        if (q.bad) F(tag + ' 卡 ' + k + ' 替換字 視窗〔' + tk + '〕位置 不對');
        if (q.small) F(tag + ' 卡 ' + k + ' 替換字〔' + tk + '〕按鈕 太 小 ' + q.small + ' 個');
        if (!q.shut) F(tag + ' 卡 ' + k + ' 選 了 字 視窗 沒 收 起來');
        if (!q.has) F(tag + ' 卡 ' + k + ' 選「' + q.wd + '」句子 沒 換');
        await p.evaluate(k => { i = k; draw(0); }, k);
      }
      /* 每 一顆 按鈕 打開 大 視窗 */
      const keys = await p.evaluate(k => (CARDS[k].gx || []).map(g => g[1]), k);
      for (const key of keys) {
        n++;
        await p.evaluate(key => document.querySelector('#card [data-gx="' + key + '"]').click(), key);
        await p.waitForTimeout(key === 'magic' || key === 'qmagic' ? 4200 : 900);
        const o = await p.evaluate(() => { const o = document.getElementById('gxo'), on = o.classList.contains('on'); const st = [...o.querySelectorAll('.gxst')].filter(x => x.classList.contains('in')).length;
          const ml = [...o.querySelectorAll('.gml')].map(x => { const g = [...x.querySelectorAll('.ge')];   /* 第七十五次：一個 字 一欄（英文 .ge＋正下方 中文 .gz）➜ 只 讀 英文 */
            return (g.length ? g.map(e => e.textContent).join(' ').replace(/ ([.?!,])/g, '$1') : x.textContent).replace(/\s+/g, ' ').trim(); }); const x = o.querySelector('.gxx').getBoundingClientRect();
          const ox = [...o.querySelectorAll('.gxst,.gmr,table')].some(e => e.getBoundingClientRect().right > innerWidth + 2); return { on, st, ml, xh: x.height, ox, t: o.querySelector('.gxt').textContent }; });
        if (!o.on) F(tag + ' 卡 ' + k + ' 〔' + key + '〕打不開');
        else if (key !== 'magic' && key !== 'qmagic' && o.st < 1) F(tag + ' 卡 ' + k + ' 〔' + key + '〕內容 沒 出來');
        if (o.ox) F(tag + ' 卡 ' + k + ' 〔' + key + '〕大 視窗 超出 畫面');
        if (o.xh < 56) F(tag + ' 〔✖ 關閉〕太 小');
        if (key === 'magic' || key === 'qmagic') {   /* 第一行 已經 變 好 */
          const want = await p.evaluate((a) => { const c = CARDS[a[0]]; if (c.mg) return c.mg[0][1]; return null; }, [k]);
          const got = (o.ml[0] || '').replace(/’/g, "'");
          if (want && got !== want) F(tag + ' 卡 ' + k + ' 魔法 第一行 「' + got + '」≠「' + want + '」');
          if (!want && !/'(m|re|s)\b/.test(got)) F(tag + ' 卡 ' + k + ' 縮寫 魔法 第一行 沒 縮寫：' + got);
        }
        await p.evaluate(() => document.querySelector('#gxo .gxx').click());
        if (await p.evaluate(() => document.getElementById('gxo').classList.contains('on'))) F(tag + ' 大 視窗 關不掉');
      }
    }
    /* 比較 卡 替換字：點 精華 最後 一個 ➜ 每 一行 都 換 */
    if (w === 1024) {
      const subs = await p.evaluate(() => CARDS.map((c, k) => c.type === 'cmp' && (c.slot || c.slots) ? k : -1).filter(k => k >= 0));
      for (const k of subs) {
        n++;
        const r = await p.evaluate(k => { i = k; draw(0); const bs = [...document.querySelectorAll('#card .subs .sub')]; if (!bs.length) return { no: 1 };
          const b = bs[Math.floor(bs.length / 2)], wd = b.getAttribute('data-w'); b.click();
          const rows = [...document.querySelectorAll('#cardIn .crow')].map(x => x.textContent); const hit = rows.filter(t => t.indexOf(wd.split(' ').pop()) >= 0).length;
          const ox = [...document.querySelectorAll('#cardIn .crow')].some(e => e.getBoundingClientRect().right > innerWidth + 2);
          return { wd, hit, rows: rows.length, ox, k: b.getAttribute('data-k'), need: CARDS[k].rows.filter(r => r.some(t => t.slot === b.getAttribute('data-k'))).length }; }, k);
        if (r.no) F('卡 ' + k + ' 比較 卡 沒有 替換字');
        else { if (r.hit < r.need) F('卡 ' + k + ' 換「' + r.wd + '」只 換 了 ' + r.hit + '／' + r.need + ' 行'); if (r.ox) F('卡 ' + k + ' 換 字 以後 超出'); }
      }
      /* the 卡 */
      n++;
      await p.goto(pathToFileURL(path.join(DIR, 'index.html')).href + '#t2-0'); await p.reload(); await p.waitForTimeout(500);
      const th = await p.evaluate(() => { const k = CARDS.findIndex(c => c.one && c.tk[0].en === 'the'); if (k < 0) return null; i = k; draw(0); return { zh: CARDS[k].tk[0].zh, b: [...document.querySelectorAll('#card [data-gx]')].map(b => b.textContent) }; });
      if (!th || th.zh !== '這' || th.b.length !== 3) F('#t2-0 the 卡：' + JSON.stringify(th));
      /* 拉霸機、找碴 */
      await p.goto(pathToFileURL(path.join(DIR, 'index.html')).href + '#t0'); await p.reload(); await p.waitForTimeout(500);
      n++;
      const sl = await p.evaluate(async () => { const k = CARDS.findIndex(c => c.fn === 'gxslot'); i = k; draw(0); await new Promise(r => setTimeout(r, 300)); document.getElementById('gxGo').click(); await new Promise(r => setTimeout(r, 3300)); const g = document.querySelector('#gxOut .gsen'); return g ? g.getAttribute('data-tts') : document.getElementById('gxOut').textContent; });
      if (!/\.$|。$/.test(sl.trim()) || !/ is .+ (in the|at) .+ in /.test(sl)) F('拉霸機 沒 出 句子：' + sl);
      n++; const fw = await p.evaluate(() => (() => { const fx = document.querySelectorAll('.gxsl .fx span')[1], rc = [...document.querySelectorAll('.gxsl .rs')].map(r => r.lastElementChild.querySelector('span'));
        const clip = [...document.querySelectorAll('.gxsl .rs')].some(r => { const c = r.lastElementChild, w = r.parentNode.getBoundingClientRect(); return [...c.children].some(e => { const q = e.getBoundingClientRect(); return q.height && (q.top < w.top - 1 || q.bottom > w.bottom + 1 || q.right > w.right + 1 || q.left < w.left - 1); }); });
        const fz = rc.map(x => parseFloat(getComputedStyle(x).fontSize)), tops = rc.map(x => Math.round(x.getBoundingClientRect().top + x.getBoundingClientRect().height / 2));
        const fit = rc.every(x => x.scrollWidth <= x.parentNode.parentNode.parentNode.clientWidth + 1) && document.querySelector('.gxsl .rl').getBoundingClientRect().right <= innerWidth - 40 && document.querySelector('.gxsl .rl').getBoundingClientRect().left >= 40;
        return (fx ? fx.textContent : '') + '|' + (/\.$/.test(rc[3].textContent) ? 1 : 0) + '|' + (new Set(fz).size === 1 && fz[0] >= 20 ? 1 : 0) + '|' + (Math.max(...tops) - Math.min(...tops) <= 3 ? 1 : 0) + '|' + (fit ? 1 : 0) + '|' + (parseFloat(getComputedStyle(fx).fontSize) < fz[0] ? 1 : 0) + '|' + (clip ? 0 : 1) + '|' + Math.round(fz[0]); })());
      if (!/^in\|1\|1\|1\|1\|1\|1\|/.test(fw) || +fw.split('|').pop() < (w <= 1100 ? 24 : 28)) F(  /* iPad 橫放 1024 寬：四個 轉輪＋is／in 寬度 只 放得下 24px；教室 大 螢幕 ≧ 28 */ '拉霸機：in／句點／四個 字 一樣 大／水平 對齊／放得下／小字 比較 小／沒 被 切掉／字 ≧ 28px ＝ ' + fw);
      await p.goto(pathToFileURL(path.join(DIR, 'index.html')).href + '#t4'); await p.reload(); await p.waitForTimeout(500);   /* 找碴 在 分頁 5「小心陷阱」*/
      const R = D.MORE.SPOTC.rounds;
      for (let q = 0; q < R.length; q++) {
        n++;
        const ok = await p.evaluate(async q => { const k = CARDS.findIndex(c => c.fn === 'gxspot'); if (k < 0) return 'gone'; i = k; CARDS[k]._k = q; draw(0); await new Promise(r => setTimeout(r, 300));
          const r = CARDS[k].rounds[q]; const wl = document.querySelectorAll('#gxW button'); const bad = [...wl].findIndex((b, n) => !r.err.some(e => e[0] === n));
          if (bad >= 0) wl[bad].click(); if (document.getElementById('gxOk').classList.contains('on')) return 'wrong-tap-finished';
          r.err.forEach(e => wl[e[0]].click()); await new Promise(r => setTimeout(r, 900));
          const o = document.getElementById('gxOk'); return o.classList.contains('on') && o.textContent.indexOf(r.ok.join(' ')) >= 0 ? 'ok' : 'no:' + o.textContent; }, q);
        if (ok === 'gone') { n--; break; }   /* 第七十七次 老師 甲：小心陷阱（含 找碴）全部 刪 */
        if (ok !== 'ok') F('找碴 第 ' + (q + 1) + ' 關：' + ok);
      }
    }
    if (errs.length) F(tag + ' 網頁 錯誤：' + errs.slice(0, 3).join('｜'));
    await p.close();
  }
  await br.close();
  E.slice(0, 40).forEach(m => console.log('✗ ' + m));
  console.log((E.length ? '✗' : '✅') + ' 第七十三次 老師 上課 版 新 卡：' + n + ' 項，失敗 ' + E.length);
  process.exit(E.length ? 1 : 0);
})();
