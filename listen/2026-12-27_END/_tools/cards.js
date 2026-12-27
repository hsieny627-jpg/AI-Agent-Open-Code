// 預覽頁的照片：node listen/2026-12-27_END/_tools/cards.js 輸出資料夾 [3|4|pl]  ➜ jpg（再用 PIL 縮小存 webp 到 ph/）
const { chromium } = require('/opt/node22/lib/node_modules/playwright'), path = require('path'), R = path.join(__dirname, '../../..');
const out = process.argv[2], WHAT = (process.argv[3] || '3,4,pl').split(','), ONLY = process.env.PL ? process.env.PL.split(',') : null;
const STY = { 3: { top: { pl: 'cast', e3: 'wing', e2: 'gate', e1: 'comet', fi: 'firework', cd: 'flip' }, pro: { pl: 'sanc' } }, 4: { top: { pl: 'colo', e3: 'spiral', e2: 'wing', e1: 'gate', fi: 'pets', cd: 'rise' }, pro: { pl: 'moon2' } } };
(async () => {
  const sv = await require(R + '/tools/serve.js').serve(), b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const open = async (g, step, sty, vp) => {
    const p = await b.newPage({ viewport: vp || { width: 1280, height: 720 } }); p.on('pageerror', e => console.log('ERR', e.message)); p.on('response', r => { if (r.status() >= 400) console.log(r.status(), r.url()); });
    await p.addInitScript(() => { window.manual = 1; }); await p.goto(sv.url.replace(/\/$/, '') + '/listen/2026-12-27_END/dev.html');
    await p.evaluate(([g, step, sty]) => { W1.manual = 1; W1.mute = 1; window.FN = new W1.Fin(document.getElementById('w'), W1.finDemo(g), { q: 3, dpr: 1, step: step, sty: sty, muK: { top: 'pomp', pro: 'glow' } }); window.ST = FN.st; FN.mu.play = function () { }; ST.up(1 / 30); }, [g, step, sty]);
    await wait(p); return p;
  };
  const wait = async p => { for (let i = 0; i < 300; i++) { if (!(await p.evaluate(() => E3.pend()))) { await p.waitForTimeout(400); if (!(await p.evaluate(() => E3.pend()))) return; } await p.waitForTimeout(120); } console.log('下載等太久'); };
  const till = (p, x) => p.evaluate(x => { const f = new Function('return (' + x + ')'); let n = 0; while (!f() && n < 2700) { ST.up(1 / 30); n++; } return n; }, x), go = (p, s) => p.evaluate(s => { for (let i = 0; i < s * 30; i++) ST.up(1 / 30); }, s);
  const shot = async (p, n) => { await p.evaluate(() => { document.querySelectorAll('.fnB,.fnM').forEach(x => { x.style.visibility = window.SHOWB ? '' : 'hidden'; }); ST.e.render(); }); await p.waitForTimeout(350); await p.screenshot({ path: path.join(out, n + '.jpg'), type: 'jpeg', quality: 94 }); console.log(n); };
  if (WHAT.includes('1b')) for (const g of [3, 4]) { const p = await open(g, 1, STY[g]); await go(p, 3.2); await shot(p, g + '_1b'); await p.close(); }
  for (const g of [3, 4]) if (WHAT.includes(String(g))) {
    let p = await open(g, 1, STY[g]); await go(p, 3.2); await shot(p, g + '_1b'); await till(p, "FN.sub==='end'"); await go(p, .8); await shot(p, g + '_1');
    await p.evaluate(() => FN.go(2)); await till(p, "FN.sub==='list'"); await go(p, 1.2); await p.evaluate(() => { FN.one(0); }); await till(p, "FN.sub==='oneend'"); await go(p, .6); await shot(p, g + '_2');
    await p.evaluate(() => FN.keys()); await till(p, "FN.sub==='end'"); await go(p, .8); await shot(p, g + '_2b'); await p.close();
    p = await open(g, 3, STY[g]); await till(p, 'FN.run.on'); await wait(p); await till(p, 'ST.t-FN.run.t0>FN.run.c+2.4'); await shot(p, g + '_3'); await till(p, "FN.sub==='end'"); await go(p, 1.2); await shot(p, g + '_3b'); await p.close();
    p = await open(g, 4, STY[g]); await till(p, 'FN.run.on'); await wait(p); await till(p, 'ST.t-FN.run.t0>FN.run.c+1.2'); await shot(p, g + '_4'); await till(p, "FN.sub==='end'"); await go(p, 1.2); await shot(p, g + '_4b'); await p.close();
  }
  if (WHAT.includes('pl')) for (const k of ONLY || ['stad', 'cast', 'neon', 'volc2', 'auro', 'crys3', 'base', 'stage5', 'colo', 'stage4', 'moon2', 'sanc', 'cloud', 'gard', 'sea', 'stage3']) {
    const pro = ['moon2', 'sanc', 'cloud', 'gard', 'sea', 'stage3'].includes(k), p = await open(3, pro ? 4 : 3, pro ? { pro: { pl: k } } : { top: Object.assign({}, STY[3].top, { pl: k, fi: 'ring' }) }, { width: 960, height: 540 });
    await till(p, 'FN.run.on'); await wait(p); await till(p, pro ? 'ST.t-FN.run.t0>FN.run.c+1.4' : 'ST.t-FN.run.t0>FN.run.c+7.9'); await p.evaluate(() => { ST.ui.style.visibility = 'hidden'; document.querySelectorAll('.w1ui *').forEach(x => { x.style.visibility = 'hidden'; }); }); await shot(p, 'p_' + k); await p.close();
  }
  await b.close(); sv.close();
})().catch(e => { console.log('X', e.message); process.exit(1); });
