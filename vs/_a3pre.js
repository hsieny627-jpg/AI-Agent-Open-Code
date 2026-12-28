/* node vs/_a3pre.js — 真的打開「你就是主角」7 種玩法，記下每一種開場以前下載的圖、模型 ➜ vs/_a3pre.json
 * （答題的時候先在背景下載下一場；vs/_a3.js warm()）。改了場地、主角、武器、特效的圖以後要重跑，再 node vs/_build.js。 */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
(async () => {
  const sv = await require('../tools/serve.js').serve(), b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), O = {}, SZ = {};
  for (const m of ['me_blade', 'me_gem', 'me_siege', 'me_light', 'me_hoop', 'me_snake', 'me_race']) {
    const c = await b.newContext({ viewport: { width: 1180, height: 820 }, hasTouch: true }), L = {}; await c.route(u => u.href.indexOf(sv.url) !== 0 && !/^(data|blob):/.test(u.href), r => r.abort()); const p = await c.newPage();
    p.on('pageerror', e => { console.log('✗ ' + m + ' ' + String(e).slice(0, 200)); process.exitCode = 1; });
    p.on('response', async r => { const u = decodeURI(r.url().replace(sv.url, '')).split('?')[0]; if (!/^\/(vs|world1)\/.*\.(webp|png|jpe?g|glb|gltf|bin|json|ktx2?|hdr)$/.test(u) || r.status() >= 400) return; L[u] = 1; try { SZ[u] = (await r.body()).length; } catch (e) { } });
    await p.addInitScript(() => { try { localStorage.a3q = 2; } catch (e) { } window.__VSA3TUT = 0; window.__VSA3PICK = 900; window.__VSA3FRZ = 9e8; window.__VSA3MAX = 9e8; });
    await p.goto(sv.url + '/vs/index.html?try=' + m + '&now=1&g=4&two=1'); await p.waitForFunction(() => window.VSA3 && VSA3.st().G && VSA3.st().G.phase === 'play', null, { timeout: 170000, polling: 300 }); await p.waitForTimeout(1500);
    O[m] = Object.keys(L); console.log(m, O[m].length + ' 個檔', (O[m].reduce((a, u) => a + (SZ[u] || 0), 0) / 1e6).toFixed(2) + ' MB'); await c.close(); }
  const K = Object.keys(O), rel = u => u.indexOf('/vs/') === 0 ? u.slice(4) : '..' + u, all = O[K[0]].filter(u => K.every(m => O[m].indexOf(u) >= 0)), out = { all: all.map(rel) }; K.forEach(m => { out[m] = O[m].filter(u => all.indexOf(u) < 0).map(rel); });
  fs.writeFileSync(path.join(__dirname, '_a3pre.json'), JSON.stringify(out, null, 0).replace(/"\],/g, '"],\n').replace(/\{"all"/, '{\n"all"') + '\n'); console.log('✅ vs/_a3pre.json：共用 ' + all.length + ' 個檔'); await b.close(); process.exit(process.exitCode || 0); })().catch(e => { console.log('✗', String(e.stack || e).slice(0, 400)); process.exit(1); });
