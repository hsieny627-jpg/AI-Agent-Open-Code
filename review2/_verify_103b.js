/* review2/_verify_103b.js — 2026-12-10 第一百零三次 ⑤ 🧩 句子 的 秘密 進 ⚡ 現場任務（只印 失敗 項＋一行 總結）
 * 平板 secret.html?live=0402（假 Firebase __SSLIVE）：等 老師 ➜ 老師 開（set r2s、pk 4）＝ 馬上 開始 第 4 個 遊戲、選單 按鈕 藏；
 * 每 答 一題 ＝ crp 更新（n、ok）；玩完 一 回 ＝ 記 成績 g4gm_r2-s4（8 題）；再 玩 一 回 答 2 題 ➜ 時間 到（xForce）＝ 送 2 題（part 8）＋「⏰ 時間 到」；
 * 老師 結束（on 0）不 重複 送。三種 螢幕。大螢幕：402 打開〔📗 第三、四課＋期末〕有〔🧩 句子 的 秘密〕、304 沒有；點 了 ＝ 11 個 遊戲、選 3 ＝ 亮。 */
const { chromium } = require('/opt/node22/lib/node_modules/playwright'); const path = require('path');
let n = 0, bad = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.log('❌ ' + m); } };
(async () => { const b = await chromium.launch();
  for (const [w, h] of [[1180, 820], [820, 1180], [1920, 1080]]) { const tag = w + '×' + h;
    const p = await b.newPage({ viewport: { width: w, height: h } }); const er = []; p.on('pageerror', e => er.push(e.message));
    await p.route(/script\.google\.com|firebaseio|firebasedatabase|googleapis/, r => r.abort());
    await p.addInitScript(() => { window.__SSNOLOGIN = 1; window.SCID = '40230'; window.__CR = null; window.__CRP = {}; window.SENT = [];
      window.__SSLIVE = { poll: (k, ms, cb) => { const f = () => cb(window.__CR); f(); const t = setInterval(f, 200); return () => clearInterval(t); }, set: (k, v) => { const m = /crp\/(\d+)$/.exec(k); if (m) __CRP[m[1]] = v; return Promise.resolve(true); } };
      HTMLMediaElement.prototype.play = function () { const a = this; setTimeout(() => { a.onended && a.onended(); a.dispatchEvent(new Event('ended')); }, 30); return Promise.resolve(); }; });
    await p.goto('file://' + path.join(__dirname, 'secret.html') + '?live=0402'); await p.waitForTimeout(400);
    await p.evaluate(() => { document.querySelectorAll('.scov,.ov,#scov').forEach(o => o.remove()); window.scQAdd = o => SENT.push(o); window.scLive = () => true; window.scFlush = () => {}; SCID = '40230'; });
    ok(await p.evaluate(() => /等 老師 開始/.test(document.getElementById('sslm').innerText) && document.getElementById('sslm').classList.contains('on')), tag + ' 沒有「等 老師 開始」');
    await p.evaluate(() => { __CR = { on: 1, t: Date.now(), set: 'r2s', pk: '4', d: 6e5, left: 6e5 }; }); await p.waitForTimeout(3200);
    const s0 = await p.evaluate(() => ({ g: document.getElementById('game').classList.contains('on'), t: document.getElementById('gT').textContent, msg: document.getElementById('sslm').classList.contains('on'), hb: getComputedStyle(document.getElementById('gH')).display }));
    ok(s0.g && /少了 什麼/.test(s0.t) && !s0.msg, tag + ' 老師 開 了 沒有 開始 第 4 個 遊戲 ' + JSON.stringify(s0)); ok(s0.hb === 'none', tag + ' 〔🧩 選單〕沒有 藏');
    const play = async (k, right) => { for (let i = 0; i < k; i++) { await p.evaluate(r => { const st = document.getElementById('gst'), gi = +st.querySelector('.wd.gap').dataset.i, ans = __cur.W[gi][0], ops = [...st.querySelectorAll('.op')]; (r ? ops.find(b => b.dataset.o === ans) : ops.find(b => b.dataset.o !== ans)).click(); }, right(i)); await p.waitForTimeout(400);
      await p.waitForFunction(() => !document.getElementById('fbN').disabled, null, { timeout: 15000 }).catch(() => {}); await p.evaluate(() => document.getElementById('fbN').click()); await p.waitForTimeout(220); } };
    await play(1, () => true); ok(await p.evaluate(() => __CRP['40230'] && __CRP['40230'].n === 1 && __CRP['40230'].ok === 1 && __CRP['40230'].g === 'r2s'), tag + ' 答 一題 沒有 更新 排行榜 ' + JSON.stringify(await p.evaluate(() => __CRP)));
    await play(7, i => i !== 2);
    const e1 = await p.evaluate(() => ({ end: document.getElementById('end').classList.contains('on'), s: SENT.map(o => o.set + ':' + o.qs.length + ':' + (o.part || 0)), crp: __CRP['40230'], hub: getComputedStyle(document.getElementById('tohub')).display }));
    ok(e1.end && e1.s.join() === 'g4gm_r2-s4:8:0', tag + ' 玩完 一 回 成績 ' + JSON.stringify(e1.s)); ok(e1.crp.n === 8 && e1.crp.ok === 7, tag + ' 排行榜 一 回 ' + JSON.stringify(e1.crp)); ok(e1.hub === 'none', tag + ' 結束 頁〔回 選單〕沒 藏');
    /* 聽 錯 的 句子 ➜ 再 玩 一 回 ➜ 答 2 題 ➜ 時間 到 */
    /* 第一百二十六次：每 一句 聽 3 次（score/_l3.js）才 解鎖 ➜ 量測 用 __L3FAST 快轉 */ ok(await p.evaluate(() => document.getElementById('again').disabled && document.querySelectorAll('.wl .l3d').length >= 1), tag + ' 現場任務 結束 頁〔再 玩〕沒有 鎖／沒有 3 顆 燈'); await p.evaluate(() => { window.__L3FAST = 1; }); await p.waitForFunction(() => !document.getElementById('again').disabled, null, { timeout: 30000 }).catch(() => {}); await p.evaluate(() => { document.getElementById('again').click(); }); await p.waitForTimeout(3000);
    await play(2, () => true);
    await p.evaluate(() => { __CR = Object.assign({}, __CR, { fin: 1, left: 0 }); xForce(); }); await p.waitForTimeout(300);
    const e2 = await p.evaluate(() => ({ s: SENT.map(o => o.set + ':' + o.qs.length + ':' + (o.part || 0)), m: document.getElementById('sslm').innerText, crp: __CRP['40230'] }));
    ok(e2.s.join() === 'g4gm_r2-s4:8:0,g4gm_r2-s4:2:8', tag + ' 時間 到 送 2 題 ' + JSON.stringify(e2.s)); ok(/時間 到/.test(e2.m) && /答了 10 題，對 9 題/.test(e2.m), tag + ' 時間 到 畫面 ' + e2.m.replace(/\s+/g, ' '));
    await p.evaluate(() => { __CR = { on: 0 }; }); await p.waitForTimeout(500);
    ok((await p.evaluate(() => SENT.length)) === 2, tag + ' 老師 結束 又 送 一次');
    /* 字 夠 大、不 超出 */
    ok(await p.evaluate(() => { const r = document.querySelector('#sslm .b').getBoundingClientRect(); return r.right <= innerWidth + 1 && parseFloat(getComputedStyle(document.querySelector('#sslm p')).fontSize) >= 22; }), tag + ' 訊息 超出 或 字 太小');
    ok(!er.length, tag + ' 錯誤 ' + er.slice(0, 3).join('|')); await p.close(); }
  /* 不是 現場任務：一般 打開 不受 影響 */
  { const p = await b.newPage({ viewport: { width: 1180, height: 820 } }); const er = []; p.on('pageerror', e => er.push(e.message)); await p.route(/script\.google\.com|firebaseio|googleapis/, r => r.abort());
    await p.goto('file://' + path.join(__dirname, 'secret.html')); await p.waitForTimeout(400);
    ok(await p.evaluate(() => !document.getElementById('sslm') && !document.body.classList.contains('sslive') && getComputedStyle(document.getElementById('gH')).display !== 'none'), '一般 打開 也 變成 現場任務');
    ok(!er.length, '一般 打開 錯誤 ' + er.join('|')); await p.close(); }
  await b.close(); console.log((bad ? '❌ ' : '✅ ') + 'review2 第一百零三次 ⑤ 句子 的 秘密 現場任務 ' + n + ' 項 ' + bad + ' 失敗');
})();
