/* vs/_rec.js — 把每一種「你就是主角」真的玩一次，錄成示範影片（2027-01-01；老師 2026-12-31 訊息 185：「不知道現在要點選什麼？下一步點選什麼。」➜ 大螢幕〔▶ 看動畫〕、平板開始頁都放這一段）
 *   TMP=暫存資料夾 node vs/_rec.js me_hoop me_blade …   一種約 1～2 分鐘；產生 vs/clip/名字.mp4＋名字.jpg（第一張畫面）
 * 做法：打開試玩的真畫面（一個人、整個畫面），時間由這支程式一格一格推（一秒 15 格），手指 ＝ 遊戲自己的小手，照那一種操作的路走：放好一句 She is tall. ➜ 大招。
 * 不是 3D 的玩法（四選一、答對就出招、6 種答題方式）在下面 vs/_rec2.js 那一支。
 * 🔒 不連外面、不記成績。改了某一種玩法的畫面 ➜ 重錄那一種就好。每錄一次 ＝ 一個新的暫存資料夾（名字＋時間），不會刪掉任何東西。 */
const { chromium } = require('playwright'), { serve } = require('../tools/serve.js'), fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const L = process.argv.slice(2), TMP = process.env.TMP || '/tmp/rec', W = 1080, H = 720, FPS = 15, OUT = path.join(__dirname, 'clip'), SAY = [{ w: ['She', 'is', 'tall.'], g: ['她', '是', '高的'], z: '她 很 高。' }, { w: ['He', 'is', 'happy.'], g: ['他', '是', '開心的'], z: '他 很 開心。' }];
/* 一格一格的照片 ➜ 影片＋封面。CUT ＝ 只要到第幾格（賽車的光門比較遠，第一句做完就停）；賽車整個畫面都在動 ➜ 檔案大，壓多一點。ENC=1 ＝ 不重錄，只用上一次的照片重新壓 */
const CUT = { me_drive: 182, me_dv: 182 }, CRF = { me_drive: 33, me_dv: 33, me_race: 32, me_snake: 29 }, PIC = { me_drive: 26, me_dv: 26, me_race: 22, me_blade: 14, me_gem: 28, me_light: 26, me_siege: 26, me_snake: 18, me_hoop: 13, four: 18, stk: 18, dragon: 18, tf: 18, spot: 18, train: 18, balloon: 18 };
function enc(m, D) { const pic = String(PIC[m] || 14).padStart(4, '0') + '.jpg', q = ['-y', '-loglevel', 'error'];
  execFileSync('ffmpeg', q.concat(['-framerate', String(FPS), '-i', path.join(D, '%04d.jpg')], CUT[m] ? ['-frames:v', String(CUT[m])] : [], ['-vf', 'scale=780:520:flags=lanczos', '-c:v', 'libx264', '-profile:v', 'main', '-pix_fmt', 'yuv420p', '-crf', String(CRF[m] || 27), '-preset', 'veryslow', '-movflags', '+faststart', '-an', path.join(OUT, m + '.mp4')]));
  execFileSync('ffmpeg', q.concat(['-i', path.join(D, pic), '-vf', 'scale=780:520:flags=lanczos', '-q:v', '4', path.join(OUT, m + '.jpg')]));
  console.log(m, Math.round(fs.statSync(path.join(OUT, m + '.mp4')).size / 1024) + ' KB', '封面 ' + Math.round(fs.statSync(path.join(OUT, m + '.jpg')).size / 1024) + ' KB'); }
