// 拍怎麼玩
const ROOT0 = require('path').join(__dirname, '../../..');
// node how2.js 前綴 寬x高 ：World One 的「怎麼玩」第 3 步，照時間拍 6 張
const { chromium } = require('/opt/node22/lib/node_modules/playwright'); const R = process.env.ROOT || ROOT0;
(async () => { const [pre, wh] = process.argv.slice(2), [w, h] = wh.split('x').map(Number); const sv = await require(R + '/tools/serve.js').serve(); const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const p = await b.newPage({ viewport: { width: w, height: h } }); p.on('pageerror', e => console.log('ERR', e.message, (e.stack || '').split('\n').slice(1, 3).join(' ')));
  await p.goto(sv.url.replace(/\/$/, '') + '/listen/2026-12-25_W1/index.html?man=1&dpr=1&q=2&g=3'); await p.waitForFunction('window.ready', null, { timeout: 90000 }); await p.waitForTimeout(700);
  await p.evaluate(() => { W1.mute = 1; W1.nmFast = 1; [...document.querySelectorAll('.w1m button')].filter(x => /開始/.test(x.textContent))[0].click(); });
  const run = (c, s) => p.evaluate(async ([c, s]) => { const f = new Function('G', 'return ' + c); for (let i = 0; i < s * 60; i++) { if (f(G)) return +(i / 60).toFixed(1); G.step(1 / 60); if (i % 20 === 0) await new Promise(r => setTimeout(r, 8)); } return -1; }, [c, s]);
  const shot = async n => { await p.evaluate(() => { G.labels(); G.draw(.016); G.draw(.016); }); await p.screenshot({ path: pre + n + '.jpg', type: 'jpeg', quality: 86 }); };
  console.log('示範', await run('G._how', 10), await run('G._how&&G._how.n===3&&G.H.sq', 40)); let n = 0; await run('0', .3); await shot(n++);
  console.log(await run('G.H.en', 12)); await run('0', .35); await shot(n++); await run('0', 1.2); await shot(n++); console.log('大字', await run('document.querySelector(".wn")', 9)); await run('0', .3); await p.waitForTimeout(350); await shot(n++); console.log('換你了', await run('G._how&&G._how.end', 20)); await run('0', .3); await shot(n++);
  await b.close(); sv.close(); })();
