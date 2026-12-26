// 拍影片的每一格
const ROOT0 = require('path').join(__dirname, '../../..');
// node film.js 資料夾 寬x高 "參數" 幾秒 每秒幾張 "開始前的動作" [存png=1] ＝ 固定時間一格一格算，每格截圖（影片、連續圖用）；自己玩：bot 在參數裡
const { chromium } = require('/opt/node22/lib/node_modules/playwright'), fs = require('fs'), R = process.env.ROOT || ROOT0;
(async () => { const [dir, vp, qs, secs, fps, pre, dsf] = process.argv.slice(2), [W, H] = vp.split('x').map(Number), sv = await require(R + '/tools/serve.js').serve(), br = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); fs.mkdirSync(dir, { recursive: true });
  const p = await br.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: +dsf || 1 }); p.on('pageerror', e => console.log('ERR', e.message, (e.stack || '').split('\n').slice(1, 4).join(' | '))); await p.route('**/*', r => /firebase|script\.google/.test(r.request().url()) ? r.abort() : r.continue());
  await p.addInitScript(() => { try { localStorage.a3q = 3; } catch (e) { } }); await p.goto(sv.url + '/listen/2026-12-26_FT/index.html?man=1&dpr=1&q=3&' + qs); await p.waitForFunction(() => window.ready === 1, null, { timeout: 90000 }).catch(e => console.log('沒有準備好')); await p.waitForTimeout(700); await p.evaluate(() => { document.getElementById('ld').style.display = 'none'; W1.mute = 1; document.querySelectorAll('style').forEach(() => { }); });
  if (pre) { const r = await p.evaluate(async c => { try { return JSON.stringify(await eval(c)); } catch (e) { return 'X ' + e.message; } }, pre); if (r) console.log('pre', r); }
  const n = Math.round(secs * fps), k = Math.max(1, Math.round(60 / fps)); let log = ''; const t0 = Date.now();
  for (let i = 0; i < n; i++) { const m = await p.evaluate(([k, dt]) => { for (let j = 0; j < k; j++) D.step(dt); D.e.render(); return [D.mode, D.busy ? 1 : 0, D.i]; }, [k, 1 / (fps * k)]); await p.screenshot({ path: dir + '/' + String(i).padStart(4, '0') + '.jpg', type: 'jpeg', quality: 88 }); if (m.join() !== log) { log = m.join(); console.log((i / fps).toFixed(2), log); } }
  console.log('用了', ((Date.now() - t0) / 1000).toFixed(0), '秒', n, '張'); await br.close(); sv.close(); })();