/* 最近一次錄的那個資料夾 */
function newest(m) { return fs.readdirSync(TMP).filter(x => x === m || x.indexOf(m + '@') === 0).map(x => path.join(TMP, x)).sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs)[0]; }
module.exports = { enc, serve, chromium, TMP, W, H, FPS };
if (require.main !== module) return;
if (process.env.ENC) { L.forEach(m => enc(m, newest(m))); process.exit(0); }
(async () => { fs.mkdirSync(OUT, { recursive: true }); const sv = await serve(), b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  await Promise.all(L.map(async m => { const c = await b.newContext({ viewport: { width: W, height: H }, hasTouch: true }), p = await c.newPage(), D = path.join(TMP, m + '@' + Date.now()), er = []; fs.mkdirSync(D, { recursive: true }); p.on('pageerror', e => er.push(String(e).slice(0, 200)));
    await p.route(u => u.href.indexOf(sv.url) !== 0 && !/^(data|blob):/.test(u.href), r => r.abort());
    await p.addInitScript(S => { window.__QTSKIP = 1; window.__VSA3TUT = 0; window.__VSA3RDY = 0; window.__VSA3SEC = 60; window.__VSA3MAX = 9e8; window.__VSA3FRZ = 9e8; window.__VSA3SLOW = 9e8; try { localStorage.setItem('vsme:t1', 'b24'); } catch (e) { }
      /* 開打以前，把句子換成 She is tall.，並且讓遊戲自己的小手看得見 */ let A; Object.defineProperty(window, 'A3', { configurable: true, get: () => A, set: v => { A = v; let f = v.play; Object.defineProperty(v, 'play', { configurable: true, enumerable: true, get: () => f && (x => { x.hand = 1; x.sides.forEach((s, k) => { s.name = k ? '電腦' : '你'; s.say = k ? S.slice().reverse() : S; }); return f.call(v, x); }), set: n => { f = n; } }); } }); }, SAY);
    await p.goto(sv.url + '/vs/index.html?try=' + m + '&one=1&now=1&g=4'); await p.waitForFunction(() => window.A3 && A3.play, null, { timeout: 60000 });
    await p.waitForFunction(() => window.VSA3 && VSA3.st().G && VSA3.st().G.phase === 'play', null, { timeout: 120000 });
    /* 接手時間：遊戲不再自己跑，一格一格推 */
    await p.evaluate(() => { const g = window.G = VSA3.st().G, s = g.s[0]; cancelAnimationFrame(g.raf); g.frame = function () { }; s.bot = 0; g.s[1] && (g.s[1].bot = 0); g.left = 24; const t0 = document.getElementById('vtryb'); if (t0) t0.style.display = 'none';
      const R = window.R = { t: 0, n: 0, idle: 0, end: 0, dn: 0, log: [] }, hold = new Map();
      R.anim = dt => { document.getAnimations().forEach(a => { try { if (!hold.has(a)) { a.pause(); hold.set(a, 1); } const T = a.effect && a.effect.getComputedTiming(), e = T ? T.endTime : 0; a.currentTime = (a.currentTime || 0) + dt * 1000; if (e !== Infinity && a.currentTime >= e) a.finish(); } catch (x) { } }); };
      R.step = dt => { for (let i = 0; i < 2; i++) { const d = dt / 2; g.sim(d); g.e.camUp(d, 0); R.t += d; } if (g.left < 9) g.left = 9; if (s.F.on) { R.idle = 0; } else R.idle += dt; const a = g.actOn();
        if (R.end) { R.end += dt; return; } /* 新賽車：一換字就馬上轉方向盤（不等上一段手指演完），不然會來不及、開進錯的光門 */ const nw = /^(drive|uno)$/.test(g.mode.act) && R.nd && !s.ul && g.need(s) && g.need(s).t !== R.nd; if (s.F.on && !nw) return;
        if (s.ul) { if (!s.ul.go && !R.u && s.ul.t > .55) { R.u = 1; const u = s.ul, x = g.hw / 2, y = (s.cy0 + g.y1) / 2, P = []; let i; if (u.k === 'up' || u.k === 'flick') for (i = 0; i <= 8; i++) P.push([x, y + 64 - i * 20, i < 8 ? 1 : 0]); else if (u.k === 'down') for (i = 0; i <= 8; i++) P.push([x, y - 50 + i * 16, i < 8 ? 1 : 0]); else if (u.k === 'tap') P.push([x + 40, y + 50, 0], [x, y, 0], [x, y, 1], [x, y, 0]); else if (u.k === 'right') for (i = 0; i <= 8; i++) P.push([x - 110 + i * 30, y, i < 8 ? 1 : 0]); else if (u.k === 'ring') for (i = 0; i <= 18; i++) P.push([x + Math.cos(i / 16 * 6.4 - 1.57) * 62, y + Math.sin(i / 16 * 6.4 - 1.57) * 62, i < 18 ? 1 : 0]); else P.push([x, y, 1], [x, y, 1], [x, y, 1], [x, y, 1]); g.finger(s, P, u.k === 'ring' ? 1 : u.k === 'hold' ? .9 : .55); R.log.push('大招 ' + u.k + ' ' + R.t.toFixed(1)); } return; }
        if (R.u) { R.end = .001; return; }
        if (!g.need(s) || a.wait && a.wait(g, s, s.A) || s.hold || !nw && R.idle < .42) return; const nd = g.need(s), q = s.tiles.filter(z => !z.dead && z.t === nd.t)[0]; if (!q) return; R.nd = nd.t; R.n++; R.log.push(nd.t + ' ' + R.t.toFixed(1)); let P = a.path(g, s, q, 1), du = (a.dur || 1.5) * .8; if (g.mode.act === 'drive') { /* 新賽車：手指一直按著（加速），滑到對的車道，衝過光門 */ const x = P[0][0], X = P[4][0], y = P[0][1]; P = [[x, y, 1], [x, y, 1], [(x + X) / 2, y, 1]]; for (let i = 0; i < 9; i++) P.push([X, y, 1]); du = 2.35; } if (g.mode.act === 'uno') { /* 一個畫面的賽車：滑多少，車就動多少 ➜ 從手指現在的地方開始滑 */ const on = s.F.on, x = on ? s.F.x : P[0][0], y = on ? s.F.y : P[0][1], X = x + P[4][0] - P[0][0]; P = [[x, y, 1], [x, y, 1], [(x + X) / 2, y, 1]]; for (let i = 0; i < 9; i++) P.push([X, y, 1]); du = 2.35; } g.finger(s, P, du); }; });
    let i = 0, go = 1; for (; go && i < FPS * 16; i++) { go = await p.evaluate(dt => { R.step(dt); R.anim(dt); G.e.render(); return R.end < 1.1; }, 1 / FPS); await p.evaluate(() => new Promise(z => requestAnimationFrame(() => setTimeout(z, 0)))); await p.screenshot({ path: path.join(D, String(i).padStart(4, '0') + '.jpg'), type: 'jpeg', quality: 94 }); }
    const lg = await p.evaluate(() => R.log); await c.close(); console.log(m, i + ' 格', (i / FPS).toFixed(1) + ' 秒', lg.join('｜'), er[0] || ''); if (i < 20) return;
    enc(m, D); }));
  await b.close(); sv.close(); })().catch(e => { console.log('停住', String(e.stack || e).slice(0, 500)); process.exit(1); });
