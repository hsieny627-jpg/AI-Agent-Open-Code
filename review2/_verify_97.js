/* review2/_verify_97.js — 🧩 句子 的 秘密（第九十七次）量測：只 印 失敗＋一行 總結
 *  3 種 螢幕：大廳 遊戲 卡（第一百零四次 多 🏁 25 題 ＝ 14 張）、動畫 13 段（每 段 畫 得 出來、沒有 亂碼、放得下、字 夠 大；一段 真的 演完 ➜〔▶ 下一頁〕亮）、
 *  ⑬ 我 的 短文（r2my）、遊戲 1～10 每 一個 答對 一題＋答錯 一題（綠底 答錯頁、藍 答對頁 放得下）、結束 頁 送 成績（假 scQAdd）、
 *  大廳 有〔🧩 句子 的 秘密〕、?go=g 直接 開 25 題、沒有 JS 錯誤。 */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
let n = 0, bad = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.log('❌ ' + m); } };
const U = 'file://' + __dirname + '/';
(async () => {
  const lob = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
  ok(/id="goSS" href="secret\.html"/.test(lob), '大廳 沒有〔🧩 句子 的 秘密〕');
  const b = await chromium.launch({ args: ['--allow-file-access-from-files', '--autoplay-policy=no-user-gesture-required'] });
  for (const [w, h] of [[1180, 820], [820, 1180], [1920, 1080]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } }); const er = []; p.on('pageerror', e => er.push(e.message + ' @' + (e.stack||'').split('\n').slice(1,3).join(' ')));
    await p.route(/script\.google\.com|firebaseio|googleapis/, r => r.abort());
    await p.addInitScript(() => { window.__R2OPEN = 1; });   /* 第一百二十六次：Review 2 一班 一班 開（第一百一十六次）以後 沒 登入 會 蓋 鎖 ➜ 拖曳 量 不到 */
    await p.goto(U + 'secret.html'); await p.waitForTimeout(500);
    await p.evaluate(() => { document.querySelectorAll('.scov,.ov,#scov').forEach(o => o.remove()); window.SENT = []; window.scQAdd = o => SENT.push(o); window.scLive = () => true; window.scFlush = () => {}; window.SCID = '40230';
      localStorage.setItem('r2my:40230', JSON.stringify(['About My Dog', 'My name is Leo.', 'I have a dog.', 'His name is Max.', "He's brown.", 'He likes balls.', 'He can run.'])); });
    /* 大廳 */
    const hb = await p.evaluate(() => { const c = [...document.querySelectorAll('.gc[data-g]')].map(e => e.getBoundingClientRect()); return { n: c.length, out: c.filter(r => r.right > innerWidth + 1 || r.left < -1).length, minH: Math.min(...c.map(r => r.height)), on: document.getElementById('hub').classList.contains('on') }; });
    ok(hb.on && hb.n === 14 && hb.out === 0 && hb.minH >= 64, w + ' 大廳 遊戲 卡 ' + JSON.stringify(hb));
    /* 動畫 每 一段：跳 到 最後 一步 看 畫面 */
    const NS = await p.evaluate(() => SSD.scenes.length); ok(NS === 13, '動畫 段 數 ' + NS);
    for (let i = 0; i < NS; i++) {
      await p.evaluate(i => { SSshow('ani'); SSscene(i); }, i);
      await p.waitForTimeout(250);
      /* 快轉：把 全部 步驟 的 畫面 一次 畫 出來（不 等 聲音）*/
      const r = await p.evaluate(i => { const S = SSD.scenes[i], st = document.getElementById('stage'); SSA.gen++; sayStop();
        const steps = S.my ? null : S.steps; if (steps) { st.innerHTML = ''; steps.forEach(s => { if (s.clr) st.innerHTML = ''; if (s.h != null) { const d = document.createElement('div'); d.className = 'beat'; d.innerHTML = s.h.replace(/\{\{WAR:([^}]*)\}\}/g, (m, c) => SSWAR(c)); st.appendChild(d); } }); }
        else { st.innerHTML = '<div class="beat">' + SSmy().map(q => SSsen(q.W, { tag: 1 })).join('') + '</div>'; }
        st.style.zoom = ''; let z = 1; while ((st.scrollHeight > st.clientHeight + 2 || st.scrollWidth > st.clientWidth + 2) && z > 0.5) { z -= 0.06; st.style.zoom = z; }
        const tx = st.innerText, sr = st.getBoundingClientRect(), fs = [...st.querySelectorAll('.wd b,.lead,.zz,.ex')].map(e => parseFloat(getComputedStyle(e).fontSize) * z);
        const ctl = [...document.querySelectorAll('.ctl .cb')].filter(e => !e.hidden).map(e => e.getBoundingClientRect());
        return { bad: /undefined|NaN|\{\{|null/.test(tx), empty: tx.trim().length < 3 && !st.querySelector('svg'), fit: st.scrollHeight <= st.clientHeight + 2, z, minF: fs.length ? Math.min(...fs) : 99, sb: sr.bottom, ctlOut: ctl.filter(c => c.bottom > innerHeight + 1 || c.right > innerWidth + 1).length, ctlOv: ctl.some(c => c.top < sr.bottom - 2) }; }, i);
      ok(!r.bad && !r.empty, w + ' 動畫 ' + (i + 1) + ' 內容 不對');
      ok(r.fit && r.minF >= 15, w + ' 動畫 ' + (i + 1) + ' 放不下／字 太 小 ' + JSON.stringify(r));
      ok(r.ctlOut === 0 && !r.ctlOv, w + ' 動畫 ' + (i + 1) + ' 按鈕 超出 或 蓋住');
    }
    const myt = await p.evaluate(() => SSmy().mine && SSmy().length === 6 && SSmy()[1].en === 'I have a dog.' && SSmy()[1].zh === '我 養 一隻 狗。');
    ok(myt, w + ' ⑬ 我 的 短文 讀不到 r2my');
    /* 真的 演完 一段（第 4 段：四個 句子）➜〔▶ 下一頁〕亮 */
    if (w === 1180) { await p.evaluate(() => { SSshow('ani'); SSscene(3); }); let en = false; for (let t = 0; t < 70 && !en; t++) { await p.waitForTimeout(500); en = await p.evaluate(() => !document.getElementById('aN').disabled); }
      ok(en, '動畫 第 4 段 演不完（〔▶ 下一頁〕沒有 亮）');
      await p.evaluate(() => SSscene(3)); await p.waitForTimeout(200); ok(await p.evaluate(() => document.getElementById('aN').disabled), '動畫 一開始〔▶ 下一頁〕就 可以 按'); }
    /* 遊戲 1～10：第 1 題 答對、第 2 題 答錯 */
    for (let g = 1; g <= 10; g++) {
      await p.evaluate(() => { sayStop(); document.getElementById('fb').className = ''; SShub(); });
      await p.evaluate(g => SSstart(String(g)), g); await p.waitForTimeout(2900);
      for (const want of [true, false]) {
        if (g === 10) { /* 第九十九次：⚡ 消失 接力 ➜ 每 一回 按〔🗣 說 完 了〕，記 第一個 消失 的 字 */
          await p.waitForFunction(() => document.querySelector('#rlyOk'), null, { timeout: 15000 }).catch(() => {});
          await p.evaluate(() => { const g = document.querySelector('#gst .wd.gap'); window.__g10 = g ? +g.dataset.i : -1; });
          for (let t = 0; t < 12; t++) { const more = await p.evaluate(() => { const b = document.querySelector('#rlyOk'); if (b) { b.click(); return 1; } return document.querySelector('#gst .opts') ? 0 : 1; }); if (!more) break; await p.waitForTimeout(150); }
          await p.waitForFunction(() => document.querySelector('#gst .opts'), null, { timeout: 8000 }).catch(() => {}); }
        const did = await p.evaluate(([g, want]) => {
          const st = document.getElementById('gst'), q = window.__q || null; const G = window.SSG[g];
          const fire = (el) => { if (el) el.click(); return !!el; };
          const chips = () => [...st.querySelectorAll('.chip')];
          const dragTo = (c, slot) => { const r = c.getBoundingClientRect(), s = slot.getBoundingClientRect(); const ev = (t, x, y, tg) => tg.dispatchEvent(new PointerEvent(t, { bubbles: true, clientX: x, clientY: y, pointerId: 1 }));
            ev('pointerdown', r.left + 5, r.top + 5, c); ev('pointermove', s.left + s.width / 2, s.top + s.height / 2, window); ev('pointerup', s.left + s.width / 2, s.top + s.height / 2, window); };
          const txt = st.innerText;
          if (g === 1) { const want1 = want ? ['h', 'v'] : ['v', 'h']; ['h', 'v'].forEach((s, i) => dragTo(chips().find(c => c.dataset.k === want1[i]), st.querySelector('.slot[data-s="' + s + '"]'))); return 1; }
          if (g === 2) { const W = [...st.querySelectorAll('.paint .wd')]; W.forEach(e => { const i = +e.dataset.i; }); const cls = window.__W2; return 0; }
          return 0; }, [g, want]);
        /* 其他 遊戲 用 資料 答 */
        if (!did) {
          await p.evaluate(([g, want]) => { const st = document.getElementById('gst'), G = SSG[g];
            const btn = s => [...st.querySelectorAll(s)];
            const dragTo = (c, slot) => { const r = c.getBoundingClientRect(), s = slot.getBoundingClientRect(); const ev = (t, x, y, tg) => tg.dispatchEvent(new PointerEvent(t, { bubbles: true, clientX: x, clientY: y, pointerId: 1 }));
              ev('pointerdown', r.left + 5, r.top + 5, c); ev('pointermove', s.left + s.width / 2, s.top + s.height / 2, window); ev('pointerup', s.left + s.width / 2, s.top + s.height / 2, window); };
            const gap = st.querySelector('.wd.gap'), cur = window.__cur;
            if (g === 2) { const W = cur.W; btn('.paint .wd').forEach(e => { const i = +e.dataset.i, c = W[i][2] === 'h' ? 'h' : (W[i][2] || ''); if (c === 'h') return; let use = c; if (!want && i === 0) use = c === 's' ? 'v' : 's'; st.querySelector('.brush button[data-c="' + use + '"]').click(); e.click(); }); st.querySelector('#pOk').click(); return; }
            /* 3、5、8 ＝ 兩 步：答對 ＝ 兩 步 都 對；答錯 ＝ 第 1 步 對、第 2 步 錯（才 量得到 第 2 步）*/
            const s2 = (good) => { const ws = btn('.s2s .wd'); const t = ws.find(e => good(+e.dataset.i) === want); t.click(); };
            if (g === 3) { const be = cur.W.some(w => w[2] === 'b'); st.querySelector('.gate[data-g="' + (be ? 'b' : 'v') + '"]').click(); s2(i => cur.W[i][2] === (be ? 'b' : 'v')); return; }
            if (g === 8) { const gi = +gap.dataset.i, ans = cur.W[gi][0]; btn('.op').find(b => b.dataset.o === ans).click(); setTimeout(() => s2(i => i === 0), 500); return; }
            if (g === 4 || g === 7) { const gi = +gap.dataset.i, ans = cur.W[gi][0]; const o = btn('.op').find(b => (b.dataset.o === ans) === want); o.click(); return; }
            if (g === 5) { const full = st.querySelectorAll('#fly .wd').length === cur.W.length; st.querySelector('.gate[data-g="' + (full ? '1' : '0') + '"]').click();
              if (full) s2(i => cur.W[i][2] === 'b' || cur.W[i][2] === 'v'); else btn('.op').find(b => (b.dataset.o === cur.cut) === want).click(); return; }
            if (g === 6) { const parts = cur.W.map(w => w[0].replace(/'/g, '’')); let order = parts.slice(); if (!want) order = order.slice().reverse(); const used = new Set();
              btn('.slot').forEach((s, i) => { const c = btn('#ftray .chip, .slot .chip').find(x => x.textContent === order[i] && !used.has(x)); used.add(c); dragTo(c, s); }); return; }
            if (g === 9) { const k = want ? cur.k : (cur.k === '1' ? '2' : '1'); dragTo(st.querySelector('.chip'), st.querySelector('.bk[data-b="' + k + '"]')); return; }
            if (g === 10) { const ans = cur.W[window.__g10][0]; const c = btn('.op').find(b => (b.dataset.o === ans) === want); c.click(); return; }
          }, [g, want]);
        }
        await p.waitForTimeout(1300);
        const fb = await p.evaluate(() => { const f = document.getElementById('fb'), r = f.getBoundingClientRect(), bt = document.getElementById('fbN'), br = bt && bt.getBoundingClientRect();
          return { on: f.classList.contains('on'), okp: f.classList.contains('okp'), cells: f.querySelectorAll('.gls .gw').length, txt: f.innerText, btnIn: !!br && br.bottom <= innerHeight + 1 && br.right <= innerWidth + 1, fit: f.scrollHeight <= f.clientHeight + 2 }; });
        ok(fb.on && fb.okp === want && fb.cells > 0 && !/undefined|NaN/.test(fb.txt), w + ' 遊戲 ' + g + (want ? ' 答對' : ' 答錯') + ' 回饋頁 不對 ' + JSON.stringify({ on: fb.on, okp: fb.okp, cells: fb.cells }));
        ok(fb.btnIn && fb.fit, w + ' 遊戲 ' + g + ' 回饋頁 放不下');
        if (!want && g !== 9) ok(/你 的 答案/.test(fb.txt), w + ' 遊戲 ' + g + ' 答錯頁 沒有「你 的 答案」');
        await p.waitForFunction(() => !document.getElementById('fbN').disabled, null, { timeout: 15000 }).catch(() => ok(false, w + ' 遊戲 ' + g + '〔▶ 下一題〕一直 不能 按'));
        await p.evaluate(() => { const x = document.getElementById('fbN'); if (x) x.click(); }); await p.waitForTimeout(400);
      }
      /* 版面：題目 區 放得下、字塊 不 超出 */
      /* 快轉 到 結束 */
      await p.evaluate(() => { sayStop(); });
      const left = await p.evaluate(() => document.getElementById('gN').textContent);
      ok(/第 3 ／/.test(left), w + ' 遊戲 ' + g + ' 題號 沒有 往 下：' + left);
    }
    /* 結束 頁 ＋ 送 成績 */
    await p.evaluate(() => { SShub(); SSstart('4'); }); await p.waitForTimeout(2900);
    for (let k = 0; k < 8; k++) { await p.evaluate(() => { const st = document.getElementById('gst'), gi = +st.querySelector('.wd.gap').dataset.i, ans = __cur.W[gi][0]; [...st.querySelectorAll('.op')].find(b => b.dataset.o === ans).click(); }); await p.waitForTimeout(500);
      await p.waitForFunction(() => !document.getElementById('fbN').disabled, null, { timeout: 15000 }).catch(() => {}); await p.evaluate(() => document.getElementById('fbN').click()); await p.waitForTimeout(250); }
    const en = await p.evaluate(() => ({ on: document.getElementById('end').classList.contains('on'), t: document.getElementById('endc').innerText, s: SENT.map(o => o.set + ':' + o.raw + ':' + o.qs.length) }));
    ok(en.on && /💯 100/.test(en.t) && en.s.includes('g4gm_r2-s4:100:8'), w + ' 結束 頁／成績 不對 ' + JSON.stringify(en.s));
    ok(!er.length, w + ' JS 錯誤：' + er.slice(0, 3).join(' | '));
    await p.close();
  }
  /* ?go=g ＝ 大廳 直接 開 25 題 */
  const p = await b.newPage({ viewport: { width: 1180, height: 820 } }); await p.route(/script\.google\.com|firebaseio|googleapis/, r => r.abort());
  await p.goto(U + 'index.html?go=g'); await p.waitForTimeout(1500);
  ok(await p.evaluate(() => { const s = document.getElementById('scov') || document.querySelector('.scov'); return document.querySelector('#game.on,.scr.on#game') || (s && getComputedStyle(s).display !== 'none') || /登入/.test(document.body.innerText); }), '?go=g 沒有 開 25 題（或 登入）');
  await b.close();
  console.log((bad ? '❌ ' : '✅ ') + n + ' 項 ' + bad + ' 失敗');
  process.exit(bad ? 1 : 0);
})();
