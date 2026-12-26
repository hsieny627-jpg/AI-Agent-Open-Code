// 拍 World One（動作一串）
const ROOT0 = require('path').join(__dirname, '../../..');
// node wo.js 輸出前綴 寬x高 "做什麼" ：World One 照時間拍照。做什麼＝一串，用 | 分開：
//   go（主角搬到第一個還沒做的題目）、t秒、x數字（主角搬到哪裡）、R1／R0（按住右）、J1／J0（按住跳）、p名字（拍照）、ok／no（點對／點錯一個字）、w（等字出來）、:程式（執行，印出來）、sup名字（開始一種驚奇）
const { chromium } = require('/opt/node22/lib/node_modules/playwright'); const R = process.env.ROOT || ROOT0;
(async () => { const [pre, wh, act] = process.argv.slice(2), [w, h] = wh.split('x').map(Number); const sv = await require(R + '/tools/serve.js').serve(); const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const SF = +(process.env.SF || 1), p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: SF }); p.on('pageerror', e => console.log('ERR', e.message, (e.stack || '').split('\n').slice(1, 4).join(' '))); p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') { const t = m.text(); if (!/GPU stall|swiftshader|GL Driver/i.test(t)) console.log('CON', t.slice(0, 400)); } });
  await p.addInitScript(s => { try { if (s) localStorage.w1_seen = '1'; } catch (e) { } }, process.env.SEEN !== '0'); await p.goto(sv.url.replace(/\/$/, '') + '/listen/2026-12-25_W1/index.html?man=1&auto=1&dpr=' + SF + '&q=' + (process.env.Q || 3) + '&how=0&g=' + (process.env.G || 3) + (process.env.A || '')); await p.waitForFunction('window.ready', null, { timeout: 90000 });
  await p.evaluate(() => { W1.unlock(); W1.mute = 1; window.adv = (s) => { for (let i = 0; i < Math.round(s * 60); i++) G.step(1 / 60); }; adv(3.6); });
  for (const a0 of act.split('|')) { const a = a0.trim(), k = a[0], v = a.slice(1); if (!a) continue;
    if (k === ':') { const r = await p.evaluate(c => { const x = eval(c); return typeof x === 'object' ? JSON.stringify(x) : String(x); }, v); if (r !== 'undefined') console.log('  ', v.slice(0, 60), '=>', r.slice(0, 600)); }
    else if (k === '?') await p.waitForFunction(v, null, { timeout: 60000 });
    else if (a.startsWith('sup')) await p.evaluate(k => { const s = (G.segs || []).filter(q => G.p.x >= q.a - 1 && G.p.x < q.b)[0] || { a: G.p.x, b: G.p.x + 20 }; s.on = 1; G.supGo(k, s); }, a.slice(3));
    else if (k === 'x') await p.evaluate(v => { G.st.forEach(s => { if (s.x < +v - 3) { s.on = 1; s.done = 1; } }); const y = G.O.top(+v); G.p.x = +v; G.p.y = y; G.p.st = 'play'; G.p.on = 1; G.p.vx = 0; G.p.safe = [+v, y]; G.cam.x = +v; G.cam.y = y; W1.B.py = y; }, v);
    else if (a === 'go') await p.evaluate(() => { const s = G.st.filter(s => !s.on && !s.done)[0], y = G.O.top(s.x); G.p.x = s.x; G.p.y = y; G.p.st = 'play'; G.p.on = 1; G.p.vx = 0; G.p.safe = [s.x, y]; G.cam.x = s.x; G.cam.y = y; W1.B.py = y; });
    else if (a === 'w') { for (let i = 0; i < 90; i++) { const y = await p.evaluate(() => { adv(.1); return G.words.length > 0 && G.words.every(q => G.t > q.t0 + .5); }); if (y) break; await p.waitForTimeout(60); } }
    else if (k === 't') await p.evaluate(v => adv(+v), v); else if (k === 'R') await p.evaluate(v => { G.in.r = +v; }, v); else if (k === 'J') await p.evaluate(v => { G.in.j = +v; if (+v) G.in.jb = .16; }, v);
    else if (a === 'ok' || a === 'no') { const r = await p.evaluate(a => { const L = G.words.filter(q => q.on === 1), q = L.filter(q => (a === 'ok') === !!G.good(q))[0]; if (!q) return '沒有字可以點'; G.tap(q); return q.w; }, a); console.log(a, r); }
    else if (k === 'p') { await p.evaluate(() => { G.draw(.016); G.draw(.016); }); await p.screenshot({ path: pre + v + '.jpg', type: 'jpeg', quality: 88 }); console.log(v, await p.evaluate(() => { G.e.R.info.autoReset = false; G.e.R.info.reset(); G.draw(.016); const r = G.e.R.info.render, s = 'x ' + G.p.x.toFixed(1) + ' y ' + G.p.y.toFixed(1) + ' ' + G.p.st + ' hp ' + G.hp + ' 畫 ' + r.calls + ' 次 ' + Math.round(r.triangles / 1000) + 'k'; return s; })); }
  } await b.close(); sv.close(); })();
