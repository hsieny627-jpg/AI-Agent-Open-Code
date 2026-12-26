// 拍封面
const ROOT0 = require('path').join(__dirname, '../../..');
// node cov.js 輸出前綴 寬x高 [年級] ：封面
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => { const [out, wh, g] = process.argv.slice(2), [w, h] = wh.split('x').map(Number); const sv = await require((process.env.ROOT || ROOT0) + '/tools/serve.js').serve(); const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: w, height: h } }); p.on('pageerror', e => console.log('ERR', e.message, (e.stack || '').split('\n').slice(1, 5).join(' < ').replace(/http:..localhost:[0-9]*./g, ''))); p.on('console', m => { if (m.type() === 'error') console.log('C', m.text().slice(0, 200)); });
  await p.goto(sv.url.replace(/\/$/, '') + '/listen/2026-12-25_W1/index.html?q=2&dpr=1&how=0' + (g ? '&g=' + g : '') + (process.env.A || '')); await p.waitForFunction('window.ready', null, { timeout: 60000 }); await p.waitForTimeout(+(process.env.T || 6000)); if (process.env.EV) { console.log(await p.evaluate(process.env.EV)); await p.waitForTimeout(+(process.env.T2 || 3000)); } await p.screenshot({ path: out, type: 'jpeg', quality: 88 }); console.log('ok'); await b.close(); sv.close(); process.exit(0); })();
