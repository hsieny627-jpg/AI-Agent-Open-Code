/* vs/_rec2.js — 不是 3D 的玩法也錄成示範影片：四選一 four、答對就出招 stk、6 種答題方式 dragon tf spot train balloon（2027-01-01；跟 vs/_rec.js 同一套，產生 vs/clip/名字.mp4＋名字.jpg）
 *   TMP=暫存資料夾 node vs/_rec2.js four stk …   一種約 20 秒
 * 做法：打開試玩的真畫面（vs/index.html?try=…，一個人、整個畫面），時間用 Playwright 的假時鐘一格一格推；小手 ＝ 這支程式畫的，點的是真的按鈕。題目 ＝ 題庫真的那一題 Who’s he?
 * 🔒 不連外面、不記成績。先跑 node vs/_build.js。 */
const { enc, serve, chromium, TMP, W, H, FPS } = require('./_rec.js'), fs = require('fs'), path = require('path');
const L = process.argv.slice(2);
/* 在網頁裡面跑：換題目、畫小手、決定下一個要點哪裡 */
function setup(m) {
  VSTP.stop();
  const S = VS.st(), B = VS.bk(), i = B.findIndex(q => q.f === 'whoh' && q.w === 'brother'), pm = m === 'four' || m === 'stk' ? '' : m;
  let n = 0;
  VS._show(0, i, pm);
  const c = S.cur.q[0]; c.t0 = Date.now(); c.rd = 0; S.cur.t0 = Date.now(); VS._draw(0);
  if (m === 'tf') while (!document.querySelector('#h0 .vtf2') && ++n < 80) VS._draw(0);   /* 這一段要演「不對 ➜ 點錯的字」*/
  document.getElementById('vmode').textContent = '';
  const f = document.createElement('div'); f.id = 'rhand';
  f.innerHTML = '<svg viewBox="0 0 100 100" width="96" height="96"><path d="M24 8c6 0 10 4 11 10l5 28 1-6c1-5 5-8 10-7 4 1 6 4 6 8 2-3 5-5 9-4 5 1 7 5 6 10 2-2 5-3 8-2 5 2 6 6 5 11l-3 18c-3 14-12 22-26 22-13 0-20-5-27-15L14 62c-3-5-2-9 2-12 3-2 7-2 10 1L14 20C12 13 17 8 24 8z" fill="#ffe0bd" stroke="#17103c" stroke-width="5" stroke-linejoin="round"/></svg><i></i>';
  f.style.cssText = 'position:fixed;left:0;top:0;z-index:99999;pointer-events:none;width:0;height:0';
  f.firstChild.style.cssText = 'position:absolute;left:-22px;top:-9px;transform-origin:22% 10%;filter:drop-shadow(0 4px 6px rgba(0,0,0,.6))';
  f.lastChild.style.cssText = 'position:absolute;left:-34px;top:-34px;width:68px;height:68px;border-radius:50%;border:6px solid #FFE13A;box-sizing:border-box;opacity:0';
  document.body.appendChild(f);
  const $ = s => document.querySelector(s), $$ = s => [].slice.call(document.querySelectorAll(s)), hold = new Map();
  const R = window.R = { x: 760, y: 700, wait: .8, t: 0, end: 0, log: [] };
  R.next = () => {
    if (m === 'tf') { R.a = (R.a || 0) + 1; return R.a === 1 ? () => $('#h0 .vtf2') : R.a === 2 ? () => $('#h0 .vtw.bad') : null; }
    if (m === 'spot') { R.a = (R.a || 0) + 1; return R.a === 1 ? () => $('#h0 .vsw.bad') : R.a === 2 ? () => $('#h0 .vfx[data-o="0"]') : null; }
    if (m === 'train') {
      if (R.a === 'go') return null;
      if (R.b != null) { const j = R.b; R.b = null; return () => $$('#h0 .vcar')[j]; }
      const o = S.cur.q[0].tr.o, j = o.findIndex((w, x) => w !== x);
      if (j < 0) { R.a = 'go'; return () => $('#h0 .vgo'); }
      R.b = o.indexOf(j); return () => $$('#h0 .vcar')[j];
    }
    if (R.a) return null; R.a = 1; return () => $('#h0 .vb[data-o="0"]');
  };
  R.step = dt => {
    R.t += dt;
    document.getAnimations().forEach(a => { try { if (!hold.has(a)) { a.pause(); hold.set(a, 1); } const T = a.effect && a.effect.getComputedTiming(), e = T ? T.endTime : 0; a.currentTime = (a.currentTime || 0) + dt * 1000; if (e !== Infinity && a.currentTime >= e) a.finish(); } catch (x) { } });
    const st = $('#vstk');
    if (R.end) R.end += dt;
    else if (R.go) {
      const e = R.go(), r = e && e.getBoundingClientRect();
      if (!r || !r.width) R.go = null;
      else {
        const X = r.left + r.width * .6, Y = r.top + r.height * .55; R.u += dt / .55;
        const k = Math.min(1, R.u), z = k * k * (3 - 2 * k); R.px = R.x + (X - R.x) * z; R.py = R.y + (Y - R.y) * z;
        if (R.u >= 1.2 && !R.dn) { R.dn = 1; R.log.push(R.t.toFixed(1)); e.click(); }
        if (R.u >= 1.6) { R.x = R.px; R.y = R.py; R.go = null; R.wait = m === 'spot' || m === 'tf' ? .5 : .15; }
      }
    } else if (R.wait > 0) R.wait -= dt;
    else {
      R.u = 0; R.dn = 0;
      if (st && !R.k && st.querySelector('[data-k="0"] button')) { R.k = 1; R.x = 760; R.y = 700; R.go = () => $('#vstk [data-k="0"] button'); }
      else if (!R.k && !S.cur.rev) R.go = R.next();
      R.px = R.x; R.py = R.y;
    }
    const pr = R.go && R.u > 1 && R.u < 1.4, rp = R.go && R.u > 1.2;
    f.style.transform = 'translate(' + (R.go ? R.px : R.x) + 'px,' + (R.go ? R.py : R.y) + 'px)';
    f.firstChild.style.transform = 'scale(' + (pr ? .84 : 1) + ')';
    f.lastChild.style.opacity = rp ? Math.max(0, 1 - (R.u - 1.2) / .4) : 0; f.lastChild.style.transform = 'scale(' + (rp ? .5 + (R.u - 1.2) * 2.4 : .5) + ')';
    f.style.opacity = R.go || !S.cur.rev && !R.k ? 1 : 0;
    /* 什麼時候停：公布答案以後 1.3 秒；出招 ＝ 出招那一頁收起來 */
    if (S.cur.rev && !st && !R.k) R.rv = (R.rv || 0) + dt;
    if (!R.end) { if (m === 'stk' ? R.k && !R.go && !st : R.rv > 1.3) R.end = .001; }
    return { end: R.end, skip: m === 'stk' && R.rv > 1.2 && !R.k };   /* 出招：唸正確答案那幾秒不錄 */
  };
}
async function flat(m, b, sv) {
  const c = await b.newContext({ viewport: { width: W, height: H }, hasTouch: true }), p = await c.newPage(), D = path.join(TMP, m + '@' + Date.now()), er = [];
  fs.mkdirSync(D, { recursive: true }); p.on('pageerror', e => er.push(String(e).slice(0, 200)));
  await p.route(u => u.href.indexOf(sv.url) !== 0 && !/^(data|blob):/.test(u.href), r => r.abort());
  await p.addInitScript(() => { window.__QTSKIP = 1; window.__VSM = [[0, 2, 9], [3, 4, 5]]; HTMLMediaElement.prototype.play = function () { const a = this; setTimeout(() => a.dispatchEvent(new Event('ended')), 1500); return Promise.resolve(); }; });
  await p.clock.install({ time: new Date('2027-01-04T08:30:00+08:00') });
  await p.goto(sv.url + '/vs/index.html?try=' + m + '&one=1&g=4'); await p.waitForSelector('#vtg');
  await p.evaluate(() => { VSTP.stop(); document.getElementById('vtg').click(); }); await p.clock.runFor(100); await p.waitForLoadState('networkidle').catch(() => 0);
  await p.evaluate(setup, m);
  let i = 0, st = {};
  for (let k = 0; k < FPS * 30 && !(st.end > 0); k++) {
    await p.clock.runFor(Math.round(1000 / FPS)); st = await p.evaluate(dt => R.step(dt), 1 / FPS) || {};
    if (process.env.LOG && k % 6 === 0) console.log(m, k, JSON.stringify(await p.evaluate(() => ({ rv: R.rv, rev: VS.st().cur.rev, go: !!R.go, u: R.u, a: R.a, r: VS.st().r, wait: R.wait }))));
    if (!st.skip && !(m === 'stk' && st.end > 0)) await p.screenshot({ path: path.join(D, String(i++).padStart(4, '0') + '.jpg'), type: 'jpeg', quality: 94 });
  }
  const lg = await p.evaluate(() => R.log); await c.close(); console.log(m, i + ' 格', (i / FPS).toFixed(1) + ' 秒', '點 ' + lg.join('、'), er[0] || '');
  if (i > 20) enc(m, D);
}
(async () => {
  const sv = await serve(), b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  await Promise.all(L.map(m => flat(m, b, sv).catch(e => console.log(m, '停住', String(e.stack || e).slice(0, 400)))));
  await b.close(); sv.close();
})();
