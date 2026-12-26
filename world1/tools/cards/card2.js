// 戰士卡（第 2～7 階 ＝ 升階典禮最後的樣子：每一階自己的武器、戰袍、翅膀、神環）：SF=2 node world1/tools/cards/card2.js 輸出前綴 b24|b25 1,2,3,4,5,6 ➜ png（1200x1600）；再縮成 720x960 存 world1/rk/c24_1.webp
// 第 1 階（見習戰士）還是 card.js 拍的那一張
const { chromium } = require('/opt/node22/lib/node_modules/playwright'), R = require('path').join(__dirname, '../../..');
/* 鏡頭 [離多遠, 看多高, 左右, 鏡頭高, 從哪個角度看]：武器舉高的要遠一點；第 4 階的劍會擋到臉 ➜ 從旁邊一點看 */
const CAM = { 1: [4.5, 1.30, 0, .95], 2: [4.4, 1.26, 0, .95], 3: [4.1, 1.42, .02, 1.05, .55], 4: [4.7, 1.34, .05, .95], 5: [4.4, 1.26, 0, .95], 6: [4.3, 1.22, 0, .95] };
(async () => { const [pre, who, L] = process.argv.slice(2), SF = +(process.env.SF || 1), sv = await require(R + '/tools/serve.js').serve(), b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const i of L.split(',').map(Number)) {
    const p = await b.newPage({ viewport: { width: 600, height: 800 }, deviceScaleFactor: SF }); p.on('pageerror', e => console.log('ERR', e.message)); await p.addInitScript(() => { try { localStorage.w1_seen = '1'; localStorage.w1_rule = '9'; } catch (e) { } });
    await p.goto(sv.url.replace(/\/$/, '') + '/listen/2026-12-25_W1/index.html?man=1&auto=1&how=0&rk=1&rules=0&g=3&q=3&dpr=' + SF + '&pt0=' + [0, 1000, 4000, 10000, 20000, 40000, 80000][i - 1]); await p.waitForFunction('window.ready', null, { timeout: 90000 });
    await p.evaluate(([who, i]) => { W1.unlock(); W1.mute = 1; W1.manual = 1; const h = G.hero; if (h.who !== who) h.wear(who); W1.RK.cerPre(i, !!W1.WHO[who].male); }, [who, i]); await p.waitForFunction(w => G.hero.rig && G.hero.who === w, who, { timeout: 60000 }); await p.evaluate(() => { for (let k = 0; k < 90; k++) G.step(1 / 60); }); await p.waitForTimeout(700); await p.evaluate(() => { for (let k = 0; k < 40; k++) G.step(1 / 60); });
    const end = await p.evaluate(i => { const K = W1.RK; G.pt = (G.pt || 0) + Math.max(0, K.L[i].m + 120 - K.tot(G)); G.ptV = G.pt; window.CC = K.cer(G, i); return CC.end; }, i);
    for (let g = 0; g < 900; g++) { const d = await p.evaluate(t => { for (let k = 0; k < 12 && CC.t < t; k++) CC.up(1 / 60); return CC.t >= t; }, end + 6.5); if (d) break; await p.waitForTimeout(6); }
    await p.evaluate(c => { document.querySelectorAll('.w1ui').forEach(d => { d.style.display = 'none'; }); CC.cd = [[Math.sin(c[4] === undefined ? .10 : c[4]) * c[0] + c[2], c[3], Math.cos(c[4] === undefined ? .10 : c[4]) * c[0]], [c[2], c[1], 0], 38]; for (let k = 0; k < 6; k++) CC.up(1 / 60); G.e.render(); }, CAM[i]); await p.screenshot({ path: pre + i + '.png' }); await p.close(); console.log(who, i, 'ok');
  } await b.close(); sv.close(); })();
