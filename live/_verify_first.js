/* live/_verify_first.js — 2026-12-26（老師訊息 63 第 2 點）：現場任務沒選班級 ＝ 下面全部上鎖＋三格圖示友善提醒；選了 ＝ 馬上打開。只印失敗項和一行總結。
 *   node live/_verify_first.js　（VP=0～3 只量一種螢幕）假的資料庫、假的成績伺服器，絕對不連真的。 */
const { chromium } = require('/opt/node22/lib/node_modules/playwright'), path = require('path'), { make } = require('../score/_gas_stub.js');
const ROOT = path.join(__dirname, '..'), PW = 'pw-verify', U0 = 'https://script.test/exec', F = []; let n = 0; const ok = (c, m) => { n++; if (!c) F.push(m); };
const VPS = [[1920, 1080], [1024, 768], [820, 1180], [1180, 820]], VP = process.env.VP === undefined ? VPS : [VPS[+process.env.VP]];
(async () => {
  const sv = await require('../tools/serve.js').serve(), br = await chromium.launch();
  await Promise.all(VP.map(async vp => { const T = vp.join('x') + '：', G = make({ TEACHER_PW: PW }), DB = {}, ctx = await br.newContext({ viewport: { width: vp[0], height: vp[1] }, hasTouch: vp[0] < 1900 });
    await ctx.route(/firebaseio\.com|firebasedatabase\.app|script\.google\.com/, r => { F.push(T + '想連真的 ' + r.request().url().slice(0, 40)); r.abort(); });
    await ctx.addInitScript(u => { window.__SCNOJIT = 1; window.__FDREAL = 1; Object.defineProperty(window, 'SCORE_URL', { get: () => u, set: () => {} }); Object.defineProperty(window, 'LIVE_DB', { get: () => 'https://fake.test', set: () => {} }); try { localStorage.setItem('lv_fd', 'c'); } catch (e) {} }, U0);
    await ctx.route(/fake\.test/, r => r.fulfill({ contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: 'null' }));
    await ctx.route(U0 + '**', r => { const q = Object.fromEntries(new URL(r.request().url()).searchParams); return r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(r.request().method() === 'POST' ? G.post(r.request().postData()) : G.get(q)) }); });
    const p = await ctx.newPage(); p.on('pageerror', e => F.push(T + 'JS：' + e.message)); await p.goto(sv.url + '/live/host.html'); await p.waitForTimeout(400); await p.fill('#pw', PW); await p.click('#pwgo'); await p.waitForFunction(() => document.querySelector('.fsx1'), { timeout: 8000 });
    await p.waitForTimeout(500);
    /* ① 上鎖的樣子：第一個畫面就看得到、字夠大、每一顆都按不到 */
    const a = await p.evaluate(() => { const S = document.querySelector('.fsxS'), r = S && S.getBoundingClientRect(), fs = e => parseFloat(getComputedStyle(e).fontSize), all = [...document.querySelectorAll('.fsxB button,.fsxB input')], hit = [];
      all.forEach(b => { const q = b.getBoundingClientRect(); if (q.width < 4 || q.bottom < 0 || q.top > innerHeight - 4) return; const e = document.elementFromPoint(q.left + q.width / 2, Math.min(innerHeight - 3, q.top + q.height / 2)); if (e && e.closest('.fsxB')) hit.push(b.textContent.slice(0, 12)); });
      const c = [...document.querySelectorAll('[data-sc]')].map(b => { const q = b.getBoundingClientRect(), e = document.elementFromPoint(q.left + q.width / 2, q.top + q.height / 2); return !!e && !!e.closest('[data-sc]'); });
      return { S: !!S, bot: r && r.bottom, ih: innerHeight, sw: document.documentElement.scrollWidth <= innerWidth + 1, f: S ? [...S.querySelectorAll('b,.fsxt,.fsxc')].map(fs) : [], t: S ? S.innerText.replace(/\s+/g, '|') : '', n: all.length, hit, c, ask: document.querySelector('.fsx1').classList.contains('ask'), sb: document.querySelectorAll('#hset .sbox').length, w: S ? [...S.querySelectorAll('.fsxf>b')].every(b => b.scrollWidth <= b.clientWidth + 1 && b.getBoundingClientRect().height < fs(b) * 1.5) : 0, tl: S ? S.querySelector('.fsxt').getBoundingClientRect().height / fs(S.querySelector('.fsxt')) : 9 }; });
    ok(a.S && a.ask, T + '沒有上鎖／沒有先點班級'); ok(a.bot <= a.ih, T + '三格小動畫沒有整個看得到 ' + a.bot + '>' + a.ih); ok(a.sw, T + '左右超出畫面'); ok(a.f.every(x => x >= 26), T + '字太小 ' + a.f); ok(a.w && a.tl < 1.6, T + '字折行 ' + a.tl);
    ok(/點班級/.test(a.t) && /鎖打開/.test(a.t) && /選遊戲/.test(a.t) && /先點班級/.test(a.t), T + '字不對 ' + a.t); ok(!/[✖❌⚠]|錯|不行|禁止/.test(a.t), T + '不夠友善 ' + a.t);
    ok(a.n > 8 && !a.hit.length, T + '上鎖了還按得到：' + a.hit.join('、')); ok(a.c.length === 8 && a.c.every(Boolean), T + '班級按不到'); ok(a.sb === 2, T + '還沒選班級就出現後面的步驟 ' + a.sb);
    /* ② 老師訊息 65：只要圖示，不要動畫 ➜ 這一塊沒有任何動畫 */
    const mv = await p.evaluate(() => [...document.querySelectorAll('.fsx1,.fsx1 *,.fsxS,.fsxS *')].filter(e => getComputedStyle(e).animationName !== 'none').map(e => e.className).slice(0, 4)); ok(!mv.length, T + '還有會動的東西 ' + mv);
    ok(await p.evaluate(() => { const S = document.querySelectorAll('.fsxS .fsxp'); return S.length === 3 && !!S[0].querySelector('.fsxh svg') && !!S[1].querySelector('svg g[transform]') && S[2].querySelectorAll('.fsxg').length === 3; }), T + '三格圖示不完整');
    /* ③ 點上鎖的地方：① 再亮一次、換一句友善的話，畫面沒有換 */
    const q = await p.evaluate(() => { const r = document.querySelector('.fsxB').getBoundingClientRect(); return [r.left + 60, Math.min(innerHeight - 8, r.top + 30)]; }); await p.mouse.click(q[0], q[1]); await p.waitForTimeout(150);
    const b = await p.evaluate(() => ({ h: document.querySelector('.fsx1').classList.contains('hey'), t: document.querySelector('.fsxt').textContent, s: H.scr, c: H.cls || '', y: document.querySelector('.fsx1').getBoundingClientRect().top })); ok(b.h && /從上面開始/.test(b.t) && b.s === 'hset' && !b.c && b.y >= 0, T + '點上鎖的地方反應不對 ' + JSON.stringify(b));
    /* ④ 點班級 ＝ 馬上打開 */
    await p.click('[data-sc="402"]'); await p.waitForTimeout(120); const c = await p.evaluate(() => ({ l: !!document.querySelector('.fsxL,.fsxS,.fsx1.ask'), t: document.querySelector('.fsx1 h2').innerText.replace(/\s+/g, '') })); ok(!c.l && /402班✔/.test(c.t), T + '選了班級沒有打開 ' + JSON.stringify(c));
    await p.click('[data-fdo="m"]'); await p.waitForTimeout(200); ok(await p.evaluate(() => FDS.o === 'm' && !!document.querySelector('[data-fdp="m"] [data-crt]')), T + '選了班級以後資料夾打不開');
    for (const k of ['304', '307', '311', '406', '409', '410', '400']) { await p.click('[data-sc="' + k + '"]'); await p.waitForTimeout(60); ok(await p.evaluate(k => H.cls === k && !document.querySelector('.fsxL') && document.querySelector('[data-sc="' + k + '"]').classList.contains('on'), k), T + k + ' 換班不對'); }
    /* ⑤ 進去一個任務再回來：不會又鎖起來 */
    await p.click('[data-sc="304"]'); await p.waitForTimeout(100); await p.evaluate(() => document.querySelector('[data-fdp] [data-crt]').click()); await p.waitForTimeout(500); ok(await p.evaluate(() => H.scr === 'hcr'), T + '進不去任務設定'); await p.evaluate(() => { setDraw(); scr('hset'); }); await p.waitForTimeout(100); ok(await p.evaluate(() => !document.querySelector('.fsxL')), T + '回來又鎖起來'); await ctx.close();
  }));
  await br.close(); sv.close(); F.forEach(x => console.log('✗ ' + x)); console.log('先選班級：' + n + ' 項，' + F.length + ' 失敗');
})();
