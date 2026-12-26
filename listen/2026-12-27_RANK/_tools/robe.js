// 戰袍 拍照：node listen/2026-12-27_RANK/_tools/robe.js 輸出.png 寬x高 'shot 的 JSON' [who]
const { chromium } = require('/opt/node22/lib/node_modules/playwright'), R = require('path').join(__dirname, '../../..');
(async () => { const [out, vp, js, who] = process.argv.slice(2), [w, h] = vp.split('x').map(Number), sv = await require(R + '/tools/serve.js').serve(), b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }); p.on('pageerror', e => console.log('ERR', e.message, (e.stack || '').split('\n').slice(1, 3).join(' ; '))); p.on('response', r => { if (r.status() >= 400) console.log(r.status(), r.url()); });
  await p.goto(sv.url + '/listen/2026-12-27_RANK/dev.html?who=' + (who || 'b24')); await p.waitForFunction(() => window.ok === 1 && window.ok2 === 1, null, { timeout: 60000 }); const L = JSON.parse(js), A = Array.isArray(L) ? L : [L];
  await p.evaluate(o => shot(o), A[0]); await p.waitForTimeout(600); await p.waitForFunction('E3.pend() === 0', null, { timeout: 60000 }).catch(() => console.log('圖沒到齊')); await p.waitForTimeout(500);
  for (let i = 0; i < A.length; i++) { await p.evaluate(o => shot(o), A[i]); await p.waitForTimeout(500); console.log(await p.evaluate(o => shot(o), A[i])); await p.screenshot({ path: A.length > 1 ? out.replace(/(\.\w+)$/, '_' + i + '$1') : out }); }
  await b.close(); sv.close(); })();
